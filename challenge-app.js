/* Physics4Fun interactive games and timed practice. Uses existing authenticated dashboard. */
(function(g){
'use strict';
const C=g.P4FChallengeCore;if(!C)return;
const make=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
const button=(text,fn,cls='p4fc-btn')=>{const b=make('button',text,cls);b.type='button';b.onclick=fn;return b;};
const fmt=n=>Number(n.toFixed(2)).toString();
const letters='ABCD';
const labels={custom:'My Challenge',quick:'Quick 5',daily:'Daily Challenge',numerical:'Numerical Warrior',smart:'Smart Test',comeback:'Comeback Test',experiment:'Experiment Test',league:'India Physics League — Practice'};
const titleFor=mode=>labels[mode]||labels.custom;
function scopeOptions(scope){return scope==='cbse-g10'||scope==='cbse/10';}
function assessment(host,opts={}){
 const {mode='custom',chapter='Electricity',onSave,history=[],back=()=>{},preview=false}=opts;
 const shell=make('section',undefined,'p4fc-shell');host.replaceChildren(shell);
 const recent=history.filter(r=>r.challenge===true&&r.chapter==='Electricity');
 const weak=[...new Set(recent.slice(0,5).flatMap(r=>r.items||[]).filter(q=>!q.correct).map(q=>q.topic).filter(Boolean))];
 const fixed=mode==='quick'||mode==='daily'||mode==='experiment'||mode==='league',target=mode==='league'?20:fixed?5:20;
 const level=mode==='smart'?(recent.length?(recent[0].score/recent[0].total>=.8?'Hard':recent[0].score/recent[0].total<.5?'Easy':'Moderate'):'Mixed'):'Mixed';
 function setup(){
  shell.dataset.examActive='';shell.replaceChildren();
  const header=make('div',undefined,'p4fc-hero');header.append(make('h2',titleFor(mode)),make('p','CBSE · Class 10 · Electricity'));shell.append(header);
  const fields=make('div',undefined,'p4fc-form');
  const field=(name,values,initial)=>{const w=make('label',name),s=make('select');for(const x of values)s.add(new Option(String(x),String(x)));s.value=String(initial);w.append(s);fields.append(w);return s;};
  const difficulty=field('Difficulty',['Mixed','Easy','Moderate','Hard'],level);
  const count=field('Questions',[5,10,15,20,25,30],target);
  const duration=field('Minutes',[5,10,15,20,30,45,60],mode==='league'?30:fixed?5:30);
  if(fixed){count.disabled=true;duration.disabled=true;if(['daily','league','experiment'].includes(mode))difficulty.disabled=true;}
  const format=field('Question type',['Objective'], 'Objective');format.disabled=true;
  shell.append(fields);
  if(mode==='comeback')shell.append(make('p',weak.length?'Prioritises concepts you missed in previous customized tests.':'Complete a customized test to unlock targeted revision; this first attempt uses mixed concepts.','p4fc-note'));
  if(mode==='league')shell.append(make('p','Weekly common practice paper. No official national rank or certificate is issued.','p4fc-note'));
  if(mode==='experiment')shell.append(make('p','Interpret laboratory observations and apply circuit concepts.','p4fc-note'));
  if(mode==='smart')shell.append(make('p','Suggested difficulty uses the most recent customized test. You may adjust it.','p4fc-note'));
  const info=make('p',undefined,'p4fc-note');info.setAttribute('role','status');shell.append(info);
  const start=button('Start assessment',()=>{
   const n=Number(count.value),mins=Number(duration.value);
   const qs=C.select({difficulty:difficulty.value,count:n,seed:mode==='daily'?new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Kolkata'}):mode==='league'?Math.floor((Date.now()+19800000)/604800000):undefined,weak:mode==='comeback'?weak:[],numerical:mode==='numerical',experiment:mode==='experiment'});
   if(qs.length!==n){info.textContent='Only '+qs.length+' matching questions are available. Reduce the question count or choose Mixed.';return;}
   run(qs,mins);
  },'p4fc-btn primary');
  const update=()=>{const n=C.select({difficulty:difficulty.value,count:30,numerical:mode==='numerical',experiment:mode==='experiment'}).length;
   for(const opt of count.options)opt.disabled=Number(opt.value)>n;
   if(Number(count.value)>n)count.value=[5,10,15,20,25,30].filter(v=>v<=n).pop()||'5';
   info.textContent=n+' matching questions · 1 mark each · No negative marking.';start.disabled=n<Number(count.value);};
  difficulty.onchange=update;count.onchange=update;update();
  shell.append(start);
 }
 function run(qs,minutes){
  shell.dataset.examActive='1';const a=Array(qs.length).fill(null);let i=0,done=false,interval,observer;
  const deadline=Date.now()+minutes*60000;
  shell.replaceChildren();
  const line=make('div',undefined,'p4fc-exam-header'),clock=make('strong','', 'p4fc-clock'),progress=make('span');line.append(progress,clock);
  const numbers=make('div',undefined,'p4fc-numbers'),question=make('div',undefined,'p4fc-question'),nav=make('div',undefined,'p4fc-actions');
  const prev=button('Previous',()=>{if(i>0){i--;draw()}}),next=button('Next',()=>{if(i<qs.length-1){i++;draw()}});
  const finish=button('Submit',()=>{const skips=a.filter(v=>v===null).length;if(confirm('Submit assessment? '+skips+' unanswered question(s).'))submit(false)},'p4fc-btn primary');
  nav.append(prev,next,finish);shell.append(line,numbers,question,nav);
  function draw(){
   progress.textContent=a.filter(v=>v!==null).length+' / '+qs.length+' answered';numbers.replaceChildren();
   qs.forEach((q,j)=>{const b=button(String(j+1),()=>{i=j;draw()},'p4fc-num');b.dataset.answered=String(a[j]!==null);b.setAttribute('aria-current',String(i===j));b.setAttribute('aria-label','Question '+(j+1)+(a[j]!==null?', answered':''));numbers.append(b)});
   const q=qs[i];question.replaceChildren(make('small',q.difficulty+' · '+q.topic),make('h3',(i+1)+'. '+q.question));
   q.options.forEach((o,k)=>{const b=button(letters[k]+'.  '+o,()=>{a[i]=k;draw()},'p4fc-choice');b.setAttribute('aria-pressed',String(a[i]===k));question.append(b)});
   if(a[i]!==null)question.append(button('Clear answer',()=>{a[i]=null;draw()},'p4fc-btn subtle'));
   prev.disabled=i===0;next.disabled=i===qs.length-1;
  }
  function tick(){if(!shell.isConnected){cleanup();return;}const left=Math.max(0,Math.ceil((deadline-Date.now())/1000));clock.textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0');if(left<=0)submit(true);}
  function cleanup(){clearInterval(interval);observer?.disconnect();}
  function submit(expired){if(done)return;done=true;cleanup();shell.dataset.examActive='';const s=C.score(qs,a);
   const record={title:titleFor(mode)+' · Electricity',date:new Date().toISOString(),chapter:'Electricity',challenge:true,total:s.total,score:s.correct,stats:s,items:qs.map((q,j)=>({id:q.id,topic:q.topic,question:q.question,options:Object.fromEntries(q.options.map((o,k)=>[letters[k],o])),answer:letters[q.answer],selected:a[j]===null?null:letters[a[j]],correct:a[j]===q.answer,explanation:q.explanation}))};
   const saved=!preview&&typeof onSave==='function'?onSave(record):false;
   results(record,expired,saved);
  }
  function results(record,expired,saved){
   const s=record.stats;shell.replaceChildren();const hero=make('div',undefined,'p4fc-hero');hero.append(make('h2',expired?'Time is up':'Assessment completed'),make('div',s.correct+' / '+s.total,'p4fc-score'),make('p',s.percent+'% · '+s.correct+' correct · '+s.incorrect+' incorrect · '+s.unattempted+' unattempted'));shell.append(hero);
   shell.append(make('p',preview?'Preview only — this attempt is not saved.':saved?'Saved to your practice history.':'Result not saved to your account.','p4fc-note'));
   const summary=make('div',undefined,'p4fc-topic-list');for(const topic of new Set(record.items.map(q=>q.topic))){const items=record.items.filter(q=>q.topic===topic);const n=items.filter(q=>q.correct).length;summary.append(make('p',topic+' · '+n+'/'+items.length));}shell.append(summary);
   const review=make('div',undefined,'p4fc-review');for(const [n,q] of record.items.entries()){const detail=make('details',undefined,'p4fc-review-item');detail.append(make('summary',(n+1)+'. '+q.question+' · '+(q.correct?'Correct':q.selected===null?'Unattempted':'Incorrect')),make('p','Your answer: '+(q.selected?q.options[q.selected]:'Not answered')),make('p','Correct answer: '+q.options[q.answer]),make('p',q.explanation));review.append(detail);}shell.append(review);
   const row=make('div',undefined,'p4fc-actions');row.append(button('New attempt',setup),button('Back',back));shell.append(row);
  }
  draw();tick();interval=setInterval(tick,250);observer=new MutationObserver(()=>{if(!shell.isConnected)cleanup()});observer.observe(host,{childList:true}); 
 }
 setup();
}
const definitions=[
 {id:'circuit',name:'Circuit Master',topic:'Electricity · resistance',desc:'Build a circuit that matches the target resistance.',glyph:'⚡',levels:[{a:6,b:3,target:2},{a:4,b:8,target:12},{a:8,b:8,target:4}]},
 {id:'light',name:'Light Hunter',topic:'Reflection',desc:'Adjust the incident angle so a reflected ray reaches its target.',glyph:'🔦',levels:[{target:35},{target:60},{target:20}]},
 {id:'motion',name:'Motion Racer',topic:'Motion · speed',desc:'Choose speed and time to stop at the requested distance.',glyph:'🏎',levels:[{target:24},{target:35},{target:48}]},
 {id:'balance',name:'Balance Master',topic:'Force · moments',desc:'Place a mass at the exact distance to balance a lever.',glyph:'⚖',levels:[{mass:3,distance:4},{mass:5,distance:2},{mass:4,distance:6}]},
 {id:'wave',name:'Wave Rider',topic:'Sound · waves',desc:'Tune the frequency to match the target wave.',glyph:'〰',levels:[{target:2},{target:4},{target:6}]},
 {id:'vector',name:'Vector Quest',topic:'Vectors · displacement',desc:'Choose horizontal and vertical displacement to reach the target.',glyph:'➚',levels:[{x:3,y:2},{x:-2,y:4},{x:4,y:-3}]},
 {id:'gravity',name:'Gravity Explorer',topic:'Gravitation',desc:'Choose the orbital speed for a circular orbit in a simplified model.',glyph:'🪐',levels:[{r:4,mu:100},{r:9,mu:144},{r:16,mu:144}]}
];
function matchGames(chapter){const c=String(chapter||'').toLowerCase();let ids=[];
 if(/electri|current|circuit|magnet/.test(c))ids.push('circuit');
 if(/light|eye|optic|reflect|refract/.test(c))ids.push('light');
 if(/motion|kinematic|measure|speed|friction|force/.test(c))ids.push('motion');
 if(/force|moment|lever|balance|work/.test(c))ids.push('balance');
 if(/sound|wave|oscillat/.test(c))ids.push('wave');
 if(/vector|motion.plane/.test(c))ids.push('vector');
 if(/gravit|solar|space/.test(c))ids.push('gravity');
 return [...new Set(ids)];
}
function games(host,{chapter='',onGameComplete,onlyMatch=false}={}){
 const shell=make('section',undefined,'p4fc-shell');host.replaceChildren(shell);
 const recommended=matchGames(chapter);
 function list(){
  shell.replaceChildren();const hero=make('div',undefined,'p4fc-hero');hero.append(make('h2','Play & Learn'),make('p','Experiment, solve and master physics.'));shell.append(hero);
  const grid=make('div',undefined,'p4fc-game-grid');const all=definitions.slice().sort((a,b)=>(recommended.includes(b.id)?1:0)-(recommended.includes(a.id)?1:0)).filter(x=>!onlyMatch||recommended.includes(x.id));
  for(const game of all){const b=button('',()=>play(game,0,0),'p4fc-game-card');b.append(make('span',game.glyph,'p4fc-glyph'),make('strong',game.name),make('small',game.topic),make('span',game.desc,'p4fc-game-desc'));if(recommended.includes(game.id))b.append(make('small','For this chapter','p4fc-recommended'));grid.append(b)}
  if(!all.length)grid.append(make('p','No games mapped to this chapter yet.'));
  shell.append(grid);
 }
 function play(game,level,stars){
  shell.replaceChildren();const l=game.levels[level];const hero=make('div',undefined,'p4fc-hero');hero.append(make('h2',game.name),make('p','Level '+(level+1)+' of '+game.levels.length+' · '+stars+' ★'));shell.append(hero);
  const stage=make('div',undefined,'p4fc-stage'),controls=make('div',undefined,'p4fc-form'),task=make('p',undefined,'p4fc-task'),status=make('p','Adjust the controls, then check your solution.','p4fc-note');status.setAttribute('role','status');
  const inputs={};const slider=(id,label,min,max,val,step=1)=>{const w=make('label',label),out=make('output',String(val)),s=make('input');s.type='range';s.min=min;s.max=max;s.step=step;s.value=val;s.setAttribute('aria-label',label);s.oninput=()=>{out.textContent=s.value;draw()};w.append(out,s);controls.append(w);inputs[id]=s;};
  const choice=(id,label,values)=>{const w=make('label',label),s=make('select');for(const v of values)s.add(new Option(v,v));s.onchange=draw;inputs[id]=s;w.append(s);controls.append(w);};
  const v=id=>Number(inputs[id].value);
  if(game.id==='circuit'){task.textContent='Connect '+l.a+' Ω and '+l.b+' Ω to obtain '+l.target+' Ω.';choice('wiring','Connection',['Series','Parallel']);}
  if(game.id==='light'){task.textContent='Send the reflected ray towards the target at '+l.target+'° from the normal.';slider('angle','Incident angle (°)',0,80,10);}
  if(game.id==='motion'){task.textContent='Travel exactly '+l.target+' m at constant speed.';slider('speed','Speed (m/s)',1,12,3);slider('time','Time (s)',1,12,2);}
  if(game.id==='balance'){task.textContent='Left: '+l.mass+' kg at '+l.distance+' m. Balance with a 2 kg mass on the right.';slider('distance','Right distance (m)',1,15,3,.5);}
  if(game.id==='wave'){task.textContent='Match the reference wave by changing frequency.';slider('f','Frequency (Hz)',1,8,1);}
  if(game.id==='vector'){task.textContent='Move your probe to ('+l.x+', '+l.y+') m.';slider('x','Horizontal x (m)',-5,5,0);slider('y','Vertical y (m)',-5,5,0);}
  if(game.id==='gravity'){task.textContent='Radius '+l.r+' units, gravitational parameter '+l.mu+' units³/s². Select circular orbital speed.';slider('speed','Speed (units/s)',1,8,2,.1);}
  const svg=(body)=>'<svg viewBox="0 0 500 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+game.name+' experiment">'+body+'</svg>';
  let result=false,explanation='';
  function draw(){
   let art='',metric='';
   const line=(x1,y1,x2,y2,color='#7c3aed',w=4,dash='')=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+color+'" stroke-width="'+w+'" stroke-linecap="round" '+(dash?'stroke-dasharray="'+dash+'"':'')+'/>';
   const circle=(x,y,r,color)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+color+'"/>';
   const rect=(x,y,w,h,color)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="5" fill="'+color+'"/>';
   const text=(x,y,t)=>'<text x="'+x+'" y="'+y+'" font-size="14" font-weight="700" text-anchor="middle" fill="#32116b">'+t+'</text>';
   if(game.id==='circuit'){const series=inputs.wiring.value==='Series',r=series?l.a+l.b:l.a*l.b/(l.a+l.b);result=Math.abs(r-l.target)<.01;metric='Equivalent resistance: '+fmt(r)+' Ω';explanation=series?'Series: R = R₁ + R₂.':'Parallel: R = R₁R₂/(R₁ + R₂).';
    art=line(48,48,450,48)+line(48,48,48,175)+line(48,175,450,175)+line(450,48,450,175)+rect(20,90,56,42,'#fbbf24')+text(48,116,'Cell');
    if(series){art+=rect(135,30,85,36,'#a78bfa')+rect(270,30,85,36,'#a78bfa')+text(177,53,l.a+' Ω')+text(312,53,l.b+' Ω');}
    else{art+=line(110,48,110,112)+line(390,48,390,112)+line(110,112,390,112)+rect(205,30,90,36,'#a78bfa')+rect(205,94,90,36,'#60a5fa')+text(250,53,l.a+' Ω')+text(250,117,l.b+' Ω');}
   }
   if(game.id==='light'){const angle=v('angle'),rad=angle*Math.PI/180,t=l.target*Math.PI/180;result=angle===l.target;metric='Angle of reflection: '+angle+'°';explanation='The angle of incidence equals the angle of reflection, measured from the normal.';
    art=line(65,180,435,180,'#94a3b8',10)+line(250,20,250,180,'#94a3b8',2,'5 6')+line(250-155*Math.sin(rad),180-155*Math.cos(rad),250,180,'#f59e0b',5)+line(250,180,250+155*Math.sin(rad),180-155*Math.cos(rad),'#f59e0b',5)+circle(250+155*Math.sin(t),180-155*Math.cos(t),10,'#22c55e')+text(250,22,'Normal');}
   if(game.id==='motion'){const d=v('speed')*v('time');result=d===l.target;metric='Distance: '+d+' m';explanation='For constant speed, distance = speed × time.';art=line(40,165,460,165,'#64748b',9);const x=40+Math.min(d,70)*6;art+=line(40+l.target*6,45,40+l.target*6,178,'#16a34a',4,'6 4')+text(40+l.target*6,35,'Target')+rect(Math.min(x,445)-16,115,56,35,'#7c3aed')+circle(Math.min(x,445)-6,153,11,'#312e81')+circle(Math.min(x,445)+27,153,11,'#312e81');}
   if(game.id==='balance'){const left=l.mass*l.distance,right=2*v('distance');result=left===right;metric='Left moment / g: '+left+' kg·m | Right moment / g: '+fmt(right)+' kg·m';explanation='A lever balances when clockwise and anticlockwise moments are equal.';const tilt=Math.max(-20,Math.min(20,(right-left)*2));art='<path d="M250 122L210 205H290Z" fill="#94a3b8"/><g transform="rotate('+tilt+' 250 120)">'+line(35,120,465,120,'#7c3aed',8)+rect(250-l.distance*13-18,80,36,38,'#f59e0b')+text(250-l.distance*13,102,l.mass+'kg')+rect(250+v('distance')*13-18,80,36,38,'#60a5fa')+text(250+v('distance')*13,102,'2kg')+'</g>';}
   if(game.id==='wave'){const f=v('f');result=f===l.target;metric='Your frequency: '+f+' Hz';explanation='Matching the number of oscillations in the same time means matching frequency.';const path=(freq,y)=>Array.from({length:401},(_,x)=>(x===0?'M':'L')+(50+x)+','+(y-28*Math.sin(2*Math.PI*freq*x/400))).join(' ');art=line(50,70,450,70,'#cbd5e1',1)+line(50,160,450,160,'#cbd5e1',1)+'<path d="'+path(l.target,70)+'" fill="none" stroke="#16a34a" stroke-width="3"/><path d="'+path(f,160)+'" fill="none" stroke="#7c3aed" stroke-width="3"/>'+text(87,32,'Reference')+text(87,120,'Your wave');}
   if(game.id==='vector'){const x=v('x'),y=v('y');result=x===l.x&&y===l.y;metric='Displacement: ('+x+', '+y+') m';explanation='Horizontal and vertical components locate the final position.';for(let j=-5;j<=5;j++){art+=line(250+j*20,15,250+j*20,215,'#e2e8f0',1)+line(150,115+j*20,350,115+j*20,'#e2e8f0',1);}art+=line(150,115,350,115,'#64748b',2)+line(250,15,250,215,'#64748b',2)+circle(250+l.x*20,115-l.y*20,9,'#16a34a')+line(250,115,250+x*20,115-y*20,'#7c3aed',4)+circle(250+x*20,115-y*20,6,'#7c3aed');}
   if(game.id==='gravity'){const speed=v('speed'),target=Math.sqrt(l.mu/l.r);result=Math.abs(speed-target)<.051;metric='Selected speed: '+fmt(speed)+' units/s';explanation='For a circular orbit, v = √(GM/r) = '+fmt(target)+' units/s.';const radius=30+l.r*4;art=circle(250,115,28,'#f59e0b')+'<circle cx="250" cy="115" r="'+radius+'" stroke="#16a34a" stroke-width="2" stroke-dasharray="6 5" fill="none"/>'+circle(250+radius,115,10,'#7c3aed')+line(250+radius,115,250+radius,115-speed*10,'#7c3aed',4)+text(250,121,'M');}
   stage.innerHTML=svg(art);stage.append(make('strong',metric,'p4fc-metric'));
  }
  let solved=false;const check=button('Check solution',()=>{draw();if(result&&!solved){solved=true;stars++;status.textContent='Correct! '+explanation;status.dataset.state='good';check.disabled=true;next.hidden=false;}else if(!solved){status.textContent='Not yet. '+explanation;status.dataset.state='retry';}},'p4fc-btn primary');
  const next=button(level+1===game.levels.length?'Finish game':'Next level',()=>{if(level+1<game.levels.length)play(game,level+1,stars);else{shell.replaceChildren();const done=make('div',undefined,'p4fc-hero');done.append(make('h2','Mission complete!'),make('div',stars+' / '+game.levels.length+' ★','p4fc-score'),make('p',game.name));shell.append(done,button('Play another game',list));onGameComplete?.(game.id,stars);}},'p4fc-btn primary');next.hidden=true;
  const row=make('div',undefined,'p4fc-actions');row.append(button('All games',list),check,next);shell.append(task,stage,controls,status,row);draw();
 }
 list();
}
function simulations(host,items,scope){
 host.replaceChildren();if(Array.isArray(items)&&items.length){
  for(const s of items){if(typeof s.html!=='string'||!s.html.trim())continue;const d=make('details',undefined,'p4fc-review-item');d.append(make('summary',s.title||'Simulation'));d.ontoggle=()=>{if(d.open&&!d.querySelector('iframe')){const frame=make('iframe');frame.title=s.title||'Simulation';frame.setAttribute('sandbox','allow-scripts');frame.srcdoc=s.html;frame.className='p4fc-sim-frame';d.append(frame)}};host.append(d)}
  if(host.children.length)return;
 }
 const description=make('p','No dedicated chapter simulation yet. Explore the interactive simulation library.','p4fc-note');const link=make('a','Open simulation library','p4fc-btn primary');const q=new URLSearchParams({board:scope.board,grade:scope.grade,chapter:scope.chapter});link.href='/Simulations/?'+q;link.target='_blank';link.rel='noopener';host.append(description,link);
}
function flashcards(host,data){host.replaceChildren();if(!Array.isArray(data)||!data.length){host.append(make('p','No flash cards published for this chapter.','p4fc-note'));return;}const grid=make('div',undefined,'p4fc-game-grid');const plain=value=>{const template=document.createElement('template');template.innerHTML=String(value||'').replace(/<br\s*\/?\s*>/gi,'\n').replace(/<sup>(.*?)<\/sup>/gi,'^($1)').replace(/<sub>(.*?)<\/sub>/gi,'_($1)');return template.content.textContent};for(const card of data){let flipped=false;const b=button(plain(card.front),()=>{flipped=!flipped;b.textContent=plain(flipped?card.back:card.front);b.setAttribute('aria-pressed',String(flipped))},'p4fc-game-card');b.setAttribute('aria-pressed','false');grid.append(b)}host.append(grid);}
g.P4FChallenges={assessment,games,simulations,flashcards,scopeOptions,labels,matchGames};
})(globalThis);