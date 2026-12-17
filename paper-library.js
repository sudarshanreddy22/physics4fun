/* Private editable paper library, with local-first storage and cloud reconciliation. */
(function(g){
  'use strict';
  const clone=x=>JSON.parse(JSON.stringify(x));
  const valid=p=>p&&typeof p.id==='string'&&typeof p.updatedAt==='number'&&(p.deleted||p.fields&&Array.isArray(p.rows));
  function create(uid,cloud,changed=()=>{}){
    const key='p4f-paper-library:'+uid, oldKey='p4f-papers:'+uid;
    let items=new Map(), pending=new Set(), error='', synced=false, queue=Promise.resolve(), disposed=false;
    try{
      const data=JSON.parse(localStorage.getItem(key)||'null');
      if(data){for(const p of data.items||[])if(valid(p))items.set(p.id,p);pending=new Set((data.pending||[]).filter(id=>items.has(id)))}
      else for(const p of JSON.parse(localStorage.getItem(oldKey)||'[]')){
        if(!p?.fields||!Array.isArray(p.rows))continue;
        const id=crypto.randomUUID();items.set(id,{...p,id,createdAt:null,updatedAt:Date.now(),favorite:false});pending.add(id);
      }
    }catch{error='Browser storage unavailable.'}
    function store(){
      try{localStorage.setItem(key,JSON.stringify({items:[...items.values()],pending:[...pending]}));return true}
      catch{error='Browser storage full. Keep the draft open and download a copy.';return false}
    }
    function list(){return [...items.values()].filter(p=>!p.deleted)}
    function notify(){if(!disposed)changed(list(),{pending:pending.size,synced,error})}
    async function reconcile(){
      if(disposed||!cloud)return;
      try{
        const remote=await cloud.list();if(disposed)return;
        for(const p of remote){
          if(!valid(p))continue;
          const local=items.get(p.id);
          if(!local||p.updatedAt>=local.updatedAt){items.set(p.id,p);pending.delete(p.id)}
        }
        for(const id of [...pending]){
          const p=items.get(id);if(!p)continue;
          await cloud.put(p);if(disposed)return;
          if(items.get(id)===p)pending.delete(id);
        }
        synced=true;error='';
      }catch(e){error='Cloud sync unavailable; saved on this device. '+(e?.code==='permission-denied'?'Firebase rules may need updating.':'Retry when connected.')}
      store();notify();
    }
    function sync(){queue=queue.catch(()=>{}).then(reconcile);return queue}
    function save(p){
      const prev=items.get(p.id),id=p.id||crypto.randomUUID(),now=Math.max(Date.now(),(prev?.updatedAt||0)+1);
      const data=clone({...p,id,createdAt:p.createdAt??prev?.createdAt??now,updatedAt:now});
      items.set(id,data);pending.add(id);store();notify();sync();return data;
    }
    function remove(id){if(items.has(id))save({id,deleted:true,createdAt:items.get(id).createdAt})}
    store();
    return {list,save,remove,sync,status:()=>({pending:pending.size,synced,error}),dispose(){disposed=true}};
  }
  g.P4FPaperLibrary={create};
})(globalThis);
