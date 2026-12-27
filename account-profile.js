/* Shared account UI. Curriculum requests never write the approved profile. */
(function(global){
'use strict';
const boards=['CBSE','AP State','CBSE with IIT Foundation','CISCE Cambridge','CISCE Cambridge with IIT Foundation','AP State with IIT Foundation','ICSE with IIT Foundation','Cambridge with IIT Foundation','ICSE','State Board'];
const grades=Array.from({length:12},(_,i)=>String(i+1));
const avatars={default:'',atom:'⚛️',rocket:'🚀',book:'📚',star:'⭐',planet:'🪐',bulb:'💡',robot:'🤖',leaf:'🌿',astronaut:'🧑‍🚀',scientist:'🧑‍🔬',owl:'🦉',fox:'🦊',panda:'🐼',cat:'🐱',tiger:'🐯',dolphin:'🐬',butterfly:'🦋',telescope:'🔭',magnet:'🧲'};
const e=(tag,t,cls)=>{const n=document.createElement(tag);if(t!==undefined)n.textContent=t;if(cls)n.className=cls;return n};
const button=(t,fn,cls)=>{const b=e('button',t,cls);b.type='button';b.onclick=fn;return b};
const iconPaths={profile:'M20 21v-2a7 7 0 0 0-14 0v2 M17 7a5 5 0 1 1-10 0 5 5 0 0 1 10 0',settings:'M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2 M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0',logout:'M9 4H4v16h5m5-12 4 4-4 4m-6-4h12',appearance:'M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11z',sync:'M20 7a9 9 0 0 0-15 2M20 3v5h-5M4 17a9 9 0 0 0 15-2M4 21v-5h5',shield:'M12 2l8 4v6c0 5-4 8-8 10-4-2-8-5-8-10V6z M8 12l3 3 5-6'};
function icon(key){const n=e('span',undefined,'p4fa-icon');n.setAttribute('aria-hidden','true');const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','1.8');svg.setAttribute('stroke-linecap','round');svg.setAttribute('stroke-linejoin','round');const path=document.createElementNS(svg.namespaceURI,'path');path.setAttribute('d',iconPaths[key]||iconPaths.profile);svg.append(path);n.append(svg);return n}
function row(label,detail,key,fn){const b=button('',fn,'p4fa-row'),info=e('span',undefined,'p4fa-row-info');info.append(e('strong',label));if(detail)info.append(e('small',detail));b.append(icon(key),info,e('span','›','p4fa-chevron'));return b}
const card=(parent,title)=>{const c=e('div',undefined,'p4fa-card');if(title)c.append(e('h3',title));parent.append(c);return c};
const status=(parent)=>{const s=e('p','','p4fa-status');s.setAttribute('role','status');parent.append(s);return s};
const titleCase=s=>String(s||'').charAt(0).toUpperCase()+String(s||'').slice(1);
function avatarRef(ctx){return ctx.fs.doc(ctx.db,ctx.role==='school'?'schools':'users',ctx.uid,'preferences','avatar')}
function paint(target,state,ctx){if(!target)return;target.replaceChildren();if(state?.kind==='photo'&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(state.value)){const img=e('img');img.src=state.value;img.alt='Profile photo';target.append(img)}else{const name=String(ctx.profile?.name||ctx.account?.displayName||'P4F').trim();target.textContent=avatars[state?.value]||name.split(/\s+/).slice(0,2).map(x=>x[0]||'').join('').toUpperCase()||'P4F'}}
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
function personal(parent,ctx){
 const c=card(parent,'Personal details'),f=e('form',undefined,'p4fa-form');const {profile,role,account,fs,db,uid}=ctx;
 const school=role==='school',staff=role==='admin',nameKey=school?'representative':'name',fields={};
 function add(key,label,value,max,type){const [l,i]=field(label,value,max,type);fields[key]=i;f.append(l)}
 if(!staff){add(nameKey,school?'Representative':'Full name',profile[nameKey]||(!school?account.displayName:''),100);
 if(school)add('address','Address',profile.address,300);else{add('state','State',profile.state,100);const [l,s]=option('Gender',['Male','Female','Other','Prefer not to say'],profile.gender);s.required=false;fields.gender=s;f.append(l);if(role==='student')add('contactEmail','Contact email',profile.contactEmail||account.email,254,'email')}
 const save=e('button','Save details','p4fa-primary');save.type='submit';f.append(save);c.append(f);const msg=status(c);
 f.onsubmit=async ev=>{ev.preventDefault();if(save.disabled)return;const patch={};for(const [k,v] of Object.entries(fields)){if(k==='gender'&&!v.value)continue;patch[k]=v.value.trim()}if(!patch[nameKey]||(!school&&!patch.state)){msg.textContent=school?'Enter a representative name.':'Enter a name and state.';return}save.disabled=true;try{await fs.updateDoc(fs.doc(db,school?'schools':'users',uid),patch);Object.assign(profile,patch);ctx.onProfile?.(profile);msg.textContent='Profile saved.'}catch(err){msg.textContent='Profile not saved. '+(err.code||'Please retry.')}finally{save.disabled=false}};
 }else c.append(e('strong',profile.name||account.displayName||'Administrator'));
 const email=e('div',undefined,'p4fa-current');email.append(e('small','Sign-in email'),e('strong',account.email||profile.email||'—'));c.append(email)
}
function avatarEditor(parent,ctx){
 const c=card(parent,'Profile picture'),preview=e('div',undefined,'p4fa-preview'),choices=e('div',undefined,'p4fa-avatars');let draft={kind:'avatar',value:'default'},saved={...draft},source=null,busy=false,ready=false;
 c.append(preview,choices);const file=e('input');file.type='file';file.accept='image/jpeg,image/png,image/webp';file.setAttribute('aria-label','Upload profile photo');
 const upload=e('label','Upload photo');upload.className='p4fa-upload';upload.append(file);c.append(upload);const crop=e('div',undefined,'p4fa-crop');crop.hidden=true;c.append(crop);
 const sliders=[['Zoom',1,3,1],['Horizontal',0,100,50],['Vertical',0,100,50]].map(([label,min,max,v])=>{const l=e('label',label),r=e('input');r.type='range';r.min=min;r.max=max;r.value=v;r.step=min===1?.01:1;r.oninput=recrop;l.append(r);crop.append(l);return r});
 const bar=e('div',undefined,'p4fa-actions');const reset=button('Cancel',()=>{draft={...saved};crop.hidden=true;draw()}),save=button('Save picture',persist,'p4fa-primary');bar.append(reset,save);c.append(bar);const msg=status(c);
 function draw(){paint(preview,draft,ctx);for(const b of choices.children){b.setAttribute('aria-pressed',String(draft.kind==='avatar'&&b.dataset.avatar===draft.value));b.disabled=busy||!ready}file.disabled=busy||!ready;save.disabled=busy||!ready||JSON.stringify(saved)===JSON.stringify(draft);reset.disabled=busy||!ready}
 for(const [key,symbol] of Object.entries(avatars)){const b=button(symbol||'Aa',()=>{draft={kind:'avatar',value:key};crop.hidden=true;draw()});b.dataset.avatar=key;b.title=titleCase(key);b.setAttribute('aria-label',titleCase(key)+' avatar');choices.append(b)}
 function recrop(){if(!source)return;const side=Math.min(source.width,source.height)/Number(sliders[0].value),canvas=e('canvas');canvas.width=canvas.height=192;const g=canvas.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,192,192);g.drawImage(source,(source.width-side)*Number(sliders[1].value)/100,(source.height-side)*Number(sliders[2].value)/100,side,side,0,0,192,192);draft={kind:'photo',value:canvas.toDataURL('image/jpeg',.78)};draw()}
 file.onchange=async()=>{const f=file.files?.[0];if(!f)return;if(f.size>10*1024*1024||!['image/jpeg','image/png','image/webp'].includes(f.type)){msg.textContent='Choose a JPG, PNG or WebP under 10 MB.';return}busy=true;draw();try{const img=await createImageBitmap(f);if(!c.isConnected){img.close();return}source?.close();source=img;sliders[0].value=1;sliders[1].value=sliders[2].value=50;crop.hidden=false;recrop();msg.textContent='Adjust the crop, then save.'}catch{msg.textContent='Unable to open this photo.'}finally{busy=false;draw()}};
 async function persist(){if(save.disabled)return;busy=true;draw();try{await ctx.fs.setDoc(avatarRef(ctx),{...draft,updatedAt:ctx.fs.serverTimestamp()});saved={...draft};ctx.onAvatar?.(saved);msg.textContent='Profile picture saved.'}catch(err){msg.textContent='Picture not saved. '+(err.code||'Please retry.')}finally{busy=false;draw()}}
 draw();ctx.fs.getDoc(avatarRef(ctx)).then(s=>{if(c.isConnected){if(s.exists()){const x=s.data();saved=draft={kind:x.kind,value:x.value}}ready=true;draw()}}).catch(()=>{if(c.isConnected)msg.textContent='Could not load picture. Refresh to retry.'});
 const cleanup=new MutationObserver(()=>{if(!c.isConnected){source?.close();cleanup.disconnect()}});cleanup.observe(document.body,{childList:true,subtree:true});
}
function profile(parent,ctx){const wrap=e('div',undefined,'p4fa-profile');parent.append(wrap);avatarEditor(wrap,ctx);personal(wrap,ctx);if(ctx.role!=='admin')curriculum(wrap,ctx);return wrap}
const api={boards,grades,avatars,targetValid,targetLabel,canSubmit,submitRequest,avatarRef,paint,row,card,icon,profile};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else global.P4FAccount=api;
})(typeof window!=='undefined'?window:globalThis);
