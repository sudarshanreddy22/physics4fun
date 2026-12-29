const test=require('node:test'),assert=require('node:assert/strict');
const ids=require('../account-ids.js');
function fixture(){
 const data=new Map();
 const path=(...args)=>args.join('/');
 const fs={
  doc:(_db,...parts)=>path(...parts),serverTimestamp:()=>123,
  setDoc:async (ref,value)=>{if(data.has(ref))throw Object.assign(Error('exists'),{code:'permission-denied'});data.set(ref,value)},
  runTransaction:async(_db,fn)=>{const writes=[];const result=await fn({get:async ref=>({exists:()=>data.has(ref),data:()=>data.get(ref)}),set:(r,v)=>writes.push([r,v]),update:(r,v)=>writes.push([r,{...data.get(r),...v}])});for(const [r,v] of writes)data.set(r,v);return result},
  writeBatch(){const writes=[];return {set:(r,v)=>writes.push([r,v]),commit:async()=>{for(const [r,v] of writes)data.set(r,v)}}}
 };
 return {data,fs,db:{}};
}
test('Firestore-only allocation preserves IDs and reserves separate referral code',async()=>{
 const {data,fs,db}=fixture();
 data.set('users/student',{role:'student',status:'active'});
 const a=await ids.allocate(fs,db,'users','student','student'),b=await ids.allocate(fs,db,'users','student','student');
 assert.match(a.id,/^P4F-S-/);assert.match(a.referralId,/^P4F-R-/);
 assert.equal(a.id,b.id);assert.equal(a.referralId,b.referralId);
 assert.equal(data.get('registrationIds/'+a.id).owner,'student');
 assert.equal(data.get('registrationIds/'+a.referralId).kind,'referral');
 assert.ok(data.has('referralPublic/'+a.referralId));
 assert.deepEqual(Object.keys(data.get('referralPublic/'+a.referralId)),['createdAt']);
});
test('schools and claim-only admin get registration IDs without referral IDs',async()=>{
 const {data,fs,db}=fixture();data.set('schools/school',{status:'active'});
 const s=await ids.allocate(fs,db,'schools','school','school'),a=await ids.allocate(fs,db,'adminIdentities','admin','admin');
 assert.match(s.id,/^P4F-SC-/);assert.match(a.id,/^P4F-AD-/);assert.equal(s.referralId,undefined);assert.equal(a.referralId,undefined);
 assert.equal([...data.keys()].some(x=>x.startsWith('referralPublic/')),false);
});
test('signup attribution creates a minimal receipt in the same batch as the profile',async()=>{
 const {data,fs,db}=fixture();
 // SDK document refs have an id; the fixture uses a string object with the same interface.
 const ref=Object.assign(new String('users/new'),{id:'new'});
 await ids.createProfile(fs,db,ref,{role:'student',referralCodeUsed:'P4F-R-AAAA-BBBB-CCCC'});
 assert.ok(data.has(ref));
 assert.deepEqual(data.get('referralClaims/P4F-R-AAAA-BBBB-CCCC/entries/new'),{createdAt:123});
});
