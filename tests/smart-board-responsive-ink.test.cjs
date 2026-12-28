const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
test('normal pen moves render on the permanent canvas without copying or replaying the page and defer save',()=>{
  let redraws=0,finalPaints=0,composites=0,saves=0,strokeSegments=0,timers=new Map(),tid=0,now=1000;
  const makeCtx=()=>new Proxy({stroke(){strokeSegments++},drawImage(){composites++}},{get(t,k){return t[k]??(()=>{})},set(t,k,v){t[k]=v;return true}});
  const live={width:300,height:150,style:{},setAttribute(){},getContext:makeCtx};
  const page={bg:'White',items:[]},c={width:1000,height:700,after(){},addEventListener(){}};
  const sandbox={Date:{now:()=>now},document:{createElement:()=>live,addEventListener(){}},window:{addEventListener(){}},c,ctx:makeCtx(),board:{},draft:null,tool:'pen',zoom:1,ox:0,oy:0,devicePixelRatio:1,p:()=>page,paint(){finalPaints++},draw(){redraws++},save(){saves++},setTimeout(fn){timers.set(++tid,fn);return tid},clearTimeout(id){timers.delete(id)}};
  sandbox.change=()=>{sandbox.draw();sandbox.save()};
  c.onpointerdown=e=>{sandbox.draft={type:'pen',width:3,color:'#111111',points:[{x:1,y:1}]};sandbox.draw()};
  c.onpointermove=e=>{sandbox.draft.points.push({x:e.x,y:e.y});sandbox.draw()};
  c.onpointerup=()=>{page.items.push(sandbox.draft);sandbox.draft=null;sandbox.change()};
  c.onpointercancel=()=>{sandbox.draft=null;sandbox.draw()};
  vm.runInNewContext(fs.readFileSync(__dirname+'/../smart-board-responsive-ink.js','utf8'),sandbox);
  c.onpointerdown({pointerId:1});for(let i=2;i<102;i++)c.onpointermove({pointerId:1,x:i,y:i});
  assert.equal(redraws,0);assert.equal(strokeSegments,100);
  c.onpointerup({pointerId:1});assert.equal(finalPaints,0);assert.equal(composites,0);assert.equal(page.items.length,1);assert.equal(redraws,0);assert.equal(saves,0);
  assert.equal(timers.size,1);now+=1500;for(const fn of [...timers.values()])fn();assert.equal(saves,1);
  c.onpointerdown({pointerId:2});c.onpointercancel({pointerId:2});assert.equal(page.items.length,1);assert.equal(redraws,1);
});

test('pen append undo stores only a delta and interleaves safely with full snapshots',()=>{
 let now=1000,clones=0;const timers=new Map();let tid=0;
 const context=()=>new Proxy({},{get(t,k){return t[k]??(()=>{})},set(t,k,v){t[k]=v;return true}});
 const live={width:20,height:20,style:{},setAttribute(){},getContext:context};
 const initial={id:'board',index:0,pages:[{bg:'White',items:[{type:'image',src:'large'.repeat(10000),points:[{x:0,y:0}]}]}]};
 const c={width:800,height:600,after(){},addEventListener(){}},s={Date:{now:()=>now},document:{createElement:()=>live,addEventListener(){}},window:{addEventListener(){}},c,ctx:context(),board:initial,draft:null,tool:'pen',zoom:1,ox:0,oy:0,devicePixelRatio:1,undo:[],redo:[],paint(){},draw(){},save(){},setTimeout(fn){timers.set(++tid,fn);return tid},clearTimeout(id){timers.delete(id)}};
 s.p=()=>s.board.pages[s.board.index];s.change=()=>{s.draw();s.save()};
 s.snapshot=()=>{clones++;s.undo.push(structuredClone(s.board));s.redo=[]};
 s.restore=(from,to)=>{if(from.length){to.push(structuredClone(s.board));s.board=from.pop();s.change()}};
 c.onpointerdown=()=>{s.draft={type:'pen',width:2,color:'#111111',points:[{x:10,y:10}]};s.draw()};
 c.onpointermove=()=>{s.draft.points.push({x:20,y:20});s.draw()};
 c.onpointerup=()=>{s.snapshot();s.p().items.push(s.draft);s.draft=null;s.change()};c.onpointercancel=()=>{s.draft=null;s.draw()};
 vm.runInNewContext(fs.readFileSync(__dirname+'/../smart-board-responsive-ink.js','utf8'),s);
 c.onpointerdown({pointerId:1});c.onpointermove({pointerId:1});c.onpointerup({pointerId:1});
 assert.equal(clones,0);assert.equal(s.undo[0].inkAppend,true);assert.ok(JSON.stringify(s.undo[0]).length<200);
 assert.equal(s.p().items.length,2);const originalInk=structuredClone(s.p().items[1]);
 s.snapshot();s.p().items[1].points[0].x=100;s.change();assert.equal(clones,1);
 s.restore(s.undo,s.redo);assert.deepEqual(s.p().items[1],originalInk);
 s.restore(s.undo,s.redo);assert.equal(s.p().items.length,1);assert.equal(s.p().items[0].type,'image');
 s.restore(s.redo,s.undo);assert.deepEqual(s.p().items[1],originalInk);
 s.restore(s.redo,s.undo);assert.equal(s.p().items[1].points[0].x,100);
});
test('activity summary avoids copying drawing arrays and cloud drain respects active ink',()=>{
 const core=require('../smart-board-books-core.js');
 const previous={id:'1',name:'Board',index:0,pages:[{bg:'White',itemCount:1000,lastItemType:'pen'}]},next={...previous,pages:[{bg:'White',itemCount:1001,lastItemType:'pen'}]};
 assert.equal(core.difference(previous,next,'pen'),'Write stroke');
 const source=fs.readFileSync(__dirname+'/../smart-board-books.js','utf8');
 assert.match(source,/itemCount:page.items.length/);assert.doesNotMatch(source,/items:page.items.slice\(\)/);
 const sync=fs.readFileSync(__dirname+'/../smart-board-workspace-sync.js','utf8');
 assert.match(sync,/if\(writing\(\)\)\{schedule\(600\);return\}/);
});


const InkCore=require('../smart-board-ink-core.js');
test('4K and high-DPI touch displays get bounded raster budgets without changing board coordinates',()=>{
 const low={touch:true,memory:4,cores:4},w=3840,h=2160;
 const fast=InkCore.backingSize(w,h,2,'auto',low);assert.deepEqual(fast,{ratio:.5,width:1920,height:1080});
 const balanced=InkCore.backingSize(w,h,2,'auto',{touch:true,memory:8,cores:8});assert.deepEqual(balanced,{ratio:.5,width:1920,height:1080});
 const desktop=InkCore.backingSize(w,h,2,'auto',{touch:false,memory:8,cores:8});assert.deepEqual(desktop,{ratio:2/3,width:2560,height:1440});
 const detail=InkCore.backingSize(w,h,2,'detail',low);assert.deepEqual(detail,{ratio:1,width:3840,height:2160});
 assert.equal(InkCore.pixelRatio(1366,768,1,'auto',{}),1);
 assert.ok(InkCore.backingSize(800,450,2,'auto',{}).ratio===2);
 assert.deepEqual(InkCore.clippedRect({x:-10,y:20.4,r:55.1,b:300},200,200),{x:0,y:20,w:56,h:180});
});
test('raw/coalesced input deduplicates samples, retains pressure, rejects stale points and keeps the final position',()=>{
 const stroke={pressureStroke:true,points:[{x:10,y:10,pressure:.5}]},state=InkCore.sampler({timeStamp:0});
 const ev=(x,y,t,pressure=.5)=>({clientX:x,clientY:y,timeStamp:t,pressure}),point=e=>({x:e.clientX,y:e.clientY});
 const a=ev(11,12,1,.6),b=ev(13,14,2,.7),c=ev(16,18,3,.8);
 assert.equal(InkCore.appendSamples(stroke,a,state,point,1),1);
 assert.equal(InkCore.appendSamples(stroke,{...c,getCoalescedEvents:()=>[a,b,c]},state,point,1),2);
 assert.equal(InkCore.appendSamples(stroke,{...c,getCoalescedEvents:()=>[a,b,c]},state,point,1),0);
 assert.equal(InkCore.appendSamples(stroke,ev(20,21,4,0),state,point,1),1);
 assert.deepEqual(stroke.points.at(-1),{x:20,y:21,pressure:.8});
 assert.equal(stroke.points.length,5);
});
test('IFP direct raw input bypasses downstream UI redraws on a populated page; commits a bounded raster, saves only after idle',()=>{
 let uiUpdates=0,baseMoves=0,redraws=0,saves=0,painted=0,now=1000,timerId=0,idleId=0,rects=[],strokes=0;
 const timers=new Map(),idle=new Map(),listeners=new Map(),page={bg:'Black',items:Array.from({length:500},()=>({type:'pen',points:[{x:0,y:0}]}))};
 const makeCtx=()=>new Proxy({stroke(){strokes++},drawImage(...args){rects.push({args,alpha:this.globalAlpha})}},{get(t,k){return t[k]??(()=>{})},set(t,k,v){t[k]=v;return true}});
 const live={width:300,height:150,style:{},setAttribute(){},getContext:makeCtx};
 const c={width:1920,height:1080,after(){},addEventListener(k,f){listeners.set(k,f)}};
 const s={window:{P4FBoardInkCore:InkCore,addEventListener(){},requestIdleCallback(fn){idle.set(++idleId,fn);return idleId},cancelIdleCallback(id){idle.delete(id)}},Date:{now:()=>now},document:{createElement:()=>live,addEventListener(){}},c,ctx:makeCtx(),board:{id:'b'},draft:null,tool:'highlight',zoom:1,ox:0,oy:0,devicePixelRatio:2,boardPixelRatio:.5,p:()=>page,point:e=>({x:e.clientX,y:e.clientY}),paint(){painted++},draw(){redraws++},save(){saves++},setTimeout(fn){timers.set(++timerId,fn);return timerId},clearTimeout(id){timers.delete(id)}};
 s.change=()=>{s.draw();s.save()};c.onpointerdown=e=>{s.draft={type:s.tool,width:10,color:'#ffff00',points:[s.point(e)]};if(!s.window.P4FBoardInk.isStarting())s.draw()};
 c.onpointermove=()=>{baseMoves++;s.draw()};c.onpointerup=()=>{page.items.push(s.draft);s.draft=null;s.change()};c.onpointercancel=()=>{s.draft=null;s.draw()};
 vm.runInNewContext(fs.readFileSync(__dirname+'/../smart-board-responsive-ink.js','utf8'),s);
 const inner=s.draw;s.draw=()=>{uiUpdates++;inner()};
 const ev=(x,y,t)=>({pointerId:1,pointerType:'touch',clientX:x,clientY:y,timeStamp:t});
 c.onpointerdown(ev(100,100,1));
 for(let i=2;i<=800;i++){const e=ev(100+i/2,100+i/4,i);listeners.get('pointerrawupdate')(e);c.onpointermove(e)}
 assert.equal(s.draft.points.length,800);assert.equal(baseMoves,0);assert.equal(uiUpdates,0);assert.equal(redraws,0);assert.equal(strokes,799);
 // A late image-load draw does not clear or rebuild the board during writing.
 s.draw();assert.equal(redraws,0);
 c.onpointerup(ev(501,300,801));assert.equal(page.items.length,501);assert.equal(painted,0);assert.equal(rects.length,1);assert.equal(rects[0].alpha,.25);
 const [source,x,y,w,h]=rects[0].args;assert.equal(source,live);assert.ok(w<300&&h<200);assert.equal(saves,0);
 now+=1500;for(const [id,f] of [...timers]){timers.delete(id);f()}assert.equal(saves,0);assert.equal(idle.size,1);
 for(const [id,f] of [...idle]){idle.delete(id);f()}assert.equal(saves,1);assert.equal(redraws,1);
});

test('opaque IFP pen responds during input without overlay allocation work, copies or redraw; cancellation and conversion rebuild safely',()=>{
 const page={bg:'Black',items:[]},handlers=new Map(),timers=new Map();let timer=0,now=1000,redraws=0,paints=0,saves=0,convert=false;
 const calls={main:[],overlay:[]};const context=name=>new Proxy({},{get(t,k){return t[k]??((...args)=>calls[name].push([k,...args]))},set(t,k,v){t[k]=v;return true}});
 const main=context('main'),overlay=context('overlay'),live={width:300,height:150,style:{},setAttribute(){},getContext:()=>overlay};
 const c={width:1920,height:1080,after(){},addEventListener(k,f){handlers.set(k,f)}};
 const s={window:{P4FBoardInkCore:InkCore,addEventListener(){}},Date:{now:()=>now},document:{createElement:()=>live,addEventListener(){}},c,ctx:main,board:{id:'ifp'},draft:null,tool:'pen',zoom:1,ox:0,oy:0,devicePixelRatio:1,boardPixelRatio:.5,p:()=>page,point:e=>({x:(e.clientX-s.ox)/s.zoom,y:(e.clientY-s.oy)/s.zoom}),paint(){paints++},draw(){redraws++},save(){saves++},setTimeout(fn){timers.set(++timer,fn);return timer},clearTimeout(id){timers.delete(id)}};
 s.change=()=>{s.draw();s.save()};c.onpointerdown=e=>{s.draft={type:'pen',width:4,color:'#ffffff',points:[s.point(e)]};if(!s.window.P4FBoardInk.isStarting())s.draw()};
 c.onpointermove=()=>{throw Error('input should bypass UI and old move handler')};c.onpointerup=()=>{if(convert){s.draft.type='line';s.draft.points=[s.draft.points[0],s.draft.points.at(-1)]}page.items.push(s.draft);s.draft=null;s.change()};c.onpointercancel=()=>{s.draft=null;s.draw()};
 vm.runInNewContext(fs.readFileSync(__dirname+'/../smart-board-responsive-ink.js','utf8'),s);
 const event=(x,y,t,id=7)=>({pointerId:id,pointerType:'touch',clientX:x,clientY:y,timeStamp:t,cancelable:true,preventDefault(){}});
 c.onpointerdown(event(64,64,1));assert.equal(live.hidden,true);assert.ok(calls.main.some(x=>x[0]==='arc'));assert.equal(calls.overlay.length,0);
 for(let i=2;i<=1000;i++){const e=event(64+i,64+i/2,i);handlers.get('pointerrawupdate')(e);c.onpointermove(e)}
 assert.equal(s.draft.points.length,1000);assert.equal(calls.main.filter(x=>x[0]==='stroke').length,999);assert.equal(redraws,0);assert.equal(saves,0);
 c.onpointerup(event(1065,565,1001));assert.equal(page.items[0].points.at(-1).x,1065);assert.equal(calls.main.filter(x=>x[0]==='drawImage').length,0);assert.equal(calls.overlay.length,0);assert.equal(redraws,0);assert.equal(paints,0);
 c.onpointerdown(event(100,100,1101));c.onpointercancel(event(100,100,1102));assert.equal(redraws,1);assert.equal(page.items.length,1);
 convert=true;c.onpointerdown(event(100,100,1200));c.onpointermove(event(200,200,1201));c.onpointerup(event(300,300,1202));assert.equal(page.items[1].type,'line');assert.equal(redraws,2);assert.equal(live.hidden,true);
 now+=1500;for(const [id,f] of [...timers]){timers.delete(id);f()}assert.equal(saves,1);
});
test('board requests opaque desynchronized rendering and deploys fresh ink assets',()=>{
 const html=fs.readFileSync(__dirname+'/../smart-board.html','utf8');
 assert.match(html,/getContext\('2d',\{alpha:false,desynchronized:true\}\)/);
 assert.match(html,/smart-board-responsive-ink\.js\?v=ifp3/);
 assert.match(html,/smart-board-ink-core\.js\?v=ifp3/);
});
