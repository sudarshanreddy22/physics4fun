/* Account-scoped next-level tools, mounted within the existing workspace navigation. */
(()=>{
'use strict';
const C=window.P4FNextCore;
if(!C)return;
const E=(tag,text,cls)=>{const n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;return n};
const B=(text,fn,secondary=false)=>{const b=E('button',text,'nl-button'+(secondary?' secondary':''));b.type='button';b.onclick=fn;return b};
const card=(parent,title)=>{const p=E('section',null,'nl-card');if(title)p.append(E('h3',title));parent.append(p);return p};
const row=(p,...children)=>{const r=E('div',null,'nl-row');r.append(...children);p.append(r);return r};
const field=(p,name,type='text',value='')=>{const l=E('label',name,'nl-label'),i=E(type==='textarea'?'textarea':'input');if(type!=='textarea')i.type=type;i.value=value;l.append(i);p.append(l);return i};
const choice=(p,name,options,initial)=>{const l=E('label',name,'nl-label'),s=E('select');for(const [v,t] of options){const o=E('option',t);o.value=v;s.append(o)}if(initial)s.value=initial;l.append(s);p.append(l);return s};
const status=p=>{const s=E('p','','nl-muted');s.setAttribute('role','status');p.append(s);return s};
function download(name,text){const u=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'})),a=E('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}
const local=(ctx,key,fallback)=>{try{return JSON.parse(localStorage.getItem('p4f-next:'+ctx.uid+':'+key))??fallback}catch{return fallback}};
function store(ctx,key,value){try{localStorage.setItem('p4f-next:'+ctx.uid+':'+key,JSON.stringify(value));return true}catch{return false}}
function speak(text,lang='en-IN'){if(!('speechSynthesis'in window))return false;window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang=lang;window.speechSynthesis.speak(u);return true}
function mastery(p,ctx){const data=C.mastery(ctx.read('practice'));if(!data.length){card(p).append(E('p','Complete a mock test to build your chapter mastery map.'));return}for(const g of data){const c=card(p,g.name);c.append(E('p',g.percent+'% · '+g.attempts+' submitted test(s)','nl-big'));const prog=E('progress');prog.max=100;prog.value=g.percent;c.append(prog,E('small','Based on '+g.score+' of '+g.total+' recorded marks. '+(g.percent<60?'Revise this chapter first.':g.percent<80?'Practise to strengthen understanding.':'Keep revising regularly.'),'nl-muted'))}p.append(B('Review & Improve',()=>ctx.go('studentReview')))}
function practice(p,ctx,daily=false){
 const list=C.recommended(ctx.read('practice'),ctx.profile.grade),state=local(ctx,'practice',{answers:[],daily:{}}),c=card(p,daily?'Daily Challenge':'Personalized practice');
 if(!daily){const weak=C.mastery(ctx.read('practice'))[0];c.append(E('small',weak?'Suggested practice based on lowest chapter score: '+weak.name+'. Choose a related topic below.':'Choose a concept to begin. Recommendations improve with recorded mock results.','nl-muted'))}
 const inputTopic=daily?null:choice(c,'Concept',list.map(t=>[t.id,t.name]),list[0].id);
 const prompt=E('h3'),answer=field(c,'Answer','number');answer.step='any';answer.inputMode='decimal';c.insertBefore(prompt,answer.parentNode);
 const msg=status(c),sol=E('p');c.append(sol);let q,done=false;
 const check=B('Check answer',()=>{if(done||answer.value.trim()===''||!Number.isFinite(answer.valueAsNumber)){if(!done)msg.textContent='Enter a numerical answer.';return}done=true;const correct=Math.abs(answer.valueAsNumber-q.value)<1e-8;const record={topic:q.id,correct,at:Date.now()};state.answers=[record,...state.answers].slice(0,500);if(daily)state.daily[C.day()]={correct};const keys=Object.keys(state.daily).sort().slice(-90);state.daily=Object.fromEntries(keys.map(k=>[k,state.daily[k]]));const saved=store(ctx,'practice',state);msg.textContent=(correct?'Correct! +10 XP':'Keep practising. Correct answer: '+q.value+' '+q.unit)+(saved?'':' · Not saved; device storage unavailable.');sol.textContent=q.solution;check.disabled=true;stats()});
 const hint=B('Hint',()=>{sol.textContent=C.find(q.id).formula},true);const next=B('Next question',()=>show(),true);row(c,check,hint,...(daily?[]:[next]));const score=E('div',null,'nl-card');p.append(score);
 function stats(){const right=state.answers.filter(x=>x.correct).length;score.replaceChildren(E('strong',right*10+' XP','nl-big'),E('p',right+' / '+state.answers.length+' correct · '+Object.keys(state.daily).length+' daily challenges completed'),E('small','Practice points on this device only; not a school ranking.','nl-muted'))}
 function show(){q=daily?C.daily(ctx.profile.grade):C.question(inputTopic.value,Math.random());done=daily&&!!state.daily[C.day()];prompt.textContent=q.prompt+(q.unit?' ('+q.unit+')':'');answer.value='';check.disabled=done;msg.textContent=done?'Today’s challenge is complete. Come back tomorrow.':'';sol.textContent=done?q.solution:'';stats()}if(inputTopic)inputTopic.onchange=show;show();
}
function flashcards(p,ctx){const topics=C.recommended(ctx.read('practice'),ctx.profile.grade),data=local(ctx,'cards',{}),c=card(p),count=E('small',null,'nl-muted');c.append(count);let queue,index=0,revealed=false;
 const title=E('h3'),body=E('div',null,'nl-formula');c.append(title,body);const reveal=B('Reveal formula',()=>{revealed=true;render()},true),again=B('Review tomorrow',()=>rate(false),true),good=B('Got it',()=>rate(true));row(c,reveal,again,good);
 function rate(known){if(!revealed||!queue[index])return;data[queue[index].id]=C.schedule(data[queue[index].id],known);if(!store(ctx,'cards',data)){count.textContent='Device storage unavailable; progress not saved.';return}index++;revealed=false;render()}
 function render(){const t=queue[index];count.textContent=(queue.length-index)+' cards due · '+topics.length+' starter concepts';title.textContent=t?.name||'All caught up';body.textContent=t?(revealed?t.formula+' — '+t.fact:'Recall the formula and explain what it means.'):'Review again tomorrow or choose the Formula Book.';reveal.disabled=!t||revealed;again.disabled=good.disabled=!t||!revealed}
 queue=topics.filter(t=>!data[t.id]||data[t.id].due<=C.day());render();
}
function planner(p,ctx,note=false){const key=note?'notebook':'planner',items=local(ctx,key,[]),c=card(p,note?'My Notebook':'Study Planner'),input=field(c,note?'Note':'Study task','textarea');input.maxLength=1200;const date=note?null:field(c,'Due date','date',C.day());const list=E('div',null,'nl-grid'),msg=status(c);p.append(list);
 c.append(B(note?'Save note':'Add task',()=>{if(!input.value.trim()||(!note&&!date.value))return;items.unshift({id:crypto.randomUUID(),text:input.value.trim(),date:date?.value||C.day(),done:false});if(store(ctx,key,items.slice(0,100))){if(items.length>100)items.pop();input.value='';show()}else{items.shift();msg.textContent='Could not save to device.'}}));
 function show(){list.replaceChildren();for(const item of items){const x=card(list);x.append(E('p',item.text),E('small',item.date+(item.done?' · Complete':''),'nl-muted'));row(x,...(!note?[B(item.done?'Reopen':'Complete',()=>{item.done=!item.done;if(!store(ctx,key,items))item.done=!item.done;show()},true)]:[]),B('Edit',()=>{const edit=field(x,'Edit','textarea',item.text);edit.maxLength=1200;x.append(B('Save changes',()=>{if(!edit.value.trim())return;const prior=item.text;item.text=edit.value.trim();if(!store(ctx,key,items)){item.text=prior;msg.textContent='Could not save changes.'}show()}))},true),B('Delete',()=>{const i=items.indexOf(item);items.splice(i,1);if(!store(ctx,key,items))items.splice(i,0,item);show()},true))}if(!items.length)list.append(E('small','Nothing saved yet.','nl-muted'))}show();
 c.append(B('Export text',()=>download(key+'.txt',items.map(i=>i.date+' '+(i.done?'[Complete] ':'')+i.text).join('\n\n')),true),E('small','Saved for your signed-in account on this device.','nl-muted'));
}
function formula(p,ctx,voice=false){const c=card(p),search=field(c,'Search formulas','search'),l=E('div',null,'nl-grid');p.append(l);const topics=C.recommended(ctx.read('practice'),ctx.profile.grade);function show(){l.replaceChildren();for(const t of topics.filter(t=>(t.name+' '+t.formula+' '+t.fact).toLowerCase().includes(search.value.toLowerCase()))){const f=card(l,t.name);f.append(E('div',t.formula,'nl-formula'),E('p',t.fact));f.append(B('Listen',()=>{if(!speak(t.name+'. '+t.fact))f.append(E('small','Speech is unavailable in this browser.'))},true))}}search.oninput=show;show();c.append(B('Download formula notes',()=>download('physics4fun-formulas.txt',topics.map(t=>t.name+'\n'+t.formula+'\n'+t.fact).join('\n\n')),true));if(voice)c.append(E('small','Uses your device’s speech voices; no microphone is required.','nl-muted'))}
function search(p,ctx){const c=card(p),q=field(c,'Search visited resources and starter formulas','search'),out=E('div',null,'nl-grid');p.append(out);
 function update(){out.replaceChildren();let count=0;for(const v of ctx.read('recent').filter(v=>[v.name,v.label,v.sheet,v.board].join(' ').toLowerCase().includes(q.value.toLowerCase()))){count++;card(out,v.name||v.slug).append(E('small',[v.board,v.label,v.sheet].filter(Boolean).join(' · '),'nl-muted'),B('Open resource',()=>ctx.resume(v)))}for(const t of C.recommended([],ctx.profile.grade).filter(t=>(t.name+' '+t.formula).toLowerCase().includes(q.value.toLowerCase()))){count++;card(out,t.name).append(E('p',t.formula),E('p',t.fact))}if(!count)out.append(E('p','No matching resources. Open Learn to browse the full curriculum.'))}q.oninput=update;update();c.append(B('Browse full curriculum',()=>ctx.go('learn'),true))}
function lab(p,ctx,model=false){
 const c=card(p),pick=choice(c,'Experiment / model',[['vector','Vector addition'],['wave','Wave motion'],['ohm','Ohm’s law'],['area','Rotatable cuboid'] ],model?'area':'vector'),controls=E('div',null,'nl-grid'),visual=document.createElementNS('http://www.w3.org/2000/svg','svg'),value=E('div',null,'nl-formula'),explain=E('p');visual.setAttribute('viewBox','0 0 400 250');visual.classList.add('nl-visual');c.append(controls,visual,value,explain);
 function slider(name,min,max,step,v){const i=field(controls,name,'range',v);i.min=min;i.max=max;i.step=step;i.oninput=draw;return i}let a,b;function setup(){controls.replaceChildren();if(pick.value==='area'){a=slider('Rotate horizontally',-180,180,1,35);b=slider('Rotate vertically',-90,90,1,25)}else if(pick.value==='vector'){a=slider('Vector A (N)',1,10,1,4);b=slider('Vector B (N)',1,10,1,3)}else if(pick.value==='wave'){a=slider('Frequency (Hz)',1,5,.5,2);b=slider('Wavelength (m)',1,5,.5,2)}else{a=slider('Current (A)',1,5,.5,2);b=slider('Resistance (Ω)',1,10,1,4)}draw()}
 function draw(){const x=+a.value,y=+b.value;let shape='';if(pick.value==='vector'){const X=60+x*19,Y=210-y*16;shape='<defs><marker id="nlarr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#6d28d9"/></marker></defs><g stroke="#6d28d9" stroke-width="3" fill="none" marker-end="url(#nlarr)"><path d="M60 210H'+X+'"/><path d="M60 210V'+Y+'"/><path d="M60 210L'+X+' '+Y+'"/></g><path d="M'+X+' 210V'+Y+'H60" stroke="#9f7aea" stroke-dasharray="5 5" fill="none"/><g fill="#5421a8" font-size="14"><text x="100" y="235">A = '+x+' N</text><text x="70" y="35">B = '+y+' N</text><text x="'+(X+8)+'" y="'+Y+'">R</text></g>';value.textContent='R = '+Math.hypot(x,y).toFixed(2)+' N';explain.textContent='Perpendicular components form a right triangle. Change either magnitude.'}
 else if(pick.value==='wave'){const pts=Array.from({length:351},(_,i)=>(25+i)+','+(125-55*Math.sin(i/350*2*Math.PI*10/y))).join(' ');shape='<path d="M25 125H375" stroke="#c4b5fd"/><polyline points="'+pts+'" stroke="#6d28d9" stroke-width="3" fill="none"/><text x="25" y="220" fill="#5421a8">Position (0–10 m) · snapshot</text>';value.textContent='v = '+x+' × '+y+' = '+(x*y).toFixed(1)+' m/s';explain.textContent='Wavelength changes the spatial wave shape. Frequency changes its speed for this model.'}
 else if(pick.value==='ohm'){shape='<path d="M70 85H155l10-14 15 28 15-28 15 28 15-28 10 14H330V180H215M185 180H70Z" fill="none" stroke="#6d28d9" stroke-width="4"/><path d="M185 160v40M215 170v20" stroke="#6d28d9" stroke-width="4"/><g fill="#5421a8" font-size="16"><text x="153" y="54">R = '+y+' Ω</text><text x="90" y="150">I = '+x+' A</text><text x="236" y="210">V = '+x*y+' V</text></g>';value.textContent='V = IR = '+x*y+' V';explain.textContent='Ideal circuit with a single ohmic resistor.'}
 else{const rad=Math.PI/180,A=x*rad,B=y*rad,verts=[[-1,-.7,-.4],[1,-.7,-.4],[1,.7,-.4],[-1,.7,-.4],[-1,-.7,.4],[1,-.7,.4],[1,.7,.4],[-1,.7,.4]].map(([x,y,z])=>{const X=x*Math.cos(A)+z*Math.sin(A),Z=-x*Math.sin(A)+z*Math.cos(A),Y=y*Math.cos(B)-Z*Math.sin(B);return [200+X*90,125+Y*90]});shape=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]].map(([i,j])=>'<line x1="'+verts[i][0]+'" y1="'+verts[i][1]+'" x2="'+verts[j][0]+'" y2="'+verts[j][1]+'" stroke="#6d28d9" stroke-width="3"/>').join('');value.textContent='Cuboid · 6 faces · 12 edges · 8 vertices';explain.textContent='Rotate the wireframe around two independent axes.'}visual.innerHTML=shape}pick.onchange=setup;setup();
}
const aiTools={'AI Personal Tutor':'tutor','Ask P4F':'tutor','AI Teaching Assistant':'assistant','Lesson Planner':'lesson','Notes Generator':'notes','AI Flashcards':'flashcards','Presentation Draft':'presentation','Diagram Plan':'diagram','Simulation Plan':'simulation','Formula Generator':'formulas','Automatic Remarks':'remarks','AI Feedback Draft':'evaluation','Blueprint Generator':'blueprint','Remedial Worksheets':'remedial','AI Mind Maps':'mindmap'};
function aiDrafts(ctx){const v=local(ctx,'ai-creations',[]);return Array.isArray(v)?v.filter(x=>x&&typeof x.id==='string'&&typeof x.text==='string'&&typeof x.name==='string'&&Number.isFinite(x.at)):[]}
function saveAiDraft(ctx,entry){if(!ctx.current())return false;const list=aiDrafts(ctx);if(list.some(x=>x.id===entry.id))return true;if(list.length>=100)return false;return store(ctx,'ai-creations',[entry,...list])}
function creations(p,ctx){
 const box=card(p),hint=E('small','Private to this signed-in account on this device. Question papers remain in Paper Library.','nl-muted'),search=field(box,'Find a saved creation','search'),msg=status(box),list=E('div',null,'nl-grid');box.prepend(hint);p.append(list);
 function render(){list.replaceChildren();const q=search.value.trim().toLowerCase(),items=aiDrafts(ctx).filter(x=>(x.name+' '+x.text).toLowerCase().includes(q));if(!items.length){list.append(E('p',q?'No matching creations.':'No saved creations yet. Generate a draft in AI Studio.'));return}
  for(const x of items){const item=card(list,x.name),detail=E('details'),summary=E('summary','View creation'),content=E('div',x.text,'nl-answer');detail.append(summary,content);item.append(E('small',new Date(x.at).toLocaleString('en-IN'),'nl-muted'),detail);
   row(item,B('Copy',async()=>{try{await navigator.clipboard.writeText(x.text);msg.textContent='Copied.'}catch{detail.open=true;msg.textContent='Clipboard unavailable; select text manually.'}},true),B('Download',()=>download(x.name.replace(/[^a-z0-9]+/gi,'-').toLowerCase()+'.txt',x.text),true),B('Delete',async()=>{if(!await window.P4FUI.confirm('Delete this saved AI creation?')||!ctx.current()||!p.isConnected)return;if(store(ctx,'ai-creations',aiDrafts(ctx).filter(d=>d.id!==x.id))){msg.textContent='Creation deleted.';render()}else msg.textContent='Could not save changes.'},true))
  }
 }search.oninput=render;render()
}
const teachingExamples={
 assistant:'Explain Newton’s third law using everyday examples, misconceptions and a quick classroom activity.',
 lesson:'Plan a 40-minute lesson on vectors with learning objectives, demonstration, guided practice and exit questions.',
 notes:'Create structured notes on motion in a straight line, including definitions, formulas and solved examples.',
 presentation:'Draft 8 classroom slides on sound waves, with diagrams, examples and a short recap.',
 simulation:'Plan an interactive simulation of projectile motion, including adjustable variables, observations and questions.',
 diagram:'Draft a labelled ray diagram plan for reflection from a plane mirror, with step-by-step drawing instructions.',
 formulas:'Create a formula summary for kinematics with symbols, SI units and conditions of use.',
 flashcards:'Create 12 question-and-answer flashcards on exponents and powers, from basic to applied.',
 mindmap:'Draft a concept hierarchy for force and laws of motion, with related examples and connections.',
 blueprint:'Draft a 20-mark assessment blueprint on vectors, balancing concept understanding and numerical application.',
 remedial:'Create a remedial worksheet for confusion between distance and displacement, with worked examples and answers.',
 remarks:'Draft constructive remarks for a learner who understands concepts but needs more numerical practice.',
 evaluation:'Draft academic feedback for a learner who makes sign errors in vector components, with specific next steps.',
 tutor:'Why do objects of different masses fall at the same rate in a vacuum? Explain with an example.'
};
async function ai(p,ctx,name){
 const student=ctx.role==='student',tool=aiTools[name];
 p.className+=' nl-ai-workbench';
 const c=card(p);c.className+=' nl-ai-form';
 const setup=E('div',null,'nl-ai-settings');c.append(setup);
 const grade=student?null:choice(setup,'Class',Array.from({length:12},(_,i)=>[String(i+1),'Class '+(i+1)]),'9');
 const lang=choice(setup,'Language',[['English','English'],['Telugu','Telugu'],['Hindi','Hindi']],'English');
 const prompt=field(c,student?'Your question':'Topic & instructions','textarea');prompt.maxLength=4000;prompt.rows=5;
 prompt.placeholder=student?'Type your curriculum question…':'Enter the topic, learning goal and any specific requirements…';
 const extras=E('div',null,'nl-ai-extras'),count=E('small','0 / 4000','nl-muted');
 const updateCount=()=>{count.textContent=prompt.value.length+' / 4000'};
 prompt.oninput=updateCount;
 const example=B('Use example',()=>{prompt.value=teachingExamples[tool]||'';updateCount();prompt.focus?.()},true);
 extras.append(example,count);c.append(extras);
 const consent=E('label',null,'nl-ai-consent'),accept=E('input');accept.type='checkbox';
 consent.append(accept,E('span','Send this academic prompt to Gemini. Do not include personal or confidential information.'));c.append(consent);
 const msg=E('p','','nl-ai-status');msg.setAttribute('role','status');msg.setAttribute('aria-live','polite');
 const resultPanel=card(p);resultPanel.className+=' nl-ai-result';resultPanel.hidden=true;
 const resultHead=E('div',null,'nl-ai-result-head'),heading=E('h3','Generated draft'),saved=E('small','','nl-ai-save-state');resultHead.append(heading,saved);
 const out=E('div',null,'nl-answer'),actions=E('div',null,'nl-ai-actions'),resultMsg=E('p','','nl-ai-status');
 resultMsg.setAttribute('role','status');resultMsg.setAttribute('aria-live','polite');
 resultPanel.append(resultHead,out,actions,resultMsg);
 const button=B(student?'Ask tutor':'Generate draft',async()=>{
  if(button.disabled)return;
  const value=prompt.value.trim();
  if(!value||!accept.checked){msg.textContent=!value?'Enter a topic or question first.':'Confirm AI processing before generating.';(!value?prompt:accept).focus?.();return}
  button.disabled=true;button.textContent='Generating…';c.setAttribute('aria-busy','true');msg.textContent='Preparing your draft…';
  const language=lang.value,selectedGrade=student?String(ctx.profile.grade):grade.value;
  try{
   const token=await ctx.account.getIdToken();
   const response=await fetch('https://physics4fun-paper-api.vercel.app/api/generate',{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify({mode:student?'tutor':'teaching-tool',tool,prompt:value,grade:selectedGrade,language}),signal:AbortSignal.timeout(160000)});
   const result=await response.json();
   if(!response.ok||typeof result.text!=='string'||!result.text.trim())throw Error(result.error||'AI unavailable. Try again shortly.');
   if(!p.isConnected||!ctx.current())return;
   out.textContent=result.text;actions.replaceChildren();resultPanel.hidden=false;saved.textContent='';
   msg.textContent='';resultMsg.textContent='Review facts, answers and calculations before use.';
   const entry={id:globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2),name,at:Date.now(),text:result.text};
   const markSaved=()=>{saveButton.disabled=true;saveButton.textContent='Saved to AI Creations';saved.textContent='Saved on this device'};
   const saveButton=B('Save to AI Creations',()=>{if(saveAiDraft(ctx,entry)){markSaved();resultMsg.textContent='Saved privately on this device.'}else resultMsg.textContent='Could not save. Download the draft or remove an older creation.'},true);
   if(!student&&saveAiDraft(ctx,entry))markSaved();
   else if(!student)resultMsg.textContent+=' Device storage unavailable or library full; download the text.';
   actions.append(saveButton,B('Copy',async()=>{try{await navigator.clipboard.writeText(result.text);resultMsg.textContent='Copied.'}catch{resultMsg.textContent='Clipboard unavailable; select the result manually.'}},true),B('Download text',()=>download(tool+'.txt',result.text),true),B('Read aloud',()=>{if(!speak(result.text,{English:'en-IN',Telugu:'te-IN',Hindi:'hi-IN'}[language]))resultMsg.textContent='Speech is unavailable.'},true));
   if(!student)ctx.record('generation',{title:name,format:'Teaching tool',count:0});
  }catch(e){if(p.isConnected&&ctx.current())msg.textContent=e.message||'AI temporarily unavailable.'}
  finally{button.disabled=false;button.textContent=student?'Ask tutor':'Generate draft';c.setAttribute('aria-busy','false')}
 });
 button.className+=' nl-ai-generate';c.append(button,msg,E('small',student?'Student AI requires administrator activation. Verify AI-generated explanations.':'Uses your shared Gemini allowance. Outputs are text drafts for teacher review.','nl-muted'));
}
function subscription(p,ctx){const c=card(p,'Plans'),g=E('div',null,'nl-grid');c.append(g);for(const [name,price,desc] of [['Free','₹0','Existing learning tools'],[ctx.role==='student'?'Student Pro':'Teacher Pro',ctx.role==='student'?'₹149 / month':'₹299 / month','Proposed premium plan · Payments not enabled']]){const n=card(g,name);n.append(E('strong',price,'nl-big'),E('p',desc))}const s=status(c);(async()=>{try{const {fs,db,uid}=ctx,ref=fs.doc(db,'subscriptions',uid),snap=await fs.getDoc(ref);if(!ctx.current()||!p.isConnected)return;if(snap.exists()){const data=snap.data(),end=data.startedAt?.toMillis()+data.trialDays*86400000;s.textContent=end>Date.now()?'Trial ends '+new Date(end).toLocaleDateString('en-IN'):'Trial expired; free access remains.'}else{const b=B('Start 7-day trial',async()=>{b.disabled=true;try{await fs.setDoc(ref,{status:'trial',trialDays:7,startedAt:fs.serverTimestamp()});s.textContent='7-day trial recorded. No payment or automatic renewal.'}catch(e){s.textContent='Unable to start trial. Check account access.';b.disabled=false}});c.append(b);s.textContent='Free plan · No card required.'}}catch{s.textContent='Subscription status unavailable.'}})()}
function offline(p,ctx){const c=card(p,'Offline learning pack'),topics=C.recommended([],ctx.profile.grade);c.append(E('p','Download a self-contained starter formula and numerical practice pack. It can be opened without internet.'),B('Download practice pack',()=>{const questions=topics.map(t=>C.question(t.id,C.day()));download('Physics4Fun-offline-pack.txt',topics.map(t=>t.name+'\n'+t.formula+'\n'+t.fact).join('\n\n')+'\n\nPractice\n'+questions.map((q,i)=>(i+1)+'. '+q.prompt).join('\n')+'\n\nAnswers\n'+questions.map((q,i)=>(i+1)+'. '+q.solution+' '+q.unit).join('\n'))}));}
function reports(p,ctx){const c=card(p,'Learning report'),data=C.mastery(ctx.read('practice'));c.append(E('p',data.length?'Chapter-level scores from your recorded mock tests.':'No submitted mock tests yet.'),B('Download progress report',()=>download('Physics4Fun-progress.txt',['Physics4Fun learning report',C.day(),...data.map(x=>x.name+': '+x.percent+'% ('+x.score+'/'+x.total+' marks, '+x.attempts+' tests)')].join('\n'))));}
async function controls(p,ctx){
 const c=card(p,'AI service & quota'),msg=status(c);
 try{const token=await ctx.account.getIdToken(),r=await fetch('https://physics4fun-paper-api.vercel.app/api/generate',{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify({mode:'quota'}),signal:AbortSignal.timeout(15000)}),v=await r.json();if(!r.ok)throw Error(v.error||'Quota status unavailable');if(!p.isConnected||!ctx.current())return;msg.textContent=v.ready?'Shared Gemini is configured. Provider availability may vary.':'AI configuration incomplete.';c.append(E('strong',v.remaining+' / '+v.limit+' requests left','nl-big'),E('small','Quota resets '+new Date(v.resetAt).toLocaleString('en-IN')+'. No paid fallback.','nl-muted'))}catch(e){msg.textContent=e.message}
 c.append(B('Connection settings',()=>ctx.go('settings'),true),E('small','Student tutoring requires the administrator’s server-side opt-in.','nl-muted'));
}
async function schools(p,ctx){const c=card(p,'Registered schools'),msg=status(c);try{const values=await window.p4fSchoolMetrics();if(!p.isConnected||!ctx.current())return;msg.remove();const g=E('div',null,'nl-grid');c.append(g);['Registered','Active','Pending'].forEach((name,i)=>card(g,name).append(E('strong',String(values[i]),'nl-big')));c.append(B('Manage schools',()=>{p.replaceChildren();window.p4fSchools(p)},true),E('small','Account counts only; verified school-member performance is not connected.','nl-muted'))}catch{msg.textContent='School counts unavailable.'}}
function security(p,ctx){const c=card(p,'Permissions & history');c.append(E('p','Review user access, activity, audit logs and recycle bin through the existing Manage section.'),B('Manage users and audit history',()=>ctx.go('activity')),B('Review teacher assignments',()=>ctx.go('studentAssignments'),true),E('small','This is a navigation shortcut, not an independent security scan.','nl-muted'))}
const handlers={'AI Creations':creations,'Maths4Physics':(p,c)=>{if(window.P4FMaths)window.P4FMaths.mount(p,c);else p.append(E('p','Maths4Physics could not load. Refresh and try again.'))},'AI Control Centre':controls,'School Analytics':schools,'Security Centre':security,'Smart Practice':practice,'Daily Challenge':(p,c)=>practice(p,c,true),'Chapter Mastery':mastery,'My Knowledge Map':mastery,'Flashcards':flashcards,'Smart Revision':flashcards,'Study Planner':planner,'Daily Learning Plan':planner,'My Notebook':(p,c)=>planner(p,c,true),'Formula Book':formula,'Voice Learning':(p,c)=>formula(p,c,true),'Smart Search':search,'Virtual Laboratory':lab,'What If? Experiments':lab,'3D Knowledge Library':(p,c)=>lab(p,c,true),'Offline Learning':offline,'Parent Report':reports,'Subscription':subscription,'Learning Streaks':(p,c)=>{const s=card(p);const days=c.read('days');s.append(E('strong',c.streak()+' day streak','nl-big'),E('p',days.length+' recorded learning days.'),E('small','Days reflect actual resource visits.','nl-muted'))}};
window.P4FNext={has:name=>!!(handlers[name]||aiTools[name]||name==='Live Classroom'),mount(parent,name,ctx){const p=E('div',null,'p4f-next-workbench');parent.append(p);if(name==='Live Classroom'){if(window.P4FLiveClassroom)window.P4FLiveClassroom.mount(p,ctx,{E,B,card,row,field,choice,status});else p.append(E('p','Classroom module could not load.'));return}if(handlers[name])handlers[name](p,ctx);else if(aiTools[name])ai(p,ctx,name)}};
})();

