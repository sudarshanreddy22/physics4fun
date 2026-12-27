const {test}=require('node:test'),assert=require('node:assert/strict');
const A=require('../account-profile.js'),art=require('../avatar-art.js');
const storage=()=>{const map=new Map;return {getItem:k=>map.get(k)||null,setItem:(k,v)=>map.set(k,v)}};
const make=(role='student',uid='u')=>{
 const rows=new Map,local=storage(),writes=[];
 const ctx={role,uid,db:{},storage:local,fs:{doc:(_, ...p)=>p.join('/'),serverTimestamp:()=>42,getDoc:async ref=>({exists:()=>rows.has(ref),data:()=>rows.get(ref),metadata:{fromCache:false}}),setDoc:async(ref,data)=>{writes.push([ref,data]);rows.set(ref,data)}}};
 return {ctx,rows,local,writes};
};
test('all 20 illustrated avatar IDs are unique, safe and compatible with saved IDs',()=>{
 assert.deepEqual(art.keys,Object.keys(A.avatars));assert.equal(art.keys.length,20);
 assert.equal(new Set(art.keys.map(k=>art.svg(k))).size,20);
 for(const key of art.keys){assert.match(art.svg(key),/^<svg /);assert.ok(!/script|https?:\/\/[^w]/i.test(art.svg(key)));assert.ok(A.validAvatar({kind:'avatar',value:key}));}
 assert.ok(!A.validAvatar({kind:'avatar',value:'__proto__'}));
 assert.ok(!A.validAvatar({kind:'photo',value:'data:image/svg+xml,<svg/>'}));
});
test('school and user cloud paths remain isolated, canonical IDs persist and reload',async()=>{
 for(const role of ['student','teacher','admin','school']){
 const {ctx,rows,writes}=make(role);const choice={kind:'avatar',value:'astronaut'};
 const result=await A.saveAvatar(ctx,choice);assert.equal(result.mode,'cloud');
 const expected=(role==='school'?'schools':'users')+'/u/preferences/avatar';
 assert.deepEqual(writes,[[expected,{...choice,updatedAt:42}]]);
 assert.deepEqual((await A.loadAvatar(ctx)).state,choice);
 assert.equal(A.deviceRead(ctx).pending,false);
 }
});
test('permission denial retains per-account local selection across refresh, and retry confirms cloud',async()=>{
 const {ctx,writes}=make(),save=ctx.fs.setDoc;ctx.fs.setDoc=async()=>{throw Object.assign(Error('denied'),{code:'permission-denied'})};
 const choice={kind:'avatar',value:'panda'};
 assert.equal((await A.saveAvatar(ctx,choice)).mode,'local');
 assert.deepEqual((await A.loadAvatar(ctx)).state,choice);
 assert.equal(A.deviceRead(ctx).pending,true);
 assert.equal(A.deviceRead({...ctx,uid:'someone-else'}),null);
 ctx.fs.setDoc=save;assert.equal((await A.saveAvatar(ctx,choice)).mode,'cloud');assert.equal(A.deviceRead(ctx).pending,false);assert.equal(writes.length,1);
});
test('initial read failure does not prevent saving',async()=>{
 const {ctx}=make();ctx.fs.getDoc=async()=>{throw Error('no network')};
 assert.equal((await A.loadAvatar(ctx)).mode,'offline');assert.equal((await A.saveAvatar(ctx,{kind:'avatar',value:'fox'})).mode,'cloud');
});
test('offline hung write reports local-only and late acknowledgment marks it synced',async()=>{
 const {ctx}=make();let finish;ctx.fs.setDoc=()=>new Promise(resolve=>{finish=resolve});let updates=[];
 const choice={kind:'avatar',value:'rocket'};
 assert.equal((await A.saveAvatar(ctx,choice,{timeoutMs:15,onUpdate:x=>updates.push(x.mode)})).mode,'local');
 assert.equal(A.deviceRead(ctx).pending,true);finish();await new Promise(resolve=>setImmediate(resolve));
 assert.equal(A.deviceRead(ctx).pending,false);assert.deepEqual(updates,['local','cloud']);
});
test('late acknowledgement from earlier save never overwrites new selection',async()=>{
 const {ctx}=make();const resolves=[];ctx.fs.setDoc=()=>new Promise(resolve=>resolves.push(resolve));
 const first=A.saveAvatar(ctx,{kind:'avatar',value:'rocket'},{timeoutMs:10});
 await first;const second=A.saveAvatar(ctx,{kind:'avatar',value:'panda'},{timeoutMs:10});await second;
 resolves[0]();await new Promise(resolve=>setImmediate(resolve));assert.equal(A.deviceRead(ctx).state.value,'panda');assert.equal(A.deviceRead(ctx).pending,true);
 resolves[1]();await new Promise(resolve=>setImmediate(resolve));assert.equal(A.deviceRead(ctx).pending,false);
});
test('cloud reads completing late cannot replace newer confirmed saves',async()=>{
 const {ctx}=make();let endRead;ctx.fs.getDoc=()=>new Promise(resolve=>{endRead=resolve});const p=A.loadAvatar(ctx);
 await A.saveAvatar(ctx,{kind:'avatar',value:'robot'});
 endRead({exists:()=>true,data:()=>({kind:'avatar',value:'leaf'}),metadata:{fromCache:false}});
 assert.equal((await p).state.value,'robot');
});
test('when storage and Firestore both fail, it never claims to have saved',async()=>{
 const {ctx}=make();ctx.storage.setItem=()=>{throw Error('quota')};ctx.fs.setDoc=async()=>{throw Error('offline')};
 assert.equal((await A.saveAvatar(ctx,{kind:'avatar',value:'magnet'})).mode,'failed');
});
