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
 const ev=(x,y)=>({pointerId:1,pointerType:'touch',button:0,clientX:x,clientY:y});
 canvas.onpointerdown(ev(0,0));for(const q of [[30,0],[30,30],[0,30]])canvas.onpointermove(ev(...q));canvas.onpointerup(ev(0,0));assert.equal(s.selectedItems.length,1);
 canvas.onpointerdown(ev(15,15));canvas.onpointermove(ev(48,62));canvas.onpointerup(ev(48,62));assert.equal(page.items[0].points[0].x,43);assert.equal(page.items[0].points[0].y,57);
 controls.Clone();assert.equal(page.items.length,3);assert.equal(s.selectedItems[0],page.items[2]);assert.equal(page.items[2].points[0].x,65);
 canvas.onpointerdown(ev(65,79));canvas.onpointermove(ev(50,20));canvas.onpointerup(ev(50,20));assert.equal(page.items[2].points[0].x,50);assert.equal(page.items[0].points[0].x,43);
 controls['Select all']();assert.equal(s.selectedItems.length,2);
 controls.Delete();assert.equal(page.items.length,1);assert.equal(page.items[0].locked,true);assert.equal(snapshots,4);assert.equal(changes,4);
 page.items.push({type:'image',w:40,h:30,width:1,points:[{x:200,y:200}]});controls['Select all']();controls['+']();const item=page.items[1];assert.equal(item.w,50);assert.equal(item.h,37.5);controls['−']();assert.equal(item.w,40);assert.equal(item.h,30);
 const at={...item.points[0]};canvas.onpointerdown(ev(at.x+item.w+10,at.y+item.h+10));canvas.onpointermove(ev(at.x+item.w+60,at.y+item.h+60));canvas.onpointerup(ev(at.x+item.w+60,at.y+item.h+60));assert.ok(item.w>40);const width=item.w,height=item.h,history=snapshots;
 canvas.onpointerdown(ev(item.points[0].x+width+10,item.points[0].y+height+10));canvas.onpointermove(ev(item.points[0].x+width+35,item.points[0].y+height+35));canvas.onpointercancel(ev(0,0));assert.equal(item.w,width);assert.equal(item.h,height);assert.equal(snapshots,history);
 controls.Deselect();const a={type:'pen',width:2,points:[{x:10,y:60},{x:20,y:80}]},notch={type:'pen',width:2,points:[{x:70,y:60},{x:85,y:80}]},hidden={...a,hidden:true},locked={...a,locked:true};
 page.items=[a,notch,hidden,locked];canvas.onpointerdown(ev(0,0));
 for(const q of [[100,0],[100,25],[30,25],[30,100],[0,100]])canvas.onpointermove({...ev(...q),pointerType:'pen'});
 canvas.onpointerup(ev(0,0));assert.equal(s.selectedItems.length,1);assert.equal(s.selectedItems[0],a);
 controls.Delete();assert.equal(page.items.length,3);assert.ok(page.items.includes(notch));assert.ok(page.items.includes(hidden));assert.ok(page.items.includes(locked));
});



test('freehand lasso uses closed concave geometry, not rectangle bounds, and excludes crossing strokes',()=>{
 const core=require('../smart-board-dock-core.js'),points=arr=>arr.map(([x,y])=>({x,y}));
 const polygon=points([[0,0],[100,0],[100,25],[30,25],[30,100],[0,100]]),bounds=core.lassoBounds(polygon);
 assert.equal(core.lassoContains(polygon,bounds,points([[8,70],[15,90]])),true);
 assert.equal(core.lassoContains(polygon,bounds,points([[70,5],[90,15]])),true);
 assert.equal(core.lassoContains(polygon,bounds,points([[70,70],[85,85]])),false);
 assert.equal(core.lassoContains(polygon,bounds,points([[20,80],[80,20]])),false,'segment crossing the concave notch');
 assert.equal(core.lassoContains(polygon,bounds,points([[5,5],[20,5],[20,20],[5,20]]),true),true);
 assert.equal(core.lassoContains(polygon,bounds,points([[0,0],[100,0]])),true,'boundary');
 assert.equal(core.lassoContains(polygon,bounds,points([[5,5],[-1,10]])),false,'outside');
 const triangle=points([[0,0],[60,0],[0,60]]);
 assert.equal(core.lassoContains(triangle,core.lassoBounds(triangle),points([[34,34]])),false);
});

test('Clear All confirms, clears only the active page, and creates one undo snapshot',async()=>{
 const file=fs.readFileSync(__dirname+'/../smart-board-visual-tools.js','utf8'),code=file.slice(file.indexOf('const clearAll='),file.indexOf('const two='));
 const page={bg:'Green',pattern:'Grid',items:[{type:'pen',points:[{x:1,y:1}]},{type:'image',points:[{x:2,y:2}]}]},other={bg:'Black',items:[{}]},board={pages:[page,other]};let active=page,accepted=false,changes=0,history=[],chosen=null;
 const clearAll={setAttribute(){}};const s={drawGroup:{querySelector:()=>clearAll},board,p:()=>active,status(){},P4FBoardPopups:{confirm:async()=>accepted},snapshot(){history.push(structuredClone(board))},choose(t){chosen=t},change(){changes++},icons:{render(){}}};
 vm.runInNewContext(code,s);await clearAll.onclick();assert.equal(page.items.length,2);assert.equal(history.length,0);
 accepted=true;await clearAll.onclick();assert.equal(page.items.length,0);assert.equal(page.bg,'Green');assert.equal(page.pattern,'Grid');assert.equal(other.items.length,1);assert.equal(history.length,1);assert.equal(history[0].pages[0].items.length,2);assert.equal(chosen,'pen');assert.equal(changes,1);
 await clearAll.onclick();assert.equal(history.length,1);
});
