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
const day=(date=new Date())=>[date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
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
function capture(){
  if(document.visibilityState==='hidden'||!user||ui.panel.hidden||frame()?.p4fAccountKey!==user.uid)return;
  const x=api()?.current();if(!x)return;
  const recent=read('recent'), today=day();
  const view=JSON.stringify([key(x),x.question,today]);
  if(lastView===view)return;
  lastView=view;
  const historyKey=key(x)+'|'+today;
  if(lastHistory!==historyKey){lastHistory=historyKey;recordActivity('learn',{title:caption(x),board:x.board,grade:x.grade});}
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
  if(!dates.has(day(d)))d.setDate(d.getDate()-1);
  while(dates.has(day(d))){count++;d.setDate(d.getDate()-1)}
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
    line.append(action(caption(x),()=>resume(x)),star);parent.append(line);
  }
}
function mistakes(parent){
  const items=read('practice').flatMap(r=>(r.items||[]).filter(q=>!q.correct).map(q=>({...q,test:r.title})));
  if(!items.length){parent.append(el('p','No incorrect or unanswered questions saved yet.'));return}
  let i=0;
  function draw(){
    const q=items[i];parent.replaceChildren(el('small',q.test+' · '+(i+1)+' of '+items.length),el('p',q.question));
    const hint=el('p',q.selected?'Previous answer · '+(q.options?.[q.selected]||q.selected):'Previously unanswered');
    const choices=el('div',undefined,'hubChoices');
    for(const [letter,text] of Object.entries(q.options||{}))choices.append(action(letter+' · '+text,()=>{
      hint.textContent=(letter===String(q.answer)?'Correct. ':'Try again. ')+(letter===String(q.answer)?q.explanation||'':'');
    }));
    const steps=el('div',undefined,'hubLine');
    steps.append(action('Solution',()=>hint.textContent='Answer · '+(q.options?.[q.answer]||q.answer)+'  '+(q.explanation||'')));
    if(items.length>1)steps.append(action('Next →',()=>{i=(i+1)%items.length;draw()}));
    parent.append(choices,hint,steps);
  }
  draw();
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
    const row=box('',parent);row.append(el('strong',d.date+' · '+d.topic),el('p',d.notes),action('Delete',()=>{
      if(confirm('Delete this lesson entry?')&&write('diary',read('diary').filter((_,j)=>j!==i))){parent.replaceChildren();diary(parent)}
    }));
  });
}
function activePosts(){
  const t=Date.now();
  return inbox.filter(x=>x.start<=t&&(!x.end||x.end>t)).sort((a,b)=>b.start-a.start);
}
const postKey=x=>x.id+'@'+x.version;
function badge(){
  if(!bell)return;
  const seen=new Set(read('seen'));
  const total=activePosts().filter(x=>!seen.has(postKey(x))).length;
  bell.lastChild.textContent=total||'';bell.hidden=!user;
  bell.setAttribute('aria-label','Announcements · '+total+' unread');
}
function updateOnly(){
  badge();
  if(!user||ui.home.hidden)return;
  const list=ui.home.querySelector('[data-news]');
  if(list)showPosts(list);
  const banner=ui.home.querySelector('[data-banner]');
  if(banner)intro(banner);
}
function intro(parent){
  const latest=activePosts()[0];parent.replaceChildren();
  if(latest)parent.append(action(latest.title+'  →',()=>ui.go('news'),'hubBanner'));
  else parent.append(action('Announcements & what’s new →',()=>ui.go('news')));
}
function summary(){
  if(!user)return;
  const row=el('div',undefined,'hubStart'),latest=read('recent')[0];
  const top=el('div');top.dataset.banner='';intro(top);
  const lead=action('',()=>resume(latest),'hubResume');
  lead.append(el('strong',latest?(ui.teacher?'Continue teaching':'Continue learning'):'Open learning resources'),el('small',latest?caption(latest):'Choose a chapter in Learn'));
  row.append(lead,top);
  if(!ui.admin&&!ui.teacher)row.append(el('strong',streak()+' day learning streak','hubStreak'));
  ui.home.append(row);
}
function showPosts(parent){
  const seen=new Set(read('seen'));parent.replaceChildren();
  if(error)parent.append(el('p',error));
  const posts=activePosts();
  if(!posts.length&&!error)parent.append(el('p','No current announcements.'));
  if(posts.some(x=>!seen.has(postKey(x)))){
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
  const form=el('form');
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
  parent.append(form,el('h3','All announcements'));
  for(const x of [...inbox].sort((a,b)=>b.start-a.start)){
    const n=box('',parent),status=x.start>Date.now()?'Scheduled':x.end&&x.end<=Date.now()?'Expired':'Published';
    n.append(el('strong',x.title),el('p',status+' · '+x.audience+' · '+x.grade+' · '+fmt(x.start)),action('Edit',()=>centre(parent,x)),action('Delete',async()=>{
      if(!confirm('Delete this announcement?'))return;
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
function ensureStudio(){
  if(!user?.account||!(ui?.teacher||ui?.admin)||!window.createPaperStudio)return null;
  user.studio??=window.createPaperStudio(user.account,{record:((uid)=>(kind,data)=>user?.uid===uid?recordActivity(kind,data):false)(user.uid)});
  user.studio.mountDriveProfile?.(document.getElementById('p4fIntegratedResources'));
  return user.studio;
}
function studio(parent){
  const instance=ensureStudio();
  if(!instance)return false;
  if(instance.parentNode!==parent)parent.append(instance);
  instance.activate?.();
  // Opening the AI Studio tab immediately exposes the form rather than
  // requiring another tap on the original collapsible card.
  const details=user.studio.querySelector('#paperStudio > details');
  if(details)details.open=true;
  return true;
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
function availability(parent){
  const list=api()?.chapters()||[];
  if(!list.length){parent.append(el('p','Choose a board and class in Profile before checking files.'),action('Refresh',()=>{parent.replaceChildren();availability(parent)}));return}
  const status=el('p','Checks chapter files in the selected class. A file may still contain incomplete material.');
  const wrap=el('div',undefined,'hubTable'),table=el('table'),head=el('tr');
  wrap.append(table);table.append(head);head.append(el('th','Chapter'));
  const keys=Object.keys(api().files(list[0]));
  for(const k of keys)head.append(el('th',labels[k]));
  parent.append(status,wrap);
  const jobs=[];
  for(const item of list){
    const row=el('tr'),files=api().files(item);
    row.append(el('th',item.name));table.append(row);
    for(const k of keys){
      const cell=el('td','—');row.append(cell);
      jobs.push(async force=>{
        const r=await probe(files[k],force);
        cell.textContent=r.status;cell.title=r.url+' · '+r.ms+' ms';cell.dataset.state=r.status;
      });
    }
  }
  const start=action('Check this class',async()=>{
    start.disabled=true;
    for(let i=0;i<jobs.length&&parent.isConnected;i+=3){
      status.textContent='Checking files · '+i+' of '+jobs.length;
      await Promise.all(jobs.slice(i,i+3).map(fn=>fn(true)));
    }
    status.textContent='File check complete. Times are for this browser session.';start.disabled=false;
  });
  parent.prepend(start);
}
function health(parent){
  const rows=[...checks.values()].filter(x=>x.done).map(x=>x.result).sort((a,b)=>Number(a.status==='Available')-Number(b.status==='Available')||b.ms-a.ms);
  parent.append(el('p','This session · '+rows.length+' file checks · '+rows.filter(x=>x.status==='Missing').length+' missing. Times measure file header requests on this device.'));
  const assets=frame()?.performance?.getEntriesByType('resource')?.filter(x=>x.name.startsWith(location.origin+'/boards/'))||[];
  const timing=frame()?.performance?.getEntriesByType('navigation')?.[0];
  if(timing?.loadEventEnd)parent.append(el('p','Learning page loaded in '+Math.round(timing.loadEventEnd)+' ms on this device.'));
  if(assets.length){
    const latest=box('Recent chapter downloads',parent);
    for(const asset of assets.slice(-12).reverse())latest.append(el('p',Math.round(asset.duration)+' ms · '+new URL(asset.name).pathname));
  }
  if(!rows.length)parent.append(el('p','Open Learn or run Content availability to check files.'));
  for(const r of rows)parent.append(el('p',r.status+' · '+r.ms+' ms · '+r.url.replace('/boards/','')));
  parent.prepend(action('Refresh results',()=>{parent.replaceChildren();health(parent)}));
}
function whatsNew(parent){
  parent.replaceChildren();
  if(!updates.length)parent.append(el('p','No saved resource updates available.'));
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
function page(id){
  if(!user)return;
  if(id==='news'){
    const news=box('Announcements');news.dataset.news='';showPosts(news);
    if(!ui.teacher)ui.home.append(action(ui.admin?'Registration and change notifications':'Account notifications',()=>ui.go('notificationsPanel')));
    const latest=box('What’s new');latest.dataset.updates='';whatsNew(latest);
    return;
  }
  const grid=ui.group(ui.admin?'Platform tools':ui.teacher?'Classroom':'My Space');
  const target=box('');
  const tool=(name,icon,fn)=>grid.append(ui.button(name,icon,()=>{
    target.replaceChildren(el('h2',name));const body=el('div');target.append(body);
    fn(body);target.scrollIntoView({block:'nearest'});
  }));
  if(ui.admin){
    tool('Announcement centre','bell',centre);
    tool('Website health',9,health);
    tool('Update history',5,p=>{audit(p);const latest=box('Latest resource changes',p);whatsNew(latest)});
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
  else tool('My mistakes',8,mistakes);
  tool('Recently viewed',6,p=>history(p));
  tool('Favourites','bookmark',p=>history(p,'stars'));
  grid.append(ui.button('What’s new','bell',()=>ui.go('news')));
  if(!ui.admin)grid.append(ui.button('Bookmarks',2,()=>ui.go('bookmarksPanel')));
  const state=el('small',syncStatus);
  state.id='hubSyncState';
  ui.home.append(state);
  ui.home.append(action('Refresh sync',()=>{
    if(user)start(user.db,user.uid,user.profile,user.account);
  }));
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
function bind(context){
  ui=context;
  ensureStudio();
  bell=action('',()=>ui.go('news'));bell.id='hubBell';bell.hidden=true;
  bell.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 18h16l-2-4V9a6 6 0 0 0-12 0v5zM10 21h4M12 1v2"/></svg><small></small>';
  document.getElementById('p4fWorkspaceDisplay')?.prepend(bell);
  if(ui.teacher){
    const teach=action('Teach',enterClass);teach.id='teachButton';teach.hidden=true;
    document.getElementById('p4fWorkspaceDisplay')?.prepend(teach);
    new MutationObserver(()=>{teach.hidden=ui.panel.hidden;if(ui.panel.hidden)stage?.close()}).observe(ui.panel,{attributes:true,attributeFilter:['hidden']});
  }
  window.addEventListener('pagehide',capture);
  window.addEventListener('hashchange',()=>{if(ui.route()!=='learn' && ui.panel.hidden)stage?.close()});
  window.addEventListener('storage',e=>{
    if(!user||!e.key?.endsWith(':'+user.uid))return;
    if(e.key==='p4f-practice:'+user.uid){
      activity?.changed('practice',[],read('practice'));
      window.dispatchEvent(new Event('p4f-results'));
    }
    if(!ui.home.hidden && ui.route()==='overview')ui.render();
  });
}
function stop(preserveStudio=false){
  if(!preserveStudio)user?.studio?.disconnectDrive?.();
  unsub.forEach(fn=>fn());unsub=[];clearInterval(clock);clearInterval(captureTimer);
  activity?.stop();activity=null;lastView='';lastHistory='';syncStatus='Saved on this device';stage?.close();user=null;inbox=[];updates=[];error='';if(bell)bell.hidden=true;
}
async function start(db,uid,profile,account){
  const previous=user?.uid===uid?user:null;
  stop(!!previous);const session=user={db,uid,profile,account:account??previous?.account,studio:previous?.studio};
  ensureStudio();
  if(ui?.route()==='assessments'&&!ui.home.hidden)ui.render();
  captureTimer=setInterval(capture,1100);clock=setInterval(updateOnly,30000);badge();
  try{
    fs=await import('https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js');
    if(user!==session)return;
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
        if(kind==='seen')updateOnly();
        if(ui.route()==='overview'&&!ui.home.hidden)ui.render();
      }
    });
    const ref=fs.collection(db,'announcements');
    const q=ui.admin?ref:fs.query(ref,fs.where('audience','in',['all',role()]),fs.where('grade','in',ui.teacher?['all']:['all',String(profile.grade)]));
    unsub.push(fs.onSnapshot(q,s=>{
      if(user!==session)return;
      inbox=s.docs.map(d=>({...d.data(),id:d.id}));error='';updateOnly();
    },e=>{if(user===session){error='Announcements unavailable · '+e.code;updateOnly()}}));
  }catch(e){if(user===session){error='Announcements unavailable. Check the connection.';updateOnly()}}
}
window.p4fTools={start,stop,bind,page,summary,resources,studio,decorate,capture};
})();



