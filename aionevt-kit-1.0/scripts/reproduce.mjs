import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { makePlan, executePlan, reportHtml, digest } from '../src/core.mjs';
const root=fileURLToPath(new URL('../',import.meta.url));
if(!process.argv.includes('--approve-local')){
 console.error('Revise catalog.json e os cenários. Use --approve-local para autorizar apenas APIs fictícias em 127.0.0.1.');process.exit(1);
}
const catalog=JSON.parse(await readFile(path.join(root,'catalog.json'),'utf8'));
const out=path.join(root,'evidence',new Date().toISOString().replace(/[:.]/g,'-'));
await mkdir(out,{recursive:true});
const results=[];
for(const c of catalog.cases){
 if(!/^(atlas|harbor)-(happy|contract|dependency|duplicate)$/.test(c.id) || c.file!==`scenarios/${c.id}.json`)throw new Error('Cenário fora da lista de distribuição.');
 const input=JSON.parse(await readFile(path.join(root,c.file),'utf8'));
 const plan=makePlan(input);
 const run=await executePlan(plan,{approved:true,planHash:plan.hash,source:'internal-reproduction-local-only',at:new Date().toISOString()});
 const checks=[];
 const check=(name,fn)=>{try{fn();checks.push({name,passed:true});}catch(e){checks.push({name,passed:false,message:e.message});}};
 check('Estado corresponde ao propósito do cenário',()=>assert.equal(run.status,c.expectedStatus));
 check('Evidência corresponde ao hash registrado',()=>{const {integrityHash,...body}=run;assert.equal(digest(body),integrityHash);});
 if(input.scenario==='contract')check('O vínculo incorreto foi efetivamente detectado',()=>assert.ok(run.assertions.some(a=>a.label==='Pessoa vinculada corretamente'&&!a.passed)));
 if(input.scenario==='dependency')check('A etapa dependente não foi executada',()=>{assert.ok(run.traces.some(t=>t.statusCode===503));assert.ok(!run.traces.some(t=>t.step==='journey'));});
 if(input.scenario==='duplicate')check('O reenvio retornou o mesmo recurso',()=>assert.equal(run.traces.find(t=>t.step==='repeat').response.id,run.traces.find(t=>t.step==='journey').response.id));
 if(input.scenario==='happy')check('Os quatro critérios foram satisfeitos',()=>{assert.equal(run.assertions.length,4);assert.ok(run.assertions.every(a=>a.passed));});
 await writeFile(path.join(out,c.id+'-plan.json'),JSON.stringify(plan,null,2));
 await writeFile(path.join(out,c.id+'-run.json'),JSON.stringify(run,null,2));
 await writeFile(path.join(out,c.id+'-report.html'),reportHtml(run,'pt'));
 results.push({id:c.id,application:input.application,scenario:input.scenario,expectedStatus:c.expectedStatus,actualStatus:run.status,acceptancePassed:checks.every(x=>x.passed),checks,elapsedMs:run.elapsedMs,assertions:run.assertions.length,traceCount:run.traces.length});
}
const coreHash=createHash('sha256').update(await readFile(path.join(root,'src/core.mjs'))).digest('hex');
const summary={createdAt:new Date().toISOString(),kitVersion:catalog.kitVersion,engineVersion:catalog.engineVersion,nodeVersion:process.version,scope:'Automated internal reproduction using two fictional applications. Not an independent assessment or evidence of external adoption.',coreSha256:coreHash,accepted:results.filter(x=>x.acceptancePassed).length,total:results.length,results};
await writeFile(path.join(out,'summary.json'),JSON.stringify(summary,null,2));
const rows=results.map(x=>`| ${x.id} | ${x.expectedStatus} | ${x.actualStatus} | ${x.acceptancePassed?'Atendido':'Divergente'} |`).join('\n');
await writeFile(path.join(out,'LEIA_RESULTADOS.md'),`# Reprodução interna\n\n${summary.scope}\n\n${summary.accepted}/${summary.total} critérios de cenário atendidos. A falha de vínculo e o bloqueio de dependência são resultados esperados, não sucesso da operação simulada.\n\n| Caso | Estado esperado | Obtido | Critério de demonstração |\n|---|---|---|---|\n${rows}\n\nOs tempos são locais, com atrasos artificiais. Não representam ganho comercial. O hash verifica consistência, não autoria, certificação ou imutabilidade.\n`);
console.log(JSON.stringify({accepted:summary.accepted,total:summary.total,coreSha256:coreHash,output:out},null,2));
process.exitCode=summary.accepted===summary.total?0:2;
