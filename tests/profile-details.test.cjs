const {test}=require('node:test'),assert=require('node:assert/strict');
const {buildProfilePatch,savePersonalDetails}=require('../account-profile.js');
test('student saves just edited details without overwriting academic or security fields',()=>{
 const baseline={name:'Student',gender:'Female',state:'',contactEmail:'',grade:'6',board:'CBSE'};
 assert.deepEqual(buildProfilePatch('student',baseline,{...baseline,name:'New Name',gender:'Other',grade:'9',board:'ICSE',role:'admin',status:'active',mobile:'1234567890'}),{name:'New Name',gender:'Other'});
});
test('legacy teacher can edit a name without a board, grade, state, or gender',()=>{
 assert.deepEqual(buildProfilePatch('teacher',{name:'Old',gender:'',state:''},{name:'New',gender:'',state:'',contactEmail:'x@y.in'}),{name:'New'});
});
test('school changes only representative and address',()=>{
 assert.deepEqual(buildProfilePatch('school',{representative:'A',address:''},{representative:'B',address:'Hyderabad',board:'ICSE',status:'active'}),{representative:'B',address:'Hyderabad'});
});
test('invalid edited values are rejected, unchanged legacy values are ignored',()=>{
 assert.deepEqual(buildProfilePatch('student',{gender:'legacy',name:'A'},{gender:'legacy',name:'A'}),{});
 assert.throws(()=>buildProfilePatch('student',{name:'A'},{name:''}),/full name/);
 assert.throws(()=>buildProfilePatch('student',{contactEmail:''},{contactEmail:'invalid'}),/valid contact email/);
 assert.throws(()=>buildProfilePatch('teacher',{gender:'Male'},{gender:'invalid'}),/gender/);
});
test('no-op sends no writes; admin details use a private preference and other roles update their own profile',async()=>{
 const calls=[],fs={doc:(_, ...p)=>p.join('/'),updateDoc:async(...args)=>calls.push(args),setDoc:async(...args)=>calls.push(args)},ctx={role:'teacher',uid:'test',fs,db:{}};
 assert.deepEqual(await savePersonalDetails(ctx,{name:'A'},{name:'A'}),{changed:false,patch:{}});
 assert.deepEqual(calls,[]);
 assert.deepEqual(await savePersonalDetails({...ctx,role:'admin'},{name:'A'},{name:'B'}),{changed:true,patch:{name:'B'}});
 assert.deepEqual(await savePersonalDetails(ctx,{name:'A'},{name:'B'}),{changed:true,patch:{name:'B'}});
 await savePersonalDetails({...ctx,role:'school'},{representative:'A'},{representative:'B'});
 assert.deepEqual(calls,[['users/test/preferences/personal',{name:'B'},{merge:true}],['users/test',{name:'B'}],['schools/test',{representative:'B'}]]);
});
test('permission denial rejects the save rather than reporting success',async()=>{
 const denied=Object.assign(Error('denied'),{code:'permission-denied'}),ctx={role:'student',uid:'test',db:{},fs:{doc:(_, ...p)=>p.join('/'),updateDoc:async()=>{throw denied}}};
 await assert.rejects(savePersonalDetails(ctx,{name:'A'},{name:'B'}),e=>e===denied);
});

