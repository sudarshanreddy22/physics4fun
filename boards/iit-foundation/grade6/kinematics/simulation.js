window.simulationData = (function(){
const configs=[
['Straight-line motion','line',[['Initial position',-10,10,1,1],['Final position',-10,10,4,1]]],
['Forward and return journey','return',[['Forward distance',1,20,6,1],['Backward distance',0,20,6,1]]],
['Perpendicular paths','right',[['East distance',1,15,4,1],['North distance',1,15,3,1]]],
['Square and rectangular paths','rect',[['Length',1,15,5,1],['Width',1,15,5,1],['Sides travelled',1,4,3,1]]],
['Circular motion','circle',[['Radius',1,15,7,1],['Revolutions',0,2,0.5,0.25]]],
['Equilateral triangular path','triangle',[['Side length',1,15,2,1],['Sides travelled',1,3,2,1]]],
['Vertically thrown object','vertical',[['Maximum height',1,50,40,1],['Journey completed (%)',0,100,100,1]]]
];
function lab(mode, controls){
const root=document.getElementById('controls'), svg=document.getElementById('diagram'), ns='http://www.w3.org/2000/svg';
let sliders=[], progress=1, raf=0;
controls.forEach(c=>{let l=document.createElement('label');l.textContent=c[0]+' ';let o=document.createElement('output');l.append(o);let s=document.createElement('input');s.type='range';s.min=c[1];s.max=c[2];s.value=c[3];s.step=c[4];l.append(s);root.append(l);sliders.push(s);s.oninput=()=>{cancelAnimationFrame(raf);progress=1;draw()};});
function el(tag,attrs,txt){let n=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v));if(txt)n.textContent=txt;svg.append(n);return n}
function draw(){
let v=sliders.map(s=>+s.value);sliders.forEach((s,i)=>s.parentNode.querySelector('output').textContent=v[i]+(controls[i][0].includes('%')?'%':controls[i][0].includes('Sides')||controls[i][0].includes('Revolutions')?'':' m'));
let [a,b,c]=v, pts=[], guide=[];
if(mode==='line'){pts=[[a,0],[b,0]];guide=[[-10,0],[10,0]]}
if(mode==='return'){pts=[[0,0],[a,0],[a-b,0]]}
if(mode==='right'){pts=[[0,0],[a,0],[a,b]]}
if(mode==='rect'){guide=[[0,0],[a,0],[a,b],[0,b],[0,0]];pts=guide.slice(0,c+1)}
if(mode==='triangle'){guide=[[0,0],[a/2,a*Math.sqrt(3)/2],[a,0],[0,0]];pts=guide.slice(0,b+1)}
if(mode==='circle'){guide=Array.from({length:129},(_,i)=>[a*Math.cos(i*Math.PI/64),a*Math.sin(i*Math.PI/64)]);pts=Array.from({length:257},(_,i)=>[a*Math.cos(i/256*b*2*Math.PI),a*Math.sin(i/256*b*2*Math.PI)])}
if(mode==='vertical'){let f=b/100;pts=f<=.5?[[0,0],[0,2*a*f]]:[[0,0],[0,a],[0,2*a*(1-f)]];guide=[[0,0],[0,a]]}
let lens=pts.slice(1).map((p,i)=>Math.hypot(p[0]-pts[i][0],p[1]-pts[i][1])), total=lens.reduce((x,y)=>x+y,0), target=total*progress, walked=[pts[0]], left=target;
for(let i=0;i<lens.length;i++){if(left>=lens[i]){walked.push(pts[i+1]);left-=lens[i]}else{let t=left/lens[i];walked.push(pts[i].map((x,j)=>x+(pts[i+1][j]-x)*t));break}}
let start=pts[0], end=walked[walked.length-1], all=pts.concat(guide), xs=all.map(p=>p[0]),ys=all.map(p=>p[1]), xmin=Math.min(...xs),xmax=Math.max(...xs),ymin=Math.min(...ys),ymax=Math.max(...ys),scale=Math.min(420/Math.max(1,xmax-xmin),190/Math.max(1,ymax-ymin)), map=p=>[250+(p[0]-(xmin+xmax)/2)*scale,130-(p[1]-(ymin+ymax)/2)*scale], poly=p=>p.map(q=>map(q).join(',')).join(' ');
svg.innerHTML='<defs><marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="#228b22"/></marker></defs>';
if(guide.length)el('polyline',{points:poly(guide),fill:'none',stroke:'#cbd5e1','stroke-width':3,'stroke-dasharray':'5 5'});
el('polyline',{points:poly(pts),fill:'none',stroke:'#ddd6fe','stroke-width':7,'stroke-linejoin':'round'});
el('polyline',{points:poly(walked),fill:'none',stroke:'#6941c6','stroke-width':5,'stroke-linejoin':'round'});
let [x,y]=map(start),[u,w]=map(end), disp=Math.hypot(end[0]-start[0],end[1]-start[1]);
if(disp>1e-7)el('line',{x1:x,y1:y,x2:u,y2:w,stroke:'#228b22','stroke-width':3,'stroke-dasharray':'7 4','marker-end':'url(#arrow)'});
el('circle',{cx:x,cy:y,r:7,fill:'#6941c6'});el('circle',{cx:u,cy:w,r:6,fill:'#228b22',stroke:'white','stroke-width':2});el('text',{x:x-10,y:y-13,fill:'#334155','font-size':13},disp<1e-7?'Start = End':'Start');if(disp>1e-7)el('text',{x:u+8,y:w+18,fill:'#334155','font-size':13},'End');
let distance=mode==='circle'?2*Math.PI*a*b*progress:target;
document.getElementById('distance').textContent=distance.toFixed(2)+' m';document.getElementById('displacement').textContent=disp.toFixed(2)+' m';document.getElementById('detail').textContent=mode==='line'||mode==='return'||mode==='vertical'?'Signed displacement: '+(mode==='vertical'?end[1]-start[1]:end[0]-start[0]).toFixed(2)+' m': 'Displacement magnitude never exceeds distance.';
}
document.getElementById('play').onclick=()=>{cancelAnimationFrame(raf);let t=performance.now();function tick(now){progress=Math.min(1,(now-t)/3500);draw();if(progress<1)raf=requestAnimationFrame(tick)}raf=requestAnimationFrame(tick)};
document.getElementById('reset').onclick=()=>{cancelAnimationFrame(raf);sliders.forEach((s,i)=>s.value=controls[i][3]);progress=1;draw()};draw();
}
return configs.map(([title,mode,controls])=>({title,icon:'🏃',description:'Explore distance and displacement',html:'<!doctype html><html><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box}body{font:16px system-ui;margin:0;padding:16px;color:#243047;background:white}#controls{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px}label{font-size:14px;font-weight:600}output{color:#6941c6}input{display:block;width:100%;accent-color:#6941c6}svg{width:100%;max-height:300px;background:#f8fafc;border-radius:12px;margin:10px 0}.stats{display:flex;gap:12px}.stats div{flex:1;padding:10px;border:1px solid #ddd;border-radius:10px}strong{display:block;font-size:22px}button{background:#6941c6;color:white;border:0;border-radius:8px;padding:10px 18px;margin:8px 6px 0 0}#reset{background:#475569}p{font-size:13px}</style><div id="controls"></div><svg id="diagram" viewBox="0 0 500 260" role="img" aria-label="Motion path and displacement"></svg><div class="stats"><div style="color:#6941c6">Distance<strong id="distance"></strong></div><div style="color:#228b22">Displacement magnitude<strong id="displacement"></strong></div></div><button id="play">▶ Play motion</button><button id="reset">Reset</button><p>Violet: actual path • Green dashed arrow: displacement</p><p id="detail"></p><script>('+lab.toString()+')('+JSON.stringify(mode)+','+JSON.stringify(controls)+');<\/script></html>'}));
})();