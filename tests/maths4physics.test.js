'use strict';
const assert=require('node:assert/strict');
const C=require('../maths4physics-core.js');
assert.equal(C.topics.length,20);
const m=(id,...args)=>C.topics.find(t=>t.id===id).model(...args).answer;
assert.equal(m('integers',-3,7),4);
assert.equal(m('operations',2,3,4),14);
assert.equal(m('fractions',2,5,20),8);
assert.equal(m('decimals',60,75),45);
assert.equal(m('ratio',4,5),20);
assert.equal(m('units',4,2),4000);
assert.equal(m('powers',3,4),81);
assert.equal(m('roots',5),5);
assert.equal(m('inverse',60,4),15);
assert.equal(m('notation',3,-4),.0003);
assert.equal(m('algebra',3,4),4);
assert.equal(m('geometry',6,4,3),72);
assert.equal(m('pythagoras',3,4),5);
assert.equal(m('trig',10,30),5);
assert.equal(m('graphs',2,3,5),3);
assert.equal(m('vectors',5,5,60),8.66025404);
assert.ok(m('vectors',5,5,180)<1e-9);
assert.equal(m('statistics',9,10,11),10);
assert.equal(m('derivative',2,3),12);
assert.equal(m('integral',3,4),24);
assert.equal(m('logs',3),3);
let seed=37;
const rng=()=>((seed=(seed*1664525+1013904223)>>>0)/2**32);
for(const t of C.topics){
  for(let n=0;n<100;n++){
    const game=C.game(t,rng);
    assert.equal(game.length,5,t.id);
    assert.equal(new Set(game.map(q=>q.prompt)).size,5);
    for(const q of game){
      assert.equal(q.options.length,4,t.id);
      assert.equal(new Set(q.options).size,4);
      assert.ok(q.options.includes(q.answer));
      assert.ok(Number.isFinite(Number(q.answer)),t.id);
      assert.ok(q.solution&&q.explanation);
    }
  }
}
assert.deepEqual(C.score({a:5,b:4,c:1}),{xp:200,mastered:2,completed:3});
console.log('20 models and 2,000 randomized games passed.');
