/* Board-coordinate input sampling and a bounded backing-store budget for large touch displays. */
(function(root){
'use strict';
const MODES=['auto','fast','detail'];
function pixelRatio(width,height,dpr=1,mode='auto',device={}){
 const w=Math.max(1,Number(width)||1),h=Math.max(1,Number(height)||1),native=Math.max(.1,Math.min(8,Number(dpr)||1));
 const constrained=device.touch&&((Number(device.memory)>0&&Number(device.memory)<=4)||(Number(device.cores)>0&&Number(device.cores)<=4));
 // Interactive flat panels may report plenty of RAM yet have a slow 4K compositor.
 const largeTouch=device.touch&&w>=1280&&h>=720;
 const pixels=mode==='detail'?3840*2160:mode==='fast'||mode==='auto'&&(constrained||largeTouch)?1920*1080:2560*1440;
 return Math.min(native,Math.sqrt(pixels/(w*h)));
}
function backingSize(width,height,dpr,mode,device){const ratio=pixelRatio(width,height,dpr,mode,device);return {ratio,width:Math.max(1,Math.floor(width*ratio)),height:Math.max(1,Math.floor(height*ratio))}}
function sampler(event){return {time:Number.isFinite(event?.timeStamp)?event.timeStamp:-Infinity,seen:new Set()}}
function eventList(event){let list;try{list=event.getCoalescedEvents?.()}catch{}if(!list?.length)return [event];const last=list[list.length-1];return last.clientX===event.clientX&&last.clientY===event.clientY&&last.pressure===event.pressure&&last.timeStamp===event.timeStamp?list:[...list,event]}
function appendSamples(stroke,event,state,point,zoom){
 let added=0;
 for(const ev of eventList(event)){
  if(!Number.isFinite(ev.clientX)||!Number.isFinite(ev.clientY))continue;
  // pointerrawupdate and pointermove may deliver the same coalesced samples. Do not
  // render stale points a second time or draw backward through the current stroke.
  const t=ev.timeStamp;if(Number.isFinite(t)){if(t<state.time)continue;if(t>state.time){state.time=t;state.seen.clear()}const key=ev.clientX+':'+ev.clientY+':'+(ev.pressure??'');if(state.seen.has(key))continue;state.seen.add(key);if(state.seen.size>64)state.seen.delete(state.seen.values().next().value)}
  const q=point(ev),last=stroke.points[stroke.points.length-1];if(!Number.isFinite(q.x)||!Number.isFinite(q.y))continue;
  if(stroke.pressureStroke){if(Number.isFinite(ev.pressure)&&ev.pressure>0)q.pressure=ev.pressure;else if(Number.isFinite(last?.pressure))q.pressure=last.pressure}
  if(last&&Math.hypot(q.x-last.x,q.y-last.y)*zoom<.25&&(!stroke.pressureStroke||Math.abs((q.pressure??0)-(last.pressure??0))<=.05))continue;
  stroke.points.push(q);added++;
 }
 return added;
}
function clippedRect(rect,width,height){if(!rect)return null;const x=Math.max(0,Math.floor(rect.x)),y=Math.max(0,Math.floor(rect.y)),r=Math.min(width,Math.ceil(rect.r)),b=Math.min(height,Math.ceil(rect.b));return r>x&&b>y?{x,y,w:r-x,h:b-y}:null}
const api={MODES,pixelRatio,backingSize,sampler,appendSamples,clippedRect};if(typeof module==='object'&&module.exports)module.exports=api;else root.P4FBoardInkCore=api;
})(typeof window==='object'?window:globalThis);
