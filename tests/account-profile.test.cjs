const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const A=require('../account-profile.js');
function fixture(role='student',profile={board:'CBSE',grade:'6'},request){
 const rows=new Map([[role==='school'?'schools/u':'users/u',profile],['userRequests/u',request]]);
 const db={},api={doc:(_, ...p)=>p.join('/'),serverTimestamp:()=>123,runTransaction:async(_,fn)=>{const writes=[];await fn({get:async r=>({exists:()=>rows.get(r)!==undefined,data:()=>rows.get(r)}),set:(r,val)=>writes.push([r,val])});writes.forEach(([r,v])=>rows.set(r,v))}};
 return {ctx:{role,uid:'u',db,fs:api},rows};
}
test('student request changes only the request document, never approved grade or board',async()=>{
 const {ctx,rows}=fixture();await A.submitRequest(ctx,'CBSE with IIT Foundation','7');
 assert.deepEqual(rows.get('users/u'),{board:'CBSE',grade:'6'});
 assert.deepEqual(rows.get('userRequests/u'),{board:'CBSE with IIT Foundation',grade:'7',status:'pending',updatedAt:123});
});
test('unchanged, invalid and second pending submissions are rejected',async()=>{
 const {ctx,rows}=fixture();await assert.rejects(A.submitRequest(ctx,'CBSE','6'),/different/);
 await assert.rejects(A.submitRequest(ctx,'Bogus Board','7'),/different/);
 await assert.rejects(A.submitRequest(ctx,'CBSE','13'),/different/);
 await A.submitRequest(ctx,'CBSE','7');await assert.rejects(A.submitRequest(ctx,'ICSE','8'),/awaiting/);
 assert.equal(rows.get('userRequests/u').grade,'7');
});
test('teacher requests use same approval path; rejected requests may be resubmitted',async()=>{
 const {ctx,rows}=fixture('teacher',{board:'CBSE',grade:'9'},{status:'rejected'});
 await A.submitRequest(ctx,'ICSE','10');assert.equal(rows.get('userRequests/u').status,'pending');assert.equal(rows.get('users/u').grade,'9');
});
test('school request carries school scope and no grade, leaving school profile untouched',async()=>{
 const {ctx,rows}=fixture('school',{board:'CBSE'});await assert.rejects(A.submitRequest(ctx,'ICSE','9'));
 await A.submitRequest(ctx,'ICSE','');assert.deepEqual(rows.get('userRequests/u'),{board:'ICSE',grade:'',status:'pending',updatedAt:123,scope:'school'});assert.equal(rows.get('schools/u').board,'CBSE');
});
test('all 20 avatar keys and secure approval paths are wired to production sources',()=>{
 const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8'),rules=read('firestore.rules');
 assert.equal(Object.keys(A.avatars).length,20);for(const key of Object.keys(A.avatars))assert.ok(rules.includes("'"+key+"'"));
 assert.match(rules,/changed.hasOnly\(\['name','gender','state','country','contactEmail'\]\)/);
 assert.match(rules,/resource.data.status in \['approved','rejected'\] && validRequest\(\)/);
 assert.match(rules,/admin\(\) && resource.data.status == 'pending'/);assert.match(rules,/getAfter\(/);
 for(const file of ['student.html','teacher.html','admin.html','school.html','signin.html'])assert.match(read(file),/account-profile\.js/);
 assert.match(read('admin.html'),/fs\.runTransaction\(db,async tx=>/);
});

