/* Low-latency ink on a separate desynchronized surface; undo stores append deltas, not full boards. */
(()=>{
'use strict';
const live=document.createElement('canvas');live.className='fastInkCanvas';live.setAttribute('aria-hidden','true');c.after(live);
const lc=live.getContext('2d',{alpha:true,desynchronized:true})||live.getContext('2d');if(!lc){live.remove();return}
const fullDraw=draw,baseChange=change,baseDown=c.onpointerdown,baseMove=c.onpointermove,baseUp=c.onpointerup,baseCancel=c.onpointercancel;
let eventInk=false,starting=false,committing=null,active=null,shown=null,count=0,style='',panKey='',saveTimer=0,pendingBoard=null,dirty=null,lastInput=0,serial=0;
const viewKey=()=>[c.width,c.height,zoom,ox,oy,devicePixelRatio].join(':');
const writing=i=>i&&(i.type==='pen'||i.type==='highlight');
const weight=(i,q)=>Math.max(1,i.width||2)*(i.pressureStroke&&Number.isFinite(q.pressure)?.48+Math.max(.08,Math.min(1,q.pressure))*1.04:1);
const touch=()=>{lastInput=Date.now()};
const busy=()=>!!active||writing(draft)||Date.now()-lastInput<220;
window.P4FBoardInk={isBusy:busy,isCommitting:()=>!!committing,flush:()=>flush()};
function reset(){
 if(dirty){lc.setTransform(1,0,0,1,0,0);const x=Math.max(0,Math.floor(dirty.x)),y=Math.max(0,Math.floor(dirty.y)),r=Math.min(live.width,Math.ceil(dirty.r)),b=Math.min(live.height,Math.ceil(dirty.b));if(r>x&&b>y)lc.clearRect(x,y,r-x,b-y)}
 dirty=null;shown=null;count=0;style='';panKey='';
}
function resizeLive(){if(live.width!==c.width||live.height!==c.height){live.width=c.width;live.height=c.height;dirty=null;reset()}}
function bounds(q,i){const d=devicePixelRatio,x=(q.x*zoom+ox)*d,y=(q.y*zoom+oy)*d,r=Math.max(2,weight(i,q)*zoom*d/2+3);if(!dirty)dirty={x:x-r,y:y-r,r:x+r,b:y+r};else{dirty.x=Math.min(dirty.x,x-r);dirty.y=Math.min(dirty.y,y-r);dirty.r=Math.max(dirty.r,x+r);dirty.b=Math.max(dirty.b,y+r)}}
function ink(){
 resizeLive();const i=draft;if(!writing(i)||!i.points.length||(p().hiddenLayers||[]).includes(i.layer||'ink')){reset();return}
 const currentStyle=[i.color,i.width,i.pressureStroke,i.type].join(':'),view=viewKey();
 if(shown!==i||style!==currentStyle||panKey!==view||count>i.points.length){
  reset();shown=i;style=currentStyle;panKey=view;live.style.opacity=i.type==='highlight'?'.25':'1';
  const d=devicePixelRatio;lc.setTransform(d*zoom,0,0,d*zoom,d*ox,d*oy);lc.strokeStyle=lc.fillStyle=i.color;lc.lineCap=lc.lineJoin='round';
 }
 const ps=i.points;
 if(!count){bounds(ps[0],i);lc.beginPath();lc.arc(ps[0].x,ps[0].y,weight(i,ps[0])/2,0,Math.PI*2);lc.fill();count=1}
 if(count>=ps.length)return;
 // Uniform-width coalesced samples share one path; pressure-sensitive strokes retain per-segment widths.
 if(!i.pressureStroke){lc.lineWidth=Math.max(1,i.width||2);lc.beginPath();lc.moveTo(ps[count-1].x,ps[count-1].y);for(let n=count;n<ps.length;n++){const q=ps[n];bounds(q,i);lc.lineTo(q.x,q.y)}lc.stroke()}
 else for(let n=count;n<ps.length;n++){const a=ps[n-1],b=ps[n];bounds(b,i);lc.lineWidth=(weight(i,a)+weight(i,b))/2;lc.beginPath();lc.moveTo(a.x,a.y);lc.lineTo(b.x,b.y);lc.stroke()}
 count=ps.length;
}
function fullScene(){if(writing(draft)){const current=draft;draft=null;try{fullDraw()}finally{draft=current}reset();ink()}else{reset();fullDraw()}}
draw=function(){if(eventInk&&writing(draft)){if(!starting)ink();return}fullScene()};
function flush(){clearTimeout(saveTimer);saveTimer=0;const b=pendingBoard;pendingBoard=null;if(b&&b===board)save()}
function queueSave(){pendingBoard=board;clearTimeout(saveTimer);saveTimer=setTimeout(function later(){if(busy()){saveTimer=setTimeout(later,300);return}flush()},550)}
// The original snapshot function still handles all non-append edits. Each completed ink stroke
// only adds a tiny reversible command; full snapshots and delta commands can coexist in history.
if(typeof snapshot==='function'&&typeof restore==='function'){
 const fullSnapshot=snapshot,fullRestore=restore;
 snapshot=function(){
  const g=committing;
  if(!g||g.page!==p()||p().items.length!==g.len||draft!==g.item){fullSnapshot();return}
  // This id survives any intervening full-board undo snapshot and is never used as a document id.
  const id='ink-'+Date.now().toString(36)+'-'+(++serial).toString(36);g.item.inkId=id;
  undo.push({inkAppend:true,boardId:board.id,page:board.index,index:g.len,inkId:id});
  if(undo.length>60)undo.shift();redo=[];
 };
 restore=function(from,to){
  const entry=from.at(-1);
  if(!entry?.inkAppend){fullRestore(from,to);return}
  const page=board.id===entry.boardId&&board.pages[entry.page];if(!page)return;
  if(entry.item){if(page.items.length!==entry.index)return;page.items.push(entry.item);from.pop();const {item,...marker}=entry;to.push(marker)}
  else{const i=page.items[entry.index];if(i?.inkId!==entry.inkId)return;page.items.splice(entry.index,1);from.pop();to.push({...entry,item:i})}
  if(to.length>60)to.shift();board.index=entry.page;change();
 };
}
if(typeof load==='function'){const baseLoad=load;load=function(b){if(pendingBoard===board){if(typeof boards!=='undefined'&&boards[board.id]?.deletedAt){clearTimeout(saveTimer);saveTimer=0;pendingBoard=null}else flush()}return baseLoad(b)}}
change=function(){
 const g=committing;
 if(g&&p()===g.page&&p().items.length===g.len+1&&p().items.at(-1)===g.item&&!draft){
   if(viewKey()===g.view&&g.page.bg===g.bg){const d=devicePixelRatio;ctx.save();ctx.setTransform(d*zoom,0,0,d*zoom,d*ox,d*oy);paint(g.item);ctx.restore();reset()}else fullScene();
   queueSave();return
 }
 if(saveTimer){clearTimeout(saveTimer);saveTimer=0;pendingBoard=null}
 baseChange()
};
c.onpointerdown=e=>{
 if(active!==null||!['pen','highlight'].includes(tool)){baseDown(e);return}
 touch();eventInk=true;starting=true;try{baseDown(e);starting=false;if(writing(draft)){active={id:e.pointerId,page:p(),len:p().items.length,item:draft,view:viewKey(),bg:p().bg};ink()}}finally{starting=false;eventInk=false}
};
c.onpointermove=e=>{if(active?.id!==e.pointerId||!writing(draft)){baseMove(e);return}touch();eventInk=true;try{baseMove(e)}finally{eventInk=false}};
c.onpointerup=e=>{if(active?.id!==e.pointerId){if(active&&writing(draft))return;baseUp(e);return}touch();if(Number.isFinite(e.clientX)&&Number.isFinite(e.clientY)){eventInk=true;try{baseMove(e)}finally{eventInk=false}}committing=active;active=null;try{baseUp(e)}finally{committing=null;if(!draft)reset()}};
c.onpointercancel=e=>{if(active?.id===e.pointerId){active=null;reset()}baseCancel(e)};
c.addEventListener('lostpointercapture',e=>{if(active?.id===e.pointerId){active=null;reset();fullScene()}});
window.addEventListener('pagehide',flush);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')flush()});
})();
