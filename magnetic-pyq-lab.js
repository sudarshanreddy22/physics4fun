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
  // Qualitative long-solenoid model; no calibrated field values or material model are implied.
  function solenoidStrength(state){
    if(!state.energized)return 0;
    if(state.turnLevel!=null&&state.currentLevel!=null)return 1+state.turnLevel+state.currentLevel+(state.core?2:0);
    return clamp(Math.round((state.turnLevel==null?(state.many?1:.55):[.45,.72,1][state.turnLevel])*(state.currentLevel==null?(state.currentHigh?1:.55):[.42,.72,1][state.currentLevel])*(state.core?1.65:1)*3),1,5);
  }
  function solenoidPoles(state){
    if(!state.energized)return {left:'',right:''};
    return state.reverse?{left:'North',right:'South'}:{left:'South',right:'North'};
  }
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
    const kind=config.kind, supplemental=!!config.experiment;
    const state={rule:false,yaw:.53,pitch:.30,zoom:1,spatial:true,run:false,time:0,reverse:!!config.reverse,fields:true,current:false,core:!!config.core,many:true,energized:true,currentHigh:true,currentLevel:1,turnLevel:1,fieldMode:0,wide:false,inside:false,parallelMotion:false,particleSpeed:1,trail:true,setting:config.setting??(config.experiment==='mirror'?2:0),setting2:config.setting2??0,step:config.step??0,choice:-1,factorL:config.factorL??1,factorA:config.factorA??1,probeAbove:config.point==='above',near:0,angle:90};
    if(supplemental){state.spatial=!!config.spatial;state.yaw=state.spatial?.32:0;state.pitch=state.spatial?.18:0;}
    if(config.experiment==='pupil')state.pupilVisual=state.setting;
    const initial={...state};
    container.innerHTML='<div class="p4fm-stage"><canvas tabindex="0" aria-label="Interactive physics simulation"></canvas></div><div class="p4fm-viewbar"><span class="p4fm-hint">Drag to rotate · Pinch to zoom</span><div class="p4fm-zoom" role="group" aria-label="Zoom controls"></div></div><div class="p4fm-legend"></div><div class="p4fm-controls" role="group" aria-label="Experiment controls"></div><div class="p4fm-result" aria-live="polite"></div>';
    const canvas=container.querySelector('canvas'),g=canvas.getContext('2d'),controls=container.querySelector('.p4fm-controls'),legend=container.querySelector('.p4fm-legend'),result=container.querySelector('.p4fm-result');
    if(!g){container.textContent='The interactive diagram is unavailable on this device.';return null}
    const labels=[];
    const legendItems=supplemental?[]:kind==='solenoid'?[[C.current,'Conventional current'],[C.field,'Field inside'],['#0891b2','Field outside']]:kind==='particle'?[[C.field,'Magnetic field'],[C.current,'Motion'],[C.force,'Force'],[C.attract,'Conventional current (optional)']]:
      kind==='parallel'?[[C.current,'Current'],[C.field,'Field due to AB'],[C.field2,'Field due to CD'],[C.net,'Resultant field']]:
      kind==='loopWire'?[[C.current,'Current'],[C.attract,'Attraction'],[C.repel,'Repulsion'],[C.net,'Resultant force']]:
      kind==='angle'?[[C.current,'Current'],[C.field,'Magnetic field'],[C.force,'Force']]:kind==='compare'?[[C.current,'Current'],[C.field,'Solenoid field'],[C.field2,'Straight wire field']]:[[C.current,'Current'],[C.field,'Magnetic field']];
    if(kind==='magnet')legendItems.splice(0,legendItems.length,[C.field,'Field inside'],['#0891b2','Field outside']);else if(['earth','compass'].includes(kind))legendItems.shift();
    legendItems.forEach(([color,name])=>{let span=document.createElement('span'),dot=document.createElement('i');dot.style.background=color;span.append(dot,document.createTextNode(name));legend.append(span)});
    const solution=container.closest('.p4fm-explanation')||container;
    const primary=solution.querySelector('.p4fm-primary')||controls;
    const zoomTools=primary;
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
    const reset=button('↻ Reset',()=>{Object.assign(state,initial);prev=0;for(const [el,key] of ranges)el.value=state[key]},false,primary,'p4fm-reset','Reset simulation');
    reset.innerHTML='<span aria-hidden="true">↻</span><span class="p4fm-control-label"> Reset</span>';
    const view=button('3D',()=>{
      state.spatial=!state.spatial;
      state.yaw=state.spatial ? .53 : 0;state.pitch=state.spatial ? .30 : 0;
    },true,primary,'p4fm-3d','Toggle 3D view');
    const expand=button('⛶',()=>toggleFullscreen(),false,primary,'p4fm-full','Full screen simulation');
    // Keep zoom accessible to mouse, keyboard and IFP users without crowding the main toolbar.
    button('−',()=>state.zoom=clamp(state.zoom/1.2,.55,2.4),false,zoomTools,'p4fm-zoom-top','Zoom out');
    button('+',()=>state.zoom=clamp(state.zoom*1.2,.55,2.4),false,zoomTools,'p4fm-zoom-top','Zoom in');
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
    const reverseBtn=supplemental?null:button(kind==='particle'||kind==='angle'?'Reverse magnetic field':kind==='parallel'?'Reverse current in CD':kind==='loopWire'?'Reverse current in XY':kind==='magnet'||kind==='compass'||kind==='earth'?'Reverse field direction':'Reverse current',()=>{state.reverse=!state.reverse;state.time=0},true);
    const fieldBtn=supplemental?null:button('Hide field lines',()=>state.fields=!state.fields,true);
    if(kind==='loopWire')fieldBtn.hidden=true;
    if(kind==='earth')reverseBtn.hidden=true;
    let currentBtn,coreBtn,turnBtn,powerBtn,strengthBtn,radiusBtn,insideBtn,probeBtn,modeBtn,motionBtn,speedBtn,trailBtn,pointBtn,angleBtn,handBtn;
    if(kind==='particle'){
      currentBtn=button('Show conventional current',()=>state.current=!state.current,true);
      motionBtn=button('Motion: Across field',()=>{state.parallelMotion=!state.parallelMotion;state.time=0},true);
      speedBtn=button('Speed: Medium',()=>{state.particleSpeed=(state.particleSpeed+1)%3;state.time=0});
      trailBtn=button('Hide path',()=>state.trail=!state.trail,true);
    }
    if(kind==='solenoid'){
      powerBtn=button('Switch off',()=>{state.energized=!state.energized;state.time=0},true);
      coreBtn=button('Core: Air',()=>state.core=!state.core,true);
      strengthBtn=button('Current: Medium',()=>state.currentLevel=(state.currentLevel+1)%3);
      turnBtn=button('Turns: Medium',()=>state.turnLevel=(state.turnLevel+1)%3);
      insideBtn=button('See inside',()=>state.inside=!state.inside,true);
      if(config.strength)radiusBtn=button('Coil: Narrow',()=>state.wide=!state.wide,true);
    }
    if(kind==='solenoid'||kind==='magnet'){
      fieldBtn.hidden=true;
      modeBtn=button('Field: All',()=>state.fieldMode=(state.fieldMode+1)%4);
      if(kind==='magnet')insideBtn=button('See inside',()=>state.inside=!state.inside,true);
    }
    if(kind==='wire'&&config.probe)probeBtn=button('Point: Below wire',()=>state.probeAbove=!state.probeAbove,true);
    if(kind==='parallel')pointBtn=button('Point: Centre',()=>state.near=state.near===0?35:state.near===35?-35:0);
    if(kind==='angle')angleBtn=button('Direction: Across field',()=>state.angle=state.angle===90?0:state.angle===0?45:90);
    if(kind==='particle'||kind==='angle')handBtn=button('Show hand rule',()=>{state.rule=!state.rule;if(state.rule){state.spatial=true;state.yaw=.65;state.pitch=.42}},true);
    const extra=supplemental?root.P4FCBSEConcepts?.create(config,state,button,controls,legend,result):null;
    if(supplemental&&!extra){container.textContent='Concept simulation unavailable. The written solution remains available.';if(primary!==controls)primary.replaceChildren();document.removeEventListener('fullscreenchange',syncFullscreen);document.removeEventListener('keydown',onEscape);return null;}
    function direction(){return state.reverse?-1:1}
    // The illustrated field strengths are relative and not calibrated measurements.
    function parallelResult(){let a=65/(65-state.near),b=65/(65+state.near),z=-a+b*direction();return {a,b,z}}
    function setControlText(button,text){button.textContent=text;button.title=text;button.setAttribute('aria-label',text)}
    function update(){
      play.innerHTML=state.run?'<span aria-hidden="true">Ⅱ</span><span class="p4fm-control-label"> Pause</span>':'<span aria-hidden="true">▶</span><span class="p4fm-control-label"> Play</span>';
      play.title=state.run?'Pause simulation':'Play simulation';
      play.setAttribute('aria-label',play.title);
      view.setAttribute('aria-pressed',String(state.spatial));
      if(reverseBtn)reverseBtn.setAttribute('aria-pressed',String(state.reverse!==initial.reverse));
      if(fieldBtn){setControlText(fieldBtn,state.fields?'Hide field lines':'Show field lines');fieldBtn.setAttribute('aria-pressed',String(state.fields))}
      if(currentBtn){setControlText(currentBtn,state.current?'Hide conventional current':'Show conventional current');currentBtn.setAttribute('aria-pressed',String(state.current))}
      if(coreBtn){setControlText(coreBtn,state.core?'Core: Soft iron':'Core: Air');coreBtn.setAttribute('aria-pressed',String(state.core))}
      if(turnBtn)setControlText(turnBtn,'Turns: '+['Fewer','Medium','More'][state.turnLevel]);
      if(powerBtn){setControlText(powerBtn,state.energized?'Switch off':'Switch on');powerBtn.setAttribute('aria-pressed',String(state.energized))}
      if(strengthBtn)setControlText(strengthBtn,'Current: '+['Weak','Medium','Strong'][state.currentLevel]);
      if(radiusBtn){setControlText(radiusBtn,state.wide?'Coil: Wide':'Coil: Narrow');radiusBtn.setAttribute('aria-pressed',String(state.wide))}
      if(insideBtn){setControlText(insideBtn,state.inside?'Solid view':'See inside');insideBtn.setAttribute('aria-pressed',String(state.inside))}
      if(modeBtn)setControlText(modeBtn,'Field: '+['All','Inside','Outside','Hidden'][state.fieldMode]);
      if(motionBtn)setControlText(motionBtn,'Motion: '+(state.parallelMotion?'Along field':'Across field'));
      if(speedBtn)setControlText(speedBtn,'Speed: '+['Slow','Medium','Fast'][state.particleSpeed]);
      if(trailBtn)setControlText(trailBtn,state.trail?'Hide path':'Show path');
      if(pointBtn)setControlText(pointBtn,'Point: '+(state.near===0?'Centre':state.near>0?'Near AB':'Near CD'));
      if(handBtn){setControlText(handBtn,state.rule?'Show field diagram':'Show hand rule');handBtn.setAttribute('aria-pressed',String(state.rule))}
      if(angleBtn)setControlText(angleBtn,'Direction: '+(state.angle===90?'Across field':state.angle===0?'Along field':'Slanted'));
      if(supplemental){extra.update();return}
      if(probeBtn){setControlText(probeBtn,state.probeAbove?'Point: Above wire':'Point: Below wire');probeBtn.setAttribute('aria-pressed',String(state.probeAbove))}
      let message='';
      if(kind==='parallel'){let {z}=parallelResult();message=Math.abs(z)<.001?'Equal and opposite fields cancel at P. The resultant magnetic field is zero.':state.reverse?'Both fields point into the paper and add together.':(z<0?'Into the paper: AB is nearer and its field is stronger.':'Out of the paper: CD is nearer and its field is stronger.')}
      else if(kind==='particle'){
        const p=PARTICLES[config.variant]||PARTICLES.positron;
        if(state.parallelMotion)message='Motion along the field: there is no magnetic force or deflection.';
        else if(config.variant==='neutron')message='Neutron: no deflection. Proton: '+forceText(particleForce(p.items[1].v,mul(p.field,direction()),1)).toLowerCase()+'.';
        else if(config.variant==='pair')message='Both particles initially experience a force '+(state.reverse?'out of':'into')+' the paper.';
        else if(config.variant==='electronCompass')message=(state.reverse?'Upward':'Downward')+' magnetic field: the electron initially deflects '+(state.reverse?'north':'south')+'.';
        else message=forceText(particleForce(p.items[0].v,mul(p.field,direction()),p.items[0].q))+'.';
      } else if(kind==='loopWire')message=state.reverse?'AB repels XY more strongly than CD attracts it. XY moves away from AB.':'AB attracts XY more strongly than CD repels it. XY moves towards AB.';
      else if(kind==='wire'&&config.compass){let north=state.probeAbove===state.reverse;message='The magnetic field '+(state.probeAbove?'above':'below')+' the wire points '+(north?'north':'south')+'.'}
      else if(kind==='wire')message='Magnetic field lines form circles around the wire. Reversing current reverses their direction.';
      else if(kind==='solenoid'){
        const poles=solenoidPoles(state),strength=solenoidStrength(state);
        const strengthLabel=['Off','Very weak','Weak','Moderate','Strong','Very strong','Stronger','Strongest'][strength];
        if(!state.energized)message='Current is off. The solenoid produces no magnetic field.';
        else if(config.strength)message=poles.left+' pole on the left; '+poles.right.toLowerCase()+' on the right. More turns, stronger current or soft iron increase field strength. Width alone has little effect for an ideal long coil.';
        else message=poles.left+' pole on the left; '+poles.right.toLowerCase()+' pole on the right. Inside, the field points from south to north. '+(state.core?'The soft iron core makes it an electromagnet.':'Insert the soft iron core to make a stronger electromagnet.');
        result.innerHTML='<div class="p4fm-strength-head"><span>Relative field strength</span><strong>'+strengthLabel+'</strong></div><div class="p4fm-strength-meter" aria-label="Relative field strength: '+strengthLabel+'">'+Array.from({length:7},(_,i)=>'<span class="'+(i<strength?'active':'')+'"></span>').join('')+'</div><div class="p4fm-solenoid-message">'+message+'</div>';
        return;
      }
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
      const elapsed=prev?Math.max(0,Math.min(50,ms-prev)):16;
      if(state.run&&prev)state.time+=elapsed*.001;prev=ms;labels.length=0;
      let transitioning=false;
      if(config.experiment==='pupil'){
        const diff=state.setting-state.pupilVisual;transitioning=Math.abs(diff)>.006;
        state.pupilVisual=transitioning?state.pupilVisual+diff*(1-Math.exp(-elapsed/85)):state.setting;
      }
      // A quiet, high-contrast stage; transparent glass and white rays remain visible.
      if(!extra?.dark){
        const bg=g.createLinearGradient(0,0,0,h);bg.addColorStop(0,'#ffffff');bg.addColorStop(1,'#edf3f8');g.fillStyle=bg;g.fillRect(0,0,w,h);
      }
      const fitW=config.experiment==='pupil'&&!state.inside?370:supplemental?390:kind==='solenoid'?360:kind==='compare'?400:kind==='parallel'?405:385,fitH=supplemental?265:kind==='solenoid'?270:kind==='compare'?345:kind==='parallel'?350:kind==='loopWire'?325:300;
      const s=Math.min(w/fitW,h/fitH)*state.zoom,sy=Math.sin(state.yaw),cy=Math.cos(state.yaw),sp=Math.sin(state.pitch),cp=Math.cos(state.pitch);
      const q=v=>{const [x,y,z]=v,X=x*cy+z*sy,Z=-x*sy+z*cy,Y=y*cp-Z*sp,D=y*sp+Z*cp;let k=600/(600-D);return [w/2+s*X*k,h/2-s*Y*k,D,k]};
      const line=(a,b,col,l=1)=>{let u=q(a),v=q(b);g.strokeStyle=col;g.lineWidth=l;g.lineCap='round';g.beginPath();g.moveTo(u[0],u[1]);g.lineTo(v[0],v[1]);g.stroke()};
      const path=(vs,col,l=1)=>{if(!vs.length)return;g.strokeStyle=col;g.lineWidth=l;g.lineJoin='round';g.lineCap='round';g.beginPath();vs.forEach((v,i)=>{const p=q(v);i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])});g.stroke()};
      function arrow(a,b,col,l=2){
        const u=q(a),v=q(b),dx=v[0]-u[0],dy=v[1]-u[1],len=Math.hypot(dx,dy);
        if(len<4){if(norm(add(b,mul(a,-1)))>10){g.strokeStyle=col;g.fillStyle=col;g.lineWidth=1.8;g.beginPath();g.arc(u[0],u[1],6,0,TAU);g.stroke();g.font='bold 12px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText(v[2]>u[2]?'•':'×',u[0],u[1]);g.textBaseline='alphabetic'}return}
        line(a,b,col,l);let ang=Math.atan2(dy,dx),head=Math.min(10,len*.48);g.fillStyle=col;g.beginPath();g.moveTo(v[0],v[1]);g.lineTo(v[0]-head*Math.cos(ang-.5),v[1]-head*Math.sin(ang-.5));g.lineTo(v[0]-head*Math.cos(ang+.5),v[1]-head*Math.sin(ang+.5));g.closePath();g.fill()
      }
      function label(text,v,col=C.white,anchor=null){labels.push([text,v,col,anchor])}
      function bead(v,col,r=6){
        const [x,y,,k]=q(v);r=clamp(r*k*s,1.8,Math.max(24,60*s));let grad=g.createRadialGradient(x-r*.35,y-r*.4,0,x,y,r);grad.addColorStop(0,'#ffffff');grad.addColorStop(.35,col);grad.addColorStop(1,col+'88');g.beginPath();g.arc(x,y,r,0,TAU);g.fillStyle=grad;g.fill();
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
      function straight(y=0,z=0,len=150,currentDir=dir,fieldColor=C.field,radii=[28,52,76]){
        if(state.fields)for(const x of [-len*.65,0,len*.65])for(const r of radii)curve(t=>V(x,y+r*Math.cos(t),z+r*Math.sin(t)),fieldColor,1.3,currentDir);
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
      // Smooth closed field lines: nearly straight in the interior, flaring at the ends
      // and returning outside. Nested meridians communicate the three-dimensional pattern.
      function bezier(a,b,c,d,steps=24){
        const out=[];for(let i=0;i<=steps;i++){
          const t=i/steps,u=1-t;
          out.push(V(...a.map((v,k)=>u*u*u*v+3*u*u*t*b[k]+3*u*t*t*c[k]+t*t*t*d[k])));
        }return out;
      }
      function fluxLoop(origin,half,r,inner,outer,angle,fieldDir,col,width,mode='all'){
        const p=(x,rad)=>add(origin,V(x,rad*Math.cos(angle),rad*Math.sin(angle)));
        const a=p(-half,inner),b=p(half,inner),far=half+(outer-r)*.85+16;
        const c=p(half*.78,outer),d=p(-half*.78,outer);
        if(mode!=='inside'){
          const points=[b,...bezier(b,p(far,inner),p(far,outer),c).slice(1),
            ...bezier(c,p(half*.3,outer+6),p(-half*.3,outer+6),d).slice(1),
            ...bezier(d,p(-far,outer),p(-far,inner),a).slice(1)];
          path(points,col,width);
          const u=p(half*.18,outer+4.4),v=p(-half*.18,outer+4.4);
          arrow(fieldDir>0?u:v,fieldDir>0?v:u,col,width+.4);
        }
        if(mode!=='outside'){
          line(a,b,col,width);
          const u=p(-half*.22,inner),v=p(half*.22,inner);
          arrow(fieldDir>0?u:v,fieldDir>0?v:u,col,width+.4);
        }
      }
      function polygon(vs,fill,stroke){
        if(!vs.length)return;g.beginPath();vs.forEach((v,i)=>{const p=q(v);i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])});g.closePath();
        if(fill){g.fillStyle=fill;g.fill()}
        if(stroke){g.strokeStyle=stroke;g.lineWidth=.75;g.stroke()}
      }
      // Depth-sorted cylindrical surfaces give the iron core, former and battery true
      // perspective silhouettes while retaining the ability to inspect the interior.
      function cylinder(origin,len,r,material,capLeft=null,capRight=null){
        const smooth=root.P4FCBSEAdvanced?.tube;
        if(smooth&&material!=='glass'){
          smooth({g,project:q},add(origin,V(-len/2)),add(origin,V(len/2)),r,material==='battery'?'#536579':'#8396a8',material==='cutaway'?.22:1,true,48);
          if(capLeft||capRight){
            const side=q(add(origin,V(-len/2)))[2]>q(add(origin,V(len/2)))[2]?-1:1,capColor=side<0?capLeft:capRight;
            if(capColor)polygon(Array.from({length:64},(_,i)=>add(origin,V(side*len/2,r*Math.cos(i/64*TAU),r*Math.sin(i/64*TAU)))),capColor);
          }
          return;
        }
        if(smooth&&material==='glass'){
          smooth({g,project:q},add(origin,V(-len/2)),add(origin,V(len/2)),r,'#8dc7e3',.16,false,48);
          for(const side of [-1,1])path(Array.from({length:65},(_,i)=>add(origin,V(side*len/2,r*Math.cos(i/64*TAU),r*Math.sin(i/64*TAU)))),'#79a9c8b3',1.3);
          return;
        }
        const n=32,ring=(x,a)=>add(origin,V(x,r*Math.cos(a),r*Math.sin(a)));
        const faces=[],left=[],right=[];
        const opacity=material==='glass' ? .12 : material==='cutaway' ? .20 : 1;
        const cap=(side,verts,color)=>faces.push({vs:verts,col:color,depth:q(add(origin,V(side*len/2)))[2]});
        for(let i=0;i<n;i++){
          const a=i/n*TAU,b=(i+1)/n*TAU,m=(a+b)/2;
          const vs=[ring(-len/2,a),ring(len/2,a),ring(len/2,b),ring(-len/2,b)];
          left.push(vs[0]);right.push(vs[1]);
          const lit=.5+.5*Math.cos(m-.55),base=material==='battery'?[47,61,77]:material==='glass'?[105,167,212]:[111,125,141];
          const rgb=base.map(v=>Math.round(clamp(v+lit*(material==='battery'?57:89),0,255)));
          faces.push({vs,col:'rgba('+rgb.join(',')+','+opacity+')',depth:vs.reduce((d,v)=>d+q(v)[2],0)/vs.length});
        }
        if(material!=='glass'){
          cap(-1,left,capLeft|| (material==='cutaway'?'#acb9c34d':'#9aa8b7'));
          cap(1,right,capRight|| (material==='cutaway'?'#acb9c34d':'#c1cbd5'));
        }
        faces.sort((a,b)=>a.depth-b.depth).forEach(f=>polygon(f.vs,f.col));
        if(material==='glass'){path([...left,left[0]],'#79a9c8b3',1.3);path([...right,right[0]],'#79a9c8b3',1.3)}
      }
      function shadedCopper(a,b,width,front=true,cutaway=false){
        const faded=cutaway&&front,alpha=faded?'4d':'ff';
        line(a,b,'#824418'+alpha,width);line(a,b,'#d78b47'+alpha,width*.73);line(a,b,'#f4c48b'+alpha,width*.27);
      }
      function coilModel(origin,len,r,turns,fieldDir,opts={}){
        const strength=opts.strength??3,showField=state.fields&&strength>0,cutaway=!!opts.cutaway,fieldMode=opts.compact?0:state.fieldMode;
        const half=len/2,at=(x,y,z=0)=>add(origin,V(x,y,z));
        const p=t=>at(-half+len*t,r*Math.cos(t*TAU*turns),r*Math.sin(t*TAU*turns));
        const density=opts.compact?2:Math.min(4,Math.max(2,strength));
        const fieldLineWidth=opts.compact?1.2:1.4+strength*.12;
        if(showField&&(fieldMode===0||fieldMode===2)){
          for(const angle of [0,Math.PI]){
            for(let i=0;i<density;i++){
              const t=i/Math.max(1,density-1),inner=r*(.18+.55*t),outer=r+(opts.compact?27:65)*(1-.60*t);
              fluxLoop(origin,half,r,inner,outer,angle,fieldDir,opts.compact?C.field+'aa':'#0891b2b9',fieldLineWidth,'outside');
            }
          }
          if(state.spatial&&!opts.compact)for(const angle of [Math.PI/2,Math.PI*1.5]){
              fluxLoop(origin,half,r,r*.45,r+40,angle,fieldDir,'#0891b245',1,'outside');
          }
        }
        // Render rear winding, transparent former and optional soft-iron rod, then near winding.
        const segments=[];
        for(let i=0;i<turns*28;i++){
          const a=p(i/(turns*28)),b=p((i+1)/(turns*28)),mid=mix(a,b,.5);
          const front=q(mid)[2]>q(V(mid[0],origin[1],origin[2]))[2];
          segments.push({a,b,depth:q(mid)[2],front});
        }
        segments.sort((a,b)=>a.depth-b.depth);
        const wireWidth=clamp((opts.compact?3.25:5.1)*state.zoom,2.2,9);
        segments.filter(t=>!t.front).forEach(t=>shadedCopper(t.a,t.b,wireWidth,false,cutaway));
        if(opts.core)cylinder(origin,len+16,r*.56,cutaway?'cutaway':'iron',
          strength?(fieldDir>0?'#2563eb':'#dc2626'):'#93a3b4',
          strength?(fieldDir>0?'#dc2626':'#2563eb'):'#b1becb');
        cylinder(origin,len+6,r*.91,'glass');
        segments.filter(t=>t.front).forEach(t=>shadedCopper(t.a,t.b,wireWidth,true,cutaway));
        if(strength){
          // Current flows along the actual helical conductor. Play animates current markers only.
          for(let j=0;j<(opts.compact?2:4);j++){
            let t=(.12+j/(opts.compact?2:4)+fieldDir*state.time*.10+100)%1;
            let t2=clamp(t+fieldDir*.19/turns,0,1);
            arrow(p(t),p(t2),C.current,2.5);
            if(!opts.compact)bead(p(t),'#f9db83',2.3);
          }
        }
        if(showField&&(fieldMode===0||fieldMode===1)){
          const radial=opts.compact?[0]:strength>=4?[-r*.65,-r*.32,0,r*.32,r*.65]:strength>=2?[-r*.47,0,r*.47]:[0];
          for(const y of radial){
            const first=at(-half*.97*fieldDir,y,0),last=at(half*.97*fieldDir,y,0);
            // Draw the central field overlay clearly rather than letting the copper hide it.
            line(first,last,'#fff9',4.6);arrow(first,last,C.field,1.7+Math.min(strength,4)*.32);
          }
        }
        if(strength&&!opts.compact){
          label(fieldDir>0?'S':'N',at(-half-11,r+14),fieldDir>0?'#2563eb':'#dc2626');
          label(fieldDir>0?'N':'S',at(half+11,r+14),fieldDir>0?'#dc2626':'#2563eb');
        }
        return {start:p(0),end:p(1)};
      }
      function solenoidOnly(){
        const r=state.wide?40:30,turns=[7,12,18][state.turnLevel];
        coilModel(V(),220,r,turns,dir,{strength:solenoidStrength(state),core:state.core,cutaway:state.inside||state.fieldMode===1});
        if(state.core)label('Soft iron core',V(0,-r-21),C.white);
        else label('Air core',V(0,-r-21),C.white);
      }
      function bar(origin=V(),len=175,fieldDir=dir){
        const half=len/2,r=25,mode=state.fieldMode;
        if(state.fields&&(mode===0||mode===2)){
          for(const az of [0,Math.PI])for(let i=0;i<3;i++)fluxLoop(origin,half,r,5+i*7,56+i*24,az,fieldDir,'#0891b2bd',1.8,'outside');
          if(state.spatial)for(const az of [Math.PI/2,Math.PI*1.5])fluxLoop(origin,half,r,12,74,az,fieldDir,'#0891b24d',1.2,'outside');
        }
        const translucent=state.inside||mode===1,faces=[];
        for(const side of [-1,1]){
          const a=side<0?-half:0,b=side<0?0:half,north=side*fieldDir>0;
          const color=north?['#be2535','#e34c58','#f87e83']:['#214ba7','#427ddd','#78a7f3'];
          const at=(x,y,z)=>add(origin,V(x,y,z)),v=[at(a,-r,-17),at(b,-r,-17),at(b,r,-17),at(a,r,-17),at(a,-r,17),at(b,-r,17),at(b,r,17),at(a,r,17)];
          for(const [ix,col] of [[[0,1,2,3],color[0]],[[4,5,6,7],color[1]],[[0,1,5,4],color[0]],[[3,2,6,7],color[2]],[[0,3,7,4],color[0]],[[1,2,6,5],color[0]]]){
            const vs=ix.map(i=>v[i]);faces.push({vs,color:col+(translucent?'55':''),depth:vs.reduce((d,v)=>d+q(v)[2],0)/4});
          }
        }
        faces.sort((a,b)=>a.depth-b.depth).forEach(f=>polygon(f.vs,f.color,'#34415530'));
        if(state.fields&&(mode===0||mode===1)){
          for(const y of [-14,0,14]){
            const a=add(origin,V(-half*fieldDir,y,0)),b=add(origin,V(half*fieldDir,y,0));
            line(a,b,'#ffffffcc',4);arrow(a,b,C.field,2.2);
          }
        }
        label(fieldDir>0?'SOUTH':'NORTH',add(origin,V(-half*.62,r+17)),fieldDir>0?'#214ba7':'#b91c1c');
        label(fieldDir>0?'NORTH':'SOUTH',add(origin,V(half*.62,r+17)),fieldDir>0?'#b91c1c':'#214ba7');
      }
      function uniform(B){
        if(!state.fields)return;const u=unit(B);
        if(Math.abs(u[2])>.5){for(let x=-112;x<=112;x+=56)for(let y=-72;y<=72;y+=48)arrow(V(x,y,-35*u[2]),V(x,y,35*u[2]),C.field,1.5)}
        else{for(let i=-80;i<=80;i+=40){let off=V(-u[1]*i,u[0]*i,0);arrow(add(off,mul(u,-145)),add(off,mul(u,145)),C.field,1.7)}}
      }
      // Left-hand model: index = magnetic field, middle = conventional current,
      // thumb = force. Its axes use the same charge/field vectors as the trajectory.
      function leftHandRule(){
        const data=PARTICLES[config.variant]||PARTICLES.positron,chosen=kind==='angle'?{name:'Conductor',q:1,v:V(Math.cos(state.angle*Math.PI/180),Math.sin(state.angle*Math.PI/180))}:data.items.find(x=>x.q!==0);
        const B=kind==='angle'?V(dir):mul(data.field,dir),vel=state.parallelMotion?unit(B):chosen.v,I=unit(mul(vel,chosen.q)),F=unit(cross(I,B));
        if(norm(F)<.01){uniform(B);label('Current along field — no force',V(0,92),C.force);arrow(mul(I,-70),mul(I,70),C.current,3);return}
        const J=unit(cross(B,F)),at=(x,y,z=0)=>add(add(mul(F,x),mul(B,y)),mul(J,z)),api={g,project:q},tube=root.P4FCBSEAdvanced?.tube,ellipsoid=root.P4FCBSEAdvanced?.ellipsoid;
        if(!tube||!ellipsoid){arrow(V(),mul(B,86),C.field,3);arrow(V(),mul(J,86),C.attract,3);arrow(V(),mul(F,86),C.force,3);return}
        const skin='#d6a183',joint='#dea889',segments=[],addSegment=(a,b,r,c=skin)=>segments.push({a,b,r,c,d:q(mix(a,b,.5))[2]});
        const finger=(points,r)=>{for(let i=1;i<points.length;i++)addSegment(points[i-1],points[i],r*(1-.095*(i-1)),skin)};
        // Palm and wrist, then the bent ring and little fingers.
        addSegment(at(0,-80,0),at(0,-39,0),17,'#c18e73');
        addSegment(at(0,-40,0),at(0,7,0),28,skin);
        finger([at(-17,8,0),at(-18,28,6),at(-18,20,24),at(-17,4,29)],9);
        finger([at(-31,3,0),at(-32,20,4),at(-32,13,20),at(-30,1,23)],7.5);
        // Extended index, middle and thumb end on mutually perpendicular axes.
        finger([at(16,6,0),at(16,39,0),at(16,66,0),at(16,83,0)],9);
        finger([at(-1,15,2),at(-1,15,29),at(-1,15,54),at(-1,15,76)],10);
        finger([at(20,-18,0),at(43,-18,0),at(64,-18,0),at(79,-18,0)],10.5);
        segments.sort((a,b)=>a.d-b.d).forEach(({a,b,r,c})=>{tube(api,a,b,r,c,1,true,32);ellipsoid(api,b,[r,r,r],joint,{alpha:1})});
        const index=at(16,83),middle=at(-1,15,76),thumb=at(79,-18);
        arrow(at(16,32,0),at(16,109,0),C.field,3.4);
        arrow(at(-1,15,28),at(-1,15,105),C.attract,3.4);
        arrow(at(39,-18,0),at(109,-18,0),C.force,3.4);
        label('Index: field',at(20,122,0),C.field,index);
        label(kind==='angle'&&state.angle===45?'Middle: perpendicular current':'Middle: current',at(-17,17,118),C.attract,middle);
        label('Thumb: force',at(128,-19,0),C.force,thumb);
        label(chosen.name==='Electron'?'Current is opposite to electron motion':chosen.name==='Conductor'?'Fleming’s left-hand rule':chosen.name+' — Fleming’s left-hand rule',V(0,-121,0),C.white);
      }
      if(supplemental){extra.draw({g,line,path,polygon,label,arrow,bead,cylinder,project:q,w,h});}
      else if(state.rule&&(kind==='particle'||kind==='angle'))leftHandRule();
      else if(kind==='wire'){
        straight();
        if(config.compass){let z=state.probeAbove?66:-66;const at=V(0,0,z),f=mul(cross(V(dir),V(0,0,z)),.95);bead(at,C.white,5);arrow(at,add(at,f),C.net,4);label(state.probeAbove?'Above wire':'Below wire',add(at,V(0,18,0)));label('East',V(159,0,0));label('West',V(-159,0,0));label('North',V(0,98,0));label('South',V(0,-98,0))}
      }else if(kind==='solenoid')solenoidOnly();
      else if(kind==='magnet')bar();
      else if(kind==='compare'){coilModel(V(0,78,0),148,19,9,dir,{strength:3,compact:true});straight(-78,0,130,dir,C.field2,[18,30,43]);label('Solenoid — nearly straight inside',V(0,144));label('Straight wire — circular field',V(0,-139))}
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
        const pA=state.spatial?p:add(p,V(-13,0)),pB=state.spatial?p:add(p,V(13,0));
        arrow(pA,add(pA,V(0,0,-34*a)),C.field,4);arrow(pB,add(pB,V(0,0,34*b*dir)),C.field2,4);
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
        plane();let data=PARTICLES[config.variant]||PARTICLES.positron,B=mul(data.field,dir);uniform(B);label(config.variant==='electronCompass'?'Field region':'Magnetic field region',V(config.variant==='electronCompass'?-92:0,117),C.field);
        for(const obj of data.items){
          const velocity0=state.parallelMotion?unit(B):obj.v;
          const f0=particleForce(velocity0,B,obj.q),curves=norm(f0)>.01;
          const R=[54,78,104][state.particleSpeed],phase=state.time%4.8/4.8*1.55;
          const origin=obj.p,entry=add(origin,mul(velocity0,-42));
          const at=k=>curves?add(origin,add(mul(velocity0,R*Math.sin(k)),mul(f0,R*(1-Math.cos(k))))):add(origin,mul(velocity0,R*k*.78));
          const velocity=curves?add(mul(velocity0,Math.cos(phase)),mul(f0,Math.sin(phase))):velocity0;
          const p=at(phase);
          path([entry,origin],obj.color+'90',1.5);bead(origin,obj.color,3);if(data.items.length===1)label('Entry',add(entry,V(0,-12)),obj.color);
          // Show the predicted trajectory even when paused. The moving particle and tangent/force arrows follow it.
          if(state.trail){
            g.setLineDash([4,4]);path(Array.from({length:56},(_,i)=>at(i/55*1.55)),obj.color+'a0',2);g.setLineDash([]);
            path(Array.from({length:40},(_,i)=>at(i/39*phase)),obj.color,3);
          }
          bead(p,obj.color,10);const pc=q(p);g.fillStyle='#fff';g.font='700 10px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText(obj.q===0?'0':obj.q>0?'+':'−',pc[0],pc[1]);arrow(p,add(p,mul(velocity,43)),C.current,3.4);
          const f=particleForce(velocity,B,obj.q);
          if(norm(f)>.01){const tip=add(p,mul(f,54));arrow(p,tip,C.force,4);if(data.items.length===1)label(forceText(f).replace('Force towards the ','Force: ').replace('Force ','Force: '),add(tip,V(12,-15,0)),C.force,tip)}
          if(state.current&&obj.q)arrow(add(p,V(12,0,0)),add(add(p,V(12,0,0)),mul(velocity,42*obj.q)),C.attract,2.5);
          label(obj.name,add(p,V(0,21,0)),obj.color);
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
      // Keep labels readable at phone size and during rotation. Leader lines identify
      // real anatomy/geometry when a label needs to sit away from the feature.
      const font=clamp(w/29,10.5,14),placed=[],isDark=!!extra?.dark;
      g.font='600 '+font+'px system-ui';g.textAlign='center';g.textBaseline='middle';
      for(const [t,v,col,anchor] of labels){
        const p=q(v);if(p[0]<-20||p[0]>w+20||p[1]<-16||p[1]>h+16)continue;
        const half=Math.min(w/2-4,g.measureText(t).width/2+3),hh=font*.65;
        const offsets=[[0,0],[0,-font*1.5],[0,font*1.5],[-font*2,-font],[font*2,-font],[-font*2,font],[font*2,font],[0,-font*2.9],[0,font*2.9]];
        let best=null,penalty=Infinity;
        for(const [dx,dy] of offsets){
          const x=clamp(p[0]+dx,half,w-half),y=clamp(p[1]+dy,hh+2,h-hh-2),box=[x-half,y-hh,x+half,y+hh];
          const cost=placed.reduce((acc,b)=>acc+Math.max(0,Math.min(box[2],b[2])-Math.max(box[0],b[0]))*Math.max(0,Math.min(box[3],b[3])-Math.max(box[1],b[1])),0)*10+Math.hypot(x-p[0],y-p[1]);
          if(cost<penalty){best={x,y,box};penalty=cost}
        }
        const {x,y,box}=best;placed.push(box);
        if(anchor){const target=q(anchor);g.strokeStyle=col;g.globalAlpha=.62;g.lineWidth=.85;g.beginPath();g.moveTo(target[0],target[1]);g.lineTo(x,clamp(target[1],y-hh,y+hh));g.stroke();g.globalAlpha=1}
        g.lineWidth=2.6;g.strokeStyle=isDark?'#080f20':'#ffffff';g.strokeText(t,x,y);g.fillStyle=col;g.fillText(t,x,y);
      }
      if(state.run||transitioning)request()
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
      .p4fm-toolbar button{display:inline-flex;align-items:center;justify-content:center;white-space:nowrap;border:0;border-radius:6px;min-height:31px;padding:5px 8px;color:#fff;background:linear-gradient(145deg,#8152d8,#6234b5);box-shadow:0 2px 0 #47248c;font:650 12px/1.15 system-ui,sans-serif;cursor:pointer;touch-action:manipulation}
      .p4fm-toolbar button[aria-pressed=true]{background:#47248c;box-shadow:inset 0 0 0 2px #c4b5fd}
      .p4fm-toolbar .p4fm-close{flex:0 0 31px;width:31px;height:31px;margin-left:0;padding:0;font-size:23px}
      .p4fm-toolbar .p4fm-title+.p4fm-close{margin-left:auto}
      .p4fm-toolbar .p4fm-zoom-top{min-width:25px;padding:4px 5px;font-size:15px}.p4fm-toolbar .p4fm-full{display:inline-flex;align-items:center;justify-content:center;gap:4px;min-width:32px;font-size:12px}.p4fm-full>span:first-child{font-size:17px}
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
      .p4fm-zoom:empty{display:none}.p4fm-zoom{display:flex;gap:3px;align-items:center;flex:none}
      .p4fm-zoom button{display:grid;place-items:center;width:30px;height:29px;border:1px solid #b9a3e5;border-radius:6px;background:var(--card-bg,#fff);color:var(--text,#253044);font:650 18px/1 system-ui;cursor:pointer}
      .p4fm-legend{display:flex;justify-content:center;align-items:center;flex-wrap:wrap;gap:5px 12px;margin:6px 0 8px}
      .p4fm-legend span{display:inline-flex;align-items:center;gap:5px;font-size:11px;line-height:1.4}
      .p4fm-legend i{width:9px;height:9px;border-radius:50%;flex:none;display:block;box-shadow:0 0 0 1px #fff8}
      .p4fm-controls{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(125px,100%),1fr));gap:6px;align-items:stretch;margin:8px 0}
      .p4fm-controls button{display:grid;place-items:center;min-height:34px;font:600 11.5px/1.35 system-ui,sans-serif;border:0;border-radius:7px;padding:7px 8px;background:linear-gradient(145deg,#8152d8,#6234b5);color:#fff;box-shadow:0 2px 0 #47248c;text-align:center;cursor:pointer;touch-action:manipulation}
      .p4fm-controls.p4fm-geometry-controls{grid-template-columns:repeat(4,minmax(0,1fr))}.p4fm-geometry-controls button{grid-column:span 2}.p4fm-geometry-controls .p4fm-option-choice{grid-column:span 1;font-size:11px;padding-inline:3px}.p4fm-controls button:disabled{opacity:.5;cursor:default;box-shadow:none}
      .p4fm-controls button[aria-pressed=true]{background:#47248c;color:#fff;box-shadow:inset 0 0 0 2px #c4b5fd}
      .p4fm-controls label{grid-column:1/-1;display:flex;align-items:center;gap:8px;font-size:12px}
      .p4fm-controls input{flex:1;min-width:65px;accent-color:#7c3aed}
      .p4fm-strength-head{display:flex;justify-content:space-between;gap:8px;align-items:center;font-size:11.5px}
      .p4fm-strength-head strong{color:var(--p4fm-accent,#6d28d9)}
      .p4fm-strength-meter{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin:6px 0 8px}
      .p4fm-strength-meter span{height:7px;border-radius:4px;background:#ddd6ee}
      .p4fm-strength-meter span.active{background:#6941c6}
      .p4fm-solenoid-message{text-align:left;font-size:12px;line-height:1.45}
      .p4fm-stat-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(104px,100%),1fr));gap:5px;margin-top:8px;text-align:left}
      .p4fm-stat{background:#fff;border:1px solid #e1d9f2;border-radius:7px;padding:7px 8px;min-width:0;overflow-wrap:anywhere;box-shadow:0 1px 2px #45247d12}
      .p4fm-stat span{display:block;font-size:10px;line-height:1.3;color:#64748b;font-weight:600}
      .p4fm-stat strong{display:block;font-size:12px;line-height:1.4;margin-top:3px;color:#342155;font-weight:750}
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
        .p4fm-toolbar .p4fm-title{display:none}.p4fm-control-label{display:none}
        .p4fm-primary{gap:3px}.p4fm-toolbar .p4fm-zoom-top{min-width:22px;padding:4px 4px}
        .p4fm-toolbar button{min-height:33px;padding:5px 7px}
        .p4fm-toolbar .p4fm-close{flex-basis:32px;height:33px;width:32px}
        .p4fm-toolbar .p4fm-full{width:32px;padding:0}.p4fm-full-label{display:none}
        .p4fm-solution-grid{gap:6px}
        .p4fm-written{padding:2px 0}
        .p4fm-written p{font-size:calc(14px*var(--qfs,1));line-height:1.65}
        .p4fm-stage canvas{height:clamp(230px,66vw,300px)}
        .p4fm-controls button,.p4fm-zoom button{min-height:36px}
      }
      @media(max-width:320px){
        .p4fm-primary{gap:2px}.p4fm-toolbar button{font-size:11px;padding:4px}.p4fm-toolbar .p4fm-zoom-top{min-width:19px;padding:3px}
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
  root.P4FMagneticPYQLab={mount,styles,unmount:container=>mounted.get(container)?.destroy(),particleForce,forceText,PARTICLES,solenoidStrength,solenoidPoles};
})(window);
