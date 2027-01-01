/* Shared account UI. Curriculum requests never write the approved profile. */
(function(global){
'use strict';
const boards=['CBSE','AP State','CBSE with IIT Foundation','CISCE Cambridge','CISCE Cambridge with IIT Foundation','AP State with IIT Foundation','ICSE with IIT Foundation','Cambridge with IIT Foundation','ICSE','State Board'];
const grades=Array.from({length:12},(_,i)=>String(i+1));
const avatars=Object.freeze(Object.fromEntries(['default','atom','rocket','book','star','planet','bulb','robot','leaf','astronaut','scientist','owl','fox','panda','cat','tiger','dolphin','butterfly','telescope','magnet'].map(key=>[key,key])));
const e=(tag,t,cls)=>{const n=document.createElement(tag);if(t!==undefined)n.textContent=t;if(cls)n.className=cls;return n};
const button=(t,fn,cls)=>{const b=e('button',t,cls);b.type='button';b.onclick=fn;return b};
const iconPaths={profile:'M20 21v-2a7 7 0 0 0-14 0v2 M17 7a5 5 0 1 1-10 0 5 5 0 0 1 10 0',settings:'M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2 M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0',logout:'M9 4H4v16h5m5-12 4 4-4 4m-6-4h12',appearance:'M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11z',sync:'M20 7a9 9 0 0 0-15 2M20 3v5h-5M4 17a9 9 0 0 0 15-2M4 21v-5h5',book:'M12 5v16M12 5Q7 1 2 4v15q5-3 10 2 5-5 10-2V4q-5-3-10 1',shield:'M12 2l8 4v6c0 5-4 8-8 10-4-2-8-5-8-10V6z M8 12l3 3 5-6',id:'M3 5h18v14H3z M6 10h4m-2 4h4m2-5h4m-4 4h4',link:'M10 8l3-3a5 5 0 0 1 7 7l-3 3M14 16l-3 3a5 5 0 0 1-7-7l3-3M8 16l8-8',wallet:'M3 6h18v13H3z M3 10h18M7 15h4',camera:'M3 6h4l2-3h6l2 3h4v15H3z M16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0'};
function icon(key){const n=e('span',undefined,'p4fa-icon');n.setAttribute('aria-hidden','true');if(global.P4FUI?.artKind?.(key)){n.append(key==='logout'?global.P4FUI.headerIcon(key):global.P4FUI.icon(key));return n;}const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('width','24');svg.setAttribute('height','24');svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','1.8');svg.setAttribute('stroke-linecap','round');svg.setAttribute('stroke-linejoin','round');const path=document.createElementNS(svg.namespaceURI,'path');path.setAttribute('d',iconPaths[key]||iconPaths.profile);svg.append(path);n.append(svg);return n}
// Small, individually drawn violet-white relief symbols, inspired by the
// dashboard's own section icon style. No external images or emoji are needed.
const accountGlyphs={
 profile:'<path d="M5 27v-3c0-6 5-10 11-10s11 4 11 10v3H5Z" fill="url(#G)" stroke="#5421a0" stroke-width="1.2"/><circle cx="16" cy="9" r="6" fill="url(#G)" stroke="#5421a0" stroke-width="1.2"/><path d="M12 7q2-3 5-2M9 23q1-4 5-5" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round"/>',
 book:'<path d="M3 6q7-3 13 2v20q-6-5-13-2Z" fill="url(#L)" stroke="#6d28d9" stroke-width="1.4"/><path d="M29 6q-7-3-13 2v20q6-5 13-2Z" fill="url(#G)" stroke="#5421a0" stroke-width="1.4"/><path d="M16 8v20M7 11l5 1m-5 4 5 1m-5 4 5 1" stroke="#7334c8" stroke-width="1.5" stroke-linecap="round"/><path d="m20 12 5-1m-5 6 5-1m-5 6 5-1" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/>',
 shield:'<path d="M16 3 28 8v8c0 7-5 11-12 14C9 27 4 23 4 16V8Z" fill="url(#G)" stroke="#5421a0" stroke-width="1.4"/><path d="M7 10l9-4 9 4" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/><path d="m10 16 4 4 8-9" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>',
 id:'<rect x="3" y="6" width="26" height="21" rx="4" fill="#4c1d95"/><rect x="3" y="4" width="26" height="21" rx="4" fill="url(#G)" stroke="#5421a0" stroke-width="1.2"/><rect x="6.5" y="8" width="10" height="13" rx="2.2" fill="url(#L)"/><circle cx="11.5" cy="12" r="2.4" fill="#7138c9"/><path d="M8 19v-1c0-4 7-4 7 0v1Z" fill="#7138c9"/><path d="M20 10h5m-5 5h5m-5 5h3" stroke="#fff" stroke-width="1.7" stroke-linecap="round"/>',
 settings:'<path d="M13 2h6l1.2 4 3.2 1.8 4-1 3 5.2-3 3v3.7l3 3-3 5.2-4-1-3.2 1.8-1.2 4h-6l-1.2-4-3.2-1.8-4 1-3-5.2 3-3v-3.7l-3-3 3-5.2 4 1L11.8 6Z" transform="translate(2 1) scale(.875)" fill="url(#G)" stroke="#5421a0" stroke-width="1.2"/><circle cx="16" cy="16" r="6.8" fill="url(#L)" stroke="#5421a0" stroke-width="1.5"/><circle cx="16" cy="16" r="3.4" fill="#7138c9"/><path d="M9 9l3-2" stroke="#fff" stroke-width="1.7" stroke-linecap="round"/>',
 link:'<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="m13 10 4-4a6.5 6.5 0 0 1 9 9l-4 4m-3 3-4 4a6.5 6.5 0 0 1-9-9l4-4m1 8 10-10" stroke="#4c1d95" stroke-width="5.2" transform="translate(0 1)"/><path d="m13 10 4-4a6.5 6.5 0 0 1 9 9l-4 4m-3 3-4 4a6.5 6.5 0 0 1-9-9l4-4m1 8 10-10" stroke="url(#G)" stroke-width="4.5"/><path d="m19 6 2-1M6 19l2-2" stroke="#fff" stroke-width="1.3"/></g>',
 wallet:'<rect x="3" y="7" width="26" height="21" rx="4" fill="#4c1d95"/><rect x="3" y="5" width="26" height="21" rx="4" fill="url(#G)" stroke="#5421a0" stroke-width="1.2"/><path d="M4 11h24v5H4Z" fill="url(#L)"/><rect x="7" y="20" width="7" height="2.5" rx="1.2" fill="#fff"/><circle cx="25" cy="21" r="1.4" fill="#fff"/><path d="M6 8h16" stroke="#fff" stroke-width="1.2" stroke-linecap="round"/>'
};
let iconSerial=0;
function accountIcon(key){
 if(global.P4FUI?.artKind?.(key)){const n=e('span',undefined,'p4fa-icon p4fa-art-icon');n.setAttribute('aria-hidden','true');n.append(global.P4FUI.icon(key==='book'?'Academic details':key));return n;}
 const art=accountGlyphs[key];if(!art)return icon(key);
 const n=e('span',undefined,'p4fa-icon p4fa-art-icon'),svg=document.createElementNS('http://www.w3.org/2000/svg','svg'),id='p4faGlyph'+(++iconSerial);
 n.setAttribute('aria-hidden','true');svg.setAttribute('viewBox','0 0 32 32');svg.setAttribute('width','32');svg.setAttribute('height','32');svg.setAttribute('aria-hidden','true');
 svg.innerHTML='<defs><linearGradient id="'+id+'G" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#b98bff"/><stop offset=".48" stop-color="#8b4ce5"/><stop offset="1" stop-color="#5421aa"/></linearGradient><linearGradient id="'+id+'L" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#ddd0ff"/></linearGradient></defs>'+art.replaceAll('#G','#'+id+'G').replaceAll('#L','#'+id+'L');
 n.append(svg);return n;
}
function row(label,detail,key,fn){const b=button('',fn,'p4fa-row'),info=e('span',undefined,'p4fa-row-info');info.append(e('strong',label));if(detail)info.append(e('small',detail));b.append(icon(key),info,e('span','›','p4fa-chevron'));return b}
const card=(parent,title)=>{const c=e('div',undefined,'p4fa-card');if(title)c.append(e('h3',title));parent.append(c);return c};
const status=(parent)=>{const s=e('p','','p4fa-status');s.setAttribute('role','status');parent.append(s);return s};
const titleCase=s=>String(s||'').charAt(0).toUpperCase()+String(s||'').slice(1);
const initialAvatar=()=>({kind:'avatar',value:'default'});
function validAvatar(x){return !!x&&(x.kind==='avatar'&&typeof x.value==='string'&&Object.hasOwn(avatars,x.value)||x.kind==='photo'&&typeof x.value==='string'&&x.value.length<=100000&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(x.value))}
const cleanAvatar=x=>validAvatar(x)?{kind:x.kind,value:x.value}:initialAvatar();
const sameAvatar=(a,b)=>a?.kind===b?.kind&&a?.value===b?.value;
const cacheKey=ctx=>'p4f:profile-picture:v2:'+(ctx.role==='school'?'schools':'users')+':'+ctx.uid;
function deviceRead(ctx){try{const x=JSON.parse((ctx.storage||global.localStorage).getItem(cacheKey(ctx))||'null');return validAvatar(x?.state)?{state:cleanAvatar(x.state),pending:!!x.pending,revision:String(x.revision||'')}:null}catch{return null}}
function deviceWrite(ctx,x){try{(ctx.storage||global.localStorage).setItem(cacheKey(ctx),JSON.stringify(x));return true}catch{return false}}
function avatarRef(ctx){return ctx.fs.doc(ctx.db,ctx.role==='school'?'schools':'users',ctx.uid,'preferences','avatar')}
// A shared, account-scoped cache keeps the saved avatar visible while the cloud
// is unavailable. Cloud confirmation and local-only persistence are distinct.
async function loadAvatar(ctx){
 const local=deviceRead(ctx);
 // Never replace an explicitly saved, not-yet-synchronised choice with stale cloud data.
 if(local?.pending)return {...local,mode:'local'};
 try{const snap=await ctx.fs.getDoc(avatarRef(ctx));const newer=deviceRead(ctx);if(newer?.pending)return {...newer,mode:'local'};if(newer?.revision&&newer.revision!==local?.revision)return {...newer,mode:'cloud'};
  const state=cleanAvatar(snap.exists()?snap.data():null);
  if(snap.metadata?.fromCache){return {state:newer?.state||state,mode:'cached',pending:false}}
  deviceWrite(ctx,{state,pending:false,revision:''});return {state,mode:'cloud',pending:false};
 }catch{const newer=deviceRead(ctx);return {state:newer?.state||local?.state||initialAvatar(),mode:newer?.pending?'local':'offline',pending:!!newer?.pending}}
}
const activeSaves=new Map();
function saveAvatar(ctx,choice,{timeoutMs=6500,onUpdate=()=>{}}={}){
 if(!validAvatar(choice))return Promise.resolve({mode:'failed',error:'invalid-picture',state:cleanAvatar(choice)});
 const state=cleanAvatar(choice),key=cacheKey(ctx),revision=Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
 const local=deviceWrite(ctx,{state,pending:true,revision});activeSaves.set(key,revision);
 const latest=()=>activeSaves.get(key)===revision;
 const inform=x=>{if(latest())try{onUpdate(x)}catch{};return x};
 const upload=Promise.resolve().then(()=>ctx.fs.setDoc(avatarRef(ctx),{...state,updatedAt:ctx.fs.serverTimestamp()})).then(()=>{
  if(latest()){const cached=deviceRead(ctx);if(!cached||cached.revision===revision)deviceWrite(ctx,{state,pending:false,revision})}
  void global.P4FAccountActivity?.record('profile','Profile picture saved');
  return inform({mode:'cloud',state});
 }).catch(error=>inform({mode:local?'local':'failed',state,error:error?.code||'unavailable'}));
 let timer;
 const timeout=new Promise(resolve=>{timer=setTimeout(()=>resolve(inform({mode:local?'local':'waiting',state,error:'timeout'})),timeoutMs)});
 // Firestore may wait for reconnection rather than reject an offline write.
 // The late acknowledgement still clears the pending marker, unless a newer
 // choice has superseded it. Never claim it synced before acknowledgement.
 return Promise.race([upload,timeout]).finally(()=>clearTimeout(timer))
}
function paint(target,state,ctx){
 if(!target)return;target.replaceChildren();const x=cleanAvatar(state);target.dataset.pictureKind=x.kind;
 if(x.kind==='photo'){const img=e('img');img.src=x.value;img.alt='Profile photo';target.append(img);return}
 const art=global.P4FAvatarArt;
 if(x.value!=='default'&&art){const img=e('img');img.src=art.url(x.value);img.alt=art.labels[x.value]+' avatar';target.append(img);return}
 const name=String(ctx.profile?.name||ctx.account?.displayName||'P4F').trim();target.textContent=name.split(/\s+/).slice(0,2).map(s=>s[0]||'').join('').toUpperCase()||'P4F'
}
function option(label,values,current){const l=e('label',label),s=e('select');s.append(new Option('Select '+label.toLowerCase(),''));for(const v of values)s.append(new Option(v,v));s.value=String(current||'');s.required=true;l.append(s);return [l,s]}
function field(label,value,max,type='text'){const l=e('label',label),i=e('input');i.type=type;i.value=value||'';i.maxLength=max;i.required=true;l.append(i);return [l,i]}
function targetValid(role,board,grade){return boards.includes(board)&&(role==='school'?grade==='':grades.includes(grade))}
function targetLabel(board,grade){return (board||'Not set')+(grade?' · Class '+grade:'')}
function canSubmit(role,current,board,grade,request){return targetValid(role,board,grade)&&request?.status!=='pending'&&(board!==current.board||String(grade)!==String(current.grade||''))}
async function submitRequest(ctx,board,grade){
 const {fs,db,uid,role}=ctx,ref=fs.doc(db,'userRequests',uid),profileRef=fs.doc(db,role==='school'?'schools':'users',uid);
 await fs.runTransaction(db,async tx=>{const [request,profile]=await Promise.all([tx.get(ref),tx.get(profileRef)]);if(!profile.exists())throw Error('Account not found.');
 if(!canSubmit(role,profile.data(),board,grade,request.data()))throw Error(request.data()?.status==='pending'?'A request is already awaiting approval.':'Choose a different board or grade.');
 tx.set(ref,{board,grade,status:'pending',updatedAt:fs.serverTimestamp(),...(role==='school'?{scope:'school'}:{})});});
 void global.P4FAccountActivity?.record('profile','Academic change requested');
}
function curriculum(parent,ctx){
 const c=card(parent,'Academic details'),current=e('div',undefined,'p4fa-current');current.append(e('small','Currently approved'),e('strong',targetLabel(ctx.profile.board,ctx.role==='school'?'':ctx.profile.grade)));c.append(current);
 const form=e('form',undefined,'p4fa-form p4fa-academic-form'),[bl,b]=option('Board',boards,ctx.profile.board),[gl,g]=option('Grade',grades,ctx.profile.grade);form.append(bl);if(ctx.role!=='school')form.append(gl);const send=e('button','Request admin approval','p4fa-primary');send.type='submit';form.append(send);c.append(form);const note=e('small','Your current access stays unchanged until an administrator approves this request.','p4fa-academic-note');c.append(note);const msg=status(c);c.insertBefore(msg,form);msg.textContent='Loading approval status…';msg.dataset.state='pending';let request=null,ready=false,busy=false;
 const grade=()=>ctx.role==='school'?'':g.value;
 const sync=()=>{const locked=!ready||busy||request?.status==='pending';b.disabled=locked;g.disabled=locked;send.disabled=locked||!canSubmit(ctx.role,ctx.profile,b.value,grade(),request);};
 const display=x=>{request=x;ready=true; if(x?.status==='pending'){b.value=x.board;g.value=x.grade;msg.textContent='Pending approval · '+targetLabel(x.board,x.grade)}else if(x){msg.textContent=titleCase(x.status)+' · '+targetLabel(x.board,x.grade)}else msg.textContent='';msg.dataset.state=x?.status||'';sync()};
 b.onchange=g.onchange=sync;form.onsubmit=async ev=>{ev.preventDefault();if(send.disabled)return;busy=true;sync();msg.dataset.state='pending';msg.textContent='Submitting approval request…';try{await submitRequest(ctx,b.value,grade());display({board:b.value,grade:grade(),status:'pending'})}catch(err){msg.dataset.state='rejected';msg.textContent=err.code==='permission-denied'?'Request was not saved. Check administrator permissions.':(err.message||'Unable to submit request.')}finally{busy=false;sync()}};
 sync();
 const unsubscribe=ctx.fs.onSnapshot(ctx.fs.doc(ctx.db,'userRequests',ctx.uid),snap=>{if(c.isConnected&&!snap.metadata.hasPendingWrites)display(snap.exists()?snap.data():null)},()=>{if(c.isConnected){msg.textContent='Cannot load request status. Refresh to retry.';msg.dataset.state='rejected';ready=false;sync()}});
 const cleanup=new MutationObserver(()=>{if(!c.isConnected){unsubscribe();cleanup.disconnect()}});cleanup.observe(document.body,{childList:true,subtree:true});
}
const indianStates=Object.freeze(['Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Goa','Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh','Uttarakhand','West Bengal','Andaman and Nicobar Islands','Chandigarh','Dadra and Nagar Haveli and Daman and Diu','Delhi','Jammu and Kashmir','Ladakh','Lakshadweep','Puducherry']);
const genders=['Male','Female','Other','Prefer not to say'];
function registrationLocation(choice,countryName,indianState,region){
 const country=choice==='India'?'India':choice==='Other'?String(countryName||'').trim():'';
 if(!country||country.length>100||country.toLowerCase()==='other'||(choice==='Other'&&country.toLowerCase()==='india'))throw Error('Enter a valid country name or select India.');
 const state=String(choice==='India'?indianState:region||'').trim();
 if(choice==='India'&&!indianStates.includes(state))throw Error('Choose your Indian state or union territory.');
 if(state.length>100)throw Error('State or region must be at most 100 characters.');
 return {country,state};
}

const personalFieldLimits={name:100,state:100,country:100,gender:24,contactEmail:254,representative:100,address:300};
const personalFields={student:['name','country','state','gender','contactEmail'],teacher:['name','country','state','gender'],admin:['name','country','state','gender'],school:['representative','address','country','state']};
function buildProfilePatch(role,baseline,values){
 const patch={};
 for(const key of personalFields[role]||[]){
  if(!Object.hasOwn(values,key))continue;
  const value=String(values[key]??'').trim(),original=String(baseline[key]??'').trim();
  if(value===original)continue;
  if(value.length>personalFieldLimits[key])throw Error('This field is too long: '+key+'.');
  if(['name','representative','country'].includes(key)&&!value)throw Error('Please enter '+(key==='name'?'your full name':key)+'.');
  if(key==='country'&&value.toLowerCase()==='other')throw Error('Please enter your country name.');
  if(key==='gender'&&value&&!genders.includes(value))throw Error('Choose a gender option, or keep the previous value.');
  if(key==='contactEmail'&&value&&!validEmail(value))throw Error('Enter a valid contact email.');
  patch[key]=value;
 }
 const country=patch.country??baseline.country??'India',state=patch.state??baseline.state??'';
 if((Object.hasOwn(patch,'country')||Object.hasOwn(patch,'state'))&&country==='India'&&state&&!indianStates.includes(state))
  throw Error('Choose an Indian state or union territory.');
 return patch
}
function adminPersonalRef(ctx){return ctx.fs.doc(ctx.db,'users',ctx.uid,'preferences','personal')}
async function loadAdminPersonal(ctx){
 const snap=await ctx.fs.getDoc(adminPersonalRef(ctx));
 return snap.exists()?Object.fromEntries(personalFields.admin.filter(k=>typeof snap.data()[k]==='string').map(k=>[k,snap.data()[k]])):{};
}
async function savePersonalDetails(ctx,baseline,values){
 const patch=buildProfilePatch(ctx.role,baseline,values);
 if(Object.keys(patch).length===0)return {changed:false,patch};
 if(ctx.role==='admin')await ctx.fs.setDoc(adminPersonalRef(ctx),patch,{merge:true});
 else await ctx.fs.updateDoc(ctx.fs.doc(ctx.db,ctx.role==='school'?'schools':'users',ctx.uid),patch);
 void global.P4FAccountActivity?.record('profile','Profile saved');
 return {changed:true,patch};
}
function radioGroup(label,options,current){
 const group=e('fieldset',undefined,'p4fa-radio-group');group.append(e('legend',label));const list=e('div',undefined,'p4fa-radio-list'),name='p4fa-radio-'+(++inputSerial);group.append(list);
 for(const value of options){const item=e('label',undefined,'p4fa-radio-choice'),input=e('input');input.type='radio';input.name=name;input.value=value;input.checked=value===current;item.append(input,e('span',value));list.append(item)}
 return {group,get value(){return group.querySelector('input:checked')?.value||''}};
}
let inputSerial=0;
function personal(parent,ctx){
 const c=card(parent,ctx.role==='school'?'School details':'Personal details'),f=e('form',undefined,'p4fa-form p4fa-personal-form');const {profile,role,account}=ctx;
 const school=role==='school',staff=role==='admin',nameKey=school?'representative':'name',fields={};
 function add(key,label,value,max,type){const [l,i]=field(label,value,max,type);i.required=key===nameKey;fields[key]=i;f.append(l);return i}
 if(school){const identity=e('div',undefined,'p4fa-current');identity.append(e('small','School name'),e('strong',profile.name||'—'));c.append(identity)}
 add(nameKey,school?'Representative name':'Full name',profile[nameKey]||(!school?account.displayName:''),100);
 if(school)add('address','Address',profile.address,300);
 const storedCountry=String(profile.country||'India').trim()||'India',initialCountry=storedCountry.toLowerCase()==='india'?'India':storedCountry;
 const [countryLabel,countrySelect]=option('Country',['India','Other'],initialCountry==='India'?'India':'Other');
 countrySelect.remove(0);
 const [otherLabel,otherInput]=field('Country name',initialCountry==='India'?'':initialCountry,100);
 const [stateLabel,stateSelect]=option('State / UT',indianStates,profile.state);stateSelect.required=false;
 const [regionLabel,regionInput]=field('State / Region',initialCountry==='India'?'':profile.state,100);regionInput.required=false;
 const location=e('div',undefined,'p4fa-location-grid');location.append(countryLabel,otherLabel,stateLabel,regionLabel);f.append(location);
 function locationMode(){const india=countrySelect.value==='India';otherLabel.hidden=regionLabel.hidden=india;stateLabel.hidden=!india;otherInput.disabled=regionInput.disabled=india;stateSelect.disabled=!india;otherInput.required=!india;otherInput.setCustomValidity(!india&&otherInput.value.trim().toLowerCase()==='india'?'Select India from the Country list.':'')}
 otherInput.oninput=()=>otherInput.setCustomValidity(otherInput.value.trim().toLowerCase()==='india'?'Select India from the Country list.':'');
 // Keep an unmatched historical state until the user intentionally changes it.
 if(initialCountry==='India'&&profile.state&&!indianStates.includes(profile.state)){stateSelect.append(new Option(profile.state,profile.state));stateSelect.value=profile.state}
 countrySelect.onchange=()=>{locationMode();if(countrySelect.value==='India'&&!indianStates.includes(stateSelect.value))stateSelect.value=''};
 locationMode();
 const gender=school?null:radioGroup('Gender',genders,profile.gender);if(gender)f.append(gender.group);
 if(role==='student')add('contactEmail','Contact email (optional)',profile.contactEmail||'',254,'email').placeholder=account.email||'name@example.com';
 const values=()=>({...Object.fromEntries(Object.entries(fields).map(([k,v])=>[k,v.value])),country:countrySelect.value==='India'?'India':otherInput.value.trim(),state:countrySelect.value==='India'?stateSelect.value:regionInput.value,...(gender?{gender:gender.value||profile.gender||''}:{})});
 let baseline=values();
 // Persist the default country on the first deliberate save, without forcing
 // users with legacy profiles to edit unrelated fields.
 if(!profile.country&&(!profile.state||indianStates.includes(profile.state)))baseline.country='';
 const save=e('button','Save details','p4fa-primary');save.type='submit';f.append(save);c.append(f);const msg=status(c);
 const controls=()=>[...f.querySelectorAll('input,select,button')];
 if(staff){
  controls().forEach(i=>i.disabled=true);msg.textContent='Loading your saved details…';msg.dataset.state='pending';
  loadAdminPersonal(ctx).then(saved=>{if(!c.isConnected)return;Object.assign(profile,saved);fields.name.value=profile.name||account.displayName||'';countrySelect.value=profile.country&&profile.country!=='India'?'Other':'India';otherInput.value=countrySelect.value==='Other'?profile.country:'';stateSelect.value=profile.state||'';regionInput.value=countrySelect.value==='Other'?profile.state||'':'';if(gender)for(const i of gender.group.querySelectorAll('input'))i.checked=i.value===profile.gender;controls().forEach(i=>i.disabled=false);locationMode();baseline=values();if(!profile.country&&(!profile.state||indianStates.includes(profile.state)))baseline.country='';save.disabled=false;msg.textContent='';delete msg.dataset.state;ctx.onProfile?.(profile)}).catch(()=>{if(c.isConnected){msg.dataset.state='rejected';msg.textContent='Could not load your saved profile. Refresh to retry.'}});
 }
 f.onsubmit=async ev=>{
  ev.preventDefault();if(save.disabled)return;
  const submitted=values();let timer;
  try{
   const patch=buildProfilePatch(role,baseline,submitted);
   if(!Object.keys(patch).length){delete msg.dataset.state;msg.textContent='No changes to save.';return}
   controls().forEach(i=>i.disabled=true);save.textContent='Saving…';
   msg.textContent='Saving your details…';msg.dataset.state='pending';
   timer=setTimeout(()=>{if(c.isConnected)msg.textContent='Waiting for Firebase to confirm the save…'},6000);
   const result=await savePersonalDetails(ctx,baseline,submitted);
   Object.assign(profile,result.patch);baseline={...submitted};ctx.onProfile?.(profile);
   msg.dataset.state='approved';msg.textContent='Profile details saved.';
  }catch(err){
   msg.dataset.state='rejected';
   msg.textContent=err.code==='permission-denied'?'Firebase denied this profile update. No details were changed. Please ask the administrator to check profile permissions.':err.code==='unavailable'?'Cloud connection unavailable. Your edits are still here; try saving again.':(err.message||'Profile not saved. Please retry.');
  }finally{clearTimeout(timer);controls().forEach(i=>i.disabled=false);locationMode();save.textContent='Save details'}
 };
}
function validEmail(value){return typeof value==='string'&&value.length<=254&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)}
function validatePassword(current,next,confirm,needsCurrent=true){
 if(needsCurrent&&!current)throw Error('Enter your current password.');
 if(next.length<8)throw Error('Use at least 8 characters for your new password.');
 if(next!==confirm)throw Error('The new passwords do not match.');
 if(needsCurrent&&next===current)throw Error('Choose a different password.');
}
function passwordProvider(account){return account.providerData?.some(p=>p.providerId==='password')}
function googleProvider(account){return account.providerData?.some(p=>p.providerId==='google.com')}
async function reauthenticate(account,authApi,current){
 if(passwordProvider(account)){
  if(!current)throw Error('Enter your current password.');
  await authApi.reauthenticateWithCredential(account,authApi.EmailAuthProvider.credential(account.email,current));
 }else if(googleProvider(account))await authApi.reauthenticateWithPopup(account,new authApi.GoogleAuthProvider());
 else throw Error('This sign-in provider does not support this action here. Please sign in again using your email or Google.');
}
async function changePassword(account,authApi,current,next,confirm){
 const hasPassword=passwordProvider(account);validatePassword(current,next,confirm,hasPassword);
 await reauthenticate(account,authApi,current);
 if(hasPassword)await authApi.updatePassword(account,next);
 else await authApi.linkWithCredential(account,authApi.EmailAuthProvider.credential(account.email,next));
 void global.P4FAccountActivity?.record('security','Password changed');
}
async function requestEmailChange(account,authApi,current,next){
 next=next.trim();if(!validEmail(next))throw Error('Enter a valid new email address.');
 if(next.toLowerCase()===String(account.email||'').toLowerCase())throw Error('Enter a different email address.');
 await reauthenticate(account,authApi,current);
 await authApi.verifyBeforeUpdateEmail(account,next);
 void global.P4FAccountActivity?.record('security','Email verification requested');
}
async function syncVerifiedEmail(ctx){
 const {account,profile,fs,db,uid,role}=ctx;
 if((role==='admin'&&!profile.email)||!account?.email||!account.emailVerified||account.email===profile.email||account.uid!==uid)return false;
 await account.getIdToken(true);
 await fs.updateDoc(fs.doc(db,role==='school'?'schools':'users',uid),{email:account.email});
 profile.email=account.email;ctx.onProfile?.(profile);void global.P4FAccountActivity?.record('security','Verified email synced');return true;
}
const authModule=()=>import('https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js');
function securityError(err){return ({
 'auth/wrong-password':'Current password is incorrect.',
 'auth/invalid-credential':'Could not verify your current credentials. Check your password and try again.',
 'auth/invalid-login-credentials':'Could not verify your current credentials.',
 'auth/email-already-in-use':'That email is already in use. Choose another email.',
 'auth/requires-recent-login':'For your security, sign in again before making this change.',
 'auth/weak-password':'Choose a stronger password that meets the account password policy.',
 'auth/password-does-not-meet-requirements':'Your password does not meet the account password policy.',
 'auth/network-request-failed':'Connection failed. Please try again when online.',
 'auth/popup-closed-by-user':'Google confirmation was cancelled.',
 'auth/operation-not-allowed':'This account action is not enabled in Firebase Authentication.',
 'auth/popup-blocked':'Please allow the Google sign-in popup and try again.',
 'auth/user-mismatch':'Confirm using the Google account you originally signed in with.',
 'auth/too-many-requests':'Too many attempts. Please wait before trying again.',
 'auth/user-token-expired':'Your sign-in expired. Sign in again to continue.',
 'permission-denied':'The authentication change may be complete, but the profile could not sync. Sign in again after permissions are updated.'
 })[err?.code]||err?.message||'Unable to complete the change. Please try again.'}
function passwordField(label,autocomplete){
 const group=e('div',undefined,'p4fa-password-field'),l=e('label',label),i=e('input');
 i.id='p4fa-password-'+(++inputSerial);l.htmlFor=i.id;i.type='password';i.autocomplete=autocomplete;i.maxLength=4096;i.required=true;
 const wrap=e('div',undefined,'p4fa-password-input');
 const show=button('Show',()=>setVisible(i.type==='password'),'p4fa-password-toggle');
 show.setAttribute('aria-controls',i.id);show.setAttribute('aria-label','Show '+label.toLowerCase());
 function setVisible(visible){i.type=visible?'text':'password';show.textContent=visible?'Hide':'Show';show.setAttribute('aria-pressed',String(visible));show.setAttribute('aria-label',(visible?'Hide ':'Show ')+label.toLowerCase())}
 setVisible(false);wrap.append(i,show);group.append(l,wrap);
 return [group,i,{mask:()=>setVisible(false),clear:()=>{i.value='';setVisible(false)}}];
}
function security(parent,ctx,extras){
 const emailCard=card(parent,'Account security'),account=ctx.account;emailCard.classList.add('p4fa-security-card');
 const current=e('div',undefined,'p4fa-current p4fa-email-current'),emailText=e('strong',account.email||'—'),verification=e('small',account.emailVerified?'Verified email':'Email not verified');verification.dataset.verified=String(!!account.emailVerified);current.append(e('small','Sign-in email','p4fa-email-caption'),emailText,verification);emailCard.append(current);
 const emailForm=e('form',undefined,'p4fa-form'),[newLabel,newEmail]=field('New email address','',254,'email');newEmail.autocomplete='email';emailForm.append(newLabel);
 const [currentLabel,currentPassword,currentControl]=passwordField('Current password','current-password');
 const canPassword=passwordProvider(account),canGoogle=googleProvider(account);
 if(canPassword)emailForm.append(currentLabel);else if(canGoogle)emailForm.append(e('small','Confirm your identity with Google before changing your sign-in email.'));
 const emailSubmit=e('button','Send verification link','p4fa-primary');emailSubmit.type='submit';emailForm.append(emailSubmit);
 const emailMsg=status(emailCard);
 const details=e('details',undefined,'p4fa-disclosure');details.append(e('summary','Change email address'),emailForm);emailCard.insertBefore(details,emailMsg);
 details.append(e('small','Your current email remains your sign-in address until you confirm the link sent to the new address.'));
 const refresh=button('Check verification',async()=>{if(busy)return;busy=true;syncActions();try{const a=await authModule();await a.reload(account);emailText.textContent=account.email||'—';verification.textContent=account.emailVerified?'Verified email':'Email not verified';verification.dataset.verified=String(!!account.emailVerified);await syncVerifiedEmail(ctx);emailMsg.dataset.state='approved';emailMsg.textContent='Current sign-in email refreshed.'}catch(err){emailMsg.dataset.state='rejected';emailMsg.textContent=securityError(err)}finally{busy=false;syncActions()}},'p4fa-secondary p4fa-verification-action');current.append(refresh);
 const passwordCard=emailCard;
 const passwordForm=e('form',undefined,'p4fa-form'),[oldLabel,oldPassword,oldControl]=passwordField('Current password','current-password'),[nextLabel,nextPassword,nextControl]=passwordField('New password','new-password'),[confirmLabel,confirmPassword,confirmControl]=passwordField('Confirm new password','new-password');
 nextPassword.minLength=confirmPassword.minLength=8;
 if(canPassword)passwordForm.append(oldLabel);else if(canGoogle)passwordForm.append(e('small','Set a Physics4Fun password after confirming your Google account.'));
 const passwordHint=e('small','At least 8 characters.','p4fa-password-hint');passwordHint.setAttribute('aria-live','polite');passwordHint.id='p4fa-password-hint-'+(++inputSerial);nextPassword.setAttribute('aria-describedby',passwordHint.id);confirmPassword.setAttribute('aria-describedby',passwordHint.id);
 function updatePasswordHint(){const mismatch=!!confirmPassword.value&&nextPassword.value!==confirmPassword.value;confirmPassword.setCustomValidity(mismatch?'The new passwords do not match.':'');if(!confirmPassword.value){delete passwordHint.dataset.match;passwordHint.textContent='At least 8 characters.'}else{passwordHint.dataset.match=String(!mismatch&&nextPassword.value.length>=8);passwordHint.textContent=mismatch?'Passwords do not match.':nextPassword.value.length<8?'Use at least 8 characters.':'Passwords match.'}}
 nextPassword.addEventListener('input',updatePasswordHint);confirmPassword.addEventListener('input',updatePasswordHint);
 passwordForm.append(nextLabel,confirmLabel,passwordHint);
 const passwordSubmit=e('button',canPassword?'Update password':'Set password','p4fa-primary');passwordSubmit.type='submit';passwordForm.append(passwordSubmit);
 const passwordMsg=status(passwordCard),passwordDetails=e('details',undefined,'p4fa-disclosure');passwordDetails.append(e('summary',canPassword?'Change your password':'Set a password'),passwordForm);passwordCard.insertBefore(passwordDetails,passwordMsg);
 let authApi=null,busy=false;
 function syncActions(){const disabled=busy||!authApi||!(canPassword||canGoogle);emailSubmit.disabled=disabled;passwordSubmit.disabled=disabled||passwordForm.hidden;refresh.disabled=busy}
 syncActions();
 authModule().then(a=>{authApi=a;syncActions()}).catch(()=>{for(const m of [emailMsg,passwordMsg]){m.textContent='Account security is unavailable. Refresh to retry.';m.dataset.state='rejected'}});
 if(!canPassword&&!canGoogle)passwordMsg.textContent='Password changes are unavailable for your sign-in provider.';
 const passwordControls=[oldControl,nextControl,confirmControl],allControls=[currentControl,...passwordControls];
 const clearPasswordDraft=()=>{passwordControls.forEach(c=>c.clear());updatePasswordHint()};
 const clearSecurityDrafts=()=>{currentControl.clear();clearPasswordDraft()};
 details.addEventListener('toggle',()=>{if(!details.open)currentControl.clear()});
 passwordDetails.addEventListener('toggle',()=>{if(!passwordDetails.open)clearPasswordDraft()});
 function bind(form,submit,msg,action,success,clear,after){
  form.onsubmit=async ev=>{ev.preventDefault();if(submit.disabled||!authApi||busy)return;busy=true;syncActions();allControls.forEach(c=>c.mask());msg.dataset.state='pending';msg.textContent='Verifying your identity…';try{await action();clear();msg.dataset.state='approved';msg.textContent=success;after?.()}catch(err){msg.dataset.state='rejected';msg.textContent=securityError(err)}finally{busy=false;syncActions()}};
 }
 bind(emailForm,emailSubmit,emailMsg,()=>requestEmailChange(account,authApi,currentPassword.value,newEmail.value),'Verification link sent. Open it in your new inbox, then return and check verification. Your sign-in email has not changed yet.',()=>{currentControl.clear();newEmail.value=''});
 bind(passwordForm,passwordSubmit,passwordMsg,()=>changePassword(account,authApi,oldPassword.value,nextPassword.value,confirmPassword.value),'Password saved. Use your new password the next time you sign in.',clearPasswordDraft,()=>{if(!canPassword){passwordDetails.hidden=true;passwordForm.hidden=true;emailForm.querySelector('small')?.remove();emailForm.insertBefore(currentLabel,emailSubmit);passwordMsg.textContent+=' Reopen Profile to make another password change.'}});
 const mobileCard=card(parent,'Account information');mobileCard.classList.add('p4fa-account-info');extras?.(mobileCard);mobileCard.append(e('small',global.P4FAccountActivity?.notice||'Sign-in and on-site activity are recorded for account security and learning support. Account and device history is restricted to administrators.','p4fa-activity-notice'));return clearSecurityDrafts;
}
function avatarEditor(parent,ctx,{onCancel,onSaved}={}){
 const cardEl=card(parent,onCancel?'':'Profile picture');cardEl.classList.add('p4fa-avatar-card');
 const hero=e('div',undefined,'p4fa-avatar-hero'),preview=e('div',undefined,'p4fa-preview'),previewInfo=e('div',undefined,'p4fa-avatar-info'),previewName=e('strong'),indicator=e('span','','p4fa-sync-indicator');indicator.setAttribute('role','status');
 previewInfo.append(previewName,indicator);hero.append(preview,previewInfo);cardEl.append(hero);
 const tabs=e('div',undefined,'p4fa-avatar-tabs'),galleryBtn=button('Choose avatar',()=>setMode('avatar')),photoBtn=button('Upload photo',()=>setMode('photo'));tabs.append(galleryBtn,photoBtn);cardEl.append(tabs);
 const choices=e('div',undefined,'p4fa-avatars'),photoPanel=e('div',undefined,'p4fa-photo-panel');cardEl.append(choices,photoPanel);
 const file=e('input');file.type='file';file.accept='image/jpeg,image/png,image/webp';file.setAttribute('aria-label','Upload profile photo');
 const upload=e('label','Choose a photo','p4fa-upload');upload.append(file);photoPanel.append(upload,e('small','JPG, PNG or WebP · up to 10 MB'));
 const crop=e('div',undefined,'p4fa-crop');crop.hidden=true;photoPanel.append(crop);
 let source=null,busy=false,saveStarted=false,revision=0,mode='avatar',syncMode='loading',saved=cleanAvatar(deviceRead(ctx)?.state),draft={...saved};let retryable=!!deviceRead(ctx)?.pending;
 if(saved.kind==='photo')mode='photo';
 const sliders=[['Zoom',1,3,1],['Horizontal',0,100,50],['Vertical',0,100,50]].map(([label,min,max,v])=>{const l=e('label',label),r=e('input');r.type='range';r.min=min;r.max=max;r.value=v;r.step=min===1?.01:1;r.oninput=recrop;l.append(r);crop.append(l);return r});
 const bar=e('div',undefined,'p4fa-actions'),reset=button('Cancel',()=>{if(onCancel){onCancel();return}revision++;draft={...saved};mode=draft.kind==='photo'?'photo':'avatar';crop.hidden=true;file.value='';draw()}),save=button('Save picture',persist,'p4fa-primary');bar.append(reset,save);cardEl.append(bar);const msg=status(cardEl);
 const art=global.P4FAvatarArt;
 function setMode(x){if(busy)return;mode=x;draw()}
 function displaySync(result){
  syncMode=result.mode;retryable=result.mode==='local'||result.mode==='waiting';
  if(result.mode==='cloud'||result.mode==='local'){saved={...result.state};ctx.onAvatar?.(saved)}
  if(result.mode==='cloud'){msg.textContent='Profile picture saved and synced.'}
  else if(result.mode==='local'){msg.textContent='Saved on this device. Cloud sync pending. '+(result.error==='permission-denied'?'Firebase permissions still need updating.':'Tap Retry sync when connected.')}
  else if(result.mode==='waiting'){msg.textContent='Cloud connection is taking longer than expected. Retry when connected.'}
  else if(result.mode==='failed'){msg.textContent='Picture not saved. '+(result.error==='permission-denied'?'Firebase denied permission.':'Check your connection or available device storage.')}
  draw()
 }
 function draw(){
  paint(preview,draft,ctx);previewName.textContent=draft.kind==='photo'?'Profile photo':art?.labels[draft.value]||titleCase(draft.value);
  indicator.dataset.state=syncMode;indicator.textContent=!sameAvatar(saved,draft)?'Unsaved selection':({cloud:'Synced',local:'On this device · sync pending',waiting:'Cloud sync pending',loading:'Checking cloud…',cached:'Cached picture',offline:'Cloud unavailable',failed:'Not saved'})[syncMode]||'';
  galleryBtn.setAttribute('aria-pressed',String(mode==='avatar'));photoBtn.setAttribute('aria-pressed',String(mode==='photo'));galleryBtn.disabled=photoBtn.disabled=busy;
  choices.hidden=mode!=='avatar';photoPanel.hidden=mode!=='photo';
  for(const b of choices.children){b.setAttribute('aria-pressed',String(draft.kind==='avatar'&&b.dataset.avatar===draft.value));b.disabled=busy}
  file.disabled=busy;sliders.forEach(r=>r.disabled=busy);save.disabled=busy||(!retryable&&sameAvatar(saved,draft));reset.disabled=busy||(!onCancel&&sameAvatar(saved,draft));
  save.textContent=busy?'Saving…':retryable&&sameAvatar(saved,draft)?'Retry sync':'Save picture';
 }
 for(const key of Object.keys(avatars)){
  const b=button('',()=>{revision++;draft={kind:'avatar',value:key};crop.hidden=true;file.value='';msg.textContent='';draw()},'p4fa-avatar-option');
  b.dataset.avatar=key;b.setAttribute('aria-label',(art?.labels[key]||titleCase(key))+' avatar');
  const figure=e('span',undefined,'p4fa-avatar-figure'),img=e('img');img.alt='';img.draggable=false;if(art)img.src=art.url(key);figure.append(img,e('span','✓','p4fa-avatar-check'));b.append(figure,e('span',art?.labels[key]||titleCase(key),'p4fa-avatar-label'));choices.append(b)
 }
 function recrop(){if(!source||busy)return;const side=Math.min(source.width,source.height)/Number(sliders[0].value),canvas=e('canvas');canvas.width=canvas.height=192;const g=canvas.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,192,192);g.drawImage(source,(source.width-side)*Number(sliders[1].value)/100,(source.height-side)*Number(sliders[2].value)/100,side,side,0,0,192,192);for(const quality of [.86,.72,.58,.45]){const value=canvas.toDataURL('image/jpeg',quality);if(validAvatar({kind:'photo',value})){revision++;draft={kind:'photo',value};draw();return}}msg.textContent='Unable to fit this picture. Choose another photo.'}
 file.onchange=async()=>{const f=file.files?.[0];if(!f)return;if(f.size>10*1024*1024||!['image/jpeg','image/png','image/webp'].includes(f.type)){msg.textContent='Choose a JPG, PNG or WebP under 10 MB.';return}busy=true;draw();try{const img=await createImageBitmap(f);if(!cardEl.isConnected){img.close();return}source?.close();source=img;sliders[0].value=1;sliders[1].value=sliders[2].value=50;crop.hidden=false;busy=false;recrop();msg.textContent='Adjust the crop, then save.'}catch{msg.textContent='Unable to open this photo.'}finally{busy=false;if(cardEl.isConnected)draw()}};
 async function persist(){
  if(save.disabled)return;const choice={...draft},rev=++revision;saveStarted=true;busy=true;msg.textContent='Saving profile picture…';draw();
  // Saving a valid choice is never blocked just because the initial cloud read failed.
  const onUpdate=result=>{if(cardEl.isConnected&&revision===rev){displaySync(result);if(result.mode==='cloud')onSaved?.(result)}else if(result.mode==='cloud'||result.mode==='local'){ctx.onAvatar?.(result.state);if(cardEl.isConnected){saved={...result.state};syncMode=result.mode;retryable=result.mode==='local';draw()}}};
  await saveAvatar(ctx,choice,{onUpdate});if(cardEl.isConnected&&revision===rev){busy=false;draw()}
 }
 draw();const startRevision=revision;
 loadAvatar(ctx).then(result=>{if(!cardEl.isConnected||saveStarted)return;saved={...result.state};if(revision===startRevision){draft={...saved};mode=draft.kind==='photo'?'photo':'avatar'}syncMode=result.mode;retryable=!!result.pending;ctx.onAvatar?.(saved);draw();if(result.pending&&revision===startRevision&&global.navigator?.onLine!==false)persist()});
 const cleanup=new MutationObserver(()=>{if(!cardEl.isConnected){source?.close();cleanup.disconnect()}});cleanup.observe(document.body,{childList:true,subtree:true});
}
function openAvatarDialog(ctx,trigger){
 const existing=document.querySelector('.p4fa-picture-dialog[open]');if(existing)return existing;
 const dialog=e('dialog',undefined,'p4fa-picture-dialog'),inner=e('div',undefined,'p4fa-profile-revamp p4fa-picture-body'),header=e('div',undefined,'p4fa-picture-heading'),title=e('h2','Change profile picture'),close=button('×',()=>dialog.close(),'p4fa-picture-close');
 title.id='p4fa-picture-title-'+(++inputSerial);dialog.setAttribute('aria-labelledby',title.id);close.setAttribute('aria-label','Close profile picture');header.append(title,close);inner.append(header);dialog.append(inner);document.body.append(dialog);
 dialog.addEventListener('close',()=>{dialog.remove();if(trigger?.isConnected)trigger.focus({preventScroll:true})},{once:true});
 dialog.addEventListener('click',ev=>{if(ev.target===dialog){const r=dialog.getBoundingClientRect();if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)dialog.close()}});
 avatarEditor(inner,ctx,{onCancel:()=>dialog.close(),onSaved:()=>dialog.close()});
 dialog.showModal();return dialog;
}
function profile(parent,ctx,renderExtras,renderSettings){
 const wrap=e('div',undefined,'p4fa-profile-revamp p4fa-unified p4fa-account-v2'),hero=e('div',undefined,'p4fa-card p4fa-account-hero'),identity=e('div',undefined,'p4fa-account-identity'),name=e('strong'),roleLabel=e('small',titleCase(ctx.role)+' account'),picture=e('span',undefined,'p4fa-preview');
 const edit=button('',()=>openAvatarDialog(accountCtx,edit),'p4fa-edit-picture');
 edit.setAttribute('aria-label','Edit picture');edit.append(icon('camera'),e('span','Edit picture'));
 const portrait=button('',()=>openAvatarDialog(accountCtx,portrait),'p4fa-account-portrait');portrait.setAttribute('aria-label','Change profile picture');portrait.append(picture);
 wrap.id='p4faAccountPage';identity.append(name,roleLabel);hero.append(portrait,identity,edit);wrap.append(hero);parent.append(wrap);
 const who=p=>{name.textContent=(ctx.role==='school'?p.name:p.name||ctx.account.displayName)||ctx.account.email||'Physics4Fun'};
 let pictureState=cleanAvatar(deviceRead(ctx)?.state);
 const accountCtx={...ctx,onAvatar:state=>{pictureState=cleanAvatar(state);paint(picture,pictureState,accountCtx);ctx.onAvatar?.(state)},onProfile:p=>{who(p);paint(picture,pictureState,accountCtx);ctx.onProfile?.(p)}};
 who(ctx.profile);paint(picture,pictureState,accountCtx);
 loadAvatar(accountCtx).then(result=>{if(wrap.isConnected&&!document.querySelector('.p4fa-picture-dialog[open]')){pictureState=result.state;paint(picture,pictureState,accountCtx)}}).catch(()=>{});
 // A single vertical account list at every viewport width. Keep the real
 // controls mounted so switching sections never reloads data or drops edits.
 const list=e('div',undefined,'p4fa-account-list');wrap.append(list);
 let openSection=null;
 function section(label,description,glyph,group,onHide){
  const shell=e('section',undefined,'p4fa-account-section'),head=e('h2',undefined,'p4fa-section-heading'),toggle=button('',()=>setOpen(entry,openSection!==entry),'p4fa-section-toggle'),copy=e('span',undefined,'p4fa-section-copy'),chevron=e('span',undefined,'p4fa-section-arrow'),content=e('div',undefined,'p4fa-section-content');
  const id='p4fa-section-'+(++inputSerial);toggle.id=id+'-button';content.id=id;
  toggle.setAttribute('aria-controls',id);toggle.setAttribute('aria-expanded','false');
  content.setAttribute('role','region');content.setAttribute('aria-labelledby',toggle.id);content.hidden=true;
  copy.append(e('strong',label));if(description)copy.append(e('small',description));
  chevron.setAttribute('aria-hidden','true');toggle.append(accountIcon(glyph),copy,chevron);head.append(toggle);shell.append(head,content);list.append(shell);
  for(const c of group){c.classList.add('p4fa-section-inner');content.append(c)}
  const entry={shell,toggle,content,onHide};return entry;
 }
 function setOpen(entry,show){
  if(openSection&&openSection!==entry){setOpen(openSection,false)}
  entry.toggle.setAttribute('aria-expanded',String(show));entry.content.hidden=!show;entry.shell.classList.toggle('is-open',show);
  if(show){openSection=entry;global.requestAnimationFrame?.(()=>{if(!entry.shell.isConnected||entry.content.hidden)return;const box=entry.toggle.getBoundingClientRect();if(box.top<55||box.bottom>global.innerHeight-65)entry.toggle.scrollIntoView({block:'center',behavior:'instant'})})}
  else {if(openSection===entry)openSection=null;entry.onHide?.()}
 }
 // Render into a connected staging group before moving existing card nodes.
 // These functions keep exactly the same cloud writes and listeners.
 const staging=e('div',undefined,'p4fa-account-stage');wrap.append(staging);
 personal(staging,accountCtx);section(ctx.role==='school'?'School details':'Personal details',ctx.role==='school'?'Representative, address and location':'Name, gender and location','profile',[...staging.children]);
 if(ctx.role!=='admin'){
  curriculum(staging,accountCtx);section('Academic details',targetLabel(ctx.profile.board,ctx.role==='school'?'':ctx.profile.grade),'book',[...staging.children]);
 }
 const clearSecurity=security(staging,accountCtx,renderExtras);
 const securityCard=staging.querySelector('.p4fa-security-card'),infoCard=staging.querySelector('.p4fa-account-info');
 section('Account security','Sign-in email and password','shield',[securityCard],()=>{clearSecurity();securityCard.querySelectorAll('details').forEach(d=>{d.open=false})});
 section('Account information','Registration ID and verified mobile','id',[infoCard]);
 if(renderSettings){
  renderSettings(staging,accountCtx);
  for(const c of [...staging.children]){
   const title=c.querySelector('h3')?.textContent.trim()||'Settings';
   const meta=title==='Preferences'?['Theme and refresh','settings']:title==='Connected services'?['Google Drive and Gemini','link']:title==='Subscription'?['Plan and access','wallet']:title==='Referrals'?['Invite friends and track registrations','link']:['','settings'];
   section(title,meta[0],meta[1],[c]);
  }
 }
 staging.remove();
 const cleanup=new MutationObserver(()=>{if(!wrap.isConnected){clearSecurity();cleanup.disconnect()}});cleanup.observe(document.body,{childList:true,subtree:true});
 return wrap;
}
const api={boards,grades,avatars,indianStates,registrationLocation,targetValid,targetLabel,canSubmit,submitRequest,buildProfilePatch,loadAdminPersonal,savePersonalDetails,passwordField,validatePassword,changePassword,requestEmailChange,syncVerifiedEmail,avatarRef,validAvatar,cleanAvatar,deviceRead,loadAvatar,saveAvatar,paint,row,card,icon,accountIcon,profile,openAvatarDialog};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else global.P4FAccount=api;
})(typeof window!=='undefined'?window:globalThis);
