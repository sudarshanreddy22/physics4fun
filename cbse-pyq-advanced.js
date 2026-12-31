/* CBSE 10 inquiry labs: exact circuit reductions, proportional wire geometry,
   geometric optical rays and qualitative atmospheric illustrations.
   This module uses the common PYQ canvas/rotation and control lifecycle. */
(function(root){
'use strict';
const V=(x=0,y=0,z=0)=>[x,y,z], add=(a,b)=>a.map((v,i)=>v+b[i]), sub=(a,b)=>a.map((v,i)=>v-b[i]), mul=(a,k)=>a.map(v=>v*k), dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0), norm=a=>Math.hypot(...a), unit=a=>mul(a,1/(norm(a)||1)), mix=(a,b,t)=>add(a,mul(sub(b,a),t)), cross=(a,b)=>V(a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]), clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const C={ink:'#334155',purple:'#7c3aed',blue:'#2563eb',cyan:'#0891b2',green:'#059669',orange:'#d97706',red:'#dc2626',gold:'#e6a51a',violet:'#8b5cf6',copper:'#bd844d',muted:'#94a3b8',white:'#f8fafc'};
const rainbow=['#e53935','#f28b22','#f4d03f','#35ad62','#2684e8','#514bc6','#a146dc'];
const palette=['#0891b2','#d97706','#7c3aed','#15803d','#db2777'];
const rounded=v=>Number.isFinite(v)?Number(v.toFixed(5)).toString():'Infinity';
const ratio=v=>v===1?'1':Math.abs(v-1/3)<1e-7?'1/3':Math.abs(v-1/9)<1e-7?'1/9':Math.abs(v-1/12)<1e-7?'1/12':v>0&&v<1&&Math.abs(1/v-Math.round(1/v))<1e-7?'1/'+Math.round(1/v):rounded(v);
const ohms=v=>ratio(v)+' Ω';
const sum=arr=>arr.reduce((s,v)=>s+v,0);
const parallel=arr=>1/arr.reduce((s,v)=>s+1/v,0);
const equivalent=(branches)=>parallel(branches.map(sum));
const wireRatio=(length,area)=>length/area;
const cutResistance=(n,connection)=>connection==='parallel'?1/(n*n):connection==='piece'?1/n:1;
const networkSets=[[[2],[2]],[[3],[3],[3]],[[2,4],[3,3]],[[.5],[.5]]];
const geometryCases={
  radius:[[2,16],[1,4],[4,1/16],[.25,.25]],
  maxDiameter:[[1,1],[.25,.25],[1/6,1/9],[1/12,1/16]],
  minDiameter:[[2,4],[1,1],[.5,.25],[.25,1/16]],
  minDiameter2:[[.25,.25],[4,1/16],[1,4],[2,16]],
  same:[[2,.5],[2,1.5],[2,2],[2,3]],
  half:[[2.5,5],[2.5,2.5],[2.5,.5],[2.5,.2]],
  halfAlt:[[2.5,5],[2.5,2.5],[2.5,.5],[2.5,.4]]
};
function hexRGB(h){return [parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]}
function shade(hex,light,alpha=1){const rgb=hexRGB(hex);return 'rgba('+rgb.map(v=>Math.round(clamp(v*light+(light>1?(light-1)*30:0),0,255))).join(',')+','+alpha+')'}
function painter(api,faces){faces.sort((a,b)=>a.depth-b.depth).forEach(f=>api.polygon(f.v,f.fill,f.stroke))}
function face(api,v,fill,stroke){return {v,fill,stroke,depth:sum(v.map(p=>api.project(p)[2]))/v.length}}
// Continuous projected silhouettes avoid mesh seams on mobile and interactive boards.
function hull(points){
  const ps=points.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]),turn=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),lower=[],upper=[];
  for(const p of ps){while(lower.length>1&&turn(lower[lower.length-2],lower[lower.length-1],p)<=0)lower.pop();lower.push(p)}
  for(const p of ps.slice().reverse()){while(upper.length>1&&turn(upper[upper.length-2],upper[upper.length-1],p)<=0)upper.pop();upper.push(p)}
  return lower.slice(0,-1).concat(upper.slice(0,-1));
}
function screenShape(g,pts,fill,stroke=null,width=1){
  if(pts.length<3)return;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();
  if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.lineWidth=width;g.strokeStyle=stroke;g.stroke()}
}
function projectedShape(api,pts,stops,stroke=null){
  const {g,project}=api,ps=pts.map(project),xs=ps.map(p=>p[0]),ys=ps.map(p=>p[1]),l=Math.min(...xs),r=Math.max(...xs),t=Math.min(...ys),b=Math.max(...ys),rad=Math.max(1,Math.hypot(r-l,b-t)*.64);
  const grad=g.createRadialGradient(l+(r-l)*.32,t+(b-t)*.24,0,(l+r)/2,(t+b)/2,rad);
  stops.forEach(([v,col])=>grad.addColorStop(v,col));screenShape(g,ps,grad,stroke);
}
const circle3=(center,r,axis='z',ry=r)=>Array.from({length:97},(_,i)=>{const t=i/96*Math.PI*2;return add(center,axis==='x'?V(0,r*Math.cos(t),ry*Math.sin(t)):V(r*Math.cos(t),ry*Math.sin(t)))});
function tube(api,a,b,r,col,alpha=1,cap=true,sides=24){
  if(norm(sub(b,a))<.01)return;
  const {g,project}=api,axis=unit(sub(b,a)),ref=Math.abs(axis[2])>.85?V(0,1):V(0,0,1),u=unit(cross(axis,ref)),v=cross(axis,u),n=Math.max(32,sides);
  const ring=c=>Array.from({length:n},(_,i)=>project(add(c,mul(add(mul(u,Math.cos(i/n*Math.PI*2)),mul(v,Math.sin(i/n*Math.PI*2))),r))));
  const ra=ring(a),rb=ring(b),pa=project(a),pb=project(b),dx=pb[0]-pa[0],dy=pb[1]-pa[1],len=Math.hypot(dx,dy),nx=len? -dy/len:0,ny=len?dx/len:1;
  const mid=[(pa[0]+pb[0])/2,(pa[1]+pb[1])/2],wide=Math.max(1,...ra.concat(rb).map(p=>Math.abs((p[0]-mid[0])*nx+(p[1]-mid[1])*ny)));
  const grad=g.createLinearGradient(mid[0]-nx*wide,mid[1]-ny*wide,mid[0]+nx*wide,mid[1]+ny*wide);
  [[0,.57],[.22,.93],[.39,1.23],[.57,1],[.8,.78],[1,.52]].forEach(([t,k])=>grad.addColorStop(t,shade(col,k,alpha)));
  screenShape(g,hull(ra.concat(rb)),grad);
  if(cap){const near=pa[2]>pb[2]?ra:rb;screenShape(g,near,shade(col,.93,alpha),shade(col,.65,alpha),.65)}
}
function ellipsoid(api,center,radii,base,{alpha=.65}={}){
  const {g,project}=api,pts=[];
  for(let i=0;i<=12;i++){const t=i/12*Math.PI;for(let j=0;j<48;j++){const p=j/48*2*Math.PI;pts.push(project(add(center,[radii[0]*Math.cos(t),radii[1]*Math.sin(t)*Math.cos(p),radii[2]*Math.sin(t)*Math.sin(p)])))}}
  const silhouette=hull(pts),xs=silhouette.map(p=>p[0]),ys=silhouette.map(p=>p[1]),l=Math.min(...xs),r=Math.max(...xs),t=Math.min(...ys),b=Math.max(...ys),rad=Math.max(1,Math.hypot(r-l,b-t)*.69);
  const grad=g.createRadialGradient(l+(r-l)*.3,t+(b-t)*.23,0,(l+r)/2,(t+b)/2,rad);
  [[0,1.28],[.27,1.13],[.56,.98],[.82,.74],[1,.53]].forEach(([x,k])=>grad.addColorStop(x,shade(base,k,alpha)));
  screenShape(g,silhouette,grad,shade(base,.73,alpha),.7);
}
// Anatomical iris texture, continuous muscle fibres and a single aperture.
// The pupils are drawn in the same plane as the iris, not as detached spheres.
function irisFace(api,center,r,pupil,axis='z',dim=false){
  const {g,line,path}=api,at=(u,v,d=0)=>{const curve=4.5*Math.max(0,1-(u*u+v*v)/(r*r));return add(center,axis==='x'?V(-d-curve,u,v):V(u,v,d+curve))};
  const ring=(radius,depth=0)=>Array.from({length:100},(_,i)=>{const t=i/100*Math.PI*2;return at(radius*Math.cos(t),radius*Math.sin(t),depth)});
  projectedShape(api,ring(r),[[0,'#d6a05d'],[.37,'#af7b42'],[.72,'#855528'],[1,'#372821']],'#4c3324');
  for(let i=0;i<228;i++){
    const t=i/228*Math.PI*2,j=Math.sin(i*31.77),a=pupil+1.4,b=r-2-Math.abs(j)*4,shift=.018*Math.sin(i*2.78);
    const mid=(a+b)/2,point=(radius,angle)=>at(radius*Math.cos(angle),radius*Math.sin(angle),.7);
    path([point(a,t),point(a+(b-a)*.27,t+shift*1.7),point(mid,t+shift),point(mid+(b-mid)*.52,t-shift),point(b,t)],i%5===0?'#efc78bae':i%3===0?'#c89052a8':'#6845218a',i%5===0?.8:.48);
    if(i%6===0)line(point(a+2,t),point(a+(b-a)*.31,t+shift),'#432c209f',.75);
  }
  projectedShape(api,ring(pupil,1.3),[[0,'#02070d'],[1,'#0a1621']],'#352e24');
  // Reflections on the cornea, not on the pupil itself.
  const reflection=(u,v,r0)=>projectedShape(api,Array.from({length:48},(_,i)=>{const a=i/48*Math.PI*2;return at(u+r0*Math.cos(a),v+r0*.65*Math.sin(a),3)}),[[0,dim?'#ffffffad':'#fffffff2'],[1,'#ffffff0a']]);
  reflection(-r*.34,r*.40,r*.14);reflection(r*.28,-r*.32,r*.06);
}
function pupilFront(api,state){
  const {label,path,project}=api,dim=state.setting===1,t=state.pupilVisual??state.setting,rad=13+21*t;
  const p=(x,y,z=0)=>V(x,y,z);
  if(state.spatial){
    // Orbit the actual smooth globe; anterior corneal dome and iris rotate with it.
    ellipsoid(api,p(0,0,-22),[87,87,87],'#eaf0ee',{alpha:1});
    ellipsoid(api,p(0,0,50),[47,47,15],'#c2dfe5',{alpha:.26});
    irisFace(api,p(0,0,53),43,rad,'z',dim);
    label('Sclera',p(-116,-47),'#475569',p(-65,-28,4));
  }else{
    // Natural anterior opening: smooth curved eyelids, sclera and textured iris.
    const upper=Array.from({length:81},(_,i)=>{const u=-1+2*i/80;return p(145*u,61*Math.pow(Math.max(0,1-u*u),.78),10+28*(1-u*u))});
    const lower=Array.from({length:81},(_,i)=>{const u=1-2*i/80;return p(145*u,-53*Math.pow(Math.max(0,1-u*u),.83),10+26*(1-u*u))});
    const outer=Array.from({length:100},(_,i)=>{const a=i/100*Math.PI*2;return p(163*Math.cos(a),89*Math.sin(a),-3)});
    projectedShape(api,outer,dim?[[0,'#bd9584'],[.45,'#b0806c'],[.82,'#916251'],[1,'#684035']]:[[0,'#ffe4cb'],[.42,'#d6a48b'],[.78,'#bc826c'],[1,'#895244']],'#b88771');
    projectedShape(api,[...upper,...lower],[[0,'#ffffff'],[.42,'#f6fafc'],[.79,'#c3d7e5'],[1,'#99b0bf']],'#a57465');
    // Clip iris to the actual eyelid opening. Its muscle texture is fully continuous.
    const {g}=api;g.save();g.beginPath();[...upper,...lower].map(project).forEach((v,i)=>i?g.lineTo(v[0],v[1]):g.moveTo(v[0],v[1]));g.closePath();g.clip();
    irisFace(api,p(0,0,43),50,rad,'z',dim);g.restore();
    const crease=upper.map(v=>add(v,p(0,14,-6)));
    path(crease,'#9f695b88',2.1);path(upper,'#8c544b',4);path(upper,'#4d312e',1.6);path(lower,'#aa6459',3);
    for(let i=6;i<74;i+=3){const v=upper[i],dx=v[0]*.07,dy=5+Math.abs(v[0])*.025;path([v,add(v,p(dx*.5,dy*.65,1)),add(v,p(dx,dy,2))],'#54352cc2',.85)}
  }
  label(dim?'Dim light':'Bright light',p(0,108),'#334155');
  label('Iris',p(112,79),'#805329',p(39,24,state.spatial?55:44));
  label(dim?'Wide pupil':'Narrow pupil',p(0,-106),'#6d28d9',p(0,-rad,state.spatial?57:45));
}
function anatomicalEye(api,state,variant,pupilMode=false){
  const {g,line,path,label,bead,arrow}=api,acc=variant==='accommodation',a=state.setting,b=state.setting2,near=!pupilMode&&(acc?a===1:a===0),corrected=!pupilMode&&!acc&&a!==2&&b===1,normal=pupilMode||acc||a===2;
  const p=V,rx=normal?83:a===0?70:97,cx=27,ry=67,front=cx-rx,lensX=front+34,retina=cx+rx-4,focus=normal||corrected?retina:a===0?retina+32:retina-35,pupil=pupilMode?8+20*(state.pupilVisual??a):24;
  const orbit=(X,Y,center=cx)=>Array.from({length:121},(_,i)=>{const t=i/120*Math.PI*2;return p(center+X*Math.cos(t),Y*Math.sin(t),0)});
  const note=(t,x,y,col,anchor)=>label(t,p(x,y,4),col,anchor);
  // Optic nerve enters the rear wall below the optical axis.
  tube(api,p(retina-12,-35,-9),p(Math.min(159,retina+29),-56,-9),10,'#d7a486',1);
  if(!pupilMode&&state.inside){
    ellipsoid(api,p(cx),[rx,ry,ry],'#eef2f2',{alpha:1});
    ellipsoid(api,p(front-3),[18,40,40],'#9fcae3',{alpha:.64});
    irisFace(api,p(front-12),30,12,'x');
    note('Optic nerve',130,-88,'#8b4e3c',p(retina+10,-46));note('Cornea',front-13,73,'#2563eb',p(front-16,20));return;
  }
  // The real globe is rendered behind the exposed optical section, so orbiting
  // reveals the convex wall rather than a flat, rotating picture.
  if(state.spatial)ellipsoid(api,p(cx,0,-10),[rx,ry,ry],'#e8efed',{alpha:.98});
  // Continuous section surfaces: sclera, choroid, vitreous chamber and posterior retina.
  projectedShape(api,orbit(rx,ry),[[0,'#ffffff'],[.64,'#e7e8e5'],[1,'#96a5a8']],'#a6b3b4');
  projectedShape(api,orbit(rx-4,ry-4),[[0,'#c9ad98'],[.5,'#a87560'],[1,'#795148']]);
  projectedShape(api,orbit(rx-8,ry-8),[[0,'#f9f3df'],[.54,'#eecfb5'],[1,'#c99172']],'#bd8067');
  // Posterior inner curved light-sensitive layer (not a flat screen).
  const retArc=Array.from({length:81},(_,i)=>{const t=-1.12+2.24*i/80;return p(cx+(rx-4)*Math.cos(t),(ry-4)*Math.sin(t),1)});
  path(retArc,'#9f5140',6);path(retArc,'#19a178',2.8);
  // Cornea and aqueous chamber are translucent and smoothly curved.
  const cornea=Array.from({length:81},(_,i)=>{const t=i/80*Math.PI*2;return p(front+3+21*Math.cos(t),40*Math.sin(t),2)});
  projectedShape(api,cornea,[[0,'#e8fbffeb'],[.55,'#bce5f4dc'],[1,'#56a4cbad']],'#78b4ce');
  const irisX=front+14;
  for(const sign of [-1,1]){
    const irisPts=[p(irisX+5,sign*45,3),p(irisX-1,sign*37,3),p(irisX-2,sign*pupil,3),p(irisX+3,sign*pupil,3),p(irisX+8,sign*41,3)];
    projectedShape(api,irisPts,[[0,'#cd9b62'],[1,'#644329']],'#80542f');
    const muscle=Array.from({length:32},(_,i)=>{const t=i/31;return p(lensX-17+42*t,sign*(47+8*Math.sin(t*Math.PI)),3)});
    path(muscle,'#a45042',8);path(muscle,'#d97b67',3);
    for(let j=0;j<5;j++){const t=j/4;line(p(lensX-18+t*38,sign*(46+7*Math.sin(t*Math.PI)),3),p(lensX-6+t*13,sign*(27+5*Math.sin(t*Math.PI)),3),'#b49876',.85)}
  }
  const thick=near?15:9,lens=Array.from({length:100},(_,i)=>{const t=i/100*Math.PI*2;return p(lensX+thick*Math.cos(t),33*Math.sin(t),4)});
  projectedShape(api,lens,[[0,'#f0fdffec'],[.48,'#b9e7f3d9'],[1,'#4299c4b0']],'#4394bc');
  const correctionX=-120;
  if(corrected){
    const profile=[];
    for(let i=0;i<=60;i++){const y=-44+88*i/60;profile.push(p(correctionX-(a===0?4+10*Math.sqrt(Math.max(0,1-(y/44)**2)):3+10*(y/44)**2),y,2))}
    for(let i=60;i>=0;i--){const y=-44+88*i/60;profile.push(p(correctionX+(a===0?4+10*Math.sqrt(Math.max(0,1-(y/44)**2)):3+10*(y/44)**2),y,2))}
    projectedShape(api,profile,[[0,'#eaffffdd'],[.59,'#82cbe6a6'],[1,'#54a7d5b0']],'#4b9ac7');
    note(a===0?'Convex lens':'Concave lens',-119,-71,'#2563eb',p(correctionX,-35,2));
  }
  const raycol='#d78b07',darkgold='#bf7f03';
  function beam(points,col=raycol){
    path(points,'#ffe5a2aa',4);path(points,col,2);
    for(let j=1;j<points.length;j++){
      const u=points[j-1],v=points[j];if(norm(sub(u,v))>24)arrow(mix(u,v,.45),mix(u,v,.62),col,1.6);
    }
    if(state.run){const lengths=points.slice(1).map((v,i)=>norm(sub(v,points[i]))),total=sum(lengths);for(let k=0;k<2;k++){let d=((state.time*.63+k/2)%1)*total,j=0;while(j<lengths.length-1&&d>lengths[j])d-=lengths[j++];bead(mix(points[j],points[j+1],d/(lengths[j]||1)),'#f5ba30',2.4)}}
  }
  function hitRetina(start,foc){
    const dx=foc[0]-start[0],dy=foc[1]-start[1],R=rx-4,Y=ry-4,x=start[0]-cx,y=start[1];
    const A=dx*dx/(R*R)+dy*dy/(Y*Y),B=2*(x*dx/(R*R)+y*dy/(Y*Y)),D=B*B-4*A*(x*x/(R*R)+y*y/(Y*Y)-1);
    return mix(start,foc,(-B+Math.sqrt(Math.max(0,D)))/(2*A));
  }
  const heights=pupilMode?[-33,-22,-10,0,10,22,33]:[-22,0,22],foc=p(focus,0,5);
  for(const y of heights){
    const start=p(-174,near?0:corrected&&a===1?y*.58:y,5),points=[start];
    if(corrected)points.push(p(correctionX,near?y*.45:y*.58,5));
    const cor=p(front-13,y*(near?.76:1),5),opening=p(irisX,y*.79,5),lensPt=p(lensX,y*.73,5);
    points.push(cor,opening);
    if(pupilMode&&Math.abs(opening[1])>pupil){beam(points,'#b58c40');bead(opening,'#e2aa4a',2);continue}
    points.push(lensPt);const hit=hitRetina(lensPt,foc);
    if(hit[0]<focus-.1){beam([...points,hit]);g.setLineDash([4,4]);path([hit,foc],'#8756d3',1.5);g.setLineDash([])}
    else{beam([...points,foc,...(hit[0]>focus+.1?[hit]:[])])}
    bead(hit,'#e0a126',1.8);
  }
  bead(foc,C.purple,3.4);
  note('Cornea',front-22,83,'#2563eb',p(front-17,25,3));
  note('Eye lens',lensX+7,-83,'#2563eb',p(lensX,-20,5));
  note('Retina',retina-9,81,'#047857',p(retina-10,30,3));
  if(!pupilMode)note('Ciliary muscles',lensX+40,104,'#a34c3e',p(lensX+8,54,3));
  else note('Iris',front-22,-55,'#805329',p(irisX,-36,4));
  note(pupilMode?(a?'More rays enter':'Fewer rays enter'):(focus===retina?'Focus on retina':focus<retina?'Focus in front':'Focus behind retina'),Math.min(128,focus),-105,C.purple,foc);
  note(pupilMode?(a?'Dim light':'Bright light'):near?'Near object':'Distant object',-132,48,darkgold);
}
function disk(api,center,r,col,stroke,axis='z',ry=r){
  const vs=Array.from({length:65},(_,j)=>{const t=j/64*2*Math.PI;return add(center,axis==='x'?V(0,r*Math.cos(t),ry*Math.sin(t)):V(r*Math.cos(t),ry*Math.sin(t),0))});
  api.polygon(vs,col,stroke);
}
function bandColors(r){
  if(r<.1||!Number.isFinite(r))return [];
  let exponent=Math.floor(Math.log10(r))-1,m=Math.round(r/10**exponent);if(m>=100){m=10;exponent++}
  const digits=['#1c1917','#78350f','#dc2626','#ea580c','#eab308','#16a34a','#2563eb','#9333ea','#6b7280','#f8fafc'];
  if(m<10||exponent< -2||exponent>9||Math.abs(m*10**exponent-r)>1e-7)return [];
  return [digits[Math.floor(m/10)],digits[m%10],exponent===-1?'#d6aa42':exponent===-2?'#b8c2cd':digits[exponent],'#d3a845'];
}
function hookGraphics(api,state){
  const {g,path,line,label,bead,arrow,polygon}=api;
  const text=(t,x,y,col=C.ink,z=3)=>label(t,V(x,y,z),col);
  const dashed=(points,col,width=1.4)=>{g.setLineDash([5,4]);path(points,col,width);g.setLineDash([])};
  const ray=(a,b,col=C.gold,width=2.4)=>{if(col===C.gold||col==='#f8fafc')line(a,b,col===C.gold?'#ffe3a588':'#dbeafe38',width+2.4);arrow(a,b,col,width);if(state.run&&norm(sub(b,a))>14)bead(mix(a,b,(state.time*.5)%1),col,2.1)};
  function wire(points,col=C.cyan,flow=0,r=3.8,alpha=.76){
    if(points.length<2)return;
    for(let i=1;i<points.length;i++){tube(api,points[i-1],points[i],r,col,alpha,false,10);if(i<points.length-1)bead(points[i],col,r*.65)}
    if(!flow)return;
    let lengths=points.slice(1).map((p,i)=>norm(sub(p,points[i]))),total=sum(lengths),count=Math.max(1,Math.min(12,Math.ceil(total/28)));
    for(let i=0;i<count;i++){let f=((i/count+.12-state.time*.29*Math.abs(flow))%1+1)%1;if(flow<0)f=1-f;let d=f*total,j=0;while(j<lengths.length-1&&d>lengths[j])d-=lengths[j++];const pos=mix(points[j],points[j+1],d/(lengths[j]||1));bead(pos,'#38bdf8',2.8)}
  }
  function resistor(a,b,value,col=C.cyan,caption=true,offset=20,copper=false){
    const axis=unit(sub(b,a)),length=norm(sub(b,a)),center=mix(a,b,.5),body=Math.min(42,length*.65),radius=copper?(value===20?12:6):8.2;
    const start=add(center,mul(axis,-body/2)),end=add(center,mul(axis,body/2));
    tube(api,a,start,2.1,'#94a3b8');tube(api,end,b,2.1,'#94a3b8');
    tube(api,start,end,radius,copper?'#c58043':'#d9bb89');
    if(!copper&&typeof value==='number')bandColors(value).forEach((c,i)=>{const p=add(start,mul(axis,body*(.18+i*.205)));tube(api,p,add(p,mul(axis,body*.085)),radius+.25,c,1,false,16)});
    if(copper){for(const t of [.2,.5,.8])bead(mix(start,end,t),'#38bdf8',2.8)}
    if(caption){const v=typeof value==='number'?ohms(value):value;
      const n=Math.abs(axis[0])>.55?V(0,offset,0):V(offset,0,0);
      label(v,add(center,add(n,V(0,0,11))),col)}
  }
  function junction(p,col=C.ink){bead(p,col,4.5)}
  function battery(x,y){
    tube(api,V(x-33,y),V(x+33,y),13,'#334155');
    tube(api,V(x-33,y),V(x-17,y),13,'#c88944');tube(api,V(x-39,y),V(x-33,y),5,'#a8b8c8');tube(api,V(x+33,y),V(x+37,y),4,'#a8b8c8');
    text('+',x-27,y+21,C.red);text('−',x+27,y+21,C.ink);text('Battery',x,y-23);
  }
  function meter(x,y,name,col){tube(api,V(x,y,-3),V(x,y,7),19,'#475569');
    disk(api,V(x,y,8),17,'#f1f5f9','#64748b');const arc=Array.from({length:19},(_,i)=>{let t=(.2+i/18*.6)*Math.PI;return V(x+11*Math.cos(t),y+11*Math.sin(t),9)});path(arc,'#64748b',1);line(V(x,y,10),V(x+5,y+9,10),col,1.8);text(name,x,y-5,col,12)}
  function switchArm(a,b,open){junction(a);junction(b);tube(api,a,open?add(b,V(0,18,9)):b,2.8,'#b5884c');}
  return {text,ray,dashed,wire,resistor,junction,battery,meter,switchArm,disk:(...v)=>disk(api,...v),sphere:(...v)=>ellipsoid(api,...v)};
}
function create(config,state,button,controls,legend,result){
  const exp=config.experiment,variant=config.variant||'';
  if(!['network','wire','cutWire','lens','mirror','eye','pupil','prism','rainbow','scattering','sunrise','tyndall','meters','resistance','short','heating'].includes(exp))return null;
  const bindings=[];
  function choose(label,key,val,onClick){
    const b=button(label,()=>{if(b.disabled)return;state[key]=val;if(onClick)onClick();state.time=0},true);
    bindings.push(()=>b.setAttribute('aria-pressed',String(state[key]===val)));return b;
  }
  function choices(key,values,onClick){values.forEach(([label,val])=>choose(label,key,val,onClick))}
  function cycle(label,key,values,labels=values.map(rounded)){
    const b=button(label,()=>{let i=values.findIndex(v=>Math.abs(v-state[key])<1e-8);state[key]=values[(i+1)%values.length];state.choice=-1;state.time=0});
    bindings.push(()=>{const i=values.findIndex(v=>Math.abs(v-state[key])<1e-8),t=label+': '+(labels[i]??rounded(state[key]));b.textContent=t;b.title=t;b.setAttribute('aria-label',t)});return b;
  }
  function toggle(labelOn,labelOff,key){const el=button(labelOn,()=>state[key]=!state[key],true);bindings.push(()=>{const t=state[key]?labelOff:labelOn;el.textContent=t;el.title=t;el.setAttribute('aria-label',t);el.setAttribute('aria-pressed',String(!!state[key]))})}
  function addLegend(items){items.forEach(([col,name])=>{const span=document.createElement('span'),swatch=document.createElement('i');swatch.style.background=col;span.append(swatch,document.createTextNode(name));legend.append(span)})}
  function stats(message,items=[]){
    result.textContent=message;
    if(items.length){const row=document.createElement('div');row.className='p4fm-stat-grid';
      for(const [name,value,col] of items){const card=document.createElement('div');card.className='p4fm-stat';const k=document.createElement('span'),v=document.createElement('strong');k.textContent=name;v.textContent=value;if(col)v.style.color=col;card.append(k,v);row.append(card)}
      result.append(row);
    }
  }
  const caseLabels=['Beyond twice focus','At twice focus','Between focus & twice focus','At focus','Inside focus','At infinity'];
  const opticalCase=[2.8,2,1.55,1,.61,8];
  const mirror=exp==='mirror';
  function getBranches(){
    if(variant==='square')return [[12],[12,12,12]];
    if(variant==='three')return [[2],[3],[6]];
    if(variant==='combinations')return networkSets[state.setting2];
    if(variant==='split')return state.setting2===1?[[1,3]]:[[1],[3]];
    const vals=config.values||Array(config.count||5).fill(config.resistorValue??10);
    return state.setting2===1?[vals]:vals.map(v=>[v]);
  }
  const stepNames=variant==='square'?['1. Trace circuit','2. Combine series','3. Equivalent']:variant==='three'?['1. Trace nodes','2. Rearrange parallel','3. Combine two','4. Equivalent']:['1. Trace circuit','2. Group resistors','3. Equivalent'];
  if(exp==='network'){
    if(variant==='combinations')choices('setting2',[['Circuit I',0],['Circuit II',1],['Circuit III',2],['Circuit IV',3]],()=>state.step=0);
    else if(['seriesParallel','split','wirePair'].includes(variant))choices('setting2',[['Join parallel',0],['Join series',1]],()=>state.step=0);
    if(variant==='split')cycle('Total current','setting',[0,1,2],['1 A','2 A','4 A']);
    choices('step',stepNames.map((t,i)=>[t,i]));
    addLegend([[palette[0],'Branch 1'],[palette[1],'Branch 2'],[palette[2],'Branch 3'],['#38bdf8','Electron drift (test supply)']]);
  }else if(exp==='wire'){
    if(variant==='stretch')choices('setting',[['Original wire',0],['Double length',1],['Triple length',2]]);
    else{
      const cases=geometryCases[variant];controls.classList.add('p4fm-geometry-controls');
      if(cases)cases.forEach(([l,a],i)=>choose('Option '+String.fromCharCode(65+i),'choice',i,()=>{state.factorL=l;state.factorA=a}).classList.add('p4fm-option-choice'));
      const initRef=button('Reference wire',()=>{state.factorL=1;state.factorA=1;state.choice=-1},true);bindings.push(()=>initRef.setAttribute('aria-pressed',String(state.factorL===1&&state.factorA===1&&state.choice===-1)));
      choices('factorL',[['Double length',2],['Triple length',3]],()=>state.choice=-1);
      choices('factorA',[['Half area',.5],['Double area',2]],()=>state.choice=-1);
      cycle('Length','factorL',[1,2,2.5,3,4,.5,.25,1/6,1/12],['Original','Double','2.5×','Triple','4×','Half','Quarter','1/6','1/12']);
      cycle('Area','factorA',[1,2,3,4,5,16,.5,.25,1/9,1/16,1.5,.2],['Original','Double','Triple','4×','5×','16×','Half','Quarter','1/9','1/16','1.5×','1/5']);
    }
    addLegend([[C.copper,'Same material'],['#38bdf8','Electron drift (illustrative)']]);
  }else if(exp==='cutWire'){
    choices('setting',[['Original wire',0],['Cut into 3',1],['Join series',2],['Join parallel',3]]);
    addLegend(palette.slice(0,3).map((col,i)=>[col,'Piece '+(i+1)]));
  }else if(exp==='lens'||exp==='mirror'){
    choices('setting',[5,0,1,2,3,4].map(i=>[mirror?caseLabels[i].replace('twice focus','centre of curvature'):caseLabels[i],i]));
    addLegend([[C.gold,'Incident / outgoing rays'],[C.green,'Object'],[C.purple,'Image / virtual extension']]);
  }else if(exp==='eye'){
    if(variant==='accommodation')choices('setting',[['Distant object',0],['Nearby object',1]]);
    else {choices('setting',[['Hypermetropia',0],['Myopia',1],['Normal eye',2]],()=>state.setting2=0);choose('Without lens','setting2',0);const correction=choose('With corrective lens','setting2',1);bindings.push(()=>correction.disabled=state.setting===2)}
    toggle('Whole eye','Cutaway view','inside');addLegend([[C.gold,'Light rays'],['#38bdf8','Eye lens'],['#16a34a','Retina'],[C.purple,'Focus']]);
  }else if(exp==='pupil'){
    choices('setting',[['Bright light',0],['Dim light',1]]);toggle('Show light path','Front view','inside');addLegend([[C.gold,'Incoming light'],['#b8793b','Iris'],['#0f172a','Pupil']]);
  }else if(exp==='prism'){
    choices('setting2',[['White light',0],['Red ray',1],['Violet ray',2],['Single ray',3]]);cycle('Incidence','setting',[0,1,2],['Medium','Steeper','Shallower']);toggle('Show normals','Hide normals','inside');toggle('Show screen','Hide screen','trail');addLegend([[C.gold,'Incident ray'],['#8ecae6','Glass prism']]);
  }else if(exp==='rainbow'){
    choices('step',[['1. Refraction',0],['2. Reflection',1],['3. Emergence',2],['4. Rainbow view',3]],()=>{if(state.step===3)state.setting=0});
    choose('White light','setting',0);const redRay=choose('Red ray','setting',1),violetRay=choose('Violet ray','setting',2);bindings.push(()=>{redRay.disabled=violetRay.disabled=state.step===3});addLegend([[C.gold,'Sunlight'],['#38bdf8','Raindrop'],[C.purple,'Separated spectrum']]);
  }else if(exp==='scattering'){
    choices('setting',[['Very fine particles',0],['Medium particles',1],['Large particles',2],['No particles',3]]);
    choices('setting2',[['Short path',0],['Long path',1]]);addLegend([['#60a5fa','Blue scattered light'],['#fbbf24','Longer wavelengths'],['#e2e8f0','All colours scattered']]);
  }else if(exp==='sunrise'){
    choices('setting',[['Advanced sunrise',0],['Delayed sunset',1]]);
    choices('setting2',[['Atmosphere on',0],['No refraction',1]]);addLegend([[C.gold,'Apparent sun / bent rays'],[C.red,'Actual sun'],['#94a3b8','Geometric horizon']]);
  }else if(exp==='tyndall'){
    choices('setting',[['True solution',0],['Colloidal solution',1],['Compare both',2]]);
    choices('setting2',[['Light on',0],['Light off',1]]);addLegend([['#60a5fa','Scattered visible beam'],['#93c5fd','Particles (magnified)']]);
  }else{
    if(exp==='meters'){choices('setting',[['Correct connection',0],['Swapped meters',1]]);choices('setting2',[['Switch on',0],['Switch off',1]])}
    if(exp==='resistance'){choices('setting',[['2 Ω',0],['4 Ω',1],['8 Ω',2]]);choices('setting2',[['Switch on',0],['Switch off',1]])}
    if(exp==='heating'){choices('setting',[['Original resistance',0],['Double resistance',1],['4× resistance',2]]);choices('setting2',[['Original current',0],['Double current',1]])}
    if(exp==='short')choices('setting',[['Normal circuit',0],['Short circuit',1],['Breaker open',2]]);
    addLegend([['#38bdf8','Electrons (opposite to current)'],[C.copper,'Physical components']]);
  }
  function update(){
    bindings.forEach(fn=>fn());const a=state.setting,b=state.setting2,k=state.step;
    if(exp==='network'){
      const branches=getBranches(),total=equivalent(branches),all=branches.flat(),sums=branches.map(sum);
      let msg=k===0?'Trace the coloured paths between the same two terminals.':k===1?(branches.length===1?'Add the resistors in the single series path.':'Combine series resistors within each branch; then combine the parallel branches.'):'Replace the entire network with one equivalent resistor.';
      if(variant==='square')msg=['Between terminals 1 and 2 there are two routes: one 12 Ω resistor and three 12 Ω resistors in series.','Orange branch: 12 + 12 + 12 = 36 Ω. It is parallel to the 12 Ω branch.','12 Ω in parallel with 36 Ω gives 9 Ω.'][k];
      if(variant==='three')msg=['Cyan links are all node X; orange links are all node Y. Each resistor joins the same two nodes.','Move the three resistors into parallel rows without changing either endpoint.','2 Ω and 3 Ω in parallel become 1.2 Ω. This is in parallel with 6 Ω.','The final equivalent resistance is 1 Ω.'][k];
      if(variant==='split'){
        const i=[1,2,4][a],currents=b?[i,i]:[.75*i,.25*i];
        stats((b?'Series: both resistors carry the full current.':'Parallel: both branches have the same potential difference; the 1 Ω branch carries three times as much current.'),
          [['1 Ω branch',rounded(currents[0])+' A',palette[0]],['3 Ω branch',rounded(currents[1])+' A',palette[1]],['Equivalent',ohms(total),C.purple],['Step',String(k+1)+' / '+stepNames.length]]);return;
      }
      if(k===1&&variant!=='square'&&variant!=='three'&&branches.length>2&&branches.every(v=>v.length===1))msg='Combine the first two parallel resistors into '+ohms(parallel(sums.slice(0,2)))+'. The other parallel branches remain unchanged.';
      if(k===1&&branches.length===1&&branches[0].length>2)msg='Combine the first two series resistors into '+ohms(sum(branches[0].slice(0,2)))+'. Keep the remaining resistors in series.';
      if(variant==='combinations')msg='Circuit '+['I','II','III','IV'][b]+': '+msg+(k===2?(total===1?' This combination gives 1 Ω.':' This combination does not give 1 Ω.'):'');
      const items=[['Step',(k+1)+' / '+stepNames.length],['Connection',branches.length>1?'Parallel branches':'Series'],['Resistors',all.length.toString()]];
      if(k>=1)items.push(['Branch totals',sums.map(ohms).join(' · ')]);
      if(k===stepNames.length-1)items.push(['Equivalent resistance',ohms(total),C.purple]);
      if(variant==='three'&&k===2)items.push(['Combined pair','1.2 Ω',C.cyan]);
      if(variant==='wirePair')items.push(['Areas','4 : 1'],['Resistances','20 Ω · 80 Ω']);
      if(k===stepNames.length-1){
        if(branches.length===1)items.push(['Calculation',all.map(rounded).join(' + ')+' = '+rounded(total)+' Ω']);
        else if(sums.every(v=>v===sums[0]))items.push(['Calculation',rounded(sums[0])+' ÷ '+sums.length+' = '+rounded(total)+' Ω']);
        else if(sums.length===2)items.push(['Calculation',rounded(sums[0])+' × '+rounded(sums[1])+' ÷ '+rounded(sum(sums))+' = '+rounded(total)+' Ω']);
      }
      if(variant==='seriesParallel'&&k===stepNames.length-1)items.push(['Other connection',ohms(b?parallel(all):sum(all))],['Series ÷ parallel',rounded(sum(all)/parallel(all))]);
      stats(msg,items);return;
    }
    if(exp==='wire'){
      const stretch=variant==='stretch',l=stretch?[1,2,3][a]:state.factorL,area=stretch?1/l:state.factorA,r=wireRatio(l,area),target=variant==='same'?1:(variant==='half'||variant==='halfAlt')?.5:null;
      let msg=stretch?'Stretching keeps volume constant. The area decreases as length increases.':'For the same material and temperature, a longer wire has more resistance and a greater cross-sectional area has less.';
      if(target!==null)msg+=' Target: '+ratio(target)+'× original resistance. '+(Math.abs(r-target)<1e-7?'Target achieved!':'Change the area to reach the target.');
      stats(msg,[['Length',ratio(l)+' × original'],['Cross-sectional area',ratio(area)+' × original'],...(['radius','maxDiameter','minDiameter','minDiameter2'].includes(variant)?[[variant==='radius'?'Radius':'Diameter',ratio(Math.sqrt(area))+' × original']]:[]),['Resistance',ratio(r)+' × original',C.purple],['Compared with reference',Math.abs(r-1)<1e-7?'Same':r<1?'Lower':'Higher',r<=1?C.green:C.red]]);return;
    }
    if(exp==='cutWire'){
      const messages=['One continuous wire with its original resistance.','Assume the wire is cut across into three equal lengths: each has one-third of the original resistance.','In series the three pieces add back to the original resistance.','Three identical one-third-resistance pieces in parallel give one-ninth of the original.'];
      stats(messages[a],[['Pieces',a?'3':'1'],['Each piece',a?'1/3 × original':'Original'],['Equivalent resistance',a===1?'Not connected':ratio(cutResistance(3,a===3?'parallel':'series'))+' × original',C.purple],['Original ÷ equivalent',a===1?'—':a===3?'9':'1']]);return;
    }
    if(exp==='lens'||exp==='mirror'){
      const infinite=a===5,atFocus=a===3,virtual=a===4,dist=(config.actualDistance&&a===config.setting?config.actualDistance/config.focal:opticalCase[a]);
      const msg=atFocus?'The emerging rays are parallel. The image is at infinity, so no finite screen position gives a sharp image.':infinite?'Nearly parallel rays from a very distant object converge at the focus.':virtual?'The rays diverge; their backward extensions meet to give an upright virtual image.':'The rays converge to form a real, inverted image.';
      const pos=atFocus?'At infinity':infinite?'At focus':virtual?'Object side'+(mirror?' (behind mirror)':''):a===0?'Between focus and twice focus':a===1?(mirror?'At centre of curvature':'At twice focus'):mirror?'Beyond centre of curvature':'Beyond twice focus';
      stats(msg,[['Image position',virtual?(mirror?'Behind mirror':'Same side as object'):pos],['Nature',virtual?'Virtual':atFocus?'At infinity':'Real'],['Orientation',virtual?'Upright':atFocus?'—':'Inverted'],['Size',atFocus?'Highly enlarged':infinite?'Very small':a===0?'Diminished':a===1?'Same size':'Enlarged',C.purple],...(config.focal?[['Object distance',infinite?'Infinity':rounded(dist*config.focal)+' cm'],['Image distance',atFocus?'Infinity':infinite?config.focal+' cm':rounded(Math.abs(dist/(dist-1)*config.focal))+' cm']]:[])]);return;
    }
    if(exp==='eye'){
      const acc=variant==='accommodation',corrected=!acc&&a!==2&&b===1,focus=acc||a===2||corrected?'On retina':a===0?'Behind retina':'In front of retina';
      stats(acc?(a?'To view nearby objects, ciliary muscles contract and the eye lens thickens.':'To view distant objects, ciliary muscles relax and the eye lens becomes thinner.'):(a===2?'Normal eye focuses light onto the retina.':a===0?'Hypermetropia: a short eyeball may focus nearby light behind the retina. A convex corrective lens helps.':'Myopia: an elongated eyeball may focus distant light in front of the retina. A concave corrective lens helps.'),
        [['Object',acc?(a?'Near':'Far'):a===0?'Near':'Far'],['Eye lens',acc?a?'Thicker':'Thinner':a===0?'Converging':'Converging'],['Correction',corrected?a===0?'Convex lens':'Concave lens':'None'],['Image focus',focus,C.purple]]);return;
    }
    if(exp==='pupil'){stats(a?'In dim light the iris enlarges the pupil, allowing more light into the eye.':'In bright light the iris reduces the pupil, limiting how much light enters.',[['Pupil',a?'Large':'Small'],['Light admitted',a?'More':'Less']]);return}
    if(exp==='prism'){stats(b===0?'White light separates: red deviates least; violet most. Colour separation is enlarged for teaching.':'The ray refracts at both faces and bends towards the prism base.',[['Light',['White','Red','Violet','Single'][b]],['Deviation',b===0?'Red least · Violet most':b===1?'Least':b===2?'Most':'Towards base']]);return}
    if(exp==='rainbow'){stats(['White light enters the water droplet and refracts into different colours.','Part of the light reflects at the far inner surface of the droplet.','Light refracts again as it leaves the droplet; different colours emerge in different directions. Their separation is enlarged for clarity.','Many raindrops send different colours to the observer. Red is outside and violet inside the primary rainbow.'][k],[['Stage',String(k+1)+' / 4'],['Phenomenon',['Refraction + dispersion','Internal reflection','Refraction on exit','Primary rainbow'][k]],['Colour order','Red outside · Violet inside']]);return}
    if(exp==='scattering'){const m=['Very fine particles scatter shorter wavelengths, especially blue in visible sunlight.','As particles become larger, a wider range of colours is scattered.','Large particles scatter visible colours more nearly equally, producing a whitish appearance.','With no particles, there is no scattering.'][a];
      stats(m+(b&&a<3?' A longer path removes more scattered light from the direct beam.':''),[['Particle size',['Very fine','Medium','Large','None'][a]],['Scattered colour',['Mainly blue','Mixed colours','Whitish','None'][a]],['Direct light',a===0&&b?'Reddish':a===3?'White':'White / attenuated']]);return}
    if(exp==='sunrise'){stats(b?'Without atmospheric refraction the Sun is visible only when its geometric position is above the horizon.':a?'Even after the real Sun has set, atmospheric refraction bends its light to the observer. Sunset appears delayed by about two minutes.':'Before the real Sun rises, atmospheric refraction bends its light to the observer. Sunrise appears about two minutes early.',[['Event',a?'Sunset':'Sunrise'],['Real Sun','Below horizon'],['Apparent Sun',b?'Not visible':'Above horizon'],['Effect',b?'None':a?'Delayed sunset':'Advanced sunrise']]);return}
    if(exp==='tyndall'){stats(b?'The light is off.':a===0?'A true solution has particles too small to scatter visible light appreciably; the beam path is not visible.':a===1?'Colloidal particles scatter light, making the path visible: Tyndall effect.':'Compare: the light path is invisible in the true solution and visible in the colloid.',[['Sample',['True solution','Colloid','Side-by-side'][a]],['Beam path',b?'Off':a===0?'Not visible':a===1?'Visible':'Compare'],['Tyndall effect',a===0?'No':a===1?'Yes':'Only colloid']]);return}
    if(exp==='meters'){stats(b?'Switch open; there is no electron drift.':a?'This is the wrong meter connection. An ideal voltmeter in series blocks current; an ammeter should not short the load.':'The ammeter is in series with the resistor; the voltmeter is in parallel across it.',[['Ammeter',a?'Parallel':'Series'],['Voltmeter',a?'Series':'Parallel'],['Switch',b?'Open':'Closed']]);return}
    if(exp==='resistance'){stats(b?'Switch open: no current.':'The same ideal 4 V battery gives less current when resistance increases.',[['Resistance',ohms([2,4,8][a])],['Voltage','4 V'],['Current',b?'0 A':rounded([2,1,.5][a])+' A',C.purple]]);return}
    if(exp==='heating'){const h=[1,2,4][a]*[1,4][b];stats('For equal time, heat rises with resistance and the square of current.',[['Resistance',[1,2,4][a]+'×'],['Current',[1,2][b]+'×'],['Heat',h+'×',C.red],['Increase',(h-1)*100+'%']]);return}
    if(exp==='short'){stats(['Electrons drift through the intended load path.','A short gives a very low-resistance bypass: the current may become very large.','The open breaker stops current.'][a],[['Path',['Load','Bypass','Open'][a]],['Current',['Normal','Very high (idealized)','Zero'][a]]]);}
  }
  function draw(api){
    const {g,line,path,polygon,label,bead,arrow,project,w,h}=api;
    const G=hookGraphics(api,state),{text,ray,dashed,wire,resistor,junction,battery,meter,switchArm,sphere}=G;
    const a=state.setting,b=state.setting2,k=state.step;
    const p=V;
    if(exp==='network'){
      function row(values,y,col,x1=-132,x2=132,flow=1,copper=false){
        const slot=(x2-x1)/values.length,ends=[p(x1,y)];
        for(let i=0;i<values.length;i++){
          const center=x1+(i+.5)*slot,half=Math.min(37,slot*.43),left=p(center-half,y),right=p(center+half,y);
          wire([ends[ends.length-1],left],col,flow,3.3);resistor(left,right,values[i],col,true,19,copper);ends.push(right)
        }
        wire([ends[ends.length-1],p(x2,y)],col,flow,3.3)
      }
      function parallelRows(branches,physical=false){
        const ys=branches.length===1?[0]:Array.from({length:branches.length},(_,i)=>(branches.length-1-2*i)*Math.min(44,91/Math.max(1,branches.length-1)));
        // each same-potential bus has a matching colour; branches have distinct colours
        const x1=-136,x2=136,bu=equivalent(branches);wire([p(-173,0),p(x1,0)],C.ink,1,3.6);wire([p(x2,0),p(173,0)],C.ink,1,3.6);
        wire([p(x1,ys[0]),p(x1,ys[ys.length-1])],C.ink,0,3.3);wire([p(x2,ys[0]),p(x2,ys[ys.length-1])],C.ink,0,3.3);
        branches.forEach((vals,i)=>{let y=ys[i],col=palette[i%palette.length];row(vals,y,col,x1,x2,clamp(bu/sum(vals),.12,1),physical);junction(p(x1,y));junction(p(x2,y))});
        text(variant==='square'?'1':'X',-170,19);text(variant==='square'?'2':'Y',170,19);
      }
      function equivalentView(value){wire([p(-170,0),p(-52,0)],C.purple,1,4);resistor(p(-52,0),p(52,0),value,C.purple,true,25);wire([p(52,0),p(170,0)],C.purple,1,4);junction(p(-170,0));junction(p(170,0));text('Equivalent resistor',0,-37,C.purple);text(variant==='square'?'1':'X',-170,21);text(variant==='square'?'2':'Y',170,21);}
      const branches=getBranches(),total=equivalent(branches);
      if(k===stepNames.length-1){equivalentView(total);return}
      if(variant==='square'&&k===0){
        const x=109,top=51,bot=-64,green=palette[0],orange=palette[1];
        wire([p(-x,97),p(-x,top),p(-36,top)],green,1,3.3);resistor(p(-36,top),p(36,top),12,green);wire([p(36,top),p(x,top),p(x,97)],green,1,3.3);
        resistor(p(-x,top),p(-x,bot),12,orange,true,-25);resistor(p(x,bot),p(x,top),12,orange,true,25);
        wire([p(-x,bot),p(-36,bot)],orange,.33);resistor(p(-36,bot),p(36,bot),12,orange,true,-20);wire([p(36,bot),p(x,bot)],orange,.33);junction(p(-x,top));junction(p(x,top));junction(p(-x,bot));junction(p(x,bot));
        text('1',-x,113);text('2',x,113);text('A',-x-17,top+14);text('B',x+17,top+14);text('C',-x-17,bot-13);text('D',x+17,bot-13);
      }else if(variant==='three'&&k===0){
        const xs=[-158,-53,53,158],y=10,nx=palette[0],ny=palette[1];
        for(let i=0;i<3;i++)resistor(p(xs[i],y),p(xs[i+1],y),[2,3,6][i],palette[i],true,23);
        wire([p(xs[0],y),p(xs[0],-65),p(xs[2],-65),p(xs[2],y)],nx,0,4);
        wire([p(xs[1],y),p(xs[1],78),p(xs[3],78),p(xs[3],y)],ny,0,4);
        xs.forEach((x,i)=>junction(p(x,y),i%2?ny:nx));text('X',xs[0],34,nx);text('X',xs[2],-14,nx);text('Y',xs[1],-14,ny);text('Y',xs[3],34,ny);text('Same node Y',52,98,ny);text('Same node X',-53,-88,nx);
      }else if(variant==='three'&&k===2){parallelRows([[1.2],[6]])}
      else if(k===1){
        const totals=branches.map(sum);
        if(variant!=='square'&&variant!=='three'&&branches.length>2&&branches.every(v=>v.length===1))parallelRows([[parallel(totals.slice(0,2))],...totals.slice(2).map(v=>[v])],variant==='wirePair');
        else if(branches.length===1&&branches[0].length>2)parallelRows([[sum(branches[0].slice(0,2)),...branches[0].slice(2)]],variant==='wirePair');
        else parallelRows(branches.map(vals=>[sum(vals)]),variant==='wirePair');
      }
      else parallelRows(branches,variant==='wirePair');
    }else if(exp==='wire'){
      const stretch=variant==='stretch',length=stretch?[1,2,3][a]:state.factorL,area=stretch?1/length:state.factorA;
      const scale=218/Math.max(1.12,length),rscale=28/Math.max(1.35,Math.sqrt(area));
      function sample(l,A,y,caption,col){
        let L=scale*l,R=rscale*Math.sqrt(A),x1=-L/2,x2=L/2;
        tube(api,p(x1,y),p(x2,y),R,col,.86,true,24);
        // Copper is translucent in the teaching cross-section; carriers remain within its silhouette.
        for(let j=0;j<Math.min(7,Math.max(2,Math.round(L/25)));j++){let t=((j/7-state.time*.23)%1+1)%1;bead(p(x1+L*t,y,Math.min(R*.35,6)),'#38bdf8',2.5)}
        const yy=y+R+17;arrow(p(x1,yy),p(x2,yy),C.green,1.6);text(caption,0,yy+14,C.ink);label('Area '+ratio(A)+'×',p(-Math.min(135,Math.max(48,L/2+22)),y-R-15,4),C.blue,p(x1,y,0));
      }
      sample(1,1,55,'Reference: original length','#b87945');sample(length,area,-50,'Selected: length '+ratio(length)+'×','#d08a43');
    }else if(exp==='cutWire'){
      const cols=palette.slice(0,3);
      function piece(left,right,y,i,labelValue=true){tube(api,p(left,y),p(right,y),9,cols[i],.82,true,20);if(labelValue)text('R/3',(left+right)/2,y+20,cols[i]);if(a>=2)for(let j=0;j<3;j++){let t=((j/3-state.time*.27)%1+1)%1;bead(p(left+(right-left)*t,y,3),'#38bdf8',2.5)}}
      if(a===0){tube(api,p(-145,0),p(145,0),10,'#c4854c',.95,true,24);text('Original resistance R',0,30);for(let x of [-48,48])dashed([p(x,-30),p(x,29)],C.red,1.5);text('Cut at two marks',0,-43,C.red)}
      else if(a===1){for(let i=0;i<3;i++){const x=-106+i*106;piece(x-42,x+42,0,i)}text('Three equal lengths',0,-40)}
      else if(a===2){for(let i=0;i<3;i++){let x=-101+i*101;piece(x-46,x+46,0,i);if(i<2)wire([p(x+46,0),p(x+55,0)],C.ink,1,3)}text('Single path · ends joined',0,-38)}
      else{wire([p(-138,-70),p(-138,70)],C.ink,0,4);wire([p(138,-70),p(138,70)],C.ink,0,4);
        for(let i=0;i<3;i++){let y=70-i*70;wire([p(-138,y),p(-42,y)],cols[i],.33,3);piece(-42,42,y,i);wire([p(42,y),p(138,y)],cols[i],.33,3);junction(p(-138,y));junction(p(138,y))}
        wire([p(-172,0),p(-138,0)],C.ink,1);wire([p(138,0),p(172,0)],C.ink,1);text('X',-170,21);text('Y',170,21)
      }
    }else if(exp==='lens'||exp==='mirror'){
      const dF=(config.actualDistance&&a===config.setting?config.actualDistance/config.focal:opticalCase[a]),inf=a===5,focus=a===3;
      let m=focus?0:1/(dF-1),imF=focus?0:dF/(dF-1),virt=dF<1;
      let f=Math.min(mirror?46:53,mirror?145/Math.max(2,dF,imF):148/Math.max(2,dF,Math.abs(imF)));
      if(inf){f=48;imF=1;m=0.09}
      const cx=mirror?70:0,ox=inf?-164:cx-dF*f,ix=cx+(mirror?-1:1)*imF*f;
      const objH=inf?29:Math.min(36,82/Math.max(1,Math.abs(m))),ih=-m*objH;
      dashed([p(-175,0),p(175,0)],'#94a3b8');
      if(mirror){
        const points=Array.from({length:61},(_,i)=>{const y=-70+140*i/60;return p(cx-y*y/280,y,0)});
        if(state.spatial){
          const rim=Array.from({length:81},(_,i)=>{const t=i/80*2*Math.PI;return p(cx-70*70/280,70*Math.cos(t),70*Math.sin(t))});
          projectedShape(api,rim,[[0,'#d9f1fecc'],[.42,'#a5c3d9bb'],[.82,'#65849cbb'],[1,'#46627acb']],'#7194aa');
        }
        path(points,'#7d9eb8',8);path(points,'#b8dfef',4.5);path(points,'#f5fcff',1.1);
        for(let j=0;j<9;j++){let y=-62+j*15;line(p(cx-y*y/280,y),p(cx-y*y/280+9,y+6),'#94a3b8',1.2)}
      }else{
        // Axially symmetric biconvex lens surface, translucent for seeing the rays.
        ellipsoid(api,p(cx),[13,76,76],'#8fcce9',{alpha:.33,lat:18,lon:28});
        const ring=Array.from({length:50},(_,i)=>p(cx,76*Math.cos(i/49*2*Math.PI),76*Math.sin(i/49*2*Math.PI)));path(ring,'#6098bd90',1.1);
      }
      for(const k0 of mirror?[-2,-1]:[-2,-1,1,2]){const x=cx+k0*f;bead(p(x),C.ink,3);text(Math.abs(k0)===1?'F':mirror?'C':'2F',x,-15,C.ink)}
      const object=p(ox,objH),H=p(cx,objH),axis=p(cx),focal=p(cx+(mirror?-f:f),0);
      const v1=unit(sub(focal,H)),incoming=unit(sub(axis,object)),v2=mirror?p(-incoming[0],incoming[1]):incoming;
      const far=(origin,dir)=>{let limitX=dir[0]<0?-173:173,t=(limitX-origin[0])/(dir[0]||.001);const ty=dir[1]>0?(107-origin[1])/(dir[1]||.001):(-107-origin[1])/(dir[1]||.001);if(ty>0)t=Math.min(t,ty);return add(origin,mul(dir,Math.max(0,t)))};
      if(inf){for(const yy of [-30,0,30]){ray(p(-172,yy),p(cx,yy),C.gold);ray(p(cx,yy),focal,C.gold)}bead(focal,C.purple,4);text('Image at focus',focal[0],-31,C.purple);text('Parallel rays from infinity',-106,61,C.green)}
      else{
        ray(object,H);ray(H,far(H,v1));ray(object,axis,C.orange);ray(axis,far(axis,v2),C.orange);
        arrow(p(ox),object,C.green,3.4);text('Object',ox,objH+17,C.green);
        if(focus){text('Parallel rays',mirror?-105:105,-76,C.purple)}
        else{const img=p(ix,ih);if(virt){dashed([H,img],C.purple);dashed([axis,img],C.purple)}arrow(p(ix),img,C.purple,3.7);text(virt?'Virtual image':'Real image',ix,ih+(ih>=0?14:-13),C.purple)}
      }
    }else if(exp==='eye'){
      anatomicalEye(api,state,variant);
    }else if(exp==='pupil'){
      if(state.inside)anatomicalEye(api,state,'',true);else pupilFront(api,state);
    }else if(exp==='prism'){
      const vertices=[p(-64,-72),p(0,84),p(64,-72)],back=vertices.map(v=>add(v,p(0,0,-27))),front=vertices.map(v=>add(v,p(0,0,27))),faces=[];
      faces.push(face(api,back,'#8ecae650','#629abe80'));faces.push(face(api,front,'#dbeafe38','#629abeaa'));
      for(let i=0;i<3;i++){let j=(i+1)%3;faces.push(face(api,[back[i],back[j],front[j],front[i]],i===1?'#61b2df48':'#b6ddf350','#629abe90'))}
      faces.sort((a,b)=>a.depth-b.depth).forEach((f,i)=>projectedShape(api,f.v,[[0,'#effcff78'],[.48,i%2?'#9dd8f453':'#c1e8fb66'],[1,'#5895c477']],'#77aaceb0'));
      path([front[0],front[1],front[2]],'#c8f3ff',1.4);
      const start=p(-174,-29),d=unit(p(1,[.18,.34,.02][a])),rays=b===0?[0,1,2,3,4,5,6]:b===1?[0]:b===2?[6]:[3],ends=[];
      let first=null;
      for(const i of rays){
        const n=b===3?1.5:1.43+i*.024,tr=root.P4FCBSEConcepts.traceGlass(vertices,start,d,n);if(!tr)continue;first=first||tr;
        const col=b===3?C.gold:rainbow[i];ray(start,tr.entry,C.gold,2.7);ray(tr.entry,tr.exit,col,1.9);
        if(tr.out){const t=Math.min(140,(153-tr.exit[0])/Math.max(.12,tr.out[0]));const end=add(tr.exit,mul(tr.out,t));ray(tr.exit,end,col,2.2);ends.push([i,end,col])}
      }
      if(state.inside&&first){for(const [v,n] of [[first.entry,first.entryNormal],[first.exit,first.exitNormal]])dashed([add(v,mul(n,-32)),add(v,mul(n,32))],C.muted)}
      if(state.trail&&ends.length){const bottom=Math.min(...ends.map(r=>r[1][1]))-13,top=Math.max(...ends.map(r=>r[1][1]))+13;
        polygon([p(154,bottom,-18),p(154,top,-18),p(154,top,18),p(154,bottom,18)],'#dbe5edaa','#a0acb9');
        ends.forEach(([i,end,col])=>{line(p(154,end[1],-12),p(154,end[1],12),col,3.5);if(b===0&&(i===0||i===6))text(i===0?'Red':'Violet',151,end[1]+(i===0?12:-12),col,21)});
      }else ends.forEach(([i,end,col])=>{if(b===0&&(i===0||i===6))text(i===0?'Red':'Violet',end[0],end[1]+(i===0?15:-12),col)});
      text('Triangular glass prism',0,104,C.blue);text('Incident light',-113,33,C.ink);text('Base',0,-93,C.blue);
    }else if(exp==='rainbow'){
      if(k===3){
        g.fillStyle='#e5f3ff';g.fillRect(0,0,w,h);
        for(let i=0;i<7;i++){const r=122-i*5,arc=Array.from({length:71},(_,j)=>{const t=Math.PI*j/70;return p(25+r*Math.cos(t),-65+r*Math.sin(t),0)});path(arc,rainbow[i],4.6)}
        for(let i=0;i<20;i++){const x=-120+(i%7)*43,y=-18+(Math.floor(i/7))*36;bead(p(x,y,-12),'#85c9ef',2.2)}
        bead(p(-155,-53,20),'#fbbf24',12);text('Sun behind observer',-113,-87,C.orange);bead(p(-96,-55,14),'#334155',6);line(p(-96,-62,14),p(-96,-81,14),C.ink,3);text('Observer',-95,-103);
        text('Raindrops opposite the Sun',25,105,C.blue);text('Red outside',126,38,rainbow[0]);text('Violet inside',94,3,rainbow[6]);return;
      }
      sphere(p(13,0),[74,74,74],'#7ac6eb',{alpha:.22,cut:true,lat:20,lon:32});
      const center=p(13,0),r=74,yy=48,entry=add(center,p(-Math.sqrt(r*r-yy*yy),yy)),d=p(1),ids=a===1?[0]:a===2?[6]:[0,1,2,3,4,5,6];
      ray(p(-176,yy),entry,C.gold,3.2);
      for(const i of ids){
        const n=1.325+i*.012,ir=sub(entry,center),inside=root.P4FCBSEConcepts.refract(d,unit(ir),1,n);if(!inside)continue;
        const next=add(entry,mul(inside,-2*dot(ir,inside))),nn=unit(sub(next,center)),ref=sub(inside,mul(nn,2*dot(inside,nn))),outPoint=add(next,mul(ref,-2*dot(sub(next,center),ref))),out=root.P4FCBSEConcepts.refract(ref,mul(unit(sub(outPoint,center)),-1),n,1);
        ray(entry,next,rainbow[i],1.7);
        if(k>=1)ray(next,outPoint,rainbow[i],1.7);
        if(k>=2&&out){const end=add(outPoint,mul(out,118));ray(outPoint,end,rainbow[i],2.1)}
      }
      text('Spherical water droplet',13,98,C.blue);text('Sunlight',-119,72,C.gold);
      text(k===0?'Refraction at entry':k===1?'Internal reflection':'Refraction at exit',k===1?103:-76,k===1?-36:-95,C.purple);
    }else if(exp==='scattering'){
      const bg=g.createLinearGradient(0,0,0,h);bg.addColorStop(0,'#080d18');bg.addColorStop(1,'#152641');g.fillStyle=bg;g.fillRect(0,0,w,h);
      const radii=[2.1,5.5,10],y=6;
      ray(p(-174,y),p(-112,y),'#f8fafc',4.4);text('White light',-132,42,'#f8fafc');
      if(a===3){ray(p(-112,y),p(172,y),'#f8fafc',4.2);text('No scattering',0,-77,'#f8fafc');return}
      const count=b?9:5,dx=225/(count-1),transmitted=a===0&&b?'#f08a64':a===0?'#f9e4b6':'#f1f5f9';
      line(p(-112,y),p(168,y),'#fff3a322',10);ray(p(-112,y),p(168,y),transmitted,3.6);
      for(let i=0;i<count;i++){
        const x=-106+i*dx,center=p(x,y,0),colors=a===0?['#60a5fa','#479cff','#a78bfa','#60a5fa']:a===1?['#60a5fa','#f8fafc','#fbbf24','#b9a4fa']:['#f1f5f9','#f1f5f9','#f1f5f9','#f1f5f9'];
        const at=project(center),glow=Math.max(7,radii[a]*1.9),halo=g.createRadialGradient(at[0],at[1],0,at[0],at[1],glow);halo.addColorStop(0,a===0?'#60a5fa99':'#ffffff77');halo.addColorStop(1,'#00000000');g.fillStyle=halo;g.beginPath();g.arc(at[0],at[1],glow,0,2*Math.PI);g.fill();
        bead(center,'#e9edf8',radii[a]);
        for(let j=0;j<4;j++){const theta=(j/4*Math.PI*2)+i*.66+.53,rr=a===0?39:a===1?41:45,col=colors[j];const end=add(center,p(rr*Math.cos(theta),rr*Math.sin(theta),j%2?12:-8));line(center,end,col+'45',4.5);ray(center,end,col,a===2?2.1:1.7)}
      }
      text(a===0?'Blue dominates':a===1?'Mixed colours':'Nearly white',0,-88,'#f8fafc');
      text(a===0&&b?'Redder direct light':'Transmitted light',128,59,a===0&&b?'#fb923c':'#f8fafc');
    }else if(exp==='sunrise'){
      const sign=a?-1:1,P=(x,y,z=0)=>p(x*sign,y,z),observer=P(126,-23);
      if(!b){
        const sky=g.createLinearGradient(0,0,0,h);sky.addColorStop(0,'#a6c8ed');sky.addColorStop(.56,'#e9eef6');sky.addColorStop(1,'#fadcb9');g.fillStyle=sky;g.fillRect(0,0,w,h);
        for(let i=0;i<5;i++){const y=-5+i*22;polygon([P(-178,y),P(178,y),P(178,y+22),P(-178,y+22)],'rgba(77,153,218,'+(.02+(4-i)*.024)+')')}
      }
      const ground=[P(-177,-124),P(177,-124),P(177,-56),...Array.from({length:81},(_,i)=>{const x=177-i/80*354;return P(x,Math.max(-124,-27-Math.pow(x-126,2)*.0013))})];
      projectedShape(api,ground,[[0,'#829865'],[.4,'#4f805e'],[1,'#183d36']],'#47794f');
      dashed([P(-175,-23),P(175,-23)],'#526278',1.4);text('Geometric horizon',0,-10,C.ink);
      const trueSun=P(-141,-55),slope=-.32,curvature=(-55+23-slope*(-141-126))/((-141-126)**2),apparent=P(-141,-23+slope*(-141-126));
      bead(trueSun,'#f18b4c',15);text('Actual Sun',trueSun[0],-85,C.red);
      if(!b){
        const pts=Array.from({length:61},(_,i)=>{const x=-141+267*i/60,d=x-126;return P(x,-23+slope*d+curvature*d*d)});
        path(pts,'#ffedb0aa',5);path(pts,C.gold,2.4);
        for(const i of [12,30,48])arrow(pts[i],pts[i+3],C.gold,1.9);
        if(state.run)bead(pts[Math.min(60,Math.floor(state.time*.45%1*61))],C.gold,3);
        dashed([observer,apparent],C.purple,1.4);projectedShape(api,circle3(apparent,15),[[0,'#fff5ccbb'],[1,'#ffc84665']],'#d97706');
        text('Apparent Sun',apparent[0],89,C.orange);text('Bending in atmosphere',0,59,C.blue);
      }else{dashed([trueSun,observer],C.muted);text('No refracted ray reaches observer',0,62,C.ink)}
      bead(observer,C.ink,5);line(add(observer,p(0,-5)),add(observer,p(0,-24)),C.ink,3);text('Observer',observer[0],-65,C.ink);
    }else if(exp==='tyndall'){
      g.fillStyle='#0a1020';g.fillRect(0,0,w,h);
      const compare=a===2;
      const items=compare?[[-75,0],[75,1]]:[[0,a]];
      items.forEach(([x,kind])=>{
        const cy=0,rr=compare?43:58;
        tube(api,p(x,cy-57),p(x,cy+66),rr,'#91c5e8',.22,true,24);tube(api,p(x,cy-56),p(x,cy+29),rr-3,'#76b0cb',.26,true,24);
        for(let j=0;j<(kind?18:9);j++){const xx=x+Math.sin(j*2.47)*rr*.65,yy=-45+(j%6)*12,zz=Math.cos(j*2.47)*rr*.5;bead(p(xx,yy,zz),'#aac8e5',kind?2.5:.9)}
        if(!b){const left=p(x-rr-22,0),entry=p(x-rr,0),exit=p(x+rr,0),right=p(x+rr+22,0);ray(left,entry,'#f8fafc',2.8);ray(exit,right,'#f8fafc',2.8);
          if(kind){line(entry,exit,'#93c5fd55',14);line(entry,exit,'#dbeafe',3.5);for(let j=0;j<5;j++){const t=(j+1)/6,c=mix(entry,exit,t);ray(c,add(c,p(8*((j%2)?1:-1),j%2?18:-18,12)),'#93c5fd',1.4)}}
        }
        text(kind?'Colloidal solution':'True solution',x,94,'#f8fafc');text(b?'Light off':kind?'Beam visible':'Beam not visible',x,-88,kind?'#93c5fd':'#f8fafc')
      });
    }else{
      const isMeter=exp==='meters',isShort=exp==='short',heat=exp==='heating',swap=isMeter&&a===1,off=isShort?a===2:!heat&&b===1,shorted=isShort&&a===1;
      let flow=off||swap?0:shorted?3:exp==='resistance'?[1,.5,.25][a]:heat?[1,1.7][b]:1;
      const y=39,bot=-70,x1=-145,x2=145;
      // Conventional current leaves the positive left battery terminal; electrons drift in reverse.
      if(isMeter){
        wire([p(-39,bot),p(-85,bot)],C.cyan,flow,4.3);switchArm(p(-85,bot),p(-116,bot),off);
        wire([p(-116,bot),p(x1,bot),p(x1,y),p(-115,y)],C.cyan,flow,4.3);
      }else wire([p(-39,bot),p(x1,bot),p(x1,y),p(-115,y)],C.cyan,flow,4.3);
      wire([p(48,y),p(x2,y),p(x2,bot),p(37,bot)],C.cyan,flow,4.3);battery(0,bot);
      if(isMeter){
        meter(-94,y,swap?'V':'A',C.green);wire([p(-75,y),p(-44,y)],C.cyan,flow,4.3);
        resistor(p(-44,y),p(44,y),'Load',C.ink,true,-23);wire([p(44,y),p(48,y)],C.cyan,flow,4.3);
        wire([p(-50,y),p(-50,92),p(-20,92)],C.blue,0,3.8);meter(0,92,swap?'A':'V',C.blue);wire([p(20,92),p(48,92),p(48,y)],C.blue,0,3.8);
        // Switch is placed in the main return path as a visible state marker.
        text(off?'Switch open':swap?'Incorrect connection':'Correct connection',0,-15,off||swap?C.red:C.green);
      }else{
        switchArm(p(-115,y),p(-82,y),off);wire([p(-82,y),p(-48,y)],C.cyan,shorted?0:flow,4.3);
        if(heat){const level=Math.min(4,Math.round(Math.log2([1,2,4][a]*[1,4][b]))),glow=['#ffcf83','#fb923c','#f97316','#ef4444','#dc2626'][level];const pts=Array.from({length:80},(_,i)=>{const t=i/79;return p(-44+88*t,y+10*Math.cos(t*14*Math.PI),10*Math.sin(t*14*Math.PI))});path(pts,glow+'45',12);path(pts,glow,4.5);text('Heating coil',0,72,C.red)}
        else resistor(p(-48,y),p(48,y),exp==='resistance'?[2,4,8][a]:'Load',shorted?C.muted:C.ink,true,-22);
        if(isShort){wire([p(-50,y),p(-50,92),p(-18,92)],shorted?C.red:C.muted,shorted?3:0,3.8);wire([p(18,92),p(50,92),p(50,y)],shorted?C.red:C.muted,shorted?3:0,3.8);switchArm(p(-18,92),p(18,92),!shorted);text('Low-resistance bypass',0,114,shorted?C.red:C.muted)}
        text(off?'Open circuit':shorted?'Large current':'Electron drift',0,-13,off?C.muted:shorted?C.red:C.cyan);
      }
      junction(p(-50,y));junction(p(48,y));
    }
  }
  return {update,draw,dark:exp==='scattering'||exp==='tyndall'};
}
root.P4FCBSEAdvanced={create,tube,ellipsoid,equivalent,wireRatio,cutResistance,geometryCases,networkSets,bandColors};
})(window);
