/* IFP ink: immediate opaque pen raster, raw/coalesced input and idle-only autosave. */
(()=>{
'use strict';
const live=document.createElement('canvas');live.className='fastInkCanvas';live.setAttribute('aria-hidden','true');live.hidden=true;c.after(live);
const lc=live.getContext('2d',{alpha:true,desynchronized:true})||live.getContext('2d');if(!lc){live.remove();return}
const core=window.P4FBoardInkCore;
const fullDraw=draw,baseChange=change,baseDown=c.onpointerdown,baseMove=c.onpointermove,baseUp=c.onpointerup,baseCancel=c.onpointercancel;
let eventInk=false,starting=false,committing=null,active=null,shown=null,count=0,style='',panKey='',saveTimer=0,idleSave=0,pendingBoard=null,dirty=null,direct=false,lastInput=0,serial=0,pendingFull=false,flushing=false;
const ratio=()=>typeof boardPixelRatio==='number'?boardPixelRatio:devicePixelRatio;
const viewKey=()=>[c.width,c.height,zoom,ox,oy,ratio()].join(':');
const writing=i=>i&&(i.type==='pen'||i.type==='highlight');
const weight=(i,q)=>Math.max(1,i.width||2)*(i.pressureStroke&&Number.isFinite(q.pressure)?.48+Math.max(.08,Math.min(1,q.pressure))*1.04:1);
const touch=()=>{lastInput=Date.now()};
const busy=()=>!!active||writing(draft)||Date.now()-lastInput<850;
window.P4FBoardInk={isBusy:busy,isStarting:()=>starting,isCommitting:()=>!!committing,isFlushing:()=>flushing,flush:()=>flush()};
function clip(rect){if(core)return core.clippedRect(rect,live.width,live.height);if(!rect)return null;const x=Math.max(0,Math.floor(rect.x)),y=Math.max(0,Math.floor(rect.y)),r=Math.min(live.width,Math.ceil(rect.r)),b=Math.min(live.height,Math.ceil(rect.b));return r>x&&b>y?{x,y,w:r-x,h:b-y}:null}
function reset(){
 const r=clip(dirty);if(r){lc.setTransform(1,0,0,1,0,0);lc.clearRect(r.x,r.y,r.w,r.h)}
 dirty=null;shown=null;count=0;style='';panKey='';direct=false;if(!live.hidden)live.hidden=true;
}
function resizeLive(){if(live.width!==c.width||live.height!==c.height){live.width=c.width;live.height=c.height;dirty=null;reset()}}
function bounds(q,i,d){const x=(q.x*zoom+ox)*d,y=(q.y*zoom+oy)*d,r=Math.max(2,weight(i,q)*zoom*d/2+3);if(!dirty)dirty={x:x-r,y:y-r,r:x+r,b:y+r};else{dirty.x=Math.min(dirty.x,x-r);dirty.y=Math.min(dirty.y,y-r);dirty.r=Math.max(dirty.r,x+r);dirty.b=Math.max(dirty.b,y+r)}}
function ink(){
 resizeLive();const i=draft;
 if(!writing(i)||!i.points.length||(p().hiddenLayers||[]).includes(i.layer||'ink')){if(direct){fullScene();return}reset();return}
 const currentStyle=[i.color,i.width,i.pressureStroke,i.type].join(':'),view=viewKey(),d=ratio();
 if(shown!==i||style!==currentStyle||panKey!==view||count>i.points.length){
  // A direct pen cannot be erased independently from its backing scene.
  if(direct){fullScene();return}
  reset();shown=i;style=currentStyle;panKey=view;
  // Opaque writing hits the displayed canvas itself: no alpha layer, full-screen
  // blend, readback, animation-frame wait or pen-up bitmap copy. Highlighter
  // still needs a separate surface to avoid accumulating opacity at its joins.
  direct=i.type==='pen';if(!direct){live.hidden=false;live.style.opacity='.25'}
 }
 const ps=i.points;if(count>=ps.length)return;
 const g=direct?ctx:lc;
 g.save();try{
  g.setTransform(d*zoom,0,0,d*zoom,d*ox,d*oy);g.strokeStyle=g.fillStyle=i.color;g.lineCap=g.lineJoin='round';g.globalAlpha=1;g.globalCompositeOperation='source-over';
  if(!count){if(!direct)bounds(ps[0],i,d);g.beginPath();g.arc(ps[0].x,ps[0].y,weight(i,ps[0])/2,0,Math.PI*2);g.fill();count=1}
  if(count>=ps.length)return;
  if(!i.pressureStroke){g.lineWidth=Math.max(1,i.width||2);g.beginPath();g.moveTo(ps[count-1].x,ps[count-1].y);for(let n=count;n<ps.length;n++){const q=ps[n];if(!direct)bounds(q,i,d);g.lineTo(q.x,q.y)}g.stroke()}
  else for(let n=count;n<ps.length;n++){const a=ps[n-1],b=ps[n];if(!direct)bounds(b,i,d);g.lineWidth=(weight(i,a)+weight(i,b))/2;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke()}
  count=ps.length;
 }finally{g.restore()}
}
function fullScene(){
 resizeLive();pendingFull=false;
 if(writing(draft)){const current=draft;draft=null;try{fullDraw()}finally{draft=current}reset();ink();if(active&&active.page===p()){active.view=viewKey();active.bg=p().bg}}
 else{reset();fullDraw()}
}
// Calls from image loading or other drawing modules must not replay the whole notebook
// while the pen is moving. Real page/viewport changes still invalidate the backing canvas.
draw=function(){
 if(eventInk&&writing(draft)){if(!starting)ink();return}
 if(active&&active.page!==p()){const g=active;active=null;reset();baseCancel({pointerId:g.id,pointerType:g.pointerType});return}
 if(active&&draft===active.item&&viewKey()===active.view&&p().bg===active.bg){pendingFull=true;return}
 fullScene();
};
function cancelSave(){clearTimeout(saveTimer);saveTimer=0;if(idleSave){window.cancelIdleCallback?.(idleSave);idleSave=0}}
function flush(){
 cancelSave();const b=pendingBoard;pendingBoard=null;
 if(pendingFull&&!active&&!writing(draft))fullScene();
 if(b&&b===board){flushing=true;try{save()}finally{flushing=false}}
}
function queueSave(){
 pendingBoard=board;cancelSave();
 const later=()=>{saveTimer=0;if(busy()){saveTimer=setTimeout(later,500);return}
  if(typeof window.requestIdleCallback==='function'){idleSave=window.requestIdleCallback(()=>{idleSave=0;if(busy()){saveTimer=setTimeout(later,500);return}flush()},{timeout:1500})}else flush()};
 saveTimer=setTimeout(later,1250);
}
// Only an append marker goes into undo history per completed stroke, without cloning
// the entire chapter. Other object edits retain their full-snapshot history.
if(typeof snapshot==='function'&&typeof restore==='function'){
 const fullSnapshot=snapshot,fullRestore=restore;
 snapshot=function(){
  const g=committing;
  if(!g||g.page!==p()||p().items.length!==g.len||draft!==g.item){fullSnapshot();return}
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
if(typeof load==='function'){const baseLoad=load;load=function(b){if(pendingBoard===board){if(typeof boards!=='undefined'&&boards[board.id]?.deletedAt){cancelSave();pendingBoard=null}else flush()}return baseLoad(b)}}
function commitInk(g){
 if(viewKey()!==g.view||g.page.bg!==g.bg){fullScene();return}
 const i=g.item,r=clip(dirty),rendered=writing(i)&&shown===i&&count===i.points.length&&panKey===viewKey();
 // The normal pen is already on the permanent canvas; shape recognition
 // or visibility changes may invalidate it and must rebuild, never leave ghosts.
 if(direct){if(!rendered||i.type!=='pen'||(p().hiddenLayers||[]).includes(i.layer||'ink'))fullScene();else reset();return}
 // The preview is already rasterized. Composite only its dirty rectangle into the
 // permanent canvas rather than walking every point again at pen-up.
 if(rendered&&r){
  ctx.save();try{ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=i.type==='highlight'?.25:1;ctx.drawImage(live,r.x,r.y,r.w,r.h,r.x,r.y,r.w,r.h)}catch{const d=ratio();ctx.globalAlpha=1;ctx.setTransform(d*zoom,0,0,d*zoom,d*ox,d*oy);paint(i)}finally{ctx.restore()}
 }else{const d=ratio();ctx.save();ctx.setTransform(d*zoom,0,0,d*zoom,d*ox,d*oy);paint(i);ctx.restore()}
 reset();
}
change=function(){
 const g=committing;
 if(g&&p()===g.page&&p().items.length===g.len+1&&p().items.at(-1)===g.item&&!draft){commitInk(g);queueSave();return}
 if(saveTimer||idleSave){cancelSave();pendingBoard=null}
 baseChange();
};
function receive(e){
 if(!active||active.id!==e.pointerId||!writing(draft))return;
 if(active.page!==p()){const g=active;active=null;reset();baseCancel({pointerId:g.id,pointerType:g.pointerType});return}
 touch();
 if(core&&typeof point==='function'){
  const added=core.appendSamples(draft,e,active.samples,point,zoom);if(added)ink();
 }else{eventInk=true;try{baseMove(e)}finally{eventInk=false}}
}
c.onpointerdown=e=>{
 if(active)return;
 if(!['pen','highlight'].includes(tool)){baseDown(e);return}
 touch();eventInk=true;starting=true;
 try{
  if(e.cancelable)e.preventDefault?.();
  baseDown(e);starting=false;
  if(writing(draft)){draft.inkRender='direct';active={id:e.pointerId,pointerType:e.pointerType,page:p(),len:p().items.length,item:draft,view:viewKey(),bg:p().bg,samples:core?.sampler(e)};ink()}
 }finally{starting=false;eventInk=false}
};
// Early raw updates are a browser capability, not a requirement. The normal event
// remains active for older Android/Windows IFP browsers; the sampler deduplicates it.
c.addEventListener('pointerrawupdate',e=>{if(core&&active?.id===e.pointerId)receive(e)},{passive:true});
c.onpointermove=e=>{if(active){if(active.id===e.pointerId)receive(e);return}baseMove(e)};
c.onpointerup=e=>{
 if(active?.id!==e.pointerId){if(active)return;baseUp(e);return}
 if(Number.isFinite(e.clientX)&&Number.isFinite(e.clientY))receive(e);
 if(!active)return;touch();committing=active;active=null;
 try{baseUp(e)}finally{committing=null;if(!draft)reset()}
};
c.onpointercancel=e=>{if(active&&active.id!==e.pointerId)return;if(active?.id===e.pointerId){active=null;reset()}baseCancel(e)};
c.addEventListener('lostpointercapture',e=>{if(active?.id===e.pointerId){active=null;reset();if(writing(draft))baseCancel(e);else if(pendingFull)fullScene()}});
// Allocate the live backing store before the first pen-down, not in its latency-critical path.
resizeLive();
window.addEventListener('pagehide',flush);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')flush()});
})();
