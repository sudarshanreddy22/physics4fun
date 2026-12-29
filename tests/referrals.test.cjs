const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
const legacy='P4F-S-AAAA-BBBB-CCCC',code='P4F-R-DDDD-EEEE-FFFF';
function fixture(){
 const rows={users:{owner:{role:'student',status:'active',registrationId:legacy,referralId:code},teacher:{role:'teacher',status:'pending'},school:{role:'school',status:'active'},invite:{role:'student',status:'active',referralCodeUsed:code},oldInvite:{role:'teacher',status:'pending',referralCodeUsed:legacy}},registrationIds:{[code]:{owner:'owner',collection:'users',kind:'referral'},[legacy]:{owner:'owner',collection:'users'}}};
 const db={collection(name){return {doc(id){return {id,get:async()=>({data:()=>rows[name]?.[id]})}},where(field,op,value){return {count:()=>({get:async()=>({data:()=>({count:Object.values(rows[name]).filter(p=>p[field]===value).length})})})}}}}};
 const exports={}, req=(uid,data={},admin=false)=>({auth:uid?{uid,token:{admin}}:undefined,data});
 class HttpsError extends Error{}
 vm.runInNewContext(read('firebase-functions/referrals.js'),{exports,require:name=>name==='firebase-functions/v2/https'?{onCall:(opts,fn)=>fn,HttpsError}:name==='firebase-admin/firestore'?{getFirestore:()=>db}:{assignId:async(db,ref)=>rows.users[ref.id].registrationId,assignReferralId:async(db,ref)=>rows.users[ref.id].referralId,validReferralCode:v=>typeof v==='string'&&/^P4F-[RST]-(?:[0-9A-F]{4}-){2}[0-9A-F]{4}$/.test(v),isNewReferral:v=>v.startsWith('P4F-R-')}});
 return {rows,req,...exports};
}
test('validates active invitations without sharing identities or allowing self referral',async()=>{
 const f=fixture();assert.equal((await f.validateReferral(f.req(null,{code}))).valid,true);
 assert.equal((await f.validateReferral(f.req('owner',{code}))).valid,false);
 assert.equal((await f.validateReferral(f.req(null,{code:legacy}))).valid,true);
 assert.equal((await f.validateReferral(f.req('owner',{code:legacy}))).valid,false);
 assert.equal((await f.validateReferral(f.req(null,{code:'garbage'}))).valid,false);
 f.rows.users.owner.status='disabled';assert.equal((await f.validateReferral(f.req(null,{code}))).valid,false);
});
test('summary counts registered referrals for eligible owner only',async()=>{
 const f=fixture();const result=await f.referralSummary(f.req('owner'));assert.equal(result.code,code);assert.equal(result.registrationId,legacy);assert.equal(result.total,2);
 for(const id of [null,'school','teacher'])await assert.rejects(f.referralSummary(f.req(id)));
 await assert.rejects(f.referralSummary(f.req('owner',{},true)));
});
test('signup and dashboard paths enforce role, code validation, and create-only attribution',()=>{
 const home=read('index.html'),tools=read('dashboard-tools.js'),rules=read('firestore.rules');
 assert.match(home,/checkReferral\('p4f',\$\('p4fRole'\)\.value\)/);
 assert.match(home,/checkReferral\('p4fGoogle',role\)/);
 assert.match(home,/if\(role==='school'\)return ''/);
 assert.match(home,/if\(referral\)data\.referralCodeUsed=referral/);
 assert.match(tools,/if\(!ui.admin&&!ui.teacher&&user\?\.profile\?\.status==='active'\)tool\('Referrals'/);
 assert.match(rules,/validReferralAtRegistration\(request\.resource\.data,uid\)/);
 assert.match(rules,/index\.owner != uid/);assert.match(rules,/index\.kind == 'referral' && owner\.referralId == code/);assert.match(rules,/owner\.registrationId == code/);
 assert.match(rules,/existsAfter\(\/databases\/\$\(database\)\/documents\/referralClaims/);
});
