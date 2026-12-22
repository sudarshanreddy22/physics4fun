/* Maths4Physics learning workbench, embedded in the role dashboards. */
(()=>{
'use strict';
const C=window.P4FMathsCore;
if(!C)return;
const E=(tag,text,cls)=>{const n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;return n};
const B=(text,fn,cls='m4-button')=>{const b=E('button',text,cls);b.type='button';b.onclick=fn;return b};
const title=(p,t)=>p.append(E('h3',t,'m4-title'));
const status=(p,text='')=>{const n=E('p',text,'m4-status');n.setAttribute('role','status');p.append(n);return n};
const FORMAT='Maths4Physics challenge';
const topicMap=new Map(C.topics.map(t=>[t.id,t]));
const levels=['All','Foundation','Physics toolkit','Advanced'];
function stateFor(ctx){
 let s={best:{},pending:[]};
 try{const v=JSON.parse(localStorage.getItem('p4f-maths:'+ctx.uid)||'null');if(v&&typeof v==='object'){for(const t of C.topics){const n=v.best?.[t.id];if(Number.isInteger(n)&&n>=0&&n<=5)s.best[t.id]=n}s.pending=Array.isArray(v.pending)?v.pending.filter(x=>topicMap.has(x?.topic)&&Number.isInteger(x.score)&&x.score>=0&&x.score<=5&&typeof x.id==='string'&&/^m4-[a-z0-9-]+$/.test(x.id)).slice(0,100):[]}}catch{}
 return s;
}
function draw(canvas,v){
 const g=canvas.getContext('2d');if(!g)return;
 const W=560,H=280,V='#6d28d9',L='#c4b5fd',D='#2e1065',G='#0d9488',O='#ea580c';
 g.clearRect(0,0,W,H);g.fillStyle='#f7f4ff';g.fillRect(0,0,W,H);
 g.strokeStyle='#e9e2ff';g.lineWidth=1;
 for(let x=20;x<W;x+=28){g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke()}
 for(let y=14;y<H;y+=28){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}
 const line=(x,y,X,Y,color=V,width=3,dash=[])=>{g.beginPath();g.strokeStyle=color;g.lineWidth=width;g.setLineDash(dash);g.moveTo(x,y);g.lineTo(X,Y);g.stroke();g.setLineDash([])};
 const arrow=(x,y,X,Y,color=V)=>{line(x,y,X,Y,color,4);const a=Math.atan2(Y-y,X-x);if(Math.hypot(X-x,Y-y)<2)return;line(X,Y,X-12*Math.cos(a-.5),Y-12*Math.sin(a-.5),color,4);line(X,Y,X-12*Math.cos(a+.5),Y-12*Math.sin(a+.5),color,4)};
 const txt=(s,x,y,color=D,size=16,align='center')=>{g.fillStyle=color;g.font='600 '+size+'px system-ui,sans-serif';g.textAlign=align;g.textBaseline='middle';g.fillText(String(s),x,y)};
 const rect=(x,y,w,h,color=V)=>{g.fillStyle=color;g.fillRect(x,y,w,h)};
 const dot=(x,y,color=V)=>{g.beginPath();g.fillStyle=color;g.arc(x,y,6,0,Math.PI*2);g.fill()};
 const poly=(p,color=V)=>{g.fillStyle=color;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()};
 const f=C.fmt,{a,b,c}=v;
 const strip=(selected,total,label)=>{const w=460/total;for(let i=0;i<total;i++){rect(50+i*w,107,w-4,70,i<selected?V:L)}txt(label,280,207)};
 const axes=(xLabel,yLabel,maxX,maxY)=>{const X=x=>58+450*x/maxX,Y=y=>230-170*y/maxY;arrow(58,230,520,230,D);arrow(58,230,58,38,D);txt(xLabel,480,257);txt(yLabel,68,19,D,13,'left');for(let i=0;i<=4;i++){const x=maxX*i/4,y=maxY*i/4;line(X(x),230,X(x),234,D,1);txt(f(x),X(x),244,D,12);if(i){line(54,Y(y),58,Y(y),D,1);txt(f(y),28,Y(y),D,12)}}return [X,Y]};
 switch(v.kind){
  case 'line':{const X=x=>280+10.5*x;line(58,145,502,145,D);for(let i=-20;i<=20;i+=5){line(X(i),138,X(i),152,D,2);txt(i,X(i),168)}dot(X(a),145,G);dot(X(v.end),145,V);line(X(a),141,X(a),92,G,2,[5,4]);arrow(X(a),92,X(v.end),92,V);line(X(v.end),95,X(v.end),141,V,2,[5,4]);txt('Start '+a+' m',X(a),65,G);txt('End '+v.end+' m',X(v.end),200,V);txt('Displacement: '+b+' m',280,245);break}
  case 'groups':{const w=440/b;for(let i=0;i<b;i++){rect(60+i*w,72,w-4,125,L);for(let j=0;j<c;j++){const cols=Math.ceil(Math.sqrt(c));dot(60+i*w+(w-4)*(j%cols+.5)/cols,87+Math.floor(j/cols)*27,V)}}txt(a+' extra + '+b+' groups of '+c,280,36);txt('Total = '+(a+b*c),280,235);break}
  case 'fraction':strip(a,b,a+' of '+b+' equal parts · '+f(a/b*c)+' L');txt('Tank: '+c+' L',280,61);break;
  case 'percent':rect(50,100,460,70,L);rect(50,100,460*b/100,70,V);txt(b+'% useful',280,64);txt(f(a*b/100)+' J useful · '+f(a-a*b/100)+' J not useful',280,208);break;
  case 'motion':{const w=440/b;line(60,162,500,162,D);for(let i=0;i<=b;i++){line(60+i*w,151,60+i*w,173,D,2);txt(i,60+i*w,191,D,12)}rect(467,125,34,26,V);dot(475,151,D);dot(493,151,D);arrow(60,97,500,97,G);txt(a+' m each second',280,67);txt('Time (s) · distance '+a*b+' m',280,234);break}
  case 'units':{for(let i=0;i<10;i++){rect(50+i*46,112,43,55,i%2?L:V);txt(i+1,72+i*46,185,D,12)}txt(a+' metre'+(a===1?'':'s')+' = '+(a*v.factor)+' '+(b===1?'cm':'mm'),280,52);txt('One metre in 10 equal intervals · '+(v.factor/10)+' per interval',280,225);break}
  case 'power':{const size=Math.min(150/a,38),left=280-a*size/2;for(let i=0;i<a;i++)for(let j=0;j<a;j++)rect(left+i*size,58+j*size,size-3,size-3,V);txt('Square: '+a+' × '+a+' = '+a*a,280,225);if(b>2)txt('Multiply by '+a+' another '+(b-2)+' time'+(b===3?'':'s'),280,254,D,13);break}
  case 'roots':{const size=168/a;for(let i=0;i<a;i++)for(let j=0;j<a;j++)rect(196+i*size,48+j*size,size-1.5,size-1.5,V);txt(a*a+' cm²',280,25,V,20);txt('Side = '+a+' cm',280,248,D,18);break}
  case 'inverse':{const [X,Y]=axes('Speed (m/s)','Time (s)',12,a);for(let i=1;i<=100;i++){const n=1+11*i/100,p=1+11*(i-1)/100;line(X(p),Y(a/p),X(n),Y(a/n),V,3)}dot(X(b),Y(a/b),G);txt(f(a/b)+' s',Math.min(485,X(b)+30),Math.max(46,Y(a/b)-18),G,15);break}
  case 'notation':{const val=a*10**b;txt(a+' × 10^('+b+')',280,65,V,35);arrow(135,115,425,115,G);txt(b===0?'No decimal shift':Math.abs(b)+' place'+(Math.abs(b)===1?'':'s')+' '+(b<0?'left':'right'),280,144);txt(f(val),280,207,D,38);break}
  case 'balance':{line(105,147,455,147,D,5);poly([[280,149],[247,203],[313,203]],L);rect(115,91,100,53,V);rect(345,91,100,53,G);txt(a*b+' N',165,117,'#fff');txt(a+' × a',395,117,'#fff');txt('F = m × acceleration',280,50);txt('Divide both sides by '+a,280,241);break}
  case 'cuboid':{const s=Math.min(20,140/Math.max(a,b,c)),x=170,y=207,w=a*s,h=c*s,dx=b*s*.65,dy=b*s*.45;poly([[x,y],[x+w,y],[x+w,y-h],[x,y-h]],V);poly([[x+w,y],[x+w+dx,y-dy],[x+w+dx,y-dy-h],[x+w,y-h]],'#8b5cf6');poly([[x,y-h],[x+w,y-h],[x+w+dx,y-h-dy],[x+dx,y-h-dy]],L);txt(a+' cm',x+w/2,y+20);txt(c+' cm',x-15,y-h/2,D,13,'right');txt(b+' cm',x+w+dx/2+12,y-dy/2+15,D,13,'left');txt(a*b*c+' cm³',280,24,V,23);break}
  case 'triangle':{const s=Math.min(305/Math.max(a,1),155/Math.max(b,1)),x=108,y=213,X=x+a*s,Y=y-b*s;line(x,y,X,y,G,4);line(X,y,X,Y,O,4);arrow(x,y,X,Y,V);txt('x = '+f(a),x+(X-x)/2,y+23,G);txt('y = '+f(b),X+12,y+(Y-y)/2,O,14,'left');txt('r = '+f(v.h),280,34,V,23);if(v.angle!=null)txt(v.angle+'°',x+28,y-22);break}
  case 'graph':{const [X,Y]=axes('Time (s)','Position (m)',c,a+b*c+5);line(X(0),Y(a),X(c),Y(a+b*c),V,4);dot(X(0),Y(a));dot(X(c),Y(a+b*c));line(X(0),Y(a),X(c),Y(a),G,2,[6,4]);line(X(c),Y(a),X(c),Y(a+b*c),O,2,[6,4]);break}
  case 'vectors':{const s=150/Math.max(a+b,1),x=200,y=205,X=x+a*s,Y=y-b*Math.sin(c*Math.PI/180)*s,XX=x+v.x*s;arrow(x,y,X,y,G);arrow(X,y,XX,Y,O);arrow(x,y,XX,Y,V);txt('A = '+a+' N',x+a*s/2,y+22,G);txt('B = '+b+' N',X+17,y-20,O);txt('Resultant = '+f(Math.hypot(v.x,v.y))+' N',280,36,V,22);break}
  case 'bars':{const max=Math.max(a,b,c),ys=n=>223-150*n/max;[a,b,c].forEach((n,i)=>{const x=100+i*145;rect(x,ys(n),85,223-ys(n),V);txt(n,x+42,ys(n)-12);txt('Reading '+(i+1),x+42,246,D,13)});const mean=(a+b+c)/3;line(70,ys(mean),510,ys(mean),G,3,[7,5]);txt('Mean '+f(mean),475,ys(mean)-14,G,13);break}
  case 'derivative':{const [X,Y]=axes('Time (s)','Position (m)',b+1,a*(b+1)**2);for(let i=1;i<=80;i++){const t=(b+1)*i/80,p=(b+1)*(i-1)/80;line(X(p),Y(a*p*p),X(t),Y(a*t*t),V,3)}const lo=Math.max(0,b-1),hi=b+1;line(X(lo),Y(a*b*b+2*a*b*(lo-b)),X(hi),Y(a*b*b+2*a*b*(hi-b)),G,3);dot(X(b),Y(a*b*b),O);break}
  case 'integral':{const [X,Y]=axes('Time (s)','Velocity (m/s)',b,a*b+2);poly([[X(0),Y(0)],[X(b),Y(0)],[X(b),Y(a*b)]],L);line(X(0),Y(0),X(b),Y(a*b),V,4);txt('Area = '+f(a*b*b/2)+' m',X(b*.7),Y(a*b*.25),D,16);break}
  case 'logs':{const x=i=>60+i*73;line(x(0),140,x(6),140,D,3);for(let i=0;i<=6;i++){dot(x(i),140,i===a?G:V);txt('10^'+i,x(i),170,D,14)}txt('log₁₀('+10**a+') = '+a,280,70,V,30);break}
 }
}
function mount(parent,ctx){
 const root=E('div',null,'m4-root');parent.append(root);
 const student=ctx.role==='student',state=stateFor(ctx);
 let filter='All',screen='library',topic=null,tab='explore',animation=0,storeOK=true,syncing=false;
 const alive=()=>root.isConnected&&ctx.current();
 function save(){try{localStorage.setItem('p4f-maths:'+ctx.uid,JSON.stringify(state));storeOK=true}catch{storeOK=false}}
 const note=E('p','','m4-status');note.setAttribute('role','status');
 function refreshNote(){note.textContent=student?(!storeOK?'Device storage unavailable. Keep this page open to retry saving.':syncing?'Syncing activity…':state.pending.length?state.pending.length+' game result(s) saved on this device; cloud sync pending.':'Progress saved on this device. Completed games sync to Activity History.'): 'Classroom preview · Games do not affect student scores.'}
 async function sync(){
  if(!student||syncing||!ctx.fs||!ctx.record||!alive()||!state.pending.length)return;
  syncing=true;refreshNote();
  try{
   for(const entry of state.pending.slice()){
    if(!alive())break;
    try{
     const ref=ctx.fs.doc(ctx.db,'users',ctx.uid,'activityHistory',entry.id);
     const existing=await ctx.fs.getDoc(ref);
     if(!alive())break;
     const t=topicMap.get(entry.topic);
     const ok=existing.exists()||await ctx.record('learn',{title:'Maths4Physics · '+t.name+' · '+entry.score+'/5',format:FORMAT,count:entry.score,board:ctx.profile.board,grade:ctx.profile.grade},entry.id);
     if(!ok)break;
     state.pending=state.pending.filter(x=>x.id!==entry.id);save();
    }catch{break}
   }
  }finally{syncing=false;if(alive())refreshNote()}
 }
 function cancelAnimation(){if(animation)cancelAnimationFrame(animation);animation=0}
 function shell(){cancelAnimation();root.replaceChildren();const top=E('div',null,'m4-top');root.append(top);return top}
 function library(){
  screen='library';topic=null;const top=shell();
  const hero=E('section',null,'m4-hero');hero.append(E('strong','Learn the maths behind physics.','m4-hero-title'),E('p','Explore a model, then play a five-question challenge.'),E('div','π  ·  x²  ·  ∠  ·  ∫','m4-hero-symbol'));top.append(hero);
  if(student){const s=C.score(state.best),stats=E('div',null,'m4-stats');for(const [n,l] of [[s.xp,'XP'],[s.mastered+'/'+C.topics.length,'Mastered'],[s.completed,'Played']]){const card=E('div');card.append(E('strong',n),E('small',l));stats.append(card)}top.append(stats);const badge=E('p',s.mastered>=12?'Maths Explorer · Expert':s.mastered>=6?'Maths Explorer · Challenger':s.mastered>=1?'Maths Explorer · Rising star':'Complete a challenge to earn your first XP.','m4-status');top.append(badge)}
  else top.append(B('Student progress',progress,'m4-button'));
  const controls=E('div',null,'m4-controls');const search=E('input');search.type='search';search.placeholder='Find a maths topic';search.setAttribute('aria-label','Search maths topics');controls.append(search);top.append(controls);
  const filters=E('div',null,'m4-tabs');filters.setAttribute('aria-label','Topic level');controls.append(filters);
  const grid=E('div',null,'m4-grid');root.append(grid);
  function list(){grid.replaceChildren();const found=C.topics.filter(t=>(filter==='All'||t.level===filter)&&[t.name,t.desc,t.level].join(' ').toLowerCase().includes(search.value.trim().toLowerCase()));for(const t of found){const b=B('',()=>lesson(t),'m4-tile'),icon=E('span',t.icon,'m4-icon'),info=E('span',null,'m4-tile-info');if(window.P4FUI?.symbol){icon.replaceChildren(window.P4FUI.symbol(t.icon));icon.classList.add('m4-depth-icon')}info.append(E('strong',t.name),E('small',t.desc));if(student&&Object.hasOwn(state.best,t.id))info.append(E('small',state.best[t.id]>=4?'★ Mastered · '+state.best[t.id]+'/5':'Best '+state.best[t.id]+'/5','m4-tag'));b.append(icon,info,E('span','›','m4-chevron'));grid.append(b)}if(!found.length)grid.append(E('p','No topics match your search.'))}
  function updateFilters(){for(const btn of filters.children)btn.setAttribute('aria-pressed',String(btn.textContent===filter))}
  for(const l of levels)filters.append(B(l,()=>{filter=l;updateFilters();list()},'m4-tab'));updateFilters();search.oninput=list;list();
  root.append(note);if(student&&state.pending.length)root.append(B('Retry activity sync',sync,'m4-secondary'));refreshNote();
 }
 function lesson(t,mode='explore'){
  topic=t;screen='lesson';tab=mode;const top=shell();top.append(B('‹ All topics',library,'m4-back'),E('h2',t.name,'m4-heading'),E('p',t.desc+' · '+t.level,'m4-status'));
  const tabs=E('div',null,'m4-tabs');for(const [id,label] of [['explore','Explore simulation'],['game','Play challenge']]){const b=B(label,()=>lesson(t,id),'m4-tab');b.setAttribute('aria-pressed',String(mode===id));tabs.append(b)}top.append(tabs);
  if(mode==='game')game(t);else simulation(t);
 }
 function simulation(t){
  const p=E('section',null,'m4-card');root.append(p);
  const canvas=E('canvas',null,'m4-canvas');canvas.width=560;canvas.height=280;canvas.setAttribute('role','img');canvas.setAttribute('aria-label',t.name+' interactive diagram');p.append(canvas);
  const formula=E('div',null,'m4-formula'),explain=E('p',null,'m4-explain'),controls=E('div',null,'m4-sliders');p.append(formula,explain,controls);
  const sliders=t.controls.map(c=>{const l=E('label',null,'m4-slider'),head=E('span',null,'m4-slider-label'),out=E('output',C.fmt(c.value)),i=E('input');head.append(E('span',c.name),out);i.type='range';i.min=c.min;i.max=c.max;i.step=c.step;i.value=c.value;i.setAttribute('aria-label',c.name);i.oninput=render;l.append(head,i);controls.append(l);return {i,out,c}});
  function render(){const values=sliders.map(({i,out})=>{out.textContent=C.fmt(+i.value);return +i.value}),m=t.model(...values);draw(canvas,m.visual);formula.textContent=m.formula;canvas.setAttribute('aria-label',t.name+': '+m.formula);explain.textContent=m.explanation}
  const actions=E('div',null,'m4-actions');p.append(actions);
  let play;const stop=()=>{cancelAnimation();play.textContent='▶ Animate'};
  play=B('▶ Animate',()=>{if(animation){stop();return}play.textContent='Ⅱ Pause';let last=0;const {i,c}=sliders[0];const tick=now=>{if(!alive()||!p.isConnected){stop();return}if(!last||now-last>=380){last=now;const next=+i.value+c.step;i.value=next>c.max+1e-8?c.min:next;render()}animation=requestAnimationFrame(tick)};animation=requestAnimationFrame(tick)},'m4-secondary');
  actions.append(play,B('Reset',()=>{stop();sliders.forEach(({i,c})=>i.value=c.value);render()},'m4-secondary'),B('Play challenge →',()=>lesson(t,'game')));render();
 }
 function game(t){
  const qs=C.game(t),p=E('section',null,'m4-card m4-game');root.append(p);
  let index=0,correct=0,answered=false;
  function render(){
   p.replaceChildren();answered=false;
   if(index>=qs.length){finish();return}
   const q=qs[index],header=E('div',null,'m4-game-head'),progress=E('progress');progress.max=qs.length;progress.value=index;header.append(E('strong','Question '+(index+1)+' of '+qs.length),E('span','★ '+correct+' correct'));p.append(header,progress,E('h3',q.prompt,'m4-question'));
   const options=E('div',null,'m4-options'),feedback=E('div',null,'m4-feedback'),next=B(index===qs.length-1?'See results':'Next question →',()=>{index++;render()});next.disabled=true;feedback.setAttribute('aria-live','polite');p.append(options,feedback,next);
   q.options.forEach((option,i)=>{const b=B('',()=>{if(answered||!alive())return;answered=true;const hit=option===q.answer;if(hit)correct++;for(const item of options.children){item.disabled=true;if(item.dataset.answer===q.answer)item.classList.add('m4-correct')}if(!hit)b.classList.add('m4-wrong');feedback.append(E('strong',hit?'Correct!':'Not quite. Correct answer: '+q.answer),E('p',q.solution),E('small',q.explanation));next.disabled=false;progress.value=index+1;header.lastChild.textContent='★ '+correct+' correct'},'m4-option');b.dataset.answer=option;b.append(E('span',String.fromCharCode(65+i)),E('strong',option));options.append(b)});
  }
  function finish(){
   const earned=student?Math.max(0,correct-(state.best[t.id]||0))*20:0;
   if(student&&qs.length===5&&alive()){
    state.best[t.id]=Math.max(correct,state.best[t.id]||0);
    const id='m4-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,12);
    state.pending.push({id,topic:t.id,score:correct});save();
   }
   p.append(E('div',correct>=4?'★':'✦','m4-celebrate'),E('h3',correct>=4?'Fantastic work!':'Keep exploring!','m4-result-title'),E('strong',correct+' / '+qs.length,'m4-score'),E('p',student?(earned?'+'+earned+' XP earned · ':'')+(correct>=4?'Topic mastered!':'Try the simulation and play again.'):'Classroom preview complete.'),note);
   const row=E('div',null,'m4-actions');row.append(B('Play again',()=>lesson(t,'game')),B('Review simulation',()=>lesson(t),'m4-secondary'),B('All topics',library,'m4-secondary'));p.append(row);refreshNote();sync();
  }
  render();
 }
 async function progress(){
  screen='progress';const top=shell();top.append(B('‹ All topics',library,'m4-back'),E('h2','Student progress','m4-heading'));
  const card=E('section',null,'m4-card');root.append(card);const msg=status(card,'Loading students…');
  if(student||!ctx.fs){msg.textContent='Account tools are loading. Return and try again.';return}
  const {fs,db}=ctx;const current=()=>alive()&&screen==='progress'&&card.isConnected;
  try{
   const ref=ctx.role==='admin'?fs.query(fs.collection(db,'users'),fs.where('role','==','student')):fs.collection(db,'teachingAssignments',ctx.uid,'students');
   const roster=(await fs.getDocs(ref)).docs.map(d=>({...d.data(),uid:d.id})).filter(s=>ctx.role!=='admin'||s.status==='active').sort((a,b)=>String(a.name||'').localeCompare(String(b.name||'')));
   if(!current())return;
   if(!roster.length){msg.textContent=ctx.role==='teacher'?'No assigned students. Ask the administrator to assign students.':'No active students.';return}
   msg.textContent=ctx.role==='teacher'?'Assigned students only.':'Active students.';
   const search=E('input');search.type='search';search.placeholder='Search students';search.setAttribute('aria-label','Search students');
   const select=E('select');select.setAttribute('aria-label','Select student');const out=E('div',null,'m4-progress-list');card.append(search,select,out);
   function choices(){select.replaceChildren();const empty=E('option','Select a student');empty.value='';select.append(empty);for(const s of roster.filter(s=>[s.name,s.grade,s.board].join(' ').toLowerCase().includes(search.value.toLowerCase()))){const o=E('option',(s.name||'Student')+(s.grade?' · Class '+s.grade:''));o.value=s.uid;select.append(o)}out.replaceChildren()}
   let run=0;search.oninput=()=>{run++;choices()};choices();
   select.onchange=async()=>{const uid=select.value,request=++run;out.replaceChildren();if(!uid)return;const load=status(out,'Loading completed games…');try{
     const q=fs.query(fs.collection(db,'users',uid,'activityHistory'),fs.where('format','==',FORMAT));
     const games=(await fs.getDocs(q)).docs.map(d=>d.data()).filter(d=>!d.recycled&&d.kind==='learn'&&Number.isInteger(d.count)&&d.count>=0&&d.count<=5);
     if(!current()||request!==run)return;
     if(!games.length){load.textContent='No synced Maths4Physics games yet.';return}
     const best={};for(const t of C.topics){const g=games.filter(e=>e.title?.startsWith('Maths4Physics · '+t.name+' · '));if(g.length)best[t.id]=Math.max(...g.map(e=>e.count))}
     const totals=C.score(best);out.replaceChildren(E('p',games.length+' games · '+totals.mastered+'/'+C.topics.length+' mastered · '+totals.xp+' XP','m4-formula'));
     for(const t of C.topics){const row=E('div',null,'m4-progress-row'),info=E('div'),bar=E('progress');const n=best[t.id];info.append(E('strong',t.name),E('small',Number.isInteger(n)?'Best '+n+'/5':'Not played'));bar.max=5;bar.value=n??0;bar.setAttribute('aria-label',t.name+' best score');row.append(info,bar);out.append(row)}
    }catch{if(current()&&request===run)load.textContent='Student progress unavailable. Check connectivity or roster permissions.'}}
  }catch{if(current())msg.textContent='Could not load students. Check connectivity and account access.'}
 }
 library();sync();
 if(student&&ctx.fs){(async()=>{try{const {fs,db}=ctx,q=fs.query(fs.collection(db,'users',ctx.uid,'activityHistory'),fs.where('format','==',FORMAT));const snap=await fs.getDocs(q);if(!alive())return;let changed=false;for(const d of snap.docs){const e=d.data();if(e.kind!=='learn'||e.recycled||!Number.isInteger(e.count)||e.count<0||e.count>5)continue;const t=C.topics.find(t=>e.title?.startsWith('Maths4Physics · '+t.name+' · '));if(t&&(!Object.hasOwn(state.best,t.id)||state.best[t.id]<e.count)){state.best[t.id]=e.count;changed=true}}if(changed){save();if(screen==='library')library()}}catch{/* Local progress continues to work if cloud is unavailable. */}})()}

}
window.P4FMaths={mount};
})();
