const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../paper-library.js'),'utf8');
function fixture(){
 const storage=new Map(),remote=new Map();let down=false;
 const ctx=vm.createContext({crypto:globalThis.crypto,localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)}});
 vm.runInContext(source,ctx);
 const cloud={async list(){if(down)throw Error('offline');return [...remote.values()]},async put(p){if(down)throw Error('offline');remote.set(p.id,JSON.parse(JSON.stringify(p)))}};
 return {storage,remote,down:v=>down=v,create:uid=>ctx.P4FPaperLibrary.create(uid,cloud)};
}
test('local papers auto sync, edits keep identity, offline deletions reconcile',async()=>{
 const x=fixture(),a=x.create('one');const p=a.save({fields:{fileName:'Vectors'},rows:[{question:'Q'}]});await a.sync();
 assert.ok(x.remote.has(p.id));const updated=a.save({...p,fields:{fileName:'Vectors 2'}});assert.equal(updated.id,p.id);await a.sync();
 x.down(true);a.remove(p.id);await a.sync();assert.equal(a.list().length,0);assert.equal(a.status().pending,1);
 x.down(false);await a.sync();assert.equal(x.remote.get(p.id).deleted,true);
 const reopened=x.create('one');await reopened.sync();assert.equal(reopened.list().length,0);
});
test('legacy browser papers migrate once and newer cloud copies win',async()=>{
 const x=fixture();x.storage.set('p4f-papers:one',JSON.stringify([{fields:{fileName:'old'},rows:[]}]));
 const a=x.create('one');const p=a.list()[0];assert.equal(p.createdAt,null);await a.sync();
 x.remote.set(p.id,{...p,fields:{fileName:'new'},updatedAt:p.updatedAt+1000});await a.sync();
 assert.equal(a.list()[0].fields.fileName,'new');assert.equal(x.create('one').list().length,1);
});
