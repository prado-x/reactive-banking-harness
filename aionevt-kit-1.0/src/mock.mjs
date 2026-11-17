import http from 'node:http';
import { randomUUID } from 'node:crypto';
export async function startMock(application, scenario) {
  const paths=application==='atlas'?{person:'/customers',consent:'/consents',journey:'/applications',field:'customerId'}:{person:'/members',consent:'/permissions',journey:'/accounts',field:'memberRef'};
  const records=new Map(); const keys=new Map();
  const server=http.createServer(async(req,res)=>{
    res.setHeader('content-type','application/json');
    const send=(status,body)=>{res.writeHead(status);res.end(JSON.stringify(body));};
    let raw=''; for await(const chunk of req) {raw+=chunk;if(raw.length>4096){send(413,{error:'too_large'});return;}}
    let body;try{body=raw?JSON.parse(raw):{};}catch{send(400,{error:'invalid_json'});return;}
    // Small delays represent two distinct local dependencies; measured values are not production benchmarks.
    await new Promise(resolve=>setTimeout(resolve,req.url===paths.consent?60:35));
    if(req.method==='POST'&&req.url===paths.person) return send(201,application==='atlas'?{id:'synthetic-customer',synthetic:true}:{memberRef:'synthetic-member',synthetic:true});
    if(req.method==='POST'&&req.url===paths.consent) return scenario==='dependency'?send(503,{error:'injected_dependency_failure'}):send(201,{id:'synthetic-consent',active:true});
    if(req.method==='POST'&&req.url===paths.journey){
      if(!body[paths.field]||body.consentRef!=='synthetic-consent')return send(422,{error:'invalid_prerequisites'});
      const key=req.headers['idempotency-key'];
      if(keys.has(key))return send(200,records.get(keys.get(key)));
      const record={id:randomUUID(),[paths.field]:scenario==='contract'?'injected-wrong-person':body[paths.field],consentRef:body.consentRef,status:'ready',synthetic:true};
      records.set(record.id,record);keys.set(key,record.id);return send(201,record);
    }
    if(req.method==='GET'&&req.url.startsWith(paths.journey+'/')){const result=records.get(req.url.split('/').pop());return result?send(200,result):send(404,{error:'not_found'});}
    send(404,{error:'not_found'});
  });
  await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve);});
  return {url:`http://127.0.0.1:${server.address().port}`,close:()=>new Promise(resolve=>{server.close(resolve);server.closeAllConnections();})};
}
