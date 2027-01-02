(() => {
'use strict';
let ui, user, fs, bell, inbox=[], updates=[], error='', unsub=[], clock, captureTimer;
const el=(tag,text,cls)=>{
  const n=document.createElement(tag);
  if(text!==undefined)n.textContent=text;
  if(cls)n.className=cls;
  return n;
};
const action=(label,fn,cls='')=>{
  const b=el('button',label,cls);b.type='button';b.onclick=fn;return b;
};
const box=(title,parent=ui.home)=>{
  const n=el('div',undefined,'hubBox');
  if(title)n.append(el('h2',title));
  parent.append(n);return n;
};
const day=(date=new Date())=>new Date(date.getTime()+330*60000).toISOString().slice(0,10);
const fmt=t=>new Date(t).toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short'});
function read(key){
  if(!user)return [];
  try{const value=JSON.parse(localStorage.getItem('p4f-'+key+':'+user.uid)||'[]');return Array.isArray(value)?value:[]}catch{return []}
}
let activity, syncStatus='Saved on this device', lastView='',lastHistory='';
async function recordActivity(kind,data={},id){
  if(!user||!fs)return false;
  const session=user;
  const event={kind,title:String(data.title||'').slice(0,300),board:String(data.board||'').slice(0,80),grade:String(data.grade||'').slice(0,20),format:String(data.format||'').slice(0,80),count:Math.min(25,Math.max(0,Math.floor(Number(data.count)||0))),createdAt:fs.serverTimestamp()};
  try{
    const ref=id?fs.doc(session.db,'users',session.uid,'activityHistory',id):fs.doc(fs.collection(session.db,'users',session.uid,'activityHistory'));
    await fs.setDoc(ref,event);return true;
  }catch{return false}
}
function write(key,items){
  const old=read(key);
  if(!saveLocal(key,items))return false;
  activity?.changed(key,old,items);
  return true;
}
function saveLocal(key,items){
  if(!user)return false;
  try{localStorage.setItem('p4f-'+key+':'+user.uid,JSON.stringify(items));return true}
  catch{notice('Browser storage is full or unavailable. Changes could not be saved.');return false}
}
function notice(text){
  let n=document.getElementById('hubStatus');
  if(!n){n=el('div');n.id='hubStatus';n.setAttribute('role','status');document.body.append(n)}
  n.textContent=text;n.hidden=false;clearTimeout(n.timer);n.timer=setTimeout(()=>n.hidden=true,4600);
}
const frame=()=>ui.panel.querySelector('iframe')?.contentWindow;
const api=()=>frame()?.p4fSession;
const key=x=>[x.board,x.grade,x.slug,x.section,x.group,x.sheet,x.level].join('|');
const caption=x=>[x.className,x.name,x.group,x.sheet||x.label,x.sheet&&x.level,x.sheet&&Number.isInteger(x.question)?'Q'+(x.question+1):''].filter(Boolean).join(' · ');
const role=()=>ui.admin?'admin':ui.teacher?'teacher':'student';
const visitCaption=x=>[x.className,x.name,x.group,x.sheet||x.label,x.sheet&&x.level].filter(Boolean).join(' · ');
function capture(){
  if(document.visibilityState==='hidden'||!user||ui.panel.hidden||frame()?.p4fAccountKey!==user.uid){lastView='';lastHistory='';return}
  const x=api()?.current();if(!x)return;
  const recent=read('recent'), today=day();
  const view=JSON.stringify([key(x),x.question,today]);
  const historyKey=key(x)+'|'+today;
  // Count a new resource visit (or a return after leaving), not every question tap.
  // Keep the section label in the existing event format field.
  if(fs&&lastHistory!==historyKey){lastHistory=historyKey;recordActivity('learn',{title:visitCaption(x),format:x.label,board:x.board,grade:x.grade});}
  if(lastView===view)return;
  if(!ui.admin&&!ui.teacher){const visits=read('student-visits');if(!visits.some(v=>key(v)===key(x)))write('student-visits',[{...x,at:Date.now()},...visits].slice(0,2000));}
  lastView=view;
  write('recent',[{...x,day:today,at:Date.now()},...recent.filter(v=>key(v)!==key(x))].slice(0,15));
  const days=read('days');if(!days.includes(today))write('days',[today,...days].slice(0,730));
}
function resume(x){
  try{
    if(!x)return ui.go('learn');
    if(!api()||frame().p4fAccountKey!==user?.uid)throw Error('Curriculum is still loading. Try again shortly.');
    api().resume(x);window.p4fShowReader();window.scrollTo(0,0);
  }catch(e){notice(e.message)}
}
function streak(){
  const dates=new Set(read('days')), d=new Date();let count=0;
  if(!dates.has(day(d)))d.setTime(d.getTime()-86400000);
  while(dates.has(day(d))){count++;d.setTime(d.getTime()-86400000)}
  return count;
}
function history(parent,kind='recent'){
  const rows=read(kind);
  if(!rows.length)parent.append(el('p',kind==='recent'?'Open a resource in Learn to start your history.':'Use the star beside a recent resource to save it.'));
  for(const x of rows){
    const line=el('div',undefined,'hubLine');
    const saved=read('stars').some(y=>key(y)===key(x));
    const star=action(saved?'★':'☆',()=>{
      const rest=read('stars').filter(y=>key(y)!==key(x));
      if(write('stars',saved?rest:[{...x,at:Date.now()},...rest])){parent.replaceChildren();history(parent,kind)}
    });
    star.setAttribute('aria-label',saved?'Remove favourite':'Save favourite');
    if(ui.admin){line.classList.add('hubRecentRow');const open=action('',()=>resume(x),'hubRecentOpen');const icon=el('span','', 'hubRecentIcon');icon.innerHTML='<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 4h6l2 2h8v14H4zM8 11h8M8 15h6"/></svg>';const info=el('span');const parts=caption(x).split(' · ');info.append(el('strong',parts[1]||parts[0]),el('small',[parts[0],...parts.slice(2)].join(' · ')));open.append(icon,info);star.classList.add('hubMiniAction');line.append(open,star)}else line.append(action(caption(x),()=>resume(x)),star);parent.append(line);
  }
}
function accelerationReview(q,parent){
 const raw=String(q.question||'').replace(/\\text\{([^}]+)\}/g,'$1').replace(/\\mathrm\{([^}]+)\}/g,'$1').replace(/[{}$]/g,'').replace(/\\,/g,' ');
 if(!/acceleration/i.test(raw)||!/velocity/i.test(raw)||/deceleration|retardation|gravity|vertical|negative/i.test(raw))return;
 const am=raw.match(/(-?\d+(?:\.\d+)?)\s*m\s*\/\s*s(?:²|\^2|2)/i),tm=raw.match(/(\d+(?:\.\d+)?)\s*(?:seconds?|s\b)(?!\s*[²^2])/i),um=raw.match(/(?:initial velocity|initial speed|velocity of|speed of)\s*(?:is|of|=|:)?\s*(-?\d+(?:\.\d+)?)\s*m\s*\/\s*s\b/i);
 if(!am||!tm||(!um&&!/from rest|starts at rest|initially at rest/i.test(raw)))return;
 const initial=um?Number(um[1]):0,acc=Number(am[1]),duration=Number(tm[1]);if(initial<0||acc<0||duration<=0||![initial,acc,duration].every(Number.isFinite))return;
 const details=el('details',undefined,'mistake-solution');details.append(el('summary','▶ Acceleration simulation'));parent.append(details);
 let frame=0,playing=false,last=0,t=0;const wrap=el('div');wrap.style.cssText='display:grid;gap:8px;padding:8px 0;min-width:0';details.append(wrap);
 const controls=el('div');controls.style.cssText='display:flex;gap:6px;flex-wrap:wrap';wrap.append(controls);
 const play=action('▶ Play',()=>{if(playing){stop();return}if(t>=Number(time.max))t=0;playing=true;last=0;play.textContent='Ⅱ Pause';frame=requestAnimationFrame(tick)}),reset=action('↺ Reset',()=>{stop();u.value=initial;a.value=acc;time.value=0;t=0;draw()}),full=action('⛶ Full screen',()=>{if(document.fullscreenElement)document.exitFullscreen?.();else wrap.requestFullscreen?.().catch(()=>{})});controls.append(play,reset,full);
 wrap.style.background='var(--paper,#fff)';const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 340 240');svg.style.cssText='width:100%;max-height:360px;display:block';wrap.append(svg);
 const values=el('strong');values.style.cssText='text-align:center;font-size:14px';wrap.append(values);
 function slider(label,min,max,step,value){const row=el('label',label);row.style.cssText='display:grid;gap:3px;font-size:12px';const input=el('input');input.type='range';input.min=min;input.max=max;input.step=step;input.value=value;input.style.width='100%';row.append(input);wrap.append(row);return input}
 const u=slider('Initial velocity (m/s)',0,Math.max(10,initial),0.5,initial),a=slider('Acceleration (m/s²)',0,Math.max(4,acc),0.5,acc),time=slider('Time (s)',0,duration,'any',0);
 const formula=el('p');formula.style.cssText='text-align:center;margin:0;font-weight:700';wrap.append(formula);
 function stop(){playing=false;cancelAnimationFrame(frame);play.textContent='▶ Play';last=0}
 function tick(now){if(!playing||!wrap.isConnected||!details.open){stop();return}if(last)t=Math.min(duration,t+(now-last)/1000);last=now;draw();if(t>=duration)stop();else frame=requestAnimationFrame(tick)}
 function draw(){const vi=Number(u.value),ac=Number(a.value),v=vi+ac*t,d=vi*t+ac*t*t/2,maxD=Math.max(1,vi*duration+ac*duration*duration/2),maxV=Math.max(1,vi+ac*duration),x=30+245*d/maxD,gx=38+275*t/duration,gy=215-85*v/maxV;time.value=t;values.textContent='t = '+t.toFixed(1)+' s  ·  v = '+v.toFixed(1)+' m/s  ·  s = '+d.toFixed(1)+' m';formula.textContent='v = u + at = '+vi+' + '+ac+' × '+t.toFixed(1)+' = '+v.toFixed(1)+' m/s';
 svg.innerHTML='<rect x="12" y="72" width="316" height="18" rx="4" fill="#777483"/><path d="M15 81H325" stroke="white" stroke-dasharray="10 7"/><g transform="translate('+x+' 0)"><rect x="-15" y="51" width="36" height="17" rx="5" fill="#7841d5"/><path d="M-9 51L-3 42H10L17 51" fill="#b89af7"/><circle cx="-8" cy="70" r="5" fill="#34303d"/><circle cx="14" cy="70" r="5" fill="#34303d"/></g><text x="15" y="13" font-size="11" fill="#2681d8">Velocity: '+v.toFixed(1)+' m/s</text><text x="15" y="28" font-size="11" fill="#b76a14">Acceleration: '+ac+' m/s²</text><path d="M'+x+' 37h'+(v/maxV*38)+'" stroke="#2681d8" stroke-width="3"/><text x="15" y="105" font-size="10" fill="currentColor">0 m</text><text x="325" y="105" text-anchor="end" font-size="10" fill="currentColor">'+maxD.toFixed(1)+' m</text><path d="M38 125V215H318" stroke="currentColor" fill="none"/><path d="M38 215V'+(215-85*vi/maxV)+'L'+gx+' '+gy+'V215Z" fill="#7841d5" opacity=".15"/><path d="M38 '+(215-85*vi/maxV)+'L313 '+(215-85*(vi+ac*duration)/maxV)+'" stroke="#7841d5" stroke-width="2" fill="none"/><circle cx="'+gx+'" cy="'+gy+'" r="4" fill="#7841d5"/><text x="38" y="120" font-size="10" fill="currentColor">Velocity (m/s)</text><text x="313" y="230" text-anchor="end" font-size="10" fill="currentColor">Time (s)</text><text x="34" y="140" text-anchor="end" font-size="9" fill="currentColor">'+maxV.toFixed(1)+'</text><text x="313" y="225" font-size="9" fill="currentColor">'+duration+'</text>';
 }
 for(const input of [u,a,time])input.oninput=()=>{stop();t=Number(time.value);draw()};details.addEventListener('toggle',()=>{if(!details.open)stop()});draw();
}
function progressData(){
 const all=[...read('student-visits'),...read('recent'),...read('student-completed')], sheetKey=x=>[x.board,x.grade,x.slug,x.group,x.sheet].join('|'), sheets=new Map(all.filter(x=>x.sheet).map(x=>[sheetKey(x),x])), completed=new Set(read('student-completed').filter(x=>x.sheet).map(sheetKey)), chapters=new Map(all.filter(x=>x.slug).map(x=>[[x.board,x.grade,x.slug].join('|'),x]));
 return {sheets,completed,chapters,records:read('practice').filter(r=>Number(r.total)>0&&Number.isFinite(Number(r.score)))};
}
function studentWorksheet(parent){
 parent.replaceChildren();const all=[...read('student-visits'),...read('recent'),...read('student-completed')],sheets=new Map(all.filter(x=>x.sheet).map(x=>[key(x),x])),completed=read('student-completed');
 const list=el('section');list.append(el('h3','Worksheet progress'));for(const [k,x] of [...sheets].slice(0,12)){const row=el('div',undefined,'hubLine');const done=completed.some(y=>key(y)===k);row.append(action(caption(x),()=>resume(x)),action(done?'Completed ✓':'Mark complete',()=>{const old=read('student-completed');if(write('student-completed',done?old.filter(y=>key(y)!==k):[{...x,at:Date.now()},...old]))studentWorksheet(parent)}));list.append(row)}if(!sheets.size)list.append(el('p','Visit a worksheet to begin tracking progress.'));list.append(el('small','Worksheet completion is marked by you; visiting alone does not count.'));parent.append(list);
}

function gameProgress(uid){try{const data=JSON.parse(localStorage.getItem('p4f-game-progress:'+uid)||'{}');return data&&typeof data==='object'&&!Array.isArray(data)?data:{}}catch{return {}}}
function studentProgress(parent){
 if(!user)return;
 const medal=gameProgress(user.uid),entries=Object.entries(medal).filter(([k,v])=>Number.isInteger(v)&&v>0&&v<=3);
 const xp=entries.reduce((sum,[k,v])=>sum+10*v,0);
 const explorer=el('section',undefined,'p4fc-explorer');
 explorer.append(el('strong','Physics Explorer'),el('span',xp+' XP · '+entries.length+' game badges'),el('small','Game achievements on this device'));
 parent.append(explorer);
 const {sheets,completed,chapters,records}=progressData(),scores=records.map(r=>100*Number(r.score)/Number(r.total)),pct=n=>Number.isFinite(n)?Math.round(n)+'%':'—',items=records.flatMap(r=>r.items||[]),attempted=items.filter(q=>q.selected!==null&&q.selected!==undefined&&q.selected!=='');
 const open=(name,fn)=>{parent.replaceChildren();ui.openSubsection(name,()=>ui.render());fn(parent)};
 const ranking=p=>p.append(el('p','Grade ranking is not available yet. Comparable cohort results are required.'));
 const average=scores.length?scores.reduce((a,b)=>a+b,0)/scores.length:NaN;
 const artwork={average:['Average score',9],trophy:['Best score',10],low:['Least score',5],target:['Accuracy',8],clipboard:['Worksheets visited',2],file:['Worksheets completed',8],book:['Chapters visited',0],calendar:['Learning days',6],medal:['Grade rank',10],flame:['Learning streak',9]};
 function metricIcon(kind){const [label,index]=artwork[kind];const original=ui.button(label,index,()=>{});const n=original.firstElementChild;n.classList.add('progressMetricIcon','progressVioletArt');return n}
 const performance=el('section',undefined,'progressHero'),hero=el('div',undefined,'progressHeroTop'),lead=action('',()=>ui.go('studentReview'));lead.className='progressHeroLead';const leadInfo=el('span',undefined,'progressMiniInfo');leadInfo.append(el('strong',pct(average)),el('small','Average mock score'));lead.append(metricIcon('average'),leadInfo);
 const ring=action('',()=>ui.go('studentReview'));ring.className='progressRing';ring.setAttribute('aria-label',records.length+' completed mocks');const arc=Number.isFinite(average)?Math.max(0,Math.min(100,average)):0;ring.innerHTML='<svg viewBox="0 0 90 90" aria-hidden="true"><circle cx="45" cy="45" r="35" fill="none" stroke="#ddd6fe" stroke-width="8"/><circle cx="45" cy="45" r="35" fill="none" stroke="#7c3aed" stroke-width="8" stroke-linecap="round" pathLength="100" stroke-dasharray="'+arc+' 100" transform="rotate(-90 45 45)"/></svg>';const ringText=el('span',undefined,'progressRingText');ringText.append(el('strong',String(records.length)),el('small','Mocks'));ring.append(ringText);hero.append(lead,ring);performance.append(hero);parent.append(performance);
 const highlights=el('div',undefined,'progressHighlights');performance.append(highlights);
 const grid=el('div',undefined,'progressLearningGrid');parent.append(grid);
 const metrics=[['Best',pct(scores.length?Math.max(...scores):NaN),'trophy','#b7791f'],['Least',pct(scores.length?Math.min(...scores):NaN),'low','#c2410c'],['Accuracy',pct(attempted.length?100*attempted.filter(q=>q.correct).length/attempted.length:NaN),'target','#047857'],['Visited',sheets.size,'clipboard','#8b5cf6'],['Completed',completed.size,'file','#8b5cf6'],['Chapters',chapters.size,'book','#8b5cf6'],['Learning days',read('days').length,'calendar','#8b5cf6'],['Grade rank','—','medal','#8b5cf6'],['Day streak',streak(),'flame','#8b5cf6']];
 for(const [i,[label,value,kind,color]] of metrics.entries()){const b=action('',()=>label==='Grade rank'?open('Grade Ranking',ranking):['Visited','Completed'].includes(label)?open('Worksheet Progress',studentWorksheet):i<3?ui.go('studentReview'):ui.go('activity'));b.className='progressMini';const info=el('span',undefined,'progressMiniInfo');info.append(el('strong',String(value)),el('small',label));b.append(metricIcon(kind),info);(i<3?highlights:grid).append(b)}
 for(const [label,value] of [['Mocks submitted',records.length],['Correct answers',attempted.filter(q=>q.correct).length],['Incorrect answers',attempted.filter(q=>!q.correct).length],['Unattempted',items.length-attempted.length]]){const b=action('',()=>ui.go('studentReview'));b.className='progressMini';const info=el('span',undefined,'progressMiniInfo');info.append(el('strong',String(value)),el('small',label));b.append(metricIcon('target'),info);highlights.append(b)}
 const groups=new Map();for(const r of records){const name=r.chapter||'Unclassified';const k=[r.board||'',r.grade||'',name].join('|');const g=groups.get(k)||{name,scores:[],visited:0,done:0};g.scores.push(100*r.score/r.total);groups.set(k,g)}
 for(const [k,x] of sheets){const name=x.name||x.slug||'Unclassified',id=[x.board||'',x.grade||'',name].join('|');const g=groups.get(id)||{name,scores:[],visited:0,done:0};g.visited++;if(completed.has(k))g.done++;groups.set(id,g)}
 const tools=ui.group('',parent);tools.classList.add('studentProgressSections');tools.append(ui.button('Review & Improve',8,()=>ui.go('studentReview')),ui.button('Worksheet Progress',2,()=>open('Worksheet Progress',studentWorksheet)),ui.button('My Activity',6,()=>ui.go('activity')),ui.button('Chapter Mastery',9,()=>open('Chapter Mastery',p=>{for(const g of groups.values())p.append(el('p',g.name+' · Mock average: '+pct(g.scores.length?g.scores.reduce((a,b)=>a+b,0)/g.scores.length:NaN)+' · Worksheets: '+g.done+'/'+g.visited));if(!groups.size)p.append(el('p','No chapter activity yet.'))})),ui.button('Grade Ranking',10,()=>open('Grade Ranking',ranking)),ui.button('Achievements',5,()=>open('Achievements',p=>{for(const [label,done] of [['First mock submitted',records.length>0],['Five mocks submitted',records.length>=5],['First worksheet completed',completed.size>0],['Seven-day learning streak',streak()>=7]])p.append(el('p',(done?'✓ ':'○ ')+label))})));
 const descriptions=['Review test answers','Track worksheet completion','Daily learning activity','Chapter-wise progress','Academic standing','Learning milestones'];
 [...tools.children].forEach((tile,i)=>{const label=tile.lastElementChild;if(!label)return;const name=el('strong',label.textContent);const detail=el('small',descriptions[i]||'');label.replaceChildren(name,detail);label.classList.add('progressSectionCopy');});

}
function studentReview(parent){
 if(!user)return;
 const shell=el('section',undefined,'studentReviewShell reviewUnified'),body=el('div',undefined,'reviewBody');const analysis=el('div',undefined,'p4f-activity-shell'),session=user;shell.append(analysis);parent.append(shell);shell.style.cssText='border:0;outline:0;box-shadow:none;padding:0;margin:0;width:100%;max-width:none;background:transparent';analysis.style.cssText='border:0;outline:0;box-shadow:none;padding:0;margin:0;width:100%;max-width:none;background:transparent';const flat=el('style');flat.textContent='.studentReviewShell.reviewUnified,.studentReviewShell.reviewUnified .p4f-activity-shell,.studentReviewShell.reviewUnified .p4f-activity-day,.studentReviewShell.reviewUnified .p4f-mock-attempt,.studentReviewShell.reviewUnified .p4f-mock-chart,.studentReviewShell.reviewUnified .inlineMockAnalysis,.studentReviewShell.reviewUnified .activityAnalysisSummary,.studentReviewShell.reviewUnified .p4f-question-review,.studentReviewShell.reviewUnified .p4f-review-body,.studentReviewShell.reviewUnified .p4f-review-question,.studentReviewShell.reviewUnified .p4f-question-list{border:0!important;outline:0!important;box-shadow:none!important;max-width:none!important;background:transparent!important}.studentReviewShell.reviewUnified .p4f-activity-day,.studentReviewShell.reviewUnified .p4f-review-question,.studentReviewShell.reviewUnified .p4f-question-list{padding-inline:0!important;margin-inline:0!important}.studentReviewShell.reviewUnified .p4f-mock-chart,.studentReviewShell.reviewUnified .p4f-mock-attempt,.studentReviewShell.reviewUnified .activityAnalysisSummary,.studentReviewShell.reviewUnified .p4f-review-question{border:1px solid rgba(139,92,246,.32)!important;border-radius:12px!important;padding:8px!important;box-sizing:border-box!important;margin-block:6px!important}.studentReviewShell.reviewUnified .p4f-filter-grid,.studentReviewShell.reviewUnified .p4f-review-body>.p4f-history-tabs{border:1px solid rgba(139,92,246,.25);border-radius:10px;padding:6px;box-sizing:border-box}';shell.prepend(flat);analysis.append(el('p','Loading mock analysis…'));firestoreFor(session.uid).then(({f,db})=>{if(analysis.isConnected&&user===session)return window.P4FAdminActivity.render(analysis,{fs:f,db,uid:session.uid,profile:session.profile,hideIdentity:true,view:'mocks',isCurrent:()=>analysis.isConnected&&user===session})}).catch(()=>{if(analysis.isConnected)analysis.replaceChildren(el('p','Mock analysis unavailable. Check your connection.'))});
}
function reviewMath(root){
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
 for(const node of nodes){if(node.parentElement.closest('svg,style,script,math,mjx-container'))continue;let t=node.nodeValue;
 t=t.replace(/<sup>(.*?)<\/sup>/gi,'^{$1}').replace(/<sub>(.*?)<\/sub>/gi,'_{$1}');
 if(!/[\\^_$]/.test(t))continue;
 if(!/\\\(|\\\[|\$/.test(t)&&/[\^_]|\\(?:frac|times|div|sqrt|cdot|left|right)/.test(t)){
 t=t.replace(/(?:[A-Za-z0-9]+|\([^()\n]+\))[\^_](?:\{[^{}]+\}|-?\d+|[A-Za-z])/g,m=>'\\('+m+'\\)');
 if(/\\(?:frac|times|div|sqrt|cdot|left|right)/.test(t)&&!t.includes('\\('))t='\\('+t+'\\)';
 }node.nodeValue=t;
 }
 const run=()=>{if(root.isConnected)window.MathJax?.typesetPromise?.([root]).catch(()=>{})};
 if(window.MathJax?.typesetPromise)run();else window.addEventListener('p4f-review-math-ready',run,{once:true});
}
function mistakes(parent){
 const records=read('practice');const storageKey='p4f-review-corrected:'+user.uid;let corrected=new Set();try{corrected=new Set(JSON.parse(localStorage.getItem(storageKey)||'[]'))}catch{}
 const all=records.flatMap((r,j)=>(r.items||[]).map((q,k)=>({...q,test:r.title,attempt:String(j),reviewKey:JSON.stringify([r.title,r.date,k])})));
 parent.classList.add('student-mistake');if(!records.length){parent.append(el('p','No attempted tests yet.'));return}
 const controls=el('div',undefined,'review-controls'),label=el('label'),select=el('select');select.setAttribute('aria-label','Select attempted test');select.add(new Option('All tests','all'));records.forEach((r,j)=>select.add(new Option(r.title||'Mock test',String(j))));label.append(select);
 const summary=el('div',undefined,'review-summary'),filter=el('select');filter.setAttribute('aria-label','Question type');[['all','All questions to review'],['wrong','Incorrect'],['skip','Unattempted'],['correct','Correct']].forEach(([v,t])=>filter.add(new Option(t,v)));const start=action('Start review →',()=>{items=filtered();i=0;if(items.length)draw();else review.replaceChildren(el('p','No questions in this selection.'))});const review=el('div',undefined,'review-content');const fields=el('div',undefined,'reviewFilterRow'),chapter=el('select');chapter.setAttribute('aria-label','Review chapter');chapter.add(new Option('All chapters','all'));for(const c of new Set(records.map(r=>r.chapter||'Other')))chapter.add(new Option(c,c));const chapterLabel=el('label');chapterLabel.append(chapter);fields.append(chapterLabel,label);const scoreLine=el('div',undefined,'reviewScoreLine');filter.hidden=true;start.hidden=true;controls.append(fields,scoreLine,summary);parent.replaceChildren(controls,review);chapter.onchange=()=>{select.replaceChildren(new Option('All tests','all'));records.forEach((r,j)=>{if(chapter.value==='all'||(r.chapter||'Other')===chapter.value)select.add(new Option(r.title||'Mock test',String(j)))});reset()};
 const unanswered=q=>q.selected===null||q.selected===undefined||q.selected==='';const selected=()=>all.filter(q=>(chapter.value==='all'||(records[Number(q.attempt)]?.chapter||'Other')===chapter.value)&&(select.value==='all'||q.attempt===select.value));const filtered=()=>selected().filter(q=>filter.value==='all'||(filter.value==='correct'?(q.correct||corrected.has(q.reviewKey)):filter.value==='skip'?(!q.correct&&!corrected.has(q.reviewKey)&&unanswered(q)):(!q.correct&&!corrected.has(q.reviewKey)&&!unanswered(q))));let items=[],i=0;
 function updateSummary(){const list=selected();const tests=records.filter((r,j)=>(chapter.value==='all'||(r.chapter||'Other')===chapter.value)&&(select.value==='all'||String(j)===select.value));const score=tests.reduce((n,r)=>n+(Number(r.score)||0),0),total=tests.reduce((n,r)=>n+(Number(r.total)||0),0);scoreLine.replaceChildren(el('span',score+'/'+total+' marks'),el('strong',total?Math.round(100*score/total)+'%':'—'));summary.replaceChildren(...[['all','All',list.length],['correct','Correct',list.filter(q=>q.correct||corrected.has(q.reviewKey)).length],['wrong','Incorrect',list.filter(q=>!q.correct&&!corrected.has(q.reviewKey)&&!unanswered(q)).length],['skip','Unattempted',list.filter(q=>!q.correct&&!corrected.has(q.reviewKey)&&unanswered(q)).length]].map(([key,t,n])=>{const cell=action('',()=>{filter.value=key;reset()});cell.setAttribute('aria-pressed',String(filter.value===key));cell.classList.add('reviewStatusButton');cell.dataset.status=key;cell.append(el('span',t,'reviewStatusLabel'),el('strong',String(n),'reviewStatusCount'));return cell}));}
 function reset(){review.replaceChildren();updateSummary();items=filtered();i=0;if(items.length)draw();else review.append(el('p','No questions in this selection.','reviewEmpty'))}select.onchange=reset;filter.onchange=reset;reset();
 function draw(){
 const q=items[i];parent.classList.add('student-mistake');const title=el('div',undefined,'mistake-head');const questionNumber=el('span',String(i+1),'reviewQuestionNumber');const questionMeta=el('div',undefined,'reviewQuestionMeta');questionMeta.append(questionNumber,el('small',q.test));title.append(questionMeta,el('strong',(i+1)+' / '+items.length));const progress=el('progress');progress.max=items.length;progress.value=i+1;review.replaceChildren(title,progress,el('p',q.question,'mistake-question'));
 const hint=el('p',q.selected?'Previous answer: '+(q.options?.[q.selected]||q.selected):'Previously unanswered','mistake-hint');const feedback=el('p','','mistake-feedback');feedback.setAttribute('role','status');const choices=el('div',undefined,'hubChoices');
 for(const [letter,text] of Object.entries(q.options||{})){const btn=action('',()=>{for(const x of choices.children)x.classList.remove('retry-correct','retry-wrong');const ok=letter===String(q.answer);btn.classList.add(ok?'retry-correct':'retry-wrong');feedback.textContent=ok?'Correct!':'Try again.';if(ok){corrected.add(q.reviewKey);try{localStorage.setItem(storageKey,JSON.stringify([...corrected]))}catch{}updateSummary()}});btn.classList.add('reviewOption');btn.append(el('span',letter,'reviewOptionLetter'),el('span',text,'reviewOptionText'));if(letter===String(q.selected)&&letter!==String(q.answer))btn.classList.add('previous-choice','reviewSelectedWrong');if(letter===String(q.answer))btn.classList.add('reviewAnswerCorrect');choices.append(btn)}
 const solution=el('details',undefined,'mistake-solution');solution.append(el('summary','View solution'),el('p','Answer: '+(q.options?.[q.answer]||q.answer)),el('p',q.explanation||''));const steps=el('div',undefined,'mistake-nav');const prev=action('← Previous',()=>{i--;draw()}),next=action('Next →',()=>{i++;draw()});prev.disabled=i===0;next.disabled=i===items.length-1;steps.append(prev,next);review.append(choices,hint,feedback,solution);accelerationReview(q,review);review.append(steps);reviewMath(review);
 }
}
function field(form,name,title,type='text',value='',options=[]){
  const label=el('label',title);
  const input=el(type==='select'||type==='textarea'?type:'input');
  if(input.tagName==='INPUT')input.type=type;
  for(const [v,t] of options)input.add(new Option(t,v));
  input.name=name;input.value=value;label.append(input);form.append(label);return input;
}
function diary(parent){
  const form=el('form'),last=read('recent')[0];
  field(form,'date','Lesson date','date',day()).required=true;
  field(form,'topic','Class and topic','text',last?caption(last):'').required=true;
  const notes=field(form,'notes','Covered today and next steps','textarea');notes.required=true;
  const save=el('button','Save lesson');save.type='submit';form.append(save);
  form.onsubmit=e=>{
    e.preventDefault();
    const item={...Object.fromEntries(new FormData(form)),at:Date.now(),id:crypto.randomUUID?.()||Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-')};
    if(write('diary',[item,...read('diary')])){parent.replaceChildren();diary(parent)}
  };
  parent.append(form);
  read('diary').forEach((d,i)=>{
    const row=box('',parent);row.append(el('strong',d.date+' · '+d.topic),el('p',d.notes),action('Delete',async()=>{
      if(await window.P4FUI.confirm('Delete this lesson entry?')&&write('diary',read('diary').filter((_,j)=>j!==i))){parent.replaceChildren();diary(parent)}
    }));
  });
}
function activePosts(){
  const t=Date.now();
  return inbox.filter(x=>x.start<=t&&(!x.end||x.end>t)).sort((a,b)=>b.start-a.start);
}
const postKey=x=>x.id+'@'+x.version;
let actionAlerts=[];
function badge(){
  if(!bell)return;
  const seen=new Set(read('seen'));
  const legacy=ui?.admin?Number(document.getElementById('notifications')?.dataset.unreadCount)||0:0;
   const total=activePosts().filter(x=>!seen.has(postKey(x))).length+actionAlerts.filter(x=>!seen.has(x.key)).length+legacy;
  bell.lastChild.textContent=total?(total>99?'99+':String(total)):'';bell.hidden=!user;
  bell.setAttribute('aria-label','Notifications · '+total+' unread');
}
function updateOnly(){
  badge();
  if(!user||ui.home.hidden)return;
  const list=ui.home.querySelector('[data-news]');
  if(list)showPosts(list);
  const alerts=ui.home.querySelector('[data-action-alerts]');if(alerts)showActionAlerts(alerts);
  const banner=ui.home.querySelector('[data-banner]');
  if(banner)intro(banner);
}
let newsMode='announcements';
function intro(parent){parent.replaceChildren();parent.hidden=true;return;
 const latest=activePosts()[0];parent.replaceChildren();parent.className='hubNewsQuick';
 for(const [mode,title,detail,path] of [['announcements','Announcements',latest?latest.title:'Notices','M3 11l13-5v12L3 13z M7 14l2 6h3l-2-5 M19 8l2-2 M19 16l2 2'],['updates','What’s new','Resource updates','M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z']]){
 const button=action('',()=>{newsMode=mode;ui.go('news')},'hubNewsTile');
 const icon=el('span');icon.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="'+path+'"/></svg>';
 const info=el('span');info.append(el('strong',title),el('small',detail));button.append(icon,info);parent.append(button);
 }
}
const newsStyle=el('style');newsStyle.textContent='#roleHome .hubNewsQuick{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}html body #roleHome .hubNewsTile{display:flex!important;align-items:center!important;gap:7px!important;min-height:44px!important;padding:6px!important;margin:0!important;text-align:left!important;border-radius:10px!important;background:var(--wash)!important;color:var(--ink)!important}#roleHome .hubNewsTile>span:first-child{display:grid;place-items:center;flex:0 0 30px;height:30px;background:#ede9fe;color:#6d28d9;border-radius:8px}#roleHome .hubNewsTile>span:last-child{min-width:0;display:flex;flex-direction:column}#roleHome .hubNewsTile strong{font-size:12px}#roleHome .hubNewsTile small{font-size:10px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}';document.head.append(newsStyle);
function summary(){
  if(!user)return;
  const row=el('div',undefined,'hubStart'),latest=read('recent')[0];
  const top=el('div');top.dataset.banner='';intro(top);
  const lead=action('',()=>resume(latest),'hubResume');
  lead.append(el('strong',latest?(ui.teacher?'Continue teaching':'Continue learning'):'Open learning resources'),el('small',latest?caption(latest):'Choose a chapter in Learn'));
  if(ui.admin)return;else if(ui.teacher)row.append(lead);
  if(!ui.admin&&!ui.teacher)row.append(el('strong',streak()+' day learning streak','hubStreak'));
  ui.home.append(row);
}
function showPosts(parent){
  const seen=new Set(read('seen'));parent.replaceChildren();
  if(error)parent.append(el('p',error));
  const posts=activePosts().filter(x=>parent.dataset.mode!=='unread'||!seen.has(postKey(x)));
  if(!posts.length&&!error&&parent.dataset.mode==='notices'){const empty=el('div',undefined,'hubEmptyNews');empty.append(el('strong','No announcements'),el('small','New notices will appear here.'));parent.append(empty);}
  if(!parent.closest('.hubUnifiedFeed')&&posts.some(x=>!seen.has(postKey(x)))){
    const header=el('div',undefined,'p4f-history-heading');header.append(el('strong',posts.filter(x=>!seen.has(postKey(x))).length+' unread'),action('Mark all read',()=>{write('seen',[...new Set([...posts.map(postKey),...read('seen')])].slice(0,500));updateOnly()}));parent.append(header);
  }
  for(const x of posts){
    const n=box('',parent);n.classList.add('p4f-notice');if(!seen.has(postKey(x)))n.classList.add('p4f-unread');
    n.append(el('small',fmt(x.start)),el('h3',x.title),el('p',x.body));
    if(!seen.has(postKey(x)))n.append(action('Mark as read',()=>{write('seen',[postKey(x),...read('seen')].slice(0,500));updateOnly()}));
  }
}
function localTime(ms){const d=new Date(ms);return new Date(ms-d.getTimezoneOffset()*60000).toISOString().slice(0,16)}
async function publish(record,id,remove=false){
  const ref=id?fs.doc(user.db,'announcements',id):fs.doc(fs.collection(user.db,'announcements'));
  const batch=fs.writeBatch(user.db);
  if(remove)batch.delete(ref);else batch.set(ref,record);
  batch.set(fs.doc(fs.collection(user.db,'announcementHistory')),{title:record.title,action:remove?'Deleted':id?'Edited':'Created',author:user.uid,time:fs.serverTimestamp()});
  await batch.commit();
}
function centre(parent,edit={}){
  parent.replaceChildren();
  if(error||!fs){parent.append(el('p',error||'Connecting to Firestore…'),action('Refresh',()=>centre(parent)));return}
  const form=el('form',undefined,'p4f-notice-form');
  const title=field(form,'title','Title','text',edit.title||'');title.required=true;title.maxLength=120;
  const body=field(form,'body','Message','textarea',edit.body||'');body.required=true;body.maxLength=3000;
  const audience=field(form,'audience','Audience','select',edit.audience||'all',[['all','Everyone'],['teacher','Teachers'],['student','Students']]);
  const grade=field(form,'grade','Student grade','select',edit.grade||'all',[['all','All grades'],...Array.from({length:12},(_,i)=>[String(i+1),'Grade '+(i+1)])]);
  audience.onchange=()=>{grade.disabled=audience.value!=='student';if(grade.disabled)grade.value='all'};audience.onchange();
  const start=field(form,'start','Show from · local time','datetime-local',localTime(edit.start||Date.now()));start.required=true;
  const end=field(form,'end','Hide after · optional','datetime-local',edit.end?localTime(edit.end):'');
  const save=el('button',edit.id?'Save changes':'Publish or schedule');save.type='submit';form.append(save);
  if(edit.id)form.append(action('Cancel',()=>centre(parent)));
  const msg=el('p');msg.setAttribute('role','status');form.append(msg);
  form.onsubmit=async e=>{
    e.preventDefault();
    const record={title:title.value.trim(),body:body.value.trim(),audience:audience.value,grade:grade.value,start:start.valueAsNumber?new Date(start.value).getTime():Date.now(),end:end.value?new Date(end.value).getTime():0,version:Date.now()};
    if(!record.title||!record.body||record.end&&record.end<=record.start){msg.textContent='Enter a title, message and valid date range.';return}
    save.disabled=true;msg.textContent='Saving…';
    try{await publish(record,edit.id);centre(parent);notice('Announcement saved.')}catch(e){msg.textContent=e.message;save.disabled=false}
  };
  parent.append(form,el('h3','All announcements'));if(!inbox.length)parent.append(el('p','No announcements yet.'));
  for(const x of [...inbox].sort((a,b)=>b.start-a.start)){
    const n=box('',parent),status=x.start>Date.now()?'Scheduled':x.end&&x.end<=Date.now()?'Expired':'Published';
    n.append(el('strong',x.title),el('p',status+' · '+x.audience+' · '+x.grade+' · '+fmt(x.start)),action('Edit',()=>centre(parent,x)),action('Delete',async()=>{
      if(!await window.P4FUI.confirm('Delete this announcement?'))return;
      try{await publish(x,x.id,true);centre(parent)}catch(e){notice(e.message)}
    }));
  }
}
async function audit(parent){
  if(!fs||error){parent.append(el('p',error||'Connecting…'));return}
  try{
    const log=await fs.getDocs(fs.query(fs.collection(user.db,'announcementHistory'),fs.orderBy('time','desc'),fs.limit(50)));
    if(log.empty)parent.append(el('p','No announcement changes yet.'));
    log.forEach(d=>{const x=d.data();parent.append(el('p',fmt(x.time.toMillis())+' · '+x.action+' · '+x.title))});
  }catch(e){parent.append(el('p',e.message))}
}
// Only probe known same-origin curriculum paths. Limit concurrent requests on panels.
const checks=new Map(),queue=[];
let running=0;
function pump(){
  while(running<3&&queue.length){
    const job=queue.shift();running++;
    job().finally(()=>{running--;pump()});
  }
}
function probe(url,force=false){
  const old=checks.get(url);
  if(old&&(!old.done||!force&&Date.now()-old.time<300000))return old.promise;
  const entry={time:Date.now()};
  entry.promise=new Promise(resolve=>{
    queue.push(async()=>{
      const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),5500),t=performance.now();
      let status='Unknown',modified=0;
      try{
        const r=await fetch(url,{method:'HEAD',signal:controller.signal,cache:force?'reload':'default'});
        if([404,410].includes(r.status))status='Missing';
        else if(r.ok&&!r.redirected&&/javascript|ecmascript/i.test(r.headers.get('Content-Type')||'')){
          status='Available';modified=Date.parse(r.headers.get('Last-Modified'))||0;
        }else if(r.status>=500)status='Server error';
      }catch{status='Network error'}
      finally{
        clearTimeout(timeout);entry.done=true;entry.time=Date.now();
        entry.result={url,status,modified,ms:Math.round(performance.now()-t)};resolve(entry.result);
      }
    });
    pump();
  });
  checks.set(url,entry);return entry.promise;
}
const staff=()=>ui?.admin||ui?.teacher;
async function firestoreFor(uid){
  const f=fs??await import('https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js');
  if(user?.uid!==uid)throw Error('Account changed. Sign in again.');return {f,db:user.db};
}
function paperServices(uid){
  return {
    record:(kind,data)=>user?.uid===uid?recordActivity(kind,data):false,
    paperCloud:{
      async list(){const {f,db}=await firestoreFor(uid);const snap=await f.getDocs(f.collection(db,'users',uid,'generatedPapers'));return snap.docs.map(d=>{try{return JSON.parse(d.data().payload)}catch{return null}}).filter(Boolean)},
      async put(p){const {f,db}=await firestoreFor(uid),payload=JSON.stringify(p);if(new TextEncoder().encode(payload).length>850000)throw Error('Paper too large for cloud storage.');await f.setDoc(f.doc(db,'users',uid,'generatedPapers',p.id),{owner:uid,payload,updatedAt:p.updatedAt})}
    },
    async publish(p){const {f,db}=await firestoreFor(uid);const fields=p.fields;
      const title=String(fields.fileName||fields.exam||fields.topics||'Question paper').slice(0,180);
      const questions=p.rows.map(q=>({question:String(q.question||''),marks:Number(q.marks)||1,section:String(q.section||''),sectionName:String(q.sectionName||''),type:String(q.type||'')}));
      const payload=JSON.stringify({questions,optionStyle:fields.optionStyle||'letters',sectionStyle:fields.sectionStyle||'letters'});
      if(new TextEncoder().encode(payload).length>850000)throw Error('Paper is too large to publish.');
      await f.setDoc(f.doc(db,'publishedPapers',uid+'_'+p.id),{owner:uid,board:fields.board,grade:String(fields.grade),subject:String(fields.subject||''),title,kind:fields.kind,payload,updatedAt:f.serverTimestamp()});void window.P4FAccountActivity?.record('resource','Paper published');
    },
    async unpublish(p){const {f,db}=await firestoreFor(uid);await f.deleteDoc(f.doc(db,'publishedPapers',uid+'_'+p.id))}
  };
}
function serviceHost(){let h=document.getElementById('p4fSettingsServices');if(!h){h=el('div');h.id='p4fSettingsServices';h.hidden=true;document.body.append(h)}return h}
function referralPanel(parent,ctx){
 if(!['student','teacher'].includes(ctx.role)||ctx.profile?.status!=='active')return;
 const root=el('div',undefined,'p4f-referral-panel');
 root.style.cssText='display:grid;gap:12px;padding:8px 0;color:inherit;min-width:0';
 parent.append(root);
 const intro=el('p','Invite students and teachers to join Physics4Fun.');
 intro.style.margin='0';
 const code=el('strong','Loading…'),codeBox=el('div');
 codeBox.style.cssText='padding:12px;border:1px solid #9764dc;border-radius:12px;text-align:center;display:grid;gap:4px;overflow-wrap:anywhere';
 codeBox.append(el('small','Your Referral ID'),code);
 const total=el('strong','—'),countBox=el('div');
 countBox.style.cssText='display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;border:1px solid #9764dc55;border-radius:10px';
 countBox.append(el('span','Registered referrals'),total);
 const feedback=el('small','');feedback.setAttribute('role','status');
 const controls=el('div');controls.style.cssText='display:flex;flex-wrap:wrap;gap:8px';
 let link='',message='';
 const copy=async value=>{try{await navigator.clipboard.writeText(value);feedback.textContent='Copied to clipboard.'}catch{feedback.textContent='Copy manually: '+value}};
 const copyCode=action('Copy code',()=>copy(code.textContent)),copyLink=action('Copy link',()=>copy(link));
 const share=action('Share invite',async()=>{try{if(navigator.share)await navigator.share({title:'Join Physics4Fun',text:'Learn and explore physics with me!',url:link});else await copy(link)}catch(e){if(e.name!=='AbortError')feedback.textContent='Sharing failed. Use Copy link.'}});
 const whatsapp=action('WhatsApp',()=>window.open('https://wa.me/?text='+encodeURIComponent(message),'_blank','noopener,noreferrer'));
 const refresh=action('Refresh',()=>load());
 const buttons=[copyCode,copyLink,share,whatsapp];for(const b of buttons){b.disabled=true;b.style.cssText='background:#6d28d9;color:white;border:0;border-radius:8px;padding:8px 12px;flex:1 1 auto;font:inherit;font-size:12px;cursor:pointer'}
 refresh.style.cssText='border:1px solid #9764dc;border-radius:8px;padding:8px 12px;background:transparent;color:inherit;font:inherit;font-size:12px';
 controls.append(...buttons,refresh);
 const inviteBox=el('div',undefined,'p4f-tracked-invites'),inviteLabel=el('input'),inviteList=el('div'),inviteResult=el('p','');
 inviteBox.style.cssText='display:grid;gap:7px;border-top:1px solid #c4b5fd55;padding-top:10px';
 inviteLabel.placeholder='Invite label (optional)';inviteLabel.maxLength=50;inviteLabel.setAttribute('aria-label','Invite label');
 inviteLabel.style.cssText='width:100%;min-width:0;border:1px solid #c4b5fd;border-radius:8px;padding:8px;color:inherit;background:transparent';
 const create=action('New tracked invite',async()=>{create.disabled=true;try{const inv=await window.P4FIds.newInvite(ctx.account,inviteLabel.value);const tracked=location.origin+'/?mode=register&ref='+encodeURIComponent(window.P4FIds.displayCode(inv.code))+'&invite='+inv.token;inviteResult.replaceChildren(el('small','Single-use invitation link'),action('Copy invite link',()=>copy(tracked)));inviteLabel.value='';await load()}catch(e){feedback.textContent='Could not create invite. Retry.'}finally{create.disabled=false}});
 inviteBox.append(el('strong','Tracked invitations'),inviteLabel,create,inviteResult,inviteList);
 const history=el('div',undefined,'p4f-referral-registrations');
 root.append(intro,codeBox,countBox,controls,feedback,inviteBox,history);
 const when=t=>{const n=t?.toMillis?.()||Number(t)||0;return n?new Date(n).toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Kolkata'}):'Date unavailable'};
 const paintTracking=res=>{
   inviteList.replaceChildren();const invites=res.invites||[];
   const registered=invites.filter(x=>x.registeredAt).length;
   inviteList.append(el('small',registered+' registered · '+(invites.length-registered)+' not registered yet'));
   for(const inv of invites){const row=el('div'),label=el('div'),badge=el('strong',inv.registeredAt?'Registered':'Not registered');row.style.cssText='display:flex;align-items:center;gap:8px;justify-content:space-between;border-bottom:1px solid #c4b5fd55;padding:7px 0';label.style.cssText='display:grid;gap:3px;min-width:0;overflow-wrap:anywhere';label.append(el('strong',inv.label||'Invite '+inv.token.slice(0,6).toUpperCase()),el('small',when(inv.registeredAt||inv.createdAt)));badge.style.cssText='font-size:11px;color:'+(inv.registeredAt?'#16a34a':'#b45309');row.append(label,badge);if(!inv.registeredAt){const url=location.origin+'/?mode=register&ref='+encodeURIComponent(window.P4FIds.displayCode(inv.code))+'&invite='+inv.token;row.append(action('Copy',()=>copy(url)))}inviteList.append(row)}
   history.replaceChildren(el('strong','Registration history'));
   if(!(res.registrations||[]).length)history.append(el('small','No registered referrals yet.'));
   for(const [i,item] of (res.registrations||[]).entries()){const row=el('div');row.style.cssText='display:flex;justify-content:space-between;gap:7px;padding:6px 0;border-bottom:1px solid #c4b5fd55;font-size:12px';row.append(el('span','Registration '+(i+1)),el('small',when(item.createdAt)));history.append(row)}
 };
 let pending=false;
 async function load(){
  if(pending)return;pending=true;refresh.disabled=true;feedback.textContent='Loading referral details…';
  try{
   const {getAuth}=await import('https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js');
   if(getAuth().currentUser?.uid!==ctx.uid)throw Error('Account changed');
   const res=await window.P4FIds.summary(ctx.account);
   if(!root.isConnected||getAuth().currentUser?.uid!==ctx.uid)return;
   if(!window.P4FIds.validCode(res.code))throw Error('Invalid code');
   const display=window.P4FIds.displayCode(res.code);code.textContent=display;total.textContent=String(res.total);
   link=location.origin+'/?mode=register&ref='+encodeURIComponent(display);message='Join Physics4Fun using my referral code '+display+': '+link;
   for(const b of buttons)b.disabled=false;
   feedback.textContent='Share your code, or create a labelled invitation to track whether it has registered.';paintTracking(res);
  }catch{if(root.isConnected){code.textContent='Unavailable';total.textContent='—';for(const b of buttons)b.disabled=true;feedback.textContent='Unable to load referrals. Please try Refresh.'}}
  finally{pending=false;refresh.disabled=false}
 }
 load();
}
function settingsPanel(layout,ctx){
 const A=window.P4FAccount,prefs=A.card(layout,'Preferences');const theme=()=>document.body.classList.contains('dark')?'Dark':'Light';
 const themeRow=A.row('Appearance',theme()+' mode','appearance',()=>{const btn=document.getElementById('themeToggle');if(btn)btn.click();else{document.body.classList.toggle('dark');try{localStorage.setItem('p4f-dashboard-theme',document.body.classList.contains('dark')?'dark':'light')}catch{}}themeRow.querySelector('small').textContent=theme()+' mode'});
 prefs.append(themeRow,A.row('Refresh dashboard','Reload profile and cloud data','sync',()=>location.reload()));
 if(staff()){const services=A.card(layout,'Connected services'),h=serviceHost();services.classList.add('p4fa-services-card');services.append(h);h.hidden=false;if(!ensureStudio())h.textContent='Connected services are loading…';else for(const n of [...h.childNodes])if(n.nodeType===3)n.remove()}
 if(!ui.admin)P4FMembership.details(layout,ctx);
 if(ui.admin){
  const ids=A.card(layout,'Sequential User IDs'),status=el('small','One-time chronological reset. Students start S10001, teachers T10001, schools SC1001 and admins A001. Old links remain valid.');
  const run=action('Reset / resume sequential IDs',async()=>{if(!await window.P4FUI.confirm('Assign sequential User IDs in registration order? Student and teacher referral IDs become the same as their User ID. Existing login accounts and old referral links remain unchanged.'))return;run.disabled=true;try{const result=await window.P4FIds.backfill(ctx.account,x=>{status.textContent=x.updated+' assigned · '+x.unchanged+' already assigned'});status.textContent=result.total+' accounts assigned · '+result.unknown+' without a registration date placed last.';run.textContent='Assign new / missing IDs'}catch(e){status.textContent='Migration paused: '+(e.message||'Check Firebase rules and resume.')}finally{run.disabled=false;}});
  ids.append(run,status);
 }

 if(['student','teacher'].includes(ctx.role)&&ctx.profile?.status==='active')referralPanel(A.card(layout,'Referrals'),ctx);
}
function settingsPage(parent){profilePage(parent)}
function parkSettings(){const h=document.getElementById('p4fSettingsServices');if(h){h.hidden=true;document.body.append(h)}}
function profilePage(parent){
 if(!user||!fs||!window.P4FAccount){parent.append(el('p','Loading profile…'));return}
 const A=window.P4FAccount,session=user,ctx={...session,fs,role:role(),onAvatar:state=>{if(user===session){avatarState=state;paintAvatar(avatarBadge,state,session)}},onProfile:p=>{if(user===session){const name=document.getElementById('accountName');if(name)name.textContent=p.name||session.account.email;paintAvatar(avatarBadge,avatarState,session)}}};
 A.profile(parent,ctx,account=>{
  window.P4FBulkRegistration?.showId(account,session.account,ui.admin?undefined:session.profile?.registrationId);
  P4FMembership.mobile(account,ctx);
 }, settingsPanel);
}
function bulkRegistration(parent){if(!user?.account||!staff()||!window.P4FBulkRegistration){parent.append(el('p','Registration tools are loading. Try again.'));return}window.P4FBulkRegistration.render(parent,user.account,ui.admin?'admin':'teacher')}
function ensureStudio(){
  if(!user?.account||!staff()||!window.createPaperStudio)return null;
  user.studio??=window.createPaperStudio(user.account,paperServices(user.uid));
  user.studio.mountDriveProfile?.(serviceHost());
  return user.studio;
}
function studio(parent,mode='create',switchView){
  const instance=ensureStudio();if(!instance)return false;
  if(instance.parentNode!==parent){if(parent.replaceChildren)parent.replaceChildren(instance);else parent.append(instance)}
  instance.activate?.();instance.showView?.(mode,switchView);
  return true;
}
const studentBoards=b=>b==='CBSE with IIT Foundation'?['CBSE','IIT Foundation','CBSE with IIT Foundation']:b==='CISCE Cambridge with IIT Foundation'?['CISCE Cambridge','ICSE','IIT Foundation',b]:b==='AP State with IIT Foundation'?['AP State','State Board','IIT Foundation',b]:['ICSE with IIT Foundation','Cambridge with IIT Foundation'].includes(b)?['ICSE','CISCE Cambridge','IIT Foundation',b]:['ICSE','CISCE Cambridge'].includes(b)?['ICSE','CISCE Cambridge']:['AP State','State Board'].includes(b)?['AP State','State Board']:[b];
function textField(tag,label,parent,limit=0){
  const wrap=el('label',undefined,'hub-field');wrap.append(el('span',label));const input=el(tag);if(limit)input.maxLength=limit;wrap.append(input);parent.append(wrap);return input;
}
function doubts(parent){
  const section=box(staff()?'Doubts inbox':'Ask a doubt',parent);
  section.classList.add('hub-doubts');if(!user){section.append(el('p','Loading your account…'));return}
  const session=user,uid=session.uid,isStaff=staff(),notice=el('p','Loading…','hub-doubt-status');notice.setAttribute('role','status');
  const form=el('div',undefined,'hub-doubt-form');section.append(form);
  if(!isStaff){
    const board=textField('select','Board',form);for(const b of studentBoards(session.profile.board).filter(Boolean)){const option=el('option',b);option.value=b;board.append(option)}
    const subject=textField('input','Subject',form,60);subject.placeholder='Physics';subject.value='Physics';
    const chapter=textField('input','Chapter / topic',form,200);
    const question=textField('textarea','Your doubt',form,3000);question.rows=4;question.placeholder='Describe what you need help with. Do not include personal information.';
    const key='p4f-doubt-draft:'+uid;
    try{const saved=JSON.parse(localStorage.getItem(key)||'null');if(saved){if([...board.options].some(o=>o.value===saved.board))board.value=saved.board;subject.value=saved.subject||'Physics';chapter.value=saved.chapter||'';question.value=saved.question||''}}catch{}
    const draft=()=>{try{localStorage.setItem(key,JSON.stringify({board:board.value,subject:subject.value,chapter:chapter.value,question:question.value}))}catch{}};
    for(const input of [board,subject,chapter,question])input.addEventListener('input',draft);
    const send=action('Submit doubt',async()=>{
      if(!board.value||!subject.value.trim()||!chapter.value.trim()||!question.value.trim()){notice.textContent='Enter board, subject, chapter and your question.';return}
      send.disabled=true;notice.textContent='Submitting…';
      try{const {f,db}=await firestoreFor(uid);await f.addDoc(f.collection(db,'learningDoubts'),{uid,board:board.value,grade:String(session.profile.grade),subject:subject.value.trim(),chapter:chapter.value.trim(),question:question.value.trim(),status:'open',createdAt:f.serverTimestamp()});void window.P4FAccountActivity?.record('resource','Doubt submitted');question.value='';chapter.value='';draft();notice.textContent='Doubt submitted.';await load()}
      catch(e){notice.textContent='Not submitted. Your text is retained on this device. '+(e.code==='permission-denied'?'Cloud permissions are not available.':'Try again when connected.')}
      finally{send.disabled=false}
    });form.append(send);
  }
  section.append(notice);
  const header=el('div',undefined,'hub-doubt-header'),filter=el('select');filter.setAttribute('aria-label','Doubt status');['All','Open','Answered'].forEach(v=>filter.append(el('option',v)));
  const refresh=action('↻',()=>load());refresh.title='Refresh doubts';refresh.setAttribute('aria-label','Refresh doubts');header.append(el('h3',isStaff?'Student doubts':'My doubts'),filter);if(ui.admin){refresh.id='p4fDoubtsRefresh';refresh.hidden=true;section.append(refresh);}else header.append(refresh);section.append(header);
  const list=el('div');section.append(list);let data=[];
  function display(){
    list.replaceChildren();const visible=data.filter(d=>filter.value==='All'||d.status===filter.value.toLowerCase());if(!visible.length)list.append(el('p','No matching doubts.'));
    for(const d of visible){
      const card=el('article',undefined,'hub-doubt-card');card.append(el('strong',d.subject+' · '+d.chapter),el('small',d.board+' · Class '+d.grade+' · '+(d.createdAt?.toMillis?fmt(d.createdAt.toMillis()):'Pending sync')+' · '+(d.status==='answered'?'Answered':'Open')),el('p',d.question));
      if(d.answer){card.append(el('strong','Teacher response'),el('p',d.answer,'hub-doubt-answer'))}
      if(isStaff&&d.status==='open'){
        const reply=textField('textarea','Your answer',card,6000);reply.rows=3;
        const respond=action('Send answer',async()=>{if(!reply.value.trim())return;respond.disabled=true;try{const {f,db}=await firestoreFor(uid);await f.updateDoc(f.doc(db,'learningDoubts',d.id),{status:'answered',answer:reply.value.trim(),answeredBy:uid,answeredAt:f.serverTimestamp()});notice.textContent='Answer sent.';await load()}catch(e){notice.textContent='Answer not saved. '+(e.code||'Retry.');respond.disabled=false}});card.append(respond);
      }list.append(card);
    }
  }
  filter.onchange=display;
  async function load(){
    try{const {f,db}=await firestoreFor(uid);let q=f.collection(db,'learningDoubts');
      if(!isStaff)q=f.query(q,f.where('uid','==',uid));
      else if(!ui.admin){const a=await f.getDoc(f.doc(db,'teachingAssignments',uid));if(!a.exists()){notice.textContent='Ask your admin to assign a board, class and subject to see student doubts.';return}const d=a.data();q=f.query(q,f.where('board','==',d.board),f.where('grade','==',d.grade),f.where('subject','==',d.subject))}
      const snap=await f.getDocs(q);if(user?.uid!==uid||!section.isConnected)return;data=snap.docs.map(d=>({...d.data(),id:d.id})).sort((a,b)=>(b.createdAt?.toMillis()||0)-(a.createdAt?.toMillis()||0));notice.textContent='';display();
    }catch(e){notice.textContent='Doubts unavailable. '+(e.code==='permission-denied'?'Firebase rules may need updating.':'Check your connection.')}
  }
  load();
}
async function publishedPapers(parent){
  if(staff()||!user||!user.profile.board)return;
  const uid=user.uid,profile=user.profile,section=box('Published papers',parent);section.classList.add('hub-doubts');section.hidden=true;
  const message=el('p','Loading published papers…');section.append(message);
  try{const {f,db}=await firestoreFor(uid);
    const ref=f.collection(db,'publishedPapers'),q=f.query(ref,f.where('board','in',studentBoards(profile.board)),f.where('grade','==',String(profile.grade)));
    const snap=await f.getDocs(q);if(user?.uid!==uid||!section.isConnected)return;
    if(snap.empty){section.remove();return}section.hidden=false;message.remove();
    for(const doc of snap.docs.sort((a,b)=>(b.data().updatedAt?.toMillis()||0)-(a.data().updatedAt?.toMillis()||0))){
      const d=doc.data(),details=el('details',undefined,'hub-doubt-card');details.addEventListener('toggle',()=>{if(details.open&&details.isConnected&&user?.uid===uid)recordActivity('learn',{title:d.title,board:d.board,grade:d.grade,format:'Published '+(d.kind||'paper')})});details.append(el('summary',d.title),el('small',d.subject+' · '+d.kind+' · '+d.board+' · Class '+d.grade));
      try{const paper=JSON.parse(d.payload),questions=paper.questions||[];let previous='';questions.forEach((item,i)=>{if(item.section!==previous){previous=item.section;details.append(el('h4','Section '+(window.P4FPaperMath?.sectionLabel(item.section,paper.sectionStyle)||item.section)+' · '+item.sectionName))}const line=el('p');line.append(document.createTextNode((i+1)+'. '));const text=el('span');const value=window.P4FPaperMath?.optionLabels(item.question,paper.optionStyle)||item.question;if(window.P4FPaperMath)window.P4FPaperMath.render(text,value);else text.textContent=value;line.append(text);details.append(line)})}catch{details.append(el('p','This paper could not be displayed.'))}
      section.append(details);
    }
  }catch(e){section.remove();console.warn('Published papers unavailable',e)}
}
function decorate(){
  const current=api()?.current();
  if(!current)return;
  const grid=ui.home.querySelector('.homeGrid'),files=api().files(current);
  if(!grid)return;
  const previous=Object.fromEntries(read('versions'));
  const pending=[];
  for(const tile of grid.querySelectorAll('button[data-resource]')){
    const url=files[tile.dataset.resource];
    if(!url)continue;
    pending.push(probe(url).then(r=>{
      if(!tile.isConnected)return;
      if(r.status==='Missing'){
        // One missing chapter file cannot determine availability of an IIT section.
        if(current.grade.startsWith('iit-f-'))return;
        tile.hidden=true;
        if(tile.nextElementSibling?.classList.contains('homeList'))tile.nextElementSibling.hidden=true;
      }
      if(!r.modified)return;
      const old=previous[url];
      if(old&&old<r.modified)tile.lastChild.append(el('small','UPDATED','hubBadge'));
      else if(!old&&Date.now()-r.modified<7*86400000)tile.lastChild.append(el('small','NEW','hubBadge'));
      if(old!==r.modified)write('versions',[[url,r.modified],...read('versions').filter(x=>x[0]!==url)].slice(0,300));
    }));
  }
  Promise.all(pending).then(()=>{
    if(grid.isConnected&&grid.children.length&&![...grid.children].some(c=>!c.hidden))grid.append(el('p','No resources found here. Choose another chapter.'));
  });
}
const labels={ppt:'PPT',notes:'Notes',worksheets:'Worksheets',practice:'Mock',examples:'Examples',formulas:'Formulas',sim:'Simulations',desc:'Descriptive',objective:'Objective',flash:'Flash cards',games:'Games',mind:'Mind maps',gloss:'Glossary',pyq:'PYQs'};
async function inspectContent(url,force){
 const initial=await probe(url,force);if(initial.status!=='Available')return initial;
 const controller=new AbortController(),id=setTimeout(()=>controller.abort(),5500);
 try{const r=await fetch(url,{signal:controller.signal,cache:force?'reload':'default'});
  if(!r.ok||r.redirected)return {...initial,status:'Unverified'};
  const type=r.headers.get('Content-Type')||'';if(!/javascript|ecmascript/i.test(type))return {...initial,status:'Unverified'};
  const source=await r.text();return {...initial,status:window.P4FChallengeCore?.contentStatus(source)||'Unverified'};
 }catch{return {...initial,status:'Unverified'}}finally{clearTimeout(id)}
}
function availability(parent){
  const list=api()?.chapters()||[];
  if(!list.length){parent.append(el('p','Choose a board and class in Profile before checking files.'),action('Refresh',()=>{parent.replaceChildren();availability(parent)}));return}
  const status=el('p','Checks file content for known empty templates. Content present does not guarantee academic completeness.','hubAvailabilityLegend');
 if(ui.admin){const current=api()?.current()||{};const context=el('div',undefined,'hubAvailabilityContext');context.append(el('strong',current.board||'Selected board'),el('span',current.grade?'Grade '+current.grade:(current.className||'Selected grade')),action('Change',()=>ui.go('learn')));parent.append(context);}
  const wrap=el('div',undefined,'hubTable'+(ui.admin?' hubAvailability':'')),table=el('table'),head=el('tr');
  wrap.append(table);table.append(head);head.append(el('th','Chapter'));
  const keys=Object.keys(api().files(list[0]));
  const short={notes:'N',ppt:'P',examples:'E',formulas:'F',worksheets:'W',practice:'M',sim:'S',desc:'D',objective:'O',flash:'FC',games:'G',mind:'MM',gloss:'GL',pyq:'PY'};
 const paths={notes:'M4 4h16v16H4z M8 8h8M8 12h8M8 16h5',ppt:'M3 4h18v12H3z M12 16v5m-4 0h8',examples:'M5 4h14v16H5z M8 9h8m-8 4h5',formulas:'M5 5h14l-8 7 8 7H5',worksheets:'M5 3h14v18H5z M8 8h8M8 12h8M8 16h8',practice:'M12 5a8 8 0 1 0 0 16 8 8 0 0 0 0-16M12 9v5l3 2M9 2h6'};
 for(const k of keys){const th=el('th',ui.admin?'':labels[k]||k);if(ui.admin){th.title=labels[k]||k;th.setAttribute('aria-label',labels[k]||k);if(paths[k])th.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>';th.append(el('span',labels[k]||k))}head.append(th)}
 if(ui.admin){table.style.minWidth=Math.max(320,120+keys.length*31)+'px';}
  parent.append(status,wrap);
  const jobs=[];
  for(const item of list){
    const row=el('tr'),files=api().files(item);
    row.append(el('th',item.name));table.append(row);
    for(const k of keys){
      const cell=el('td','—');row.append(cell);
      jobs.push(async force=>{
        const r=await inspectContent(files[k],force);
        cell.textContent=ui.admin?({'Content present':'✓','Empty template':'!',Empty:'!',Missing:'×'}[r.status]||'?'):r.status;cell.title=r.status+' · '+r.url+' · '+r.ms+' ms';cell.setAttribute('aria-label',(labels[k]||k)+': '+r.status);cell.dataset.state=r.status;
      });
    }
  }
  const start=action('↻ Check this class',async()=>{
    start.disabled=true;
    for(let i=0;i<jobs.length&&parent.isConnected;i+=3){
      status.textContent='Checking files · '+i+' of '+jobs.length;
      await Promise.all(jobs.slice(i,i+3).map(fn=>fn(true)));
    }
    status.textContent='Content scan complete. Empty templates are flagged; populated files still require academic review.';start.disabled=false;
  });
  if(ui.admin){start.classList.add('hubAvailabilityCheck');parent.insertBefore(start,status)}else parent.prepend(start);if(ui.admin)parent.append(el('p','✓ Content present · ! Empty/template · × Missing · — Not checked · ? Unverified','hubAvailabilityLegend'));
}
function health(parent){
 const rows=[...checks.values()].filter(x=>x.done).map(x=>x.result);
 const assets=frame()?.performance?.getEntriesByType('resource')?.filter(x=>x.name.startsWith(location.origin+'/boards/'))||[];
 const timing=frame()?.performance?.getEntriesByType('navigation')?.[0];
 const metrics=el('div',undefined,'hubHealthMetrics');
 for(const [label,value] of [['Files checked',rows.length],['Missing',rows.filter(x=>x.status==='Missing').length],['Page load',timing?.loadEventEnd?Math.round(timing.loadEventEnd)+' ms':'—']]){
 const card=el('div');card.append(el('small',label),el('strong',String(value)));metrics.append(card)}
 parent.append(metrics);
 const refresh=action('↻',()=>{parent.replaceChildren();health(parent)},'hubMiniAction');refresh.title='Refresh results';refresh.setAttribute('aria-label','Refresh results');
 const header=el('div',undefined,'hubCompactHeading');header.append(el('strong','Recent chapter downloads'),refresh);parent.append(header);
 for(const asset of assets.slice(-12).reverse()){
 const path=new URL(asset.name).pathname,parts=path.split('/').filter(Boolean),line=el('div',undefined,'hubHealthRow'),info=el('div');
 info.append(el('strong',parts.at(-1)),el('small',parts.slice(1,-1).join(' / ')));line.append(info,el('span',Math.round(asset.duration)+' ms'));line.title=path;parent.append(line)}
 for(const r of rows){const line=el('div',undefined,'hubHealthRow');line.append(el('small',r.url.replace('/boards/','')),el('span',r.status+' · '+r.ms+' ms',r.status==='Missing'?'p4f-health-missing':'p4f-health-ok'));parent.append(line)}
 if(!rows.length&&!assets.length)parent.append(el('small','Open Learn or run Content availability to check files.'));
 parent.append(el('small','Session measurements on this device.'));
}
function whatsNew(parent){
  parent.replaceChildren();
  if(!updates.length&&parent.dataset.mode==='updates')parent.append(el('p','No saved resource updates available.'));
  for(const x of updates.slice(0,25)){
    const row=box('',parent);
    row.append(el('small',x.tag+' · '+fmt(x.time)),el('strong',x.title),el('p',[x.board,x.grade,x.chapter,x.status].filter(Boolean).join(' · ')));
    try{
      const url=new URL(x.url);
      if(url.protocol==='https:'){const link=el('a','Open resource ↗');link.href=url.href;link.target='_blank';link.rel='noopener noreferrer';row.append(link)}
    }catch{}
  }
}
function resources(docs){
  if(!user)return;
  updates=docs.map(d=>d.data()).map(x=>{
    const created=x.createdAt?.toMillis?.()||0,updated=x.updatedAt?.toMillis?.()||0;
    return {...x,time:updated||created,tag:updated>created?'UPDATED':'NEW'};
  }).filter(x=>x.time).sort((a,b)=>b.time-a.time);
  const target=ui.home.querySelector('[data-updates]');if(target)whatsNew(target);
}
let selectedUser='';
function openUser(uid){if(!user||!uid||(!ui.admin&&!ui.teacher&&uid!==user.uid))return;selectedUser=String(uid);ui.go('activity')}
async function activityPage(parent){
  const root=el('div',undefined,'p4f-activity-shell'),session=user;parent.append(root);
  root.append(el('p','Loading activity…'));
  if(!session){root.replaceChildren(el('p','Loading your account…'));return}
  try{
    const {f,db}=await firestoreFor(session.uid);
    if(!root.isConnected||user!==session)return;
    const target=selectedUser;selectedUser='';
    if(ui.admin&&window.P4FIds?.ensureSequential){
      const migration=el('p','Checking sequential User IDs…');root.replaceChildren(migration);
      try{const result=await window.P4FIds.ensureSequential(session.account,p=>{if(root.isConnected)migration.textContent='Assigning IDs by registration date: '+p.updated+' updated…'});if(result&&root.isConnected)migration.textContent=result.total+' accounts assigned.'}
      catch(e){if(root.isConnected){const warning=el('p','Sequential ID migration paused: '+(e.message||'Retry from Profile settings.'));parent.insertBefore(warning,root);warning.style.color='#b45309'}}
      if(!root.isConnected||user!==session)return;
    }
    await window.P4FAdminActivity.directory(root,{fs:f,db,uid:session.uid,profile:session.profile,role:role(),selectedUid:target,isCurrent:()=>user===session&&root.isConnected});
  }catch(e){if(root.isConnected&&user===session)root.replaceChildren(el('p','Activity unavailable. Check your connection and Firebase rules.'))}
}
let assignmentTeacher='';
function openAssignments(teacherUid=''){
  if(!ui?.admin)return;assignmentTeacher=teacherUid;ui.go('studentAssignments');
}
async function assignmentPage(parent){
  const root=el('div',undefined,'p4f-activity-shell'),session=user;parent.append(root);
  if(!session||!ui.admin){root.append(el('p','Loading your account…'));return}
  const selected=assignmentTeacher;
  root.append(el('p','Loading assignments…'));
  try{const {f,db}=await firestoreFor(session.uid);if(!root.isConnected||user!==session)return;
    await window.P4FAdminActivity.assignments(root,{fs:f,db,role:role(),teacherUid:selected,isCurrent:()=>user===session&&root.isConnected});
  }catch(e){if(root.isConnected&&user===session)root.replaceChildren(el('p','Assignments unavailable. Check your connection and Firebase rules.'))}
}
function showActionAlerts(parent){
 parent.replaceChildren();const seen=new Set(read('seen'));
 const items=actionAlerts.filter(x=>!parent.dataset.unread||!seen.has(x.key)||parent.dataset.open===x.key);
 if(!items.length&&!error&&!activePosts().some(x=>!parent.dataset.unread||!seen.has(postKey(x)))&&
    (parent.dataset.unread||!updates.length)&&!ui.admin&&['all','unread'].includes(parent.dataset.mode))
   parent.append(el('p',parent.dataset.unread?'You’re all caught up.':'No notifications yet.'));
 for(const item of items){
  const expanded=parent.dataset.open===item.key;
  const row=action('',()=>{
   write('seen',[...new Set([item.key,...read('seen')])].slice(0,500));
   parent.dataset.open=expanded?'':item.key;
   updateOnly();
   if(!item.detail&&item.route!=='news')ui.go(item.route);
  },'hubAlertRow');
  const glyph=el('span',undefined,'hubAlertGlyph');
  glyph.append(P4FUI.icon(item.title,item.detail?'M2 8l10-5 10 5-10 5z M6 11v6l6 3 6-3v-6 M22 8v7':'M4 4h16v13H8l-4 4zM8 9h8M8 13h5'));
  if(item.detail||item.route==='news')row.setAttribute('aria-expanded',String(expanded));
  row.append(glyph,el('strong',item.title),el('span',(seen.has(item.key)?'':'●  ')+(expanded?'⌄':'›'),'hubAlertEnd'));
  parent.append(row);
  if(expanded&&(item.detail||item.route==='news')){
   const detail=el('div',undefined,'alertDetail');
   detail.append(el('strong',item.detail||'Review your current curriculum in Profile.'),action(item.detail?'Open learning resources':'Open profile',()=>ui.go(item.detail?'learn':'accountProfile')));
   parent.append(detail);
  }
 }
}

function parkNotifications(){const legacy=document.getElementById('notifications');const panel=document.getElementById('notificationsPanel');if(legacy&&panel&&legacy.parentElement!==panel)panel.append(legacy);}
function page(id){
 if(!user)return;
 if(id==='news'){
 const nav=el('div',undefined,'hubNoticeTabs'), feed=el('div',undefined,'hubUnifiedFeed');ui.home.append(nav,feed);
 const legacy=document.getElementById('notifications');const alerts=el('div');alerts.dataset.actionAlerts='';const posts=el('div');posts.dataset.news='';const changes=el('div');changes.dataset.updates='';feed.append(alerts,posts,changes);if(legacy)feed.append(legacy);
 const tabs=[];function select(mode){posts.dataset.mode=changes.dataset.mode=alerts.dataset.mode=mode;delete alerts.dataset.open;for(const [key,b] of tabs)b.setAttribute('aria-pressed',String(key===mode));alerts.hidden=mode==='updates'||mode==='accounts'||mode==='requests';posts.hidden=!['all','notices','unread'].includes(mode);changes.hidden=!['all','updates'].includes(mode);if(legacy){legacy.hidden=mode==='updates'||mode==='notices';const buttons=legacy.querySelectorAll('.noticeTabs button');const wanted=mode==='unread'?'unread':mode==='accounts'?'registrations':mode==='requests'?'requests':'all';[...buttons].find(b=>b.textContent.trim().toLowerCase().startsWith(wanted))?.click();}if(mode==='unread')alerts.dataset.unread='1';else delete alerts.dataset.unread;showActionAlerts(alerts);showPosts(posts);whatsNew(changes);}
 for(const [key,label] of [['all','All'],['unread','Unread'],['notices','Notices'],...(legacy?[['accounts','Accounts'],['requests','Requests']]:[]),['updates','Updates']]){const b=action(label,()=>select(key));tabs.push([key,b]);nav.append(b)}
 select(newsMode==='updates'?'updates':'all');
 if(ui.admin)ui.headerAction?.('Publish notice','M12 5v14M5 12h14',()=>{ui.home.replaceChildren();ui.openSubsection?.('Publish notice',()=>ui.render());centre(ui.home)});
 ui.headerAction?.('Mark all read','M3 12l4 4L17 6M11 16l2 2L23 8',()=>{write('seen',[...new Set([...actionAlerts.map(x=>x.key),...activePosts().map(postKey),...read('seen')])].slice(0,500));legacy?.p4fMarkAllRead?.();updateOnly()});
 return;
 }
  const grid=ui.group(ui.admin?'Platform tools':ui.teacher?'Classroom':'My Space');
  const target=box('');target.hidden=true;
  const tool=(name,icon,fn)=>grid.append(ui.button(name,icon,()=>{
    target.hidden=false;target.replaceChildren();const body=el('div');
    target.classList.add('hubSubsection');target.append(body);
    for(const child of [...ui.home.children])if(child!==target){child.hidden=true;child.style.display='none';}
    ui.openSubsection?.(name,()=>ui.render());
    fn(body);window.scrollTo(0,0);
  }));
  if(ui.admin){

    tool('Website health',9,health);

  }
  if(ui.teacher){
    grid.append(ui.button('Start teaching',3,()=>{
      const last=read('recent')[0];
      if(last){resume(last);if(!ui.panel.hidden)enterClass()}
      else {ui.go('learn');notice('Open a lesson and tap Teach to start classroom mode.')}
    }));
    tool('Teaching diary',5,diary);
  }
  if(ui.teacher||ui.admin)tool('Content availability',7,availability);
  else grid.append(ui.button('My Doubts','doubts',()=>ui.go('doubts')));
 if(!ui.admin&&!ui.teacher&&user?.profile?.status==='active')tool('Referrals','referral',p=>referralPanel(p,{...user,role:role()}));
  if(ui.admin||ui.teacher)tool('Recently viewed',6,p=>history(p));
  tool(ui.admin||ui.teacher?'Favourites':'Saved Resources','bookmark',p=>{history(p,'stars');if(!ui.admin&&!ui.teacher)p.append(action('Bookmarks',()=>ui.go('bookmarksPanel')))});

  if(ui.teacher)grid.append(ui.button('Bookmarks',2,()=>ui.go('bookmarksPanel')));
  const state=el('small',syncStatus);
  state.id='hubSyncState';
  const refresh=action(ui.admin?'':'Refresh sync',()=>{if(user)start(user.db,user.uid,user.profile,user.account)});
  if(ui.admin){refresh.innerHTML='<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 8a8 8 0 0 0-14-3L3 8m0-5v5h5M4 16a8 8 0 0 0 14 3l3-3m0 5v-5h-5"/></svg>';refresh.title='Refresh sync';refresh.setAttribute('aria-label','Refresh sync');const row=el('div',undefined,'hubSyncCompact');row.append(state,refresh);ui.home.append(row)}else ui.home.append(state,refresh);
}
let stage;
function enterClass(){
  if(!ui.teacher)return;
  if(stage){stage.close();return}
  document.documentElement.requestFullscreen?.().catch(()=>{});
  document.body.classList.add('teaching');
  const canvas=el('canvas'),tools=el('div',undefined,'classTools');
  canvas.id='classInk';document.body.append(canvas,tools);
  const ctx=canvas.getContext('2d');let mode='Navigate',down=false;
  function size(){
    const bounds=canvas.getBoundingClientRect();
    canvas.width=bounds.width;canvas.height=bounds.height;
  }
  size();window.addEventListener('resize',size);
  function select(m){
    mode=m;canvas.style.pointerEvents=mode==='Navigate'?'none':'auto';
    for(const b of tools.children)b.setAttribute('aria-pressed',String(b.textContent===m));
  }
  for(const m of ['Navigate','Pen','Highlight','Erase'])tools.append(action(m,()=>select(m)));
  tools.append(action('Clear',size),action('Board',()=>{canvas.classList.toggle('white');size();select('Pen')}),action('Exit',()=>stage.close()));
  select('Navigate');
  canvas.onpointerdown=e=>{
    down=true;canvas.setPointerCapture(e.pointerId);
    ctx.globalCompositeOperation=mode==='Erase'?'destination-out':'source-over';
    ctx.lineWidth=mode==='Erase'?32:mode==='Pen'?4:18;
    ctx.lineCap='round';ctx.strokeStyle=mode==='Highlight'?'#ffcc0070':'#8742ed';
    ctx.beginPath();ctx.moveTo(e.offsetX,e.offsetY);
  };
  canvas.onpointermove=e=>{if(down){ctx.lineTo(e.offsetX,e.offsetY);ctx.stroke();ctx.beginPath();ctx.moveTo(e.offsetX,e.offsetY)}};
  canvas.onpointerup=canvas.onpointercancel=()=>down=false;
  stage={close(){
    window.removeEventListener('resize',size);tools.remove();canvas.remove();stage=null;
    document.body.classList.remove('teaching');
    if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
  }};
}
function bind(context){context.parkNotifications=parkNotifications;
  ui=context;
  ensureStudio();
  bell=action('',()=>{newsMode='announcements';ui.go('news');ui.render()});bell.id='hubBell';bell.hidden=true;bell.title='Notifications';
  if(window.P4FUI?.headerIcon)bell.append(window.P4FUI.headerIcon('bell'),el('small',''));else bell.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 18h16l-2-4V9a6 6 0 0 0-12 0v5zM10 21h4M12 1v2"/></svg><small></small>';
  document.getElementById('p4fWorkspaceDisplay')?.prepend(bell);
   window.addEventListener('p4f-legacy-notices',badge);
  if(ui.teacher){
    const teach=action('Teach',enterClass);teach.id='teachButton';teach.hidden=true;
    document.getElementById('p4fWorkspaceDisplay')?.prepend(teach);
    new MutationObserver(()=>{teach.hidden=ui.panel.hidden;if(ui.panel.hidden)stage?.close()}).observe(ui.panel,{attributes:true,attributeFilter:['hidden']});
  }
  window.addEventListener('pagehide',capture);
  document.addEventListener('visibilitychange',capture);
  new MutationObserver(capture).observe(ui.panel,{attributes:true,attributeFilter:['hidden']});
  window.addEventListener('message',e=>{
    if(e.origin===location.origin&&e.source===frame()&&e.data==='p4f-activity-view')capture();
  });

  window.addEventListener('hashchange',()=>{if(ui.route()!=='learn' && ui.panel.hidden)stage?.close()});
  window.addEventListener('storage',e=>{
    if(!user||!e.key?.endsWith(':'+user.uid))return;
    if(e.key==='p4f-practice:'+user.uid){
      activity?.changed('practice',[],read('practice'));
      window.dispatchEvent(new Event('p4f-results'));
    }
    if(!ui.home.hidden && ui.route()==='overview'&&!ui.home.querySelector('.p4f-next-workbench'))ui.render();
  });
}

let avatarBadge,avatarState={kind:'avatar',value:'default'};
function paintAvatar(target,state,session){window.P4FAccount?.paint(target,state,session)}
function openAccountPage(id,picture=false){ui.go(id);if(picture)document.querySelector('.p4fa-edit-picture')?.click()}
function mountAvatar(session){
 const A=window.P4FAccount,identity=document.querySelector('#accountMenu .p4f-menu-identity');if(!identity||!A)return;
 const drawer=document.getElementById('workspaceNav');drawer?.classList.add('p4fa-menu-v3');
 const row=identity.querySelector('.p4f-account-row');
 // Keep the existing #accountName node and role text, but align them beside
 // the avatar rather than centering each element independently.
 let person=identity.querySelector('.p4f-menu-person');
 if(!person){person=el('div',undefined,'p4f-menu-person');const name=identity.querySelector('#accountName'),roleText=identity.querySelector('small');if(name)person.append(name);if(roleText)person.append(roleText);identity.insertBefore(person,row||null)}
 avatarState=A.deviceRead({...session,role:role()})?.state||avatarState;avatarBadge=action('',()=>openAccountPage('accountProfile',true),'p4fAvatarBadge');avatarBadge.title='Change profile picture';avatarBadge.setAttribute('aria-label','Change profile picture');identity.prepend(avatarBadge);paintAvatar(avatarBadge,avatarState,session);
 if(row){row.querySelector('.p4fEditProfile')?.remove();const edit=action('Profile & settings',()=>openAccountPage('accountProfile'),'p4fEditProfile');edit.prepend(A.icon('profile'));const logout=row.querySelector('.p4f-menu-logout');if(logout){logout.replaceChildren(A.icon('logout'),document.createTextNode('Sign out'));row.insertBefore(edit,logout)}else row.append(edit)}
}
function stop(preserveStudio=false){
 window.P4FMembership?.reset();
 avatarBadge?.remove();document.querySelectorAll(".p4fEditProfile").forEach(n=>n.remove());avatarBadge=null;avatarState={kind:'avatar',value:'default'};
  if(!preserveStudio){user?.studio?.disconnectDrive?.();assignmentTeacher=''}
  unsub.forEach(fn=>fn());unsub=[];clearInterval(clock);clearInterval(captureTimer);
  activity?.stop();activity=null;lastView='';lastHistory='';syncStatus='Saved on this device';stage?.close();user=null;inbox=[];updates=[];actionAlerts=[];error='';if(bell)bell.hidden=true;
}
async function start(db,uid,profile,account){
  const previous=user?.uid===uid?user:null;
  stop(!!previous);const session=user={db,uid,profile,account:account??previous?.account,studio:previous?.studio};
  ensureStudio();
  if(['assessments','preboardReview','aiStudio','doubts','staffDoubts','activity','studentAssignments'].includes(ui?.route())&&!ui.home.hidden)ui.render();
  captureTimer=setInterval(capture,1100);clock=setInterval(updateOnly,30000);badge();
  try{
    fs=await import('https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js');
    if(user!==session)return;
    if(!ui.admin)P4FMembership.begin({...session,role:role(),fs},ui.render).then(off=>{if(off){if(user===session)unsub.push(off);else off()}});
    mountAvatar(session);
    if(!ui.admin&&(!profile.registrationId||!profile.referralId)){
      window.P4FIds?.own(session.account).then(result=>{if(user===session&&result?.id){session.profile.registrationId=result.id;if(result.referralId)session.profile.referralId=result.referralId}}).catch(()=>{});
    }
    const accountContext={...session,fs,role:role()};
    window.P4FAccount?.syncVerifiedEmail(accountContext).catch(()=>{});
    if(ui.admin)window.P4FAccount?.loadAdminPersonal(accountContext).then(saved=>{if(user!==session)return;Object.assign(session.profile,saved);const name=document.getElementById('accountName');if(name&&saved.name)name.textContent=saved.name;paintAvatar(avatarBadge,avatarState,session)}).catch(()=>{});
    if(['settings','accountProfile'].includes(ui?.route()))ui.render();
    window.P4FAccount?.loadAvatar({...session,fs,role:role()}).then(result=>{if(user===session){avatarState=result.state;paintAvatar(avatarBadge,avatarState,session)}}).catch(()=>{});
    if(!ui.admin)unsub.push(fs.onSnapshot(fs.doc(db,'users',uid),snap=>{if(user!==session||!snap.exists()||snap.metadata.hasPendingWrites||snap.metadata.fromCache)return;const p=snap.data();if(String(p.grade||'')!==String(session.profile.grade||'')||String(p.board||'')!==String(session.profile.board||'')||p.status!==session.profile.status||p.role!==session.profile.role){location.reload();return}Object.assign(session.profile,p);const name=document.getElementById('accountName');if(name)name.textContent=p.name||session.account.email;paintAvatar(avatarBadge,avatarState,session)},()=>{}));
    const signed=Date.parse(session.account?.metadata?.lastSignInTime||'');
    if(Number.isFinite(signed)){
      const event='sign-in-'+signed,marker='p4f-history:'+uid+':'+event;
      let done=false;try{done=!!sessionStorage.getItem(marker)}catch{}
      if(!done)recordActivity('sign-in',{title:'Signed in'},event).then(ok=>{if(ok)try{sessionStorage.setItem(marker,'1')}catch{}});
    }
    if(window.p4fActivity)activity=window.p4fActivity.connect({
      fs,db,uid,role:role(),read,save:saveLocal,
      status:text=>{
        if(user!==session)return;
        syncStatus=text;
        const n=document.getElementById('hubSyncState');if(n)n.textContent=text;
      },
      refresh:kind=>{
        if(user!==session)return;
        if(kind==='practice')window.dispatchEvent(new Event('p4f-results'));
        if(kind==='seen'){document.getElementById('notifications')?.p4fRefreshNotices?.();updateOnly();}
        if(ui.route()==='overview'&&!ui.home.hidden&&!ui.home.querySelector('.p4f-next-workbench'))ui.render();
      }
    });
    const feeds=new Map();
    function watch(name,ref,convert){unsub.push(fs.onSnapshot(ref,s=>{if(user!==session)return;feeds.set(name,(s.docs||[s]).filter(d=>d.exists()).flatMap(d=>convert(d.data(),d.id)));actionAlerts=[...feeds.values()].flat();updateOnly()},()=>{if(user===session){feeds.delete(name);actionAlerts=[...feeds.values()].flat();updateOnly()}}));}
    const stamp=x=>x?.toMillis?.()||0;
    if(ui.admin){
      watch('requests',fs.collection(db,'userRequests'),(x,id)=>x.status==='pending'?[{key:'request:'+id+':'+stamp(x.updatedAt),title:'New academic change request',route:'requestsPanel'}]:[]);
      watch('teachers',fs.query(fs.collection(db,'users'),fs.where('status','==','pending')),(x,id)=>x.role==='teacher'?[{key:'teacher:'+id,title:'Teacher approval request',route:'userPanel'}]:[]);
    }else{
      watch('request',fs.doc(db,'userRequests',uid),(x,id)=>['approved','rejected'].includes(x.status)?[{key:'decision:'+id+':'+stamp(x.decidedAt),title:'Your curriculum request was '+x.status,detail:[x.board,x.grade?'Class '+x.grade:''].filter(Boolean).join(' · '),route:'accountProfile'}]:[]);
    }
    if(!ui.admin&&!ui.teacher){
      watch('answers',fs.query(fs.collection(db,'learningDoubts'),fs.where('uid','==',uid)),(x,id)=>x.status==='answered'?[{key:'answer:'+id+':'+stamp(x.answeredAt),title:'Your doubt has been answered',route:'doubts'}]:[]);
      if(profile.board)watch('papers',fs.query(fs.collection(db,'publishedPapers'),fs.where('board','in',studentBoards(profile.board)),fs.where('grade','==',String(profile.grade))),(x,id)=>[{key:'paper:'+id+':'+stamp(x.updatedAt),title:'New assessment: '+(x.title||'Published paper'),route:'assessments'}]);
    }
    if(ui.admin)watch('doubts',fs.collection(db,'learningDoubts'),(x,id)=>x.status==='open'?[{key:'doubt:'+id,title:'New student doubt',route:'staffDoubts'}]:[]);
    if(ui.teacher){watch('assignment',fs.doc(db,'teachingAssignments',uid),(x,id)=>[{key:'assignment:'+id+':'+JSON.stringify([x.board,x.grade,x.subject]),title:'Teaching assignment: '+x.grade+' · '+x.subject,detail:[x.board,'Class '+x.grade,x.subject].filter(Boolean).join(' · '),route:'learn'}]);}
    const ref=fs.collection(db,'announcements');
    const q=ui.admin?ref:fs.query(ref,fs.where('audience','in',['all',role()]),fs.where('grade','in',ui.teacher?['all']:['all',String(profile.grade)]));
    unsub.push(fs.onSnapshot(q,s=>{
      if(user!==session)return;
      inbox=s.docs.map(d=>({...d.data(),id:d.id}));error='';updateOnly();
    },e=>{if(user===session){error='Announcements unavailable · '+e.code;updateOnly()}}));
  }catch(e){if(user===session){error='Announcements unavailable. Check the connection.';updateOnly()}}
}
function nextFeature(parent,name,back=()=>ui.render()){
 if(!user||!window.P4FNext?.has(name))return false;
 const session=user;parent.replaceChildren();ui.openSubsection(name,back);
 window.P4FNext.mount(parent,name,{...session,role:role(),fs,read,write,streak,resume,go:ui.go,record:recordActivity,current:()=>user===session,mathsHeader:(topic,topicBack,art)=>{if(name==='Maths4Physics'&&user===session)ui.openSubsection(topic||name,topicBack||back,art)}});return true;
}
window.p4fTools={reviewScope(){return user?.uid||''},
 legacyReadKeys(uid){return user?.uid===uid?read('seen').filter(k=>typeof k==='string'&&k.startsWith('legacy:')).map(k=>k.slice(7)):[]},
 legacyMarkRead(uid,keys){if(user?.uid===uid){const updates=keys.filter(k=>typeof k==='string').map(k=>'legacy:'+k);return write('seen',[...new Set([...updates,...read('seen')])].slice(0,500))}return false;},
 challengeHistory(){return user&&role()==='student'?read('practice').filter(r=>r.challenge===true):[];},
 recordGame(uid,id,stars){if(!user||user.uid!==uid||role()!=='student'||window.P4FMembership?.locked||!['circuit','light','motion','balance','wave','vector','gravity'].includes(id)||!Number.isInteger(stars)||stars<1||stars>3)return false;
  const progress=gameProgress(uid);if((progress[id]||0)>=stars)return true;progress[id]=stars;try{localStorage.setItem('p4f-game-progress:'+uid,JSON.stringify(progress))}catch{return false}
  void recordActivity('learn',{title:'Play & Learn · '+id,format:'physics game',count:stars});return true;
 },
 saveChallenge(uid,record){if(!user||user.uid!==uid||role()!=='student'||window.P4FMembership?.locked||!record?.challenge||!Array.isArray(record.items)||record.items.length>30||record.total!==record.items.length)return false;
  const saved=write('practice',[record,...read('practice')].slice(0,100));if(saved){window.dispatchEvent(new Event('p4f-results'));void recordActivity('learn',{title:record.title,board:'cbse',grade:'10',format:'custom assessment',count:Math.min(25,record.total)});}return saved;
 },
 manageSubscriptions(parent){
 if(ui.admin&&user&&fs)P4FMembership.manage(parent,{...user,fs,role:role()});
 else parent.textContent='Account loading. Open this section again shortly.';
},bulkRegistration,nextFeature,studentProgress,studentReview,openUser,start,stop,stopIfChanged(uid){if(!uid||user?.uid!==uid)stop()},bind,page,summary,resources,studio,decorate,capture,doubts,publishedPapers,activityPage,assignmentPage,openAssignments,settingsPage,parkSettings,profilePage};
})();






;(()=>{const s=document.createElement('style');s.textContent='html body #hubBell{position:relative!important}html body #hubBell small:not(:empty){position:absolute!important;top:1px!important;right:0!important;min-width:15px!important;height:15px!important;border-radius:12px!important;background:#ef4444!important;color:white!important;font-size:9px!important;line-height:15px!important;text-align:center;padding:0 2px!important}html body #hubBell small:empty{display:none!important}';document.head.append(s)})();

;(()=>{const s=document.createElement('style');s.textContent=`
html body #roleHome .hubSubsection{padding:8px!important;margin:0!important;box-shadow:none!important}
html body #roleHome .hubNoticeTabs{display:flex;gap:5px;margin:0 0 8px}
html body #roleHome .hubNoticeTabs button{flex:1;min-height:34px!important;padding:6px!important;font-size:12px!important;margin:0!important}
html body #roleHome .hubNoticeTabs button[aria-pressed=true]{background:#6d28d9!important;color:white!important}
html body #roleHome [data-action-alerts],html body #roleHome [data-news],html body #roleHome [data-updates]{padding:8px!important;margin:0 0 8px!important;box-shadow:none!important}
html body #roleHome .hubAlertRow{display:flex!important;align-items:center!important;gap:9px!important;text-align:left!important;width:100%!important;min-height:44px!important;padding:7px!important;margin:0 0 4px!important;font-size:13px!important;border-radius:9px!important}
#roleHome .hubAlertGlyph{display:grid;place-items:center;flex:0 0 32px;height:32px;background:#ede9fe;color:#6d28d9;border-radius:8px}
#roleHome .hubAlertRow strong{flex:1;font-size:13px!important;line-height:1.4}
#roleHome .hubAlertEnd{color:#6d28d9;white-space:nowrap}
#roleHome .hubQuiet,#roleHome .hubEmptyNews{padding:7px!important;margin:0!important;font-size:12px!important}
#roleHome .hubEmptyNews strong{font-size:14px!important}
`;document.head.append(s)})();
;(()=>{const s=document.createElement('style');s.textContent='#roleHome .hubUnifiedFeed{display:grid;gap:5px}#roleHome .hubUnifiedFeed [hidden]{display:none!important}#roleHome .hubUnifiedFeed #notifications{padding:0!important;margin:0!important}#roleHome .hubUnifiedFeed [data-action-alerts],#roleHome .hubUnifiedFeed [data-news],#roleHome .hubUnifiedFeed [data-updates]{padding:0!important;margin:0!important}#roleHome .hubUnifiedFeed .hubQuiet,#roleHome .hubUnifiedFeed .hubEmptyNews{display:none!important}#roleHome .hubUnifiedFeed .hubAlertRow{background:var(--wash)!important}';document.head.append(s)})();
;(()=>{const s=document.createElement('style');s.textContent=`
html body #roleHome .hubUnifiedFeed #notifications .noticeTabs,html body #roleHome .hubUnifiedFeed #notifications .noticeMarkAll{display:none!important}
html body #roleHome .hubUnifiedFeed #notifications .p4f-notice{display:flex!important;justify-content:flex-start!important;align-items:center!important;gap:8px!important;padding:7px!important;margin:0 0 4px!important;border-radius:9px!important;min-height:0!important;text-align:left!important}
html body #roleHome .hubUnifiedFeed #notifications .noticeBody{flex:1 1 0!important;min-width:0!important;text-align:left!important;margin:0!important}
html body #roleHome .hubUnifiedFeed #notifications .noticeName{display:flex!important;align-items:center!important;flex-wrap:wrap!important;gap:4px!important;justify-content:flex-start!important}
html body #roleHome .hubUnifiedFeed #notifications .noticeName strong{font-size:13px!important;line-height:1.3!important}
html body #roleHome .hubUnifiedFeed #notifications .noticeBody small{display:block!important;font-size:11px!important;line-height:1.35!important;margin:2px 0 0!important}
html body #roleHome .hubUnifiedFeed #notifications .noticeTag{display:inline-block!important;font-size:10px!important;padding:2px 5px!important;border-radius:5px!important;background:#ede9fe;color:#5b21b6}
html body #roleHome .hubUnifiedFeed #notifications .noticeTag[data-kind=approved]{background:#dcfce7;color:#166534}
html body #roleHome .hubUnifiedFeed #notifications .noticeTag[data-kind=rejected]{background:#fee2e2;color:#991b1b}
html body #roleHome .hubUnifiedFeed #notifications .p4f-notice-symbol{display:grid!important;place-items:center!important;width:30px!important;height:30px!important;flex:0 0 30px!important;background:#ede9fe!important;color:#7135ce!important;border-radius:8px!important}
html body #roleHome .hubUnifiedFeed #notifications .p4f-notice-symbol svg{width:17px!important;height:17px!important}
html body #roleHome .hubNoticeTabs{display:grid!important;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:3px!important}
html body #roleHome .hubNoticeTabs button{text-align:center!important;justify-content:center!important;padding:5px 2px!important;font-size:11px!important;border-radius:8px!important}
`;document.head.append(s)})();
;(()=>{const s=document.createElement('style');s.textContent=`
html body #roleHome .hubUnifiedFeed #notifications .noticeBody{display:grid!important;grid-template-columns:minmax(0,1fr) auto!important;gap:3px 6px!important;align-items:center!important}
html body #roleHome .hubUnifiedFeed #notifications .noticeName{display:contents!important}
html body #roleHome .hubUnifiedFeed #notifications .noticeName strong{grid-column:1/-1!important;grid-row:1!important}
html body #roleHome .hubUnifiedFeed #notifications .noticeBody small{grid-column:1!important;grid-row:2!important;margin:0!important}
html body #roleHome .hubUnifiedFeed #notifications .noticeTag{grid-column:2!important;grid-row:2!important;justify-self:end!important;white-space:nowrap!important}
`;document.head.append(s)})();
;(()=>{const s=document.createElement('style');s.textContent='#roleHome .p4f-notice-form{display:grid;gap:6px;padding:12px;border:1px solid #dcd4ef;border-radius:12px;background:var(--card,#fff)}#roleHome .p4f-notice-form label{display:block;font-size:12px;font-weight:600}#roleHome .p4f-notice-form input,#roleHome .p4f-notice-form textarea,#roleHome .p4f-notice-form select{display:block;width:100%;box-sizing:border-box;min-width:0;padding:8px;border:1px solid #cfc4e7;border-radius:8px;background:var(--card,#fff);color:var(--ink,#241744);font:inherit}#roleHome .p4f-notice-form textarea{min-height:90px;resize:vertical}#roleHome .p4f-notice-form button[type=submit]{background:#6d28d9!important;color:white!important;min-height:36px;border-radius:8px}#roleHome .p4f-notice-form p:empty{display:none}#roleHome .hubHealthRow{gap:8px;align-items:center}#roleHome .hubHealthRow small{overflow-wrap:anywhere;min-width:0}#roleHome .hubHealthRow>span{flex-shrink:0;font-size:11px}#roleHome .p4f-health-missing{color:#b45309}#roleHome .p4f-health-ok{color:#15803d}';document.head.append(s)})();
;(()=>{const style=document.createElement('style');style.textContent='.studentProgressMetrics{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:5px!important}.studentProgressMetrics button{min-width:0!important;padding:5px!important;gap:4px!important}.studentProgressMetrics button svg{width:30px!important;height:30px!important;flex-shrink:0}.studentProgressMetrics button strong{display:block;font-size:17px}.studentProgressMetrics button span{font-size:11px;overflow-wrap:anywhere}.studentChapterChart{padding:8px 0}.studentChapterChart h3{margin:0 0 4px;font-size:14px}.studentChapterPlot{display:grid;grid-template-columns:repeat(auto-fit,minmax(85px,1fr));gap:8px;margin-top:16px}.studentChapterCol{min-width:0;text-align:center}.studentChapterBars{height:110px;display:flex;align-items:flex-end;justify-content:center;gap:4px;border-bottom:1px solid #c4b5fd;background:repeating-linear-gradient(to top,transparent 0,transparent 26px,#c4b5fd44 27px,#c4b5fd44 28px)}.studentChapterBar{position:relative;width:24px;border-radius:4px 4px 0 0;background:#7c3aed}.studentChapterBar.worksheet{background:#c4b5fd}.studentChapterBar span{position:absolute;bottom:100%;left:50%;transform:translateX(-50%);font-size:10px;white-space:nowrap}.studentChapterCol small{display:block;overflow-wrap:anywhere;font-size:11px}';document.head.append(style)})();
;(()=>{const st=document.createElement('style');st.textContent='#roleHome .studentProgressMetrics .progressMetric{display:flex!important;flex-direction:column!important;align-items:stretch!important;justify-content:center!important;min-height:62px!important;border:1px solid #ddd6fe!important;border-radius:10px!important;padding:6px!important;gap:2px!important;text-align:left!important}.progressMetricTop{display:flex!important;align-items:center;gap:5px}.progressMetricIcon{display:inline-flex!important;width:30px!important;flex:0 0 30px}.progressMetricLabel{font-size:11px!important;line-height:1.2}.studentProgressMetrics .progressMetricTop strong{font-size:19px!important;line-height:1.1}.studentProgressSections{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:7px!important}.studentChapterBars{height:125px!important}.studentChapterChart{margin:4px 0 8px}';document.head.append(st)})();
;(()=>{const st=document.createElement('style');st.textContent=`
#roleHome .progressHero{background:#f5f0ff;color:#4c1d95;border:0;border-radius:16px;padding:12px 15px;margin:0 0 8px;box-shadow:none}
#roleHome .progressHeroTop{display:flex;align-items:center;justify-content:space-between;gap:12px}
html body #roleHome .progressHero button,html body #roleHome .progressLearningGrid button{border:0!important;box-shadow:none!important;margin:0!important;min-width:0!important;color:inherit!important}
html body #roleHome .progressHeroLead{display:flex!important;flex-direction:column!important;align-items:flex-start!important;background:transparent!important;padding:0!important;gap:3px!important;text-align:left!important}
#roleHome .progressHeroLead strong{font-size:32px;line-height:1.1;color:#5b21b6}#roleHome .progressHeroLead span{font-size:13px;font-weight:600}#roleHome .progressHeroLead small{font-size:11px;color:#6d28d9}
html body #roleHome .progressRing{position:relative;width:80px!important;height:80px!important;flex:0 0 80px;padding:0!important;background:transparent!important}
#roleHome .progressRing svg{width:80px!important;height:80px!important}#roleHome .progressRingText{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.1}#roleHome .progressRingText strong{font-size:21px}#roleHome .progressRingText small{font-size:10px}
#roleHome .progressHighlights,#roleHome .progressLearningGrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
#roleHome .progressHighlights{border-top:1px solid #ddd6fe;padding-top:8px;margin-top:8px}
html body #roleHome .progressMini{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:2px!important;padding:6px 2px!important;min-height:65px!important;border-radius:10px!important;background:#f5f4f8!important;text-align:center!important}
html body #roleHome .progressHighlights .progressMini{background:transparent!important;min-height:50px!important;padding:0!important}
#roleHome .progressMini .progressMetricIcon{width:25px!important;flex:0 0 25px!important;height:25px!important}#roleHome .progressMini svg{width:25px!important;height:25px!important}#roleHome .progressMini strong{font-size:18px;line-height:1.1}#roleHome .progressMini small{font-size:11px;line-height:1.2}
#roleHome .progressChartHead{display:flex;justify-content:space-between;align-items:center}#roleHome .progressChartHead h3{margin:0;font-size:14px}#roleHome .progressLegend{display:flex;justify-content:center;gap:12px;margin-top:8px;flex-wrap:wrap}#roleHome .progressLegend span{display:flex;align-items:center;gap:4px}#roleHome .progressLegend i{width:9px;height:9px;border-radius:2px;background:#7c3aed}#roleHome .progressLegend i.worksheet{background:#c4b5fd}
html body #roleHome .studentProgressSections button{border:0!important;box-shadow:none!important;background:#f5f4f8!important;border-radius:10px!important;padding:7px!important;min-height:48px!important;gap:6px!important;text-align:left!important}#roleHome .studentProgressSections button svg{width:32px!important;height:32px!important}#roleHome .studentProgressSections button span:last-child{font-size:12px!important;line-height:1.2}
html.p4f-workspace-dark body #roleHome .progressHero,body.dark #roleHome .progressHero{background:#29213d;color:#e9d5ff}html.p4f-workspace-dark body #roleHome .progressHeroLead strong,body.dark #roleHome .progressHeroLead strong{color:#ddd6fe}html.p4f-workspace-dark body #roleHome .progressLearningGrid button,html.p4f-workspace-dark body #roleHome .studentProgressSections button,body.dark #roleHome .progressLearningGrid button,body.dark #roleHome .studentProgressSections button{background:#29243a!important}
`;document.head.append(st)})();
;(()=>{const st=document.createElement('style');st.textContent='.progressVioletArt svg,#roleHome .studentProgressSections button>span:first-child svg{filter:url(#p4fProgressVioletPalette);}.progressVioletArt svg{overflow:visible}';document.head.append(st)})();
;(()=>{const st=document.createElement('style');st.textContent='html body #roleHome .progressHero,html body #roleHome .progressLearningGrid,html body #roleHome .progressHighlights,html body #roleHome .progressHero button,html body #roleHome .progressLearningGrid button,html body #roleHome .studentChapterChart{border:0!important;box-shadow:none!important}html body #roleHome .progressHero button:not(:focus-visible),html body #roleHome .progressLearningGrid button:not(:focus-visible){outline:none!important}';document.head.append(st)})();
;(()=>{const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('aria-hidden','true');svg.style.cssText='position:absolute;width:0;height:0;pointer-events:none';svg.innerHTML='<defs><filter id="p4fProgressVioletPalette" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values=".2126 .7152 .0722 0 0 .2126 .7152 .0722 0 0 .2126 .7152 .0722 0 0 0 0 0 1 0"/><feComponentTransfer><feFuncR type="linear" slope=".76" intercept=".24"/><feFuncG type="linear" slope=".96" intercept=".04"/><feFuncB type="linear" slope=".32" intercept=".68"/></feComponentTransfer></filter></defs>';document.documentElement.append(svg);const st=document.createElement('style');st.textContent='html body #roleHome .studentProgressSections button{min-height:unset!important;padding:8px!important;gap:8px!important}html body #roleHome .studentProgressSections button>span:first-child{flex:0 0 40px!important;width:40px!important;height:40px!important}html body #roleHome .studentProgressSections button>span:first-child svg{width:40px!important;height:40px!important;filter:url(#p4fProgressVioletPalette)}html body #roleHome .studentProgressSections button span:last-child{font-size:13px!important;font-weight:600!important}html body #roleHome .progressMini .progressMetricIcon{width:32px!important;height:32px!important;flex-basis:32px!important}html body #roleHome .progressMini .progressMetricIcon svg{width:32px!important;height:32px!important;filter:url(#p4fProgressVioletPalette)}';document.head.append(st)})();
;(()=>{const st=document.createElement('style');st.textContent=`
html body #roleHome .progressHero{border:1px solid #ddd6fe!important}
html body #roleHome .progressHero .progressHeroLead{display:flex!important;flex-direction:row!important;align-items:center!important;gap:9px!important}
html body #roleHome .progressHeroLead .progressMetricIcon{width:40px!important;height:40px!important;flex:0 0 40px!important}html body #roleHome .progressHeroLead svg{width:40px!important;height:40px!important}
html body #roleHome .progressHighlights .progressMini,html body #roleHome .progressLearningGrid .progressMini{display:flex!important;flex-direction:row!important;align-items:center!important;justify-content:flex-start!important;text-align:left!important;gap:5px!important;padding:6px!important;min-height:54px!important;border:1px solid #ddd6fe!important;border-radius:10px!important;background:transparent!important;box-shadow:none!important}
html body #roleHome .progressMiniInfo{display:flex!important;flex-direction:column!important;align-items:flex-start!important;min-width:0;gap:2px!important;text-align:left!important}
html body #roleHome .progressMiniInfo strong{font-size:19px!important;font-weight:750!important;line-height:1.05!important;font-variant-numeric:tabular-nums}
html body #roleHome .progressHeroLead .progressMiniInfo strong{font-size:30px!important}
html body #roleHome .progressMiniInfo small{font-size:11px!important;line-height:1.15!important;white-space:normal!important;overflow-wrap:anywhere}
html body #roleHome .progressMini .progressMetricIcon{width:30px!important;height:30px!important;flex:0 0 30px!important}html body #roleHome .progressMini .progressMetricIcon svg{width:30px!important;height:30px!important}
html body #roleHome .studentProgressSections button{border:1px solid #ddd6fe!important;background:transparent!important;border-radius:11px!important}
@media(max-width:360px){html body #roleHome .progressMini{gap:3px!important;padding:4px!important}html body #roleHome .progressMini .progressMetricIcon{width:24px!important;height:24px!important;flex-basis:24px!important}html body #roleHome .progressMini .progressMetricIcon svg{width:24px!important;height:24px!important}}
`;document.head.append(st)})();
;(()=>{const st=document.createElement('style');st.textContent=`
html body #roleHome .studentProgressSections button::after{content:none!important;display:none!important}
html body #roleHome .studentProgressSections{gap:5px!important;margin:0!important;padding:0!important}
html body #roleHome .studentProgressSections button{display:flex!important;align-items:center!important;justify-content:flex-start!important;gap:7px!important;padding:5px 7px!important;min-height:44px!important;text-align:left!important}
html body #roleHome .studentProgressSections button>span:first-child{display:flex!important;align-items:center;justify-content:center;flex:0 0 36px!important;width:36px!important;height:36px!important}
html body #roleHome .studentProgressSections button>span:first-child svg{width:36px!important;height:36px!important}
html body #roleHome .studentProgressSections button>span:last-child{flex:1;min-width:0;line-height:1.2!important}
html body #roleHome .progressHero{padding:8px 10px!important;margin:0 0 5px!important}
html body #roleHome .progressHighlights{padding-top:5px!important;margin-top:5px!important;gap:5px!important}
html body #roleHome .progressLearningGrid{gap:5px!important;margin:0!important}
html body #roleHome .progressMini{min-height:46px!important;padding:4px 5px!important}
html body #roleHome .studentChapterChart{padding:5px 0!important;margin:4px 0!important}
html body #roleHome .studentChapterPlot{gap:5px!important;margin-top:14px!important;grid-template-columns:repeat(auto-fit,minmax(76px,1fr))!important}
html body #roleHome .studentChapterBars{height:88px!important;gap:4px!important;background:none!important;border-bottom:1px solid #ddd6fe!important}
html body #roleHome .studentChapterBar{width:18px!important;border-radius:3px 3px 0 0!important}
html body #roleHome .studentChapterCol small{margin-top:3px!important;line-height:1.15!important}
html body #roleHome .progressLegend{margin-top:5px!important;gap:8px!important}
html body #roleHome .progressChartHead h3{font-size:13px!important;margin:0!important}
`;document.head.append(st)})();
;(()=>{const st=document.createElement('style');st.textContent=`
html body #roleHome .studentProgressSections{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:7px!important;margin:9px 0 0!important}
html body #roleHome .studentProgressSections>button{box-sizing:border-box;min-width:0!important;min-height:64px!important;height:100%!important;gap:7px!important;padding:7px!important;border:1px solid #ddd6fe!important;border-radius:11px!important;background:#fff!important;box-shadow:0 2px 5px #4c1d9508!important}
html body #roleHome .studentProgressSections>button>span:first-child{width:40px!important;height:40px!important;flex:0 0 40px!important}
html body #roleHome .studentProgressSections>button>span:first-child svg{width:40px!important;height:40px!important;filter:none!important}
html body #roleHome .studentProgressSections .progressSectionCopy{display:flex!important;flex-direction:column!important;justify-content:center;gap:3px;min-width:0;white-space:normal!important}
html body #roleHome .studentProgressSections .progressSectionCopy strong{font:700 12px/1.2 system-ui!important;color:#4c1d95;overflow-wrap:normal}
html body #roleHome .studentProgressSections .progressSectionCopy small{font:400 10px/1.2 system-ui!important;color:#74638c}
html body #roleHome .studentProgressSections>button:hover{background:#f5f0ff!important;border-color:#a78bfa!important}
html body #roleHome .studentProgressSections>button:focus-visible{outline:2px solid #7c3aed;outline-offset:2px}
@media(min-width:960px){html body #roleHome .studentProgressSections{grid-template-columns:repeat(3,minmax(0,1fr))!important}html body #roleHome .studentProgressSections>button{min-height:72px!important}html body #roleHome .studentProgressSections .progressSectionCopy strong{font-size:14px!important}html body #roleHome .studentProgressSections .progressSectionCopy small{font-size:12px!important}}
@media(max-width:360px){html body #roleHome .studentProgressSections>button>span:first-child{width:32px!important;height:32px!important;flex-basis:32px!important}html body #roleHome .studentProgressSections>button>span:first-child svg{width:32px!important;height:32px!important}}
html.p4f-workspace-dark body #roleHome .studentProgressSections>button,body.dark #roleHome .studentProgressSections>button{background:#29243d!important;border-color:#59437a!important}
html.p4f-workspace-dark body #roleHome .studentProgressSections .progressSectionCopy strong,body.dark #roleHome .studentProgressSections .progressSectionCopy strong{color:#ede9fe}
html.p4f-workspace-dark body #roleHome .studentProgressSections .progressSectionCopy small,body.dark #roleHome .studentProgressSections .progressSectionCopy small{color:#c4b5d9}
`;document.head.append(st)})();

;(()=>{const st=document.createElement('style');st.textContent=`
#roleHome .studentReviewShell{display:grid;gap:9px;min-width:0}
#roleHome .studentReviewShell .reviewTopTabs{display:grid!important;grid-template-columns:1fr 1fr;gap:4px;padding:3px;background:#ede9fe;border-radius:10px;position:sticky;top:0;z-index:2}
#roleHome .studentReviewShell .reviewTopTabs button{min-height:34px!important;border:0!important;border-radius:7px!important;font-size:12px!important;background:transparent!important;color:#5b21b6!important}
#roleHome .studentReviewShell .reviewTopTabs button[aria-pressed=true]{background:#6d28d9!important;color:white!important}
#roleHome .reviewBody,#roleHome .reviewTestList{display:grid;gap:7px;min-width:0}
#roleHome .reviewTestCard{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:7px;padding:9px;border:1px solid #ddd6fe;border-radius:11px;background:var(--card,#fff)}
#roleHome .reviewTestHead{grid-column:1/-1;display:flex;align-items:center;gap:8px;min-width:0}
#roleHome .reviewTestHead>div{min-width:0;display:grid;gap:3px}
#roleHome .reviewTestHead strong{font-size:13px;overflow-wrap:anywhere}
#roleHome .reviewTestHead small{font-size:11px;color:var(--muted,#74638c)}
#roleHome .reviewTestGlyph{flex:0 0 36px;width:36px;height:36px}
#roleHome .reviewTestGlyph svg{width:36px;height:36px}
#roleHome .reviewTestStats{display:flex;align-items:center;gap:8px;font-size:12px}
#roleHome .reviewTestStats strong{color:#7c3aed;font-size:16px}
#roleHome .reviewOpen,#roleHome .review-controls>button{background:#6d28d9!important;color:#fff!important;border:0!important;border-radius:8px!important;min-height:34px!important;padding:6px 10px!important;font-size:12px!important}
#roleHome .studentReviewShell label{display:grid;gap:3px;font-size:11px;font-weight:600;min-width:0}
#roleHome .studentReviewShell select{width:100%!important;min-width:0;min-height:34px!important;font-size:12px!important;padding:5px!important;border-radius:8px!important}
#roleHome .reviewFilterRow{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:6px}
#roleHome .studentReviewShell .review-controls{display:grid!important;gap:7px!important;padding:8px!important}
#roleHome .studentReviewShell .review-summary{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px!important}
#roleHome .studentReviewShell .review-summary>div{padding:7px!important;border-radius:8px!important;text-align:center}
#roleHome .studentReviewShell .review-content:empty{display:none}
#roleHome .studentReviewShell .mistake-question{font-size:15px;line-height:1.5}
#roleHome .studentReviewShell .mistake-nav{display:grid;grid-template-columns:1fr 1fr;gap:8px}
#roleHome .reviewEmpty{padding:12px;text-align:center;font-size:13px}
html.p4f-workspace-dark body #roleHome .reviewTestCard,body.dark #roleHome .reviewTestCard{background:#29243d;border-color:#59437a}
`;document.head.append(st)})();

;(()=>{const st=document.createElement('style');st.textContent=`
html body #roleHome .studentReviewShell{gap:5px!important;margin:0!important;padding:0!important}
html body #roleHome .studentReviewShell .reviewTopTabs{margin:0!important;padding:2px!important;gap:3px!important}
html body #roleHome .studentReviewShell .reviewTopTabs button{min-height:30px!important;padding:4px 6px!important;margin:0!important}
html body #roleHome .studentReviewShell .reviewBody,html body #roleHome .studentReviewShell .reviewTestList{gap:5px!important;margin:0!important;padding:0!important}
html body #roleHome .studentReviewShell .reviewTestCard{gap:4px!important;padding:6px 8px!important;margin:0!important}
html body #roleHome .studentReviewShell .reviewTestHead{gap:6px!important}
html body #roleHome .studentReviewShell .reviewTestHead>div{gap:1px!important}
html body #roleHome .studentReviewShell .reviewTestGlyph{width:30px!important;height:30px!important;flex-basis:30px!important}
html body #roleHome .studentReviewShell .reviewTestGlyph svg{width:30px!important;height:30px!important}
html body #roleHome .studentReviewShell label{gap:2px!important;margin:0!important}
html body #roleHome .studentReviewShell select{min-height:30px!important;height:auto!important;margin:0!important;padding:3px 6px!important}
html body #roleHome .studentReviewShell .review-controls{gap:5px!important;padding:5px!important;margin:0!important}
html body #roleHome .studentReviewShell .reviewFilterRow{gap:5px!important}
html body #roleHome .studentReviewShell .review-summary{gap:4px!important;margin:0!important;padding:0!important}
html body #roleHome .studentReviewShell .review-summary>div{padding:4px!important;min-height:0!important;margin:0!important}
html body #roleHome .studentReviewShell .reviewOpen,html body #roleHome .studentReviewShell .review-controls>button{min-height:30px!important;padding:4px 9px!important;margin:0!important}
html body #roleHome .studentReviewShell .review-content{padding:5px!important;margin:0!important}
html body #roleHome .studentReviewShell .mistake-head,html body #roleHome .studentReviewShell .mistake-question,html body #roleHome .studentReviewShell .mistake-hint,html body #roleHome .studentReviewShell .mistake-solution,html body #roleHome .studentReviewShell .mistake-nav{margin:4px 0!important}
html body #roleHome .studentReviewShell .mistake-feedback:empty{display:none!important}
html body #roleHome .studentReviewShell .hubChoices{gap:5px!important;margin:4px 0!important}
html body #roleHome .studentReviewShell .hubChoices button{margin:0!important;padding:7px!important;min-height:36px!important}
html body #roleHome .studentReviewShell .reviewEmpty{margin:0!important;padding:8px!important}
`;document.head.append(st)})();

;(()=>{const st=document.createElement('style');st.textContent=`
html body #roleHome .reviewUnified .review-controls{padding:0!important;border:0!important;background:transparent!important;box-shadow:none!important;gap:5px!important}
html body #roleHome .reviewUnified .reviewFilterRow{grid-template-columns:minmax(0,1fr) minmax(0,1.2fr)!important}
html body #roleHome .reviewUnified .reviewScoreLine{display:flex;align-items:center;justify-content:space-between;padding:4px 7px;border-radius:7px;background:#ede9fe;color:#4c1d95;font-size:11px}
html body #roleHome .reviewUnified .reviewScoreLine strong{font-size:15px}
html body #roleHome .reviewUnified .review-summary{grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:4px!important}
html body #roleHome .reviewUnified .review-summary button{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:1px!important;min-width:0!important;min-height:40px!important;margin:0!important;padding:3px 1px!important;border:1px solid #ddd6fe!important;border-radius:8px!important;background:transparent!important;color:var(--ink,#4c1d95)!important}
html body #roleHome .reviewUnified .review-summary button[aria-pressed=true]{background:#6d28d9!important;color:white!important;border-color:#6d28d9!important}
html body #roleHome .reviewUnified .review-summary button strong{font-size:15px!important;line-height:1.1!important}
html body #roleHome .reviewUnified .review-summary button small{font-size:10px!important;line-height:1.1!important;color:inherit!important}
html body #roleHome .reviewUnified .review-content{padding:7px!important;border:1px solid #ddd6fe;border-radius:9px}
html body #roleHome .reviewUnified .review-content progress{height:4px!important;margin:2px 0!important}
html body #roleHome .reviewUnified .mistake-nav button{min-height:34px!important;margin:0!important;padding:5px!important}
`;document.head.append(st)})();

;(()=>{const st=document.createElement('style');st.textContent=`
html body #roleHome .reviewUnified .reviewFilterRow{grid-template-columns:minmax(0,1.5fr) minmax(0,1fr)!important;gap:5px!important}
html body #roleHome .reviewUnified .reviewFilterRow select{min-height:36px!important;border:1px solid #cfc2ec!important;border-radius:8px!important;background:var(--card,#fff)!important;color:var(--ink,#38216b)!important}
html body #roleHome .reviewUnified .review-summary{background:var(--wash,#ede9fe);padding:3px!important;border-radius:9px;gap:2px!important}
html body #roleHome .reviewUnified .review-summary button{flex-direction:row!important;gap:4px!important;min-height:32px!important;border:0!important;border-radius:6px!important;box-shadow:none!important}
html body #roleHome .reviewUnified .review-summary button strong{font-size:11px!important}
html body #roleHome .reviewUnified .review-summary button small{font-size:10px!important}
html body #roleHome .reviewUnified .review-content{border:0!important;padding:4px 0!important;box-shadow:none!important}
html body #roleHome .reviewUnified .reviewScoreLine{background:transparent!important;color:var(--ink,#4c1d95)!important;padding:2px 4px!important}
html body #roleHome .reviewUnified .hubChoices button{border-radius:8px!important;text-align:left!important;white-space:normal!important}
html body #roleHome .reviewUnified mjx-container{max-width:100%;overflow-x:auto;overflow-y:hidden}
`;document.head.append(st)})();

;(()=>{const st=document.createElement('style');st.textContent=`
html body #roleHome .reviewUnified .review-summary{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;background:transparent!important;padding:0!important;gap:5px!important}
html body #roleHome .reviewUnified .review-summary button.reviewStatusButton{display:flex!important;flex-direction:column!important;gap:3px!important;min-height:46px!important;padding:5px 2px!important;border:1px solid #c4b5fd!important;border-radius:9px!important;background:var(--card,#fff)!important;color:#6d28d9!important;box-shadow:0 1px 2px #4c1d9512!important;line-height:1.1!important}
html body #roleHome .reviewUnified .review-summary button.reviewStatusButton[aria-pressed=true]{background:linear-gradient(145deg,#7c3aed,#5b21b6)!important;color:white!important;border-color:#6d28d9!important;box-shadow:0 2px 4px #4c1d9526!important}
html body #roleHome .reviewUnified .reviewStatusLabel{font-size:10px!important;font-weight:650!important;white-space:nowrap!important;color:inherit!important}
html body #roleHome .reviewUnified .review-summary .reviewStatusCount{font-size:16px!important;line-height:1!important;color:inherit!important}
html body #roleHome .reviewUnified .reviewFilterRow{display:grid!important;grid-template-columns:minmax(0,1.45fr) minmax(0,1fr)!important;gap:5px!important}
html body #roleHome .reviewUnified .reviewFilterRow label{min-width:0!important;padding:0!important}
html body #roleHome .reviewUnified .reviewFilterRow select{width:100%!important;min-width:0!important;min-height:34px!important;padding:4px 6px!important;font-size:12px!important}
html body #roleHome .reviewUnified .reviewScoreLine{font-size:11px!important;border-bottom:1px solid #ddd6fe;padding:3px 2px!important}
@media(max-width:350px){html body #roleHome .reviewUnified .review-summary{gap:3px!important}html body #roleHome .reviewUnified .reviewStatusLabel{font-size:9px!important}}
`;document.head.append(st)})();

;(()=>{const st=document.createElement('style');st.textContent=`
html body #roleHome .reviewUnified .reviewQuestionMeta{display:flex;align-items:center;gap:7px;min-width:0}
html body #roleHome .reviewUnified .reviewQuestionNumber{display:inline-grid;place-items:center;flex:0 0 30px;width:30px;height:30px;border-radius:50%;background:linear-gradient(145deg,#8b5cf6,#5b21b6);color:#fff;font-size:14px;font-weight:750}
html body #roleHome .reviewUnified .hubChoices button.reviewOption{display:flex!important;align-items:center!important;justify-content:flex-start!important;gap:8px!important;min-height:40px!important;padding:5px 7px!important;border:1px solid #ddd6fe!important;border-radius:9px!important;background:var(--card,#fff)!important;color:var(--ink,#30204d)!important;box-shadow:none!important}
html body #roleHome .reviewUnified .reviewOptionLetter{display:grid;place-items:center;flex:0 0 28px;width:28px;height:28px;border-radius:7px;background:#ede9fe;color:#6d28d9;font-weight:750;font-size:13px}
html body #roleHome .reviewUnified .reviewOptionText{flex:1;min-width:0;text-align:left;overflow-wrap:anywhere}
html body #roleHome .reviewUnified .hubChoices button.reviewSelectedWrong,html body #roleHome .reviewUnified .hubChoices button.retry-wrong{background:#fef2f2!important;border-color:#f87171!important;color:#991b1b!important}
html body #roleHome .reviewUnified .reviewSelectedWrong .reviewOptionLetter,html body #roleHome .reviewUnified .retry-wrong .reviewOptionLetter{background:#dc2626;color:#fff}
html body #roleHome .reviewUnified .hubChoices button.reviewAnswerCorrect,html body #roleHome .reviewUnified .hubChoices button.retry-correct{background:#f0fdf4!important;border-color:#4ade80!important;color:#166534!important}
html body #roleHome .reviewUnified .reviewAnswerCorrect .reviewOptionLetter,html body #roleHome .reviewUnified .retry-correct .reviewOptionLetter{background:#16a34a;color:#fff}
`;document.head.append(st)})();



