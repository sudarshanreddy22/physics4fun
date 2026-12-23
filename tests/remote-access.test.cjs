const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),crypto=require('node:crypto').webcrypto;
const source=fs.readFileSync(require('node:path').join(__dirname,'../remote-access.js'),'utf8');
const tick=()=>new Promise(r=>setImmediate(r));
function fixture({legacy=false}={}){
 const docs=new Map(),watchers=new Map(),window={},location={href:'https://example.test/board.html?v=15'};
 const snap=key=>({exists:()=>docs.has(key),data:()=>docs.get(key)});
 const emit=key=>{for(const cb of watchers.get(key)||[])queueMicrotask(()=>cb(snap(key)))};
 const write=(key,value,merge=false)=>{docs.set(key,merge?{...docs.get(key),...value}:value);emit(key)};
 const sdk={doc:(_, ...parts)=>parts.join('/'),Timestamp:{fromMillis:n=>({toMillis:()=>n})},
  onSnapshot(key,next){if(!watchers.has(key))watchers.set(key,new Set());watchers.get(key).add(next);queueMicrotask(()=>next(snap(key)));return()=>watchers.get(key).delete(next)},
  writeBatch(){const pending=[];return{set:(k,v)=>pending.push(()=>write(k,v)),update:(k,v)=>pending.push(()=>write(k,v,true)),delete:k=>pending.push(()=>{docs.delete(k);emit(k)}),async commit(){if(legacy){const e=Error('Rules not deployed');e.code='permission-denied';throw e}pending.forEach(fn=>fn())}}},
  setDoc:async(k,v)=>write(k,v),updateDoc:async(k,v)=>write(k,v,true),deleteDoc:async k=>{docs.delete(k);emit(k)},
  async runTransaction(_,fn){return fn({get:async key=>snap(key),update:(k,v)=>write(k,v,true)})}};
 const authSDK={onAuthStateChanged:()=>()=>{}};
 const user=uid=>({uid,getIdTokenResult:async()=>({claims:{name:uid,email:uid+'@example.test',picture:''}})});
 vm.runInNewContext(source,{window,location,URL,crypto,Date,setInterval,clearInterval,setTimeout,clearTimeout,console});
 const api=window.P4FRemoteAccess;
 const base=(name)=>({sdk,db:{},auth:{},authSDK,user:user(name)});
 return {docs,location,api,base};
}
test('guest requests approval, cannot send before acceptance, can send after acceptance and is revoked on host end',async()=>{
 const f=fixture(),commands=[],states=[],messages=[],errors=[];let pending=0;
 const host=await f.api.createHost({...f.base('teacher'),state:()=>({deck:'smart-board',slide:1,remoteNote:'host only'}),apply:c=>commands.push(c),path:'smart-board-remote.html',onPending:()=>pending++});
 let remote;
 try{
  const id=new URL(host.url).hash.slice(1);f.location.href=host.url;
  remote=await f.api.connect({...f.base('guest'),id,onState:s=>states.push(s),onError:m=>errors.push(m),onStatus:m=>messages.push(m),deck:d=>d==='smart-board'});
  await tick();await tick();assert.equal(pending,1);assert.equal(remote.ready,false);assert.equal(states.length,0);await assert.rejects(remote.send({kind:'next'}),/not connected/);
  assert.equal(host.invitation.candidate,'guest');assert.equal(host.invitation.email,'guest@example.test');
  await host.decide(true);await tick();assert.equal(remote.ready,true);assert.equal(states.at(-1).remoteNote,undefined);
  await remote.send({kind:'next'});await tick();assert.equal(commands.length,1);assert.equal(commands[0].sender,'guest');
  await host.stop();await tick();assert.equal(remote.ready,false);assert.ok(errors.length);
 }finally{remote?.disconnect();await host.stop()}
});
test('same account may connect automatically and host-only notes stay separate',async()=>{
 const f=fixture(),states=[];const host=await f.api.createHost({...f.base('teacher'),state:()=>({deck:'smart-board',remoteNote:'private'}),apply:()=>{},path:'smart-board-remote.html'});let remote;
 try{f.location.href=host.url;remote=await f.api.connect({...f.base('teacher'),id:new URL(host.url).hash.slice(1),onState:s=>states.push(s),onError:m=>assert.fail(m),onStatus:()=>{},deck:d=>d==='smart-board'});await tick();assert.equal(remote.ready,true);assert.equal(states.at(-1).remoteNote,'private');assert.equal(host.invitation.status,'waiting');assert.equal([...f.docs.values()].find(d=>d.state).state.remoteNote,undefined)}
 finally{remote?.disconnect();await host.stop()}
});
test('unpublished rules fall back to the existing same-account session',async()=>{
 const f=fixture({legacy:true});const host=await f.api.createHost({...f.base('teacher'),state:()=>({deck:'smart-board'}),apply:()=>{},path:'smart-board-remote.html'});try{assert.equal(host.legacy,true);assert.equal(new URL(host.url).searchParams.get('v'),'14');assert.ok([...f.docs.keys()].some(k=>k.startsWith('pptRemoteSessions/')))}finally{await host.stop()}
});
