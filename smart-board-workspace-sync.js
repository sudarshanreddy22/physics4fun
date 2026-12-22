/* Account-scoped durable outbox. Completed interactions are queued off the ink rendering path. */
(()=>{
'use strict';
const C=window.P4FBoardBooksCore;
const DB='p4f-smart-board-outbox-v1',STORE='pending';
let service,uid,dbp,running=false,timer,failed='',report=()=>{},closed=false,lastReport='';
function database(){
 if(!dbp)dbp=new Promise((resolve,reject)=>{
  const r=indexedDB.open(DB,1);
  r.onupgradeneeded=()=>{const store=r.result.createObjectStore(STORE,{keyPath:'key'});store.createIndex('uid','uid')};
  r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);
 });
 return dbp;
}
async function operation(mode,fn){
 const db=await database();
 return new Promise((res,rej)=>{const tx=db.transaction(STORE,mode),store=tx.objectStore(STORE);let req;try{req=fn(store)}catch(e){rej(e);return}tx.oncomplete=()=>res(req?.result);tx.onerror=tx.onabort=()=>rej(tx.error||Error('Local queue unavailable'))});
}
const list=()=>operation('readonly',s=>s.index('uid').getAll(uid));
const remove=async rec=>{
 const db=await database();
 return new Promise((res,rej)=>{const tx=db.transaction(STORE,'readwrite'),s=tx.objectStore(STORE),q=s.get(rec.key);q.onsuccess=()=>{if(q.result?.version===rec.version)s.delete(rec.key)};tx.oncomplete=res;tx.onerror=tx.onabort=()=>rej(tx.error)})
};
function notify(message){if(message!==lastReport){lastReport=message;report(message)}}
const writing=()=>window.P4FBoardInk?.isBusy()===true;
function schedule(delay=400){clearTimeout(timer);if(!closed)timer=setTimeout(drain,delay)}
const locked=()=>closed||!service||service.auth.currentUser?.uid!==uid;
async function enqueue(type,id,value){
 if(locked())return;
 const version=crypto.randomUUID(),record={key:uid+':'+type+':'+id,uid,type,id,value,version};
 try{await operation('readwrite',s=>s.put(record));notify('Saved on device · Sync pending');schedule()}
 catch(e){notify('Local activity queue failed — keep this page open');console.warn('Smart Board outbox',e)}
}
function activity(value){return enqueue('event',crypto.randomUUID(),value)}
function file(id,value){return enqueue('file',id,value)}
const ref=(id)=>service.sdk.doc(service.db,'users',uid,'smartBoardFiles',id);
const part=(id,i)=>service.sdk.doc(service.db,'users',uid,'smartBoardFiles',id,'chunks',String(i));
async function writeFile(rec){
 const {sdk,db}=service,root=ref(rec.id),old=await sdk.getDocFromServer(root);
 if(locked())throw Error('Account changed');
 if(writing())throw Error('Ink busy');
 const prev=old.data()?.parts||0,deleted=rec.value===null,parts=deleted?[]:C.splitPayload(rec.value);
 const batch=sdk.writeBatch(db);
 parts.forEach((payload,i)=>batch.set(part(rec.id,i),{payload,version:rec.version}));
 for(let i=parts.length;i<Math.min(prev,40);i++)batch.delete(part(rec.id,i));
 batch.set(root,{parts:parts.length,deleted,version:rec.version,updatedAt:sdk.serverTimestamp()});
 await batch.commit();
}
const eventRef=id=>service.sdk.doc(service.db,'users',uid,'activityHistory','sb-'+id);
async function writeEvents(records){
 const {sdk,db}=service,batch=sdk.writeBatch(db);
 records.forEach(rec=>batch.set(eventRef(rec.id),{...rec.value,createdAt:sdk.serverTimestamp()}));
 try{await batch.commit();await Promise.all(records.map(remove))}
 catch(e){
  // A retried immutable create may already be present if the acknowledgement was lost.
  if(e.code==='permission-denied')await Promise.all(records.map(async rec=>{
   try{const snap=await sdk.getDocFromServer(eventRef(rec.id));if(snap.exists())await remove(rec)}catch{}
  }));
  throw e;
 }
}
async function drain(){
 if(running||locked())return;
 if(writing()){schedule(600);return}
 if(!navigator.onLine){notify('Offline · Changes queued');schedule(15000);return}
 running=true;
 try{
  let entries=await list();
  if(writing()){schedule(600);return}
  if(!entries.length){notify('All changes synced');failed='';return}
  notify('Syncing '+entries.length+' pending change'+(entries.length===1?'':'s')+'…');
  // Prioritize chronological audit records, but also process file snapshots in the same pass.
  const events=entries.filter(x=>x.type==='event').sort((a,b)=>a.value.occurredAt-b.value.occurredAt).slice(0,25);
  const files=entries.filter(x=>x.type==='file').slice(0,3);
  const results=await Promise.allSettled([
   events.length?writeEvents(events):Promise.resolve(),
   (async()=>{const writes=await Promise.allSettled(files.map(async rec=>{await writeFile(rec);await remove(rec)}));const err=writes.find(x=>x.status==='rejected');if(err)throw err.reason})()
  ]);
  const err=results.find(x=>x.status==='rejected');
  if(err)throw err.reason;
  failed='';entries=await list();notify(entries.length?'Saved on device · '+entries.length+' pending':'All changes synced');
  if(entries.length)schedule(100);
 }catch(e){
  if(e.message==='Ink busy'){schedule(600);return}
  failed=e.code==='permission-denied'?'Cloud access pending — Firebase rules required':e.message?.includes('too large')?'Large board saved locally — export a backup':'Cloud unavailable · Saved on device';
  notify(failed);console.warn('Smart Board sync',e);schedule(12000);
 }finally{running=false}
}
async function restore(){
 const {sdk,db}=service,queued=await list(),pending=new Set(queued.filter(x=>x.type==='file').map(x=>x.id));
 const snap=await sdk.getDocsFromServer(sdk.collection(db,'users',uid,'smartBoardFiles'));
 const data={};
 for(const doc of snap.docs){
  if(locked())throw Error('Account changed');
  const meta=doc.data();
  if(pending.has(doc.id))continue;
  if(meta.deleted){data[doc.id]=null;continue}
  if(!Number.isInteger(meta.parts)||meta.parts<1||meta.parts>40)continue;
  const parts=await sdk.getDocsFromServer(sdk.collection(db,'users',uid,'smartBoardFiles',doc.id,'chunks'));
  const byIndex=new Map(parts.docs.map(x=>[x.id,x.data()]));
  const chunks=Array.from({length:meta.parts},(_,i)=>byIndex.get(String(i)));
  if(chunks.some(x=>!x||x.version!==meta.version||typeof x.payload!=='string'))continue;
  try{data[doc.id]=C.joinPayload(chunks.map(x=>x.payload))}catch{}
 }
 // Pending local file states always win when reopening offline edits.
 for(const rec of queued.filter(x=>x.type==='file'))data[rec.id]=rec.value;
 return data;
}
async function start(s,user,callback){
 service=s;uid=user.uid;report=callback;closed=false;lastReport='';
 await database();
 window.addEventListener('online',()=>schedule(0));window.addEventListener('offline',()=>notify('Offline · Changes queued'));
 return {restore,pending:async()=>Object.fromEntries((await list()).filter(x=>x.type==='file').map(x=>[x.id,x.value])),activity,file,drain:()=>schedule(0),stop(){closed=true;clearTimeout(timer)}};
}
window.P4FBoardWorkspaceSync={start};
})();
