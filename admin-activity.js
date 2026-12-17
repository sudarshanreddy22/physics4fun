/* Read-only timelines and admin-managed teacher/student activity rosters. */
(function(g){
  'use strict';
  const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;return n};
  const btn=(text,fn)=>{const b=el('button',text);b.type='button';b.onclick=fn;return b};
  const ms=x=>x?.toMillis?.()||Number(x)||0;
  const date=t=>t?new Date(t).toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Kolkata'}):'Not recorded';
  const json=x=>{try{return JSON.parse(x?.data||'[]')}catch{return []}};
  // dashboard-sync stores {id,at,value} envelopes. Also accept older raw records.
  const unwrap=x=>x&&typeof x==='object'&&'value' in x?x.value:x;
  const rows=x=>{const values=json(x);return Array.isArray(values)?values.filter(v=>!v?.removed).map(unwrap):[]};
  const kinds={'sign-in':'Sign-in',learn:'Learning',assessment:'Assessment',generation:'AI generation',analysis:'Reference analysis',export:'File export',share:'File shared',drive:'Drive save'};
  const errorText=e=>e?.code==='permission-denied'?'Access not available. Ask the administrator to check assignments and Firebase rules.':'Unable to load activity. Check your connection and retry.';
  const tz='Asia/Kolkata';
  const dateKey=t=>{
    if(!Number.isFinite(t)||t<=0)return '';
    const p=new Intl.DateTimeFormat('en-CA',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(t);
    return ['year','month','day'].map(k=>p.find(x=>x.type===k).value).join('-');
  };
  const dayLabel=d=>d?new Date(d+'T12:00:00+05:30').toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'short',year:'numeric',timeZone:tz}):'Date unavailable';
  const shortTime=t=>t>0?new Date(t).toLocaleTimeString('en-IN',{hour:'numeric',minute:'2-digit',timeZone:tz}):'Time unavailable';
  const boardName=b=>({'cbse':'CBSE','iit-f':'IIT Foundation','iit':'IIT Foundation','iit-foundation':'IIT Foundation','ap':'AP State','ap-state':'AP State','cisce':'CISCE / Cambridge','ap-inter':'AP Intermediate'})[String(b||'').toLowerCase()]||b||'';
  const gradeName=g=>{const v=String(g||'');const m=v.match(/(?:^|[-])g?(\d+)$/);return /^ap-inter-/.test(v)?'Year '+v.at(-1):m?'Grade '+Number(m[1]):v};
  const resourceKind=x=>x.format||x.label||({'btn-notes':'Notes','btn-iit-worksheets':'Worksheets','btn-iit-practice':'Mock Tests','btn-mock':'Mock Tests','btn-ppt':'PPTs','btn-pyq':'PYQs','btn-iit-examples':'Examples','btn-sim':'Simulations'})[x.section]||'';
  const formatPercent=v=>Number.isFinite(v)?v.toFixed(1).replace(/\.0$/,'')+'%':'—';
  const numeric=v=>v!==null&&v!==''&&v!==undefined&&Number.isFinite(Number(v))?Number(v):null;
  const fmtDuration=v=>Number.isFinite(v)&&v>=0?Math.floor(v/60)+'m '+Math.floor(v%60)+'s':'—';
  function normalizeAttempt(doc){
    const data=doc.data(),x=unwrap(json(data))||{},items=Array.isArray(x.items)?x.items:[];
    const total=numeric(x.total)??(items.length||null),score=numeric(x.score)??(items.length?items.filter(q=>q?.correct===true).length:null);
    const usable=Number.isInteger(total)&&total>0&&Number.isInteger(score)&&score>=0&&score<=total;
    const attempted=usable&&items.length===total?items.filter(q=>q?.selected!==null&&q?.selected!==undefined&&q?.selected!=='').length:null;
    const counts=attempted!==null&&attempted>=score?{correct:score,incorrect:attempted-score,unanswered:total-attempted,attempted}:null;
    const time=ms(data.date)||Date.parse(x.date)||0,title=x.title||'Assessment attempt';
    const stats=Object.entries(x.stats||{}).filter(([k,v])=>k!=='undefined'&&k!=='null'&&v&&Number.isFinite(v.correct)&&Number.isFinite(v.total)&&v.total>0&&v.correct>=0&&v.correct<=v.total);
    return {id:doc.id,kind:'assessment',title,time,board:x.board||'',grade:x.grade||'',chapter:x.chapter||'',testKey:x.testKey||[x.board,x.grade,x.chapter,title].filter(Boolean).join('|'),score:usable?score:null,total:usable?total:null,percent:usable?100*score/total:null,counts,seconds:numeric(x.seconds),stats};
  }
  function groupByDay(records){
    const map=new Map();
    for(const x of [...records].sort((a,b)=>b.time-a.time)){const d=dateKey(x.time);if(!map.has(d))map.set(d,[]);map.get(d).push(x)}
    return [...map].sort(([a],[b])=>b.localeCompare(a));
  }
  const attemptDetail=x=>[x.total!==null&&x.score!==null?'Score '+x.score+'/'+x.total:'Score unavailable',formatPercent(x.percent),x.counts?'Correct '+x.counts.correct+' · Incorrect '+x.counts.incorrect+' · Unanswered '+x.counts.unanswered:'',x.counts?.attempted>0?'Accuracy '+formatPercent(100*x.counts.correct/x.counts.attempted):'',Number.isFinite(x.seconds)&&x.seconds>=0?'Time '+fmtDuration(x.seconds):''].filter(Boolean).join(' · ');
  function card(stats,value,title){const c=el('div');c.append(el('b',String(value)),el('small',title));stats.append(c)}
  function dateBounds(parent,state,redraw){
    const controls=el('div',null,'p4f-activity-date-filter');
    for(const [name,key] of [['From','from'],['To','to']]){
      const label=el('label',null,'p4f-activity-field'),input=el('input');
      input.type='date';input.value=state[key];input.setAttribute('aria-label',name+' date');
      input.onchange=()=>{state[key]=input.value;redraw()};label.append(el('span',name),input);controls.append(label);
    }
    const clear=btn('Clear dates',()=>{state.from='';state.to='';redraw()});controls.append(clear);parent.append(controls);
    if(state.from&&state.to&&state.from>state.to)parent.append(el('p','Choose an end date on or after the start date.','p4f-history-error'));
  }
  const inRange=(x,state)=>{const k=dateKey(x.time);return (!state.from||k>=state.from)&&(!state.to||k<=state.to)};
  function renderEvent(x){
    const row=el('div',null,'p4f-history-event');
    const mark=el('span',({learn:'↗',assessment:'✓','sign-in':'↪',generation:'✦',analysis:'✦',export:'↓',share:'↗',drive:'△'})[x.kind]||'·','p4f-history-dot');
    const body=el('div');body.append(el('small',[shortTime(x.time),kinds[x.kind]||x.kind,resourceKind(x)].filter(Boolean).join(' · ')),el('strong',x.title||kinds[x.kind]||'Activity'));
    const meta=[boardName(x.board),gradeName(x.grade),x.kind==='assessment'?attemptDetail(x):x.detail,x.kind!=='learn'&&x.count>0?x.count+' items':''].filter(Boolean);
    if(meta.length)body.append(el('small',meta.join(' · ')));row.append(mark,body);return row;
  }
  function renderDays(root,records,empty){
    const timeline=el('div',null,'p4f-history-timeline');
    for(const [d,items] of groupByDay(records)){
      const day=el('section',null,'p4f-activity-day'),head=el('div',null,'p4f-activity-day-head');
      head.append(el('strong',dayLabel(d)),el('small',items.length+' '+(items.length===1?'record':'records')));day.append(head);
      items.forEach(x=>day.append(renderEvent(x)));timeline.append(day);
    }
    if(!records.length)timeline.append(el('p',empty));root.append(timeline);
  }
  function renderMocks(root,attempts,more,filter,state,draw){
    const exams=new Map();for(const x of attempts)if(!exams.has(x.testKey))exams.set(x.testKey,x);
    const controls=el('div',null,'p4f-activity-field'),select=el('select');select.setAttribute('aria-label','Filter mock tests');
    const all=el('option','All mock tests');all.value='';select.append(all);
    for(const [key,x] of exams){const o=el('option',[x.title,boardName(x.board),gradeName(x.grade)].filter(Boolean).join(' · '));o.value=key;select.append(o)}
    select.value=state.exam;select.onchange=()=>{state.exam=select.value;draw()};controls.append(el('span','Mock test / set'),select);root.append(controls);
    const records=attempts.filter(x=>(!state.exam||x.testKey===state.exam)&&filter(x)).sort((a,b)=>b.time-a.time);
    const scored=records.filter(x=>Number.isFinite(x.percent)),stats=el('div',null,'p4f-history-stats');
    card(stats,records.length,'Attempt'+(records.length===1?'':'s')+' shown');
    card(stats,new Set(records.map(x=>x.testKey)).size,'Completed sets');
    card(stats,formatPercent(scored.length?scored.reduce((n,x)=>n+x.percent,0)/scored.length:null),'Average score');
    card(stats,formatPercent(scored.length?Math.max(...scored.map(x=>x.percent)):null),'Best score');
    card(stats,formatPercent(scored[0]?.percent),'Latest score');
    root.append(stats,el('small',more?'Summary uses loaded attempts matching the filters. Load older records for more history.':'Summary uses recorded attempts matching the filters.'));
    if(!records.length){root.append(el('p','No completed mock tests match these filters.'));return}
    if(scored.length){
      const recent=scored.slice(0,10).reverse(),chart=el('div',null,'p4f-mock-chart');
      root.append(el('h3','Score progression · last '+recent.length+' scored attempts'));
      for(const x of recent){
        const col=el('div',null,'p4f-mock-column'),track=el('div',null,'p4f-mock-track'),fill=el('div',null,'p4f-mock-fill');
        fill.style.height=x.percent+'%';track.append(fill);col.append(el('strong',formatPercent(x.percent)),track,el('small',dateKey(x.time).slice(5)));col.title=x.title+' · '+date(x.time)+' · '+attemptDetail(x);col.setAttribute('aria-label',col.title);chart.append(col);
      }
      root.append(chart,el('small','Each bar is one completed attempt, oldest to newest.'));
      const same=scored.filter(x=>x.testKey===scored[0].testKey);
      if(same.length>1){const delta=same[0].percent-same[1].percent;root.append(el('p','Latest repeat of '+same[0].title+': '+(delta>0?'+':'')+delta.toFixed(1)+' percentage points vs previous attempt.','p4f-mock-insight'))}
      const byExam=new Map();for(const x of scored){if(!byExam.has(x.testKey))byExam.set(x.testKey,[]);byExam.get(x.testKey).push(x)}
      root.append(el('h3','Mock-test-wise performance'));
      for(const list of byExam.values()){
        const avg=list.reduce((n,x)=>n+x.percent,0)/list.length,bar=el('div',null,'p4f-mock-summary'),track=el('div',null,'p4f-mock-horizontal'),fill=el('span');
        fill.style.width=avg+'%';track.append(fill);bar.append(el('strong',list[0].title),el('small',list.length+' scored attempt'+(list.length===1?'':'s')+' · Average '+formatPercent(avg)+' · Best '+formatPercent(Math.max(...list.map(x=>x.percent)))+' · Latest '+formatPercent(list[0].percent)),track);root.append(bar);
      }
    }
    root.append(el('h3','Completed attempts · day-wise'));
    for(const [d,items] of groupByDay(records)){
      const day=el('section',null,'p4f-activity-day'),head=el('div',null,'p4f-activity-day-head');head.append(el('strong',dayLabel(d)),el('small',items.length+' attempt'+(items.length===1?'':'s')));day.append(head);
      for(const x of items){
        const item=el('article',null,'p4f-mock-attempt'),top=el('div',null,'p4f-mock-attempt-head');
        const info=el('div');info.append(el('strong',x.title),el('small',[shortTime(x.time),boardName(x.board),gradeName(x.grade),x.chapter].filter(Boolean).join(' · ')));
        top.append(info,el('strong',x.score===null?'—':x.score+'/'+x.total+' · '+formatPercent(x.percent),'p4f-mock-score'));item.append(top,el('small',attemptDetail(x)));
        if(x.counts){const track=el('div',null,'p4f-mock-split');for(const [key,value] of [['correct',x.counts.correct],['incorrect',x.counts.incorrect],['unanswered',x.counts.unanswered]]){const part=el('span',null,'p4f-mock-'+key);part.style.width=(100*value/x.total)+'%';track.append(part)}track.setAttribute('aria-label','Correct '+x.counts.correct+', incorrect '+x.counts.incorrect+', unanswered '+x.counts.unanswered);item.append(track)}
        if(x.stats.length){const details=el('details');details.append(el('summary','Topic / difficulty breakdown'));for(const [label,v] of x.stats)details.append(el('p',label+': '+v.correct+'/'+v.total+' · '+formatPercent(100*v.correct/v.total)));item.append(details)}
        day.append(item);
      }root.append(day);
    }
  }
  async function render(root,{fs,db,uid,profile={},isCurrent=()=>root.isConnected}){
    const stamp=Symbol();root.activityStamp=stamp;
    const valid=()=>isCurrent()&&root.activityStamp===stamp;
    root.classList.add('p4f-history');root.replaceChildren(el('p','Loading activity history…'));
    const path=kind=>fs.collection(db,'users',uid,kind);
    const get=kind=>fs.getDocFromServer(fs.doc(db,'users',uid,'dashboardActivity',kind));
    const eventQuery=path('activityHistory'),attemptQuery=path('dashboardAttempts');
    const read=(collection,field,cursor)=>fs.getDocsFromServer(fs.query(collection,fs.orderBy(field,'desc'),...(cursor?[fs.startAfter(cursor)]:[]),fs.limit(50)));
    const student=profile.role!=='teacher';
    let events=[],attempts=[],recent=[],days=[],eventCursor,attemptCursor,moreEvents=true,moreAttempts=student,filter=student?'learn':'all',errors=[];
    const state={from:'',to:'',exam:''};
    const initial=await Promise.allSettled([read(eventQuery,'createdAt'),student?read(attemptQuery,'date'):Promise.resolve(null),get('recent'),get('days')]);
    if(!valid())return;
    function eventsFrom(snap){eventCursor=snap.docs.at(-1);moreEvents=snap.docs.length===50;events.push(...snap.docs.map(d=>{const x=d.data();return {...x,time:ms(x.createdAt)}}))}
    function attemptsFrom(snap){if(!snap)return;attemptCursor=snap.docs.at(-1);moreAttempts=snap.docs.length===50;attempts.push(...snap.docs.map(normalizeAttempt))}
    initial.forEach((r,i)=>{if(r.status==='rejected'){errors.push(['Activity timeline','Assessments','Recent learning','Learning days'][i]);if(i===0)moreEvents=false;if(i===1)moreAttempts=false;return}if(i===0)eventsFrom(r.value);else if(i===1)attemptsFrom(r.value);else if(i===2)recent=rows(r.value.data());else days=rows(r.value.data())});
    const learned=()=>recent.filter(x=>x&&typeof x==='object').map(x=>({kind:'learn',title:[x.className,x.name,x.group,x.sheet||x.label,x.sheet&&x.level].filter(Boolean).join(' · '),format:resourceKind(x),board:x.board,grade:x.grade,time:x.at||Date.parse(x.day)}));
    const normalizedTitle=t=>String(t||'').replace(/\s*·\s*Q\d+$/i,'').trim();
    // A recent-resource fallback never suppresses repeat visits recorded on other days.
    const fallback=()=>learned().filter(x=>!events.some(e=>e.kind==='learn'&&dateKey(e.time)===dateKey(x.time)&&normalizedTitle(e.title)===normalizedTitle(x.title)&&String(e.board||'')===String(x.board||'')&&String(e.grade||'')===String(x.grade||'')));
    const filters=student?{learn:'Day-wise visits',assessment:'Mock performance',all:'All activity',signin:'Sign-ins'}:{all:'Day-wise activity',learn:'Learning / teaching',ai:'AI Studio',signin:'Sign-ins'};
    const options={fs,db,uid,profile,isCurrent};
    function draw(){
      if(!valid())return;
      root.replaceChildren();
      const heading=el('div',null,'p4f-history-heading');heading.append(el('strong',profile.name||'Activity history'),btn('Refresh',()=>render(root,options)));root.append(heading);
      if(errors.length===initial.length-(student?0:1)){root.append(el('p','Activity history unavailable. Check access, Firebase rules and your connection.','p4f-history-error'));return}
      const stats=el('div',null,'p4f-history-stats'),last=events.find(x=>x.kind==='sign-in');
      card(stats,date(last?.time),'Last sign-in in loaded records');card(stats,days.length,'Recorded learning days');
      if(student)card(stats,attempts.length+(moreAttempts?'+':''),'Mock attempts loaded');else card(stats,events.filter(x=>x.kind==='generation').length+(moreEvents?'+':''),'AI generations loaded');root.append(stats);
      root.append(el('small',(profile.createdAt?'Registered: '+date(ms(profile.createdAt))+'. ':'')+'Dates and times are in IST. Only recorded, synced activity is shown.'));
      if(errors.length)root.append(el('p','Some records are unavailable: '+errors.join(', ')+'.','p4f-history-error'));
      const tabs=el('div',null,'p4f-history-tabs');for(const [v,t] of Object.entries(filters)){const b=btn(t,()=>{filter=v;draw()});b.setAttribute('aria-pressed',String(filter===v));tabs.append(b)}root.append(tabs);
      dateBounds(root,state,draw);
      const range=x=>inRange(x,state);
      if(filter==='assessment')renderMocks(root,attempts,moreAttempts,range,state,draw);
      else{
        const ai=['generation','analysis','export','share','drive'];
        const list=[...events,...attempts,...fallback()].filter(x=>range(x)&&(filter==='all'||filter==='ai'&&ai.includes(x.kind)||filter==='signin'&&x.kind==='sign-in'||x.kind===filter)).sort((a,b)=>b.time-a.time);
        if(filter==='learn')root.append(el('p',list.length+' recorded visit'+(list.length===1?'':'s')+' · '+groupByDay(list).length+' day'+(groupByDay(list).length===1?'':'s'),'p4f-activity-count'));
        renderDays(root,list,'No recorded activity matches these filters.');
      }
      const loadEvents=filter!=='assessment'&&moreEvents,loadAttempts=(filter==='assessment'||filter==='all')&&moreAttempts;
      if(loadEvents||loadAttempts){const older=btn('Load older records',async()=>{older.disabled=true;try{const results=await Promise.allSettled([loadEvents?read(eventQuery,'createdAt',eventCursor):Promise.resolve(null),loadAttempts?read(attemptQuery,'date',attemptCursor):Promise.resolve(null)]);if(!valid())return;if(results[0].status==='fulfilled'&&results[0].value)eventsFrom(results[0].value);if(results[1].status==='fulfilled'&&results[1].value)attemptsFrom(results[1].value);draw();if(results.some(r=>r.status==='rejected'))root.append(el('p','Some older activity could not be loaded.','p4f-history-error'))}finally{older.disabled=false}});root.append(older)}
    }draw();
  }
  async function directory(root,{fs,db,uid,profile={},role,isCurrent}){
    root.classList.add('p4f-history','p4f-activity-directory');
    const rosterRef=t=>fs.collection(db,'teachingAssignments',t,'students');
    const valid=()=>isCurrent()&&root.isConnected;
    const entries=snap=>snap.docs.map(d=>({uid:d.id,...d.data()})).sort((a,b)=>String(a.name||'').localeCompare(String(b.name||'')));
    let mode=role==='admin'?'students':role==='teacher'?'students':'mine',revision=0;
    const directoryHeading=el('h2',role==='admin'?'Activity history':role==='teacher'?'Class activity':'My activity history');
    const tabs=el('div',null,'p4f-history-tabs'),content=el('div',null,'p4f-history-content');
    root.replaceChildren(directoryHeading,tabs,content);
    const nav=role==='admin'?[['students','Student history'],['teachers','Teacher activity'],['assign','Assign students']]:role==='teacher'?[['students','My students'],['mine','My activity']]:[];
    const label=(x,admin=false)=>[x.name||'Unnamed account',x.grade?'Grade '+x.grade:'',x.board,admin?x.email:''].filter(Boolean).join(' · ');
    const searchMatch=(x,q)=>label(x,role==='admin').toLowerCase().includes(q.trim().toLowerCase());
    function selectField(text,items,admin=false){
      const wrap=el('label',null,'p4f-activity-field');wrap.append(el('span',text));
      const select=el('select');const empty=el('option','Select '+text.toLowerCase());empty.value='';select.append(empty);
      for(const x of items){const o=el('option',label(x,admin));o.value=x.uid;select.append(o)}
      wrap.append(select);return {wrap,select};
    }
    function listPeople(items,rev){
      if(!valid()||revision!==rev)return;
      content.replaceChildren();
      const lookup=el('input');lookup.type='search';lookup.placeholder='Search by name or class';lookup.setAttribute('aria-label','Search accounts');
      const info=el('small');const list=el('div',null,'p4f-person-list'),history=el('div');
      content.append(lookup,info,list,history);
      let selected=null;
      function drawPeople(){
        list.replaceChildren();const found=items.filter(x=>searchMatch(x,lookup.value));
        info.textContent=found.length+' of '+items.length+' '+(mode==='teachers'?'teachers':'students');
        if(!found.length)list.append(el('p',items.length?'No matching accounts.':role==='teacher'?'No students assigned. Ask your administrator to assign your students.':'No accounts found.'));
        for(const x of found){const b=btn(label(x,role==='admin'),()=>{
          selected=x.uid;drawPeople();
          const pane=el('div');history.replaceChildren(pane);
          render(pane,{fs,db,uid:x.uid,profile:{...x,role:mode==='teachers'?'teacher':'student'},isCurrent:()=>valid()&&revision===rev&&selected===x.uid&&pane.isConnected});
          pane.scrollIntoView({block:'nearest'});
        });b.setAttribute('aria-pressed',String(selected===x.uid));list.append(b)}
      }
      lookup.oninput=drawPeople;drawPeople();
    }
    async function manageRoster(users,rev){
      if(!valid()||revision!==rev)return;
      const teachers=users.filter(x=>x.role==='teacher'&&x.status==='active'),students=users.filter(x=>x.role==='student'&&x.status==='active');
      content.replaceChildren(el('p','Assign individual students to an active teacher. Only assigned student histories are accessible to that teacher.'));
      const picker=selectField('Teacher',teachers,true),body=el('div');
      content.append(picker.wrap,body);
      let rosterRevision=0;
      async function load(){
        const token=++rosterRevision,teacherUid=picker.select.value;
        const current=()=>valid()&&revision===rev&&token===rosterRevision&&picker.select.value===teacherUid;
        body.replaceChildren();if(!teacherUid)return;
        body.append(el('p','Loading assigned students…'));
        try{
          const assigned=entries(await fs.getDocsFromServer(rosterRef(teacherUid)));if(!current())return;
          body.replaceChildren();
          const assignedIds=new Set(assigned.map(x=>x.uid));
          const available=students.filter(x=>!assignedIds.has(x.uid));
          const search=el('input');search.type='search';search.placeholder='Find student by name, class or email';search.setAttribute('aria-label','Find student to assign');
          const choice=selectField('Student',available,true);const add=btn('Assign student',async()=>{
            const target=available.find(x=>x.uid===choice.select.value);if(!target||!current())return;
            add.disabled=true;message.textContent='Saving assignment…';
            try{await fs.setDoc(fs.doc(rosterRef(teacherUid),target.uid),{name:String(target.name||'Unnamed student').slice(0,100),board:String(target.board||'').slice(0,100),grade:String(target.grade||'').slice(0,20),assignedAt:fs.serverTimestamp()});if(current())await load()}
            catch(e){if(current()){message.textContent=errorText(e);add.disabled=false}}
          });
          const message=el('p','');message.setAttribute('role','status');
          search.oninput=()=>{const selected=choice.select.value;choice.select.replaceChildren();const o=el('option','Select student');o.value='';choice.select.append(o);for(const x of available.filter(x=>searchMatch(x,search.value))){const o=el('option',label(x,true));o.value=x.uid;choice.select.append(o)}if([...choice.select.options].some(o=>o.value===selected))choice.select.value=selected;add.disabled=!choice.select.value};
          choice.select.onchange=()=>add.disabled=!choice.select.value;add.disabled=true;
          body.append(search,choice.wrap,add,message,el('h3','Assigned students ('+assigned.length+')'));
          if(!assigned.length)body.append(el('p','No students assigned yet.'));
          for(const x of assigned){const row=el('div',null,'p4f-roster-row');const remove=btn('Remove',async()=>{
              if(!current()||!confirm('Remove this student from the teacher’s activity roster?'))return;
              remove.disabled=true;try{await fs.deleteDoc(fs.doc(rosterRef(teacherUid),x.uid));if(current())await load()}catch(e){if(current()){message.textContent=errorText(e);remove.disabled=false}}
            });row.append(el('span',label(users.find(u=>u.uid===x.uid)||x,true)),remove);body.append(row)}
        }catch(e){if(current())body.replaceChildren(el('p',errorText(e),'p4f-history-error'))}
      }
      picker.select.onchange=load;
      if(!teachers.length)body.append(el('p','No active teachers available.'));
    }
    async function show(){
      const rev=++revision;tabs.replaceChildren();
      for(const [key,title] of nav){const b=btn(title,()=>{mode=key;show()});b.setAttribute('aria-pressed',String(mode===key));tabs.append(b)}
      content.replaceChildren(el('p','Loading…'));
      try{
        if(mode==='mine'){const pane=el('div');content.replaceChildren(pane);return render(pane,{fs,db,uid,profile:{...profile,role},isCurrent:()=>valid()&&revision===rev&&pane.isConnected})}
        if(role==='teacher'){
          // Never query the global users collection from a teacher account.
          const students=entries(await fs.getDocsFromServer(rosterRef(uid)));
          if(valid()&&revision===rev)listPeople(students,rev);
          return;
        }
        if(role!=='admin')return;
        const users=entries(await fs.getDocsFromServer(fs.collection(db,'users')));
        if(!valid()||revision!==rev)return;
        if(mode==='assign')return manageRoster(users,rev);
        listPeople(users.filter(x=>x.role===(mode==='teachers'?'teacher':'student')),rev);
      }catch(e){if(valid()&&revision===rev)content.replaceChildren(el('p',errorText(e),'p4f-history-error'),btn('Retry',show))}
    }
    await show();
  }
  function notifications(root,items,uid){
    const key='p4f-admin-notifications:'+uid;let seen=new Set();try{seen=new Set(JSON.parse(localStorage.getItem(key)||'[]'))}catch{}
    let filter='all';const id=x=>x.kind+'|'+x.uid+'|'+x.time;
    const save=()=>{try{localStorage.setItem(key,JSON.stringify([...seen].slice(-1500)))}catch{}};
    function draw(){
      root.replaceChildren();root.classList.add('p4f-history');
      const head=el('div',null,'p4f-history-heading');head.append(el('strong',items.filter(x=>!seen.has(id(x))).length+' unread'),btn('Mark all read',()=>{items.forEach(x=>seen.add(id(x)));save();draw()}));root.append(head);
      const tabs=el('div',null,'p4f-history-tabs');for(const [v,t] of [['all','All'],['unread','Unread'],['registration','Registrations'],['request','Requests']]){const b=btn(t,()=>{filter=v;draw()});b.setAttribute('aria-pressed',String(v===filter));tabs.append(b)}root.append(tabs);
      const list=items.filter(x=>filter==='all'||filter==='unread'&&!seen.has(id(x))||x.kind===filter).sort((a,b)=>b.time-a.time);
      for(const x of list){const row=el('article',null,'p4f-notice'+(seen.has(id(x))?'':' p4f-unread'));const title=el('div');title.append(el('small',x.kind==='registration'?'Registration':'Curriculum request'),el('strong',x.title),el('small',date(x.time)));row.append(title);if(!seen.has(id(x)))row.append(btn('Mark read',()=>{seen.add(id(x));save();draw()}));root.append(row)}
      if(!list.length)root.append(el('p','No notifications here.'));
    }draw();
  }
  g.P4FAdminActivity={render,notifications,directory};
})(globalThis);

