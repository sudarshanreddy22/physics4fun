const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
test('live pen moves do not redraw the previous page; final stroke paints once and defers save',()=>{
  let redraws=0,finalPaints=0,saves=0,strokeSegments=0,timers=new Map(),tid=0;
  const makeCtx=()=>new Proxy({stroke(){strokeSegments++}},{get(t,k){return t[k]??(()=>{})},set(t,k,v){t[k]=v;return true}});
  const live={width:300,height:150,style:{},setAttribute(){},getContext:makeCtx};
  const page={bg:'White',items:[]},c={width:1000,height:700,after(){},addEventListener(){}};
  const sandbox={document:{createElement:()=>live,addEventListener(){}},window:{addEventListener(){}},c,ctx:makeCtx(),board:{},draft:null,tool:'pen',zoom:1,ox:0,oy:0,devicePixelRatio:1,p:()=>page,paint(){finalPaints++},draw(){redraws++},save(){saves++},setTimeout(fn){timers.set(++tid,fn);return tid},clearTimeout(id){timers.delete(id)}};
  sandbox.change=()=>{sandbox.draw();sandbox.save()};
  c.onpointerdown=e=>{sandbox.draft={type:'pen',width:3,color:'#111111',points:[{x:1,y:1}]};sandbox.draw()};
  c.onpointermove=e=>{sandbox.draft.points.push({x:e.x,y:e.y});sandbox.draw()};
  c.onpointerup=()=>{page.items.push(sandbox.draft);sandbox.draft=null;sandbox.change()};
  c.onpointercancel=()=>{sandbox.draft=null;sandbox.draw()};
  vm.runInNewContext(fs.readFileSync(__dirname+'/../smart-board-responsive-ink.js','utf8'),sandbox);
  c.onpointerdown({pointerId:1});for(let i=2;i<102;i++)c.onpointermove({pointerId:1,x:i,y:i});
  assert.equal(redraws,0);assert.equal(strokeSegments,100);
  c.onpointerup({pointerId:1});assert.equal(finalPaints,1);assert.equal(page.items.length,1);assert.equal(redraws,0);assert.equal(saves,0);
  assert.equal(timers.size,1);for(const fn of [...timers.values()])fn();assert.equal(saves,1);
  c.onpointerdown({pointerId:2});c.onpointercancel({pointerId:2});assert.equal(page.items.length,1);assert.equal(redraws,1);
});
