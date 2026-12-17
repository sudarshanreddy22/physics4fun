/* Admin-only view of recorded dashboard events. No private diary or paper contents. */
(function(g){
  'use strict';
  const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;return n};
  const btn=(text,fn)=>{const b=el('button',text);b.type='button';b.onclick=fn;return b};
  const ms=x=>x?.toMillis?.()||Number(x)||0;
  const date=t=>t?new Date(t).toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Kolkata'}):'Not recorded';
  const json=x=>{try{return JSON.parse(x?.data||'[]')}catch{return []}};
  const kinds={'sign-in':'Sign-in',learn:'Learning',assessment:'Assessment',generation:'AI generation',analysis:'Reference analysis',export:'File export',share:'File shared',drive:'Drive save'};
  async function render(root,{fs,db,uid,profile}){
    root.className='p4f-history';root.replaceChildren(el('p','Loading activity history…'));
    const path=kind=>fs.collection(db,'users',uid,kind);
    const get=kind=>fs.getDoc(fs.doc(db,'users',uid,'dashboardActivity',kind));
    const eventQuery=path('activityHistory'),attemptQuery=path('dashboardAttempts');
    const read=(collection,field,cursor)=>fs.getDocs(fs.query(collection,fs.orderBy(field,'desc'),...(cursor?[fs.startAfter(cursor)]:[]),fs.limit(50)));
    let events=[],attempts=[],recent=[],days=[],eventCursor,attemptCursor,moreEvents=true,moreAttempts=true,filter='all',errors=[];
    const initial=await Promise.allSettled([read(eventQuery,'createdAt'),read(attemptQuery,'date'),get('recent'),get('days')]);
    function eventsFrom(snap){eventCursor=snap.docs.at(-1);moreEvents=snap.docs.length===50;events.push(...snap.docs.map(d=>{const x=d.data();return {...x,time:ms(x.createdAt)}}))}
    function attemptsFrom(snap){attemptCursor=snap.docs.at(-1);moreAttempts=snap.docs.length===50;attempts.push(...snap.docs.map(d=>{const x=json(d.data());return {kind:'assessment',title:x.title||'Assessment attempt',time:d.data().date,detail:Object.entries(x.stats||{}).filter(([k,v])=>typeof v==='number').map(([k,v])=>k+': '+v).join(' · ')}}))}
    initial.forEach((r,i)=>{if(r.status==='rejected'){errors.push(['Activity timeline','Assessments','Recent learning','Learning days'][i]);if(i===0)moreEvents=false;if(i===1)moreAttempts=false;return}if(i===0)eventsFrom(r.value);else if(i===1)attemptsFrom(r.value);else if(i===2)recent=json(r.value.data());else days=json(r.value.data())});
    const learned=()=>recent.map(x=>({kind:'learn',title:[x.className,x.name,x.group,x.sheet||x.label].filter(Boolean).join(' · '),time:x.at||Date.parse(x.day)}));
    const filters={all:'Timeline',learn:'Learning',assessment:'Assessments',ai:'AI Studio',signin:'Sign-ins'};
    function draw(){
      root.replaceChildren();
      const heading=el('div',null,'p4f-history-heading');heading.append(el('strong','Activity history'),btn('Refresh',()=>render(root,{fs,db,uid,profile})));root.append(heading);
      const stats=el('div',null,'p4f-history-stats');
      const last=events.find(x=>x.kind==='sign-in');
      for(const [v,t] of [[date(last?.time),'Last recorded sign-in'],[days.length,'Learning days'],[attempts.length+(moreAttempts?'+':''),'Assessment attempts'],[events.filter(x=>x.kind==='generation').length+(moreEvents?'+':''),'AI generations loaded']]){
        const card=el('div');card.append(el('b',String(v)),el('small',t));stats.append(card)
      }root.append(stats);
      root.append(el('small','Registered: '+date(ms(profile.createdAt))+'. History is limited to recorded activity; older events may be unavailable.'));
      if(errors.length)root.append(el('p','Some records are unavailable: '+errors.join(', ')+'. Check Firestore permissions.','p4f-history-error'));
      const tabs=el('div',null,'p4f-history-tabs');for(const [v,t] of Object.entries(filters)){const b=btn(t,()=>{filter=v;draw()});b.setAttribute('aria-pressed',String(filter===v));tabs.append(b)}root.append(tabs);
      const ai=['generation','analysis','export','share','drive'];
      const list=[...events,...attempts,...learned().filter(x=>!events.some(e=>e.kind==='learn'&&e.title===x.title))].filter(x=>filter==='all'||filter==='ai'&&ai.includes(x.kind)||filter==='signin'&&x.kind==='sign-in'||x.kind===filter).sort((a,b)=>b.time-a.time);
      const timeline=el('div',null,'p4f-history-timeline');
      for(const x of list){const row=el('div',null,'p4f-history-event');const mark=el('span',({learn:'↗',assessment:'✓','sign-in':'↪',generation:'✦',analysis:'✦',export:'↓',share:'↗',drive:'△'})[x.kind]||'·','p4f-history-dot');const body=el('div');body.append(el('small',kinds[x.kind]||x.kind),el('strong',x.title||kinds[x.kind]||'Activity'),el('small',[x.detail,x.board,x.grade?'Grade '+x.grade:'',x.format,x.count!=null?x.count+' items':'',date(x.time)].filter(Boolean).join(' · ')));row.append(mark,body);timeline.append(row)}
      if(!list.length)timeline.append(el('p','No recorded activity in this category.'));
      root.append(timeline);
      if(moreEvents||moreAttempts)root.append(btn('Load older records',async()=>{try{const results=await Promise.allSettled([moreEvents?read(eventQuery,'createdAt',eventCursor):Promise.resolve(null),moreAttempts?read(attemptQuery,'date',attemptCursor):Promise.resolve(null)]);if(results[0].status==='fulfilled'&&results[0].value)eventsFrom(results[0].value);if(results[1].status==='fulfilled'&&results[1].value)attemptsFrom(results[1].value);draw()}catch{root.append(el('p','Unable to load older activity.'))}}));
    }draw();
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
  g.P4FAdminActivity={render,notifications};
})(globalThis);
