const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../paper-integrations.js'),'utf8');
const config={clientId:'123-test.apps.googleusercontent.com',apiKey:'browser-restricted-key',projectNumber:'123'};
const scope='https://www.googleapis.com/auth/drive.file';
function fixture(){
  const calls=[],auths=[],pickers=[],timers=new Map(),storage=new Map(),preferences=new Map();let nextTimer=0,nextStatus=200;
  class DocsView{setIncludeFolders(){return this}setSelectFolderEnabled(){return this}setMimeTypes(){return this}}
  class PickerBuilder{
    setOAuthToken(s){this.token=s;return this}setDeveloperKey(){return this}setAppId(){return this}setOrigin(){return this}addView(){return this}setTitle(){return this}setCallback(fn){this.callback=fn;return this}build(){pickers.push(this);return this}setVisible(v){this.visible=v}
  }
  const context=vm.createContext({localStorage:{getItem:k=>preferences.get(k)||null,setItem:(k,v)=>preferences.set(k,v),removeItem:k=>preferences.delete(k)},sessionStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},Blob,AbortSignal,crypto:globalThis.crypto,location:{origin:'https://physics4fun.in'},setTimeout(fn){const id=++nextTimer;timers.set(id,fn);return id},clearTimeout(id){timers.delete(id)},google:{accounts:{oauth2:{initTokenClient(options){const auth={options,requestAccessToken(params){this.params=params}};auths.push(auth);return auth},initCodeClient(options){const auth={options,requestCode(){}};auths.push(auth);return auth}}},picker:{DocsView,PickerBuilder,ViewId:{FOLDERS:'folders'},Action:{PICKED:'picked',CANCEL:'cancel'}}},fetch:async(url,options)=>{
    calls.push({url,options});const token=options.headers.Authorization;
    if(url.includes('/about?'))return Response.json({user:{emailAddress:token.includes('teacher')?'teacher@example.test':'admin@example.test',displayName:'Staff'}});
    if(nextStatus!==200)return new Response('',{status:nextStatus});
    return Response.json({id:'saved123',name:'Paper.pdf'});
  }});
  vm.runInContext(source,context);
  const create=(uid,server)=>context.P4FIntegrations.createDriveSession(uid,server);
  const authorize=(i,token)=>auths[i].options.callback({access_token:token,scope,expires_in:3600});
  return {create,calls,auths,pickers,timers,authorize,storage,preferences,setUploadStatus:n=>nextStatus=n};
}
const file=new File(['test'],'Paper.pdf',{type:'application/pdf'});
test('missing Drive configuration is explicitly unavailable',async()=>{
  const {create}=fixture(),session=create();await session.configure(null);
  assert.equal(session.state().phase,'not-configured');await assert.rejects(session.connect(),/setup is not complete/);
});
test('staff connections require account selection, use only drive.file, never expose a token',async()=>{
  const f=fixture(),admin=f.create(),teacher=f.create();await admin.configure(config);await teacher.configure(config);
  const p=admin.connect(),q=teacher.connect();
  assert.equal(f.auths[0].options.scope,scope);assert.equal(f.auths[0].options.include_granted_scopes,false);assert.match(f.auths[0].params.prompt,/select_account/);
  await f.authorize(0,'admin-token');await f.authorize(1,'teacher-token');await p;await q;
  assert.equal(admin.state().account.email,'admin@example.test');assert.equal(teacher.state().account.email,'teacher@example.test');
  assert.ok(!JSON.stringify(admin.state()).includes('admin-token'));
  const a=admin.chooseFolder(),b=teacher.chooseFolder();f.pickers[0].callback({action:'picked',docs:[{id:'admin-destination',name:'Admin papers'}]});f.pickers[1].callback({action:'picked',docs:[{id:'teacher-destination',name:'Teacher papers'}]});await a;await b;
  const result=await teacher.save(file);assert.equal(result.folderName,'Teacher papers');
  const upload=f.calls.at(-1);assert.equal(upload.options.headers.Authorization,'Bearer teacher-token');assert.match(await upload.options.body.text(),/"parents":\["teacher-destination"\]/);assert.doesNotMatch(await upload.options.body.text(),/admin-destination/);
  teacher.disconnect();assert.equal(teacher.state().connected,false);assert.equal(teacher.state().folder,null);assert.equal(admin.state().connected,true);admin.disconnect();
});
test('cancelling folder selection does not upload and expiry clears connection',async()=>{
  const f=fixture(),session=f.create();await session.configure(config);const c=session.connect();await f.authorize(0,'teacher-token');await c;
  const p=session.chooseFolder();f.pickers[0].callback({action:'cancel'});assert.equal(await p,null);assert.equal(session.state().folder,null);assert.equal(f.calls.length,1);
  const p2=session.chooseFolder();f.pickers[1].callback({action:'picked',docs:[{id:'folder',name:'Papers'}]});await p2;f.setUploadStatus(401);
  await assert.rejects(session.save(file),/expired/);assert.equal(session.state().phase,'expired');assert.equal(session.state().connected,false);assert.equal(session.state().folder.id,'folder');
});
test('sign-out cancels pending authorization, ignores delayed callbacks',async()=>{
  const f=fixture(),session=f.create();await session.configure(config);const c=session.connect();
  const cancelled=assert.rejects(c,/cancelled/);session.disconnect();await cancelled;await f.authorize(0,'admin-token');
  assert.equal(session.state().connected,false);assert.equal(f.calls.length,0);
});
test('denied Drive scope does not connect or request account info',async()=>{
 const f=fixture(),session=f.create();await session.configure(config);const c=session.connect();const rejected=assert.rejects(c,/Please grant/);
 await f.auths[0].options.callback({access_token:'wrong-scope-token',expires_in:3600,scope:'email'});await rejected;
 assert.equal(session.state().connected,false);assert.equal(f.calls.length,0);
});
test('folder picker cancel from a save with no selected destination returns null',async()=>{
 const f=fixture(),session=f.create();await session.configure(config);const c=session.connect();await f.authorize(0,'teacher-token');await c;
 const saving=session.save(file);assert.equal(f.pickers.length,1);f.pickers[0].callback({action:'cancel'});assert.equal(await saving,null);assert.equal(f.calls.length,1);session.disconnect();
});


test('same-tab reload restores a verified, unexpired account and folder; signout and account isolation',async()=>{
 const f=fixture(),first=f.create('staff1');await first.configure(config);
 const c=first.connect();await f.authorize(0,'admin-token');await c;
 const pick=first.chooseFolder();f.pickers[0].callback({action:'picked',docs:[{id:'folder-a',name:'Papers'}]});await pick;
 const restored=f.create('staff1');restored.check();await restored.configure(config);
 assert.equal(restored.state().connected,true);assert.equal(restored.state().folder.id,'folder-a');assert.equal(f.auths.length,1);
 const other=f.create('staff2');await other.configure(config);assert.equal(other.state().connected,false);
 restored.disconnect();const next=f.create('staff1');await next.configure(config);assert.equal(next.state().connected,false);
});


test('browser reopening remembers account and destination without persisting an access token in localStorage',async()=>{
 const f=fixture(),first=f.create('staff1');await first.configure(config);
 const c=first.connect();await f.authorize(0,'admin-token');await c;
 const picking=first.chooseFolder();f.pickers[0].callback({action:'picked',docs:[{id:'folder-a',name:'Papers'}]});await picking;
 first.dispose();f.storage.clear();
 const reopened=f.create('staff1');await reopened.configure(config);
 assert.equal(reopened.state().phase,'remembered');assert.equal(reopened.state().folder.id,'folder-a');
 assert.doesNotMatch(JSON.stringify([...f.preferences]),/admin-token/);
 const c2=reopened.connect();assert.equal(f.auths[1].params.login_hint,'admin@example.test');
 await f.authorize(1,'admin-token-renewed');await c2;
 assert.equal(reopened.state().folder.id,'folder-a');reopened.disconnect();
 assert.equal(f.preferences.size,0);
});
test('late popup-close after successful authorisation never invalidates Drive',async()=>{
 const f=fixture(),session=f.create('staff1');await session.configure(config);const connecting=session.connect();
 const processing=f.authorize(0,'admin-token');f.auths[0].options.error_callback({type:'popup_closed'});await processing;await connecting;
 f.auths[0].options.error_callback({type:'popup_closed'});assert.equal(session.state().connected,true);
});
test('offline server grant restores after closing browser without another Google popup',async()=>{
 const f=fixture();let saved=false;
 const modes=[],server=async body=>{modes.push(body.mode);if(body.mode==='drive-unlink'){saved=false;return {disconnected:true}}if(body.mode==='drive-authorize')saved=true;return {session:saved?{accessToken:'temporary-token',expiresAt:Date.now()+60000,account:{email:'admin@example.test',name:'Admin'}}:null}};
 const first=f.create('staff1',server);await first.configure({...config,persistent:true});
 const c=first.connect();await f.auths[0].options.callback({code:'mock-authorization-code'});await c;
 const p=first.chooseFolder();f.pickers[0].callback({action:'picked',docs:[{id:'folder-a',name:'Papers'}]});await p;
 assert.equal(first.state().linked,true);assert.equal(f.storage.size,0);
 first.dispose();f.storage.clear();
 const reopened=f.create('staff1',server);await reopened.configure({...config,persistent:true});
 assert.equal(reopened.state().connected,true);assert.equal(reopened.state().folder.id,'folder-a');assert.equal(f.auths.length,1);
 await reopened.disconnect();assert.equal(saved,false);assert.equal(reopened.state().connected,false);
 assert.deepEqual(modes,['drive-restore','drive-authorize','drive-restore','drive-unlink']);
});
