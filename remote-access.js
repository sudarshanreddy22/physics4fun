/* Shared, consent-based remote transport. Invitation and lesson state are separate. */
(()=>{
'use strict';
const SESSION='remoteSessionsV2', INVITE='remotePairingsV2', LIFE=7200000, PAIR=300000;
const uid=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,'0')).join('');
const expired=d=>!d||d.expires?.toMillis()<=Date.now();
function cleanState(value){const {remoteNote,...state}=value;return state}
async function createV2Host({sdk,db,auth,authSDK,user,state,apply,onPending,onEnded,path}){
 const id=uid(),ref=sdk.doc(db,SESSION,id),invite=sdk.doc(db,INVITE,id),notes=sdk.doc(db,SESSION,id,'private','notes');
 const now=Date.now(),expires=sdk.Timestamp.fromMillis(now+LIFE),pairUntil=sdk.Timestamp.fromMillis(now+PAIR);
 const initial=state(),batch=sdk.writeBatch(db);
 batch.set(ref,{owner:user.uid,controller:null,expires,state:cleanState(initial),command:null});
 batch.set(invite,{owner:user.uid,expires,pairUntil,status:'waiting',candidate:null,name:'',email:'',photo:''});
 if(initial.remoteNote!==undefined)batch.set(notes,{text:initial.remoteNote});
 await batch.commit();
 let closed=false,ending=false,latest=null,sessionData=null,last='',signature=JSON.stringify(cleanState(initial)),lastNote=initial.remoteNote,off=[],listeners=new Set(),timer,expiry,pairTimer;
 const url=new URL(path,location.href);url.searchParams.set('v','15');url.hash=id;
 const notify=()=>listeners.forEach(fn=>fn(latest));
 function cleanup(message){if(closed)return;closed=true;clearInterval(timer);clearTimeout(expiry);clearTimeout(pairTimer);off.forEach(fn=>fn());listeners.clear();onEnded?.(message)}
 async function stop(){if(closed||ending)return;ending=true;try{const b=sdk.writeBatch(db);b.delete(ref);b.delete(invite);if(initial.remoteNote!==undefined)b.delete(notes);await b.commit();cleanup('Session ended')}finally{ending=false}}
 async function decide(approve){
  if(closed||latest?.status!=='pending')throw Error('Request is no longer available');
  const candidate=latest.candidate,b=sdk.writeBatch(db);
  b.update(invite,{status:approve?'approved':'rejected'});
  if(approve)b.update(ref,{controller:candidate,command:null});
  await b.commit();
 }
 function publish(){
  if(closed)return;
  const value=state(),next=cleanState(value),sig=JSON.stringify(next);
  if(sig!==signature){signature=sig;sdk.updateDoc(ref,{state:next}).catch(()=>{signature=''})}
  if(value.remoteNote!==undefined&&value.remoteNote!==lastNote){lastNote=value.remoteNote;sdk.setDoc(notes,{text:lastNote}).catch(()=>{lastNote=undefined})}
 }
 off.push(sdk.onSnapshot(invite,s=>{
  if(!s.exists()){cleanup('Session ended');return}
  const prev=latest;latest=s.data();notify();
  if(latest.status==='pending'&&prev?.status!=='pending')onPending?.();
 },e=>cleanup(e.message)));
 off.push(sdk.onSnapshot(ref,s=>{
  if(!s.exists()){cleanup('Session ended');return}
  sessionData=s.data();const cmd=sessionData.command;
  if(expired(sessionData)||closed||!cmd||cmd.id===last||![user.uid,sessionData.controller].includes(cmd.sender))return;
  last=cmd.id;try{apply(cmd);publish()}catch(e){console.warn('Remote command failed',e)}finally{
   sdk.runTransaction(db,async tx=>{const snap=await tx.get(ref);if(snap.exists()&&snap.data().command?.id===cmd.id)tx.update(ref,{command:null})}).catch(()=>{});
  }
 },e=>cleanup(e.message)));
 off.push(authSDK.onAuthStateChanged(auth,u=>{if(u?.uid!==user.uid)cleanup('Signed out')}));
 timer=setInterval(publish,450);expiry=setTimeout(()=>stop().catch(()=>cleanup('Session expired')),LIFE);
 pairTimer=setTimeout(notify,PAIR);
 return {url:url.href,stop,decide,publish,subscribe(fn){listeners.add(fn);fn(latest);return()=>listeners.delete(fn)},get closed(){return closed},get invitation(){return latest}};
}
async function connectV2({sdk,db,auth,authSDK,user,id,onState,onStatus,onError,deck}){
 if(!/^[a-f0-9]{32}$/.test(id))throw Error('Invalid pairing link');
 if(!user)throw Error('Sign in to Physics4Fun with your registered account and reopen this link.');
 const ref=sdk.doc(db,SESSION,id),invite=sdk.doc(db,INVITE,id),notes=sdk.doc(db,SESSION,id,'private','notes');
 let ready=false,closed=false,requested=false,sessionOff=null,notesOff=null,inviteOff=null,authOff=null,expiryTimer=null,owner=false,latest=null,privateNote='',queue=Promise.resolve();
 const disconnect=()=>{closed=true;ready=false;sessionOff?.();notesOff?.();inviteOff?.();authOff?.();clearTimeout(expiryTimer)};
 const fail=m=>{if(closed)return;disconnect();onError(m)};
 const deliver=()=>{if(latest&&ready)onState({...latest.state,remoteNote:owner?privateNote:undefined},latest)};
 function listen(){
  if(sessionOff||closed)return;
  sessionOff=sdk.onSnapshot(ref,s=>{
   if(closed)return;const d=s.data();if(!s.exists()||expired(d)||(d.owner!==user.uid&&d.controller!==user.uid)||!deck(d.state?.deck)){fail('Session ended or access revoked. Scan a new QR code.');return}
   latest=d;ready=true;deliver();
  },e=>fail(e.code==='permission-denied'?'Remote access ended or was revoked. Scan a new QR code.':e.message));
  if(owner)notesOff=sdk.onSnapshot(notes,s=>{privateNote=s.data()?.text||'';deliver()},()=>{});
 }
 inviteOff=sdk.onSnapshot(invite,async s=>{
  if(closed)return;
  const d=s.data();if(!s.exists()||expired(d)){fail('Session ended or expired. Scan a new QR code.');return}
  if(!expiryTimer)expiryTimer=setTimeout(()=>fail('Session expired. Scan a new QR code.'),Math.max(0,d.expires.toMillis()-Date.now()));
  owner=d.owner===user.uid;if(owner){listen();return}
  if(d.candidate===user.uid){if(d.status==='approved')listen();else if(d.status==='rejected')fail('Host declined the connection request.');else onStatus('Waiting for host approval…');return}
  if(d.status!=='waiting'||d.pairUntil.toMillis()<=Date.now()){fail('Pairing unavailable. Ask the host for a new QR code.');return}
  if(requested)return;requested=true;onStatus('Requesting host approval…');
  try{
   const {claims}=await user.getIdTokenResult();
   if(closed)return;
   await sdk.updateDoc(invite,{candidate:user.uid,status:'pending',name:typeof claims.name==='string'?claims.name:'',email:typeof claims.email==='string'?claims.email:'',photo:typeof claims.picture==='string'?claims.picture:''});
  }catch(e){fail(e.code==='permission-denied'?'Pairing unavailable. Check your account is active and ask for a new QR code.':e.message)}
 },e=>fail(e.code==='permission-denied'?'Pairing unavailable. Ask the host for a new QR code and sign in with an active account.':e.message));
 authOff=authSDK.onAuthStateChanged(auth,u=>{if(u?.uid!==user.uid)fail('Signed out. Pair again.')});
 return {get ready(){return ready&&!closed},disconnect,send(cmd){
  if(!ready||closed)return Promise.reject(Error('Remote is not connected'));
  queue=queue.catch(()=>{}).then(async()=>{
   if(closed)throw Error('Remote disconnected');
   const command={...cmd,id:uid(),sender:user.uid};
   // Wait for the previous command to be consumed; avoid overwriting ink or navigation.
   for(let i=0;i<25;i++){
    if(closed)throw Error('Remote disconnected');
    const sent=await sdk.runTransaction(db,async tx=>{const s=await tx.get(ref);if(!s.exists()||expired(s.data()))throw Error('Session ended');if(s.data().command!==null)return false;tx.update(ref,{command});return true});
    if(sent)return;
    await new Promise(r=>setTimeout(r,140));
   }
   throw Error('Host did not confirm the previous command.');
  });return queue;
 }};
}
// A rules rollout must not break existing same-account remotes. Legacy invitations
// are explicitly labelled and are still protected by the original owner-only rules.
async function createLegacyHost({sdk,db,auth,authSDK,user,state,apply,onEnded,path}){
 const id=uid(),ref=sdk.doc(db,'pptRemoteSessions',id),expires=sdk.Timestamp.fromMillis(Date.now()+LIFE);
 const url=new URL(path,location.href);url.searchParams.set('v','14');url.hash=id;
 await sdk.setDoc(ref,{owner:user.uid,expires,state:state(),command:null});
 let closed=false,last='',sig='',off,authOff,timer,expiry;
 function cleanup(message){if(closed)return;closed=true;off?.();authOff?.();clearInterval(timer);clearTimeout(expiry);onEnded?.(message)}
 async function stop(){if(closed)return;await sdk.deleteDoc(ref);cleanup('Session ended')}
 function publish(){if(closed)return;const v=state(),next=JSON.stringify(v);if(next!==sig){sig=next;sdk.updateDoc(ref,{state:v}).catch(()=>{sig=''})}}
 off=sdk.onSnapshot(ref,s=>{if(!s.exists()){cleanup('Session ended');return}const c=s.data().command;if(!c||c.id===last)return;last=c.id;try{apply(c);publish()}finally{sdk.runTransaction(db,async tx=>{const d=await tx.get(ref);if(d.exists()&&d.data().command?.id===c.id)tx.update(ref,{command:null})}).catch(()=>{})}},e=>cleanup(e.message));
 authOff=authSDK.onAuthStateChanged(auth,u=>{if(u?.uid!==user.uid)cleanup('Signed out')});timer=setInterval(publish,450);expiry=setTimeout(()=>stop().catch(()=>cleanup('Session expired')),LIFE);
 return {url:url.href,stop,publish,legacy:true,get closed(){return closed}};
}
async function createHost(options){try{return await createV2Host(options)}catch(e){if(e.code!=='permission-denied')throw e;return createLegacyHost(options)}}
async function connectLegacy({sdk,db,auth,authSDK,user,id,onState,onError,deck}){
 if(!/^[a-f0-9]{32}$/.test(id))throw Error('Invalid pairing link');if(!user)throw Error('Sign in with the host account for this legacy pairing link.');
 const ref=sdk.doc(db,'pptRemoteSessions',id);let ready=false,closed=false,off,authOff,queue=Promise.resolve();
 const disconnect=()=>{closed=true;ready=false;off?.();authOff?.()};
 const fail=m=>{if(!closed){disconnect();onError(m)}};
 off=sdk.onSnapshot(ref,s=>{if(closed)return;const d=s.data();if(!s.exists()||expired(d)||d.owner!==user.uid||!deck(d.state?.deck)){fail('Session ended. Pair again.');return}ready=true;onState(d.state,d)},e=>fail(e.code==='permission-denied'?'This QR uses same-account pairing only. Ask the host for a new QR after the rules update.':e.message));
 authOff=authSDK.onAuthStateChanged(auth,u=>{if(u?.uid!==user.uid)fail('Signed out. Pair again.')});
 return {get ready(){return ready&&!closed},disconnect,send(cmd){if(!ready||closed)return Promise.reject(Error('Remote not connected'));queue=queue.catch(()=>{}).then(async()=>{for(let i=0;i<25;i++){if(closed)throw Error('Remote disconnected');const sent=await sdk.runTransaction(db,async tx=>{const snap=await tx.get(ref);if(!snap.exists()||expired(snap.data()))throw Error('Session ended');if(snap.data().command!==null)return false;tx.update(ref,{command:{...cmd,id:uid()}});return true});if(sent)return;await new Promise(r=>setTimeout(r,140))}throw Error('Host did not confirm the previous command.')});return queue}};
}
async function connect(options){return new URL(location.href).searchParams.get('v')==='15'?connectV2(options):connectLegacy(options)}
window.P4FRemoteAccess={createHost,connect};
})();
