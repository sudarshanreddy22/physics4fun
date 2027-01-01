const assert=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),path=require('node:path');
const ids=require('../account-ids.js');
test('short new IDs are role-specific, generated with cryptographic randomness and not ambiguous with legacy aliases',()=>{
 const codes=new Set();
 for(const prefix of ['S','T','SC','AD','R'])for(let i=0;i<30;i++){const code=ids.makeCode(prefix);assert.match(code,new RegExp('^'+prefix+'[2-9A-HJ-NP-Z]{10}$'));assert.equal(ids.displayCode(code),code);assert.equal(ids.canonicalCode(code),code);codes.add(code)}
 assert.equal(codes.size,150);
});
test('old IDs have compact unique display aliases and old and new referrals resolve to original reservations',async()=>{
 for(const [old,alias] of [['P4F-R-8169-BAF4-7000','R8169BAF47000'],['P4F-S-1F02-F80F-2D2D','S1F02F80F2D2D'],['P4F-SC-AAAA-BBBB-CCCC','SCAAAABBBBCCCC']]){
  assert.equal(ids.displayCode(old),alias);assert.equal(ids.canonicalCode(alias.toLowerCase()),old);
 }
 assert.equal(ids.validCode('SCAAAABBBBCCCC'),false);assert.equal(ids.validCode('R7K2M8Q4T9X'),true);assert.equal(ids.validCode('R123'),false);
 const calls=[],sdk={doc:(_, ...p)=>p.join('/'),getDocFromServer:async p=>{calls.push(p);return {exists:()=>true}}};
 assert.equal(await ids.validate(sdk,{},'R8169BAF47000'),true);assert.equal(await ids.validate(sdk,{},'R7K2M8Q4T9X'),true);
 assert.deepEqual(calls,['referralPublic/P4F-R-8169-BAF4-7000','referralPublic/R7K2M8Q4T9X']);
});
test('Firestore reserves both ID formats and retains immutable ownership and legacy referral rules',()=>{
 const rules=fs.readFileSync(path.join(__dirname,'../firestore.rules'),'utf8');
 assert.ok(rules.includes('^S[2-9A-HJ-NP-Z]{10}$'));assert.ok(rules.includes('^R[2-9A-HJ-NP-Z]{10}$'));assert.ok(rules.includes('^P4F-S-'));assert.match(rules,/idIndexMatches\(next.registrationId,scope,uid,'registration'\)/);assert.match(rules,/validReferralOwner\(d.referralCodeUsed,uid\)/);
});

test('sequential ID format and chronological tie-breaking preserve all role prefixes and missing dates last',()=>{
 const {sequenceId,chronological,isSequential,canonicalCode,validCode}=ids;
 assert.deepEqual(['student','teacher','school','admin'].map((role,i)=>sequenceId(role,[10001,10001,1001,1][i])),['S10001','T10001','SC1001','A001']);
 assert.equal(canonicalCode('s10001'),'S10001');assert.equal(validCode('S10001'),true);assert.equal(validCode('SC1001'),false);assert.equal(isSequential('A001'),true);
 const sorted=chronological([{uid:'b',data:{createdAt:1700000000000}},{uid:'z',data:{}},{uid:'a',data:{createdAt:{seconds:1700000000}}},{uid:'c',data:{createdAt:1600000000000}}]);
 assert.deepEqual(sorted.map(x=>x.uid),['c','a','b','z']);
});
test('sequential assignment uses one reservation for both codes and preserves old references',async()=>{
 const docs=new Map([['accountIdState/sequence',{phase:'migrating'}],['accountIdCounters/student',{number:10000}],['users/uid1',{role:'student',registrationId:'P4F-S-ABCD-1234-5678',referralId:'P4F-R-ABCD-1234-5678'}]]);
 const fs={doc:(_, ...p)=>p.join('/'),serverTimestamp:()=>123,runTransaction:async(_db,fn)=>{
  const writes=[];const result=await fn({get:async p=>({exists:()=>docs.has(p),data:()=>docs.get(p)}),set:(p,d)=>writes.push([p,d,false]),update:(p,d)=>writes.push([p,d,true])});for(const [p,d,merge] of writes)docs.set(p,merge?{...docs.get(p),...d}:d);return result;
 }};
 const first=await ids.allocateSequential(fs,{},'users','uid1','student',10001);
 assert.deepEqual(first,{id:'S10001',referralId:'S10001'});
 assert.equal(docs.get('users/uid1').legacyRegistrationId,'P4F-S-ABCD-1234-5678');assert.equal(docs.get('users/uid1').legacyReferralId,'P4F-R-ABCD-1234-5678');
 assert.equal(docs.get('registrationIds/S10001').owner,'uid1');assert.equal(docs.get('accountIdCounters/student').number,10001);
 assert.equal((await ids.allocateSequential(fs,{},'users','uid1','student',10001)).unchanged,true);
 await assert.rejects(ids.allocateSequential(fs,{},'users','uid1','student',10002),/order changed/);
 assert.deepEqual(ids.referralCodes(docs.get('users/uid1')),['S10001','P4F-R-ABCD-1234-5678','P4F-S-ABCD-1234-5678']);
});
test('tracked invite claim is atomic with registration and does not expose recipient profile to invite owner',async()=>{
 const writes=[];const fs={doc:(_, ...p)=>p.join('/'),serverTimestamp:()=>123,writeBatch:()=>({set:(...x)=>writes.push(['set',...x]),update:(...x)=>writes.push(['update',...x]),commit:async()=>{}})};
 const token='ab'.repeat(16);await ids.createProfile(fs,{}, {id:'new-user'},{referralCodeUsed:'S10001',referralInviteToken:token});
 assert.deepEqual(writes[2],['update','referralInvites/'+token,{registeredAt:123}]);
 const rules=require('node:fs').readFileSync(require('node:path').join(__dirname,'../firestore.rules'),'utf8');
 assert.match(rules,/request.resource.data.diff\(resource.data\).affectedKeys\(\).hasOnly\(\['registeredAt'\]\)/);
 assert.match(rules,/resource.data.owner == request.auth.uid/);
});
