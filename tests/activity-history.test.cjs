const test=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'../admin-activity.js'),'utf8');
class Element{
  constructor(tag){this.tag=tag;this.children=[];this.attributes={};this.textContent='';this.isConnected=true;this.value='';this.style={};}
  append(...nodes){this.children.push(...nodes);}
  replaceChildren(...nodes){this.children.forEach(n=>{n.isConnected=false});this.children=nodes;}
  setAttribute(k,v){this.attributes[k]=v;}
  get classList(){return {add(){},remove(){}}}
  scrollIntoView(){}
}
const all=(n)=>[n,...n.children.flatMap(all)];
const text=n=>all(n).map(x=>x.textContent).join(' ');
const api=()=>{const c={document:{createElement:t=>new Element(t)},console,confirm:()=>true};vm.createContext(c);vm.runInContext(src,c);return c.P4FAdminActivity};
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
  const target=all(root).find(x=>x.tag==='button'&&text(x).includes('Assigned student'));
  assert.ok(target);target.onclick();await new Promise(r=>setImmediate(r));
  assert.deepEqual(calls,['teachingAssignments/t1/students','users/s1/activityHistory','users/s1/dashboardAttempts']);
  assert.match(text(root),/Vectors/);all(root).find(x=>x.tag==='button'&&text(x).trim()==='Mock performance').onclick();assert.match(text(root),/Mock Test 1/);
  assert.doesNotMatch(text(root),/Assign students/);
});
test('student loads own history only',async()=>{
  const {fs,calls}=fake(),root=new Element('div');
  await api().directory(root,{fs,db:{},uid:'s2',profile:{},role:'student',isCurrent:()=>true});
  assert.deepEqual(calls,['users/s2/activityHistory','users/s2/dashboardAttempts']);
  all(root).find(x=>x.tag==='button'&&text(x).trim()==='Mock performance').onclick();assert.match(text(root),/Mock Test 1/);
});
test('rules require roster and active roles, and protect private dashboard data',()=>{
  const rules=fs.readFileSync(path.join(__dirname,'../firestore.rules'),'utf8');
  assert.match(rules,/return teacher\(\) && activeStudent\(uid\)\s*&& exists\(\/databases\/\$\(database\)\/documents\/teachingAssignments\/\$\(request.auth.uid\)\/students\/\$\(uid\)\)/);
  assert.match(rules,/allow create, update: if admin\(\) && rosterTeacher\(teacherUid\) && activeStudent\(studentUid\)/);
  assert.match(rules,/\(admin\(\) \|\| canReadStudentActivity\(uid\)\)\s*&& kind in \['recent','days'\]/);
});


test('daily visits group by India time and retain repeats on different days',async()=>{
  const fs=fake().fs,root=new Element('div');
  const a=Date.parse('2026-12-16T18:29:00Z'),b=Date.parse('2026-12-16T18:31:00Z');
  fs.getDocsFromServer=async p=>p.endsWith('/activityHistory')?docs([
    ['second',{kind:'learn',title:'Vectors · Notes',board:'CBSE',grade:'cbse-g9',format:'Notes',createdAt:b}],
    ['first',{kind:'learn',title:'Vectors · Notes',board:'CBSE',grade:'cbse-g9',format:'Notes',createdAt:a}]
  ]):docs([]);
  fs.getDocFromServer=async p=>({data:()=>({data:'[]'})});
  await api().render(root,{fs,db:{},uid:'s1',profile:{role:'student'}});
  const shown=text(root);
  assert.match(shown,/2 recorded visits · 2 days/);
  assert.match(shown,/17 Dec 2026/);assert.match(shown,/16 Dec 2026/);
  assert.equal(all(root).filter(x=>x.textContent==='Vectors · Notes').length,2);
  assert.match(shown,/CBSE · Grade 9/);
  all(root).find(x=>x.tag==='button'&&text(x).trim()==='Custom').onclick();
  const from=all(root).find(x=>x.attributes['aria-label']==='From date');from.value='2026-12-17';from.onchange();
  assert.match(text(root),/1 recorded visit · 1 day/);
});
test('mock performance computes correct, incorrect, unanswered, average and improvement',async()=>{
  const fs=fake().fs,root=new Element('div');
  const first=Date.parse('2026-12-15T09:00:00Z'),second=Date.parse('2026-12-16T09:00:00Z');
  const attempt=(date,score,items)=>({date,data:JSON.stringify({value:{title:'Kinematics · Set 1',board:'iit-foundation',grade:'iit-f-g6',chapter:'Kinematics',testKey:'set1',total:4,score,seconds:95,items,stats:{'Speed':{correct:score,total:4}}}})});
  fs.getDocsFromServer=async p=>p.endsWith('/dashboardAttempts')?docs([
    ['new',attempt(second,3,[{selected:'A',correct:true},{selected:'B',correct:true},{selected:'C',correct:true},{selected:null,correct:false}])],
    ['old',attempt(first,1,[{selected:'A',correct:true},{selected:'B',correct:false},{selected:null,correct:false},{selected:null,correct:false}])]
  ]):docs([]);
  fs.getDocFromServer=async()=>({data:()=>({data:'[]'})});
  await api().render(root,{fs,db:{},uid:'s1',profile:{role:'student'}});
  all(root).find(x=>x.tag==='button'&&text(x).trim()==='Mock performance').onclick();
  const shown=text(root);
  assert.match(shown,/3\/4 · 75%/);
  assert.match(shown,/Correct 3\s+Incorrect 0\s+Unanswered 1/);
  assert.match(shown,/Correct 1\s+Incorrect 1\s+Unanswered 2/);
  assert.match(shown,/50%\s+Average score/);
  assert.match(shown,/\+50\.0 percentage points/);
  assert.match(shown,/1m 35s/);
  assert.match(shown,/Speed: 3\/4/);
});


test('teacher with no assignments never reads global users or another account history',async()=>{
  const {fs,calls}=fake(),root=new Element('div');
  fs.getDocsFromServer=async p=>{calls.push(p);return docs([])};
  await api().directory(root,{fs,db:{},uid:'t1',profile:{},role:'teacher',isCurrent:()=>true});
  assert.deepEqual(calls,['teachingAssignments/t1/students']);
  assert.match(text(root),/No students assigned/);
  assert.doesNotMatch(text(root),/Mock Test 1/);
});
test('admin can open either student or teacher activity; teacher view does not load student attempts',async()=>{
  const {fs,calls}=fake(),root=new Element('div'),get=fs.getDocsFromServer;
  fs.getDocsFromServer=async p=>{if(p==='users'){calls.push(p);return docs([['s1',{name:'Student account',role:'student'}],['t1',{name:'Teacher account',role:'teacher'}]])}return get(p)};
  await api().directory(root,{fs,db:{},uid:'admin',profile:{},role:'admin',isCurrent:()=>true});
  all(root).find(x=>x.tag==='button'&&text(x).includes('Student account')).onclick();await new Promise(r=>setImmediate(r));
  assert.ok(calls.includes('users/s1/dashboardAttempts'));
  all(root).find(x=>x.tag==='button'&&text(x).trim()==='Teacher activity').onclick();await new Promise(r=>setImmediate(r));
  all(root).find(x=>x.tag==='button'&&text(x).includes('Teacher account')).onclick();await new Promise(r=>setImmediate(r));
  assert.ok(calls.includes('users/t1/activityHistory'));assert.ok(!calls.includes('users/t1/dashboardAttempts'));
});

test('learning session identifies the exact mock set and ignores stale chapter context',()=>{
  const sessionSrc=fs.readFileSync(path.join(__dirname,'../learning-session.js'),'utf8');
  const selects={
    p4fBoardSelect:{value:'iit-f'},
    p4fClassSelect:{value:'iit-f-g6',selectedOptions:[{textContent:'Grade 6'}]},
    p4fChapterSelect:{value:'0'}
  };
  const window={p4fActivePracticeSet:{title:'Set 3',group:'WS-2',grade:'iit-f-g6',slug:'kinematics'}};
  const context={window,CUR:{grade:'iit-f-g6',slug:'kinematics',chapter:'Kinematics',section:'mock'},
    document:{getElementById:id=>selects[id],querySelector:s=>s.includes('sec-btn')?{id:'btn-iit-practice',textContent:'Mock Tests'}:{},documentElement:{classList:{contains:()=>true}},addEventListener(){}}};
  vm.createContext(context);vm.runInContext(sessionSrc,context);
  const visit=window.p4fSession.current();
  assert.equal(visit.sheet,'Set 3');assert.equal(visit.group,'WS-2');assert.equal(visit.label,'Mock Tests');
  context.CUR.slug='another-chapter';assert.equal(window.p4fSession.current().sheet,undefined);
});

test('question review displays recorded answers and can filter mistakes',async()=>{
  const {fs}=fake(),root=new Element('div');
  fs.getDocsFromServer=async p=>p.endsWith('/dashboardAttempts')?docs([['a',{date:1710000000000,data:JSON.stringify({value:{title:'Vectors',total:2,score:1,items:[
    {question:'Speed unit?',options:{A:'m/s',B:'m'},selected:'A',answer:'A',correct:true},
    {question:'Acceleration unit?',options:{A:'m/s',B:'m/s²'},selected:'A',answer:'B',correct:false,explanation:'Change in velocity per second.'}
  ]}})}]]):docs([]);
  await api().render(root,{fs,db:{},uid:'s1',profile:{role:'student'}});
  all(root).find(x=>x.tag==='button'&&text(x).trim()==='Mock performance').onclick();
  const review=all(root).find(x=>x.className==='p4f-question-review');assert.ok(review);review.open=true;review.ontoggle();
  assert.match(text(review),/Correct answer: m\/s²/);assert.match(text(review),/Student answer: m\/s/);
  const filter=all(review).find(x=>x.attributes['aria-label']==='Questions');filter.value='incorrect';filter.onchange();
  assert.match(text(review),/Acceleration unit/);assert.doesNotMatch(text(review),/Speed unit/);
});
test('same-minute identical shares group without losing records',async()=>{
  const {fs}=fake(),root=new Element('div');
  fs.getDocsFromServer=async()=>docs([['a',{kind:'share',title:'Acceleration',format:'PDF',createdAt:1710000000000}],['b',{kind:'share',title:'Acceleration',format:'PDF',createdAt:1710000001000}],['c',{kind:'export',title:'Acceleration',format:'PDF',createdAt:1710000000000}]]);
  await api().render(root,{fs,db:{},uid:'t1',profile:{role:'teacher'}});
  const group=all(root).find(x=>x.className==='p4f-event-group');assert.ok(group);
  assert.match(text(group),/×2/);
  assert.equal(all(group).find(x=>x.className==='p4f-event-repeats').children.length,2);
  assert.match(text(root),/3 records/);
});
test('assignment page is admin-only and bulk assignment/removal writes only selected roster documents',async()=>{
  const root=new Element('div'),calls=[],writes=[],members=new Map(),users=[['t1',{name:'Teacher',role:'teacher',status:'active'}],['s1',{name:'A Student',role:'student',status:'active',grade:'6',board:'CBSE'}],['s2',{name:'B Student',role:'student',status:'active',grade:'7',board:'CBSE'}],['s3',{name:'Disabled Student',role:'student',status:'disabled'}]];
  const f={collection:(_db,...p)=>p.join('/'),doc:(ref,id)=>ref+'/'+id,serverTimestamp:()=>123,getDocsFromServer:async p=>{calls.push(p);return docs(p==='users'?users:[...members])},writeBatch:()=>{const changes=[];return {set:(p,v)=>changes.push(['set',p,v]),delete:p=>changes.push(['delete',p]),commit:async()=>{for(const change of changes){writes.push(change);const id=change[1].split('/').at(-1);if(change[0]==='set')members.set(id,change[2]);else members.delete(id)}}}}};
  await api().assignments(root,{fs:f,db:{},role:'teacher'});assert.deepEqual(calls,[]);
  await api().assignments(root,{fs:f,db:{},role:'admin',teacherUid:'t1'});assert.deepEqual(calls,['users','teachingAssignments/t1/students']);
  assert.doesNotMatch(text(root),/Disabled Student/);
  all(root).find(x=>x.tag==='button'&&text(x).trim()==='Select all shown').onclick();
  await all(root).find(x=>x.tag==='button'&&text(x).trim()==='Assign selected').onclick();
  assert.equal(members.size,2);assert.equal(writes[0][1],'teachingAssignments/t1/students/s1');
  assert.deepEqual(Object.keys(writes[0][2]).sort(),['assignedAt','board','grade','name']);
  all(root).find(x=>x.tag==='button'&&text(x).trim()==='Assigned (2)').onclick();
  all(root).find(x=>x.tag==='button'&&text(x).trim()==='Select all shown').onclick();
  await all(root).find(x=>x.tag==='button'&&text(x).trim()==='Remove selected').onclick();
  assert.equal(members.size,0);assert.equal(writes.filter(x=>x[0]==='delete').length,2);
});
