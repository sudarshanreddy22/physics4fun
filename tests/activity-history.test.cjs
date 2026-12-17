const test=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'../admin-activity.js'),'utf8');
class Element{
  constructor(tag){this.tag=tag;this.children=[];this.attributes={};this.textContent='';this.isConnected=true;this.value='';}
  append(...nodes){this.children.push(...nodes);}
  replaceChildren(...nodes){this.children.forEach(n=>{n.isConnected=false});this.children=nodes;}
  setAttribute(k,v){this.attributes[k]=v;}
  get classList(){return {add(){}}}
  scrollIntoView(){}
}
const all=(n)=>[n,...n.children.flatMap(all)];
const text=n=>all(n).map(x=>x.textContent).join(' ');
const api=()=>{const c={document:{createElement:t=>new Element(t)},console};vm.createContext(c);vm.runInContext(src,c);return c.P4FAdminActivity};
const docs=(rows)=>({docs:rows.map(([id,data])=>({id,data:()=>data}))});
function fake(){
  const calls=[];
  const fs={
    collection:(_db,...p)=>p.join('/'),doc:(_db,...p)=>p.join('/'),
    query:(p)=>p,orderBy:()=>'',limit:()=>'',startAfter:()=>'',
    getDocsFromServer:async p=>{calls.push(p);if(p==='teachingAssignments/t1/students')return docs([['s1',{name:'Assigned student',grade:'6'}]]);if(p.endsWith('/activityHistory'))return docs([['e1',{kind:'sign-in',title:'Signed in',createdAt:1234}]]);if(p.endsWith('/dashboardAttempts'))return docs([['a1',{date:2345,data:JSON.stringify({id:'a',at:2345,value:{title:'Mock Test 1',stats:{correct:4}}})}]]);throw Error('unexpected '+p)},
    getDocFromServer:async p=>({data:()=>({data:JSON.stringify(p.endsWith('/days')?[{id:'d',at:1,value:'2026-12-17'}]:[{id:'r',at:1,value:{name:'Vectors',day:'2026-12-17',section:'notes'}}])})})
  };return {calls,fs};
}
test('teacher directory reads only its own roster, then one selected assigned student',async()=>{
  const {fs,calls}=fake(),root=new Element('div');
  await api().directory(root,{fs,db:{},uid:'t1',profile:{},role:'teacher',isCurrent:()=>true});
  assert.deepEqual(calls,['teachingAssignments/t1/students']);
  const target=all(root).find(x=>x.tag==='button'&&x.textContent.includes('Assigned student'));
  assert.ok(target);target.onclick();await new Promise(r=>setImmediate(r));
  assert.deepEqual(calls,['teachingAssignments/t1/students','users/s1/activityHistory','users/s1/dashboardAttempts']);
  assert.match(text(root),/Mock Test 1/);assert.match(text(root),/Vectors/);
  assert.doesNotMatch(text(root),/Assign students/);
});
test('student loads own history only',async()=>{
  const {fs,calls}=fake(),root=new Element('div');
  await api().directory(root,{fs,db:{},uid:'s2',profile:{},role:'student',isCurrent:()=>true});
  assert.deepEqual(calls,['users/s2/activityHistory','users/s2/dashboardAttempts']);
  assert.match(text(root),/Mock Test 1/);
});
test('rules require roster and active roles, and protect private dashboard data',()=>{
  const rules=fs.readFileSync(path.join(__dirname,'../firestore.rules'),'utf8');
  assert.match(rules,/return teacher\(\) && activeStudent\(uid\)\s*&& exists\(\/databases\/\$\(database\)\/documents\/teachingAssignments\/\$\(request.auth.uid\)\/students\/\$\(uid\)\)/);
  assert.match(rules,/allow create, update: if admin\(\) && rosterTeacher\(teacherUid\) && activeStudent\(studentUid\)/);
  assert.match(rules,/\(admin\(\) \|\| canReadStudentActivity\(uid\)\)\s*&& kind in \['recent','days'\]/);
});
