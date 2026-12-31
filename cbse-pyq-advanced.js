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
function tube(api,a,b,r,col,alpha=1,cap=true,sides=18){
  if(norm(sub(b,a))<.01)return;
  const axis=unit(sub(b,a)),ref=Math.abs(axis[2])>.85?V(0,1):V(0,0,1),u=unit(cross(axis,ref)),v=cross(axis,u);
  const ring=(center,i)=>add(center,mul(add(mul(u,Math.cos(i/sides*Math.PI*2)),mul(v,Math.sin(i/sides*Math.PI*2))),r));
  const f=[];
  for(let i=0;i<sides;i++){const j=(i+1)%sides,rad=unit(sub(ring(a,i+.5),a)),light=.65+.55*Math.max(0,dot(rad,unit(V(-.2,.8,1))));
    f.push(face(api,[ring(a,i),ring(b,i),ring(b,j),ring(a,j)],shade(col,light,alpha)))}
  if(cap){f.push(face(api,Array.from({length:sides},(_,i)=>ring(a,i)),shade(col,.8,alpha)));f.push(face(api,Array.from({length:sides},(_,i)=>ring(b,i)),shade(col,1.1,alpha)))}
  painter(api,f);
}
function ellipsoid(api,center,radii,base,{alpha=.65,cut=false,axis='x',part=null,lat=14,lon=24}={}){
  const faces=[],point=(t,p)=>{let v=V(Math.cos(t),Math.sin(t)*Math.cos(p),Math.sin(t)*Math.sin(p));if(axis==='z')v=V(v[1],v[2],v[0]);return add(center,v.map((x,i)=>x*radii[i]))};
  for(let i=0;i<lat;i++)for(let j=0;j<lon;j++){
    const t1=i/lat*Math.PI,t2=(i+1)/lat*Math.PI,p1=j/lon*2*Math.PI,p2=(j+1)/lon*2*Math.PI;
    const vs=[point(t1,p1),point(t1,p2),point(t2,p2),point(t2,p1)],m=mul(vs.reduce(add,V()),.25),n=unit(sub(m,center).map((x,k)=>x/radii[k]));
    if(cut&&m[2]>center[2]+.1||part&&!part(m,n))continue;
    const sun=.72+.48*Math.max(0,dot(n,unit(V(-.4,.6,1))));
    faces.push(face(api,vs,shade(base,sun,alpha)));
  }
  painter(api,faces);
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
  const ray=(a,b,col=C.gold,width=2.4)=>{arrow(a,b,col,width);if(state.run&&norm(sub(b,a))>14)bead(mix(a,b,(state.time*.5)%1),col,2.1)};
  function wire(points,col=C.cyan,flow=0,r=3.8,alpha=.76){
    if(points.length<2)return;
    for(let i=1;i<points.length;i++){tube(api,points[i-1],points[i],r,col,alpha,false,10);if(i<points.length-1)bead(points[i],col,r*.65)}
    if(!flow)return;
    let lengths=points.slice(1).map((p,i)=>norm(sub(p,points[i]))),total=sum(lengths),count=Math.max(1,Math.min(12,Math.ceil(total/28)));
    for(let i=0;i<count;i++){let f=((i/count+.12-state.time*.29*Math.abs(flow))%1+1)%1;if(flow<0)f=1-f;let d=f*total,j=0;while(j<lengths.length-1&&d>lengths[j])d-=lengths[j++];const pos=mix(points[j],points[j+1],d/(lengths[j]||1));bead(pos,'#38bdf8',2.4)}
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
    choices('setting',[['Bright light',0],['Dim light',1]]);addLegend([[C.gold,'Incoming light'],['#b8793b','Iris'],['#0f172a','Pupil']]);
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
      const scale=235/Math.max(2.3,length),rscale=28/Math.max(1.5,Math.sqrt(area));
      function sample(l,A,y,caption,col){
        let L=scale*l,R=rscale*Math.sqrt(A),x1=-L/2,x2=L/2;
        tube(api,p(x1,y),p(x2,y),R,col,.86,true,24);
        // Copper is translucent in the teaching cross-section; carriers remain within its silhouette.
        for(let j=0;j<Math.min(7,Math.max(2,Math.round(L/25)));j++){let t=((j/7-state.time*.23)%1+1)%1;bead(p(x1+L*t,y,Math.min(R*.35,6)),'#38bdf8',2.5)}
        const yy=y+R+17;arrow(p(x1,yy),p(x2,yy),C.green,1.6);text(caption,0,yy+14,C.ink);text('Area '+ratio(A)+'×',Math.min(153,x2+35),y,C.blue);
      }
      sample(1,1,55,'Reference: original length','#b87945');sample(length,area,-50,'Selected: length '+ratio(length)+'×','#d08a43');
      text('Same material',0,-107,C.muted);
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
        path(points,'#9eb7cb',7);path(points,'#6a8da8',2.4);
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
      const acc=variant==='accommodation',near=acc?a===1:a===0,corrected=!acc&&a!==2&&b===1,normal=acc||a===2;
      const rx=normal?83:a===0?70:97,center=p(22,0,0),retina=22+rx-4,lensX=-31,focus=normal||corrected?retina:a===0?retina+34:retina-35;
      const cut=!state.inside;
      ellipsoid(api,center,[rx,78,78],'#f1f3f6',{alpha:cut?.75:.96,cut,lat:20,lon:32});
      // The concave inner retina covers the posterior wall.
      if(cut)ellipsoid(api,center,[rx-4,73,73],'#d69b79',{alpha:.5,cut:true,part:(m)=>m[0]>28,lat:18,lon:30});
      // Raised transparent cornea and iris/pupil in the anterior opening.
      const front=22-rx;
      ellipsoid(api,p(front+5,0),[19,42,42],'#8acdec',{alpha:.33,cut,lat:14,lon:26});
      if(cut){
        const irisTop=[p(front+15,48),p(front+18,19),p(front+18,15)],irisBot=irisTop.map(v=>p(v[0],-v[1]));
        path(irisTop,'#9b6b39',5);path(irisBot,'#9b6b39',5);
        ellipsoid(api,p(lensX),[near?17:10,36,36],'#8fcde8',{alpha:.48,lat:15,lon:26});
        const retArc=Array.from({length:36},(_,i)=>{const t=-.94+1.88*i/35;return p(22+(rx-4)*Math.cos(t),73*Math.sin(t))});path(retArc,'#16a34a',4);
        path([p(lensX-14,-35),p(lensX-27,-49),p(lensX+7,-58)],C.red,3.5);path([p(lensX-14,35),p(lensX-27,49),p(lensX+7,58)],C.red,3.5);
        if(corrected){const x=-120;if(a===0)ellipsoid(api,p(x),[12,47,47],'#73bce9',{alpha:.5,lat:14,lon:24});else{
          // Diverging lens: concave side profiles and circular edge.
          for(const sign of [-1,1]){const facePts=Array.from({length:41},(_,i)=>{const y=-43+86*i/40;return p(x+sign*(4+9*(y/43)**2),y)});path(facePts,'#60a5fa',3)}
          const edge=Array.from({length:49},(_,i)=>p(x,43*Math.cos(i/48*2*Math.PI),43*Math.sin(i/48*2*Math.PI)));path(edge,'#77b7e3aa',1.4);
        }text(a===0?'Convex correction':'Concave correction',-120,-65,C.blue)}
        for(const y of [-27,27]){
          const start=p(-174,near?0:y),external=p(-120,near?y*.55:y),hit=p(lensX,y),foc=p(focus,0),end=p(retina,y*(retina-focus)/(lensX-focus));
          if(corrected){ray(start,external);ray(external,hit)}else ray(start,hit);
          if(focus>retina){ray(hit,end);dashed([end,foc],C.purple)}else{ray(hit,foc);if(focus<retina)ray(foc,end)}
        }
        bead(p(focus),C.purple,3.6);text(focus===retina?'On retina':focus<retina?'In front':'Behind retina',focus,-38,C.purple);
        text('Retina',retina-7,73,C.green);text('Eye lens',lensX,50,C.blue);text('Ciliary muscles',lensX,-85,C.red);text(near?'Near object':'Distant object',-133,94,C.ink);
      }else{
        // External view: iris annulus and pupil face the incoming light.
        disk(api,p(front-9,0,0),28,'#96663b','#66452d','x');disk(api,p(front-10,0,0),12,'#19212c',null,'x');text('Rotate to inspect the eyeball',0,-103,C.blue);text('Cornea',front+5,55,C.blue);
      }
    }else if(exp==='pupil'){
      sphere(p(10,0,-12),[71,70,70],'#f1f5f9',{alpha:.98,axis:'z',lat:20,lon:32});
      const center=p(10,0,56),rad=a?25:12;disk(api,center,40,'#a77547','#6b4426');
      for(let i=0;i<56;i++){let t=i/56*Math.PI*2;line(add(center,p(rad*Math.cos(t),rad*Math.sin(t),1)),add(center,p(39*Math.cos(t),39*Math.sin(t),1)),'#6c442a88',1.1)}
      disk(api,add(center,p(0,0,2)),rad,'#101a25','#132233');bead(add(center,p(-9,11,3)),'#ffffff',4);
      text('Iris',76,44,C.ink);text(a?'Large pupil':'Small pupil',10,-90,C.purple);
      for(let i=0;i<(a?3:7);i++)ray(p(-170,36-i*11,12),p(-91,36-i*11,12),C.gold,1.7);
      text(a?'Dim light':'Bright light',-132,65,C.gold);
    }else if(exp==='prism'){
      const vertices=[p(-64,-72),p(0,84),p(64,-72)],back=vertices.map(v=>add(v,p(0,0,-27))),front=vertices.map(v=>add(v,p(0,0,27))),faces=[];
      faces.push(face(api,back,'#8ecae650','#629abe80'));faces.push(face(api,front,'#dbeafe38','#629abeaa'));
      for(let i=0;i<3;i++){let j=(i+1)%3;faces.push(face(api,[back[i],back[j],front[j],front[i]],i===1?'#61b2df48':'#b6ddf350','#629abe90'))}painter(api,faces);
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
      g.fillStyle='#080f20';g.fillRect(0,0,w,h);
      const particleColors=['#60a5fa','#a5b4fc','#e2e8f0'],radii=[2.1,5,10],y=8;
      ray(p(-174,y),p(-111,y),'#f8fafc',4.8);text('White light',-139,38,'#f8fafc');
      if(a===3){ray(p(-111,y),p(170,y),'#f8fafc',4.2);text('No scattering',0,-69,'#f8fafc');return}
      const count=b?9:5,dx=225/(count-1);
      for(let i=0;i<count;i++){
        const x=-106+i*dx,py=y+Math.sin(i*1.7)*13,center=p(x,py,Math.sin(i)*8);
        bead(center,'#e9edf8',radii[a]);
        for(let j=0;j<4;j++){const theta=(j/4*Math.PI*2)+i*.9+.35,rr=a===0?35:a===1?39:48,col=a===0?(j<3?'#60a5fa':'#8b5cf6'):a===1?['#60a5fa','#f8fafc','#fbbf24','#b9a4fa'][j]:'#eef2ff';ray(center,add(center,p(rr*Math.cos(theta),rr*Math.sin(theta),j%2?14:-10)),col,a===2?2.3:1.9)}
      }
      ray(p(-112,y),p(167,y),a===0&&b?'#ef835b':a===0?'#f5e5bd':'#f1f5f9',3.7);
      text(a===0?'Blue dominates':a===1?'Mixed colours':'Nearly white',0,-82,'#f8fafc');text(a===0&&b?'Redder direct light':'Transmitted light',122,55,a===0&&b?'#fb923c':'#f8fafc');
    }else if(exp==='sunrise'){
      const sign=a?-1:1,P=(x,y,z=0)=>p(x*sign,y,z),observer=P(126,-23);
      polygon([P(-176,-118),P(176,-118),P(176,-56),...Array.from({length:51},(_,i)=>{const x=176-i/50*352;return P(x,Math.max(-118,-26-Math.pow(x-126,2)*.0013))})],'#5f9966','#47794f');
      if(!b)for(let i=0;i<4;i++){const y=-6+i*24;polygon([P(-176,y),P(176,y),P(176,y+22),P(-176,y+22)],'rgba(91,163,227,'+(.055+(3-i)*.035)+')','#a8d2ee60')}
      dashed([P(-175,-23),P(175,-23)],'#64748b',1.6);text('Geometric horizon',0,-12,C.ink);
      const trueSun=P(-141,-52),apparent=P(-141,62);
      disk(api,trueSun,14,'#ef865a','#c2410c','z');
      text('Actual Sun',trueSun[0],-83,C.red);
      if(!b){
        const pts=[trueSun,P(-103,-9),P(-52,15),P(5,10),P(66,-3),observer];for(let i=1;i<pts.length;i++)ray(pts[i-1],pts[i],C.gold,2.7);
        dashed([observer,apparent],C.purple,1.5);disk(api,apparent,15,'#fde68a','#d97706','z',12);text('Apparent Sun',apparent[0],89,C.orange);
        text('Bending in atmosphere',0,59,C.blue);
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
root.P4FCBSEAdvanced={create,equivalent,wireRatio,cutResistance,geometryCases,networkSets,bandColors};
})(window);
