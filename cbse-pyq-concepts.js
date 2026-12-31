/* Selective CBSE 10 concept diagrams. Each experiment uses the same touch-orbit
   stage and common toolbar, with experiment-specific controls beneath it.
   Optics use geometric rays; circuit models assume ideal components. */
(function(root){
'use strict';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const V=(x=0,y=0,z=0)=>[x,y,z], add=(a,b)=>a.map((v,i)=>v+b[i]), mul=(a,k)=>a.map(v=>v*k), sub=(a,b)=>add(a,mul(b,-1)), dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0), unit=a=>mul(a,1/(Math.hypot(...a)||1)), mix=(a,b,t)=>add(mul(a,1-t),mul(b,t));
const colors=['#dc2626','#ea580c','#ca8a04','#16a34a','#0284c7','#4f46e5','#9333ea'];
const ink='#334155',light='#e09c12',blue='#2563eb',purple='#7c3aed',green='#059669',red='#dc2626';
function refract(d,normal,n1,n2){
  // normal points toward the incident medium, and d points toward interface.
  let n=normal;if(dot(d,n)>0)n=mul(n,-1);
  const cosine=-dot(d,n),ratio=n1/n2,k=1-ratio*ratio*(1-cosine*cosine);
  return k<0?null:unit(add(mul(d,ratio),mul(n,ratio*cosine-Math.sqrt(k))));
}
function reflect(d,n){return sub(d,mul(n,2*dot(d,n)))}
function intersection(p,d,a,b){
  const e=sub(b,a),den=d[0]*e[1]-d[1]*e[0];if(Math.abs(den)<1e-9)return null;
  const ap=sub(a,p),t=(ap[0]*e[1]-ap[1]*e[0])/den,u=(ap[0]*d[1]-ap[1]*d[0])/den;
  return t>1e-5&&u>=-1e-6&&u<=1+1e-6?{t,point:add(p,mul(d,t)),normal:unit(V(-e[1],e[0]))}:null;
}
function hitShape(p,d,vertices){
  return vertices.map((a,i)=>intersection(p,d,a,vertices[(i+1)%vertices.length])).filter(Boolean).sort((a,b)=>a.t-b.t)[0]||null;
}
function traceGlass(vertices,start,d,n){
  const first=hitShape(start,d,vertices);if(!first)return null;
  const inside=refract(d,first.normal,1,n);if(!inside)return null;
  const second=hitShape(add(first.point,mul(inside,.0001)),inside,vertices);if(!second)return null;
  const out=refract(inside,second.normal,n,1);
  return {entry:first.point,exit:second.point,inside,out,entryNormal:first.normal,exitNormal:second.normal};
}
function lensImage(distance,f){const image=f*distance/(distance-f);return {distance:image,magnification:-image/distance}}
function create(config,state,button,controls,legend,result){
  const advanced=root.P4FCBSEAdvanced?.create(config,state,button,controls,legend,result);if(advanced)return advanced;
  const exp=config.experiment,variant=config.variant||'',bindings=[];
  function cycle(key,title,values,reset=true){
    const b=button(title+': '+values[state[key]],()=>{state[key]=(state[key]+1)%values.length;if(reset)state.time=0});
    bindings.push(()=>{const label=title+': '+values[state[key]];b.textContent=label;b.title=label;b.setAttribute('aria-label',label)});return b;
  }
  const has=(label,values)=>cycle('setting',label,values);
  const second=(label,values)=>cycle('setting2',label,values);
  switch(exp){
    case 'lens':case 'mirror': has('Object',['Inside focus','At twice focus','Between focus and twice focus','Beyond twice focus']);break;
    case 'eye': variant==='accommodation'?has('Object',['Distant','Nearby']):has('Correction',['Off','On']);break;
    case 'pupil': has('Light',['Bright','Dim']);break;
    case 'prism': has('Incidence',['Medium','Steeper','Shallower']);if(variant==='spectrum')second('Light',['White','Red','Violet']);else second('Normals',['Show','Hide']);break;
    case 'slab':has('Incidence',['Medium','Steeper','Shallower']);second('Normals',['Show','Hide']);break;
    case 'rainbow':has('Light',['White','Red','Violet']);second('Inside rays',['Show','Hide']);break;
    case 'atmosphere':has('Atmosphere',['Changing air','Steady air','No atmosphere']);break;
    case 'scattering':has('View',['Daytime sky','Near horizon','No atmosphere']);break;
    case 'meters':has('Connection',['Correct','Swapped']);second('Switch',['On','Off']);break;
    case 'resistance':has('Resistor',['2 ohms','4 ohms','8 ohms']);second('Switch',['On','Off']);break;
    case 'wire':if(variant==='stretch')has('Stretch',['Original','Twice as long','Three times as long']);else{has('Length',['Short','Medium','Long']);second('Thickness',['Thin','Medium','Thick'])}break;
    case 'network':if(variant==='seriesParallel')has('Connection',['Parallel','Series']);else if(variant==='split')has('Total current',['1 ampere','2 amperes','4 amperes']);else has('Trace path',['All','First branch','Other branch']);break;
    case 'heating':has('Resistance',['Original','Twice','Four times']);second('Current',['Original','Twice']);break;
    case 'graph':has('Voltage',['Low','Medium','High']);break;
    case 'short':has('Circuit',['Normal','Short circuit','Breaker open']);break;
  }
  const leg={
    lens:[[light,'Light rays'],[green,'Object'],[purple,'Image']],mirror:[[light,'Light rays'],[green,'Object'],[purple,'Image']],
    eye:[[light,'Light rays'],[blue,'Eye lens'],[green,'Retina']],prism:[[light,'Incoming light'],[blue,'Glass']],slab:[[light,'Light path'],[blue,'Glass']],
    rainbow:[[light,'Sunlight'],['#60a5fa','Water droplet']],atmosphere:[[light,'Starlight'],[blue,'Atmosphere']],scattering:[[blue,'Scattered blue light'],[red,'Red light']],
    meters:[[green,'Current path'],[blue,'Voltmeter branch']],resistance:[[green,'Current']],wire:[[green,'Current']],network:[[green,'Current in branches']],heating:[[red,'Heating']],graph:[[green,'Low resistance'],[red,'High resistance']],short:[[green,'Normal path'],[red,'Short path']]
  }[exp]||[];
  leg.forEach(([color,name])=>{const span=document.createElement('span'),i=document.createElement('i');i.style.background=color;span.append(i,document.createTextNode(name));legend.append(span)});
  function update(){
    bindings.forEach(fn=>fn());const a=state.setting,b=state.setting2;let message='';
    switch(exp){
      case 'lens':message=['Inside focus: upright, enlarged virtual image on the object side.','At twice the focus: real, inverted image of equal size on the opposite side.','Between focus and twice focus: real, inverted and enlarged image.','Beyond twice focus: real, inverted and smaller image.'][a];break;
      case 'mirror':message=['Inside focus: upright, enlarged virtual image behind the mirror.','At centre of curvature: same-sized inverted real image.','Between focus and centre of curvature: enlarged, inverted real image.','Beyond centre of curvature: smaller, inverted real image.'][a];break;
      case 'eye':message=variant==='accommodation'?(a?'Nearby: muscles contract; the lens thickens and the image stays on the retina.':'Distant: muscles relax; the lens thins and focuses on the retina.'):(a?'Corrective '+(variant==='myopia'?'concave':'convex')+' lens brings the image onto the retina.':variant==='myopia'?'Myopia: distant rays focus in front of the retina.':'Hypermetropia: nearby rays would focus behind the retina.');break;
      case 'pupil':message=a?'Dim light: iris widens the pupil to admit more light.':'Bright light: iris makes the pupil smaller to limit entering light.';break;
      case 'prism':message=variant==='spectrum'?'Red bends least and violet bends most. The colour separation is enlarged to make the pattern easy to see.':'At entry the ray bends towards the normal; at exit away from the normal. Both turns are towards the prism base.';break;
      case 'slab':message='The ray bends at both faces, but the emerging ray is parallel to the incoming ray and shifted sideways.';break;
      case 'rainbow':message='The drop disperses light at entry, reflects part inside, then refracts it again at exit. Colour separation is enlarged for clarity.';break;
      case 'atmosphere':message=['Changing air bends starlight differently over time, so apparent position and brightness change.','Steady air refracts the light without fluctuating brightness.','Without an atmosphere, starlight does not twinkle due to atmospheric refraction.'][a];break;
      case 'scattering':message=['Fine air molecules scatter blue light widely, making the sky blue.','Longer air path scatters much blue light away; red reaches the observer.','Without air molecules there is no atmospheric scattering: the sky appears dark.'][a];break;
      case 'meters':message=b?'Switch open: no current flows.':a?'Incorrect: the voltmeter should not be in series, and the ammeter should not bridge the resistor.':'Correct: ammeter in the main path, voltmeter across the resistor.';break;
      case 'resistance':message=b?'Current is off.':'Same 4-volt ideal battery. Current: '+[2,1,.5][a]+' amperes. Greater resistance means less current.';break;
      case 'wire':message=variant==='stretch'?['Original wire: original resistance.','Twice as long and half the area: four times the resistance.','Three times as long and one-third the area: nine times the resistance.'][a]:'Longer wire offers more resistance; thicker wire offers less. Relative resistance: '+(Math.round(([1,1.5,2][a]/[.65,1,1.7][b])*10)/10)+' times the reference wire.';break;
      case 'network':message=variant==='square'?'A 12-ohm branch is in parallel with a 36-ohm branch. Total: 9 ohms.':variant==='three'?'The connecting wires join the same two nodes. The 2-, 3- and 6-ohm resistors are in parallel; total 1 ohm.':variant==='split'?'The lower resistance carries three times the current: '+[.75,1.5,3][a]+' amperes; the higher resistance carries '+[.25,.5,1][a]+' ampere(s).':a?'Five 10-ohm resistors in series: 50 ohms.':'Five 10-ohm resistors in parallel: 2 ohms.';break;
      case 'heating':message='With the same heating time, the heat is '+([1,2,4][a]*[1,4][b])+' times the original amount. '+(a===2&&!b?'That is a 300 per cent increase.':'Current has a particularly strong effect on heating.');break;
      case 'graph':message='At the same voltage, the steepest current–voltage line gives greatest current and least resistance.';break;
      case 'short':message=['Current follows the intended load path.','The low-resistance bypass carries a very large current. A real short circuit is dangerous.','An open breaker interrupts the current.'][a];break;
    }
    result.textContent=message;
  }
  function draw(api){
    const {g,line,path,polygon,label,arrow,bead,cylinder,project,w,h}=api,a=state.setting,b=state.setting2;
    const p=(x,y=0,z=0)=>V(x,y,z);
    function circle(x,y,r,fill,stroke,ry=r){const vs=Array.from({length:65},(_,j)=>p(x+r*Math.cos(j/64*Math.PI*2),y+ry*Math.sin(j/64*Math.PI*2)));polygon(vs,fill,stroke)}
    function dashed(pts,col,width=1.4){g.setLineDash([4,4]);path(pts,col,width);g.setLineDash([])}
    function ray(x,y,col=light,width=2.6){if(col===light)line(x,y,'#ffe4ac88',width+2.6);arrow(x,y,col,width);if(state.run&&Math.hypot(...sub(y,x))>23)bead(mix(x,y,(state.time*.6)%1),col,2.1)}
    function text(t,x,y,col=ink){label(t,p(x,y,3),col)}
    function lensShape(x,height,thick,col='#9dd8f499',diverge=false){
      const left=[],right=[];
      for(let i=0;i<=32;i++){const y=-height+2*height*i/32,bulge=Math.sqrt(Math.max(0,1-y*y/(height*height)));const width=diverge?thick*(1-.73*bulge):thick*bulge+2;left.push(p(x-width,y));right.push(p(x+width,y))}
      polygon([...left,...right.reverse()],col,'#3176b6');
    }
    function mark(x,y=0,col=ink){bead(p(x,y),col,2.8)}
    function objArrow(x,height,color,caption){arrow(p(x,0),p(x,height),color,4);text(caption,x,height+(height>0?15:-12),color)}
    function zig(x1,y1,x2,y2,col=ink,w=2.7){
      const v=p(x2-x1,y2-y1),u=unit(v),n=p(-u[1],u[0]),len=Math.hypot(...v),pts=[p(x1,y1)];
      for(let j=1;j<10;j++)pts.push(add(add(p(x1,y1),mul(u,len*j/10)),mul(n,j%2?7:-7)));
      pts.push(p(x2,y2));path(pts,col,w)
    }
    function wire(pts,col=ink,w=2.5,flow=0){
      path(pts,col,w);
      if(!flow||pts.length<2)return;
      const lengths=pts.slice(1).map((v,i)=>Math.hypot(...sub(v,pts[i]))),total=lengths.reduce((x,y)=>x+y,0);
      const count=Math.min(4,Math.max(1,Math.round(total/48)));for(let i=0;i<count;i++){let d=((state.time*.22*Math.abs(flow)+i/count+.12)%1)*total;if(flow<0)d=total-d;let j=0;while(j<lengths.length-1&&d>lengths[j]){d-=lengths[j];j++}const f=d/Math.max(lengths[j],1);bead(mix(pts[j],pts[j+1],f),green,3);}
    }
    function battery(x,y){line(p(x-29,y),p(x-7,y),ink,2.5);line(p(x-7,y-16),p(x-7,y+16),ink,3);line(p(x+6,y-9),p(x+6,y+9),ink,4);line(p(x+6,y),p(x+29,y),ink,2.5);text('Battery',x,y-27)}
    function meter(x,y,name,col){circle(x,y,19,'#ffffff',col);text(name,x,y,col);}
    function resistor(x,y,caption,col=ink){zig(x-38,y,x+38,y,col);text(caption,x,y+20,col)}
    if(exp==='lens'||exp==='mirror'){
      const mirror=exp==='mirror',cx=mirror?75:0,f=mirror?51:58,d=[f*.61,2*f,f*1.55,f*2.62][a],h=30;
      const image=lensImage(d,f),ox=cx-d,ix=mirror?cx-image.distance:cx+image.distance,ih=image.magnification*h;
      dashed([p(-175,0),p(175,0)],'#94a3b8',1.2);
      if(mirror){
        const pts=Array.from({length:42},(_,i)=>{const y=-82+i/41*164;return p(cx-y*y/190,y)});path(pts,'#a3d4ed',7);path(pts,'#397aa9',2.5);
        [-2,-1].forEach(k=>{mark(cx+k*f);text(k===-2?'Centre':'Focus',cx+k*f,k===-2?-35:-16)});
        // Principal-ray representation uses the paraxial mirror vertex plane.
        const hit=p(cx,h),rdir=unit(sub(p(cx-f,0),hit));ray(p(ox,h),hit);ray(hit,add(hit,mul(rdir,(cx+175)/Math.abs(rdir[0]))));
        const axis=p(cx,0),incoming=unit(sub(axis,p(ox,h))),out=p(-incoming[0],incoming[1]);ray(p(ox,h),axis,'#d97706');ray(axis,add(axis,mul(out,(cx+175)/Math.abs(out[0]))),'#d97706');
        if(image.distance<0){dashed([hit,p(ix,ih)],purple);dashed([axis,p(ix,ih)],purple)}
      }else{
        lensShape(cx,84,15);
        for(const k of [-2,-1,1,2]){mark(k*f);text(Math.abs(k)===1?'Focus':'Twice focus',k*f,Math.abs(k)===1?-15:-32)}
        const hit=p(0,h),direction=unit(sub(p(f,0),hit)),axis=p(0),d2=unit(sub(axis,p(ox,h)));
        ray(p(ox,h),hit);ray(hit,add(hit,mul(direction,175/direction[0])));ray(p(ox,h),axis,'#d97706');ray(axis,add(axis,mul(d2,175/d2[0])),'#d97706');
        if(image.distance<0){dashed([hit,p(ix,ih)],purple);dashed([axis,p(ix,ih)],purple)}
      }
      objArrow(ox,h,green,'Object');objArrow(ix,ih,purple,image.distance<0?'Virtual image':'Real image');
    }else if(exp==='eye'){
      const accommodation=variant==='accommodation',near=accommodation?a:variant==='hyper',corrected=!accommodation&&a;
      const retina=101,lensX=-38,focus=accommodation||corrected?retina:variant==='myopia'?65:145;
      circle(22,0,88,'#e9f6fb','#5089a8',82);
      const ret=Array.from({length:41},(_,i)=>{const t=-.88+1.76*i/40;return p(22+82*Math.cos(t),80*Math.sin(t))});path(ret,'#16a34a',5);
      const sclera=Array.from({length:41},(_,i)=>{let t=Math.PI-.95+1.9*i/40;return p(22+88*Math.cos(t),82*Math.sin(t))});path(sclera,'#60a5fa',4);
      lensShape(lensX,47,near?17:9);
      text('Retina',98,72,green);text('Eye lens',lensX,62,blue);text(near?'Nearby object':'Distant object',-147,96);
      if(corrected){lensShape(-112,61,10,'#c4e9ff99',variant==='myopia');text(variant==='myopia'?'Concave lens':'Convex lens',-115,-85,blue)}
      const rays=[-29,29];
      for(const y of rays){
        const s=p(-174,near?0:y),external=p(-112,near?y*.62:y),hit=p(lensX,y),foc=p(focus,0);
        if(corrected){ray(s,external);ray(external,hit)}else ray(s,hit);
        const screenY=y*(retina-focus)/(lensX-focus),eyeEnd=p(retina,screenY);
        if(focus>retina){ray(hit,eyeEnd);dashed([eyeEnd,foc],purple)}
        else{ray(hit,foc);if(focus<retina)ray(foc,eyeEnd)}
      }
      mark(focus,0,purple);text(focus===retina?'Clear focus':focus<retina?'Focus in front':'Focus behind',focus,-34,purple);
      path([p(-51,-48),p(-64,-61),p(-45,-67)],red,4);path([p(-51,48),p(-64,61),p(-45,67)],red,4);text('Ciliary muscles',-48,-94,red);
    }else if(exp==='pupil'){
      circle(0,0,85,'#e8f2fc','#7b9eb4',61);circle(0,0,48,'#a77a46','#744b27');for(let i=0;i<40;i++){const t=i/40*Math.PI*2,r=a?31:13;line(p(r*Math.cos(t),r*Math.sin(t)),p(45*Math.cos(t),45*Math.sin(t)),'#79532d99',1.7)}
      circle(0,0,a?31:13,'#152131','#172433');circle(-9,10,5,'#ffffffaa',null);
      text('Iris',72,36);text(a?'Wide pupil':'Small pupil',0,-79,purple);for(let i=0;i<(a?3:7);i++)ray(p(-174,45-i*15),p(-100,45-i*15),light,2);
      text(a?'Dim light':'Bright light',-133,74,'#b45309');
    }else if(exp==='prism'||exp==='slab'){
      const prism=exp==='prism',verts=prism?[p(-67,-75),p(0,83),p(67,-75)]:[p(-49,-92),p(49,-92),p(49,92),p(-49,92)];
      const behind=verts.map(v=>add(v,p(0,0,-28)));
      if(state.spatial){polygon(behind,'#b5dced55','#80adca');for(let i=0;i<verts.length;i++)polygon([verts[i],verts[(i+1)%verts.length],behind[(i+1)%verts.length],behind[i]],'#89c5e55b','#7fb1d1')}
      const ps=verts.map(project),minX=Math.min(...ps.map(v=>v[0])),maxX=Math.max(...ps.map(v=>v[0])),minY=Math.min(...ps.map(v=>v[1])),maxY=Math.max(...ps.map(v=>v[1]));
      const glass=g.createLinearGradient(minX,minY,maxX,maxY);glass.addColorStop(0,'#e8faffbb');glass.addColorStop(.42,'#addcf386');glass.addColorStop(.66,'#f5fdffbb');glass.addColorStop(1,'#79b8e299');
      polygon(verts,glass,'#4483bc');path([verts[0],verts[1]],'#edfaff',1.5);

      const angle=[.18,.34,.02][a],start=p(-174,-29),d=unit(p(1,angle));
      const spec=variant==='spectrum',indices=spec?(b===1?[0]:b===2?[6]:[0,1,2,3,4,5,6]):[2];
      let last=null;
      for(const i of indices){
        const tr=traceGlass(verts,start,d,spec?1.43+i*.024:1.5);if(!tr)continue;
        last=tr;ray(start,tr.entry,light,3);ray(tr.entry,tr.exit,spec?colors[i]:light,spec?1.6:2.8);
        if(tr.out){const end=add(tr.exit,mul(tr.out,Math.min(145,(177-tr.exit[0])/Math.max(.2,tr.out[0]))));ray(tr.exit,end,spec?colors[i]:light,spec?1.9:2.8);if(spec&&(i===0||i===6))text(i===0?'Red':'Violet',end[0]-9,end[1]+(i===0?12:-10),colors[i])}
      }
      if(last&&!spec&&b===0){for(const [point,n]of [[last.entry,last.entryNormal],[last.exit,last.exitNormal]])dashed([add(point,mul(n,-33)),add(point,mul(n,33))],'#64748b');dashed([last.entry,add(last.entry,mul(d,187))],'#a16207aa')}
      text(prism?'Glass prism':'Glass slab',0,101,blue);text('Incident ray',-113,35);if(!spec)text('Emergent ray',122,-55);
      if(prism)text('Base',0,-96);else if(last?.out)text('Parallel exit',121,72,green);
    }else if(exp==='rainbow'){
      circle(0,0,74,'#d6ecff7f','#3785c1');const y=48,entry=p(-Math.sqrt(74*74-y*y),y),d=p(1),incoming=p(-176,y);
      ray(incoming,entry,light,3.5);
      for(const i of a===1?[0]:a===2?[6]:[0,1,2,3,4,5,6]){
        const n=1.325+i*.012,inside=refract(d,unit(entry),1,n);if(!inside)continue;
        const next=add(entry,mul(inside,-2*dot(entry,inside))),ref=reflect(inside,unit(next)),outPoint=add(next,mul(ref,-2*dot(next,ref))),out=refract(ref,mul(unit(outPoint),-1),n,1);
        if(!b){ray(entry,next,colors[i],1.5);ray(next,outPoint,colors[i],1.5)}
        if(out){const end=add(outPoint,mul(out,126));ray(outPoint,end,colors[i],2)}
      }
      text('Water droplet',0,96,blue);text('Internal reflection',78,-62);text('Sunlight',-128,72,'#b45309');text('Separated colours',-120,-95,purple);
    }else if(exp==='atmosphere'){
      const star=p(-139,70),eye=p(139,-79),wobble=a===0?Math.sin(state.time*3.2)*.044:0;
      const sky=g.createLinearGradient(0,0,0,h);sky.addColorStop(0,'#e5effc');sky.addColorStop(.48,'#f3f7ff');sky.addColorStop(1,'#c2ddec');g.fillStyle=sky;g.fillRect(0,0,w,h);
      if(a<2){
        for(let i=0;i<5;i++){let y=55-i*29;polygon([p(-170,y),p(173,y),p(173,y-29),p(-170,y-29)],'rgba(66,153,225,'+(.025+i*.045)+')','#bfdbfe66')}
        // Downward refraction becomes steeper in denser air. Extrapolating the
        // final tangent makes the apparent star higher than its actual position.
        const slope=-.74+wobble,dx=star[0]-eye[0],c=(star[1]-eye[1]-slope*dx)/(dx*dx);
        const pts=Array.from({length:65},(_,i)=>{const x=star[0]+(eye[0]-star[0])*i/64,d=x-eye[0];return p(x,eye[1]+slope*d+c*d*d)});
        path(pts,'#ffe5a688',5);path(pts,light,2.6);
        for(const i of [14,31,48])arrow(pts[i],pts[i+3],light,1.8);
        const apparent=p(-112,eye[1]+slope*(-112-eye[0]));
        dashed([eye,apparent],purple,1.5);bead(apparent,purple,3.8);label('Apparent star',p(-45,115),purple,apparent);
        if(state.run)bead(pts[Math.floor(state.time*.52%1*65)],light,2.5);
      }else ray(star,eye);
      const bright=a===0?1+.15*Math.sin(state.time*3.2):1;bead(star,'#f3bb32',8*bright);label('Actual star',p(-131,91),ink,star);
      circle(144,-79,10,'#ffffff',ink,6);circle(144,-79,3.5,ink,ink);text('Observer',142,-101);
    }else if(exp==='scattering'){
      const air=a!==2;polygon([p(-176,-102),p(176,-102),p(176,100),p(-176,100)],air?'#dbeafe80':'#15263e',null);
      const sy=a===1?-24:63;bead(p(-144,sy),'#fbbf24',14);text('Sunlight',-138,sy+26,air?ink:'#fbbf24');
      if(air){
        for(let i=0;i<18;i++){const x=-104+(i%6)*48,y=-64+Math.floor(i/6)*57;bead(p(x,y),'#60a5fa',3);}
        for(let k=0;k<(a===1?10:6);k++){const x=-90+k*(a===1?23:37),y=sy-(a===1?0:k*10);ray(p(x,y),p(x+18*((k%2)?-1:1),y+(k%2?45:-45)),blue,1.9)}
        ray(p(-127,sy),p(140,a===1?sy:-63),a===1?red:light,3.8);
      }else ray(p(-127,sy),p(140,-64),light,3);
      circle(142,a===1?sy:-63,9,'#ffffff',ink,6);text('Observer',142,a===1?sy-25:-86,air?ink:'#fff');
    }else if(exp==='meters'||exp==='resistance'||exp==='short'||exp==='heating'){
      const off=exp==='short'?a===2:b&&exp!=='heating',swap=exp==='meters'&&a,shorted=exp==='short'&&a===1,flow=off?0:swap?.05:shorted?4:exp==='resistance'?[1,.5,.25][a]:exp==='heating'?[1,2][b]:1;
      const y=42,bot=-65,x1=-148,x2=148;
      wire([p(x1,y),p(x1,bot),p(-29,bot)],ink,2.5,-flow);
      wire([p(29,bot),p(x2,bot),p(x2,y),p(48,y)],ink,2.5,-flow);
      battery(0,bot);
      if(exp==='meters'){wire([p(x1,y),p(-112,y)],ink,2.5,flow);meter(-91,y,swap?'V':'A',green);wire([p(-72,y),p(-38,y)],ink,2.5,flow);wire([p(-48,y),p(-48,91),p(-20,91)],blue,2);meter(0,91,swap?'A':'V',blue);wire([p(20,91),p(48,91),p(48,y)],blue,2);text('Resistor',0,y-24)}
      else{
        wire([p(x1,y),p(-115,y)],ink,2.5,flow);
        bead(p(-115,y),ink,3);bead(p(-82,y),ink,3);line(p(-115,y),p(-82,y+(off?20:0)),ink,3);wire([p(-82,y),p(-38,y)],ink,2.5,shorted?0:flow);
        if(exp==='resistance')text([2,4,8][a]+' ohms',0,y+23);
        if(exp==='heating'){const heat=[1,2,4][a]*[1,4][b],glow=['#ffc87a','#fb923c','#f97316','#ea580c','#dc2626'][Math.min(4,Math.round(Math.log2(heat)))];circle(0,y,53,glow+'22',null,20);zig(-38,y,38,y,glow,6);text('Heating element',0,y+27,red)}
        if(exp==='short'){
          wire([p(-48,y),p(-48,91),p(-18,91)],shorted?red:'#94a3b8',2,shorted?3:0);wire([p(18,91),p(48,91),p(48,y)],shorted?red:'#94a3b8',2,shorted?3:0);line(p(-18,91),p(18,91+(shorted?0:13)),shorted?red:'#94a3b8',3);text('Bypass',0,112,shorted?red:ink);text('Load',0,y-20);
        }
      }
      if(exp!=='heating')zig(-38,y,38,y,shorted?'#94a3b8':ink,3);
      for(const x of [-48,48])bead(p(x,y),ink,3);
      wire([p(38,y),p(48,y)],ink,2.5,shorted?0:flow);
      text(off?'Open':shorted?'Large current':'Current flows',0,-10,off?ink:shorted?red:green);
    }else if(exp==='wire'){
      const stretch=variant==='stretch',len=stretch?[105,175,248][a]:[104,163,230][a],r=stretch?[25,25/Math.sqrt(2),25/Math.sqrt(3)][a]:[12,21,31][b],y=6;
      cylinder(p(0,y),len,r,'iron');const points=[p(-len/2-34,y),p(-len/2,y),p(len/2,y),p(len/2+34,y)];
      wire(points,'#64748b',2,stretch?[1,.25,.11][a]:[1,.67,.5][a]*[.65,1,1.7][b]);ray(p(-len/2,y+r+22),p(len/2,y+r+22),green,2);text(stretch?['Original length','Twice the length','Three times the length'][a]:'Length',0,y+r+38,green);
      text(stretch?'Volume stays the same':'Cross-sectional area changes',0,-r-30,blue);
    }else if(exp==='network'){
      const x1=-128,x2=128;
      function parallel(rows,values,flows){wire([p(-173,0),p(x1,0)],ink,3,1);wire([p(x2,0),p(173,0)],ink,3,1);wire([p(x1,rows[0]),p(x1,rows[rows.length-1])],ink,2.5);wire([p(x2,rows[0]),p(x2,rows[rows.length-1])],ink,2.5);
        rows.forEach((y,i)=>{let active=variant==='split'||variant==='seriesParallel'||a===0||a===1&&i===0||a===2&&i>0,col=active?green:'#94a3b8';wire([p(x1,y),p(-38,y)],col,2.5,active?flows[i]:0);resistor(0,y,values[i],col);wire([p(38,y),p(x2,y)],col,2.5,active?flows[i]:0);bead(p(x1,y),ink,3);bead(p(x2,y),ink,3);});text('Terminal',-161,21);text('Terminal',161,21)}
      if(variant==='square'){
        const col1=a===2?'#94a3b8':green,col2=a===1?'#94a3b8':blue,y=55,bot=-56;
        wire([p(-173,y),p(-128,y),p(-38,y)],col1,2.5,a===2?0:1);resistor(0,y,'12 ohms',col1);wire([p(38,y),p(128,y),p(173,y)],col1,2.5,a===2?0:1);
        zig(-128,y,-128,bot,col2);resistor(0,bot,'12 ohms',col2);zig(128,bot,128,y,col2);wire([p(-128,bot),p(-38,bot)],col2,2.5,a===1?0:.33);wire([p(38,bot),p(128,bot)],col2,2.5,a===1?0:.33);text('12 ohms',-128,-5,col2);text('12 ohms',128,-5,col2);for(const x of [-128,128])bead(p(x,y),ink,4);text('Direct route',0,103);text('Three in series',0,-90);
      }else if(variant==='three')parallel([65,0,-65],['2 ohms','3 ohms','6 ohms'],[1,.67,.33]);
      else if(variant==='split')parallel([53,-53],['1 ohm: '+[.75,1.5,3][a]+' A','3 ohms: '+[.25,.5,1][a]+' A'],[.75,.25]);
      else if(a===0)parallel([88,44,0,-44,-88],Array(5).fill('10 ohms'),Array(5).fill(.2));
      else{wire([p(-176,0),p(-150,0)],ink,2.5,1);for(let i=0;i<5;i++){const x=-120+60*i;zig(x-22,0,x+22,0,green);text('10 ohms',x,27,green);if(i<4)wire([p(x+22,0),p(x+38,0)],ink,2.5,1)}wire([p(142,0),p(176,0)],ink,2.5,1);text('Single current path',0,-38)}
    }else if(exp==='graph'){
      const origin=p(-122,-83),right=161,top=103;
      for(let xx=-122;xx<=right;xx+=32)line(p(xx,-83),p(xx,top),'#cbd5e177',.75);
      for(let yy=-83;yy<=top;yy+=28)line(p(-122,yy),p(right,yy),'#cbd5e177',.75);
      arrow(origin,p(right,-83),ink,2);arrow(origin,p(-122,top),ink,2);text('Voltage',124,-105);text('Current',-131,112);
      const voltage=[.35,.57,.77][a],x=-122+192*voltage;
      dashed([p(x,-83),p(x,96)],'#64748b',1.3);label('Same voltage',p(x,-105),'#64748b',p(x,-83));
      for(const [slope,col,name]of [[1.05,green,'R1'],[.68,blue,'R2'],[.40,red,'R3']]){
        const endX=Math.min(161,-122+165/slope),endY=-83+(endX+122)*slope;line(origin,p(endX,endY),col,3);const y=-83+(x+122)*slope;dashed([p(-122,y),p(x,y)],col+'99',1);bead(p(x,y),col,5);text(name,endX-12,endY+12,col);
      }
    }
  }
  return {update,draw};
}
root.P4FCBSEConcepts={create,refract,traceGlass,lensImage};
})(window);
