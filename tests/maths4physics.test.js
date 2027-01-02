'use strict';
const assert=require('node:assert/strict');
const C=require('../maths4physics-core.js');
assert.equal(C.topics.length,31);
const m=(id,...args)=>C.topics.find(t=>t.id===id).model(...args).answer;
assert.equal(m('tables',20,20),400);
assert.equal(m('addition',7,4),11);
assert.equal(m('subtraction',4,7),-3);
assert.equal(m('multiplication',7,4),28);
assert.equal(m('division',7,4),7);
assert.equal(m('maths-battle',7,4,3),28);
assert.equal(m('place-value',2,4,6),246);
assert.equal(m('lcm',4,6),12);
assert.equal(m('hcf',12,18),6);
assert.equal(m('estimate',45),50);
assert.equal(m('significant',995,2),1000);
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
const table=C.topics.find(t=>t.id==='tables');
for(let n=1;n<=20;n++)for(const mode of ['direct','reverse','missing','mixed'])for(const limit of [10,20]){
 const qs=C.game(table,rng,{table:n,mode,limit});
 assert.equal(qs.length,5);
 for(const q of qs){assert.equal(q.options.length,4);assert.ok(q.options.includes(q.answer));}
}
assert.deepEqual(C.score({a:5,b:4,c:1}),{xp:200,mastered:2,completed:3});
console.log(C.topics.length+' models and '+C.topics.length*100+' randomized games passed.');
