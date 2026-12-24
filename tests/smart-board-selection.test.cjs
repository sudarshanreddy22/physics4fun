const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
test('area selections can move freely, clone independently, delete and ignore locked items',()=>{
 const file=fs.readFileSync(__dirname+'/../smart-board-next.js','utf8');
 const code=file.slice(file.indexOf('const originalDraw=draw;'),file.indexOf('// Presentation tools:'));
 const page={items:[{type:'pen',width:2,points:[{x:10,y:10},{x:20,y:20}]},{type:'pen',width:2,points:[{x:100,y:100},{x:120,y:120}],locked:true}],hiddenLayers:[]};
 const controls={};let snapshots=0,changes=0;
 const node=()=>({hidden:false,style:{},append(){},setAttribute(){}}),canvas={setPointerCapture(){},addEventListener(){}},ctx=new Proxy({},{get:()=>()=>{},set:()=>true});
 const s={window:{P4FBoardDockCore:require('../smart-board-dock-core.js')},choose(t){s.tool=t},p:()=>page,c:canvas,ctx,sel:{current:()=>null},editSim:{},refreshInline(){},el:node,document:{body:{append(){}}},button(root,label,action){const n=node();controls[label]=action;return n},selectedItems:[],lasso:null,special:null,groupDrag:null,tool:'lasso',zoom:1,ox:0,oy:0,devicePixelRatio:1,draw(){},paint(){},change(){changes++;s.draw()},snapshot(){snapshots++},clone:i=>JSON.parse(JSON.stringify(i)),point:e=>({x:e.clientX,y:e.clientY}),hit:()=>0,requestAnimationFrame:()=>1,cancelAnimationFrame(){},clearTimeout(){},setTimeout(){},draft:null,magic:false,M:{}};
 canvas.onpointerdown=canvas.onpointermove=canvas.onpointerup=canvas.onpointercancel=()=>{};
 vm.runInNewContext(code,s);
 const ev=(x,y)=>({pointerId:1,pointerType:'mouse',button:0,clientX:x,clientY:y});
 canvas.onpointerdown(ev(0,0));canvas.onpointermove(ev(30,30));canvas.onpointerup(ev(30,30));assert.equal(s.selectedItems.length,1);
 canvas.onpointerdown(ev(15,15));canvas.onpointermove(ev(48,62));canvas.onpointerup(ev(48,62));assert.equal(page.items[0].points[0].x,43);assert.equal(page.items[0].points[0].y,57);
 controls.Clone();assert.equal(page.items.length,3);assert.equal(s.selectedItems[0],page.items[2]);assert.equal(page.items[2].points[0].x,65);
 canvas.onpointerdown(ev(65,79));canvas.onpointermove(ev(50,20));canvas.onpointerup(ev(50,20));assert.equal(page.items[2].points[0].x,50);assert.equal(page.items[0].points[0].x,43);
 controls['Select all']();assert.equal(s.selectedItems.length,2);
 controls.Delete();assert.equal(page.items.length,1);assert.equal(page.items[0].locked,true);assert.equal(snapshots,4);assert.equal(changes,4);
 page.items.push({type:'image',w:40,h:30,width:1,points:[{x:200,y:200}]});controls['Select all']();controls['+']();const item=page.items[1];assert.equal(item.w,50);assert.equal(item.h,37.5);controls['−']();assert.equal(item.w,40);assert.equal(item.h,30);
 const at={...item.points[0]};canvas.onpointerdown(ev(at.x+item.w+10,at.y+item.h+10));canvas.onpointermove(ev(at.x+item.w+60,at.y+item.h+60));canvas.onpointerup(ev(at.x+item.w+60,at.y+item.h+60));assert.ok(item.w>40);const width=item.w,height=item.h;
 canvas.onpointerdown(ev(item.points[0].x+width+10,item.points[0].y+height+10));canvas.onpointermove(ev(item.points[0].x+width+35,item.points[0].y+height+35));canvas.onpointercancel(ev(0,0));assert.equal(item.w,width);assert.equal(item.h,height);
});

