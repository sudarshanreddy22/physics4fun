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
