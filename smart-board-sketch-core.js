/* Original, offline multi-stroke sketch matching for Physics4Fun. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.P4FSketchCore=api})(typeof window!=='undefined'?window:globalThis,function(){
  'use strict';
  const l=(...a)=>a, polygon=(...a)=>[...a,a[0]], box=(x,y,w,h)=>polygon([x,y],[x+w,y],[x+w,y+h],[x,y+h]);
  const oval=(x,y,rx,ry=rx)=>Array.from({length:33},(_,i)=>[x+rx*Math.cos(i*Math.PI/16),y+ry*Math.sin(i*Math.PI/16)]);
  const poly=(n,r=45)=>polygon(...Array.from({length:n},(_,i)=>[50+r*Math.cos(-Math.PI/2+2*Math.PI*i/n),50+r*Math.sin(-Math.PI/2+2*Math.PI*i/n)]));
  const star=polygon(...Array.from({length:10},(_,i)=>[50+(i%2?19:47)*Math.cos(-Math.PI/2+i*Math.PI/5),50+(i%2?19:47)*Math.sin(-Math.PI/2+i*Math.PI/5)]));
  const wave=Array.from({length:45},(_,i)=>[i*100/44,50-23*Math.sin(i*4*Math.PI/44)]);
  const T=[];const add=(name,subject,strokes,extra={})=>T.push({name,subject,strokes,...extra});
  const geometry=(name,strokes,body,ratio=1)=>add(name,'Mathematics',strokes,{body,ratio});
  const outline=(body)=>'<g fill="none" stroke="#6541b3" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">'+body+'</g>';
  const shapePath=(a)=>'<path d="M'+a.map(p=>p.join(' ')).join('L')+'"/>';
  geometry('Circle',[oval(50,50,43)],outline('<circle cx="50" cy="50" r="43"/>'));
  geometry('Ellipse',[oval(50,50,45,25)],outline('<ellipse cx="50" cy="50" rx="45" ry="25"/>'));
  geometry('Square',[box(7,7,86,86)],outline('<rect x="7" y="7" width="86" height="86" rx="1"/>'));
  geometry('Rectangle',[box(5,24,90,52)],outline('<rect x="5" y="24" width="90" height="52" rx="1"/>'));
  geometry('Triangle',[poly(3)],outline(shapePath(poly(3))));
  geometry('Right triangle',[polygon([8,8],[8,92],[92,92])],outline('<path d="M8 8V92H92Z"/>'));
  geometry('Diamond',[poly(4)],outline(shapePath(poly(4))));
  geometry('Pentagon',[poly(5)],outline(shapePath(poly(5))));
  geometry('Hexagon',[poly(6)],outline(shapePath(poly(6))));
  geometry('Star',[star],outline(shapePath(star)));
  for(const [name,points] of [['Line',[[7,50],[93,50]]],['Line',[[50,7],[50,93]]],['Line',[[7,93],[93,7]]],['Line',[[7,7],[93,93]]]])geometry(name,[points],outline(shapePath(points)));
  for(const [a,b,h1,h2] of [[[8,50],[92,50],[72,35],[72,65]],[[50,92],[50,8],[35,28],[65,28]],[[8,90],[90,8],[65,13],[85,35]],[[8,8],[90,90],[65,85],[85,65]]])geometry('Arrow / vector',[[a,b],[h1,b,h2]],outline(shapePath([a,b])+shapePath([h1,b,h2])));
  geometry('Coordinate axes',[[[10,10],[10,90],[92,90]],[[2,24],[10,10],[18,24]],[[78,82],[92,90],[78,98]]],outline('<path d="M10 10V90H92M2 24 10 10 18 24M78 82 92 90 78 98"/>'));
  const physics=(name,strokes)=>add(name,'Physics',strokes);
  physics('Car',[polygon([6,62],[6,42],[22,42],[38,18],[66,18],[80,42],[95,42],[95,62]),oval(23,66,11),oval(77,66,11)]);
  physics('Car',[box(5,33,90,35),oval(25,72,10),oval(75,72,10)]);
  physics('Pulley',[oval(50,25,20),l([30,25],[30,74]),l([70,25],[70,58]),box(18,74,24,19),box(58,58,24,19)]);
  physics('Fixed pulley',[oval(50,22,17),l([33,22],[33,85]),l([67,22],[67,62]),box(24,74,18,20)]);
  physics('Inclined plane',[polygon([5,90],[95,90],[95,25]),polygon([47,50],[64,37],[75,50],[58,63])]);
  physics('Inclined plane',[polygon([5,90],[95,90],[95,25]),box(50,39,22,20)]);
  physics('Lever',[l([5,60],[95,35]),polygon([40,88],[53,47],[66,88]),box(12,35,19,20)]);
  physics('Lever',[l([3,45],[97,45]),polygon([35,85],[50,45],[65,85])]);
  physics('Spring',[l([2,50],[12,50],[21,25],[29,75],[37,25],[45,75],[53,25],[61,75],[69,25],[77,75],[86,50],[98,50])]);
  physics('Wave',[wave]);
  physics('Pendulum',[l([18,10],[82,10]),l([50,10],[67,74]),oval(67,83,10)]);
  physics('Pendulum',[l([50,5],[50,76]),oval(50,85,10)]);
  physics('Battery',[l([5,50],[40,50]),l([40,17],[40,83]),l([60,30],[60,70]),l([60,50],[95,50])]);
  physics('Capacitor',[l([5,50],[42,50]),l([42,23],[42,77]),l([58,23],[58,77]),l([58,50],[95,50])]);
  physics('Series resistors',[l([2,70],[2,20],[98,20],[98,70],[2,70]),box(20,10,25,20),box(58,10,25,20)]);
  physics('Light bulb circuit',[box(12,20,76,70),oval(50,20,12),l([45,15],[55,25]),l([45,25],[55,15]),l([40,80],[40,100]),l([57,85],[57,95])]);
  physics('Open switch',[l([5,65],[35,65],[65,28]),l([67,65],[95,65]),oval(35,65,3),oval(67,65,3)]);
  physics('Magnetic field of bar magnet',[box(22,38,56,24),l([50,38],[50,62]),oval(50,50,46,42),oval(50,50,37,32)]);
  physics('Lens',[Array.from({length:25},(_,i)=>[50+20*Math.sin(i*Math.PI/24),3+94*i/24]),Array.from({length:25},(_,i)=>[50-20*Math.sin(i*Math.PI/24),3+94*i/24]),l([3,50],[97,50])]);
  physics('Projectile path',[Array.from({length:25},(_,i)=>[5+90*i/24,85-65*4*(i/24)*(1-i/24)]),l([5,85],[95,85])]);
  physics('Thermometer',[l([45,72],[45,8],[55,8],[55,72]),oval(50,82,14)]);
  physics('Spring balance',[box(35,10,30,65),oval(50,6,5),l([50,75],[50,86],[60,93],[63,86])]);
  const chem=(name,strokes)=>add(name,'Chemistry',strokes);
  chem('Conical flask',[polygon([40,6],[60,6],[60,38],[86,91],[14,91],[40,38]),l([27,68],[73,68])]);
  chem('Conical flask',[polygon([40,6],[60,6],[60,38],[86,91],[14,91],[40,38])]);
  chem('Graduated cylinder',[l([33,8],[33,90],[67,90],[67,8]),oval(50,8,17,4),l([26,95],[74,95]),...Array.from({length:4},(_,i)=>l([33,28+i*15],[45,28+i*15]))]);
  chem('Funnel and filter',[polygon([7,13],[93,13],[60,48],[60,90],[40,90],[40,48])]);
  chem('Carbon dioxide molecule',[oval(16,50,13),oval(50,50,13),oval(84,50,13),l([29,45],[37,45]),l([63,45],[71,45])]);
  const biology=(name,strokes)=>add(name,'Biology',strokes);
  biology('Flower structure',[oval(50,35,12),...Array.from({length:5},(_,i)=>oval(50+22*Math.cos(i*2*Math.PI/5),35+22*Math.sin(i*2*Math.PI/5),13)),l([50,61],[50,97])]);
  biology('Lungs schematic',[l([50,4],[50,40],[35,55]),l([50,40],[65,55]),oval(28,62,20,33),oval(72,62,20,33)]);
  biology('Human eye (schematic)',[Array.from({length:25},(_,i)=>[4+92*i/24,50-28*Math.sin(i*Math.PI/24)]),Array.from({length:25},(_,i)=>[4+92*i/24,50+28*Math.sin(i*Math.PI/24)]),oval(50,50,15)]);
  add('Volcano cross-section','Social studies',[polygon([5,95],[36,23],[44,30],[56,30],[64,23],[95,95]),l([50,30],[50,89]),l([43,13],[35,5]),l([57,13],[65,5])]);
  add('Desktop computer','Computer science',[box(6,8,88,55),l([50,63],[50,80]),box(24,80,52,9)]);
  add('Flowchart – decision','Computer science',[polygon([50,10],[94,45],[50,80],[6,45]),l([50,80],[50,99]),l([94,45],[100,45])]);
  add('Bar graph','Mathematics',[l([5,5],[5,94],[95,94]),box(17,65,13,29),box(42,38,13,56),box(67,15,13,79)]);
  add('Pie chart','Mathematics',[oval(50,50,44),l([50,6],[50,50],[88,72]),l([50,50],[6,50])]);
  function points(strokes){
    return (strokes||[]).map(s=>s.map(p=>Array.isArray(p)?p:[p.x,p.y]).filter(p=>p.length>=2&&p.every(Number.isFinite))).filter(s=>s.length>0);
  }
  function bounds(strokes){let minX=Infinity,minY=Infinity,maxX=-Infinity,maxY=-Infinity;for(const s of points(strokes))for(const [x,y] of s){minX=Math.min(x,minX);minY=Math.min(y,minY);maxX=Math.max(x,maxX);maxY=Math.max(y,maxY)}return Number.isFinite(minX)?{x:minX,y:minY,w:maxX-minX,h:maxY-minY}:null}
  function normalize(strokes){
    const ss=points(strokes),b=bounds(ss);if(!b||Math.max(b.w,b.h)<1e-5)return null;
    const scale=100/Math.max(b.w,b.h),dx=(100-b.w*scale)/2,dy=(100-b.h*scale)/2;
    const cloud=[];let distance=0;
    for(const s of ss){const first=0;for(let i=first;i<s.length;i++){const a=s[Math.max(0,i-1)],z=s[i],d=Math.hypot(z[0]-a[0],z[1]-a[1])*scale;distance+=d;const steps=Math.min(84,Math.max(1,Math.ceil(d/3)));for(let j=1;j<=steps;j++){const t=j/steps;cloud.push([(a[0]+(z[0]-a[0])*t-b.x)*scale+dx,(a[1]+(z[1]-a[1])*t-b.y)*scale+dy]);}}}
    const limit=240, sampled=cloud.length<=limit?cloud:Array.from({length:limit},(_,i)=>cloud[Math.floor(i*(cloud.length-1)/(limit-1))]);
    return {cloud:sampled,strokes:ss.length,distance};
  }
  const prepared=T.map(t=>({...t,pattern:normalize(t.strokes)}));
  function near(a,b){let total=0;for(const p of a){let min=Infinity;for(const q of b){const d=(p[0]-q[0])**2+(p[1]-q[1])**2;if(d<min)min=d}total+=Math.sqrt(min)}return total/a.length}
  function rank(strokes,subject='All subjects',limit=8){
    const n=normalize(strokes);if(!n||n.distance<12)return [];
    const best=new Map();
    for(const t of prepared){if(subject!=='All subjects'&&t.subject!==subject)continue;
      const s=t.pattern,score=(near(n.cloud,s.cloud)+near(s.cloud,n.cloud))*.5+Math.min(2,Math.abs(Math.log((n.strokes+.6)/(s.strokes+.6))))*2;
      const entry={name:t.name,subject:t.subject,body:t.body,ratio:t.ratio||200/120,score};
      if(!best.has(t.name)||best.get(t.name).score>score)best.set(t.name,entry);
    }
    return [...best.values()].sort((a,b)=>a.score-b.score).slice(0,limit);
  }
  const catalog=[...new Map(prepared.map(t=>[t.name,{name:t.name,subject:t.subject,body:t.body,ratio:t.ratio||200/120}])).values()];
  return {rank,bounds,catalog,templates:T};
});
