((g)=>{'use strict';
// Gaussian (paraxial) optics: positive u is distance from object to element;
// positive v lies in the outgoing direction, negative v is virtual.
const ids=['lens','concave-lens','concave-mirror','convex-mirror'];
const isOptic=id=>ids.includes(id);
const mirror=id=>id.endsWith('mirror');
const converges=id=>id==='lens'||id==='concave-mirror';
function solve(id,p){
 const u=p.distance,f=(converges(id)?1:-1)*p.focus,h=p.height,dir=mirror(id)?-1:1;
 const v=u===f?Infinity:f*u/(u-f),m=-v/u;
 return {u,f,h,dir,v,m,imageX:dir*v,imageY:m*h,atInfinity:!Number.isFinite(v),real:v>0};
}
const n=x=>Number.isFinite(x)?Number(x.toFixed(2)).toString():'∞';
const params=()=>[{key:'focus',label:'Focal length',min:5,max:20,step:1,value:10,unit:'cm'},{key:'distance',label:'Object distance',min:3,max:35,step:1,value:25,unit:'cm'},{key:'height',label:'Object height',min:1,max:5,step:.5,value:3,unit:'cm'}];
const models=ids.map((id,i)=>({id,grade:12,school:true,chapter:'Ray Optics',name:['Convex lens','Concave lens','Concave mirror','Convex mirror'][i],desc:converges(id)?'Converging rays and image formation':'Diverging rays and virtual images',params:params(),static:true,three:true,optics:true,
 read:p=>{const s=solve(id,p);return [['Image distance',s.atInfinity?'∞':n(Math.abs(s.v))+' cm'],['Magnification',n(s.m)+'×'],['Image',s.atInfinity?'At infinity':(s.real?'Real, inverted':'Virtual, upright')]]},
 formula:'1/f = 1/u + 1/v; m = −v/u (positive u; signed f and v)',
 explain:'Ideal paraxial '+(mirror(id)?'spherical mirror':'thin lens')+'. '+(converges(id)?'Converges parallel rays at the principal focus.':'Diverges parallel rays as if they originated at a virtual focus.')+' Solid rays are physical paths; dashed extensions locate virtual images. Distances are measured from the optical centre or pole.',
 challenge:converges(id)?'Move the object inside and outside the focal length. What changes?':'Move the object nearer. How does the virtual image change?',answer:converges(id)?'Outside focus the image is real and inverted; inside it is virtual and upright. At focus the outgoing rays are parallel.':'The image remains virtual, upright and diminished.',hint:''}));
const S=12,X=500,Y=300,screen=(x,y)=>[X+x*S,Y-y*S];
function rays(id,p){
 const s=solve(id,p), extent=40;
 // Parameter t is distance along outgoing direction. Both rays extend to the viewport edge.
 return [{from:[-s.u,s.h],hit:[0,s.h],end:[s.dir*extent,s.h-s.h*extent/s.f],color:'#ffc85a'},
 {from:[-s.u,s.h],hit:[0,0],end:[s.dir*extent,-s.h*extent/s.u],color:'#66e5ff'}];
}
function draw(c,id,p,labels=true,realistic=true){
 const g=c.getContext('2d');if(!g)return;const s=solve(id,p),isMirror=mirror(id),conv=converges(id);
 g.save();g.setTransform(c.width/1000,0,0,c.height/600,0,0);g.clearRect(0,0,1000,600);
 const bg=g.createLinearGradient(0,0,0,600);bg.addColorStop(0,realistic?'#15283b':'#f6faff');bg.addColorStop(1,realistic?'#07121f':'#e9f1fa');g.fillStyle=bg;g.fillRect(0,0,1000,600);
 const ink=realistic?'#e6f1fc':'#233d56',axis=realistic?'#a7bbce':'#647b92',colors=realistic?['#ffc85a','#66e5ff']:['#be7100','#007caa'];
 function line(a,b,col,width=2,dash=[]){g.beginPath();g.setLineDash(dash);g.moveTo(...a);g.lineTo(...b);g.strokeStyle=col;g.lineWidth=width;g.stroke();g.setLineDash([])}
 function text(v,x,y,col=ink,size=17){g.font='600 '+size+'px system-ui';g.fillStyle=col;g.textAlign='center';g.fillText(v,x,y)}
 function arrow(x,y,col,virtual=false){const [a,b]=screen(x,y),base=screen(x,0);line(base,[a,b],col,4,virtual?[7,5]:[]);g.beginPath();g.moveTo(a,b);g.lineTo(a-7,b+Math.sign(y)*13);g.lineTo(a+7,b+Math.sign(y)*13);g.closePath();g.fillStyle=col;g.fill()}
 if(realistic){const bench=g.createLinearGradient(0,440,0,510);bench.addColorStop(0,'#657a8a');bench.addColorStop(.3,'#223a4a');bench.addColorStop(1,'#0a1824');g.fillStyle=bench;g.fillRect(35,454,930,55);for(let x=50;x<960;x+=24)line([x,455],[x,470], '#a2b7c577',1);line([35,454],[965,454],'#9cb1be',2);line([X,446],[X,491],'#6f8191',12)}
 line([25,Y],[975,Y],axis,1.5,[8,6]);
 const glass=g.createLinearGradient(475,0,525,0);glass.addColorStop(0,isMirror?'#879aa9':'#76cfe8a0');glass.addColorStop(.45,isMirror?'#f4fbff':'#d5f9ff55');glass.addColorStop(1,isMirror?'#75889a':'#4ca8d7af');
 g.beginPath();if(isMirror){let bow=conv?34:-34;g.moveTo(X-bow,Y-130);g.quadraticCurveTo(X+bow,Y,X-bow,Y+130);g.lineTo(X-bow+8,Y+130);g.quadraticCurveTo(X+bow+8,Y,X-bow+8,Y-130);g.closePath()}else if(conv){g.moveTo(X,Y-130);g.bezierCurveTo(X-46,Y-77,X-46,Y+77,X,Y+130);g.bezierCurveTo(X+46,Y+77,X+46,Y-77,X,Y-130)}else{g.moveTo(X-27,Y-130);g.quadraticCurveTo(X+15,Y,X-27,Y+130);g.lineTo(X+27,Y+130);g.quadraticCurveTo(X-15,Y,X+27,Y-130);g.closePath()}
 g.fillStyle=realistic?glass:(isMirror?'#aabccf':'#b5e5fa');g.fill();g.strokeStyle=isMirror?'#d9e6f1':'#63b3da';g.lineWidth=2;g.stroke();
 const points=isMirror?[[-s.f,'F'],[-2*s.f,'C']]:[[-p.focus,'F₁'],[p.focus,'F₂'],[-2*p.focus,'2F₁'],[2*p.focus,'2F₂']];
 for(const [x,label] of points){const [a,b]=screen(x,0);if(a<25||a>975)continue;g.beginPath();g.arc(a,b,4,0,Math.PI*2);g.fillStyle=realistic?'#f6d998':'#755119';g.fill();if(labels)text(label,a,b+24)}
 if(labels)text(isMirror?'P':'O',X,Y+24);
 rays(id,p).forEach((r,i)=>{const color=colors[i];if(realistic){g.shadowColor=color;g.shadowBlur=9}line(screen(...r.from),screen(...r.hit),color,3);line(screen(...r.hit),screen(...r.end),color,3);g.shadowBlur=0;if(!s.real&&!s.atInfinity)line(screen(...r.hit),screen(s.imageX,s.imageY),color,2,[7,6]);});
 const objColor=realistic?'#ffc15e':'#975900',imgColor=realistic?'#7ff4b6':'#087947';
 arrow(-s.u,s.h,objColor);const [ox,oy]=screen(-s.u,s.h);g.beginPath();g.arc(ox,oy,7,0,Math.PI*2);g.strokeStyle=objColor;g.stroke();if(labels)text('Object',ox,oy-17,objColor);
 if(!s.atInfinity&&Math.abs(s.imageX)<39&&Math.abs(s.imageY)<22){arrow(s.imageX,s.imageY,imgColor,!s.real);const [ix,iy]=screen(s.imageX,s.imageY);if(labels)text(s.real?'Real image':'Virtual image',ix,iy+(s.imageY>0?-17:24),imgColor)}
 else if(labels)text(s.atInfinity?'Parallel rays · image at infinity':'Image outside the viewing area',500,55,ink,20);
 if(labels){text('Principal axis',875,Y-12,axis,14);text('Drag object',ox,realistic?435:395,objColor,14)}
 g.restore();
}
function scene3D(id,p){
 const s=solve(id,p),items=[],line=(a,b,color)=>items.push({kind:'line',a,b,color}),map=([x,y])=>[x*.1,y*.1,0],arrow=(a,b,color)=>items.push({kind:'arrow',a:map(a),b:map(b),color});
 line([-4,0,0],[4,0,0],'#8c9bad');for(const x of mirror(id)?[-s.f,-2*s.f]:[-p.focus,p.focus])items.push({kind:'sphere',at:[x*.1,0,0],r:.035,color:'#f6d998'});arrow([-s.u,0],[-s.u,s.h],'#ffc15e');
 // Rotatable wireframe of the actual optical surface, plus the meridional ray plane.
 const lens=!mirror(id),sign=converges(id)?1:-1;
 for(let side of lens?[-1,1]:[1])for(let j=1;j<=6;j++){const r=j*.18,x=lens?side*(.12+sign*.22*(1-r*r)): -sign*.30*r*r;for(let i=0;i<48;i++){const pt=k=>[x,r*Math.cos(k*Math.PI/24),r*Math.sin(k*Math.PI/24)];line(pt(i),pt(i+1),lens?'#72cde9':'#aebfce')}}
 for(const r of rays(id,p)){line(map(r.from),map(r.hit),r.color);const t= Math.min(40, 2.5/(Math.abs(r.end[1]-r.hit[1])*.1||.01)*40),end=[s.dir*t,r.hit[1]+(r.end[1]-r.hit[1])*t/40];line(map(r.hit),map(end),r.color);if(!s.real&&!s.atInfinity)for(let k=0;k<10;k+=2){const at=a=>map([s.imageX*a/10,r.hit[1]+(s.imageY-r.hit[1])*a/10]);line(at(k),at(k+1),r.color)}}
 if(!s.atInfinity&&Math.abs(s.imageX)<39&&Math.abs(s.imageY)<22)arrow([s.imageX,0],[s.imageX,s.imageY],'#7ff4b6');
 return items;
}
const api={ids,isOptic,solve,models,rays,draw,scene3D,screen};if(typeof module!=='undefined')module.exports=api;else g.P4FOptics=api;
})(typeof window!=='undefined'?window:globalThis);
