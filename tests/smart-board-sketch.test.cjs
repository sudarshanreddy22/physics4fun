const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const core=require('../smart-board-sketch-core.js');
test('every supported template is recognized, including multi-stroke diagrams',()=>{
  for(const t of core.templates)assert.equal(core.rank(t.strokes)[0]?.name,t.name,t.name);
});
test('recognizes translated, scaled and imperfect hand-drawn strokes',()=>{
  let seed=124;const rand=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);
  for(const t of core.templates){
    const sketch=t.strokes.map(st=>st.map(([x,y])=>({x:x*1.5+180+(rand()-.5)*7,y:y*1.5+40+(rand()-.5)*7})));
    assert.ok(core.rank(sketch).slice(0,3).some(r=>r.name===t.name),t.name);
  }
});
test('subject filter and empty input',()=>{
  const car=core.templates.find(t=>t.name==='Car');
  assert.equal(core.rank(car.strokes,'Physics')[0].name,'Car');
  assert.ok(core.rank(car.strokes,'Mathematics').every(r=>r.subject==='Mathematics'));
  assert.deepEqual(core.rank([]),[]);
  assert.deepEqual(core.rank([[[1,1]]]),[]);
  assert.deepEqual(core.bounds([[{x:2,y:4},{x:11,y:19}]]),{x:2,y:4,w:9,h:15});
});
test('every teaching match refers to an available diagram',()=>{
  const root=__dirname+'/../',window={};
  vm.runInNewContext(fs.readFileSync(root+'smart-board-diagrams.js','utf8'),{window});
  const html=fs.readFileSync(root+'smart-board.html','utf8');
  for(const entry of core.catalog){
    assert.ok(entry.body||Object.hasOwn(window.P4F_EXTRA_DIAGRAMS.shapes,entry.name)||html.includes(entry.name+':')||html.includes("'"+entry.name+"':"),entry.name);
  }
});
