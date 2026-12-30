const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const chapter='boards/cbse/grade6/ch2/';
function load(name,global){const context={window:{}};vm.runInNewContext(read(chapter+name),context);return JSON.parse(JSON.stringify(context.window[global]));}
test('Curiosity grade 6 chapter notes cover the complete syllabus',()=>{
  const d=load('notes.js','chapterNotes');
  assert.equal(d.title,'Measurement of Length and Motion');assert.equal(d.grade,6);
  const text=d.sections.map(s=>s.heading+' '+s.content).join(' ');
  for(const topic of ['standard units','SI units','Conversion of length','Measuring instruments','Correct method','broken scale','curved length','reference point','Rest and motion','Linear motion','Circular motion','Oscillatory motion','Periodic motion','Activity-based applications'])assert.ok(text.toLowerCase().includes(topic.toLowerCase()),topic);
  assert.equal(new Set(d.sections.map(s=>s.heading)).size,d.sections.length);
  assert.ok(d.sections.every(s=>s.content.length>80&&s.icon));
});
test('five unique single-answer sets, 15 questions and explanations each',()=>{
  const d=load('mocktest.js','mockTestData');
  assert.equal(d.title,'Measurement of Length and Motion');assert.equal(d.sets.length,5);
  const seen=new Set();
  for(const [i,s] of d.sets.entries()){
    assert.equal(s.title,'Set '+(i+1));assert.equal(s.duration,20);assert.equal(s.totalMarks,15);assert.equal(s.questions.length,15);
    assert.equal(s.questions.filter(q=>q.difficulty==='Easy').length,12);
    assert.equal(s.questions.filter(q=>q.difficulty==='Moderate').length,3);
    for(const a of 'ABCD')assert.ok(s.questions.filter(q=>q.answer===a).length>=3);
    for(const q of s.questions){
      assert.ok(!seen.has(q.question),q.question);seen.add(q.question);
      assert.deepEqual(Object.keys(q.options),['A','B','C','D']);
      assert.equal(new Set(Object.values(q.options)).size,4);
      assert.ok(Object.hasOwn(q.options,q.answer));assert.ok(q.explanation&&q.topic);
    }
  }
  assert.equal(seen.size,75);
});
test('CBSE grade 6 chapter is routed to the intended resource and existing mock renderer',()=>{
  const h=read('learning-interface.html');
  assert.match(h,/selectChapter\('Measurement of Length and Motion','6','📏',this,false,'ch2'\)/);
  assert.match(h,/id="btn-iit-practice"[^>]+onclick="switchSection\('mock',this\)"/);
  assert.match(h,/function renderPracticeSets\(d,wrap\)/);
  assert.match(h,/learning-engine.js\?v=20261230.prime-time-mock.1/);
  const e=read('learning-engine.js');const snippet=e.slice(e.indexOf('const PYQ_GRADES'),e.indexOf('function switchSection('));
  const els=new Map(),CUR={grade:'cbse-g6',slug:'ch2'};
  const context={CUR,document:{getElementById:id=>{if(!els.has(id))els.set(id,{style:{display:'none'}});return els.get(id);}},isIITFoundation:()=>CUR.grade.startsWith('iit-'),isCISCECambridge:()=>false,configurePlayLearnForBoard(){},switchSection(){}};
  vm.runInNewContext(snippet,context);
  for(const [grade,slug,expected] of [['cbse-g6','ch2','flex'],['cbse-g6','prime-time','flex'],['cbse-g6','ch1','none'],['cbse-g7','ch2','none'],['iit-f-g6','kinematics','flex'],['cbse-g6','ch2','flex']]){
    Object.assign(CUR,{grade,slug});context.updateSectionVisibility();assert.equal(els.get('btn-iit-practice').style.display,expected,grade+'/'+slug);
  }
});
test('dashboard session advertises practice file for the target but not unrelated CBSE chapters',()=>{
  const window={},grade={value:'cbse-g6'};
  const context={window,document:{documentElement:{classList:{contains:()=>true}},getElementById:x=>x==='p4fClassSelect'?grade:{},addEventListener(){}},GRADE_ID_MAP:{'cbse-g6':['cbse','6'],'cbse-g7':['cbse','7'],'iit-f-g6':['iit-foundation','6']},parseGradeId:g=>context.GRADE_ID_MAP[g]};
  vm.runInNewContext(read('learning-session.js'),context);
  const files=slug=>window.p4fSession.files({grade:grade.value,slug});
  assert.equal(files('ch2').practice,'/boards/cbse/grade6/ch2/mocktest.js');
  assert.equal(files('prime-time').practice,'/boards/cbse/grade6/prime-time/mocktest.js');
  assert.equal(files('ch1').practice,undefined);
  grade.value='cbse-g7';assert.equal(files('ch2').practice,undefined);
  grade.value='iit-f-g6';assert.equal(files('kinematics').practice,'/boards/iit-foundation/grade6/kinematics/mocktest.js');
});
