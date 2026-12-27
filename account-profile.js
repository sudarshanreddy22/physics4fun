/* Shared account UI. Curriculum requests never write the approved profile. */
(function(global){
'use strict';
const boards=['CBSE','AP State','CBSE with IIT Foundation','CISCE Cambridge','CISCE Cambridge with IIT Foundation','AP State with IIT Foundation','ICSE with IIT Foundation','Cambridge with IIT Foundation','ICSE','State Board'];
const grades=Array.from({length:12},(_,i)=>String(i+1));
const avatars=Object.freeze(Object.fromEntries(['default','atom','rocket','book','star','planet','bulb','robot','leaf','astronaut','scientist','owl','fox','panda','cat','tiger','dolphin','butterfly','telescope','magnet'].map(key=>[key,key])));
const e=(tag,t,cls)=>{const n=document.createElement(tag);if(t!==undefined)n.textContent=t;if(cls)n.className=cls;return n};
const button=(t,fn,cls)=>{const b=e('button',t,cls);b.type='button';b.onclick=fn;return b};
const iconPaths={profile:'M20 21v-2a7 7 0 0 0-14 0v2 M17 7a5 5 0 1 1-10 0 5 5 0 0 1 10 0',settings:'M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2 M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0',logout:'M9 4H4v16h5m5-12 4 4-4 4m-6-4h12',appearance:'M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11z',sync:'M20 7a9 9 0 0 0-15 2M20 3v5h-5M4 17a9 9 0 0 0 15-2M4 21v-5h5',shield:'M12 2l8 4v6c0 5-4 8-8 10-4-2-8-5-8-10V6z M8 12l3 3 5-6'};
function icon(key){const n=e('span',undefined,'p4fa-icon');n.setAttribute('aria-hidden','true');const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','1.8');svg.setAttribute('stroke-linecap','round');svg.setAttribute('stroke-linejoin','round');const path=document.createElementNS(svg.namespaceURI,'path');path.setAttribute('d',iconPaths[key]||iconPaths.profile);svg.append(path);n.append(svg);return n}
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
 return fs.runTransaction(db,async tx=>{const [request,profile]=await Promise.all([tx.get(ref),tx.get(profileRef)]);if(!profile.exists())throw Error('Account not found.');
 if(!canSubmit(role,profile.data(),board,grade,request.data()))throw Error(request.data()?.status==='pending'?'A request is already awaiting approval.':'Choose a different board or grade.');
 tx.set(ref,{board,grade,status:'pending',updatedAt:fs.serverTimestamp(),...(role==='school'?{scope:'school'}:{})});});
}
function curriculum(parent,ctx){
 const c=card(parent,'Academic details'),current=e('div',undefined,'p4fa-current');current.append(e('small','Currently approved'),e('strong',targetLabel(ctx.profile.board,ctx.role==='school'?'':ctx.profile.grade)));c.append(current);
 const form=e('form',undefined,'p4fa-form'),[bl,b]=option('Board',boards,ctx.profile.board),[gl,g]=option('Grade',grades,ctx.profile.grade);form.append(bl);if(ctx.role!=='school')form.append(gl);const send=e('button','Request admin approval','p4fa-primary');send.type='submit';form.append(send);c.append(form);const note=e('small','Your current access stays unchanged until an administrator approves this request.');c.append(note);const msg=status(c);let request=null,ready=false,busy=false;
 const grade=()=>ctx.role==='school'?'':g.value;
 const sync=()=>{const locked=!ready||busy||request?.status==='pending';b.disabled=locked;g.disabled=locked;send.disabled=locked||!canSubmit(ctx.role,ctx.profile,b.value,grade(),request);};
 const display=x=>{request=x;ready=true; if(x?.status==='pending'){b.value=x.board;g.value=x.grade;msg.textContent='Pending approval · '+targetLabel(x.board,x.grade)}else if(x){msg.textContent=titleCase(x.status)+' · '+targetLabel(x.board,x.grade)}else msg.textContent='';msg.dataset.state=x?.status||'';sync()};
 b.onchange=g.onchange=sync;form.onsubmit=async ev=>{ev.preventDefault();if(send.disabled)return;busy=true;sync();try{await submitRequest(ctx,b.value,grade());display({board:b.value,grade:grade(),status:'pending'})}catch(err){msg.textContent=err.code==='permission-denied'?'Request was not saved. Check administrator permissions.':(err.message||'Unable to submit request.')}finally{busy=false;sync()}};
 sync();
 const unsubscribe=ctx.fs.onSnapshot(ctx.fs.doc(ctx.db,'userRequests',ctx.uid),snap=>{if(c.isConnected&&!snap.metadata.hasPendingWrites)display(snap.exists()?snap.data():null)},()=>{if(c.isConnected){msg.textContent='Cannot load request status. Refresh to retry.';ready=false;sync()}});
 const cleanup=new MutationObserver(()=>{if(!c.isConnected){unsubscribe();cleanup.disconnect()}});cleanup.observe(document.body,{childList:true,subtree:true});
}
const personalFieldLimits={name:100,state:100,gender:24,contactEmail:254,representative:100,address:300};
const personalFields={student:['name','state','gender','contactEmail'],teacher:['name','state','gender'],school:['representative','address']};
function buildProfilePatch(role,baseline,values){
 const patch={};
 for(const key of personalFields[role]||[]){
  if(!Object.hasOwn(values,key))continue;
  const value=String(values[key]??'').trim(),original=String(baseline[key]??'').trim();
  if(value===original)continue;
  if(value.length>personalFieldLimits[key])throw Error('This field is too long: '+key+'.');
  if(['name','representative','state'].includes(key)&&!value)throw Error('Please enter '+(key==='name'?'your full name':key)+'.');
  if(key==='gender'&&!['Male','Female','Other','Prefer not to say'].includes(value))throw Error('Choose a gender option, or keep the previous value.');
  if(key==='contactEmail'&&value&&!/^[^\s@]+@[^\s@]+$/.test(value))throw Error('Enter a valid contact email.');
  patch[key]=value;
 }
 return patch
}
async function savePersonalDetails(ctx,baseline,values){
 const patch=buildProfilePatch(ctx.role,baseline,values);
 if(Object.keys(patch).length===0)return {changed:false,patch};
 await ctx.fs.updateDoc(ctx.fs.doc(ctx.db,ctx.role==='school'?'schools':'users',ctx.uid),patch);
 return {changed:true,patch};
}
function personal(parent,ctx){
 const c=card(parent,'Personal details'),f=e('form',undefined,'p4fa-form');const {profile,role,account}=ctx;
 const school=role==='school',staff=role==='admin',nameKey=school?'representative':'name',fields={};
 const values=()=>Object.fromEntries(Object.entries(fields).map(([k,v])=>[k,v.value]));
 function add(key,label,value,max,type){const [l,i]=field(label,value,max,type);i.required=key===nameKey;fields[key]=i;f.append(l)}
 if(!staff){
  add(nameKey,school?'Representative':'Full name',profile[nameKey]||(!school?account.displayName:''),100);
  if(school)add('address','Address',profile.address,300);
  else{
   add('state','State',profile.state,100);
   const [l,s]=option('Gender',['Male','Female','Other','Prefer not to say'],profile.gender);s.required=false;fields.gender=s;f.append(l);
   if(role==='student')add('contactEmail','Contact email',profile.contactEmail||account.email,254,'email');
  }
  // Compare edited form values, not the entire historical profile document.
  // Missing or malformed legacy fields must not block unrelated edits.
  let baseline=values();
  const save=e('button','Save details','p4fa-primary');save.type='submit';f.append(save);c.append(f);const msg=status(c);
  f.onsubmit=async ev=>{
   ev.preventDefault();if(save.disabled)return;
   const submitted=values();let timer;
   try{
    const patch=buildProfilePatch(role,baseline,submitted);
    if(!Object.keys(patch).length){msg.textContent='No changes to save.';return}
    save.disabled=true;save.textContent='Saving…';Object.values(fields).forEach(i=>i.disabled=true);
    msg.textContent='Saving your details…';msg.dataset.state='pending';
    timer=setTimeout(()=>{if(c.isConnected)msg.textContent='Waiting for Firebase to confirm the save…'},6000);
    const result=await savePersonalDetails(ctx,baseline,submitted);
    Object.assign(profile,result.patch);baseline={...submitted};ctx.onProfile?.(profile);
    msg.dataset.state='approved';msg.textContent='Profile details saved.';
   }catch(err){
    msg.dataset.state='rejected';
    msg.textContent=err.code==='permission-denied'?'Firebase denied this profile update. No details were changed. Please ask the administrator to check profile permissions.':err.code==='unavailable'?'Cloud connection unavailable. Your edits are still here; try saving again.':(err.message||'Profile not saved. Please retry.');
   }finally{clearTimeout(timer);save.disabled=false;save.textContent='Save details';Object.values(fields).forEach(i=>i.disabled=false)}
  };
 }else c.append(e('strong',profile.name||account.displayName||'Administrator'));
 const email=e('div',undefined,'p4fa-current');email.append(e('small','Sign-in email'),e('strong',account.email||profile.email||'—'));c.append(email)
}
function avatarEditor(parent,ctx){
 const cardEl=card(parent,'Profile picture');cardEl.classList.add('p4fa-avatar-card');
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
 const bar=e('div',undefined,'p4fa-actions'),reset=button('Cancel',()=>{revision++;draft={...saved};mode=draft.kind==='photo'?'photo':'avatar';crop.hidden=true;file.value='';draw()}),save=button('Save picture',persist,'p4fa-primary');bar.append(reset,save);cardEl.append(bar);const msg=status(cardEl);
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
  file.disabled=busy;sliders.forEach(r=>r.disabled=busy);save.disabled=busy||(!retryable&&sameAvatar(saved,draft));reset.disabled=busy||sameAvatar(saved,draft);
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
  const onUpdate=result=>{if(cardEl.isConnected&&revision===rev){displaySync(result)}else if(result.mode==='cloud'||result.mode==='local'){ctx.onAvatar?.(result.state);if(cardEl.isConnected){saved={...result.state};syncMode=result.mode;retryable=result.mode==='local';draw()}}};
  await saveAvatar(ctx,choice,{onUpdate});if(cardEl.isConnected&&revision===rev){busy=false;draw()}
 }
 draw();const startRevision=revision;
 loadAvatar(ctx).then(result=>{if(!cardEl.isConnected||saveStarted)return;saved={...result.state};if(revision===startRevision){draft={...saved};mode=draft.kind==='photo'?'photo':'avatar'}syncMode=result.mode;retryable=!!result.pending;ctx.onAvatar?.(saved);draw();if(result.pending&&revision===startRevision&&global.navigator?.onLine!==false)persist()});
 const cleanup=new MutationObserver(()=>{if(!cardEl.isConnected){source?.close();cleanup.disconnect()}});cleanup.observe(document.body,{childList:true,subtree:true});
}
function profile(parent,ctx){const wrap=e('div',undefined,'p4fa-profile');parent.append(wrap);avatarEditor(wrap,ctx);personal(wrap,ctx);if(ctx.role!=='admin')curriculum(wrap,ctx);return wrap}
const api={boards,grades,avatars,targetValid,targetLabel,canSubmit,submitRequest,buildProfilePatch,savePersonalDetails,avatarRef,validAvatar,cleanAvatar,deviceRead,loadAvatar,saveAvatar,paint,row,card,icon,profile};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else global.P4FAccount=api;
})(typeof window!=='undefined'?window:globalThis);
