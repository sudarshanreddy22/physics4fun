const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const read=p=>fs.readFileSync(path.resolve(__dirname,'..',p),'utf8');
test('Prime Time practice matches Grade 6 Measurement of Length and Motion format',()=>{
  const c={window:{}};vm.runInNewContext(read('boards/cbse/grade6/prime-time/mocktest.js'),c);
  const d=JSON.parse(JSON.stringify(c.window.mockTestData));
  assert.equal(d.title,'Prime Time');assert.equal(d.duration,20);assert.equal(d.sets.length,5);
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
      assert.ok(Object.hasOwn(q.options,q.answer));assert.ok(q.topic&&q.explanation);
      if(['HCF','LCM'].includes(q.topic))assert.match(q.explanation,new RegExp('Why '+q.topic));
    }
  }
  assert.equal(seen.size,75);
});
test('Prime Time is selectable and shares the established mock renderer',()=>{
  const h=read('learning-interface.html'), e=read('learning-engine.js'), s=read('learning-session.js');
  assert.match(h,/selectChapter\('Prime Time','6','🔢',this,false,'prime-time'\)/);
  assert.match(h,/function renderPracticeSets\(d,wrap\)/);
  assert.match(h,/\['prime-time','Prime Time'\]/);
  assert.match(e,/\['ch2','prime-time'\]\.includes\(CUR.slug\)/);
  assert.match(s,/\['ch2','prime-time'\]\.includes\(x.slug\)/);
});
