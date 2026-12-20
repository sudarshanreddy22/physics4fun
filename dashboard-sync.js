// Private per-account activity. Small categories share one document each.
// Test attempts use separate documents so a long history never becomes one large write.
(() => {
  const limits={recent:15,days:730,seen:500,stars:500,diary:1000,practice:100,'student-visits':2000,'student-completed':2000};
  function identity(kind,x){
    if(kind==='recent'||kind==='stars'||kind==='student-visits'||kind==='student-completed')return [x.board,x.grade,x.slug,x.section,x.group,x.sheet,x.level].join('|');
    if(kind==='practice')return x.date+'|'+x.title;
    if(kind==='diary')return x.id||JSON.stringify([x.date,x.topic,x.notes]);
    return x;
  }
  const encoder=new TextEncoder();
  async function digest(s){
    const bytes=await crypto.subtle.digest('SHA-256',encoder.encode(s));
    return Array.from(new Uint8Array(bytes),n=>n.toString(16).padStart(2,'0')).join('');
  }
  function valid(kind,x){
    if(kind==='seen'||kind==='days')return typeof x==='string';
    if(!x||typeof x!=='object')return false;
    if(kind==='diary')return typeof x.date==='string'&&typeof x.notes==='string';
    if(kind==='practice')return typeof x.title==='string'&&Array.isArray(x.items)&&x.items.every(q=>q&&q.options)&&!!x.stats;
    return typeof x.section==='string'&&typeof x.slug==='string';
  }
  function connect({fs,db,uid,role,read,save,status,refresh}){
    let closed=false, failed=false, online=false;
    const stops=[],timers={},ready=new Set(),pending=new Set(),cloud=new Map();
    const kinds=['recent','days','seen','stars'];
    if(role==='teacher')kinds.push('diary');
    if(role==='student')kinds.push('practice','student-visits','student-completed');
    const activity=fs.collection(db,'users',uid,'dashboardActivity');
    const tests=fs.collection(db,'users',uid,'dashboardAttempts');
    const deleted=kind=>'removed-'+kind;
    const notify=()=>{
      if(closed)return;
      status(failed?'Saved on this device · Cloud sync unavailable':!online?'Saved on this device · Connecting to Firebase':pending.size?'Saving to Firebase…':'Synced with Firebase');
    };
    function fail(e){if(!closed){failed=true;notify();console.warn('Activity sync',e?.code||'unavailable')}}
    function send(ref,data,token){
      if(closed||pending.has(token))return;
      if(encoder.encode(JSON.stringify(data)).length>850000){fail();return}
      pending.add(token);notify();
      fs.setDoc(ref,data).catch(fail).finally(()=>{pending.delete(token);notify()});
    }
    function sync(kind){
      if(closed||!ready.has(kind))return;
      const server=cloud.get(kind)||[],merged=new Map(),local=read(kind);
      if(!local.every(value=>valid(kind,value)))return fail();
      const insert=row=>{
        if(!row||!Number.isFinite(row.at)||typeof row.id!=='string'||(!row.removed&&!valid(kind,row.value)))return;
        const old=merged.get(row.id);
        if(!old||row.at>old.at||(row.at===old.at&&row.removed&&!old.removed))merged.set(row.id,row);
      };
      server.forEach(insert);
      local.forEach((value,i)=>{
        if(!valid(kind,value))return;
        const id=identity(kind,value);
        const date=kind==='practice'?Date.parse(value.date):kind==='recent'?Date.parse(value.day):kind==='days'?Date.parse(value):0;
        const at=value.at||date||local.length-i;
        insert({id,at,value});
      });
      if(kind==='stars'||kind==='diary'||kind==='student-completed')read(deleted(kind)).forEach(insert);
      const rows=[...merged.values()].sort((a,b)=>b.at-a.at||a.id.localeCompare(b.id));
      const all=rows.filter(r=>!r.removed);
      if((kind==='diary'||kind==='stars')&&all.length>limits[kind])return fail();
      const live=all.slice(0,limits[kind]);
      const values=live.map(r=>r.value);
      const removed=rows.filter(r=>r.removed).slice(0,500);
      if(closed)return;
      if(JSON.stringify(local)!==JSON.stringify(values)){
        if(!save(kind,values))return fail();
        refresh(kind);
      }
      if(kind==='stars'||kind==='diary'||kind==='student-completed')save(deleted(kind),removed);
      if(kind==='practice'){
        const known=new Set(server.map(v=>v.id));
        for(const row of live)if(!known.has(row.id)){
          digest(row.id).then(id=>{
            if(!closed)send(fs.doc(tests,id),{date:row.at,data:JSON.stringify(row)},id);
          }).catch(fail);
        }
      } else {
        const data=JSON.stringify([...live,...removed]);
        if(!server.length&&!live.length&&!removed.length)return;
        if(data===JSON.stringify(server))return;
        const ref=fs.doc(activity,kind);
        if(encoder.encode(data).length>850000)return fail();
        if(pending.has(kind)){schedule(kind);return}
        pending.add(kind);notify();
        fs.runTransaction(db,async tx=>{
          const snap=await tx.get(ref);
          if(closed)return;
          const latest=snap.data()?.data||'[]';
          if(latest!==JSON.stringify(server)){schedule(kind);return}
          tx.set(ref,{data,updatedAt:fs.serverTimestamp()});
        }).catch(fail).finally(()=>{pending.delete(kind);notify()});
      }
    }
    function schedule(kind){
      clearTimeout(timers[kind]);
      timers[kind]=setTimeout(()=>sync(kind),kind==='recent'?1200:250);
    }
    function changed(kind,old,items){
      if(!kinds.includes(kind)||closed)return;
      if(kind==='stars'||kind==='diary'||kind==='student-completed'){
        const ids=new Set(items.map(x=>identity(kind,x)));
        const gone=old.filter(x=>!ids.has(identity(kind,x))).map(x=>({id:identity(kind,x),at:Date.now(),removed:true}));
        if(gone.length)save(deleted(kind),[...gone,...read(deleted(kind))].slice(0,500));
      }
      schedule(kind);
    }
    function watch(ref,accept){
      const listen=()=>stops.push(fs.onSnapshot(ref,{includeMetadataChanges:true},snap=>{
        if(closed||snap.metadata.hasPendingWrites)return;
        if(snap.metadata.fromCache){online=false;notify();return}
        try{accept(snap);online=ready.size===kinds.length;notify()}catch(e){fail(e)}
      },fail));
      listen();
    }
    notify();
    watch(activity,snap=>{
      const docs=new Map(snap.docs.map(d=>[d.id,d.data().data]));
      for(const kind of kinds.filter(k=>k!=='practice')){
        const rows=JSON.parse(docs.get(kind)||'[]');
        if(!Array.isArray(rows))continue;
        cloud.set(kind,rows);ready.add(kind);sync(kind);
      }
    });
    if(role==='student')watch(fs.query(tests,fs.orderBy('date','desc'),fs.limit(100)),snap=>{
      cloud.set('practice',snap.docs.map(d=>JSON.parse(d.data().data)));
      ready.add('practice');sync('practice');
    });
    return {changed,stop(){closed=true;stops.forEach(fn=>fn());Object.values(timers).forEach(clearTimeout)}};
  }
  window.p4fActivity={connect};
})();
