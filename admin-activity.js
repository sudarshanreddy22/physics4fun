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
  async function render(root,{fs,db,uid,profile={},isCurrent=()=>root.isConnected}){
    const stamp=Symbol();root.activityStamp=stamp;
    const valid=()=>isCurrent()&&root.activityStamp===stamp;
    root.classList.add('p4f-history');root.replaceChildren(el('p','Loading activity history…'));
    const path=kind=>fs.collection(db,'users',uid,kind);
    const get=kind=>fs.getDocFromServer(fs.doc(db,'users',uid,'dashboardActivity',kind));
    const eventQuery=path('activityHistory'),attemptQuery=path('dashboardAttempts');
    const read=(collection,field,cursor)=>fs.getDocsFromServer(fs.query(collection,fs.orderBy(field,'desc'),...(cursor?[fs.startAfter(cursor)]:[]),fs.limit(50)));
    const student=profile.role!=='teacher';
    let events=[],attempts=[],recent=[],days=[],eventCursor,attemptCursor,moreEvents=true,moreAttempts=student,filter='all',errors=[];
    const initial=await Promise.allSettled([read(eventQuery,'createdAt'),student?read(attemptQuery,'date'):Promise.resolve(null),get('recent'),get('days')]);
    if(!valid())return;
    function eventsFrom(snap){eventCursor=snap.docs.at(-1);moreEvents=snap.docs.length===50;events.push(...snap.docs.map(d=>{const x=d.data();return {...x,time:ms(x.createdAt)}}))}
    function attemptsFrom(snap){if(!snap)return;attemptCursor=snap.docs.at(-1);moreAttempts=snap.docs.length===50;attempts.push(...snap.docs.map(d=>{const x=unwrap(json(d.data()))||{};return {kind:'assessment',title:x.title||'Assessment attempt',time:d.data().date,detail:Object.entries(x.stats||{}).filter(([k,v])=>typeof v==='number').map(([k,v])=>k+': '+v).join(' · ')}}))}
    initial.forEach((r,i)=>{if(r.status==='rejected'){errors.push(['Activity timeline','Assessments','Recent learning','Learning days'][i]);if(i===0)moreEvents=false;if(i===1)moreAttempts=false;return}if(i===0)eventsFrom(r.value);else if(i===1)attemptsFrom(r.value);else if(i===2)recent=rows(r.value.data());else days=rows(r.value.data())});
    const learned=()=>recent.filter(x=>x&&typeof x==='object').map(x=>({kind:'learn',title:[x.className,x.name,x.group,x.sheet||x.label,x.sheet&&x.level].filter(Boolean).join(' · '),board:x.board,grade:x.grade,time:x.at||Date.parse(x.day)}));
    const filters=student?{all:'Timeline',learn:'Learning',assessment:'Assessments',signin:'Sign-ins'}:{all:'Timeline',learn:'Learning / teaching',ai:'AI Studio',signin:'Sign-ins'};
    const options={fs,db,uid,profile,isCurrent};
    function draw(){
      if(!valid())return;
      root.replaceChildren();
      const heading=el('div',null,'p4f-history-heading');heading.append(el('strong',profile.name||'Activity history'),btn('Refresh',()=>render(root,options)));root.append(heading);
      if(errors.length===initial.length-(student?0:1)){root.append(el('p','Activity history unavailable. Check access, Firebase rules and your connection.','p4f-history-error'));return}
      const stats=el('div',null,'p4f-history-stats');
      const last=events.find(x=>x.kind==='sign-in');
      const metrics=[[date(last?.time),'Last sign-in in loaded records'],[days.length,'Recorded learning days']];
      if(student)metrics.push([attempts.length+(moreAttempts?'+':''),'Assessment attempts loaded']);else metrics.push([events.filter(x=>x.kind==='generation').length+(moreEvents?'+':''),'AI generations loaded']);
      for(const [v,t] of metrics){const card=el('div');card.append(el('b',String(v)),el('small',t));stats.append(card)}root.append(stats);
      root.append(el('small',(profile.createdAt?'Registered: '+date(ms(profile.createdAt))+'. ':'')+'Only recorded activity is shown.'));
      if(errors.length)root.append(el('p','Some records are unavailable: '+errors.join(', ')+'.','p4f-history-error'));
      const tabs=el('div',null,'p4f-history-tabs');for(const [v,t] of Object.entries(filters)){const b=btn(t,()=>{filter=v;draw()});b.setAttribute('aria-pressed',String(filter===v));tabs.append(b)}root.append(tabs);
      const ai=['generation','analysis','export','share','drive'];
      const list=[...events,...attempts,...learned().filter(x=>!events.some(e=>e.kind==='learn'&&e.title===x.title))].filter(x=>filter==='all'||filter==='ai'&&ai.includes(x.kind)||filter==='signin'&&x.kind==='sign-in'||x.kind===filter).sort((a,b)=>b.time-a.time);
      const timeline=el('div',null,'p4f-history-timeline');
      for(const x of list){const row=el('div',null,'p4f-history-event');const mark=el('span',({learn:'↗',assessment:'✓','sign-in':'↪',generation:'✦',analysis:'✦',export:'↓',share:'↗',drive:'△'})[x.kind]||'·','p4f-history-dot');const body=el('div');body.append(el('small',kinds[x.kind]||x.kind),el('strong',x.title||kinds[x.kind]||'Activity'),el('small',[x.detail,x.board,x.grade?'Grade '+x.grade:'',x.format,x.count>0?x.count+' items':'',date(x.time)].filter(Boolean).join(' · ')));row.append(mark,body);timeline.append(row)}
      if(!list.length)timeline.append(el('p','No recorded activity in this category.'));
      root.append(timeline);
      if(moreEvents||moreAttempts){const older=btn('Load older records',async()=>{older.disabled=true;try{const results=await Promise.allSettled([moreEvents?read(eventQuery,'createdAt',eventCursor):Promise.resolve(null),moreAttempts?read(attemptQuery,'date',attemptCursor):Promise.resolve(null)]);if(!valid())return;if(results[0].status==='fulfilled'&&results[0].value)eventsFrom(results[0].value);if(results[1].status==='fulfilled'&&results[1].value)attemptsFrom(results[1].value);draw();if(results.some(r=>r.status==='rejected'))root.append(el('p','Some older activity could not be loaded.','p4f-history-error'))}finally{older.disabled=false}});root.append(older)}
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

