import { randomUUID, createHash } from 'node:crypto';
import { performance } from 'node:perf_hooks';
import { startMock } from './mock.mjs';
import { t, evidenceText } from '../public/i18n.js';

export const VERSION = '0.1.0';
export const applications = [
  { id: 'atlas', name: 'Atlas Lending', description: 'Jornada fictícia de elegibilidade de crédito', customer: '/customers', consent: '/consents', journey: '/applications', field: 'customerId' },
  { id: 'harbor', name: 'Harbor Accounts', description: 'Jornada fictícia de abertura de conta', customer: '/members', consent: '/permissions', journey: '/accounts', field: 'memberRef' },
];
export const scenarios = [
  { id: 'happy', name: 'Jornada completa', description: 'Preparar dados, consentimento e verificar o resultado.' },
  { id: 'contract', name: 'Divergência de integração', description: 'Injetar associação incorreta e verificar se a validação detecta.' },
  { id: 'dependency', name: 'Dependência indisponível', description: 'Simular falha de consentimento e interromper a operação dependente.' },
  { id: 'duplicate', name: 'Reenvio idempotente', description: 'Repetir a solicitação e verificar se gera o mesmo recurso.' },
];
export const specialists = [
  { name: 'Analista de jornada', responsibility: 'Ler contrato sintético e delimitar etapas.', status: 'Configurado no runtime de IA' },
  { name: 'Projetista de testes', responsibility: 'Recomendar cenários e critérios de aceite.', status: 'Configurado no runtime de IA' },
  { name: 'Revisor de evidências', responsibility: 'Explicar registros sem inventar resultados.', status: 'Configurado no runtime de IA' },
];
export function checkInput(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Entrada inválida.');
  if (!applications.some(a => a.id === input.application)) throw new Error('Aplicação fora do catálogo.');
  if (!scenarios.some(a => a.id === input.scenario)) throw new Error('Cenário fora do catálogo.');
  if (input.request !== undefined && (typeof input.request !== 'string' || input.request.length > 1500)) throw new Error('Descrição deve ter até 1500 caracteres.');
  if (Object.keys(input).some(k => !['application','scenario','request'].includes(k))) throw new Error('Campo não autorizado.');
  return { application: input.application, scenario: input.scenario, request: input.request?.trim() || '' };
}
export const digest = data => createHash('sha256').update(JSON.stringify(data)).digest('hex');
export function makePlan(input) {
  const clean = checkInput(input);
  const app = applications.find(a => a.id === clean.application);
  const plan = {
    id: randomUUID(), version: VERSION, createdAt: new Date().toISOString(), ...clean,
    mode: 'deterministic-template', environment: 'local-synthetic',
    simulation: {
      injectedFault: clean.scenario === 'contract' ? 'The mock returns injected-wrong-person instead of the expected customer identifier when creating the journey.' : clean.scenario === 'dependency' ? 'The mock consent endpoint returns HTTP 503; the dependent journey must not execute.' : 'none',
      expectedRunStatus: clean.scenario === 'contract' ? 'failed' : clean.scenario === 'dependency' ? 'blocked' : 'passed',
      interpretation: 'A failed assertion in the contract scenario is the intended evidence that the injected mismatch was detected. The mock does not reject creation; the executor detects the wrong association on the subsequent GET.',
    },
    applicationContract: {
      customerResponse: app.id === 'atlas' ? {id:'synthetic-customer',synthetic:true} : {memberRef:'synthetic-member',synthetic:true},
      consentResponse: {id:'synthetic-consent',active:true},
      journeyRequest: {[app.field]: app.id === 'atlas' ? 'synthetic-customer' : 'synthetic-member',consentRef:'synthetic-consent',synthetic:true},
      normalJourneyResponse: {id:'generated UUID',[app.field]: app.id === 'atlas' ? 'synthetic-customer' : 'synthetic-member',consentRef:'synthetic-consent',status:'ready',synthetic:true},
      idempotency: 'The mock indexes POST journeys by the idempotency-key header; a repeated key returns the same resource id.',
      scope: 'Known local mock contract, not a discovered customer application. The executor checks active consent before the journey, then identity, consentRef and ready status; it does not perform a full schema or security validation.',
    },
    explanation: 'Plano de referência parametrizado pelo catálogo; não é geração por IA. O pedido livre fica registrado como contexto e não altera as operações.',
    steps: [
      { id: 'customer', title: 'Preparar pessoa fictícia', method: 'POST', path: app.customer, dependsOn: [] },
      { id: 'consent', title: 'Preparar consentimento fictício', method: 'POST', path: app.consent, dependsOn: [] },
      { id: 'journey', title: 'Executar jornada', method: 'POST', path: app.journey, dependsOn: ['customer', 'consent'] },
      ...(clean.scenario === 'duplicate' ? [{ id: 'repeat', title: 'Reenviar com mesma chave', method: 'POST', path: app.journey, dependsOn: ['journey'] }] : []),
      { id: 'verify', title: 'Consultar e validar resultado', method: 'GET', path: app.journey + '/{id}', dependsOn: ['journey'] },
    ],
    assertions: ['Vínculo com a pessoa sintética correta', 'Consentimento ativo', 'Estado final ready', ...(clean.scenario === 'duplicate' ? ['Mesmo identificador após reenvio'] : [])],
  };
  return { ...plan, hash: digest(plan) };
}
export function verifyPlan(plan) {
  if (!plan || typeof plan !== 'object') throw new Error('Plano inválido.');
  const { hash, ...body } = plan;
  if (digest(body) !== hash) throw new Error('O plano mudou após sua criação.');
  const rebuilt = makePlan({application: plan.application, scenario: plan.scenario, request: plan.request});
  if (['steps','assertions','simulation','applicationContract'].some(key=>JSON.stringify(rebuilt[key])!==JSON.stringify(plan[key])) || plan.environment !== 'local-synthetic' || plan.version !== VERSION) throw new Error('Operações não autorizadas no plano.');
  return true;
}
export async function executePlan(plan, approval) {
  verifyPlan(plan);
  if (!approval || approval.planHash !== plan.hash || approval.approved !== true) throw new Error('Aprovação vinculada ao plano é obrigatória.');
  const app = applications.find(a => a.id === plan.application);
  const run = { id: randomUUID(), version: VERSION, createdAt: new Date().toISOString(), planId: plan.id, planHash: plan.hash, application: app.id, scenario: plan.scenario, mode: 'synthetic-http', request: plan.request, status: 'running', approval: { ...approval }, traces: [], assertions: [], scope: 'Demonstração local com APIs simuladas e dados fictícios. Não representa cliente, adoção ou resultado bancário.', findings: [] };
  const start = performance.now();
  const mock = await startMock(app.id, plan.scenario);
  async function call(step, method, path, payload) {
    const at = performance.now();
    const response = await fetch(mock.url + path, {method, headers: {'content-type':'application/json','idempotency-key':run.id}, ...(payload ? { body: JSON.stringify(payload) } : {}), signal: AbortSignal.timeout(3000)});
    const body = await response.json();
    run.traces.push({ step, method, path, startedOffsetMs: Math.round(at-start), durationMs: Math.round(performance.now()-at), statusCode: response.status, request: payload ?? null, response: body });
    if (!response.ok) throw new Error(`${step}: API simulada retornou ${response.status}`);
    return body;
  }
  const assert = (label, expected, actual) => run.assertions.push({ label, expected, actual, passed: expected === actual });
  try {
    const prereqs = await Promise.allSettled([
      call('customer','POST',app.customer,{name:'Synthetic Person',synthetic:true}),
      call('consent','POST',app.consent,{scope:'testing',synthetic:true}),
    ]);
    const failed = prereqs.find(p=>p.status==='rejected');
    if (failed) {
      run.status='blocked';
      run.findings.push({type:'dependency',message:failed.reason.message});
      run.findings.push({type:'control',message:'Operações dependentes não foram executadas.'});
    } else {
      const customer = prereqs[0].value;
      const consent = prereqs[1].value;
      assert('Consentimento ativo',true,consent.active);
      if(consent.active!==true)throw new Error('Consentimento inativo; jornada não executada.');
      const customerId = customer.id ?? customer.memberRef;
      const payload = { [app.field]: customerId, consentRef: consent.id, synthetic:true };
      const created = await call('journey','POST',app.journey,payload);
      if (plan.scenario==='duplicate') {
        const repeated = await call('repeat','POST',app.journey,payload);
        assert('Reenvio não cria recurso adicional',created.id,repeated.id);
      }
      const result = await call('verify','GET',`${app.journey}/${created.id}`);
      assert('Pessoa vinculada corretamente',customerId,result[app.field]);
      assert('Consentimento preservado',consent.id,result.consentRef);
      assert('Jornada pronta','ready',result.status);
      run.status=run.assertions.every(a=>a.passed)?'passed':'failed';
      run.findings.push(...run.assertions.filter(a=>!a.passed).map(a=>({type:'assertion',message:a.label})));
    }
  } catch(error) {
    run.status='error'; run.findings.push({type:'execution',message:error.message});
  } finally {
    await mock.close();
    run.elapsedMs=Math.round(performance.now()-start);
    run.sumCallMs=run.traces.reduce((s,t)=>s+t.durationMs,0);
    run.timingNote='Tempo decorrido medido de ponta a ponta; soma de chamadas inclui operações paralelas. Não comparar com os tempos históricos do iTomation.';
    run.completedAt=new Date().toISOString();
  }
  return {...run, integrityHash:digest(run)};
}
const esc = value => String(value ?? '').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function reportHtml(run, lang='en') {
  const tr=key=>t(key,lang), et=value=>evidenceText(value,lang);
  return `<!doctype html><html lang="${lang==='pt'?'pt-BR':'en'}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>AIOneVT · ${tr('evidence')}</title><style>body{font:15px/1.6 system-ui;max-width:1050px;margin:40px auto;color:#183348;padding:20px}h1{border-bottom:3px solid #45a29e;padding-bottom:20px}table{border-collapse:collapse;width:100%;margin:20px 0;font-size:12px}td,th{border:1px solid #ccd8df;text-align:left;padding:10px;overflow-wrap:anywhere}th{background:#edf4f5}pre{white-space:pre-wrap;overflow-wrap:anywhere;background:#f1f5f8;padding:16px;font-size:11px}small{color:#526575}@media print{body{margin:0}details{break-before:page}}</style><h1>AIOneVT · ${tr('evidence')}</h1><p>${tr('scope')}</p><p><b>${tr(run.status)}</b> · ${esc(run.application)} · ${tr(run.scenario)} · ${run.elapsedMs} ms</p><p>ID: ${esc(run.id)}<br>${esc(run.createdAt)} · v${esc(run.version)}</p><p>${tr('timing')}</p><h2>${tr('criteria')}</h2><table><tr><th>${tr('criteria')}</th><th>${tr('expectedValue')}</th><th>${tr('actual')}</th><th>${tr('result')}</th></tr>${run.assertions.map(a=>`<tr><td>${esc(et(a.label))}</td><td>${esc(a.expected)}</td><td>${esc(a.actual)}</td><td>${tr(a.passed?'passed':'failed')}</td></tr>`).join('')}</table><h2>${tr('calls')}</h2><table><tr><th>${tr('step')}</th><th>${tr('operation')}</th><th>HTTP</th><th>${tr('duration')}</th></tr>${run.traces.map(trace=>`<tr><td>${tr(trace.step)}</td><td>${esc(trace.method+' '+trace.path)}</td><td>${trace.statusCode}</td><td>${trace.durationMs} ms</td></tr>`).join('')}</table>${run.findings.length?`<h2>${tr('findings')}</h2>${run.findings.map(f=>`<p>${esc(et(f.message))}</p>`).join('')}`:''}<h2>${tr('raw')}</h2><p>${tr('rawNote')}</p><pre>${esc(JSON.stringify(run,null,2))}</pre><small>${tr('integrity')}</small></html>`;
}
