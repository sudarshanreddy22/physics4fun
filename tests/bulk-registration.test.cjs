const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const core=require('../bulk-registration-core');
const student={name:'Asha Reddy',email:'asha@school.edu.in',board:'CBSE',grade:'6',mobile:'9876543210'};
test('CSV supports Excel BOM, quoted commas, CRLF, and duplicate detection',()=>{
 const data='\ufeffname,email,board,grade,gender,mobile\r\n"Reddy, Asha",ASHA@school.edu.in,CBSE,6,Female,9876543210\r\nAsha,asha@school.edu.in,CBSE,6,,\r\n';
 const rows=core.read(data,'student');assert.equal(rows[0].data.name,'Reddy, Asha');assert.equal(rows[0].data.email,student.email);assert.equal(rows[0].errors.length,0);assert.match(rows[1].errors.join(),/Duplicate/);
});
test('paste-friendly tab-separated records and optional columns',()=>{
 const rows=core.read('name\temail\tboard\tgrade\nAsha\tasha@school.edu.in\tCBSE\t6','student');assert.equal(rows[0].errors.length,0);
});
test('malformed CSV, unknown fields, sample emails, invalid class/role and oversize uploads rejected',()=>{
 assert.throws(()=>core.read('name,email,password\nA,a@x.com,pass','teacher'),/Column names/);
 assert.throws(()=>core.read('name,email\n"A,a@x.com','teacher'),/Unclosed/);
 assert.throws(()=>core.read('name,email\n'+Array(201).fill('A,a@x.com').join('\n'),'teacher'),/Maximum/);
 assert.ok(core.validate({...student,grade:'13'},'student').errors.length);
 assert.ok(core.validate({...student,email:'student@example.com'},'student').errors.length);
 assert.ok(core.validate(student,'admin').errors.length);
});
test('roles and CSV formula escaping',()=>{
 assert.deepEqual(core.roles('teacher'),['student']);assert.deepEqual(core.roles('school'),['student','teacher']);assert.deepEqual(core.roles('student'),[]);
 assert.equal(core.csv([['=cmd','+a','normal']]),'\ufeff"\'=cmd","\'+a","normal"');
 assert.equal(core.read(core.sample('student'),'student').length,1);
 assert.equal(fs.readFileSync(path.join(__dirname,'../bulk-registration-core.js'),'utf8'),fs.readFileSync(path.join(__dirname,'../firebase-functions/bulk-registration-core.js'),'utf8'));
});
test('registration UI wired into every relevant dashboard and secure rules',()=>{
 for(const file of ['admin.html','teacher.html','student.html','school.html'])assert.match(fs.readFileSync(path.join(__dirname,'..',file),'utf8'),/bulk-registration\.js/);
 const rules=fs.readFileSync(path.join(__dirname,'../firestore.rules'),'utf8');
 assert.match(rules,/match \/registrationIds\/\{id\} \{\s*allow read: if false;[\s\S]*?allow update, delete: if false;/);
 assert.match(rules,/match \/bulkRegistrationUsage\/\{id\} \{ allow read, write: if false; \}/);
 assert.match(fs.readFileSync(path.join(__dirname,'../dashboard-home.js'),'utf8'),/Bulk Registration/);
});
