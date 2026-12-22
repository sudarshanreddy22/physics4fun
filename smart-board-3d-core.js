/* Original lightweight 3D teaching models; SVG projection, no WebGL or external service. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.P4FBoard3D=api})(typeof window!=='undefined'?window:globalThis,function(){
'use strict';
const rad=a=>a*Math.PI/180,wrap=a=>((Number(a)||0)%360+540)%360-180,clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),scale=(a,s)=>a.map(v=>v*s),dot=(a,b)=>a.reduce((v,x,i)=>v+x*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>scale(a,1/(Math.hypot(...a)||1)),mean=a=>scale(a.reduce(add,[0,0,0]),1/a.length);
const color=(value,fallback='#805acb')=>/^#[0-9a-f]{6}$/i.test(value||'')?value:fallback;
function rot(v,o){let [x,y,z]=v,a=rad(o.yaw),b=rad(o.pitch),c=rad(o.roll);[x,z]=[x*Math.cos(a)+z*Math.sin(a),-x*Math.sin(a)+z*Math.cos(a)];[y,z]=[y*Math.cos(b)-z*Math.sin(b),y*Math.sin(b)+z*Math.cos(b)];return [x*Math.cos(c)-y*Math.sin(c),x*Math.sin(c)+y*Math.cos(c),z]}
function face(v,center,material,edge=true){let n=unit(cross(sub(v[1],v[0]),sub(v[2],v[0])));if(dot(n,sub(mean(v),center))<0)n=scale(n,-1);return {v,n,material,edge}}
function solid(v,fs,material,center=[0,0,0]){return fs.map(f=>face(f.map(i=>v[i]),center,material))}
function cuboid(x,y,z,center=[0,0,0],material){const v=[[-x,-y,-z],[x,-y,-z],[x,y,-z],[-x,y,-z],[-x,-y,z],[x,-y,z],[x,y,z],[-x,y,z]].map(p=>add(p,center));return solid(v,[[0,1,2,3],[4,7,6,5],[0,4,5,1],[3,2,6,7],[0,3,7,4],[1,5,6,2]],material,center)}
function cylinderBetween(a,b,r1,r2=r1,material,N=24){const axis=unit(sub(b,a)),basis=unit(cross(axis,Math.abs(axis[1])<.9?[0,1,0]:[1,0,0])),other=unit(cross(axis,basis)),mid=mean([a,b]);const ring=(center,r)=>Array.from({length:N},(_,i)=>add(center,add(scale(basis,r*Math.cos(2*Math.PI*i/N)),scale(other,r*Math.sin(2*Math.PI*i/N)))));const A=ring(a,r1),B=ring(b,r2),f=[];for(let i=0;i<N;i++){const j=(i+1)%N,v=[A[i],A[j],B[j],B[i]];if(r2===0)v.pop();if(r1===0)v.shift();f.push(face(v,mid,material,false))}if(r1>0)f.push(face(A,mid,material));if(r2>0)f.push(face(B,mid,material));return f}
function sphere(radius,center=[0,0,0],material,N=20,S=12){const rings=Array.from({length:S+1},(_,j)=>Array.from({length:N},(_,k)=>{let t=j*Math.PI/S,a=k*Math.PI*2/N;return add(center,[radius*Math.sin(t)*Math.cos(a),radius*Math.cos(t),radius*Math.sin(t)*Math.sin(a)])}));let f=[];for(let j=0;j<S;j++)for(let i=0;i<N;i++){const k=(i+1)%N,v=[rings[j][i],rings[j][k],rings[j+1][k],rings[j+1][i]];if(j===0)v.shift();if(j===S-1)v.pop();f.push(face(v,center,material,false))}return f}
function torus(R,r,center=[0,0,0],material){const N=28,S=12,at=(i,j)=>{const a=2*Math.PI*i/N,b=2*Math.PI*j/S;return add(center,[(R+r*Math.cos(b))*Math.cos(a),r*Math.sin(b),(R+r*Math.cos(b))*Math.sin(a)])};let f=[];for(let i=0;i<N;i++)for(let j=0;j<S;j++){const a=2*Math.PI*(i+.5)/N,c=add(center,[R*Math.cos(a),0,R*Math.sin(a)]);f.push(face([at(i,j),at(i+1,j),at(i+1,j+1),at(i,j+1)],c,material,false))}return f}
function prism(tri,depth,material){const v=[...tri.map(p=>[...p,-depth]),...tri.map(p=>[...p,depth])];return solid(v,[[0,1,2],[3,5,4],[0,3,4,1],[1,4,5,2],[2,5,3,0]],material,mean(v))}
const mat={red:'#e36373',white:'#dae4f4',carbon:'#687894',blue:'#447fc6',gold:'#d8a43c',dark:'#4b5575'};
const models={
 cube:{name:'Cube',subject:'Mathematics',make:()=>cuboid(1,1,1)},cuboid:{name:'Cuboid',subject:'Mathematics',make:()=>cuboid(1.3,.72,.88)},sphere:{name:'Sphere',subject:'Mathematics',make:()=>sphere(1.15)},cylinder:{name:'Cylinder',subject:'Mathematics',make:()=>cylinderBetween([0,-1,0],[0,1,0],.9)},cone:{name:'Cone',subject:'Mathematics',make:()=>cylinderBetween([0,-1,0],[0,1.2,0],1,0)},
 pyramid:{name:'Square pyramid',subject:'Mathematics',make:()=>solid([[-1,-.8,-1],[1,-.8,-1],[1,-.8,1],[-1,-.8,1],[0,1.3,0]],[[0,1,2,3],[0,4,1],[1,4,2],[2,4,3],[3,4,0]],undefined,[0,-.3,0])},
 prism:{name:'Triangular prism',subject:'Mathematics',make:()=>prism([[-1,-.8],[1,-.8],[0,1]],1.15)},
 torus:{name:'Torus',subject:'Mathematics',make:()=>torus(.82,.34)},mass:{name:'Mass block',subject:'Physics',make:()=>cuboid(1.1,.85,.85)},
 incline:{name:'Inclined plane with block',subject:'Physics',make:()=>[...prism([[-1.55,-.75],[1.55,-.75],[1.55,.72]],.73,'#a8a0da'),...cuboid(.34,.3,.34,[.55,.73,0])]},
 pulley:{name:'Pulley',subject:'Physics',make:()=>[...cylinderBetween([0,0,-.24],[0,0,.24],1,1,'#a1b2cc'),...cylinderBetween([0,0,-.4],[0,0,.4],.2,.2,mat.gold),...cylinderBetween([-1,-.1,0],[-1,-1.35,0],.035,.035,mat.dark),...cylinderBetween([1,-.1,0],[1,-.95,0],.035,.035,mat.dark),...cuboid(.28,.25,.27,[-1,-1.4,0]),...cuboid(.27,.25,.27,[1,-1,0])]},
 lever:{name:'Lever',subject:'Physics',make:()=>[...prism([[-.55,-.85],[.55,-.85],[0,0]],.45,'#a7b5e2'),...cuboid(1.6,.12,.35,[0,.12,0]),...cuboid(.32,.32,.3,[-1,.56,0],mat.gold)]},
 water:{name:'Water molecule',subject:'Chemistry',make:()=>{const a=[-.86,-.45,0],b=[.86,-.45,0],o=[0,.35,0];return [...cylinderBetween(o,a,.12,.12,mat.dark),...cylinderBetween(o,b,.12,.12,mat.dark),...sphere(.55,o,mat.red),...sphere(.35,a,mat.white),...sphere(.35,b,mat.white)]}},
 co2:{name:'Carbon dioxide',subject:'Chemistry',make:()=>[...cylinderBetween([-1.2,0,0],[1.2,0,0],.14,.14,mat.dark),...sphere(.44,[0,0,0],mat.carbon),...sphere(.52,[-1.15,0,0],mat.red),...sphere(.52,[1.15,0,0],mat.red)]},
 methane:{name:'Methane molecule',subject:'Chemistry',make:()=>{const ps=[[1,1,1],[-1,-1,1],[-1,1,-1],[1,-1,-1]].map(p=>scale(p,.68));return [...sphere(.5,[0,0,0],mat.carbon),...ps.flatMap(p=>[...cylinderBetween([0,0,0],p,.11,.11,mat.dark),...sphere(.32,p,mat.white)])]}},
 car:{name:'Car',subject:'Physics',make:()=>[...cuboid(1.5,.32,.76,[0,-.22,0]),...cuboid(.77,.3,.66,[-.12,.4,0],'#93b8e9'),...[-1.03,1.03].flatMap(x=>[-.82,.82].flatMap(z=>cylinderBetween([x,-.52,z-.16],[x,-.52,z+.16],.38,.38,mat.dark,18)))]}
};
const cache=new Map();
function options(value={}){return {yaw:wrap(value.yaw??32),pitch:wrap(value.pitch??-22),roll:wrap(value.roll??0),zoom:clamp(Number(value.zoom)||1,.5,1.65),color:color(value.color)}}
function shade(hex,n){hex=color(hex);const light=clamp(.54+.46*dot(n,unit([-.45,.65,1])),.28,1);return '#'+[1,3,5].map(k=>Math.round(clamp(parseInt(hex.slice(k,k+2),16)*light+24,0,255)).toString(16).padStart(2,'0')).join('')}
function render(id,value={}){if(!Object.hasOwn(models,id))throw Error('Unknown 3D model');const o=options(value);if(!cache.has(id))cache.set(id,models[id].make());const mesh=cache.get(id);
 const max=Math.max(1,...mesh.flatMap(f=>f.v.map(v=>Math.hypot(...v)))),s=101*o.zoom/max;
 let faces=mesh.map(f=>{const n=rot(f.n,o),v=f.v.map(p=>rot(p,o));return {n,v,z:mean(v)[2],material:f.material,edge:f.edge}}).filter(f=>f.n[2]>-.005).sort((a,b)=>a.z-b.z);
 const body=faces.map(f=>{const fill=shade(f.material||o.color,f.n),pts=f.v.map(([x,y])=>(180+x*s).toFixed(2)+','+(140-y*s).toFixed(2)).join(' ');return '<polygon points="'+pts+'" fill="'+fill+'" stroke="'+(f.edge?'#514366':fill)+'" stroke-width="'+(f.edge?'0.9':'0.8')+'" stroke-linejoin="round"/>'}).join('');
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 280">'+body+'</svg>'
}
return {models,render,options,wrap,rot};
});
