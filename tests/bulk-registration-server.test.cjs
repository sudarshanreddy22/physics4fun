const {test}=require('node:test');
const assert=require('node:assert/strict');
const Module=require('node:module');
const original=Module._load;
const data=new Map(),accounts=new Map();
let counter=0,failWrites=false;
function ref(path){return {id:path.split('/').at(-1),parent:{id:path.split('/').at(-2)},path,collection:c=>collection(path+'/'+c),get:async()=>snap(path)}}
function snap(path){return {exists:data.has(path),data:()=>data.get(path),ref:ref(path)}}
function collection(path){return {doc:id=>ref(path+'/'+id)}}
const db={collection,runTransaction:async fn=>{const staged=[];const tx={get:async r=>snap(r.path),create(r,v){if(data.has(r.path))throw Error('exists');staged.push([r.path,v])},update(r,v){staged.push([r.path,{...data.get(r.path),...v}])},set(r,v){staged.push([r.path,v])}};const result=await fn(tx);if(failWrites&&staged.some(([k])=>k.startsWith('users/created')))throw Error('write failure');for(const [k,v] of staged)data.set(k,v);return result}};
const auth={verifyIdToken:async t=>{if(t==='revoked')throw Error('revoked');return {uid:t,admin:t==='admin'}},getUser:async uid=>({customClaims:{admin:uid==='admin'}}),createUser:async row=>{if(accounts.has(row.email))throw Object.assign(Error('duplicate'),{code:'auth/email-already-exists'});const uid='created'+ ++counter;accounts.set(row.email,{...row,uid});return {uid}},deleteUser:async uid=>{for(const [key,v] of accounts)if(v.uid===uid)accounts.delete(key)}};
class HttpsError extends Error{constructor(code,msg){super(msg);this.code=code}}
Module._load=function(n,...args){if(n==='firebase-functions/v2/https')return {onCall:(_,f)=>f,HttpsError};if(n==='firebase-functions/v2/firestore')return {onDocumentCreated:(_,f)=>f};if(n==='firebase-admin/auth')return {getAuth:()=>auth};if(n==='firebase-admin/firestore')return {getFirestore:()=>db,FieldValue:{serverTimestamp:()=>123}};return original.call(this,n,...args)};
const server=require('../firebase-functions/registration');
Module._load=original;
const req=(uid,kind,rows)=>({auth:{uid},rawRequest:{headers:{authorization:'Bearer '+uid}},data:{kind,rows,authorized:true}});
const stu=email=>({name:'Student',email,board:'CBSE',grade:'6'});
test('server allows only authorized staff; creates unique IDs and own teacher roster; skips existing accounts',async()=>{
 data.set('users/t1',{role:'teacher',status:'active'});data.set('users/disabled',{role:'teacher',status:'disabled'});data.set('schools/s1',{status:'active'});
 await assert.rejects(server.bulkRegister(req('disabled','student',[stu('a@school.in')])),e=>e.code==='permission-denied');
 await assert.rejects(server.bulkRegister(req('t1','teacher',[{name:'A',email:'a@school.in'}])),e=>e.code==='permission-denied');
 await assert.rejects(server.bulkRegister(req('revoked','student',[stu('a@school.in')])),e=>e.code==='unauthenticated');
 await assert.rejects(server.bulkRegister(req('t1','student',[{...stu('a@school.in'),grade:'13'}])),e=>e.code==='invalid-argument');
 let result=await server.bulkRegister(req('t1','student',[stu('a@school.in'),stu('b@school.in')]));
 assert.equal(result.results.length,2);assert.match(result.results[0].id,/^P4F-S-(?:[A-F0-9]{4}-){2}[A-F0-9]{4}$/);assert.notEqual(result.results[0].id,result.results[1].id);
 const a=accounts.get('a@school.in');assert.ok(a.password.length>30);assert.equal(a.emailVerified,false);
 assert.equal(data.get('users/'+a.uid).registrationId,result.results[0].id);const referralId=data.get('users/'+a.uid).referralId;assert.match(referralId,/^P4F-R-(?:[A-F0-9]{4}-){2}[A-F0-9]{4}$/);assert.equal(data.get('registrationIds/'+referralId).owner,a.uid);assert.ok(data.has('teachingAssignments/t1/students/'+a.uid));
 result=await server.bulkRegister(req('t1','student',[stu('a@school.in')]));assert.equal(result.results[0].status,'duplicate');
 result=await server.bulkRegister(req('s1','teacher',[{name:'Teacher',email:'teacher@school.in'}]));assert.equal(result.results[0].accountStatus,'pending');assert.equal(data.get('users/'+accounts.get('teacher@school.in').uid).schoolId,'s1');
 result=await server.bulkRegister(req('admin','teacher',[{name:'Teacher2',email:'staff@school.in'}]));assert.equal(result.results[0].accountStatus,'active');
});
test('ID backfill is stable, school prefix correct, and failure compensates new auth record',async()=>{
 data.set('schools/legacy',{status:'active'});const first=await server.registrationId({auth:{uid:'legacy'}});const second=await server.registrationId({auth:{uid:'legacy'}});
 assert.match(first.id,/^P4F-SC-/);assert.equal(first.id,second.id);
 failWrites=true;const result=await server.bulkRegister(req('t1','student',[stu('failed@school.in')]));failWrites=false;assert.equal(result.results[0].status,'failed');assert.equal(accounts.has('failed@school.in'),false);
});

test('legacy student, school and claim-only admin receive permanent distinct identifiers',async()=>{
 data.set('users/legacyStudent',{role:'student',status:'active',registrationId:'P4F-S-1111-2222-3333'});
 const req={auth:{uid:'legacyStudent',token:{}}};
 const first=await server.registrationId(req),second=await server.registrationId(req);
 assert.equal(first.id,'P4F-S-1111-2222-3333');
 assert.match(first.referralId,/^P4F-R-/);assert.deepEqual(first,second);
 assert.equal(data.get('registrationIds/'+first.referralId).owner,'legacyStudent');
 assert.equal(data.get('registrationIds/'+first.referralId).kind,'referral');
 const school=await server.registrationId({auth:{uid:'legacy',token:{}}});
 assert.equal(school.referralId,undefined);
 const adminReq={auth:{uid:'claimOnlyAdmin',token:{admin:true}}};
 const admin=await server.registrationId(adminReq);
 assert.match(admin.id,/^P4F-AD-/);assert.deepEqual(admin,await server.registrationId(adminReq));
 assert.equal(admin.referralId,undefined);
 assert.equal(data.get('adminIdentities/claimOnlyAdmin').registrationId,admin.id);
 await assert.rejects(server.registrationId({auth:{uid:'claimOnlyAdmin',token:{}}}),e=>e.code==='not-found');
});
