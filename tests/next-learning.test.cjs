const test=require('node:test'),assert=require('node:assert/strict'),C=require('../next-learning-core.js');
test('original numerical questions have correct answers and deterministic daily challenge',()=>{
  for(const t of C.topics)for(let i=0;i<100;i++){
    const q=C.question(t.id,i);assert.ok(Number.isFinite(q.value));assert.ok(q.value>0);assert.equal(q.id,t.id);assert.ok(q.prompt.length>10);assert.ok(q.solution.includes(t.formula));
  }
  assert.deepEqual(C.daily(9,'2026-12-22'),C.daily(9,'2026-12-22'));assert.equal(C.day(Date.parse('2026-12-21T19:00Z')),'2026-12-22');
});
test('mastery weights marks rather than averaging test percentages and separates boards',()=>{
  const v=C.mastery([{chapter:'Vectors',board:'IITF',score:2,total:10},{chapter:'Vectors',board:'IITF',score:1,total:2},{chapter:'Vectors',board:'CBSE',score:9,total:10},{chapter:'Bad',score:5,total:0}]);
  assert.equal(v.length,2);assert.equal(v[0].percent,25);assert.equal(v[0].attempts,2);assert.equal(v[1].percent,90);
  assert.equal(C.recommended([{chapter:'Vectors',score:1,total:10}],9)[0].id,'vector');
  assert.ok(C.recommended([],6).every(t=>t.grade<=6));
});
test('spaced repetition increases intervals and resets after difficulty',()=>{
 const time=Date.parse('2026-12-22T03:00Z');let state=C.schedule(null,true,time);assert.equal(state.due,'2026-12-23');state=C.schedule(state,true,time);assert.equal(state.due,'2026-12-25');assert.equal(C.schedule(state,false,time).repeat,0);
});
