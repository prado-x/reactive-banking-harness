import test from 'node:test';
import assert from 'node:assert/strict';
import { makePlan, executePlan, digest, reportHtml } from '../src/core.mjs';
const run=async(application,scenario)=>{const plan=makePlan({application,scenario});return executePlan(plan,{approved:true,planHash:plan.hash});};
for(const application of ['atlas','harbor']){
  test(`${application}: end-to-end synthetic happy path`,async()=>{const r=await run(application,'happy');assert.equal(r.status,'passed');assert.equal(r.traces.length,4);assert.equal(r.assertions.length,4);assert.ok(r.traces.every(t=>t.statusCode<300));});
  test(`${application}: injected contract mismatch is detected`,async()=>{const r=await run(application,'contract');assert.equal(r.status,'failed');assert.equal(r.assertions.filter(a=>!a.passed).length,1);});
  test(`${application}: failed prerequisite prevents dependent writes`,async()=>{const r=await run(application,'dependency');assert.equal(r.status,'blocked');assert.equal(r.traces.length,2);assert.ok(!r.traces.some(t=>t.step==='journey'));});
  test(`${application}: replay returns same resource`,async()=>{const r=await run(application,'duplicate');assert.equal(r.status,'passed');assert.equal(r.traces.find(t=>t.step==='repeat').response.id,r.traces.find(t=>t.step==='journey').response.id);});
}
test('approval binds to exact plan and is mandatory',async()=>{const p=makePlan({application:'atlas',scenario:'happy'});await assert.rejects(()=>executePlan(p,null),/Aprovação/);await assert.rejects(()=>executePlan(p,{approved:true,planHash:'wrong'}),/Aprovação/);p.steps[0].path='https://external.invalid';await assert.rejects(()=>executePlan(p,{approved:true,planHash:p.hash}),/mudou/);});
test('unknown apps, scenarios and extra execution fields are rejected',()=>{assert.throws(()=>makePlan({application:'production',scenario:'happy'}));assert.throws(()=>makePlan({application:'atlas',scenario:'scan'}));assert.throws(()=>makePlan({application:'atlas',scenario:'happy',url:'http://example.com'}));});
test('report hash covers evidence and HTML escapes supplied text',async()=>{const r=await run('atlas','happy');const {integrityHash,...body}=r;assert.equal(digest(body),integrityHash);body.status='tampered';assert.notEqual(digest(body),integrityHash);r.scope='<script>alert(1)</script>';const html=reportHtml(r);assert.ok(!html.includes('<script>'));assert.ok(html.includes('&lt;script&gt;'));});
