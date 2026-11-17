#!/usr/bin/env node
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import path from 'node:path';
import { applications, scenarios, makePlan, executePlan, reportHtml, digest } from './core.mjs';
import { save } from './store.mjs';
const [command,...args]=process.argv.slice(2);
const value=(name,fallback)=>{const index=args.indexOf('--'+name);return index<0?fallback:args[index+1];};
try{
  if(command==='catalog')console.log(JSON.stringify({applications,scenarios},null,2));
  else if(command==='init'){
    const folder=path.resolve(args[0]||'automation-example');await mkdir(folder,{recursive:true});
    await writeFile(path.join(folder,'scenario.json'),JSON.stringify({application:'atlas',scenario:'happy',request:'Preparar uma jornada sintética de teste.'},null,2),{flag:'wx'});
    await writeFile(path.join(folder,'README.md'),'# Synthetic automation package\nRun: node <platform>/src/cli.mjs run --file scenario.json --approve\nThe example only targets local mocks. It is not an enterprise deployment.\n',{flag:'wx'});
    console.log('Exemplo criado: '+folder);
  }else if(command==='plan'||command==='run'){
    const file=value('file');
    const input=file?JSON.parse(await readFile(file,'utf8')):{application:value('app','atlas'),scenario:value('scenario','happy'),request:''};
    const plan=makePlan(input);
    if(command==='plan'){console.log(JSON.stringify(plan,null,2));}
    else{
      if(!args.includes('--approve'))throw new Error('Inspecione com plan; use --approve para autorizar somente a simulação local.');
      const run=await executePlan(plan,{approved:true,planHash:plan.hash,at:new Date().toISOString(),source:'cli-explicit-flag'});
      await save('runs',run);
      const out=path.resolve(value('out','reports'));await mkdir(out,{recursive:true});
      await writeFile(path.join(out,run.id+'.json'),JSON.stringify(run,null,2),{flag:'wx'});
      await writeFile(path.join(out,run.id+'.html'),reportHtml(run),{flag:'wx'});
      console.log(JSON.stringify({id:run.id,status:run.status,elapsedMs:run.elapsedMs,reports:out},null,2));
      process.exitCode=run.status==='passed'?0:2;
    }
  }else if(command==='verify'){
    const run=JSON.parse(await readFile(args[0],'utf8'));const {integrityHash,...body}=run;
    if(digest(body)!==integrityHash)throw new Error('Integridade divergente.');
    console.log('Integridade consistente. Não equivale a assinatura independente.');
  }else console.log('AIOneVT CLI\n  catalog\n  init [pasta]\n  plan --app atlas|harbor --scenario happy|contract|dependency|duplicate\n  run --file scenario.json --approve [--out reports]\n  verify <relatorio.json>');
}catch(error){console.error(error.message);process.exitCode=1;}
