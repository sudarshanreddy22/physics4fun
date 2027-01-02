/* Read-only timelines and admin-managed teacher/student activity rosters. */
(function(g){
  'use strict';
  const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;return n};
  const icons={
    trash:'<path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7"/>',
    users:'<circle cx="9" cy="8" r="3"/><path d="M2 21v-3a7 7 0 0 1 14 0v3M17 5a3 3 0 0 1 0 6M22 21v-3a6 6 0 0 0-4-5"/>',
    book:'<path d="M12 7v14M3 4h4a5 5 0 0 1 5 3 5 5 0 0 1 5-3h4v15h-4a6 6 0 0 0-5 2 6 6 0 0 0-5-2H3Z"/>',
    chart:'<path d="M3 3v18h18M7 15l5-5 4 3 5-7M17 6h4v4"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18"/>',
    login:'<path d="M10 17l5-5-5-5M15 12H2M14 3h6a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1h-6"/>',
    download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
    share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4M8.6 13.5l6.8 4"/>',
    ai:'<path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2ZM20 2v4m-2-2h4M4 16v4m-2-2h4"/>',
    cloud:'<path d="M7 18a5 5 0 1 1 .6-10A6 6 0 0 1 19 10a4 4 0 0 1 0 8M12 21V11m-4 4 4-4 4 4"/>',
    check:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2M8 13l3 3 5-6"/>',
    refresh:'<path d="M20 8A8 8 0 0 0 6 5L3 8m0-5v5h5M4 16a8 8 0 0 0 14 3l3-3m0 5v-5h-5"/>',
    next:'<path d="m9 5 7 7-7 7"/>',back:'<path d="m12 5-7 7 7 7M5 12h15"/>',
    edit:'<path d="m14 5 5 5M4 20l5-1L20 8l-5-5L4 14l-1 7Z"/>',
    search:'<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>',
    play:'<rect x="3" y="4" width="18" height="16" rx="3"/><path d="m10 8 6 4-6 4Z"/>',
    file:'<path d="M5 3h9l5 5v13H5ZM14 3v5h5M8 12h8M8 16h8"/>',
    award:'<circle cx="12" cy="9" r="6"/><path d="m8 14-2 8 6-3 6 3-2-8"/>',
    list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.1M3 12h.1M3 18h.1"/>',
    mobile:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',tablet:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M11 18h2"/>',monitor:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M12 17v4M8 21h8"/>',shield:'<path d="M12 2 21 6v6c0 5-4 8-9 10-5-2-9-5-9-10V6l9-4Z"/><path d="M9 12h6"/>'
  };
  Object.assign(icons,{layers:'<path d="m12 2 10 5-10 5L2 7ZM2 12l10 5 10-5M2 17l10 5 10-5"/>',star:'<path d="m12 2 3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1Z"/>',target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',trophy:'<path d="M7 3h10v7a5 5 0 0 1-10 0ZM7 5H3v3a4 4 0 0 0 5 4M17 5h4v3a4 4 0 0 1-5 4M12 15v5M7 21h10"/>',filter:'<path d="M3 4h18l-7 8v7l-4 2v-9Z"/>',cap:'<path d="m2 8 10-5 10 5-10 5ZM6 10v7q6 5 12 0v-7M22 8v8"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',pulse:'<path d="M2 12h5l3-8 4 16 3-8h5"/>'});
  function art(kind){const n=el('span',null,'activityArt activityArt-'+kind);n.setAttribute('aria-hidden','true');const shapes={student:'<rect x="4" y="12" width="49" height="36" rx="5" fill="#e5d2ff" stroke="#8b42dc" stroke-width="3"/><path d="M12 39V30h6v9m5 0V24h6v15m5 0V18h6v21" stroke="#8b42dc" stroke-width="5"/><circle cx="77" cy="24" r="13" fill="#f5b78c"/><path d="M64 23Q58 5 78 7Q94 8 90 25L82 15Z" fill="#32145f"/><path d="M56 65V49Q77 30 96 49V65" fill="#7933ce"/><path d="M48 47h32l8 20H56Z" fill="#4b168e"/><circle cx="68" cy="56" r="3" fill="#fff"/>',picker:'<rect x="15" y="8" width="48" height="59" rx="6" fill="#eee1ff" stroke="#9856e7" stroke-width="3"/><rect x="29" y="3" width="20" height="10" rx="4" fill="#b98af0"/><path d="m24 25 4 4 7-8m-11 19 4 4 7-8M39 25h15M39 40h15" stroke="#7933ce" stroke-width="3" fill="none"/><circle cx="72" cy="49" r="21" fill="#c29af4"/><circle cx="72" cy="49" r="14" fill="#fff"/><circle cx="72" cy="49" r="7" fill="#7933ce"/><path d="m72 49 23-25" stroke="#f3ae32" stroke-width="4"/>',trophy:'<path d="M27 14h46v20Q50 67 27 34Z" fill="#ffc64c"/><path d="M27 20H13q0 27 23 25M73 20h14q0 27-23 25" fill="none" stroke="#eaa21e" stroke-width="5"/><path d="M50 48v13M35 63h30" stroke="#eaa21e" stroke-width="8"/><rect x="25" y="66" width="50" height="8" rx="3" fill="#7024c5"/><path d="m50 20 4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1Z" fill="#fff2c1"/>',books:'<rect x="16" y="54" width="70" height="15" rx="4" fill="#6321b9"/><rect x="22" y="38" width="65" height="14" rx="4" fill="#b383f0"/><path d="m8 20 42-16 42 16-42 16Z" fill="#7831cf"/><path d="M27 28v12q23 13 46 0V28" fill="#4e1798"/><path d="M90 20v25" stroke="#eab447" stroke-width="3"/>'};n.innerHTML='<svg viewBox="0 0 100 78">'+shapes[kind]+'</svg>';return n}
  const icon=name=>{const n=el('span',null,'p4f-icon');n.setAttribute('aria-hidden','true');n.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+(icons[name]||icons.list)+'</svg>';return n};
  const btn=(text,fn,symbol)=>{const b=el('button');b.type='button';b.onclick=fn;if(symbol)b.append(icon(symbol));b.append(el('span',text));return b};
  const initials=x=>String(x.name||'?').trim().split(/\s+/).slice(0,2).map(n=>n[0]||'').join('').toUpperCase();
  const avatar=x=>{const n=el('span',null,'p4f-avatar');n.style.cssText='overflow:hidden;border-radius:50%;padding:0';const im=document.createElement('img');im.alt='';im.style.cssText='width:100%;height:100%;object-fit:cover;display:block';let h=0;for(const c of String(x.uid||x.email||x.name||''))h=(Math.imul(h,31)+c.charCodeAt(0))>>>0;const i=x.avatarIndex!=null&&Number.isInteger(Number(x.avatarIndex))&&Number(x.avatarIndex)>=0&&Number(x.avatarIndex)<20?Number(x.avatarIndex):h%20;const fallback='/avatars/character-'+(i+1)+'.svg';const photo=x.photoURL||x.photoUrl||x.profileImageUrl||x.profileImage||x.avatarUrl||x.profilePhoto||x.profilePicture||x.profilePictureUrl||x.avatarDataUrl||x.avatar||x.profilePhotoUrl||x.photoDataUrl;im.onerror=()=>{im.onerror=null;im.src=fallback};im.src=typeof photo==='string'&&/^(https?:|data:image\/|\/)/.test(photo)?photo:fallback;n.append(im);return n};
  const profileMeta=x=>[gradeName(x.grade),boardName(x.board)].filter(Boolean).join(' · ');
  const displayUserId=value=>g.P4FIds?.displayCode(value)||String(value||'').replace(/^P4F-(SC|AD|[RST])-([0-9A-F]{4})-([0-9A-F]{4})-([0-9A-F]{4})$/,'$1$2$3$4');
  function person(x,{academic=true,interactive=true}={}){const n=el('div',null,'p4f-person-identity'),body=el('div');body.append(el('strong',x.name||'Unnamed account'));if(academic&&profileMeta(x))body.append(el('small',profileMeta(x)));if(x.registrationId)body.append(el('small','User ID: '+displayUserId(x.registrationId)));n.append(avatar(x),body);if(interactive&&x.uid){body.tabIndex=0;body.setAttribute('role','button');body.onclick=e=>{e.preventDefault();e.stopPropagation();window.p4fTools?.openUser(x.uid)};body.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();body.click()}}}return n}
  function heading(text,name){const n=el('h3',null,'p4f-section-title');n.append(icon(name),el('span',text));return n}
  function searchBox(placeholder,label){const wrap=el('div',null,'p4f-search'),input=el('input');input.type='search';input.placeholder=placeholder;input.setAttribute('aria-label',label);wrap.append(icon('search'),input);return {wrap,input}}
  function pick(label,items){const wrap=el('label',null,'p4f-activity-field'),select=el('select');select.setAttribute('aria-label',label);for(const [value,text] of items){const o=el('option',text);o.value=value;select.append(o)}const caption=el('span',null,'activityFieldLabel');caption.append(icon(label==='Grade'?'users':label==='Board'||label==='Chapter'?'book':'file'),el('span',label));wrap.append(caption,select);return {wrap,select}}
  function peopleFilters(parent,items,draw,{admin=false,onSort=()=>{}}={}){
    const search=searchBox('Search by name or registration ID','Search accounts'),grid=el('div',null,'p4f-filter-grid');
    const values=(key,display)=>[...new Set(items.map(x=>String(x[key]||'')).filter(Boolean))].sort((a,b)=>display(a).localeCompare(display(b),undefined,{numeric:true})).map(v=>[v,display(v)]);
    const grade=pick('Grade',[['','All grades'],...values('grade',gradeName)]),board=pick('Board',[['','All boards'],...values('board',boardName)]);
    grid.classList.add('activityCompactFilters');grid.append(grade.wrap,board.wrap);const toggle=btn('',()=>{search.wrap.hidden=!search.wrap.hidden;toggle.setAttribute('aria-expanded',String(!search.wrap.hidden));if(!search.wrap.hidden)search.input.focus()},'search');toggle.title='Search accounts';toggle.setAttribute('aria-label','Search accounts');toggle.setAttribute('aria-expanded','false');let status,sort;
    if(admin){
      status=pick('Account status',[['','All status'],['active','Active'],['disabled','Disabled']]);
      sort=pick('Sort users',[['name:1','Name A–Z'],['name:-1','Name Z–A'],['createdAt:-1','Reg. newest'],['createdAt:1','Reg. oldest'],['grade:1','Grade ↑'],['grade:-1','Grade ↓'],['board:1','Board A–Z'],['board:-1','Board Z–A'],['status:1','Status A–Z'],['status:-1','Status Z–A']]);
      grid.append(status.wrap,sort.wrap);status.select.onchange=draw;sort.select.onchange=()=>{const [key,direction]=sort.select.value.split(':');onSort(key,Number(direction))};
    }else grid.append(toggle);
    search.wrap.hidden=true;parent.append(grid,search.wrap);
    search.input.oninput=grade.select.onchange=board.select.onchange=draw;
    const matches=x=>[x.name,x.email,x.registrationId,displayUserId(x.registrationId),x.referralId,displayUserId(x.referralId),profileMeta(x)].filter(Boolean).join(' ').toLowerCase().includes(search.input.value.trim().toLowerCase())&&(!grade.select.value||String(x.grade||'')===grade.select.value)&&(!board.select.value||String(x.board||'')===board.select.value)&&(!status?.select.value||String(x.status||'').toLowerCase()===status.select.value);
    matches.searchButton=toggle;matches.sortSelect=sort?.select;
    return matches;
  }
  const ms=x=>x?.toMillis?.()||Number(x)||0;
  function registeredTime(value){
    const n=typeof value?.toMillis==='function'?value.toMillis():typeof value==='object'&&value&&Number.isFinite(value.seconds)?value.seconds*1000+(value.nanoseconds||0)/1e6:typeof value==='string'?(Number(value)||Date.parse(value)):Number(value);
    return Number.isFinite(n)&&n>0&&n<=8640000000000000?n:0;
  }
  function compareAccounts(a,b,key,direction){
    const name=()=>String(a.name||'').localeCompare(String(b.name||''),undefined,{numeric:true,sensitivity:'base'})||String(a.uid||'').localeCompare(String(b.uid||''));
    if(key==='createdAt'){const at=registeredTime(a.createdAt),bt=registeredTime(b.createdAt);return !at||!bt?(at?-1:bt?1:name()):direction*(at-bt)||name()}
    return direction*String(a[key]||'').localeCompare(String(b[key]||''),undefined,{numeric:true,sensitivity:'base'})||name();
  }
  const date=t=>t?new Date(t).toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Kolkata'}):'Not recorded';
  const json=x=>{try{return JSON.parse(x?.data||'[]')}catch{return []}};
  // dashboard-sync stores {id,at,value} envelopes. Also accept older raw records.
  const unwrap=x=>x&&typeof x==='object'&&'value' in x?x.value:x;
  const rows=x=>{const values=json(x);return Array.isArray(values)?values.filter(v=>!v?.removed).map(unwrap):[]};
  const kinds={'sign-in':'Sign-in',learn:'Learning',assessment:'Assessment',generation:'AI generation',analysis:'Reference analysis',export:'File export',share:'File shared',drive:'Drive save','smart-board':'Smart Board'};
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
  const cleanTestTitle=t=>String(t).replace(/(?:\s*[·|–-]\s*)?\bGrade\s*0?\d+\b/gi,'').replace(/\s*[·|]\s*$/,'').trim();
  function exportCsv(name,rows){const quote=v=>'"'+String(v??'').replace(/^[\s\uFEFF]*[=+@\-]|^[\t\r\n]/,m=>"'"+m).replace(/"/g,'""')+'"';const url=URL.createObjectURL(new Blob(['\ufeff'+rows.map(r=>r.map(quote).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));const a=el('a');a.href=url;a.download=name+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
  async function userReport({fs,db,uid,scope='users',isCurrent=()=>true}){
    const fmt=t=>{const n=registeredTime(t);return n?new Date(n).toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'medium',timeZone:'Asia/Kolkata'})+' IST':''};
    const profileSnap=await fs.getDocFromServer(fs.doc(db,scope,uid));
    if(!profileSnap.exists()||!isCurrent())return null;
    const p=profileSnap.data(),id=displayUserId(p.registrationId),role=p.role||(scope==='schools'?'school':'');
    const out=[['Section','Date / time (IST)','Field / action','Value / context','Status','Device','Browser','OS','Sign-in country','Last observed country','Last seen (IST)','Session span']];
    const row=(section,at,field,value,status='',...device)=>{const fields=[section,fmt(at),field,value,status,...device];while(fields.length<out[0].length)fields.push('');out.push(fields)};
    row('Report',Date.now(),'User ID',id||'Not assigned');
    for(const [k,v] of [['Name',p.name],['Account type',role],['Status',p.status],['Sign-in email',p.email],['Contact email',p.contactEmail],['Mobile',p.mobileNumber||p.mobile||p.phoneNumber||p.phone],['Gender',p.gender],['Country',p.country],['State / region',p.state],['Board',p.board],['Grade',p.grade],['School',p.schoolName],['Representative',p.representative],['Address',p.address],['UDISE',p.udise],['Referral ID',displayUserId(p.referralId)],['Referred by ID',displayUserId(p.referralCodeUsed)]])if(v!=null&&String(v).trim())row('Profile',null,k,String(v));
    row('Profile',p.createdAt,'Registered','');
    const col=(...parts)=>fs.getDocsFromServer(fs.collection(db,...parts));
    const doc=(...parts)=>fs.getDocFromServer(fs.doc(db,...parts));
    const results=await Promise.allSettled([
      col('accountActivity',uid,'sessions'),col('accountActivity',uid,'events'),
      scope==='users'?col('users',uid,'activityHistory'):Promise.resolve(null),
      role==='student'?col('users',uid,'dashboardAttempts'):Promise.resolve(null),
      doc('subscriptions',uid),doc('billing','plans'),doc('subscriptionAccess',uid),
      scope==='users'&&g.P4FIds?.adminReferrals?g.P4FIds.adminReferrals(fs,db,uid,p):Promise.resolve(null)
    ]);
    if(!isCurrent())return null;
    const labels=['Device sessions','Account activity','Learning history','Mocks','Subscription','Billing plan','Complimentary access','Referrals'];
    results.forEach((r,i)=>{if(r.status==='rejected')row('Report',null,labels[i],'Unavailable — this section could not be retrieved')});
    const val=i=>results[i].status==='fulfilled'?results[i].value:null;
    const records=i=>val(i)?.docs?.map(d=>({...d.data(),id:d.id}))||[];
    const presence=records(0),events=records(1),legacy=records(2);
    for(const x of mergeSessionRecords(presence,events,legacy)){
      row('Sign-ins',x.startedAt,'Device session','',sessionState(x),x.device||'', [x.browser,x.browserVersion].filter(Boolean).join(' '),x.os||'',countryName(x.signInCountry),countryName(x.country),fmt(x.lastSeen),sessionSpan(x));
    }
    for(const e of events.filter(x=>!['sign-in','sign-out'].includes(x.kind)).sort((a,b)=>ms(b.createdAt)-ms(a.createdAt)))row('Account activity',e.createdAt,e.action||e.kind,e.context||'');
    for(const e of legacy.filter(x=>!x.recycled&&x.kind!=='sign-in').sort((a,b)=>ms(b.createdAt)-ms(a.createdAt)))row('Learning history',e.kind==='smart-board'&&e.occurredAt?e.occurredAt:e.createdAt,kinds[e.kind]||e.kind,[e.title,e.board,e.grade].filter(Boolean).join(' · '));
    for(const d of val(3)?.docs||[]){const a=normalizeAttempt(d);row('Mocks',a.time,a.title,attemptDetail(a))}
    const sub=val(4)?.data(),plan=val(5)?.data()?.[role],grant=val(6)?.data(),trialStart=registeredTime(sub?.startedAt);
    if(results[4].status==='fulfilled'){row('Subscription',trialStart,'Trial started','');row('Subscription',trialStart?trialStart+(role==='teacher'?3:7)*86400000:0,'Trial expiry','');row('Subscription',sub?.paidUntil,'Paid until','');if(sub?.paymentId)row('Subscription',null,'Payment reference',sub.paymentId);if(typeof sub?.amount==='number')row('Subscription',null,'Recorded payment amount (INR)',sub.amount/100)}
    if(results[5].status==='fulfilled')row('Subscription',null,'Billing',scope==='schools'?'School paid billing not enabled':plan?.enabled?'Enabled':'Open access · billing disabled');
    if(results[6].status==='fulfilled')row('Subscription',grant?.until,'Complimentary access expiry','');
    if(val(7)){const {parent,children}=val(7);if(parent)row('Referrals',null,'Referred by',[displayUserId(parent.id),parent.name].filter(Boolean).join(' · '));for(const c of children)row('Referrals',null,'Registered through user',[displayUserId(c.id),c.name].filter(Boolean).join(' · '),c.status||'')}
    return {filename:'Physics4Fun-'+(id||'user').replace(/[^A-Za-z0-9_-]/g,'')+'-report-'+dateKey(Date.now()),rows:out,partial:results.some(r=>r.status==='rejected')};
  }
  function mockPicker(field){
    const select=field.select,trigger=btn('',open,'file');trigger.classList.add('activityPickerTrigger');trigger.lastChild.textContent=select.selectedOptions[0]?.textContent||'All mock tests';select.hidden=true;select.style.display='none';field.wrap.append(trigger);
    function open(){const d=el('dialog',null,'activityPicker p4f-history'),head=el('div',null,'activityPickerHead'),search=searchBox('Search mock test…','Search mock tests'),list=el('div',null,'activityPickerList'),foot=el('div',null,'activityPickerFoot');let value=select.value;
      head.append(heading('Select Mock Test','check'),art('picker'),btn('×',()=>d.close()));const draw=()=>{list.replaceChildren();for(const o of select.options){if(!o.textContent.toLowerCase().includes(search.input.value.toLowerCase()))continue;const b=btn(o.textContent,()=>{value=o.value;draw()},'file');b.setAttribute('aria-pressed',String(value===o.value));list.append(b)}};search.input.oninput=draw;
      const apply=btn('Apply',()=>{select.value=value;d.close();select.dispatchEvent(new Event('change'))},'check');apply.classList.add('p4f-primary');foot.append(btn('Cancel',()=>d.close()),apply);d.append(head,search.wrap,list,foot);document.body.append(d);d.addEventListener('close',()=>d.remove(),{once:true});draw();d.showModal();}
  }
  function normalizeAttempt(doc){
    const data=doc.data(),x=unwrap(json(data))||{},items=Array.isArray(x.items)?x.items:[];
    const total=numeric(x.total)??(items.length||null),score=numeric(x.score)??(items.length?items.filter(q=>q?.correct===true).length:null);
    const usable=Number.isInteger(total)&&total>0&&Number.isInteger(score)&&score>=0&&score<=total;
    const attempted=usable&&items.length===total?items.filter(q=>q?.selected!==null&&q?.selected!==undefined&&q?.selected!=='').length:null;
    const counts=attempted!==null&&attempted>=score?{correct:score,incorrect:attempted-score,unanswered:total-attempted,attempted}:null;
    const time=ms(data.date)||Date.parse(x.date)||0;let title=cleanTestTitle(x.title||'Assessment attempt').replace(/\bWS\s*-?\s*\d+\s+Practice Tests\s*[·•|–-]\s*/gi,'').replace(/\bWS\s*-?\s*(\d+)\s*[·•|]\s*WS\s*-?\s*\1\b/gi,'WS-$1');
    const wsPattern=/\bWS\s*-?\s*(\d+)\b/gi;
    const titleSheets=[...title.matchAll(wsPattern)].map(m=>m[1]);
    if(titleSheets.length>1){
      const explicit=[x.worksheet,x.sheet,x.worksheetName,x.worksheetId].map(v=>String(v??'').match(/^\s*(?:WS\s*-?\s*)?(\d+)\s*$/i)?.[1]).filter(Boolean);
      const keySheets=[...String(x.testKey||'').matchAll(wsPattern)].map(m=>m[1]);
      const chosen=explicit[0]||(new Set(keySheets).size===1?keySheets[0]:null);
      const base=title.replace(wsPattern,'').split(/\s*[·•|]\s*/).map(v=>v.trim()).filter(Boolean);
      if(chosen)base.splice(Math.max(0,base.length-1),0,'WS-'+chosen);
      title=base.join(' · ');
    }
    const stats=Object.entries(x.stats||{}).filter(([k,v])=>k!=='undefined'&&k!=='null'&&v&&Number.isFinite(v.correct)&&Number.isFinite(v.total)&&v.total>0&&v.correct>=0&&v.correct<=v.total);
    return {id:doc.id,kind:'assessment',title,sourceTitle:String(x.title||''),testId:String(x.testId||''),worksheet:x.worksheet??x.sheet??x.worksheetName??x.worksheetId??'',time,board:x.board||'',grade:x.grade||'',chapter:x.chapter||'',testKey:x.testKey||[x.board,x.grade,x.chapter,title].filter(Boolean).join('|'),score:usable?score:null,total:usable?total:null,percent:usable?100*score/total:null,counts,seconds:numeric(x.seconds),stats,items};
  }
  function groupByDay(records){
    const map=new Map();
    for(const x of [...records].sort((a,b)=>b.time-a.time)){const d=dateKey(x.time);if(!map.has(d))map.set(d,[]);map.get(d).push(x)}
    return [...map].sort(([a],[b])=>b.localeCompare(a));
  }
  const attemptDetail=x=>[x.total!==null&&x.score!==null?'Score '+x.score+'/'+x.total:'Score unavailable',formatPercent(x.percent),x.counts?'Correct '+x.counts.correct+' · Incorrect '+x.counts.incorrect+' · Unanswered '+x.counts.unanswered:'',x.counts?.attempted>0?'Accuracy '+formatPercent(100*x.counts.correct/x.counts.attempted):'',Number.isFinite(x.seconds)&&x.seconds>=0?'Time '+fmtDuration(x.seconds):''].filter(Boolean).join(' · ');
  function card(stats,value,title,symbol='chart'){const c=el('div',null,'p4f-stat');c.append(icon(symbol),el('b',String(value)),el('small',title));stats.append(c)}
  const datePresets=[['all','All dates'],['1','Today'],['yesterday','Yesterday'],['7','7 days'],['30','30 days'],['custom','Custom']];
  function setDatePreset(state,key,now=Date.now()){
    state.preset=key;
    if(key==='all'||key==='custom'){state.from='';state.to='';return}
    const today=dateKey(now),midnight=Date.parse(today+'T00:00:00+05:30');
    const end=key==='yesterday'?midnight-86400000:midnight;
    const days=key==='yesterday'?1:Number(key);
    state.from=dateKey(end-(days-1)*86400000);state.to=dateKey(end);
  }
  function dateBounds(parent,state,redraw){
    const controls=el('div',null,'p4f-date-controls'),presets=el('div',null,'p4f-history-tabs p4f-presets');
    for(const [key,label] of datePresets){
      const b=btn(label,()=>{setDatePreset(state,key);redraw()});
      b.setAttribute('aria-pressed',String(state.preset===key));presets.append(b);
    }controls.append(presets);
    if(state.preset==='custom'){
      const inputs=el('div',null,'p4f-filter-grid');
      for(const [name,key] of [['From','from'],['To','to']]){
        const label=el('label',null,'p4f-activity-field'),input=el('input');input.type='date';input.value=state[key];input.setAttribute('aria-label',name+' date');
        input.onchange=()=>{state[key]=input.value;redraw()};label.append(el('span',name),input);inputs.append(label);
      }controls.append(inputs);
      if(state.from&&state.to&&state.from>state.to)controls.append(el('p','Choose an end date on or after the start date.','p4f-history-error'));
    }parent.append(controls);
  }
  const inRange=(x,state)=>{const k=dateKey(x.time);return (!state.from||k>=state.from)&&(!state.to||k<=state.to)};
  function eventIcon(x){if(x.kind==='learn'){const f=resourceKind(x).toLowerCase();return /simul|video/.test(f)?'play':/mock|test|worksheet|practice/.test(f)?'check':/ppt|notes|examples/.test(f)?'book':'file'}return ({assessment:'chart','sign-in':'login',generation:'ai',analysis:'ai',export:'download',share:'share',drive:'cloud','smart-board':'file'})[x.kind]||'list'}
  function renderEvent(x,repeat=1){
    const row=el('div',null,'p4f-history-event'),mark=el('span',null,'p4f-history-dot p4f-event-'+eventIcon(x)),body=el('div');
    mark.append(icon(eventIcon(x)));
    body.append(el('small',[shortTime(x.time),kinds[x.kind]||x.kind,resourceKind(x)].filter(Boolean).join(' · ')),el('strong',x.title||kinds[x.kind]||'Activity'));
    const meta=[boardName(x.board),gradeName(x.grade),x.kind==='assessment'?attemptDetail(x):x.kind==='smart-board'&&Math.abs(ms(x.createdAt)-x.time)>60000?'Synced '+date(ms(x.createdAt)):x.detail,x.kind!=='learn'&&x.count>0?x.count+' items':''].filter(Boolean);
    if(meta.length)body.append(el('small',meta.join(' · ')));row.append(mark,body);if(repeat>1)row.append(el('span','×'+repeat,'p4f-repeat'));return row;
  }
  function renderDays(root,records,empty,controls){
    const timeline=el('div',null,'p4f-history-timeline');
    for(const [d,items] of groupByDay(records)){
      const day=el('div',null,'p4f-activity-day'),head=el('div',null,'p4f-activity-day-head');
      head.append(icon('calendar'),el('strong',dayLabel(d)),el('small',items.length+' '+(items.length===1?'record':'records')));if(controls)controls(head,items,true);day.append(head);
      const groups=new Map();
      items.forEach((x,i)=>{const key=['export','share'].includes(x.kind)?JSON.stringify([Math.floor(x.time/60000),x.kind,x.title,resourceKind(x),x.board,x.grade,x.count,x.detail]):'single'+i;if(!groups.has(key))groups.set(key,[]);groups.get(key).push(x)});
      for(const list of groups.values()){
        if(list.length===1){const row=renderEvent(list[0]);if(controls)controls(row,list,false);day.append(row);}
        else{const detail=el('details',null,'p4f-event-group'),summary=el('summary');summary.append(renderEvent(list[0],list.length),icon('next'));detail.append(summary);const inner=el('div',null,'p4f-event-repeats');list.forEach(x=>{const row=renderEvent(x);if(controls)controls(row,[x],false);inner.append(row)});detail.append(inner);day.append(detail)}
      }timeline.append(day);
    }
    if(!records.length)timeline.append(el('p',empty,'p4f-empty'));root.append(timeline);
  }
  function progressTrack(value){const track=el('div',null,'p4f-mock-horizontal'),fill=el('span');fill.style.width=value+'%';track.append(fill);return track}
  function chart(root,scored,compact=false){
    const recent=scored.slice(0,10).reverse(),wrap=el('div',null,'p4f-mock-chart'),w=compact?340:Math.max(310,recent.length*66+44),h=170;
    const points=recent.map((x,i)=>[recent.length===1?w/2:40+i*(w-68)/(recent.length-1),136-x.percent*1.08]);
    const grid=[0,25,50,75,100].map(n=>'<line x1="32" x2="'+(w-16)+'" y1="'+(136-n*1.08)+'" y2="'+(136-n*1.08)+'" stroke="currentColor" opacity=".15"/><text x="25" y="'+(140-n*1.08)+'" text-anchor="end" font-size="10" fill="currentColor">'+n+'%</text>').join('');
    const marks=points.map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="4.5" fill="#8b5cf6" stroke="white" stroke-width="1.5"/><text x="'+x+'" y="'+(y-10)+'" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">'+formatPercent(recent[i].percent)+'</text><text x="'+x+'" y="155" font-size="10" text-anchor="middle" fill="currentColor">'+dateKey(recent[i].time).slice(5)+'</text>').join('');
    wrap.innerHTML='<svg viewBox="0 0 '+w+' '+h+'" style="'+(compact?'display:block;width:100%;max-width:100%;min-width:0;height:auto':'min-width:'+w+'px')+'" role="img" aria-label="Recent mock test score progression">'+grid+'<polygon points="'+points[0][0]+',136 '+points.map(p=>p.join(',')).join(' ')+' '+points.at(-1)[0]+',136" fill="#8b5cf6" opacity=".12"/><polyline points="'+points.map(p=>p.join(',')).join(' ')+'" fill="none" stroke="#8b5cf6" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>'+marks+'</svg>';
    if(compact)wrap.style.cssText='width:100%;max-width:100%;min-width:0;overflow:hidden;padding:0;box-sizing:border-box';root.append(heading('Score progression','chart'),wrap,el('small','Last '+recent.length+' scored attempt'+(recent.length===1?'':'s')+' · oldest to newest'));
  }
  const plain=v=>String(v??'').replace(/<br\s*\/?\s*>/gi,'\n').replace(/<\/?[a-z][a-z0-9]*(?:\s+[^>]*)?>/gi,'').trim();
  function answerText(q,key){if(key===null||key===undefined||key==='')return 'Not answered';const opts=q.options;const value=Array.isArray(opts)?opts[/^\d+$/.test(String(key))?Number(key):'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.indexOf(String(key).toUpperCase())]:opts?.[key];return plain(value==null?key:typeof value==='object'?value.text??value.label??key:value)}
  let mathQueue=Promise.resolve(),mathLoad;
  function queueMath(node){
    mathQueue=mathQueue.catch(()=>{}).then(async()=>{
      if(!node.isConnected)return;
      if(!g.MathJax?.typesetPromise){
        if(!mathLoad)mathLoad=(async()=>{
          const existing=document.querySelector('script[src*="mathjax"][src*="tex-"]');
          if(existing){if(!g.MathJax?.startup?.promise)await new Promise((resolve,reject)=>{existing.addEventListener('load',resolve,{once:true});existing.addEventListener('error',reject,{once:true});setTimeout(resolve,5000)});}
          else{
            g.MathJax=g.MathJax||{options:{enableMenu:false}};
            await new Promise((resolve,reject)=>{const script=el('script');script.src='https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-chtml.js';script.onload=resolve;script.onerror=reject;document.head.append(script)});
          }
          await g.MathJax?.startup?.promise;
        })().catch(e=>{mathLoad=null;throw e});
        await mathLoad;
      }
      if(node.isConnected)await g.MathJax?.typesetPromise?.([node]);
    }).catch(e=>console.warn('Activity math rendering unavailable',e));
  }
  function questionReview(x,detailOnly=false,showHeading=false){
    const details=el('details',null,'p4f-question-review'),body=el('div',null,'p4f-review-body');details.append(el('summary','Question-by-question review'),body);
    let initialized=false;
    details.ontoggle=()=>{
      if(!details.open||initialized)return;initialized=true;
      const questions=x.items.map((q,i)=>({q:q||{},i,status:q?.selected===null||q?.selected===undefined||q?.selected===''?'unanswered':q.correct===true?'correct':q.correct===false?'incorrect':'unknown'}));
      if(!questions.some(({q})=>q.question)){body.append(el('p','Question-level details were not recorded for this attempt.','p4f-empty'));return}
      const tabs=el('div',null,'p4f-history-tabs'),matrix=el('div'),list=el('div',null,'p4f-question-list');
      matrix.style.cssText=detailOnly?'display:flex;flex-wrap:nowrap;overflow-x:auto;gap:7px;padding:5px 3px;margin:0;min-width:0;flex:1;scrollbar-width:thin':'display:flex;flex-wrap:wrap;gap:5px;margin:8px 0';
      const navigation=el('div'),arrows=el('div');if(detailOnly){navigation.style.cssText='display:flex;align-items:center;gap:6px;min-width:0;margin:6px 0';arrows.style.cssText='display:flex;gap:4px;flex:none';navigation.append(arrows,matrix);body.append(tabs,navigation,list)}else body.append(tabs,matrix,list);
      let filter='',selected=0;
      function draw(){
        const visible=questions.filter(x=>!filter||x.status===filter);
        if(!visible.some(x=>x.i===selected))selected=visible[0]?.i;
        tabs.replaceChildren();matrix.replaceChildren();list.replaceChildren();arrows.replaceChildren();
        for(const [key,label] of [['','All'],['correct','Correct'],['incorrect','Incorrect'],['unanswered','Unattempted']]){
          const button=btn(label,()=>{filter=key;draw()});button.setAttribute('aria-pressed',String(filter===key));button.style.cssText=detailOnly?'min-width:0;min-height:0!important;height:26px!important;padding:2px 6px!important;font-size:11px;line-height:1.1;white-space:nowrap;flex:1':'min-width:0;padding:5px;font-size:12px';tabs.append(button);
        }
        for(const item of visible){
          const button=btn(String(item.i+1),()=>{selected=item.i;draw()});
          button.style.cssText='width:32px;height:32px;min-width:32px;padding:0;border-radius:50%;background:'+(item.status==='correct'?'#dcf4e8':item.status==='incorrect'?'#fce3e6':'#eeeaf5')+';color:'+(item.status==='correct'?'#166534':item.status==='incorrect'?'#991b1b':'#55446e')+';outline:'+(selected===item.i?'2px solid #854ce2':'none');
          if(detailOnly){button.style.cssText='display:grid;place-items:center;flex:0 0 28px;width:28px!important;height:28px!important;min-width:28px!important;min-height:28px!important;max-width:28px;padding:0!important;border-radius:50%!important;box-sizing:border-box;background:'+(selected===item.i?'#fff':'#7c3aed')+'!important;color:'+(selected===item.i?'#7c3aed':'#fff')+'!important;font-size:12px;font-weight:700;line-height:1;border:'+(selected===item.i?'2px solid #7c3aed':'2px solid transparent')+'!important;outline:none;box-shadow:none';}button.setAttribute('aria-pressed',String(selected===item.i));button.setAttribute('aria-label','Question '+(item.i+1)+' '+item.status);matrix.append(button);
        }
        const item=visible.find(x=>x.i===selected);
        if(!item){list.append(el('p','No questions match this filter.','p4f-empty'));return}
        const {q,i,status}=item,row=el('div',null,'p4f-review-question'),head=el('div',null,'p4f-review-head');
        head.append(el('b','Q'+(i+1)),el('span',({correct:'Correct',incorrect:'Incorrect',unanswered:'Unanswered',unknown:'Not recorded'})[status],'p4f-status '+status));
        if(!detailOnly)row.append(head);row.append(el('strong',plain(q.question)||'Question text not recorded'));
        if(!detailOnly&&(q.topic||q.difficulty))row.append(el('small',[q.topic,q.difficulty].filter(Boolean).join(' · ')));
        const answers=el('div');answers.style.cssText='display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px';
        answers.append(el('p','Student answer: '+answerText(q,q.selected),'p4f-answer '+status));
        if(q.answer!==undefined&&q.answer!==null&&q.answer!=='')answers.append(el('p','Correct answer: '+answerText(q,q.answer),'p4f-answer correct'));
        if(detailOnly&&q.options&&Object.keys(q.options).length){
          const opts=el('div');opts.style.cssText='display:grid;gap:6px;margin:8px 0';
          const index=k=>/^\d+$/.test(String(k))?Number(k):'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.indexOf(String(k).toUpperCase());
          for(const [k,v] of Object.entries(q.options)){
            const i=index(k),matches=a=>a!==null&&a!==undefined&&a!==''&&(String(a)===k||(Array.isArray(q.options)&&index(a)===i));
            const correct=matches(q.answer),chosen=matches(q.selected),line=el('div'),badge=el('b',i>=0&&i<26?'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[i]:k),copy=el('span',plain(typeof v==='object'&&v!==null?v.text??v.label??'':v));
            line.style.cssText='display:flex;align-items:center;gap:9px;padding:7px;border-radius:9px;border:1px solid '+(correct?'#86efac':chosen?'#fca5a5':'#c4b5fd')+';'+(correct?'background:#dcfce7;color:#166534;':chosen?'background:#fee2e2;color:#991b1b;':'');
            badge.style.cssText='display:grid;place-items:center;flex:0 0 28px;height:28px;border-radius:7px;color:white;background:'+(correct?'#15803d':chosen?'#dc2626':'#7c3aed');
            line.append(badge,copy);if(correct||chosen)line.append(el('small',correct?(chosen?'Correct · Selected':'Correct answer'):'Selected answer'));opts.append(line);
          }row.append(opts);
        }else row.append(answers);
        if(q.explanation)row.append(el('small',plain(q.explanation)));
        const nav=el('div',null,'p4f-history-tabs'),pos=visible.indexOf(item);
        const prev=btn('Previous',()=>{selected=visible[pos-1].i;draw()},'back'),next=btn('Next',()=>{selected=visible[pos+1].i;draw()},'next');
        prev.disabled=pos===0;next.disabled=pos===visible.length-1;if(detailOnly){for(const [b,label,glyph] of [[prev,'Previous question','‹'],[next,'Next question','›']]){b.textContent=glyph;b.setAttribute('aria-label',label);b.style.cssText='background:#7c3aed;color:white;border:0;border-radius:8px;width:28px;height:28px;min-width:28px;min-height:0;padding:0;font-size:20px;opacity:'+(b.disabled?'.45':'1');arrows.append(b)}const active=matrix.querySelector('[aria-pressed=true]');if(active)matrix.scrollLeft=Math.max(0,active.offsetLeft-matrix.offsetLeft-matrix.clientWidth/2)}else{nav.append(prev,next);row.append(nav)}list.append(row);
        queueMath(row);
      }
      draw();
    };if(detailOnly){details.open=true;details.style.cssText='border:0;outline:0;box-shadow:none;padding:0;margin:0;width:100%;max-width:none';details.firstElementChild.hidden=!showHeading;body.style.cssText='padding:0;margin:0;width:100%;max-width:none;box-sizing:border-box';}return details;
  }
  // The selected Admin account has its own minimal mock history. Keep the
  // existing student/teacher performance and exports unchanged.
  function mockDateFilter(state,redraw){
    const shortDate=value=>value?new Date(value+'T12:00:00+05:30').toLocaleDateString('en-IN',{day:'numeric',month:'short',timeZone:tz}):'';
    const selected=state.from||state.to,preset=datePresets.find(([key])=>key===state.preset)?.[1];
    const label=!selected?'All dates':state.preset!=='custom'&&preset?preset:state.from===state.to?shortDate(state.from):state.from&&state.to?shortDate(state.from)+' – '+shortDate(state.to):state.from?'From '+shortDate(state.from):'Until '+shortDate(state.to);
    const trigger=btn(label,open,'calendar');trigger.className='p4f-mock-date-trigger';trigger.setAttribute('aria-label','Filter dates: '+label);trigger.title=selected?[state.from||'Any start',state.to||'Any end'].join(' to '):'Filter mock dates';trigger.setAttribute('aria-haspopup','dialog');
    function open(){
      const dialog=el('dialog',null,'p4f-history p4f-mock-date-dialog'),title=el('h3','Filter by date'),choices=el('div',null,'p4f-mock-date-presets'),fields=el('div',null,'p4f-mock-date-fields'),actions=el('div',null,'p4f-mock-date-actions'),message=el('p',null,'p4f-history-error');
      dialog.setAttribute('aria-label','Filter mock dates');message.setAttribute('role','alert');
      let custom=state.preset==='custom';
      const field=(name,value)=>{const wrap=el('label',null,'p4f-activity-field'),input=el('input');input.type='date';input.value=value;input.setAttribute('aria-label',name);wrap.append(el('span',name),input);fields.append(wrap);return input};
      const from=field('From',state.from),to=field('To',state.to);
      const apply=btn('Apply',()=>{if(from.value&&to.value&&from.value>to.value){message.textContent='End date must be on or after the start date.';return}state.from=from.value;state.to=to.value;state.preset=state.from||state.to?'custom':'all';dialog.close();redraw()},'check');apply.classList.add('p4f-primary');
      function paint(){for(const b of choices.children)b.setAttribute('aria-pressed',String(b.dataset.preset===(custom?'custom':state.preset)));fields.hidden=!custom;apply.hidden=!custom;message.textContent=''}
      for(const [key,name] of datePresets){
        const b=btn(name,()=>{if(key==='custom'){custom=true;paint();from.focus();return}setDatePreset(state,key);dialog.close();redraw()});b.dataset.preset=key;choices.append(b)
      }
      actions.append(btn('Cancel',()=>dialog.close()),apply);dialog.append(title,choices,fields,message,actions);document.body.append(dialog);dialog.addEventListener('close',()=>dialog.remove(),{once:true});paint();dialog.showModal();
    }
    return trigger;
  }
  // Presentation-only names derived from the recorded test identity. Never
  // renumber tests or change their persisted attempt/test IDs.
  function mockCardName(x){
    const parts=String(x.testId||'').split('|'),keyParts=String(x.testKey||'').split('|');
    const explicitLeaf=parts.length>=4?parts.slice(3).join('|'):'',group=parts.length>=4?parts[2]:'',keyTitle=keyParts.length>=3?keyParts.slice(2).join('|'):'';
    const raw=cleanTestTitle(x.sourceTitle||(!x.title||x.title==='Assessment attempt'?keyTitle||x.title:x.title)||'Mock test');
    const numbers=value=>[...new Set([...String(value||'').matchAll(/\b(?:WS|Worksheet)\s*[-–—#]?\s*0*(\d+)\b/gi)].map(m=>Number(m[1])))];
    const exact=value=>{const n=numbers(value);return n.length===1?n[0]:null};
    const stored=String(x.worksheet??'').trim(),direct=/^\d+$/.test(stored)?Number(stored):exact(stored);
    // An explicit worksheet on the set itself takes priority over a legacy
    // container/group label, which was sometimes duplicated in old titles.
    const leafSheet=exact(explicitLeaf),groupSheet=exact(group),possible=numbers(raw||keyTitle);
    const allSheets=[...new Set([...possible,...numbers(keyTitle)])];
    const worksheet=direct||leafSheet||groupSheet||(allSheets.length===1?allSheets[0]:null);
    const unclear=!worksheet&&allSheets.length>1;
    const setOf=value=>String(value||'').match(/\bSet\s*[-–—#]?\s*0*(\d+)\b/i)?.[1];
    const found=setOf(explicitLeaf)||setOf(raw)||setOf(keyTitle),setNumber=found?Number(found):null;
    const review=!worksheet&&!unclear&&/\b(?:Chapter\s+)?Review\b/i.test([group,raw,keyTitle].join(' '));
    const groupName=worksheet?'WS-'+worksheet:unclear?'Worksheet unclear':review?'Review':'';
    let chapter=String(x.chapter||'').trim();
    if(!chapter&&(setNumber||worksheet||review)){
      chapter=raw.split(/\s*[·•|]\s*/)[0].replace(/\s*\b(?:WS|Worksheet)\s*[-–—#]?\s*\d+\b.*$/i,'').replace(/\s*\bSet\s*[-–—#]?\s*\d+\b.*$/i,'').replace(/\s*\b(?:Chapter Review|Practice Tests?|Mock Tests?)\s*$/i,'').trim();
      if(/^(?:assessment attempt|mock test|chapter review|practice test)$/i.test(chapter))chapter=''
    }
    const leaf=explicitLeaf||raw.split(/\s*[·•|]\s*/).at(-1)||'';
    let qualifier=setNumber?leaf.replace(/\b(?:WS|Worksheet)\s*[-–—#]?\s*\d+\b/gi,'').replace(/\bSet\s*[-–—#]?\s*\d+\b/gi,'').replace(/^[\s·•|:–—-]+|[\s·•|:–—-]+$/g,'').trim():'';
    if(chapter&&qualifier.toLowerCase().startsWith(chapter.toLowerCase())&&(qualifier.length===chapter.length||/\s/.test(qualifier[chapter.length])))qualifier=qualifier.slice(chapter.length).trim();
    let title=chapter||(setNumber?'Mock test':raw)||'Mock test';
    if(!setNumber&&chapter&&raw.toLowerCase()!==chapter.toLowerCase())title=raw;
    const setLabel=setNumber?'Set '+setNumber:'';
    const displayGroup=!setNumber&&title.toLowerCase().includes(groupName.toLowerCase())?'':groupName;
    const name=[title,displayGroup,setLabel,qualifier].filter(Boolean).join(' · ');
    return {chapter:chapter||'',title,groupName:displayGroup,setNumber,setLabel,qualifier,name,worksheet,unclear};
  }
  function mockCardTime(t){
    if(!Number.isFinite(t)||t<=0)return 'Time unavailable';
    const parts=new Intl.DateTimeFormat('en-US',{hour:'2-digit',minute:'2-digit',hour12:true,timeZone:tz}).formatToParts(t);
    const part=type=>parts.find(x=>x.type===type)?.value||'';
    return part('hour').padStart(2,'0')+':'+part('minute').padStart(2,'0')+' '+part('dayPeriod').toUpperCase();
  }
  function renderAdminMocks(root,attempts,more,state,draw){
    const names=new Map(attempts.map(x=>[x.id,mockCardName(x)]));
    const nameOf=x=>names.get(x.id);
    const chapterKey=x=>nameOf(x).chapter.trim().toLowerCase();
    const examKey=x=>{const n=nameOf(x);return n.chapter&&n.setNumber&&!n.unclear?JSON.stringify([chapterKey(x),String(boardName(x.board)).toLowerCase(),n.groupName,n.setNumber,n.qualifier.toLowerCase()]):'record:'+x.testKey};
    const chapters=[...new Map(attempts.filter(x=>chapterKey(x)).map(x=>[chapterKey(x),nameOf(x).chapter])).entries()].sort((a,b)=>a[1].localeCompare(b[1]));
    const exams=[...new Map(attempts.filter(x=>!state.chapter||chapterKey(x)===state.chapter).map(x=>[examKey(x),x])).entries()].sort((a,b)=>nameOf(a[1]).name.localeCompare(nameOf(b[1]).name,undefined,{numeric:true})||a[0].localeCompare(b[0]));
    const labels=exams.map(([k,x])=>({k,label:nameOf(x).name,board:boardName(x.board)}));
    const baseCounts=new Map();for(const x of labels)baseCounts.set(x.label,(baseCounts.get(x.label)||0)+1);
    for(const x of labels)if(baseCounts.get(x.label)>1&&x.board)x.label+=' · '+x.board;
    const duplicateLabels=new Map();for(const x of labels){if(!duplicateLabels.has(x.label))duplicateLabels.set(x.label,[]);duplicateLabels.get(x.label).push(x)}
    for(const items of duplicateLabels.values())if(items.length>1)items.forEach((x,i)=>{x.label+=' · Record '+(i+1)});
    const chapter=pick('Filter chapters',[['','All chapters'],...chapters]);
    const exam=pick('Filter mock tests',[['','All mock tests'],...labels.map(x=>[x.k,x.label])]);
    const controls=el('div',null,'p4f-admin-mock-filters');
    for(const field of [chapter,exam]){field.wrap.querySelector('.activityFieldLabel')?.remove();controls.append(field.wrap)}
    chapter.select.value=state.chapter;exam.select.value=state.exam;
    chapter.select.onchange=()=>{state.chapter=chapter.select.value;state.exam='';draw()};
    exam.select.onchange=()=>{state.exam=exam.select.value;draw()};
    controls.append(mockDateFilter(state,draw));root.append(controls);
    const records=attempts.filter(x=>(!state.chapter||chapterKey(x)===state.chapter)&&(!state.exam||examKey(x)===state.exam)&&inRange(x,state)).sort((a,b)=>b.time-a.time);
    if(!records.length){root.append(el('p',more?'No matching attempts in the loaded history. Load older records.':'No completed mock tests match these filters.','p4f-empty'));return}
    let expanded=null;
    for(const [d,items] of groupByDay(records)){
      const day=el('section',null,'p4f-admin-mock-day'),head=el('div',null,'p4f-admin-mock-day-heading');
      head.append(icon('calendar'),el('strong',dayLabel(d)),el('small',items.length+' attempt'+(items.length===1?'':'s')));day.append(head);
      for(const x of items){
        const item=el('article',null,'p4f-admin-mock-item'),trigger=el('button',null,'p4f-admin-mock-card'),info=el('span',null,'p4f-admin-mock-info'),chevron=el('span',null,'p4f-admin-mock-chevron');
        const panelId='p4f-admin-mock-'+encodeURIComponent(x.id);trigger.type='button';trigger.setAttribute('aria-expanded','false');trigger.setAttribute('aria-controls',panelId);
        const name=nameOf(x),tile=el('span',null,'p4f-admin-mock-set'),meta=el('span',null,'p4f-admin-mock-meta'),scoreBox=el('span',null,'p4f-admin-mock-result');
        const time=mockCardTime(x.time);
        trigger.setAttribute('aria-label',name.name+' · '+formatPercent(x.percent)+' · '+time);trigger.title=name.name;
        if(name.setNumber){tile.append(el('small','SET'),el('strong',String(name.setNumber).padStart(2,'0')))}else tile.append(icon('check'));
        info.append(el('strong',name.title));meta.append(el('small',time,'p4f-admin-mock-time'));if(name.groupName)meta.append(el('span',name.groupName,'p4f-admin-mock-group'));if(name.qualifier)meta.append(el('small',name.qualifier));
        const board=boardName(x.board);if(board)meta.append(el('small',board));
        info.append(meta);
        scoreBox.append(el('strong',formatPercent(x.percent),'p4f-admin-mock-percent'));
        chevron.append(icon('next'));chevron.setAttribute('aria-hidden','true');
        trigger.append(tile,info,scoreBox,chevron);
        item.append(trigger);day.append(item);
        const close=()=>{item.querySelector('.inlineMockAnalysis')?.remove();trigger.setAttribute('aria-expanded','false');expanded=null};
        trigger.onclick=()=>{
          if(expanded?.trigger===trigger){close();return}
          expanded?.close();expanded={trigger,close};trigger.setAttribute('aria-expanded','true');
          const analysis=el('section',null,'inlineMockAnalysis p4f-admin-mock-analysis'),summary=el('div',null,'activityAnalysisSummary'),ring=el('div',null,'activityScoreRing'),center=el('div'),counts=el('div',null,'activityAnswerCounts');
          analysis.id=panelId;ring.style.setProperty('--score',(x.percent??0)+'%');center.append(el('strong',formatPercent(x.percent)),el('small',x.score===null?'—':x.score+'/'+x.total));ring.append(center);
          for(const [label,value,symbol] of [['Correct',x.counts?.correct,'check'],['Incorrect',x.counts?.incorrect,'target'],['Unanswered',x.counts?.unanswered,'list'],['Time taken',fmtDuration(x.seconds),'clock']]){
            const line=el('div');line.append(icon(symbol),el('span',label),el('b',String(value??'—')));counts.append(line)
          }
          summary.append(ring,counts);analysis.append(summary);
          if(x.items.length)analysis.append(questionReview(x,true,true));else analysis.append(el('p','Question-by-question review was not recorded for this attempt.','p4f-empty'));
          item.append(analysis);queueMath(analysis);
        };
      }
      root.append(day);
    }
  }
  function renderMocks(root,attempts,more,filter,state,draw,detailOnly=false){
    const exams=new Map();for(const x of attempts)if(!exams.has(x.testKey))exams.set(x.testKey,x);
    const chapters=[...new Map(attempts.filter(x=>x.chapter).map(x=>[JSON.stringify([x.board,x.grade,x.chapter]),x])).entries()];
    const chapterKey=x=>JSON.stringify([x.board,x.grade,x.chapter]);
    const chapter=pick('Chapter',[['','All chapters'],...chapters.map(([k,x])=>[k,(detailOnly?x.chapter:[x.chapter,gradeName(x.grade),boardName(x.board)].filter(Boolean).join(' · '))])]);
    const exam=pick('Mock test / set',[['','All mock tests'],...[...exams].filter(([,x])=>!state.chapter||chapterKey(x)===state.chapter).map(([k,x])=>[k,cleanTestTitle(x.title)])]);
    exam.select.setAttribute('aria-label','Filter mock tests');chapter.select.value=state.chapter;exam.select.value=state.exam;
    chapter.select.onchange=()=>{state.chapter=chapter.select.value;state.exam='';draw()};exam.select.onchange=()=>{state.exam=exam.select.value;draw()};
    const controls=el('div',null,'p4f-filter-grid');if(detailOnly){for(const field of [chapter,exam]){const label=field.wrap.querySelector('label,span');if(label&&label!==field.select&&!label.contains(field.select))label.hidden=true;}}mockPicker(exam);controls.append(chapter.wrap,exam.wrap);root.append(controls);
    const records=attempts.filter(x=>(!state.chapter||chapterKey(x)===state.chapter)&&(!state.exam||x.testKey===state.exam)&&filter(x)).sort((a,b)=>b.time-a.time);
    const scored=records.filter(x=>Number.isFinite(x.percent)),stats=el('div',null,'p4f-history-stats p4f-mock-stats');
    const avg=list=>list.reduce((n,x)=>n+x.percent,0)/list.length;
    card(stats,records.length,'Attempts','check');card(stats,new Set(records.map(x=>x.testKey)).size,'Completed sets','layers');
    card(stats,formatPercent(avg(scored)),'Average score','star');card(stats,formatPercent(scored.length?Math.max(...scored.map(x=>x.percent)):null),'Best score','trophy');card(stats,formatPercent(scored[0]?.percent),'Latest score','clock');
    const counted=records.filter(x=>x.counts),answered=counted.reduce((n,x)=>n+x.counts.attempted,0);
    card(stats,formatPercent(answered?100*counted.reduce((n,x)=>n+x.counts.correct,0)/answered:null),'Answer accuracy','target');
    const exportBar=el('div',null,'activityExportBar');exportBar.append(btn('Export',()=>exportCsv('mock-performance',[['Test','Date','Score','Total','Percentage'],...records.map(x=>[x.title,date(x.time),x.score,x.total,x.percent])]),'download'));controls.append(exportBar);if(!detailOnly)root.append(stats,el('small',more?'Showing loaded attempts. Load older records for more history.':'Summary uses recorded attempts matching these filters.'));
    if(!records.length){root.append(el('p','No completed mock tests match these filters.','p4f-empty'));return}
    if(scored.length){
      chart(root,scored,detailOnly);
      const same=scored.filter(x=>x.testKey===scored[0].testKey);
      if(!detailOnly&&same.length>1){const delta=same[0].percent-same[1].percent;root.append(el('p','Latest repeat of '+same[0].title+': '+(delta>0?'+':'')+delta.toFixed(1)+' percentage points vs previous attempt.','p4f-mock-insight'))}
      if(!detailOnly)for(const [title,key,label] of [['Chapter-wise performance',chapterKey,x=>[x.chapter||'Chapter not recorded',gradeName(x.grade),boardName(x.board)].filter(Boolean).join(' · ')],['Mock-test-wise performance',x=>x.testKey,x=>x.title]]){
        const groups=new Map();for(const x of scored){const k=key(x);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(x)}
        const section=el('details',null,'p4f-mock-breakdown');section.open=title.startsWith('Mock');section.append(el('summary',title));
        for(const list of groups.values()){
          const bar=el('div',null,'p4f-mock-summary'),head=el('div',null,'p4f-mock-attempt-head');
          head.append(el('strong',label(list[0])),el('b',formatPercent(avg(list)),'p4f-mock-score'));
          bar.append(head,progressTrack(avg(list)),el('small',list.length+' scored attempt'+(list.length===1?'':'s')+' · Best '+formatPercent(Math.max(...list.map(x=>x.percent)))+' · Latest '+formatPercent(list[0].percent)));section.append(bar);
        }root.append(section);
      }
    }
    root.append(heading('Completed attempts · day-wise','calendar'));
    for(const [d,items] of groupByDay(records)){
      const day=el('div',null,'p4f-activity-day'),head=el('div',null,'p4f-activity-day-head');head.append(icon('calendar'),el('strong',dayLabel(d)),el('small',items.length+' attempt'+(items.length===1?'':'s')));day.append(head);
      for(const x of items){
        const item=el('div',null,'p4f-mock-attempt'),top=el('div',null,'p4f-mock-attempt-head'),info=el('div');info.append(el('strong',x.title),el('small',[shortTime(x.time),...(!detailOnly?[boardName(x.board),gradeName(x.grade)]:[]),x.chapter].filter(Boolean).join(' · ')));
        const toggle=btn(detailOnly?'▶':'Review',openAnalysis,detailOnly?undefined:'next');toggle.setAttribute('aria-label','Review '+x.title);if(detailOnly){toggle.setAttribute('aria-expanded','false');toggle.textContent='▶';toggle.style.cssText='border:0;background:transparent;box-shadow:none;color:#7c3aed;padding:4px;min-width:24px';item.style.cssText='border:0;box-shadow:none;padding:0;width:100%;box-sizing:border-box';}const percentage=el('strong',formatPercent(x.percent),'p4f-mock-score');if(detailOnly){top.style.cssText='display:grid;grid-template-columns:minmax(0,1fr) auto 24px;align-items:center;gap:5px;width:100%;background:#7c3aed;color:#fff;border-radius:9px;padding:7px 9px;box-sizing:border-box';toggle.style.color='#fff';info.style.cssText='min-width:0;display:flex;flex-direction:column;gap:2px';for(const line of info.children){line.style.cssText='display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.3;min-width:0;color:#fff';line.title=line.textContent}info.lastElementChild.textContent=shortTime(x.time);percentage.style.cssText='white-space:nowrap;text-align:right;align-self:center;font-size:16px;font-weight:800!important;color:#fff!important;opacity:1!important;background:transparent!important;-webkit-text-fill-color:#fff!important';top.append(info,percentage,toggle)}else top.append(info,percentage,toggle);item.append(top);if(detailOnly){top.style.cursor='pointer';top.addEventListener('click',e=>{if(!toggle.contains(e.target))openAnalysis()});}
        function openAnalysis(){if(detailOnly){const existing=item.querySelector('.inlineMockAnalysis');if(existing){existing.remove();toggle.setAttribute('aria-expanded','false');toggle.textContent='▶';return}for(const other of root.querySelectorAll('.inlineMockAnalysis')){const previous=other.parentElement.querySelector('[aria-expanded=true]');if(previous){previous.setAttribute('aria-expanded','false');previous.textContent='▶'}other.remove()}toggle.setAttribute('aria-expanded','true');toggle.textContent='▼'}const d=el(detailOnly?'section':'dialog',null,detailOnly?'inlineMockAnalysis p4f-history':'activityAnalysis p4f-history'),head=el('div',null,'activityAnalysisHead'),title=el('div',null,'activityAnalysisTitle'),summary=el('div',null,'activityAnalysisSummary'),ring=el('div',null,'activityScoreRing'),center=el('div'),counts=el('div',null,'activityAnswerCounts');
          const exportOne=()=>exportCsv('mock-analysis',[['Test','Date','Score','Total','Percentage'],[x.title,date(x.time),x.score,x.total,x.percent]]);
          if(!detailOnly)head.append(btn('Back',()=>d.close(),'back'));head.append(el('strong','Mock Test Analysis'),btn('Export',exportOne,'download'));
          if(navigator.share)head.append(btn('Share',()=>navigator.share({title:x.title,text:attemptDetail(x)}).catch(()=>{}),'share'));
          title.append(icon('check'),info.cloneNode(true),el('small',date(x.time)));
          ring.style.setProperty('--score',(x.percent??0)+'%');center.append(el('strong',formatPercent(x.percent)),el('small',x.score===null?'—':x.score+'/'+x.total));ring.append(center);
          for(const [label,value,symbol] of [['Correct',x.counts?.correct,'check'],['Incorrect',x.counts?.incorrect,'target'],['Unanswered',x.counts?.unanswered,'list'],['Time taken',fmtDuration(x.seconds),'clock']]){const line=el('div');line.append(icon(symbol),el('span',label),el('b',String(value??'—')));counts.append(line)}
          summary.append(ring,counts,art('trophy'));if(detailOnly){head.style.cssText='display:flex;justify-content:flex-end;gap:6px';const headingText=head.querySelector('strong');headingText?.remove();d.append(summary)}else d.append(head,title,summary);
          if(!detailOnly&&x.stats.length){const topics=el('section',null,'activityTopics');topics.append(heading('Topic-wise Performance','chart'));for(const [label,v] of x.stats){const row=el('div',null,'activityTopicLine');row.append(icon('layers'),el('strong',label),progressTrack(100*v.correct/v.total),el('b',formatPercent(100*v.correct/v.total)));topics.append(row)}topics.append(art('books'));d.append(topics)}
          if(x.items.length)d.append(questionReview(x,detailOnly));else d.append(el('small','Question-level details not recorded.'));if(detailOnly){d.style.cssText='margin:6px 0 0;padding:0;border:0;outline:0;box-shadow:none;width:100%;max-width:none;min-width:0;box-sizing:border-box;overflow:visible';item.append(d);queueMath(d)}else{document.body.append(d);d.addEventListener('close',()=>d.remove(),{once:true});d.showModal();}
        }
        day.append(item);
      }root.append(day);
    }
  }
  async function render(root,{fs,db,uid,profile={},hideIdentity=false,view='combined',canModerate=false,unifiedSessions=false,externalRecycle=false,sessionLedger=null,actorUid='',isCurrent=()=>root.isConnected}){
    const stamp=Symbol();root.activityStamp=stamp;
    const valid=()=>isCurrent()&&root.activityStamp===stamp;
    sessionLedger?.restore();root.classList.add('p4f-history');root.replaceChildren(el('p','Loading activity history…'));
    const path=kind=>fs.collection(db,'users',uid,kind);
    const get=kind=>fs.getDocFromServer(fs.doc(db,'users',uid,'dashboardActivity',kind));
    const eventQuery=path('activityHistory'),attemptQuery=path('dashboardAttempts');
    const read=(collection,field,cursor)=>fs.getDocsFromServer(fs.query(collection,fs.orderBy(field,'desc'),...(cursor?[fs.startAfter(cursor)]:[]),fs.limit(50)));
    const student=profile.role!=='teacher'&&profile.role!=='school',schoolOnly=profile.role==='school'&&!!sessionLedger;
    let events=[],attempts=[],recent=[],days=[],eventCursor,attemptCursor,moreEvents=!schoolOnly,moreAttempts=student,filter=sessionLedger?'signin':view==='mocks'?'assessment':view==='timeline'?'all':student?'learn':'all',errors=[];
    const state={from:'',to:'',exam:'',chapter:'',preset:'all'};
    const initial=await Promise.allSettled(schoolOnly?[null,null,null,null]:[read(eventQuery,'createdAt'),student?read(attemptQuery,'date'):Promise.resolve(null),get('recent'),get('days')]);
    if(!valid())return;
    function eventsFrom(snap){eventCursor=snap.docs.at(-1);moreEvents=snap.docs.length===50;events.push(...snap.docs.map(d=>{const x=d.data();return {...x,eventId:d.id,time:x.kind==='smart-board'&&Number.isFinite(x.occurredAt)&&x.occurredAt>0?x.occurredAt:ms(x.createdAt)}}))}
    function attemptsFrom(snap){if(!snap)return;attemptCursor=snap.docs.at(-1);moreAttempts=snap.docs.length===50;attempts.push(...snap.docs.map(normalizeAttempt))}
    initial.forEach((r,i)=>{if(r.status==='rejected'){errors.push(['Activity timeline','Assessments','Recent learning','Learning days'][i]);if(i===0)moreEvents=false;if(i===1)moreAttempts=false;return}if(!r.value)return;if(i===0)eventsFrom(r.value);else if(i===1)attemptsFrom(r.value);else if(i===2)recent=rows(r.value.data());else days=rows(r.value.data())});
    const learned=()=>recent.filter(x=>x&&typeof x==='object').map(x=>({kind:'learn',title:[x.className,x.name,x.group,x.sheet||x.label,x.sheet&&x.level].filter(Boolean).join(' · '),format:resourceKind(x),board:x.board,grade:x.grade,time:x.at||Date.parse(x.day)}));
    const normalizedTitle=t=>String(t||'').replace(/\s*·\s*Q\d+$/i,'').trim();
    // A recent-resource fallback never suppresses repeat visits recorded on other days.
    const fallback=()=>learned().filter(x=>!events.some(e=>e.kind==='learn'&&dateKey(e.time)===dateKey(x.time)&&normalizedTitle(e.title)===normalizedTitle(x.title)&&String(e.board||'')===String(x.board||'')&&String(e.grade||'')===String(x.grade||'')));
    const filters=sessionLedger?{signin:'Sign-ins',learn:'Visits',assessment:'Mocks',all:'Activity'}:view==='mocks'?{assessment:'Mock performance'}:view==='timeline'?{all:'All activity',learn:'Day-wise visits',signin:'Sign-ins'}:student?{learn:'Day-wise visits',assessment:'Mock performance',all:'All activity',signin:'Sign-ins'}:{all:'Day-wise activity',learn:'Learning / teaching',ai:'AI Studio','smart-board':'Smart Board',signin:'Sign-ins'};
    if(unifiedSessions&&!sessionLedger)delete filters.signin;
    const options={fs,db,uid,profile,hideIdentity,view,canModerate,unifiedSessions,externalRecycle,sessionLedger,actorUid,isCurrent};
    let bin=view==='recycle',busy=false,message='',audit=false;const selected=new Set();
    function selectHistory(value,deviceSpecific=false){
      if(!valid())return;
      filter=value;bin=false;audit=false;selected.clear();
      if(!deviceSpecific)sessionLedger?.clearSession();
      else{state.preset='all';state.from='';state.to=''}
      draw();
    }
    sessionLedger?.bindSelector(selectHistory);
    async function moderate(records,wholeDay=false,all=false,purge=false){
      if(!canModerate||!actorUid||busy||!valid()||purge&&!bin)return;
      busy=true;const recycle=!bin;
      try{
        if(wholeDay||all){while(moreEvents){const snap=await read(eventQuery,'createdAt',eventCursor);if(!valid())return;eventsFrom(snap)}}
        const ids=new Set(records.map(x=>x.eventId));
        const target=events.filter(x=>Boolean(x.recycled)!==recycle&&(!unifiedSessions||!recycle||x.kind!=='sign-in')&&(all||wholeDay&&dateKey(x.time)===dateKey(records[0].time)||ids.has(x.eventId)));
        if(!target.length)return;
        if(!await window.P4FUI.confirm((purge?'Permanently delete (cannot be undone): ':recycle?'Move to Recycle Bin: ':'Restore: ')+target.length+' activity record(s)?')||!valid())return;
        for(const x of target){
          const batch=fs.writeBatch(db),ref=fs.doc(db,'users',uid,'activityHistory',x.eventId);
          const log=fs.doc(path('activityAudit'));
          batch.set(log,{eventId:x.eventId,action:purge?'purge':recycle?'recycle':'restore',actor:actorUid,time:fs.serverTimestamp()});
          if(purge)batch.delete(ref);else batch.update(ref,{recycled:recycle});
          await batch.commit();
          if(purge)events=events.filter(e=>e.eventId!==x.eventId);else x.recycled=recycle;
          selected.delete(x.eventId);
        }
        message=target.length+(purge?' permanently deleted.':recycle?' moved to Recycle Bin.':' restored.');
      }catch(e){message='Activity update incomplete: '+errorText(e)}finally{busy=false;if(valid())draw()}
    }
    function controls(row,records,wholeDay){
      const eligible=records.filter(x=>x.eventId);
      if(!eligible.length)return;
      const check=el('input');check.type='checkbox';check.checked=eligible.every(x=>selected.has(x.eventId));check.setAttribute('aria-label',wholeDay?'Select visible day activities':'Select activity');check.onchange=()=>{eligible.forEach(x=>check.checked?selected.add(x.eventId):selected.delete(x.eventId));draw()};row.append(check);
      const b=btn(bin?'Restore':'Delete',()=>moderate(eligible,wholeDay),bin?'refresh':'trash');
      b.title=(bin?'Restore':'Delete')+(wholeDay?' entire day':' activity');b.setAttribute('aria-label',b.title);b.style.marginLeft='auto';row.append(b);if(bin){const p=btn('Permanently delete',()=>moderate(eligible,wholeDay,false,true),'trash');p.style.color='#b91c1c';row.append(p)}
    }
    function bulk(records){
      const eligible=records.filter(x=>x.eventId),chosen=eligible.filter(x=>selected.has(x.eventId));if(!eligible.length&&sessionLedger)return;
      const bar=el('div',null,'p4f-history-tabs p4f-moderation-bulk'),check=el('input');check.type='checkbox';check.checked=eligible.length>0&&chosen.length===eligible.length;check.setAttribute('aria-label','Select all visible activities');check.onchange=()=>{eligible.forEach(x=>check.checked?selected.add(x.eventId):selected.delete(x.eventId));draw()};
      const label=el('label');label.append(check,el('span','Select all ('+chosen.length+'/'+eligible.length+')'));bar.append(label);
      const b=btn(bin?'Restore selected':'Delete selected',()=>moderate(chosen),bin?'refresh':'trash');b.disabled=!chosen.length||busy;bar.append(b);
      if(bin){const p=btn('Permanently delete selected',()=>moderate(chosen,false,false,true),'trash');p.disabled=!chosen.length||busy;p.style.color='#b91c1c';bar.append(p)}root.append(bar);
    }
    async function showAudit(){
      audit=true;selected.clear();draw();
      const panel=el('div');root.append(panel);panel.append(el('p','Loading audit log…'));
      try{const snap=await read(path('activityAudit'),'time');if(!valid()||!audit)return;panel.replaceChildren();for(const d of snap.docs){const x=d.data();panel.append(el('p',date(ms(x.time))+' · '+x.action+' · Admin: '+x.actor+' · Activity: '+x.eventId,'p4f-history-event'))}if(!snap.docs.length)panel.append(el('p','No moderation records.'));if(snap.docs.length===50)panel.append(el('small','Showing latest 50 records.'))}catch(e){panel.replaceChildren(el('p',errorText(e),'p4f-history-error'))}
    }
    function draw(){
      if(!valid())return;
      sessionLedger?.restore();root.replaceChildren();
      if(hideIdentity&&canModerate&&!root.closest('.activityInline')){const refresh=btn('Refresh activity',()=>render(root,options),'refresh');refresh.classList.add('p4f-activity-refresh');root.append(refresh);}
      if(!hideIdentity){const header=el('div',null,'p4f-history-heading'),identity=person({...profile,name:profile.name||'My activity'});if(profile.email)identity.children[1].append(el('small',profile.email));header.append(identity,btn('Refresh',()=>render(root,options),'refresh'));if(filter==='assessment'){const compact=el('details',null,'activityProfileFold');compact.append(el('summary',profile.name||'My activity'),header);root.append(compact)}else root.append(header);}
      if(!sessionLedger&&view!=='recycle'&&errors.length===initial.length-(student?0:1)){root.append(el('p','Activity history unavailable. Check access, Firebase rules and your connection.','p4f-history-error'));return}
      if(filter!=='assessment'&&!hideIdentity)root.append(el('small',(!hideIdentity&&profile.createdAt?'Registered: '+date(ms(profile.createdAt))+'. ':'')+'Dates and times are in IST. Only recorded, synced activity is shown.'));
      if(errors.length&&!sessionLedger)root.append(el('p','Some records are unavailable: '+errors.join(', ')+'.','p4f-history-error'));
      const tabs=el('div',null,'p4f-history-tabs p4f-detail-tabs'+(sessionLedger?' p4f-admin-activity-nav':''));if(sessionLedger)tabs.setAttribute('aria-label','Activity views');for(const [v,t] of Object.entries(filters)){const compact=sessionLedger?filters:student?{learn:'Visits',assessment:'Mocks',all:'Activity',signin:'Sign-ins'}:{all:'Activity',learn:'Learning',ai:'AI Studio','smart-board':'Smart Board',signin:'Sign-ins'};const b=btn(compact[v]||t,()=>selectHistory(v),({learn:'eye',assessment:'check',all:'pulse',ai:'ai','smart-board':'book',signin:'login'})[v]);b.title=t;b.setAttribute('aria-label',t);b.setAttribute('aria-pressed',String(filter===v&&!bin&&!audit));tabs.append(b)}if(sessionLedger||view!=='mocks'&&!canModerate)root.append(tabs);if(sessionLedger&&filter!=='signin'&&errors.length)root.append(el('p','Some records are unavailable: '+errors.join(', ')+'.','p4f-history-error'));
      if(canModerate&&view!=='mocks'){
        const bar=el('div',null,'p4f-history-tabs p4f-moderation-tabs');
        if(!externalRecycle&&view!=='recycle')for(const [label,value] of [['Recycle Bin ('+events.filter(x=>x.recycled).length+(moreEvents?'+':'')+')',true]]){const b=btn(label,()=>{bin=value;audit=false;selected.clear();draw()},value?'trash':'clock');b.setAttribute('aria-pressed',String(bin===value));bar.append(b)}
        if(view==='recycle'){
          const deleted=btn('Deleted records',()=>{audit=false;bin=true;selected.clear();draw()},'trash'),log=btn('Audit Log',showAudit,'list');
          deleted.setAttribute('aria-pressed',String(!audit));log.setAttribute('aria-pressed',String(audit));bar.append(deleted,log);root.append(bar);
        }else if(!sessionLedger){bar.append(btn('Audit Log',showAudit,'list'));root.append(bar,tabs)}
        if(audit)return;if(message)root.append(el('p',message,'p4f-activity-count'));
        if(bin){bulk(events.filter(x=>x.recycled));root.append(btn('Restore all',()=>moderate([],false,true),'refresh'));renderDays(root,events.filter(x=>x.recycled),'Recycle Bin is empty.',controls);if(moreEvents)root.append(btn('Load older records',async()=>{if(busy)return;busy=true;try{eventsFrom(await read(eventQuery,'createdAt',eventCursor))}catch(e){message=errorText(e)}finally{busy=false;draw()}}));return}
      }
      if(filter==='signin'&&sessionLedger){root.append(sessionLedger.node);return}
      if(schoolOnly&&filter!=='all'){root.append(el('p',filter==='assessment'?'No mock-test history for school accounts.':'No lesson-visit history for school accounts.','p4f-empty'));return}
      if(!(sessionLedger&&filter==='assessment'))dateBounds(root,state,draw);
      const range=x=>inRange(x,state);
      if(sessionLedger&&filter==='all'){sessionLedger.setRange(range);root.append(sessionLedger.activityNode);if(sessionLedger.isDeviceFiltered())return}
      if(filter==='assessment'){if(sessionLedger)renderAdminMocks(root,attempts,moreAttempts,state,draw);else renderMocks(root,attempts,moreAttempts,range,state,draw,view==='mocks')}
      else{
        const ai=['generation','analysis','export','share','drive'];
        const list=[...events.filter(x=>!x.recycled&&(!unifiedSessions||x.kind!=='sign-in')),...attempts,...fallback()].filter(x=>range(x)&&(sessionLedger&&filter==='all'?!['learn','assessment','sign-in'].includes(x.kind):filter==='all'||filter==='ai'&&ai.includes(x.kind)||filter==='signin'&&x.kind==='sign-in'||x.kind===filter)).sort((a,b)=>b.time-a.time);
        if(filter==='learn'&&view!=='timeline'&&(!sessionLedger||list.length))root.append(el('p',list.length+' recorded visit'+(list.length===1?'':'s')+' · '+groupByDay(list).length+' day'+(groupByDay(list).length===1?'':'s'),'p4f-activity-count'));
        if(!sessionLedger||filter!=='all'||list.length){
          if(sessionLedger&&filter==='all')root.append(el('strong','Other recorded activity','p4f-other-recorded-title'));
          if(canModerate)bulk(list);renderDays(root,list,'No recorded activity matches these filters.',canModerate?controls:null);
        }
      }
      const loadEvents=filter!=='assessment'&&moreEvents,loadAttempts=(filter==='assessment'||!sessionLedger&&filter==='all')&&moreAttempts;
      if(loadEvents||loadAttempts){const older=btn('Load older records',async()=>{older.disabled=true;try{const results=await Promise.allSettled([loadEvents?read(eventQuery,'createdAt',eventCursor):Promise.resolve(null),loadAttempts?read(attemptQuery,'date',attemptCursor):Promise.resolve(null)]);if(!valid())return;if(results[0].status==='fulfilled'&&results[0].value)eventsFrom(results[0].value);if(results[1].status==='fulfilled'&&results[1].value)attemptsFrom(results[1].value);draw();if(results.some(r=>r.status==='rejected'))root.append(el('p','Some older activity could not be loaded.','p4f-history-error'))}finally{older.disabled=false}});root.append(older)}
    }draw();
    if(!schoolOnly&&canModerate&&fs.onSnapshot&&typeof MutationObserver!=='undefined'){
      const stops=[];
      function watch(collection,field,merge){
        stops.push(fs.onSnapshot(fs.query(collection,fs.orderBy(field,'desc'),fs.limit(50)),snap=>{
          if(!valid()||snap.metadata?.fromCache||snap.metadata?.hasPendingWrites)return;
          if(merge(snap)&&!busy&&!audit&&!root.querySelector('dialog[open],.inlineMockAnalysis'))draw();
        },()=>{}))
      }
      watch(eventQuery,'createdAt',snap=>{
        let changed=false;
        for(const d of snap.docs){const x=d.data(),next={...x,eventId:d.id,time:x.kind==='smart-board'&&Number.isFinite(x.occurredAt)&&x.occurredAt>0?x.occurredAt:ms(x.createdAt)},i=events.findIndex(v=>v.eventId===d.id);
          if(i<0){events.push(next);changed=true}else if(JSON.stringify(events[i])!==JSON.stringify(next)){events[i]=next;changed=true}}
        if(!eventCursor){eventCursor=snap.docs.at(-1);moreEvents=snap.docs.length===50}
        return changed;
      });
      if(student)watch(attemptQuery,'date',snap=>{
        let changed=false;
        for(const d of snap.docs){const next=normalizeAttempt(d),i=attempts.findIndex(v=>v.id===next.id);if(i<0){attempts.push(next);changed=true}else if(JSON.stringify(attempts[i])!==JSON.stringify(next)){attempts[i]=next;changed=true}}
        if(!attemptCursor){attemptCursor=snap.docs.at(-1);moreAttempts=snap.docs.length===50}
        return changed;
      });
      const observer=new MutationObserver(()=>{if(!valid()){stops.forEach(fn=>fn());observer.disconnect()}});
      observer.observe(document.body,{childList:true,subtree:true});
    }
  }
  const entries=snap=>snap.docs.map(d=>({...d.data(),uid:d.id})).sort((a,b)=>String(a.name||'').localeCompare(String(b.name||'')));
  // A presence document and its sign-in/sign-out events describe one browser session.
  // Legacy sign-in IDs contain Firebase Auth's original timestamp; do not merge
  // different browser sessions merely because they started in the same second.
  function mergeSessionRecords(presence,authEvents,legacyEvents){
    const sessions=new Map(),unkeyed=[];
    const authStart=x=>Number.isSafeInteger(Number(x.authTime))&&Number(x.authTime)>0?registeredTime(Number(x.authTime)*1000):0;
    const copyDevice=(out,x)=>{for(const k of ['device','browser','browserVersion','os'])if(!out[k]&&x[k])out[k]=x[k]};
    const ensure=(key,start)=>{if(!sessions.has(key))sessions.set(key,{id:key,startedAt:start,lastSeen:0,signOutAt:0,state:'unknown'});const x=sessions.get(key);if(start&&!x.startedAt)x.startedAt=start;return x};
    for(const p of presence){
      if(!p.id)continue;
      const x=ensure(p.id,authStart(p));copyDevice(x,p);x.country=p.country||null;
      x.lastSeen=registeredTime(p.lastSeen);x.state=p.state||'unknown';if(p.state==='signed-out')x.signOutAt=x.lastSeen;
    }
    for(const e of authEvents){
      if(e.kind!=='sign-in'&&e.kind!=='sign-out')continue;
      if(!e.session){unkeyed.push(e);continue}
      const x=ensure(e.session,authStart(e));copyDevice(x,e);if(e.kind==='sign-in'&&e.country)x.signInCountry=e.country;
      if(e.kind==='sign-out')x.signOutAt=Math.max(x.signOutAt,registeredTime(e.createdAt));
    }
    // Older event versions without a session key may only supplement a record
    // with the same exact auth time. Multiple explicitly keyed devices stay separate.
    const keyedByTime=new Map();
    for(const x of sessions.values()){if(!x.startedAt)continue;const list=keyedByTime.get(x.startedAt)||[];list.push(x);keyedByTime.set(x.startedAt,list)}
    for(const e of unkeyed){
      const startedAt=authStart(e);
      const candidates=startedAt?(keyedByTime.get(startedAt)||[]):[];
      if(candidates.length>1)continue;
      const x=candidates[0]||ensure('unkeyed:'+(startedAt||e.id),startedAt||registeredTime(e.createdAt));
      if(!startedAt)x.approximate=true;
      copyDevice(x,e);if(e.kind==='sign-in'&&e.country)x.signInCountry=e.country;
      if(e.kind==='sign-out')x.signOutAt=Math.max(x.signOutAt,registeredTime(e.createdAt));
    }
    const knownAuthSeconds=new Set([...sessions.values()].filter(x=>x.startedAt&&!x.approximate).map(x=>Math.floor(x.startedAt/1000)));
    for(const e of legacyEvents){
      if(e.recycled||e.kind!=='sign-in')continue;
      const idTime=/^sign-in-(\d+)$/.exec(e.id||''),start=idTime?registeredTime(Number(idTime[1])):0;
      // Known legacy event IDs represent auth time, not the time the document
      // was uploaded. A legacy record cannot distinguish multiple devices.
      if(start&&knownAuthSeconds.has(Math.floor(start/1000)))continue;
      const x=ensure('legacy:'+(e.id||start),start||registeredTime(e.createdAt));if(!start)x.approximate=true;copyDevice(x,e);
    }
    return [...sessions.values()].map(x=>{
      const signOut=x.signOutAt&&x.signOutAt>=x.lastSeen;
      return {...x,lastSeen:Math.max(x.lastSeen,x.signOutAt),state:signOut?'signed-out':x.state};
    }).sort((a,b)=>Math.max(b.lastSeen,b.startedAt)-Math.max(a.lastSeen,a.startedAt)||String(a.id).localeCompare(String(b.id)));
  }
  function sessionState(x,now=Date.now()){
    if(x.state==='signed-out')return 'signed-out';
    if(x.state==='active'&&x.lastSeen>0)return now-x.lastSeen<=12*60000?'active':'inactive';
    return 'unknown';
  }
  function durationText(ms){
    const seconds=Math.max(0,Math.floor(ms/1000)),days=Math.floor(seconds/86400),hours=Math.floor(seconds/3600)%24,minutes=Math.floor(seconds/60)%60;
    if(days)return days+'d '+hours+'h '+minutes+'m';
    if(hours)return hours+'h '+minutes+'m';
    if(minutes)return minutes+'m';
    return seconds+'s';
  }
  function sessionSpan(x){return x.startedAt>0&&x.lastSeen>0&&x.lastSeen>=x.startedAt?durationText(x.lastSeen-x.startedAt):'Not recorded'}
  function relativeSessionTime(time,now=Date.now()){return !time?'Not recorded':now-time<60000?'Just now':durationText(now-time)+' ago'}
  // Admin-only data stays in a different Firestore collection from roster learning history.
  function countryName(code){
    if(typeof code!=='string'||!(/^[A-Z]{2}$/).test(code)||['XX','ZZ','T1'].includes(code))return 'Not recorded';
    try{return new Intl.DisplayNames(['en'],{type:'region'}).of(code)||code}catch{return code}
  }
  function accountActivity(root,{fs,db,uid,profile={},scope='users',compact=false,onProfile=()=>{},actorUid='',identityPanel=null,accessPanel=null,learningPanel=null,profileActions=null,onTab=()=>{},navigate=target=>g.p4fTools?.openUser(target),isCurrent=()=>root.isConnected}){
    const available=()=>root.isConnected&&isCurrent();
    const precise=t=>t?new Date(t).toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'medium',timeZone:'Asia/Kolkata'}):'Not recorded';
    const tabs=el('div',null,'p4f-account-tabs'),section=el('section',null,'p4f-account-profile-panel'),history=el('section',null,'p4f-account-device-panel');
    const profileTab=btn('Profile details',()=>selectTab('profile'),'users'),activityTab=btn('Activity & devices',()=>selectTab('activity'),'login');
    tabs.setAttribute('role','tablist');tabs.append(profileTab,activityTab);
    for(const [key,b,panel] of [['profile',profileTab,section],['activity',activityTab,history]]){
      b.setAttribute('role','tab');b.id='p4f-user-tab-'+key;panel.id='p4f-user-panel-'+key;b.setAttribute('aria-controls',panel.id);panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby',b.id);
      b.onkeydown=e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();const next=e.key==='Home'?'profile':e.key==='End'?'activity':key==='profile'?'activity':'profile';selectTab(next);(next==='profile'?profileTab:activityTab).focus()}};
    }
    const profileCard=el('div',null,'p4f-account-activity-card p4f-profile-facts'),registered=el('small',null,'p4f-account-registered'),grid=el('dl',null,'p4f-account-data-grid');
    const profileHeader=el('div',null,'p4f-profile-summary-heading');profileHeader.append(registered);if(profileActions)profileHeader.append(profileActions);profileCard.append(profileHeader,grid);if(identityPanel)section.append(identityPanel);section.append(profileCard);if(accessPanel)section.append(accessPanel);
    const sessionsCard=el('div',null,'p4f-account-activity-card p4f-account-sessions'),sessionStatus=el('div',null,'p4f-session-status'),sessionList=el('div',null,'p4f-account-session-list');
    sessionStatus.setAttribute('role','status');
    const sessionMore=btn('Show older sessions',()=>{sessionLimit+=20;drawSessions()},'clock');sessionMore.className='p4f-session-more';sessionMore.hidden=true;
    sessionsCard.append(sessionStatus,sessionList,sessionMore);
    const eventCard=el('div',null,'p4f-account-activity-card p4f-other-activity'),head=el('strong','Account activity'),toolbar=el('div',null,'p4f-account-history-filter'),list=el('div',null,'p4f-account-events'),status=el('p','Loading account activity…','p4f-account-status');
    const moreButton=btn('Load older activity',loadOlder,'clock');moreButton.hidden=true;
    const referralCard=el('div',null,'p4f-account-activity-card p4f-admin-referrals');
    const subscriptionCard=el('div',null,'p4f-account-activity-card p4f-admin-subscription');
    if(typeof fs.getDoc==='function')section.append(subscriptionCard);
    if(scope==='users'&&g.P4FIds?.adminReferrals)section.append(referralCard);
    eventCard.append(head,toolbar,status,list,moreButton);
    const parking=el('div',null,'p4f-activity-parking');parking.hidden=true;
    if(learningPanel){parking.append(sessionsCard,eventCard);history.append(learningPanel,parking);learningPanel.classList.add('p4f-admin-activity-workspace')}
    else history.append(sessionsCard,eventCard);
    root.replaceChildren(tabs,section,history);
    let currentProfile=profile,referralRequest=0,referralsLoaded=false,subscriptionLoaded=false,subscriptionRevision=0;
    async function loadSubscription(){
      if(!available()||typeof fs.getDoc!=='function')return;
      const revision=++subscriptionRevision;
      subscriptionCard.replaceChildren(el('strong','Subscription management'),el('small','Loading subscription…'));
      try{
        const [subSnap,planSnap,accessSnap]=await Promise.all([fs.getDoc(fs.doc(db,'subscriptions',uid)),fs.getDoc(fs.doc(db,'billing','plans')),fs.getDoc(fs.doc(db,'subscriptionAccess',uid))]);
        if(!available()||revision!==subscriptionRevision)return;
        const sub=subSnap.data(),role=currentProfile.role|| (scope==='schools'?'school':'student'),plan=planSnap.data()?.[role],access=accessSnap.data();
        const now=Date.now(),started=registeredTime(sub?.startedAt),trial=started?started+(role==='teacher'?3:7)*86400000:0,paid=registeredTime(sub?.paidUntil),grant=registeredTime(access?.until),end=Math.max(trial,paid,grant);
        const status=scope==='schools'?'School plan · paid billing not enabled':!plan?.enabled?'Open access · billing disabled':grant>now&&grant>=Math.max(paid,trial)?'Complimentary access':paid>now?'Paid':trial>now?'Free trial':sub?'Expired':'Not started';
        subscriptionCard.replaceChildren(el('strong','Subscription management'),el('span',status,'p4f-subscription-status'));
        const facts=el('dl',null,'p4f-account-data-grid');const fact=(k,v)=>{const cell=el('div');cell.append(el('dt',k),el('dd',v));facts.append(cell)};
        fact('Trial expiry',trial?precise(trial)+' IST':'Not started');fact('Paid until',paid?precise(paid)+' IST':'Not recorded');
        if(scope!=='schools'){fact('Complimentary until',grant>now?precise(grant)+' IST':'None');fact('Effective expiry',end?precise(end)+' IST':'Not recorded');if(plan?.enabled&&plan.price!=null)fact('Plan price','₹'+plan.price+' / 30 days')}
        if(sub?.paymentId)fact('Last payment',typeof sub.amount==='number'?'₹'+(sub.amount/100).toLocaleString('en-IN')+' · '+sub.paymentId:sub.paymentId);
        subscriptionCard.append(facts);
        if(scope!=='schools'&&actorUid){
          const actions=el('div',null,'p4f-subscription-actions');
          const change=async(days)=>{
            if(!available())return;
            const label=days?'Grant '+days+' additional days of complimentary access? This will not change actual payments.':'Remove complimentary access? Paid and trial access are not changed.';
            if(!await g.P4FUI.confirm(label)||!available())return;
            for(const b of actions.children)b.disabled=true;
            try{
              await fs.runTransaction(db,async tx=>{const ref=fs.doc(db,'subscriptionAccess',uid),latest=await tx.get(ref),s=await tx.get(fs.doc(db,'subscriptions',uid)),data=s.data(),base=Math.max(Date.now(),registeredTime(latest.data()?.until),registeredTime(data?.paidUntil),registeredTime(data?.startedAt)+(role==='teacher'?3:7)*86400000);
                tx.set(ref,{until:days?fs.Timestamp.fromMillis(base+days*86400000):fs.Timestamp.fromMillis(0),updatedAt:fs.serverTimestamp(),updatedBy:actorUid});});
              if(available())void loadSubscription()
            }catch(e){if(available()){subscriptionCard.append(el('small','Unable to update subscription: '+errorText(e),'p4f-history-error'));for(const b of actions.children)b.disabled=false}}
          };
          actions.append(btn('+7 days',()=>change(7),'clock'),btn('+30 days',()=>change(30),'clock'));const clear=btn('Remove grant',()=>change(0),'trash');clear.disabled=grant<=now;actions.append(clear);subscriptionCard.append(actions);
          subscriptionCard.append(el('small','Complimentary extensions do not alter payment history.'));
        }
        subscriptionLoaded=true;
      }catch(e){if(available()&&revision===subscriptionRevision)subscriptionCard.replaceChildren(el('strong','Subscription management'),el('small','Unable to load subscription records. Check Firebase permissions.'),btn('Retry',loadSubscription,'refresh'))}
    }
    async function loadReferrals(p){
      if(scope!=='users'||!g.P4FIds?.adminReferrals||!available())return;
      const rev=++referralRequest;referralCard.replaceChildren(el('strong','Referral activity'),el('small','Loading referrals…'));
      try{
        const {parent,children}=await g.P4FIds.adminReferrals(fs,db,uid,p);
        if(!available()||rev!==referralRequest)return;
        referralCard.replaceChildren(el('strong','Referral activity'));
        const personLink=x=>{const button=btn([displayUserId(x.id)||'ID not assigned',x.name||''].filter(Boolean).join(' · '),()=>navigate(x.uid),'next');button.classList.add('p4f-referral-user-link');return button};
        const source=el('div',null,'p4f-referral-link-row');source.append(el('small','Referred by'));if(parent)source.append(personLink(parent));else source.append(el('span',p.referralCodeUsed?'Referrer not available ('+displayUserId(p.referralCodeUsed)+')':'Direct registration'));referralCard.append(source);
        const list=el('div',null,'p4f-referral-children');list.append(el('small','Registered through this user ('+children.length+')'));for(const x of children){const row=el('div',null,'p4f-referral-link-row');row.append(personLink(x),el('small',x.status||'Status unavailable'));list.append(row)}if(!children.length)list.append(el('small','No registered referrals.'));referralCard.append(list);referralsLoaded=true;
      }catch(e){if(available()&&rev===referralRequest)referralCard.replaceChildren(el('strong','Referral activity'),el('small','Unable to load referrals. Check Firebase and retry.'),btn('Retry',()=>loadReferrals(currentProfile),'refresh'))}
    }
    let selectedTab='profile';
    function selectTab(key){
      selectedTab=key;section.hidden=key!=='profile';history.hidden=key!=='activity';onTab(key);
      for(const [kind,b] of [['profile',profileTab],['activity',activityTab]]){b.setAttribute('aria-selected',String(key===kind));b.setAttribute('aria-pressed',String(key===kind));b.tabIndex=key===kind?0:-1}
      if(key==='activity'){start();startSessions();drawSessions()}else{if(!referralsLoaded)void loadReferrals(currentProfile);if(!subscriptionLoaded)void loadSubscription()}
    }
    function showProfile(p){
      const registeredAt=registeredTime(p.createdAt);
      registered.textContent=registeredAt?'Registered: '+precise(registeredAt)+' IST':'Registration date not recorded';
      const oldRole=currentProfile.role;onProfile(p);currentProfile=p;if(oldRole&&oldRole!==p.role)subscriptionLoaded=false;if(selectedTab==='profile'&&referralsLoaded)void loadReferrals(p);
      const fields=[['Name',p.name],['User ID',displayUserId(p.registrationId)],['Role',p.role|| (scope==='schools'?'school':'')],['Status',p.status],['Sign-in email',p.email],['Contact email',p.contactEmail],['Mobile',p.mobileNumber||p.mobile||p.phoneNumber||p.phone],['Gender',p.gender],['Country',p.country],['State / region',p.state],['Board',p.board],['Grade',p.grade],['Referral ID',displayUserId(p.referralId)],['School',p.schoolName],['Representative',p.representative],['Address',p.address],['UDISE',p.udise]];
      const schoolOnly=new Set(['Representative','Address','UDISE']);
      const shown=new Set(compact?(scope==='schools'?['Name','User ID','Status','Sign-in email','Board','Grade']:['Name','User ID','Sign-in email']):[]);
      const editable=new Set(accessPanel?['Role','Status','Mobile','Gender','Board','Grade']:[]);
      const visible=fields.filter(([k,v])=>!shown.has(k)&&(k!=='Referral ID'||!p.registrationId||p.referralId!==p.registrationId)&&(scope==='schools'?(!['Gender','Grade','Referral ID','Referred by','School'].includes(k)):!schoolOnly.has(k)&&(k!=='School'||v))&&(!compact||editable.has(k)||['Country','State / region'].includes(k)||v!=null&&String(v).trim()!==''&&(k!=='Contact email'||String(v).toLowerCase()!==String(p.email||'').toLowerCase())));
      grid.replaceChildren(...visible.map(([k,v])=>{const item=el('div');if(editable.has(k))item.dataset.editable='true';const value=v==null||v===''?'Not provided':k==='Grade'?gradeName(v):['Role','Status','Gender'].includes(k)?String(v).replace(/^./,c=>c.toUpperCase()):String(v);const display=el('dd',value);if(k==='Status')display.dataset.status=String(v||'');if(k==='Board')item.classList.add('p4f-profile-wide');item.append(el('dt',k),display);return item}));
      if(compact&&!visible.length)grid.append(el('small','No additional profile details recorded.','p4f-account-no-details'));
    }
    showProfile(profile);
    let filter='all',selectedSession='',selectedSessionLabel='',historySelect=null,eventRange=()=>true,cursor=null,more=false,loading=false,started=false,latest=new Map(),older=new Map(),unsub=[];
    let sessionsStarted=false,sessionTimer=null,sessionLimit=20;
    const sessionSources={presence:new Map(),auth:new Map(),legacy:new Map()},sessionReady=new Set(),sessionErrors=new Map();
    function drawSessions(){
      if(!available()||selectedTab!=='activity')return;
      const now=Date.now(),records=mergeSessionRecords([...sessionSources.presence.values()],[...sessionSources.auth.values()],[...sessionSources.legacy.values()]);
      const active=records.filter(x=>sessionState(x,now)==='active'),past=records.filter(x=>sessionState(x,now)!=='active');
      sessionStatus.replaceChildren();
      if(sessionErrors.size)sessionStatus.append(el('small','Some session records could not be loaded. Existing records are shown.','p4f-history-error'),btn('Retry',()=>{sessionStops.splice(0).forEach(stop=>stop());sessionsStarted=false;sessionReady.clear();sessionErrors.clear();if(sessionTimer){g.clearInterval(sessionTimer);sessionTimer=null}startSessions()},'refresh'));
      else if(sessionReady.size<3)sessionStatus.append(el('small','Loading session history…'));
      sessionList.replaceChildren();
      const sessionRow=x=>{
        const state=sessionState(x,now),row=el('article',null,'p4f-session-card');row.dataset.state=state;
        const top=el('div',null,'p4f-session-card-top'),deviceIcon=el('span',null,'p4f-session-device-icon');deviceIcon.append(icon(x.device==='Mobile'?'mobile':x.device==='Tablet'?'tablet':'monitor'));
        const identity=el('div',null,'p4f-session-device-label'),device=x.device&&x.device!=='Unknown'?x.device:'Unknown device',platform=[[x.browser,x.browserVersion].filter(Boolean).join(' '),x.os].filter(Boolean).join(' · ');identity.append(el('strong',device));if(platform)identity.append(el('small',platform));
        const badge=el('span',({active:'Active now',inactive:'Inactive','signed-out':'Sign-out requested',unknown:'Unknown'})[state],'p4f-account-session-badge');badge.dataset.active=String(state==='active');badge.dataset.state=state;if(state==='active')badge.title='Check-in within 12 minutes';
        top.append(deviceIcon,identity);if(state!=='unknown')top.append(badge);row.append(top);
        const facts=el('dl',null,'p4f-session-facts');
        const fact=(label,value,note)=>{const cell=el('div');cell.append(el('dt',label),el('dd',value));if(note)cell.title=note;facts.append(cell)};
        fact(x.approximate?'Recorded sign-in':'Signed in',x.startedAt?precise(x.startedAt)+' IST':'Not recorded');
        if(x.lastSeen)fact(state==='signed-out'?'Sign-out requested':'Last seen',precise(x.lastSeen)+' IST');
        const span=sessionSpan(x);if(span!=='Not recorded')fact('Session span',span,'Elapsed time between recorded sign-in and last check-in, not screen time');
        const signInCountry=countryName(x.signInCountry),lastCountry=countryName(x.country);
        if(signInCountry!=='Not recorded')fact('Sign-in country (approx.)',signInCountry,'Approximate; VPNs may change the reported country');
        if(lastCountry!=='Not recorded'&&x.country!==x.signInCountry)fact('Last country (approx.)',lastCountry,'Approximate; VPNs may change the reported country');
        row.append(facts);
        if(!x.id.startsWith('legacy:')&&!x.id.startsWith('unkeyed:')){
          const detail=btn('View activity',()=>{selectedSession=x.id;selectedSessionLabel=[x.device,x.browser,x.startedAt?precise(x.startedAt):''].filter(Boolean).join(' · ');filter='all';if(historySelect)historySelect('all',true);else draw();eventCard.scrollIntoView?.({block:'start',behavior:'smooth'})},'list');detail.className='p4f-session-detail';row.append(detail)
        }
        return row;
      };
      const group=(title,items,limit,empty)=>{
        if(!items.length&&(sessionReady.size<3||sessionErrors.size))return;
        const section=el('div',null,'p4f-account-session-group');section.append(el('strong',title+' ('+items.length+')'));
        if(!items.length)section.append(el('small',empty,'p4f-session-empty'));else for(const x of items.slice(0,limit))section.append(sessionRow(x));
        sessionList.append(section)
      };
      if(!records.length&&sessionReady.size===3&&!sessionErrors.size){
        sessionList.append(el('p','No sign-ins recorded.','p4f-session-empty'));
      }else{
        if(active.length)group('Active now',active,Infinity,'No active sessions.');
        if(past.length)group('Past sign-ins',past,sessionLimit,'No past sign-ins recorded.');
      }
      sessionMore.hidden=past.length<=sessionLimit;
      sessionMore.children[sessionMore.children.length-1].textContent='Show older sign-ins ('+(Math.max(0,past.length-sessionLimit))+' remaining)';
    }
    const sessionStops=[];
    function startSessions(){
      if(sessionsStarted||!available())return;sessionsStarted=true;
      // Queries use a single-field index and operate only on this selected account.
      // Sign-in/out events are retrieved independently of generic activity pagination.
      const sources=[['presence',()=>fs.query(fs.collection(db,'accountActivity',uid,'sessions'),fs.orderBy('lastSeen','desc'))],
        ['auth',()=>fs.query(fs.collection(db,'accountActivity',uid,'events'),fs.where('kind','in',['sign-in','sign-out']))],
        ['legacy',()=>scope==='users'?fs.query(fs.collection(db,'users',uid,'activityHistory'),fs.where('kind','==','sign-in')):null]];
      for(const [key,querySource] of sources){
        const accept=snap=>{if(!available()||snap.metadata?.fromCache||snap.metadata?.hasPendingWrites)return;sessionSources[key]=new Map(snap.docs.map(d=>[d.id,{...d.data(),id:d.id}]));sessionReady.add(key);sessionErrors.delete(key);drawSessions();if(started)draw()};
        const failed=e=>{if(available()){sessionReady.add(key);sessionErrors.set(key,e);drawSessions()}};
        try{const q=querySource();if(!q){sessionReady.add(key);continue}if(fs.onSnapshot){const stop=fs.onSnapshot(q,{includeMetadataChanges:true},accept,failed);sessionStops.push(stop)}else fs.getDocsFromServer(q).then(accept).catch(failed)}catch(e){failed(e)}
      }
      if(typeof g.setInterval==='function')sessionTimer=g.setInterval(()=>{if(available())drawSessions();else if(sessionTimer){g.clearInterval(sessionTimer);sessionTimer=null}},60000);
      drawSessions()
    }
    selectTab('profile');
    const filters=[['all','All'],['navigation','Navigation'],['account','Account'],['resource','Resources']];
    const collection=()=>fs.collection(db,'accountActivity',uid,'events');
    const query=(after)=>fs.query(collection(),fs.orderBy('createdAt','desc'),...(after?[fs.startAfter(after)]:[]),fs.limit(50));
    function accept(snap,first){
      const target=first?latest:older;
      if(first){
        // Retain rows shifted out of a full live window by new activity.
        const incoming=new Set(snap.docs.map(d=>d.id));for(const [id,x] of latest)if(!incoming.has(id))older.set(id,x);
        latest=new Map();
      }
      const destination=first?latest:target;
      for(const d of snap.docs)destination.set(d.id,d.data());
      if(!first||!cursor){cursor=snap.docs.at(-1)||null;more=snap.docs.length===50}
      draw();
    }
    function draw(){
      if(!available())return;
      toolbar.replaceChildren(...filters.map(([v,label])=>{const b=btn(label,()=>{filter=v;draw()});b.setAttribute('aria-pressed',String(filter===v));return b}));
      const all=[...new Map([...older,...latest]).values()].filter(x=>!['sign-in','sign-out'].includes(x.kind)).sort((a,b)=>ms(b.createdAt)-ms(a.createdAt));
      const filtered=all.filter(x=>eventRange({time:ms(x.createdAt)})&&(!selectedSession||x.session===selectedSession)&&(filter==='all'||filter==='account'&&['profile','security'].includes(x.kind)||x.kind===filter));
      list.replaceChildren();
      if(selectedSession){const selected=el('div',null,'p4f-selected-session');selected.append(el('small',selectedSessionLabel),btn('All devices',()=>{selectedSession='';selectedSessionLabel='';if(historySelect)historySelect('all');else draw()}));list.append(selected)}
      for(const x of filtered){
        const row=el('div',null,'p4f-account-event'),body=el('div');
        body.append(el('strong',x.action||'Account activity'),el('small',precise(ms(x.createdAt))+' IST'));
        if(x.context)body.append(el('small',x.context));
        const device=sessionSources.presence.get(x.session)||[...sessionSources.auth.values()].find(v=>v.kind==='sign-in'&&v.session===x.session);
        if(device&&!selectedSession)body.append(el('small',[device.device,device.browser,device.os].filter(Boolean).join(' · ')));
        row.append(icon(x.kind==='resource'?'book':x.kind==='navigation'?'eye':'check'),body);list.append(row)
      }
      if(!filtered.length)list.append(el('p',more?'No matching records in the loaded history. Load older records.':'No matching account events recorded.','p4f-empty'));
      status.textContent=all.length&&more?filtered.length+' matching records loaded':'';moreButton.hidden=!more;moreButton.disabled=loading;
    }
    async function loadOlder(){
      if(!available()||loading||!cursor||!more)return;
      loading=true;moreButton.disabled=true;
      try{const snap=await fs.getDocsFromServer(query(cursor));if(available())accept(snap,false)}
      catch(e){if(available())status.textContent='Unable to load older account records. Retry.'}
      finally{loading=false;moreButton.disabled=false}
    }
    function start(){
      if(started||!available())return;started=true;
      try{
        if(fs.onSnapshot)unsub.push(fs.onSnapshot(query(),{includeMetadataChanges:true},snap=>{if(available()&&!snap.metadata?.fromCache&&!snap.metadata?.hasPendingWrites)accept(snap,true)},e=>{if(available())status.textContent=errorText(e)}));
        else fs.getDocsFromServer(query()).then(snap=>{if(available())accept(snap,true)}).catch(e=>{if(available())status.textContent=errorText(e)});
      }catch(e){status.textContent=errorText(e)}
    }
    if(fs.onSnapshot)unsub.push(fs.onSnapshot(fs.doc(db,scope,uid),{includeMetadataChanges:true},snap=>{if(available()&&snap.exists()&&!snap.metadata?.fromCache&&!snap.metadata?.hasPendingWrites)showProfile(snap.data())},()=>{}));
    if(typeof MutationObserver!=='undefined'){
      const observer=new MutationObserver(()=>{if(!available()){unsub.forEach(fn=>fn());sessionStops.splice(0).forEach(fn=>fn());if(sessionTimer)g.clearInterval(sessionTimer);observer.disconnect()}});
      observer.observe(document.body,{childList:true,subtree:true});
    }
    return {node:sessionsCard,activityNode:eventCard,
      restore:()=>{if(learningPanel){if(sessionsCard.parentNode!==parking)parking.append(sessionsCard);if(eventCard.parentNode!==parking)parking.append(eventCard)}},
      bindSelector:fn=>{historySelect=fn},
      clearSession:()=>{selectedSession='';selectedSessionLabel=''},
      setRange:range=>{eventRange=range;draw()},
      isDeviceFiltered:()=>!!selectedSession};
  }
  async function directory(root,{fs,db,uid,profile={},role,selectedUid='',isCurrent=()=>root.isConnected}){
    root.classList.add('p4f-history','p4f-activity-directory');
    if(role==='admin')root.classList.add('p4f-admin-user-directory');

    const rosterRef=t=>fs.collection(db,'teachingAssignments',t,'students');
    const valid=()=>isCurrent()&&root.isConnected;
    let mode=role==='admin'||role==='teacher'?'students':'mine',revision=0;
    const tabs=el('div',null,'p4f-history-tabs p4f-directory-tabs'),content=el('div',null,'p4f-history-content');
    root.replaceChildren(tabs,content);
    const nav=role==='admin'?[['students','Students','users'],['teachers','Teachers','cap'],['schools','Schools','book']]:role==='teacher'?[['students','My students','users'],['mine','My activity','clock']]:[];
    if(!nav.length)tabs.hidden=true;
    function listPeople(items,rev){
      if(!valid()||revision!==rev)return;
      content.replaceChildren();
      const list=el('div',null,'p4f-person-list'),info=el('small'),head=el('div',null,'activityColumns');
      let selected=items.some(x=>x.uid===selectedUid)?selectedUid:null,sort='name',direction=1,selectionRevision=0,directoryScroll=window.scrollY;const checked=new Set();
      const admin=role==='admin',matches=peopleFilters(content,items,()=>{selected=null;drawPeople()},{admin,onSort:(key,dir)=>{sort=key;direction=dir;drawPeople()}});
      const foundAccounts=()=>items.filter(matches).sort((a,b)=>compareAccounts(a,b,sort,direction));
      const toolbar=el('div',null,'activityExportBar');toolbar.append(info);
      const exportButton=btn('',()=>exportCsv(mode,[['Name','Grade','Board','Status',...(admin?['Registered (IST)']:[])],...foundAccounts().filter(x=>!checked.size||checked.has(x.uid)).map(x=>[x.name,x.grade,x.board,x.status,...(admin?[registeredTime(x.createdAt)?new Date(registeredTime(x.createdAt)).toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'medium',timeZone:tz}):'']:[])])]),'download');
      exportButton.title='Download users (CSV)';exportButton.setAttribute('aria-label',exportButton.title);
      const listTools=el('div',null,'p4f-user-header-tools p4f-user-list-tools');
      if(admin)listTools.append(matches.searchButton,exportButton);else{content.querySelector('.activityCompactFilters').append(exportButton);content.append(toolbar)}
      content.append(head,list);const directoryNodes=[...content.childNodes];
      function mountListTools(){
        if(!admin||listTools.isConnected)return;
        const menu=document.getElementById('p4fDashboardToggle'),header=menu?.parentElement;
        if(header){
          header.insertBefore(listTools,document.getElementById('p4fWorkspaceDisplay')||menu);
          const observer=new MutationObserver(()=>{if(!valid()||revision!==rev||!list.isConnected||root.classList.contains('has-selection')){listTools.remove();observer.disconnect()}});
          observer.observe(document.body,{childList:true,subtree:true});
        }else content.prepend(listTools);
      }
      function drawPeople(){
        const token=++selectionRevision;if(admin&&!selected)mountListTools();if(matches.sortSelect)matches.sortSelect.value=sort+':'+direction;head.replaceChildren();list.replaceChildren();const all=el('input');all.type='checkbox';all.setAttribute('aria-label','Select all visible users');all.checked=items.filter(matches).length>0&&items.filter(matches).every(x=>checked.has(x.uid));all.onchange=()=>{items.filter(matches).forEach(x=>all.checked?checked.add(x.uid):checked.delete(x.uid));drawPeople()};head.append(all);
        for(const key of ['name','grade','board','status']){const button=btn(key[0].toUpperCase()+key.slice(1)+(sort===key?(direction===1?' ↑':' ↓'):' ↕'),()=>{direction=sort===key?-direction:1;sort=key;drawPeople()});head.append(button)}if(!admin)head.append(el('span','Activity'));
        const found=foundAccounts();
        if(!admin)info.textContent=found.length+' of '+items.length+' '+(mode==='teachers'?'teachers':mode==='schools'?'schools':'students');
        if(!found.length)list.append(el('p',items.length?'No matching accounts.':role==='teacher'?'No students assigned.':'No accounts found.','p4f-empty'));
        for(const x of found){
          const wrap=el('div',null,'activityUser'),button=btn('',()=>{directoryScroll=window.scrollY;selected=selected===x.uid?null:x.uid;drawPeople()});
          button.className='activityUserRow';button.setAttribute('aria-expanded',String(selected===x.uid));
          const identity=el('span',null,'activityIdentity');identity.append(avatar(x),el('strong',x.name||'Unnamed'));const status=el('span',x.status?x.status[0].toUpperCase()+x.status.slice(1):'—','activityStatus');status.dataset.status=x.status||'';button.replaceChildren(identity,el('span',x.grade||'—','activityGrade'),el('span',String(x.board||'—').replace('CBSE with IIT Foundation','CBSE + IIT')),status,...(admin?[]:[icon('chart')]));const check=el('input');check.type='checkbox';check.checked=checked.has(x.uid);check.setAttribute('aria-label','Select '+x.name);check.onchange=()=>{check.checked?checked.add(x.uid):checked.delete(x.uid);drawPeople()};wrap.append(check,button);list.append(wrap);
          if(selected===x.uid){
            selectedUid='';listTools.remove();root.classList.add('has-selection');
            const pane=el('div',null,'activityInline'),access=el('div',null,'p4f-user-access'),identity=person(x,{academic:!admin||mode==='schools',interactive:!admin});
            if(x.email)identity.children[1].append(el('small',x.email));
            const options={fs,db,uid:x.uid,hideIdentity:true,canModerate:role==='admin',unifiedSessions:role==='admin',externalRecycle:role==='admin',actorUid:uid,profile:{...x,role:mode==='teachers'?'teacher':mode==='schools'?'school':'student'},isCurrent:()=>valid()&&revision===rev&&selectionRevision===token&&selected===x.uid&&identity.isConnected};
            let dirty=false,editing=false,saving=false,loadingEditor=false,editorRevision=0,profileTabKey='profile',latestProfile=x;const back=btn('',async()=>{if(saving)return;if(dirty&&!await window.P4FUI.confirm('Discard unsaved profile changes?'))return;if(!options.isCurrent())return;selected=null;selectedUid='';root.classList.remove('has-selection');tools.remove();content.replaceChildren(...directoryNodes);drawPeople();window.scrollTo(0,directoryScroll);if(role==='admin')fs.getDocsFromServer(fs.collection(db,mode==='schools'?'schools':'users')).then(snap=>{if(!valid()||revision!==rev||selected)return;items.splice(0,items.length,...entries(snap).filter(p=>mode==='schools'||p.role===(mode==='teachers'?'teacher':'student')));drawPeople()}).catch(()=>{})},'back'),refresh=btn('',async()=>{if(saving)return;if(dirty&&!await window.P4FUI.confirm('Discard unsaved profile changes?'))return;if(!options.isCurrent())return;selectedUid=x.uid;show()},'refresh');
            back.title=role==='admin'?'Back to User Management':'Back to '+mode;back.setAttribute('aria-label',back.title);refresh.title='Refresh user';refresh.setAttribute('aria-label',refresh.title);
            const tools=el('div',null,'p4f-user-header-tools');back.dataset.p4fUserDetailBack='true';back.hidden=true;back.style.setProperty('display','none','important');tools.append(back,refresh);
            const recycle=btn('',()=>openRecycle(),'trash');recycle.title='Recycle Bin';recycle.setAttribute('aria-label','Recycle Bin');if(role==='admin'&&mode!=='schools')tools.append(recycle);
            const deactivate=btn('',async()=>{
              if(saving||!options.isCurrent()||!['active','disabled'].includes(latestProfile.status))return;
              const next=latestProfile.status==='disabled'?'active':'disabled';
              if(!await window.P4FUI.confirm(next==='disabled'?'Deactivate this entire account? Protected access will be blocked; existing authentication tokens may remain until refreshed.':'Reactivate this account and restore access subject to its subscription?'))return;
              if(dirty&&!await window.P4FUI.confirm('Discard unsaved profile changes?'))return;
              if(!options.isCurrent())return;
              deactivate.disabled=true;
              try{await fs.updateDoc(fs.doc(db,mode==='schools'?'schools':'users',x.uid),{status:next});if(options.isCurrent()){dirty=false;selectedUid=x.uid;show()}}
              catch(e){if(options.isCurrent()){await window.P4FUI.alert('Unable to change account status. '+errorText(e));syncDeactivate(latestProfile)}}
            },'shield');
            function syncDeactivate(p){latestProfile=p;const disabled=p.status==='disabled';deactivate.title=disabled?'Reactivate account':'Deactivate account';deactivate.setAttribute('aria-label',deactivate.title);deactivate.dataset.accountStatus=p.status||'';deactivate.children[0].innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 21 6v6c0 5-4 8-9 10-5-2-9-5-9-10V6l9-4Z"/>'+ (disabled?'<path d="m8 12 3 3 5-6"/>':'<path d="m8 8 8 8"/>')+'</svg>';deactivate.disabled=!['active','disabled'].includes(p.status)}
            syncDeactivate(x);
            const download=btn('',async()=>{
              if(!options.isCurrent())return;
              download.disabled=true;download.setAttribute('aria-busy','true');
              try{const report=await userReport({fs,db,uid:x.uid,scope:mode==='schools'?'schools':'users',isCurrent:options.isCurrent});if(report&&options.isCurrent()){exportCsv(report.filename,report.rows);if(report.partial)await window.P4FUI.alert('Report downloaded. Some sections were unavailable and are marked in the CSV.')}}
              catch(e){if(options.isCurrent())await window.P4FUI.alert('Unable to download user report. '+errorText(e))}
              finally{download.disabled=false;download.removeAttribute('aria-busy')}
            },'download');download.title='Download user report (CSV)';download.setAttribute('aria-label',download.title);
            if(role==='admin')tools.append(deactivate,download);
            function openRecycle(){
              if(!options.isCurrent())return;
              const dialog=el('dialog',null,'p4f-recycle-dialog'),body=el('div',null,'activityInline'),heading=el('div',null,'p4f-recycle-heading');
              const close=btn('Close',()=>dialog.close(),'back');heading.append(el('strong','Recycle Bin'),close);dialog.append(heading,body);document.body.append(dialog);
              dialog.addEventListener('close',()=>{dialog.remove();if(options.isCurrent())void render(pane,options)},{once:true});
              dialog.showModal();void render(body,{...options,sessionLedger:null,view:'recycle',isCurrent:()=>dialog.isConnected&&options.isCurrent()});
            }
            tools.style.cssText='display:flex;align-items:center;gap:3px;order:2;flex:0 0 auto';const commonBack=document.getElementById('p4fSectionBack');if(commonBack)commonBack.hidden=false;
            const menuButton=document.getElementById('p4fDashboardToggle'),header=menuButton?.parentElement;
            document.querySelectorAll('.p4f-user-header-tools').forEach(n=>n.remove());
            content.replaceChildren(identity);
            if(header){header.insertBefore(tools,document.getElementById('p4fWorkspaceDisplay')||menuButton);const observer=new MutationObserver(()=>{if(!options.isCurrent()){tools.remove();observer.disconnect()}});observer.observe(document.body,{childList:true,subtree:true});}
            else content.prepend(tools);
            const profileActions=el('div',null,'p4f-profile-summary-actions');
            let topSave=null,editorSave=null,modify=null,cancel=null;
            function syncEdit(){
              const panel=access.closest('.p4f-account-profile-panel');
              if(panel)panel.dataset.editing=String(editing);
              access.hidden=!editing;access.inert=saving;
              if(modify)modify.hidden=editing;
              if(cancel){cancel.hidden=!editing;cancel.disabled=saving}
              if(topSave){topSave.hidden=!editing||profileTabKey!=='profile';topSave.disabled=!editing||loadingEditor||saving||!editorSave;topSave.setAttribute('aria-busy',String(saving))}
            }
            function closeEditor(){++editorRevision;editing=false;dirty=false;loadingEditor=false;editorSave=null;access.replaceChildren();syncEdit()}
            async function openEditor(){
              if(editing||!options.isCurrent())return;
              const revEditor=++editorRevision;editing=true;dirty=false;loadingEditor=true;access.replaceChildren(el('small','Loading profile…'));syncEdit();
              try{
                const controls=await window.p4fAccountControls?.(x.uid);
                if(!options.isCurrent()||!editing||revEditor!==editorRevision)return;
                if(!controls)throw Error('Account controls unavailable.');
                controls.hidden=false;access.replaceChildren(controls);editorSave=controls.querySelector('[data-p4f-profile-save]');
                if(!editorSave)throw Error('Profile save unavailable.');
                editorSave.parentElement.style.display='none';
                if(topSave&&header)topSave.replaceChildren(...Array.from(editorSave.childNodes).map(n=>n.cloneNode(true)));
                const changed=()=>{if(editing)dirty=true};
                controls.addEventListener('change',changed);controls.addEventListener('input',changed);controls.addEventListener('click',e=>{if(e.target.closest('button[aria-pressed]'))changed()});
                controls.addEventListener('p4f-profile-saved',()=>{if(!options.isCurrent())return;closeEditor();selectedUid=x.uid;void show()});
              }catch(e){if(options.isCurrent()&&editing&&revEditor===editorRevision){editorSave=null;access.replaceChildren(el('small',errorText(e),'p4f-history-error'))}}
              finally{if(options.isCurrent()&&revEditor===editorRevision){loadingEditor=false;syncEdit()}}
            }
            if(role==='admin'&&mode!=='schools'){
              access.hidden=true;
              modify=btn('Modify',openEditor,'edit');modify.className='p4f-profile-modify';
              cancel=btn('Cancel',async()=>{if(saving)return;if(dirty&&!await g.P4FUI.confirm('Discard unsaved profile changes?'))return;if(options.isCurrent())closeEditor()});cancel.className='p4f-profile-cancel';cancel.hidden=true;
              profileActions.append(modify,cancel);
              topSave=btn(header?'':'Save',async()=>{if(!editing||saving||!editorSave||!options.isCurrent())return;saving=true;syncEdit();try{await editorSave.onclick()}finally{saving=false;if(options.isCurrent())syncEdit()}},'check');
              topSave.title='Save profile';topSave.setAttribute('aria-label','Save profile');topSave.classList.add('p4f-profile-save');
              if(header)tools.insertBefore(topSave,recycle.parentNode===tools?recycle:null);else profileActions.append(topSave);
              syncEdit();
            }
            else if(x.status)identity.children[1].append(el('small','Status: '+x.status));
            if(role==='admin'){
              // Keep the private view outside the learning renderer, which redraws its own root.
              const privatePane=el('div',null,'p4f-account-activity');
              content.append(privatePane);
              options.sessionLedger=accountActivity(privatePane,{...options,compact:true,identityPanel:identity,accessPanel:mode==='schools'?null:access,learningPanel:pane,profileActions:mode==='schools'?null:profileActions,onTab:key=>{profileTabKey=key;syncEdit()},scope:mode==='schools'?'schools':'users',navigate:async target=>{if(saving)return;if(dirty&&!await window.P4FUI.confirm('Discard unsaved profile changes?'))return;if(!options.isCurrent())return;selectedUid=target;mode='students';show()},onProfile:p=>{
                syncDeactivate(p);const updated=person({...p,uid:x.uid},{academic:mode==='schools',interactive:false});
                if(p.email)updated.children[1].append(el('small',p.email));
                if(mode==='schools'&&p.status)updated.children[1].append(el('small','Status: '+p.status));
                identity.replaceChildren(...updated.childNodes);
              }});
            }else content.append(pane);
            if(mode!=='schools'||role==='admin')render(pane,options);return;
          }
        }
      }drawPeople();
    }
    async function show(){
      const rev=++revision;document.querySelectorAll('.p4f-user-list-tools').forEach(n=>n.remove());root.classList.remove('has-selection');tabs.replaceChildren();
      for(const [key,title,symbol] of nav){const b=btn(title,()=>{mode=key;show()},symbol);b.setAttribute('aria-pressed',String(mode===key));tabs.append(b)}
      content.replaceChildren(el('p','Loading…','p4f-empty'));
      try{
        if(mode==='mine'){const pane=el('div');content.replaceChildren(pane);return render(pane,{fs,db,uid,profile:{...profile,role},hideIdentity:role==='student',view:role==='student'?'timeline':'combined',isCurrent:()=>valid()&&revision===rev&&pane.isConnected})}
        if(role==='teacher'){
          // Teachers NEVER query the global account directory.
          const students=entries(await fs.getDocsFromServer(rosterRef(uid)));
          if(valid()&&revision===rev)listPeople(students,rev);return;
        }
        if(role!=='admin')return;
        if(mode==='schools'){const schools=entries(await fs.getDocsFromServer(fs.collection(db,'schools')));if(valid()&&revision===rev)listPeople(schools,rev);return}
        const users=entries(await fs.getDocsFromServer(fs.collection(db,'users')));
        if(selectedUid){const target=users.find(x=>x.uid===selectedUid);if(target){mode=target.role==='teacher'?'teachers':'students';for(const b of tabs.children)b.setAttribute('aria-pressed',String(b.textContent.trim()===(mode==='teachers'?'Teachers':'Students')))}}if(valid()&&revision===rev)listPeople(users.filter(x=>x.role===(mode==='teachers'?'teacher':'student')),rev);
      }catch(e){if(valid()&&revision===rev)content.replaceChildren(el('p',errorText(e),'p4f-history-error'),btn('Retry',show,'refresh'))}
    }await show();
  }
  async function assignments(root,{fs,db,role,teacherUid='',isCurrent=()=>root.isConnected}){
    root.classList.add('p4f-history','p4f-assignments');
    if(role!=='admin'){root.replaceChildren(el('p','Only administrators can manage assignments.'));return}
    const valid=()=>root.isConnected&&isCurrent(),rosterRef=t=>fs.collection(db,'teachingAssignments',t,'students');
    const title=el('h2','Student–Teacher Assignments'),body=el('div',null,'p4f-assignment-body');
    root.replaceChildren(title,el('p','Assign students to control which student histories each teacher can access.','p4f-muted'),body);
    try{
      const users=entries(await fs.getDocsFromServer(fs.collection(db,'users')));if(!valid())return;
      const teachers=users.filter(x=>x.role==='teacher'&&x.status==='active'),students=users.filter(x=>x.role==='student'&&x.status==='active'),byId=new Map(users.map(x=>[x.uid,x]));
      const teacher=pick('Teacher',[['','Choose a teacher'],...teachers.map(x=>[x.uid,[x.name,profileMeta(x),x.email].filter(Boolean).join(' · ')])]),roster=el('div',null,'p4f-assignment-roster');
      body.append(teacher.wrap,roster);teacher.select.value=teachers.some(x=>x.uid===teacherUid)?teacherUid:'';
      let rev=0;
      async function load(message=''){
        const currentTeacher=teacher.select.value,revision=++rev,active=()=>valid()&&revision===rev&&teacher.select.value===currentTeacher;
        roster.replaceChildren();
        if(!currentTeacher){roster.append(el('p',teachers.length?'Choose a teacher to manage their students.':'No active teachers available.','p4f-empty'));return}
        roster.append(el('p','Loading assigned students…','p4f-empty'));
        try{
          const assigned=entries(await fs.getDocsFromServer(rosterRef(currentTeacher)));if(!active())return;
          const ids=new Set(assigned.map(x=>x.uid)),available=students.filter(x=>!ids.has(x.uid)),members=assigned.map(x=>byId.get(x.uid)||x);
          const header=el('div',null,'p4f-assignment-header');header.append(person(teachers.find(t=>t.uid===currentTeacher)),el('strong',assigned.length+' assigned','p4f-repeat'));
          const tabs=el('div',null,'p4f-history-tabs'),filters=el('div',null,'p4f-assignment-filters'),toolbar=el('div',null,'p4f-roster-toolbar'),list=el('div',null,'p4f-roster-list'),status=el('p',message,'p4f-muted');status.setAttribute('role','status');
          roster.replaceChildren(header,tabs,filters,toolbar,list,status);
          let mode='available',selected=new Set(),busy=false;
          const matches=peopleFilters(filters,[...available,...members],()=>draw());
          const visible=()=> (mode==='available'?available:members).filter(matches),action=btn('Assign selected',save,'users');
          action.className='p4f-primary';
          const selectAll=btn('Select all shown',()=>{const found=visible();if(found.length&&found.every(x=>selected.has(x.uid)))found.forEach(x=>selected.delete(x.uid));else found.forEach(x=>selected.add(x.uid));draw()},'check');
          async function save(){
            if(!active()||busy||!selected.size)return;
            const remove=mode==='assigned',targets=[...(remove?members:available)].filter(x=>selected.has(x.uid));
            if(!targets.length||remove&&!await window.P4FUI.confirm('Remove '+targets.length+' selected student assignments? Their records will not be deleted.'))return;if(!active()||busy)return;
            busy=true;teacher.select.disabled=true;status.textContent='Saving changes…';draw();
            let saved=0;
            try{
              // Each assignment validates both account documents in rules. Keep batches within the 20-access limit.
              for(let i=0;i<targets.length;i+=8){
                const batch=fs.writeBatch(db),chunk=targets.slice(i,i+8);
                for(const x of chunk){const ref=fs.doc(rosterRef(currentTeacher),x.uid);if(remove)batch.delete(ref);else batch.set(ref,{name:String(x.name||'Unnamed student').slice(0,100),board:String(x.board||'').slice(0,100),grade:String(x.grade||'').slice(0,20),assignedAt:fs.serverTimestamp()})}
                await batch.commit();saved+=chunk.length;
              }
              if(active())await load(saved+' student'+(saved===1?'':'s')+(remove?' removed.':' assigned.'));
            }catch(e){if(active())await load((saved?saved+' changes saved. ':'')+errorText(e))}
            finally{if(valid())teacher.select.disabled=false}
          }
          function draw(){
            if(!active())return;
            tabs.replaceChildren();for(const [v,t] of [['available','Available ('+available.length+')'],['assigned','Assigned ('+members.length+')']]){const b=btn(t,()=>{mode=v;selected.clear();draw()});b.disabled=busy;b.setAttribute('aria-pressed',String(mode===v));tabs.append(b)}
            const found=visible();toolbar.replaceChildren(selectAll,el('small',selected.size+' selected'),action);
            selectAll.disabled=busy||!found.length;action.disabled=busy||!selected.size;action.replaceChildren(icon(mode==='available'?'users':'check'),el('span',mode==='available'?'Assign selected':'Remove selected'));
            list.replaceChildren();if(!found.length)list.append(el('p','No matching students.','p4f-empty'));
            for(const x of found){
              const row=el('label',null,'p4f-roster-row'),check=el('input');check.type='checkbox';check.checked=selected.has(x.uid);check.disabled=busy;check.setAttribute('aria-label','Select '+(x.name||'student'));
              check.onchange=()=>{if(check.checked)selected.add(x.uid);else selected.delete(x.uid);draw()};row.append(check,person(x));list.append(row);
            }
          }draw();
        }catch(e){if(active())roster.replaceChildren(el('p',errorText(e),'p4f-history-error'),btn('Retry',()=>load(),'refresh'))}
      }
      teacher.select.onchange=()=>load();await load();
    }catch(e){if(valid())body.replaceChildren(el('p',errorText(e),'p4f-history-error'))}
  }
  function notifications(root,items,uid){
    const key='p4f-admin-notifications:'+uid;let seen=new Set();try{seen=new Set(JSON.parse(localStorage.getItem(key)||'[]'))}catch{}
    let filter='all';const id=x=>x.kind+'|'+x.uid+'|'+x.time;
    const hydrate=()=>{for(const k of g.p4fTools?.legacyReadKeys?.(uid)||[])seen.add(k)};
    const save=keys=>{try{localStorage.setItem(key,JSON.stringify([...seen].slice(-1500)))}catch{}g.p4fTools?.legacyMarkRead?.(uid,keys||[])};
    root.p4fRefreshNotices=()=>{hydrate();draw()};
    root.p4fMarkAllRead=()=>{const keys=items.map(id);keys.forEach(k=>seen.add(k));save(keys);draw()};
    hydrate();
    function draw(){
      root.replaceChildren();root.classList.add('p4f-history','adminNoticeList');
      const unread=items.filter(x=>!seen.has(id(x))).length;
      root.dataset.unreadCount=String(unread);
      const header=root.closest('.panel')?.querySelector('.panel-header');
      let mark=header?.querySelector('.noticeMarkAll');
      if(!mark){mark=btn('',()=>{},'check');mark.className='noticeMarkAll';mark.title='Mark all read';mark.setAttribute('aria-label','Mark all read');mark.replaceChildren(icon('check'));if(header)header.append(mark);}
      mark.disabled=!unread;mark.onclick=root.p4fMarkAllRead;
      const tabs=el('div',null,'p4f-history-tabs noticeTabs');
      for(const [v,t,s] of [['all','All','list'],['unread','Unread','clock'],['registration','Registrations','users'],['request','Requests','file']]){
        const b=btn(t,()=>{filter=v;draw()},s);b.setAttribute('aria-pressed',String(v===filter));if(v==='unread'&&unread)b.append(el('span',String(unread),'noticeCount'));tabs.append(b);
      }
      if(!header)tabs.append(mark);root.append(tabs);
      const list=items.filter(x=>filter==='all'||filter==='unread'&&!seen.has(id(x))||x.kind===filter).sort((a,b)=>b.time-a.time);
      for(const x of list){
        const fresh=!seen.has(id(x)),row=el('article',null,'p4f-notice'+(fresh?' p4f-unread':'')),title=el('div',null,'noticeBody');
        const parts=String(x.title||'').split(' · '),tag=parts.length>1?parts.pop():'',name=parts.join(' · ');
        const line=el('div',null,'noticeName');line.append(el('strong',name));
        if(tag){const badge=el('span',tag.replace(/^./,s=>s.toUpperCase()),'noticeTag');badge.dataset.kind=tag.toLowerCase();line.append(badge)}
        title.append(line,el('small',(x.kind==='registration'?'Registration':'Curriculum request')+' · '+date(x.time)));
        const symbol=el('span',null,'p4f-notice-symbol');symbol.append(icon(x.kind==='registration'?'users':'file'));row.append(symbol,title);if(x.uid){title.tabIndex=0;title.setAttribute('role','button');title.onclick=()=>{if(fresh){seen.add(id(x));save([id(x)]);draw()}window.p4fTools?.openUser(x.uid)};title.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();title.click()}}}
        if(fresh){const read=btn('',()=>{seen.add(id(x));save([id(x)]);draw()},'check');read.className='noticeRead';read.title='Mark read';read.setAttribute('aria-label','Mark read');row.append(read)}
        root.append(row);
      }
      if(!list.length)root.append(el('p',filter==='unread'?'All caught up. No unread notifications.':'No notifications here.','p4f-empty'));
      g.dispatchEvent(new Event('p4f-legacy-notices'));
    }draw();
  }
  g.P4FAdminActivity={render,notifications,directory,assignments,accountActivity};
})(globalThis);


;(()=>{const s=document.createElement('style');s.textContent=`
html body .activityCompactFilters{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1fr) 36px 36px!important;gap:5px!important;align-items:center!important;margin:4px 0!important}
html body .activityCompactFilters .activityFieldLabel{display:none!important}
html body .activityCompactFilters .p4f-activity-field{min-width:0!important;margin:0!important;padding:0!important}
html body .activityCompactFilters select,html body .activityCompactFilters button{height:36px!important;min-height:36px!important;width:100%!important;margin:0!important;padding:4px!important;font-size:12px!important}
html body .activityCompactFilters button{display:grid!important;place-items:center!important}
html body .activityCompactFilters + .p4f-search[hidden]{display:none!important}
html body .activityCompactFilters ~ .activityExportBar{min-height:0!important;padding:0!important;margin:4px 0!important}
`;document.head.append(s)})();
;(()=>{const st=document.createElement('style');st.textContent='html body>header .p4f-user-header-tools{display:flex!important;align-items:center;gap:2px;order:4!important;flex:0 0 auto!important}html body>header .p4f-user-header-tools button{display:grid!important;place-items:center;width:32px!important;height:36px!important;padding:4px!important;margin:0!important;background:transparent!important;color:white!important;border:0!important;box-shadow:none!important}html body>header .p4f-user-header-tools svg{width:20px!important;height:20px!important}html body>header .p4f-user-header-tools .p4f-icon{display:grid;place-items:center}html body .p4f-user-access{padding:4px 0;margin:0;min-width:0}html body .p4f-history .activityInline{margin:0!important;padding:0!important;gap:5px!important}';document.head.append(st)})();


