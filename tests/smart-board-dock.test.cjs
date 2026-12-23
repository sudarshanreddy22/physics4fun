const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const core=require('../smart-board-dock-core.js');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
test('eraser clips a long sparse stroke at the actual circle boundaries',()=>{
 const input=[{x:0,y:0,pressure:.2},{x:100,y:0,pressure:.8}],res=core.clipStroke(input,{x:50,y:0},10);
 assert.equal(res.changed,true);assert.equal(res.parts.length,2);
 assert.equal(res.parts[0][0].x,0);assert.equal(res.parts[0].at(-1).x,40);
 assert.equal(res.parts[1][0].x,60);assert.equal(res.parts[1].at(-1).x,100);
 assert.ok(Math.abs(res.parts[0].at(-1).pressure-.44)<1e-8);
 assert.deepEqual(input,[{x:0,y:0,pressure:.2},{x:100,y:0,pressure:.8}]);
});
test('eraser size, no-hit, contained stroke, and single dot removal',()=>{
 const stroke=[{x:0,y:0},{x:10,y:0}];
 assert.equal(core.eraserSize(1000),120);assert.equal(core.eraserSize(0),8);
 assert.equal(core.eraserSize('invalid'),36);assert.equal(core.eraserSize(46),46);
 assert.equal(core.clipStroke(stroke,{x:40,y:40},3).parts[0],stroke);
 assert.deepEqual(core.clipStroke(stroke,{x:5,y:0},10).parts,[]);
 assert.deepEqual(core.clipStroke([{x:1,y:1}],{x:0,y:0},5).parts,[]);
 assert.equal(core.clipStroke([{x:10,y:0}],{x:0,y:0},5).changed,false);
});
test('stroke erasing sweep interpolates fast moves and handle stays on screen',()=>{
 const samples=core.sweep({x:0,y:0},{x:100,y:0},10);
 assert.ok(samples.length>=15);assert.equal(samples.at(-1).x,100);assert.ok(samples[0].x<=6.5);
 assert.equal(core.handleY(-1,800,50),33);
 assert.equal(core.handleY(2,800,50,120),647);
 for(const pos of [0,.1,.5,.9,1]){
  const y=core.handleY(pos,480,54,72);
  assert.ok(Math.abs(core.handleFraction(y,480,54,72)-pos)<1e-8)
 }
});
test('dock uses original command nodes and separate background and per-tip colour controls',()=>{
 const layout=read('smart-board-layout.js'),toolbar=read('smart-board-toolbar.js'),next=read('smart-board-next.js'),html=read('smart-board.html'),css=read('smart-board-toolbar.css');
 assert.ok(html.indexOf('smart-board-dock-core.js')<html.indexOf('smart-board-layout.js'));
 for(const key of ['pen','highlight','areaerase','lasso','pan','undo','redo','save','full'])assert.ok(toolbar.includes("findByKey('"+key+"')"),key);
 assert.match(toolbar,/window\.P4FBoardAreaSelection\.deleteButton/);
 assert.match(next,/deleteButton:deleteGroup/);assert.match(next,/dockCore\.clipStroke\(i\.points/);
 assert.match(next,/sweepErase\(point\(e\)\)/);
 assert.match(layout,/studio-background-panel/);assert.match(layout,/studioTipColor/);assert.match(layout,/palette\.trigger=colour/);
 assert.match(layout,/studio-page-panel/);assert.match(layout,/board\.index=index;change\(\)/);
 assert.match(layout,/collapse\.onpointermove/);assert.match(layout,/saveHandle\(\)/);
 assert.match(css,/touch-action:none/);assert.match(css,/max-width:380px/);
});
