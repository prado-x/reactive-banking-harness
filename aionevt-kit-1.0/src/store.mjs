import { mkdir, readFile, writeFile, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const root=fileURLToPath(new URL('../data/',import.meta.url));
export async function save(kind, value) {
  if(!['plans','runs'].includes(kind)||!/^[0-9a-f-]{36}$/.test(value.id))throw new Error('Identificador inválido.');
  await mkdir(path.join(root,kind),{recursive:true});
  await writeFile(path.join(root,kind,value.id+'.json'),JSON.stringify(value,null,2),{flag:'wx'});
}
export async function get(kind,id){
  if(!['plans','runs'].includes(kind)||!/^[0-9a-f-]{36}$/.test(id))throw new Error('Identificador inválido.');
  return JSON.parse(await readFile(path.join(root,kind,id+'.json'),'utf8'));
}
export async function listRuns(){
  await mkdir(path.join(root,'runs'),{recursive:true});
  const files=(await readdir(path.join(root,'runs'))).filter(x=>/^[0-9a-f-]{36}\.json$/.test(x));
  const runs=await Promise.all(files.map(x=>get('runs',x.slice(0,-5))));
  return runs.sort((a,b)=>b.createdAt.localeCompare(a.createdAt));
}
