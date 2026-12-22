/* Fast live ink: only new segments are drawn while writing. Completed marks stay on the board. */
(()=>{
'use strict';
const live=document.createElement('canvas');live.className='fastInkCanvas';live.setAttribute('aria-hidden','true');c.after(live);
const lc=live.getContext('2d');if(!lc){live.remove();return}
const fullDraw=draw,baseChange=change,baseDown=c.onpointerdown,baseMove=c.onpointermove,baseUp=c.onpointerup,baseCancel=c.onpointercancel;
let eventInk=false,committing=null,active=null,shown=null,count=0,style='',panKey='',saveTimer=0,pendingBoard=null;
const viewKey=()=>[c.width,c.height,zoom,ox,oy,devicePixelRatio].join(':');
const writing=i=>i&&['pen','highlight'].includes(i.type);
const weight=(i,q)=>Math.max(1,i.width||2)*(i.pressureStroke&&Number.isFinite(q.pressure)?.48+Math.max(.08,Math.min(1,q.pressure))*1.04:1);
function reset(){lc.setTransform(1,0,0,1,0,0);lc.clearRect(0,0,live.width,live.height);live.style.opacity='1';shown=null;count=0;style='';panKey=''}
function resizeLive(){if(live.width!==c.width||live.height!==c.height){live.width=c.width;live.height=c.height;reset()}}
function ink(){
 resizeLive();const i=draft;if(!writing(i)||!i.points.length||(p().hiddenLayers||[]).includes(i.layer||'ink')){reset();return}
 const currentStyle=[i.color,i.width,i.pressureStroke,i.type].join(':'),view=viewKey();
 if(shown!==i||style!==currentStyle||panKey!==view||count>i.points.length){reset();shown=i;style=currentStyle;panKey=view}
 live.style.opacity=i.type==='highlight'?'.25':'1';
 const ps=i.points,d=devicePixelRatio;lc.setTransform(d*zoom,0,0,d*zoom,d*ox,d*oy);lc.strokeStyle=lc.fillStyle=i.color;lc.lineCap=lc.lineJoin='round';
 if(!count){lc.beginPath();lc.arc(ps[0].x,ps[0].y,weight(i,ps[0])/2,0,Math.PI*2);lc.fill();count=1}
 // Stroke only new segments. Coalesced pointer samples remain in the editable stroke model.
 for(let n=count;n<ps.length;n++){const a=ps[n-1],b=ps[n];lc.lineWidth=(weight(i,a)+weight(i,b))/2;lc.beginPath();lc.moveTo(a.x,a.y);lc.lineTo(b.x,b.y);lc.stroke()}count=ps.length;
}
function fullScene(){if(writing(draft)){const current=draft;draft=null;try{fullDraw()}finally{draft=current}reset();ink()}else{reset();fullDraw()}}
draw=function(){if(eventInk&&writing(draft)){ink();return}fullScene()};
function flush(){clearTimeout(saveTimer);saveTimer=0;const b=pendingBoard;pendingBoard=null;if(b&&b===board)save()}
function queueSave(){pendingBoard=board;clearTimeout(saveTimer);saveTimer=setTimeout(function later(){if(writing(draft)){saveTimer=setTimeout(later,220);return}flush()},450)}
change=function(){
 const g=committing;
 if(g&&p()===g.page&&p().items.length===g.len+1&&p().items.at(-1)===g.item&&!draft){
   reset();
   if(viewKey()===g.view&&g.page.bg===g.bg){const d=devicePixelRatio;ctx.save();ctx.setTransform(d*zoom,0,0,d*zoom,d*ox,d*oy);paint(g.item);ctx.restore()}else fullScene();
   queueSave();return
 }
 if(saveTimer){clearTimeout(saveTimer);saveTimer=0;pendingBoard=null}
 baseChange()
};
c.onpointerdown=e=>{
 if(active!==null||!['pen','highlight'].includes(tool)){baseDown(e);return}
 eventInk=true;try{baseDown(e);if(writing(draft)){active={id:e.pointerId,page:p(),len:p().items.length,item:draft,view:viewKey(),bg:p().bg};ink()}}finally{eventInk=false}
};
c.onpointermove=e=>{if(active?.id!==e.pointerId||!writing(draft)){baseMove(e);return}eventInk=true;try{baseMove(e)}finally{eventInk=false}};
c.onpointerup=e=>{if(active?.id!==e.pointerId){if(active&&writing(draft))return;baseUp(e);return}committing=active;active=null;try{baseUp(e)}finally{committing=null;if(!draft)reset()}};
c.onpointercancel=e=>{if(active?.id===e.pointerId){active=null;reset()}baseCancel(e)};
c.addEventListener('lostpointercapture',e=>{if(active?.id===e.pointerId){active=null;reset();fullScene()}});
window.addEventListener('pagehide',flush);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')flush()});
// Explicit saves and file/page navigation still use the board's existing synchronous save.
})();
