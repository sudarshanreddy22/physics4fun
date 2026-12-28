/* Geometry helpers for a precise adjustable eraser and the movable toolbar handle. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.P4FBoardDockCore=api})(typeof window!=='undefined'?window:globalThis,function(){
'use strict';
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
function eraserSize(value){return clamp(Number.isFinite(+value)?+value:36,8,120)}
function handleY(fraction,height,handleHeight,bottomInset=0){
 const min=8+handleHeight/2,max=Math.max(min,height-8-bottomInset-handleHeight/2);
 return min+clamp(Number.isFinite(+fraction)?+fraction:.5,0,1)*(max-min);
}
function handleFraction(y,height,handleHeight,bottomInset=0){
 const min=handleY(0,height,handleHeight,bottomInset),max=handleY(1,height,handleHeight,bottomInset);
 return max===min?.5:clamp((y-min)/(max-min),0,1);
}
function interpolate(a,b,t){
 const q={x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t};
 if(Number.isFinite(a.pressure)&&Number.isFinite(b.pressure))q.pressure=a.pressure+(b.pressure-a.pressure)*t;
 else if(Number.isFinite(a.pressure??b.pressure))q.pressure=a.pressure??b.pressure;
 return q;
}
// Return the portions of a polyline outside a circle without deleting the whole
// stroke. Preserve original point objects for completely unaffected strokes.
function clipStroke(points,q,r){
 if(!points?.length)return {changed:false,parts:[]};
 const r2=r*r,inside=a=>(a.x-q.x)**2+(a.y-q.y)**2<r2;
 if(points.length===1)return inside(points[0])?{changed:true,parts:[]}:{changed:false,parts:[points]};
 let changed=false,parts=[],part=[];
 const flush=()=>{if(part.length)parts.push(part);part=[]};
 const append=a=>{const b=part.at(-1);if(!b||Math.abs(a.x-b.x)>1e-8||Math.abs(a.y-b.y)>1e-8)part.push(a)};
 for(let i=1;i<points.length;i++){
  const a=points[i-1],b=points[i],dx=b.x-a.x,dy=b.y-a.y,x=a.x-q.x,y=a.y-q.y,A=dx*dx+dy*dy;
  if(A<1e-12){if(inside(a)){changed=true;flush()}else append(a);continue}
  const B=2*(x*dx+y*dy),C=x*x+y*y-r2,disc=B*B-4*A*C;
  if(disc<=0){append(a);append(b);continue}
  const d=Math.sqrt(disc),lo=Math.max(0,(-B-d)/(2*A)),hi=Math.min(1,(-B+d)/(2*A));
  if(hi<=lo){append(a);append(b);continue}
  changed=true;
  if(lo>0){append(a);append(interpolate(a,b,lo))}
  flush();
  if(hi<1){append(interpolate(a,b,hi));append(b)}
 }
 flush();return changed?{changed,parts}:{changed:false,parts:[points]};
}
function sweep(a,b,radius){
 if(!a)return [b];const distance=Math.hypot(b.x-a.x,b.y-a.y),n=clamp(Math.ceil(distance/Math.max(1,radius*.65)),1,120);
 return Array.from({length:n},(_,i)=>interpolate(a,b,(i+1)/n));
}
// Freehand selection uses the actual closed path, including concave regions.
function lassoBounds(points){
 if(!points?.length)return null;
 let x=Infinity,y=Infinity,r=-Infinity,b=-Infinity;
 for(const p of points){if(!Number.isFinite(p.x)||!Number.isFinite(p.y))return null;x=Math.min(x,p.x);y=Math.min(y,p.y);r=Math.max(r,p.x);b=Math.max(b,p.y)}
 return {x,y,w:r-x,h:b-y};
}
function pointInLasso(p,poly){
 let inside=false;
 for(let j=poly.length-1,i=0;i<poly.length;j=i++){
  const a=poly[j],b=poly[i],dx=b.x-a.x,dy=b.y-a.y,px=p.x-a.x,py=p.y-a.y,len2=dx*dx+dy*dy;
  if(len2>1e-16&&Math.abs(dx*py-dy*px)<=1e-7*Math.sqrt(len2)&&px*dx+py*dy>=-1e-7&&px*dx+py*dy<=len2+1e-7)return true;
  if((a.y>p.y)!==(b.y>p.y)&&p.x<a.x+dx*(p.y-a.y)/dy)inside=!inside;
 }
 return inside;
}
function segmentInLasso(a,b,poly){
 const dx=b.x-a.x,dy=b.y-a.y;if(Math.hypot(dx,dy)<1e-8)return true;
 // A segment whose endpoints are inside may still cross a concave notch.
 // Split it at polygon crossings and check the midpoint of every interval.
 const ts=[0,1];
 for(let j=poly.length-1,i=0;i<poly.length;j=i++){
  const u=poly[j],v=poly[i],ex=v.x-u.x,ey=v.y-u.y,det=dx*ey-dy*ex;
  if(Math.abs(det)<1e-10)continue;
  const x=u.x-a.x,y=u.y-a.y,t=(x*ey-y*ex)/det,k=(x*dy-y*dx)/det;
  if(t>0&&t<1&&k>=-1e-8&&k<=1+1e-8)ts.push(t);
 }
 ts.sort((a,b)=>a-b);
 for(let i=1;i<ts.length;i++){if(ts[i]-ts[i-1]<1e-8)continue;const t=(ts[i]+ts[i-1])/2;if(!pointInLasso({x:a.x+t*dx,y:a.y+t*dy},poly))return false}
 return true;
}
function lassoContains(poly,bounds,points,closed=false){
 if(!bounds||poly.length<3||!points?.length)return false;
 const b=lassoBounds(points);if(!b||b.x<bounds.x-1e-7||b.y<bounds.y-1e-7||b.x+b.w>bounds.x+bounds.w+1e-7||b.y+b.h>bounds.y+bounds.h+1e-7)return false;
 if(!points.every(q=>pointInLasso(q,poly)))return false;
 for(let i=1;i<points.length;i++)if(!segmentInLasso(points[i-1],points[i],poly))return false;
 return !closed||segmentInLasso(points.at(-1),points[0],poly);
}
return {eraserSize,handleY,handleFraction,clipStroke,sweep,lassoBounds,lassoContains};
});
