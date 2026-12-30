import {pathToFileURL} from 'node:url'
import {DatabaseSync} from 'node:sqlite'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {dispatch,seed,busy} from './lib/dispatch.mjs'
let db=new DatabaseSync(':memory:')
db.exec('CREATE TABLE rooms(id TEXT PRIMARY KEY,state TEXT,v INTEGER); CREATE TABLE sessions(id TEXT PRIMARY KEY, room TEXT,role TEXT,expires INTEGER)')
globalThis.env={DB:{prepare(sql){let stmt=db.prepare(sql);return {bind(...params){return {run:()=>({meta:stmt.run(...params)}),first:()=>stmt.get(...params)}}}}}}
let code=readFileSync('app/api/route.ts','utf8').replace("import {env} from 'cloudflare:workers'","").replace('../../lib/', pathToFileURL(process.cwd()+'/lib/').href)
const {POST}=await import('data:text/javascript;base64,'+Buffer.from(code).toString('base64'))
async function call(token,op,b={},ok=true){
let res=await POST(new Request('https://demo/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token,op,...b})})),x=await res.json()
assert.equal(res.ok,ok,JSON.stringify(x.error));return x}
let a=(await call('','demo')).token,invite=async role=>(await call(a,'invite',{role})).token,c=await invite('customer'),b={skill:'Plumbing',area:'Indiranagar',issue:'Burst pipe',address:'123 Demo',p:[79,38],urgent:true}
await call(c,'invite',{role:'admin'},false)
await call(c,'request',{...b,p:[-1,2]},false)
let j=(await call(c,'request',b)).jobs[0],id=j.id
assert.equal(j.t,'t4')
let t=await invite(j.t)
await call(await invite('t8'),'advance',{id,s:1},false)
await call(t,'decline',{id,s:1})
let cur=async()=> (await call(c,'sync')).jobs[0]
j=await cur();assert.equal(j.t,'t11');t=await invite(j.t)
await call(t,'advance',{id,s:1})
await call(t,'gps',{p:[75,39]})
assert.deepEqual((await call(c,'sync')).tech.find(x=>x.id===j.t).p,[75,39])
await call(t,'advance',{id,s:2})
await call(t,'advance',{id,s:3})
await call(c,'rate',{id,score:5})
assert.equal((await cur()).score,5)
await call(t,'logout');await call(t,'sync',{},false)
let d=seed(0);d.jobs.unshift({...b,s:0,skip:[],log:[]});dispatch(d,0);let x=d.jobs[0];assert.equal(x.t,'t4');dispatch(d,60000);assert.equal(x.t,'t11');dispatch(d,120000);assert.equal(x.s,0)
let results=await Promise.allSettled([call(c,'request',b),call(c,'request',b)]);assert(results.some(r=>r.status==='fulfilled'))
let jobs=(await call(a,'sync')).jobs.filter(x=>x.s>0&&x.s<4)
assert.equal(new Set(jobs.map(x=>x.t)).size,jobs.length)
console.log('PASS validation, permissions, nearest, decline, timeout, queue, tracking, completion, feedback, concurrent reservation, logout')
