/* CBSE 10 magnetic effects: qualitative, formula-free, touch-orbit solution labs.
   World axes: right/east, up/north, out of the reference plane. */
(function (root) {
  'use strict';
  const TAU = Math.PI * 2;
  const V = (x=0,y=0,z=0) => [x,y,z];
  const add = (a,b) => a.map((v,i)=>v+b[i]);
  const mul = (a,k) => a.map(v=>v*k);
  const cross = (a,b)=>V(a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]);
  const norm = a=>Math.hypot(...a);
  const unit = a=>norm(a)>1e-9?mul(a,1/norm(a)):V();
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const mix=(a,b,t)=>add(mul(a,1-t),mul(b,t));
  const C={current:'#92400e',field:'#4338ca',field2:'#c2410c',force:'#be185d',net:'#0369a1',attract:'#15803d',repel:'#be123c',wire:'#dfaa76',muted:'#64748b',white:'#263449'};
  const mounted=new WeakMap();
  const PARTICLES={
    pair:{field:V(1),items:[{name:'Electron',q:-1,v:V(0,-1),p:V(-66),color:'#0369a1'},{name:'Positron',q:1,v:V(0,1),p:V(66),color:'#c2410c'}]},
    alphaOut:{field:V(-1),items:[{name:'Alpha particle',q:1,v:V(0,1),p:V(0,-36),color:'#a16207'}]},
    alphaDown:{field:V(1),items:[{name:'Alpha particle',q:1,v:V(0,-1),p:V(0,36),color:'#a16207'}]},
    positron:{field:V(1),items:[{name:'Positron',q:1,v:V(0,1),p:V(0,-36),color:'#c2410c'}]},
    electronCompass:{field:V(0,0,-1),items:[{name:'Electron',q:-1,v:V(1),p:V(-45,20),color:'#0369a1'}]},
    neutron:{field:V(1),items:[{name:'Neutron',q:0,v:V(0,1),p:V(-62,-36),color:'#64748b'},{name:'Proton',q:1,v:V(0,1),p:V(62,-36),color:'#c2410c'}]}
  };
  function particleForce(v,field,q){return mul(cross(v,field),q)}
  function forceText(f){
    if(norm(f)<.01)return 'No magnetic force';
    let i=f.reduce((best,v,i)=>Math.abs(v)>Math.abs(f[best])?i:best,0);
    return ['Force towards '+(f[0]>0?'the right':'the left'),'Force '+(f[1]>0?'upwards':'downwards'),'Force '+(f[2]>0?'out of':'into')+' the page'][i];
  }
  function init(container,config) {
    if(mounted.has(container))return mounted.get(container);
    const kind=config.kind;
    const state={yaw:.53,pitch:.30,zoom:1,spatial:true,run:false,time:0,reverse:!!config.reverse,fields:true,current:false,core:!!config.core,many:true,near:0,angle:90};
    const initial={...state};
    container.innerHTML='<div class="p4fm-stage"><canvas tabindex="0" aria-label="Interactive three-dimensional magnetic field diagram"></canvas></div><div class="p4fm-viewbar"><span class="p4fm-hint">Drag to rotate · Pinch to zoom</span><div class="p4fm-zoom" role="group" aria-label="Zoom controls"></div></div><div class="p4fm-legend"></div><div class="p4fm-controls" role="group" aria-label="Experiment controls"></div><div class="p4fm-result" aria-live="polite"></div>';
    const canvas=container.querySelector('canvas'),g=canvas.getContext('2d'),controls=container.querySelector('.p4fm-controls'),legend=container.querySelector('.p4fm-legend'),result=container.querySelector('.p4fm-result');
    if(!g){container.textContent='The interactive diagram is unavailable on this device.';return null}
    const labels=[];
    const legendItems=kind==='particle'?[[C.field,'Magnetic field'],[C.current,'Motion'],[C.force,'Force'],[C.attract,'Conventional current (optional)']]:
      kind==='parallel'?[[C.current,'Current'],[C.field,'Field due to AB'],[C.field2,'Field due to CD'],[C.net,'Resultant field']]:
      kind==='loopWire'?[[C.current,'Current'],[C.attract,'Attraction'],[C.repel,'Repulsion'],[C.net,'Resultant force']]:
      kind==='angle'?[[C.current,'Current'],[C.field,'Magnetic field'],[C.force,'Force']]:kind==='compare'?[[C.current,'Current'],[C.field,'Solenoid field'],[C.field2,'Straight wire field']]:[[C.current,'Current'],[C.field,'Magnetic field']];
    if(['magnet','earth','compass'].includes(kind))legendItems.shift();
    legendItems.forEach(([color,name])=>{let span=document.createElement('span'),dot=document.createElement('i');dot.style.background=color;span.append(dot,document.createTextNode(name));legend.append(span)});
    const solution=container.closest('.p4fm-explanation')||container;
    const primary=solution.querySelector('.p4fm-primary')||controls;
    const zoomTools=container.querySelector('.p4fm-zoom');
    function button(title,fn,toggle=false,group=controls,css='',accessible=title){
      const b=document.createElement('button');b.type='button';b.textContent=title;
      if(css)b.className=css;
      b.title=accessible;b.setAttribute('aria-label',accessible);
      if(toggle)b.setAttribute('aria-pressed','false');
      b.addEventListener('click',()=>{fn(b);update();request()});
      group.append(b);return b;
    }
    function range(title,lo,hi,val,change){const label=document.createElement('label'),s=document.createElement('input');label.textContent=title;s.type='range';s.min=lo;s.max=hi;s.value=val;s.setAttribute('aria-label',title);s.addEventListener('input',()=>{change(Number(s.value));update();request()});label.append(s);controls.append(label);return s;}
    const play=button('▶ Play',()=>{state.run=!state.run;prev=0},false,primary,'p4fm-play','Play simulation');
    const ranges=[];
    button('↻ Reset',()=>{Object.assign(state,initial);prev=0;for(const [el,key] of ranges)el.value=state[key]},false,primary,'p4fm-reset','Reset simulation');
    const view=button('3D',()=>{
      state.spatial=!state.spatial;
      state.yaw=state.spatial ? .53 : 0;state.pitch=state.spatial ? .30 : 0;
    },true,primary,'p4fm-3d','Toggle 3D view');
    const expand=button('⛶',()=>toggleFullscreen(),false,primary,'p4fm-full','Full screen simulation');
    // Keep zoom accessible to mouse, keyboard and IFP users without crowding the main toolbar.
    button('−',()=>state.zoom=clamp(state.zoom/1.2,.55,2.4),false,zoomTools,'','Zoom out');
    button('+',()=>state.zoom=clamp(state.zoom*1.2,.55,2.4),false,zoomTools,'','Zoom in');
    function isFull(){return document.fullscreenElement===solution||solution.classList.contains('p4fm-expanded')}
    function syncFullscreen(){
      const full=isFull();
      expand.innerHTML=full?'<span aria-hidden="true">↙</span><span class="p4fm-full-label">Exit</span>':'<span aria-hidden="true">⛶</span><span class="p4fm-full-label">Full screen</span>';
      const text=full?'Exit full screen':'Full screen simulation';
      expand.title=text;expand.setAttribute('aria-label',text);
      request();
    }
    function exitFullscreen(){
      if(document.fullscreenElement===solution)document.exitFullscreen?.().catch(()=>{});
      solution.classList.remove('p4fm-expanded');syncFullscreen();
    }
    async function toggleFullscreen(){
      if(isFull()){exitFullscreen();return}
      try{
        if(solution.requestFullscreen){
          await solution.requestFullscreen();
          if(!alive){if(document.fullscreenElement===solution)document.exitFullscreen?.().catch(()=>{});return}
          syncFullscreen();return;
        }
      }catch(_){}
      if(alive){solution.classList.add('p4fm-expanded');syncFullscreen()}
    }
    function onEscape(e){if(e.key==='Escape'&&solution.classList.contains('p4fm-expanded'))exitFullscreen()}
    document.addEventListener('fullscreenchange',syncFullscreen);
    document.addEventListener('keydown',onEscape);
    const reverseBtn=button(kind==='particle'||kind==='angle'?'Reverse magnetic field':kind==='parallel'?'Reverse current in CD':kind==='loopWire'?'Reverse current in XY':kind==='magnet'||kind==='compass'||kind==='earth'?'Reverse field direction':'Reverse current',()=>{state.reverse=!state.reverse;state.time=0},true);
    const fieldBtn=button('Hide field lines',()=>state.fields=!state.fields,true);
    if(kind==='loopWire')fieldBtn.hidden=true;
    if(kind==='earth')reverseBtn.hidden=true;
    let currentBtn,coreBtn,turnBtn;
    if(kind==='particle')currentBtn=button('Show conventional current',()=>state.current=!state.current,true);
    if(kind==='solenoid'){
      coreBtn=button('Insert soft iron core',()=>state.core=!state.core,true);
      if(config.strength)turnBtn=button('Fewer turns',()=>state.many=!state.many,true);
    }
    if(kind==='parallel')ranges.push([range('Move point P between wires',-35,35,0,v=>state.near=v),'near']);
    if(kind==='angle')ranges.push([range('Change direction of conductor',0,90,90,v=>state.angle=v),'angle']);
    function direction(){return state.reverse?-1:1}
    // The illustrated field strengths are relative and not calibrated measurements.
    function parallelResult(){let a=65/(65-state.near),b=65/(65+state.near),z=-a+b*direction();return {a,b,z}}
    function setControlText(button,text){button.textContent=text;button.title=text;button.setAttribute('aria-label',text)}
    function update(){
      play.textContent=state.run?'Ⅱ Pause':'▶ Play';
      play.title=state.run?'Pause simulation':'Play simulation';
      play.setAttribute('aria-label',play.title);
      view.setAttribute('aria-pressed',String(state.spatial));
      reverseBtn.setAttribute('aria-pressed',String(state.reverse!==initial.reverse));
      setControlText(fieldBtn,state.fields?'Hide field lines':'Show field lines');fieldBtn.setAttribute('aria-pressed',String(state.fields));
      if(currentBtn){setControlText(currentBtn,state.current?'Hide conventional current':'Show conventional current');currentBtn.setAttribute('aria-pressed',String(state.current))}
      if(coreBtn){setControlText(coreBtn,state.core?'Remove iron core':'Insert soft iron core');coreBtn.setAttribute('aria-pressed',String(state.core))}
      if(turnBtn){setControlText(turnBtn,state.many?'Fewer turns':'More turns');turnBtn.setAttribute('aria-pressed',String(!state.many))}
      let message='';
      if(kind==='parallel'){let {z}=parallelResult();message=Math.abs(z)<.001?'Equal and opposite fields cancel at P. The resultant magnetic field is zero.':state.reverse?'Both fields point into the paper and add together.':(z<0?'Into the paper: AB is nearer and its field is stronger.':'Out of the paper: CD is nearer and its field is stronger.')}
      else if(kind==='particle'){
        const p=PARTICLES[config.variant]||PARTICLES.positron;
        if(config.variant==='neutron')message='Neutron: no deflection. Proton: '+forceText(particleForce(p.items[1].v,mul(p.field,direction()),1)).toLowerCase()+'.';
        else if(config.variant==='pair')message='Both particles initially experience a force '+(state.reverse?'out of':'into')+' the paper.';
        else if(config.variant==='electronCompass')message=(state.reverse?'Upward':'Downward')+' magnetic field: the electron initially deflects '+(state.reverse?'north':'south')+'.';
        else message=forceText(particleForce(p.items[0].v,mul(p.field,direction()),p.items[0].q))+'.';
      } else if(kind==='loopWire')message=state.reverse?'AB repels XY more strongly than CD attracts it. XY moves away from AB.':'AB attracts XY more strongly than CD repels it. XY moves towards AB.';
      else if(kind==='wire'&&config.compass){let north=(config.point==='above')===state.reverse;message='The magnetic field '+(config.point==='above'?'above':'below')+' the wire points '+(north?'north':'south')+'.'}
      else if(kind==='wire')message='Magnetic field lines form circles around the wire. Reversing current reverses their direction.';
      else if(kind==='solenoid')message='The field inside a long solenoid is nearly uniform. '+(state.core?'The soft iron core strengthens it. ': '')+(config.strength?(state.many?'More turns packed together produce a stronger field.':'Fewer turns packed together produce a weaker field.'):'Reversing current exchanges its poles.');
      else if(kind==='loop')message='The magnetic field passes through the centre of the loop. Reversing current reverses the field.';
      else if(kind==='compare')message='Solenoid: nearly straight field lines inside. Straight wire: circular field lines around it.';
      else if(kind==='angle')message=state.angle===0?'No force: current is parallel to the field.':state.angle===90?'Maximum force: current is at right angles to the field.':'A force acts when the current crosses the magnetic field at an angle.';
      else if(kind==='magnet')message='Outside: north to south. Inside: south to north. Field lines form closed loops.';
      else if(kind==='earth')message='Earth’s magnetic field aligns a freely suspended magnetic needle roughly north–south.';
      else message='A compass needle has two poles and aligns with the magnetic field.';
      result.textContent=message;
    }
    let frame=0,prev=0,intersects=true,alive=true;
    const pointers=new Map();
    function request(){if(alive&&!frame&&intersects&&container.isConnected&&canvas.getClientRects().length)frame=root.requestAnimationFrame(draw)}
    canvas.addEventListener('pointerdown',e=>{canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,V(e.clientX,e.clientY));canvas.style.cursor='grabbing';request()});
    canvas.addEventListener('pointermove',e=>{
      if(!pointers.has(e.pointerId))return;
      let a=pointers.get(e.pointerId),b=V(e.clientX,e.clientY);
      if(pointers.size===2){let other=[...pointers].find(([id])=>id!==e.pointerId)[1];state.zoom=clamp(state.zoom*norm(add(b,mul(other,-1)))/Math.max(1,norm(add(a,mul(other,-1)))),.55,2.4)}
      else if(pointers.size===1){state.yaw+=(b[0]-a[0])*.012;state.pitch=clamp(state.pitch+(b[1]-a[1])*.012,-Math.PI/2+.01,Math.PI/2-.01);state.spatial=true;view.setAttribute('aria-pressed','true')}
      pointers.set(e.pointerId,b);request()
    });
    function release(e){pointers.delete(e.pointerId);if(!pointers.size)canvas.style.cursor='grab'}
    ['pointerup','pointercancel','lostpointercapture'].forEach(name=>canvas.addEventListener(name,release));
    canvas.addEventListener('wheel',e=>{e.preventDefault();state.zoom=clamp(state.zoom*Math.exp(-e.deltaY*.001),.55,2.4);request()},{passive:false});
    canvas.addEventListener('keydown',e=>{let key=e.key;if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','-','='].includes(key))return;e.preventDefault();if(key==='ArrowLeft'||key==='ArrowRight')state.yaw+=key==='ArrowLeft'?-.12:.12;else if(key==='ArrowUp'||key==='ArrowDown')state.pitch=clamp(state.pitch+(key==='ArrowUp'?-.12:.12),-1.56,1.56);else state.zoom=clamp(state.zoom*(key==='-'?.9:1.1),.55,2.4);if(key.startsWith('Arrow')){state.spatial=true;view.setAttribute('aria-pressed','true')}request()});
    const io=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{intersects=entries[0].isIntersecting;if(intersects){prev=0;request()}else if(frame){root.cancelAnimationFrame(frame);frame=0}}):null;
    io?.observe(canvas);
    const ro=typeof ResizeObserver==='function'?new ResizeObserver(request):null;ro?.observe(canvas);
    function destroy(){
      alive=false;if(frame)root.cancelAnimationFrame(frame);frame=0;
      io?.disconnect();ro?.disconnect();root.document.removeEventListener('visibilitychange',onVisibility);
      document.removeEventListener('fullscreenchange',syncFullscreen);document.removeEventListener('keydown',onEscape);
      exitFullscreen();if(primary!==controls)primary.replaceChildren();
      mounted.delete(container);
    }
    function onVisibility(){if(!root.document.hidden){prev=0;request()}}
    root.document.addEventListener('visibilitychange',onVisibility);
    function draw(ms){
      frame=0;if(!container.isConnected){destroy();return}if(!intersects||!canvas.getClientRects().length||document.hidden){prev=0;return}
      const w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(2,root.devicePixelRatio||1);
      if(w<2||h<2)return;
      if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)}
      g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);
      if(state.run&&prev)state.time+=Math.min(50,ms-prev)*.001;prev=ms;labels.length=0;
      const fitW=kind==='parallel'?405:385,fitH=kind==='parallel'?350:kind==='loopWire'?325:300;
      const s=Math.min(w/fitW,h/fitH)*state.zoom,sy=Math.sin(state.yaw),cy=Math.cos(state.yaw),sp=Math.sin(state.pitch),cp=Math.cos(state.pitch);
      const q=v=>{const [x,y,z]=v,X=x*cy+z*sy,Z=-x*sy+z*cy,Y=y*cp-Z*sp,D=y*sp+Z*cp;let k=600/(600-D);return [w/2+s*X*k,h/2-s*Y*k,D,k]};
      const line=(a,b,col,l=1)=>{let u=q(a),v=q(b);g.strokeStyle=col;g.lineWidth=l;g.lineCap='round';g.beginPath();g.moveTo(u[0],u[1]);g.lineTo(v[0],v[1]);g.stroke()};
      const path=(vs,col,l=1)=>{if(!vs.length)return;g.strokeStyle=col;g.lineWidth=l;g.lineJoin='round';g.lineCap='round';g.beginPath();vs.forEach((v,i)=>{const p=q(v);i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])});g.stroke()};
      function arrow(a,b,col,l=2){
        const u=q(a),v=q(b),dx=v[0]-u[0],dy=v[1]-u[1],len=Math.hypot(dx,dy);
        if(len<4){if(norm(add(b,mul(a,-1)))>10){g.strokeStyle=col;g.fillStyle=col;g.lineWidth=1.8;g.beginPath();g.arc(u[0],u[1],6,0,TAU);g.stroke();g.font='bold 12px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText(v[2]>u[2]?'•':'×',u[0],u[1]);g.textBaseline='alphabetic'}return}
        line(a,b,col,l);let ang=Math.atan2(dy,dx),head=Math.min(10,len*.48);g.fillStyle=col;g.beginPath();g.moveTo(v[0],v[1]);g.lineTo(v[0]-head*Math.cos(ang-.5),v[1]-head*Math.sin(ang-.5));g.lineTo(v[0]-head*Math.cos(ang+.5),v[1]-head*Math.sin(ang+.5));g.closePath();g.fill()
      }
      function label(text,v,col=C.white){labels.push([text,v,col])}
      function bead(v,col,r=6){
        const [x,y,,k]=q(v);r=clamp(r*k*state.zoom,2,28);let grad=g.createRadialGradient(x-r*.35,y-r*.4,0,x,y,r);grad.addColorStop(0,'#ffffff');grad.addColorStop(.35,col);grad.addColorStop(1,col+'88');g.beginPath();g.arc(x,y,r,0,TAU);g.fillStyle=grad;g.fill();
      }
      function conductor(a,b,dir=1){
        line(a,b,'#75491f',12);line(a,b,C.wire,8);
        const ordered=dir>0?[a,b]:[b,a];arrow(mix(...ordered,.28),mix(...ordered,.64),C.current,2.5);
        for(let i=0;i<3;i++)bead(mix(...ordered,(state.time*.35+i/3)%1),C.current,2.4)
      }
      function curve(fn,col,l=1,dir=1){
        const vs=Array.from({length:81},(_,i)=>fn(i/80*TAU));path(vs,col+'99',l);
        const t=(state.time*.7+1.05)%TAU;arrow(fn(t),fn(t+dir*.21),col,2);
      }
      function plane(){
        let vs=[V(-153,-101),V(153,-101),V(153,101),V(-153,101)];g.beginPath();vs.forEach((v,i)=>{let p=q(v);i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])});g.closePath();g.fillStyle='#e7eeff';g.fill();g.strokeStyle='#a3b3d0';g.lineWidth=1;g.stroke();
        for(let x=-150;x<=150;x+=30)line(V(x,-101),V(x,101),'#cbd5e1',.6);
        for(let y=-90;y<=90;y+=30)line(V(-153,y),V(153,y),'#cbd5e1',.6);
      }
      const dir=direction();
      function straight(y=0,z=0,len=150,currentDir=dir,fieldColor=C.field){
        if(state.fields)for(const x of [-len*.65,0,len*.65])for(const r of [28,52,76])curve(t=>V(x,y+r*Math.cos(t),z+r*Math.sin(t)),fieldColor,1.3,currentDir);
        conductor(V(-len,y,z),V(len,y,z),currentDir);
      }
      function fieldLoop(origin,len,r,az,col,fieldDir){
        const off=(x,rr)=>add(origin,V(x,rr*Math.cos(az),rr*Math.sin(az)));
        // closed illustrative loops: interior straight segment and return outside
        let v=[off(-len*.72,r*.17),off(len*.72,r*.17)];
        for(let j=0;j<=50;j++){let t=j/50*Math.PI;v.push(off(len*.72*Math.cos(t)+Math.sin(t)*0,r*.17+r*Math.sin(t)))}
        v.push(v[0]);path(v,col+'90',1.5);
        arrow(off(-len*.18*fieldDir,r*.17),off(len*.32*fieldDir,r*.17),col,2);
        const t=1.15;arrow(off(len*.72*Math.cos(t-fieldDir*.12),r*.17+r*Math.sin(t-fieldDir*.12)),off(len*.72*Math.cos(t+fieldDir*.12),r*.17+r*Math.sin(t+fieldDir*.12)),col,2)
      }
      function solenoid(origin=V(),len=205,r=36,turns=state.many?10:5,fieldDir=dir){
        const at=(x,y,z)=>add(origin,V(x,y,z));
        if(state.fields){for(const az of [0,Math.PI/2,Math.PI,Math.PI*1.5])fieldLoop(origin,len,69,az,C.field,fieldDir);
          for(const y of [-20,0,20])for(const z of [-15,15])arrow(at(-len*.6*fieldDir,y,z),at(len*.6*fieldDir,y,z),C.field,state.core||state.many?2.4:1.4)}
        if(state.core){line(at(-len*.46,0,0),at(len*.46,0,0),'#64748b',25);line(at(-len*.46,4,2),at(len*.46,4,2),'#a5b4c8',8)}
        const hel=t=>at(-len/2+len*t,r*Math.cos(t*TAU*turns),r*Math.sin(t*TAU*turns));
        path(Array.from({length:turns*38+1},(_,i)=>hel(i/(turns*38))),C.wire,4.5);
        for(let j=1;j<=3;j++){let t=(j/4+state.time*.05)%1;arrow(hel(t),hel(clamp(t+fieldDir*.024,0,1)),C.current,2.4)}
        label(fieldDir>0?'S':'N',at(-len*.52,-r-12,0),fieldDir>0?C.field:C.repel);label(fieldDir>0?'N':'S',at(len*.52,-r-12,0),fieldDir>0?C.repel:C.field);
      }
      function bar(origin=V(),len=138,fieldDir=dir){
        if(state.fields)for(const az of [0,Math.PI/2,Math.PI,Math.PI*1.5])for(const r of [50,85])fieldLoop(origin,len*1.25,r,az,C.field,fieldDir);
        let ends=[add(origin,V(-len/2)),origin,add(origin,V(len/2))];
        line(ends[0],ends[1],fieldDir>0?'#4766b8':'#d34450',24);line(ends[1],ends[2],fieldDir>0?'#d34450':'#4766b8',24);
        line(add(ends[0],V(0,6,3)),add(ends[2],V(0,6,3)),'#ffffff55',3);
        label(fieldDir>0?'S':'N',add(origin,V(-len*.35,20)),C.white);label(fieldDir>0?'N':'S',add(origin,V(len*.35,20)),C.white);
        if(state.fields)arrow(add(origin,V(-len*.28*fieldDir,0,16)),add(origin,V(len*.28*fieldDir,0,16)),C.field,2.5);
      }
      function uniform(B){
        if(!state.fields)return;const u=unit(B);
        if(Math.abs(u[2])>.5){for(let x=-120;x<=120;x+=40)for(let y=-80;y<=80;y+=40)arrow(V(x,y,-35*u[2]),V(x,y,35*u[2]),C.field,1.5)}
        else{for(let i=-80;i<=80;i+=40){let off=V(-u[1]*i,u[0]*i,0);arrow(add(off,mul(u,-145)),add(off,mul(u,145)),C.field,1.7)}}
      }
      if(kind==='wire'){
        straight();
        if(config.compass){let z=config.point==='above'?66:-66;const at=V(0,0,z),f=mul(cross(V(dir),V(0,0,z)),.95);bead(at,C.white,5);arrow(at,add(at,f),C.net,4);label(config.point==='above'?'Above wire':'Below wire',add(at,V(0,18,0)));label('East',V(159,0,0));label('West',V(-159,0,0));label('North',V(0,98,0));label('South',V(0,-98,0))}
      }else if(kind==='solenoid')solenoid();
      else if(kind==='magnet')bar();
      else if(kind==='compare'){solenoid(V(0,66,0),150,24,7,dir);straight(-68,0,130,dir,C.field2);label('Solenoid',V(0,110));label('Straight conductor',V(0,-118))}
      else if(kind==='loop'){
        const r=70,at=t=>V(0,r*Math.cos(t),r*Math.sin(t)),fd=-dir;
        if(state.fields){for(const az of [0,Math.PI/2,Math.PI,Math.PI*1.5])fieldLoop(V(),142,92,az,C.field,fd);
          arrow(V(100*-fd),V(104*fd),C.field,3);for(const t of [0,Math.PI])for(const rr of [12,24])curve(a=>V(rr*Math.cos(a),(r+rr*Math.sin(a))*Math.cos(t),(r+rr*Math.sin(a))*Math.sin(t)),C.field,1.3,-fd)}
        path(Array.from({length:97},(_,i)=>at(i/96*TAU)),C.wire,7);
        for(let i=0;i<3;i++){let t=state.time*.9+i*TAU/3;arrow(at(t),at(t+fd*.35),C.current,3)}
        label('N',V(fd*114,18));label('S',V(-fd*114,18));
      }else if(kind==='parallel'){
        straight(65,0,148,1,C.field);straight(-65,0,148,dir,C.field2);
        label('A',V(-162,65));label('B',V(162,65));label('C',V(-162,-65));label('D',V(162,-65));
        const p=V(0,state.near),{a,b,z}=parallelResult();bead(p,C.white,5);label('P',add(p,V(0,15)));
        arrow(p,add(p,V(0,0,-34*a)),C.field,4);arrow(p,add(p,V(0,0,34*b*dir)),C.field2,4);
        if(Math.abs(z)>.001)arrow(add(p,V(28,0,0)),add(p,V(28,0,clamp(z*34,-100,100))),C.net,4);
        else label('Fields cancel',V(0,state.near-23),C.net);
      }else if(kind==='loopWire'){
        let wx=-133+dir*Math.sin((state.time%2.8)/2.8*Math.PI)*12;
        conductor(V(wx,-100),V(wx,100),dir);
        const pts=[V(-65,-63),V(-65,63),V(80,63),V(80,-63)];
        for(let i=0;i<4;i++)conductor(pts[i],pts[(i+1)%4],1);
        [['A',V(-78,-75)],['B',V(-78,75)],['C',V(92,75)],['D',V(92,-75)],['X',V(wx,115)],['Y',V(wx,-115)]].forEach(([a,b])=>label(a,b));
        arrow(V(wx,15),V(wx+dir*53,15),dir>0?C.attract:C.repel,4);
        arrow(V(wx,-14),V(wx-dir*22,-14),dir>0?C.repel:C.attract,3);
        arrow(V(wx,-44),V(wx+dir*31,-44),C.net,4);
      }else if(kind==='particle'){
        plane();let data=PARTICLES[config.variant]||PARTICLES.positron,B=mul(data.field,dir);uniform(B);
        for(const obj of data.items){
          const f=particleForce(obj.v,B,obj.q),R=78,t=state.time%4.3/4.3*1.35;
          const at=k=>obj.q?add(obj.p,add(mul(obj.v,R*Math.sin(k)),mul(f,R*(1-Math.cos(k))))):add(obj.p,mul(obj.v,R*k));
          const velocity=obj.q?add(mul(obj.v,Math.cos(t)),mul(f,Math.sin(t))):obj.v;
          const p=at(t);path(Array.from({length:40},(_,i)=>at(i/39*t)),obj.color,2.5);bead(p,obj.color,9);
          arrow(p,add(p,mul(velocity,42)),C.current,3);
          if(obj.q)arrow(p,add(p,mul(particleForce(velocity,B,obj.q),50)),C.force,3.7);
          if(state.current&&obj.q)arrow(add(p,V(13,0,0)),add(add(p,V(13,0,0)),mul(velocity,42*obj.q)),C.attract,2.5);
          label(obj.name,add(p,V(0,19,0)),obj.color);
        }
        if(config.variant==='electronCompass'){label('East',V(145,-110));label('North',V(0,112));label('South',V(0,-112))}
      }else if(kind==='angle'){
        plane();let B=V(dir);uniform(B);let a=state.angle*Math.PI/180,v=V(Math.cos(a),Math.sin(a));conductor(mul(v,-86),mul(v,86),1);let f=particleForce(v,B,1);if(norm(f)>.01)arrow(V(),mul(f,85),C.force,4)
      }else if(kind==='compass'){
        uniform(V(dir));let a=dir>0?0:Math.PI;const vec=V(Math.cos(a),Math.sin(a));bead(V(),C.white,28);line(V(),mul(vec,44),'#e04d58',8);line(V(),mul(vec,-44),'#5279d5',8);bead(V(),C.white,4);label('N',mul(vec,57));label('S',mul(vec,-57));
      }else if(kind==='earth'){
        if(state.fields)for(let az of [0,Math.PI/2,Math.PI,Math.PI*1.5])for(let r of [54,96])fieldLoop(V(),125,r,az,C.field,-dir);
        bead(V(),'#287e98',58);for(const k of [-.6,-.3,0,.3,.6])path(Array.from({length:65},(_,i)=>V(k*55,Math.sqrt(1-k*k)*55*Math.cos(i/64*TAU),Math.sqrt(1-k*k)*55*Math.sin(i/64*TAU))),'#a8e0de55',1);
        label('Geographic north',V(93,16));label('Geographic south',V(-93,-16));const p=V(0,76,0);line(p,add(p,V(dir*22)),'#d34450',6);line(p,add(p,V(-dir*22)),'#5279d5',6);label('Magnetic needle',V(0,96));
      }
      g.font='600 12px system-ui';g.textAlign='center';g.textBaseline='middle';
      for(const [t,v,col] of labels){const p=q(v);if(p[0]<-20||p[0]>w+20||p[1]<-10||p[1]>h+10)continue;const half=Math.min(w/2-4,g.measureText(t).width/2+4),x=clamp(p[0],half,w-half),y=clamp(p[1],9,h-9);g.lineWidth=3;g.strokeStyle='#ffffff';g.strokeText(t,x,y);g.fillStyle=col;g.fillText(t,x,y)}
      if(state.run)request()
    }
    const api={request,destroy,state};mounted.set(container,api);update();syncFullscreen();return api;
  }
  const styleId='p4f-magnetic-pyq-styles';
  function styles(){
    if(document.getElementById(styleId))return;
    const s=document.createElement('style');s.id=styleId;s.textContent=`
      /* Same compact worksheet shell and violet toolbar as the Grade 9 vector solutions. */
      #panel-pyq .p4fm-card{min-width:0;width:100%;max-width:none!important;box-sizing:border-box;margin-inline:0!important;padding:8px 10px!important;gap:5px!important;--p4fm-accent:#6d28d9}
      #panel-pyq .p4fm-card [hidden]{display:none!important}
      #panel-pyq .p4fm-card .mcq-card-top>div:nth-child(2){min-width:0}
      #panel-pyq .p4fm-card .p4fm-question-tap{position:relative;padding-right:18px;cursor:pointer;outline-offset:3px;touch-action:manipulation}
      .p4fm-reveal{position:absolute;right:0;top:0;font-size:24px;line-height:1.1;color:var(--p4fm-accent,#7c3aed)}
      #panel-pyq .p4fm-card .options{gap:5px!important;margin:0!important}
      #panel-pyq .p4fm-card .option{min-width:0;box-sizing:border-box;align-items:center;padding:5px 8px!important;min-height:34px;border-radius:8px;overflow-wrap:anywhere}
      #panel-pyq .p4fm-explanation{width:100%;max-width:none!important;min-width:0;box-sizing:border-box;line-height:1.65;font-size:calc(14px * var(--qfs,1));color:var(--text,#253044);white-space:normal!important;overflow-wrap:break-word!important;text-align:left!important;margin:0!important;padding:0!important;border:0!important;background:transparent!important;box-shadow:none!important}
      .p4fm-toolbar{display:flex;align-items:center;gap:6px;min-width:0;margin:0 0 10px}
      .p4fm-number{display:grid;place-items:center;flex:0 0 29px;width:29px;height:29px;border-radius:50%;background:var(--p4fm-accent,#6d28d9);color:#fff;font:700 13px/1 system-ui}
      .p4fm-title{color:var(--text,#253044);font-weight:650;font-size:13px}
      .p4fm-primary{display:flex;align-items:center;justify-content:flex-end;gap:5px;margin-left:auto;min-width:0}
      .p4fm-toolbar button{display:grid;place-items:center;white-space:nowrap;border:0;border-radius:6px;min-height:31px;padding:5px 8px;color:#fff;background:linear-gradient(145deg,#8152d8,#6234b5);box-shadow:0 2px 0 #47248c;font:650 12px/1.15 system-ui,sans-serif;cursor:pointer;touch-action:manipulation}
      .p4fm-toolbar button[aria-pressed=true]{background:#47248c;box-shadow:inset 0 0 0 2px #c4b5fd}
      .p4fm-toolbar .p4fm-close{flex:0 0 31px;width:31px;height:31px;margin-left:0;padding:0;font-size:23px}
      .p4fm-toolbar .p4fm-title+.p4fm-close{margin-left:auto}
      .p4fm-toolbar .p4fm-full{display:inline-flex;align-items:center;justify-content:center;gap:4px;min-width:32px;font-size:12px}.p4fm-full>span:first-child{font-size:17px}
      .p4fm-solution-grid{display:grid;min-width:0;gap:12px;align-items:start}
      .p4fm-written{min-width:0;color:var(--text,#253044);padding:6px 2px}
      .p4fm-answer{font-weight:750;font-size:calc(16px*var(--qfs,1));color:var(--p4fm-accent,#6d28d9);margin-bottom:7px}
      .p4fm-written p{font-size:calc(15px*var(--qfs,1));line-height:1.72;margin:0 0 8px;text-wrap:pretty}
      .p4fm-feedback{font-size:12px;line-height:1.4;font-weight:700;color:#b91c1c;margin:0 0 5px}
      .p4fm-feedback.is-correct{color:#15803d}
      .p4fm-paper{display:flex;gap:6px;flex-wrap:wrap;color:var(--text-muted,#64748b);font-size:11px}
      .p4fm-paper span{padding:2px 6px;border:1px solid var(--card-border,#e2e8f0);border-radius:5px}
      .p4fm-lab{min-width:0;max-width:100%;box-sizing:border-box}
      .p4fm-stage{position:relative;background:#fff;border:1px solid #ded9ed;border-radius:10px;overflow:hidden}
      .p4fm-stage canvas{width:100%;height:clamp(230px,34vh,350px);display:block;touch-action:none;cursor:grab;outline-offset:-3px}
      .p4fm-stage canvas:active{cursor:grabbing}
      .p4fm-viewbar{display:flex;justify-content:space-between;align-items:center;gap:6px;margin:3px 0 4px}
      .p4fm-hint{font-size:11px;line-height:1.35;color:var(--text-muted,#64748b)}
      .p4fm-zoom{display:flex;gap:3px;align-items:center;flex:none}
      .p4fm-zoom button{display:grid;place-items:center;width:30px;height:29px;border:1px solid #b9a3e5;border-radius:6px;background:var(--card-bg,#fff);color:var(--text,#253044);font:650 18px/1 system-ui;cursor:pointer}
      .p4fm-legend{display:flex;justify-content:center;align-items:center;flex-wrap:wrap;gap:5px 12px;margin:6px 0 8px}
      .p4fm-legend span{display:inline-flex;align-items:center;gap:5px;font-size:11px;line-height:1.4}
      .p4fm-legend i{width:9px;height:9px;border-radius:50%;flex:none;display:block;box-shadow:0 0 0 1px #fff8}
      .p4fm-controls{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(125px,100%),1fr));gap:6px;align-items:stretch;margin:8px 0}
      .p4fm-controls button{display:grid;place-items:center;min-height:34px;font:600 11.5px/1.35 system-ui,sans-serif;border:1px solid #b9a3e5;border-radius:7px;padding:6px 7px;background:var(--card-bg,#fff);color:var(--text,#253044);text-align:center;cursor:pointer;touch-action:manipulation}
      .p4fm-controls button[aria-pressed=true]{background:#ede9fe;color:#5425aa;border-color:#8b5cf6}
      .p4fm-controls label{grid-column:1/-1;display:flex;align-items:center;gap:8px;font-size:12px}
      .p4fm-controls input{flex:1;min-width:65px;accent-color:#7c3aed}
      .p4fm-result{padding:7px 9px;border-radius:7px;border:1px solid #d8cef0;background:var(--sbg-desc,#f5f1ff);font-size:12px;font-weight:650;line-height:1.45;text-align:center}
      .p4fm-toolbar button:focus-visible,.p4fm-controls button:focus-visible,.p4fm-zoom button:focus-visible,.p4fm-question-tap:focus-visible{outline:2px solid #8b5cf6;outline-offset:2px}
      @media(min-width:850px){
        .p4fm-solution-grid.has-lab{grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:18px;align-items:center}
        .p4fm-written{padding:7px 8px}
      }
      @media(max-width:520px){
        #panel-pyq .p4fm-card{padding:7px 8px!important}
        .p4fm-toolbar{gap:4px;margin-bottom:7px}
        .p4fm-toolbar .p4fm-number{flex-basis:27px;width:27px;height:27px;font-size:12px}
        .p4fm-toolbar .p4fm-title{display:none}
        .p4fm-primary{gap:4px}
        .p4fm-toolbar button{min-height:33px;padding:5px 7px}
        .p4fm-toolbar .p4fm-close{flex-basis:32px;height:33px;width:32px}
        .p4fm-toolbar .p4fm-full{width:32px;padding:0}.p4fm-full-label{display:none}
        .p4fm-solution-grid{gap:6px}
        .p4fm-written{padding:2px 0}
        .p4fm-written p{font-size:calc(14px*var(--qfs,1));line-height:1.65}
        .p4fm-stage canvas{height:clamp(235px,67vw,305px)}
        .p4fm-controls button,.p4fm-zoom button{min-height:36px}
      }
      @media(max-width:320px){
        .p4fm-primary{gap:3px}.p4fm-toolbar button{font-size:11px;padding:5px}
        .p4fm-toolbar .p4fm-number{flex-basis:25px;width:25px;height:25px}
        .p4fm-toolbar .p4fm-close,.p4fm-toolbar .p4fm-full{width:28px;flex-basis:28px}
      }
      #panel-pyq .p4fm-explanation:is(:fullscreen,.p4fm-expanded){box-sizing:border-box;background:var(--card-bg,#fff)!important;color:var(--text,#253044);padding:10px!important;display:flex!important;flex-direction:column;overflow:auto;min-height:100%;height:100%;width:100%;z-index:99999}
      .p4fm-explanation.p4fm-expanded{position:fixed;inset:0;z-index:99999}
      .p4fm-explanation:is(:fullscreen,.p4fm-expanded) .p4fm-solution-grid{display:flex;flex:1;min-height:0;flex-direction:column}
      .p4fm-explanation:is(:fullscreen,.p4fm-expanded) .p4fm-written{display:none}
      .p4fm-explanation:is(:fullscreen,.p4fm-expanded) .p4fm-lab{display:flex;flex:1;flex-direction:column;min-height:0;width:100%}
      .p4fm-explanation:is(:fullscreen,.p4fm-expanded) .p4fm-stage{flex:1;min-height:170px}
      .p4fm-explanation:is(:fullscreen,.p4fm-expanded) .p4fm-stage canvas{height:100%;min-height:170px}
    `;document.head.append(s);
  }
  function mount(container,config){styles();return init(container,config)}
  root.P4FMagneticPYQLab={mount,styles,unmount:container=>mounted.get(container)?.destroy(),particleForce,forceText,PARTICLES};
})(window);
