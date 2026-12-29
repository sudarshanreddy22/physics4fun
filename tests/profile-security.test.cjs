const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const A=require('../account-profile.js');
test('India has all 28 states and 8 union territories; location patches are scoped for each role',()=>{
 assert.equal(A.indianStates.length,36);assert.equal(new Set(A.indianStates).size,36);
 for(const role of ['student','teacher','admin','school']){
  assert.deepEqual(A.buildProfilePatch(role,{country:'India',state:'Andhra Pradesh'},{country:'India',state:'Telangana',role:'admin',grade:'12',email:'fake@example.com'}),{state:'Telangana'});
  assert.deepEqual(A.buildProfilePatch(role,{country:'India',state:'Delhi'},{country:'Japan',state:'Tokyo'}),{country:'Japan',state:'Tokyo'});
  assert.throws(()=>A.buildProfilePatch(role,{country:'Japan',state:'Tokyo'},{country:'India',state:'Tokyo'}),/Indian state/);
  assert.throws(()=>A.buildProfilePatch(role,{country:'India'},{country:'Other'}),/country name/);
  assert.deepEqual(A.buildProfilePatch(role,{country:'India',state:'legacy value'},{country:'India',state:'legacy value'}),{});
 }
 assert.deepEqual(A.buildProfilePatch('school',{},{gender:'Male'}),{});
});
const passwordAccount={uid:'uid',email:'old@example.com',emailVerified:true,providerData:[{providerId:'password'}]};
function authMock(){const calls=[];const api={EmailAuthProvider:{credential:(...x)=>x},GoogleAuthProvider:class{},reauthenticateWithCredential:async(...x)=>calls.push(['reauth',...x]),reauthenticateWithPopup:async(...x)=>calls.push(['google',...x]),updatePassword:async(...x)=>calls.push(['password',...x]),linkWithCredential:async(...x)=>calls.push(['link',...x]),verifyBeforeUpdateEmail:async(...x)=>calls.push(['verify',...x])};return {calls,api}}
test('password change confirms matching passwords and reauthenticates before updating',async()=>{
 const {calls,api}=authMock();
 await assert.rejects(A.changePassword(passwordAccount,api,'old','newpassword','mismatch'),/do not match/);
 await assert.rejects(A.changePassword(passwordAccount,api,'old','short','short'),/8 characters/);
 assert.equal(calls.length,0);
 await A.changePassword(passwordAccount,api,'old','newpassword','newpassword');
 assert.deepEqual(calls,[['reauth',passwordAccount,['old@example.com','old']],['password',passwordAccount,'newpassword']]);
});
test('Google-only account can set a password only after Google identity confirmation',async()=>{
 const {calls,api}=authMock(),account={...passwordAccount,providerData:[{providerId:'google.com'}]};
 await A.changePassword(account,api,'','newpassword','newpassword');
 assert.equal(calls[0][0],'google');assert.deepEqual(calls[1],['link',account,['old@example.com','newpassword']]);
});
test('sign-in email change never updates the auth address directly; sends link only after reauth',async()=>{
 const {calls,api}=authMock();
 await assert.rejects(A.requestEmailChange(passwordAccount,api,'old','old@example.com'),/different/);
 await assert.rejects(A.requestEmailChange(passwordAccount,api,'old','invalid'),/valid/);
 assert.equal(calls.length,0);
 await A.requestEmailChange(passwordAccount,api,'old','new@example.com');
 assert.deepEqual(calls,[['reauth',passwordAccount,['old@example.com','old']],['verify',passwordAccount,'new@example.com']]);
});
test('failed reauthentication prevents sensitive writes',async()=>{
 const {calls,api}=authMock();api.reauthenticateWithCredential=async()=>{throw Object.assign(Error('wrong password'),{code:'auth/wrong-password'})};
 await assert.rejects(A.changePassword(passwordAccount,api,'wrong','newpassword','newpassword'),/wrong password/);
 await assert.rejects(A.requestEmailChange(passwordAccount,api,'wrong','new@example.com'),/wrong password/);
 assert.deepEqual(calls,[]);
});
test('directory email only follows a verified, current-owner Firebase email and token refresh',async()=>{
 const calls=[],account={...passwordAccount,email:'new@example.com',getIdToken:async force=>calls.push(['token',force])},profile={email:'old@example.com'};
 const ctx={account,profile,uid:'uid',role:'school',fs:{doc:(_, ...p)=>p.join('/'),updateDoc:async(...x)=>calls.push(x)},db:{}};
 assert.equal(await A.syncVerifiedEmail({...ctx,account:{...account,emailVerified:false}}),false);
 assert.equal(await A.syncVerifiedEmail({...ctx,uid:'someone-else'}),false);
 assert.deepEqual(calls,[]);
 assert.equal(await A.syncVerifiedEmail(ctx),true);
 assert.deepEqual(calls,[['token',true],['schools/uid',{email:'new@example.com'}]]);
 assert.equal(profile.email,'new@example.com');
 assert.equal(await A.syncVerifiedEmail(ctx),false);
});
test('Firestore changes keep email verification, role, status and school/administrator isolation',()=>{
 const rules=fs.readFileSync(path.join(__dirname,'../firestore.rules'),'utf8');
 for(const state of A.indianStates)assert.ok(rules.includes("'"+state+"'"));
 assert.match(rules,/function verifiedProfileEmailUpdate\(\)[\s\S]*?hasOnly\(\['email'\]\)[\s\S]*?request.auth.token.email_verified == true && request.resource.data.email == request.auth.token.email/);
 assert.match(rules,/match \/users\/\{uid\}\/preferences\/personal \{\s*allow get: if admin\(\) && request.auth.uid == uid;/);
 assert.match(rules,/changed.hasOnly\(\['representative','address','country','state'\]\)/);
});

test('password field has an explicit label, independent accessible toggle and secure reset',()=>{
 const previous=global.document;
 function element(tag){return {tag,children:[],attrs:{},value:'',append(...nodes){this.children.push(...nodes)},setAttribute(key,value){this.attrs[key]=String(value)}}}
 global.document={createElement:element};
 try{
  const [group,input,control]=A.passwordField('Current password','current-password');
  const [label,wrap]=group.children,[field,toggle]=wrap.children;
  assert.equal(label.tag,'label');assert.equal(label.htmlFor,input.id);assert.equal(label.children.length,0);
  assert.equal(field,input);assert.equal(input.autocomplete,'current-password');assert.equal(input.type,'password');
  assert.equal(toggle.attrs['aria-controls'],input.id);assert.equal(toggle.attrs['aria-pressed'],'false');
  const [,another]=A.passwordField('New password','new-password');assert.notEqual(another.id,input.id);
  input.value='example-password';toggle.onclick();
  assert.equal(input.type,'text');assert.equal(toggle.attrs['aria-pressed'],'true');assert.equal(toggle.textContent,'Hide');
  control.mask();assert.equal(input.type,'password');assert.equal(input.value,'example-password');
  toggle.onclick();control.clear();assert.equal(input.type,'password');assert.equal(input.value,'');assert.equal(toggle.attrs['aria-pressed'],'false');assert.equal(toggle.textContent,'Show');
 }finally{global.document=previous}
});
