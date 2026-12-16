import test from 'node:test';
import assert from 'node:assert/strict';
import {createHandler,reserve} from '../api/generate.js';

const jwt=(admin=false)=>'abc.'+Buffer.from(JSON.stringify({aud:'physics4fun-eea28',iss:'https://securetoken.google.com/physics4fun-eea28',sub:'u1',exp:Date.now()/1000+600,auth_time:Date.now()/1000-10,admin})).toString('base64url')+'.abc';
const paper={slots:[{type:'MCQ',marks:1}],details:'Grade 9 physics',source:''};
const enhance={mode:'enhance',source:'Vector A',instructions:'Explain',context:{grade:'9'}};
const keys={GEMINI_API_KEY:'mock-key',GEMINI_FREE_TIER_CONFIRMED:'true',BLOB_READ_WRITE_TOKEN:'mock-blob'};
const question={question:'Q',answer:'A',solution:'S',chapter:'Vectors'};
function fixture({role='teacher',admin=false,status='active',providerStatus=200,bodyText,env=keys,allow=true,token=jwt(admin),origin='https://physics4fun.in',method='POST',body=paper,disabled=false}={}){
  const calls=[];let reserved=0;
  const fetchImpl=async(url,options)=>{
    calls.push({url,options});
    if(url.includes('accounts:lookup'))return Response.json({users:[{localId:'u1',disabled,validSince:'0',customAttributes:JSON.stringify({admin})}]});
    if(url.includes('firestore.googleapis.com'))return Response.json({fields:{role:{stringValue:role},status:{stringValue:status}}});
    if(url.includes('generativelanguage.googleapis.com'))return providerStatus!==200?new Response('',{status:providerStatus}):Response.json({candidates:[{finishReason:'STOP',content:{parts:[{thought:true,text:'hidden'},{text:bodyText??(body.mode==='enhance'?'worked explanation':JSON.stringify({questions:[question]}))}]}}]});
    throw Error('Unexpected provider '+url);
  };
  const handler=createHandler({fetchImpl,env,reserveSlot:async()=>{reserved++;return allow}});
  const res={code:0,headers:{},setHeader(k,v){this.headers[k]=v},status(n){this.code=n;return this},json(v){this.data=v;return this},end(){return this}};
  return async()=>{await handler({method,headers:{origin,authorization:token?'Bearer '+token:undefined},body},res);return {res,calls,reserved}};
}
test('active teacher gets questions from Gemini only',async()=>{const {res,calls,reserved}=await fixture()();assert.equal(res.code,200);assert.deepEqual(res.data,{questions:[question]});assert.equal(reserved,1);const provider=calls.at(-1);assert.match(provider.url,/gemini-3\.5-flash-lite:generateContent$/);assert.equal(provider.options.headers['x-goog-api-key'],'mock-key');assert.equal(JSON.parse(provider.options.body).generationConfig.responseMimeType,'application/json');assert.equal(calls.length,3)});
test('admin enhancement returns plain text, excluding thoughts',async()=>{const {res,calls}=await fixture({admin:true,body:enhance})();assert.equal(res.code,200);assert.deepEqual(res.data,{text:'worked explanation'});assert.equal(calls.length,2)});
for(const [name,opts,code] of [
 ['student', {role:'student'},403],['pending teacher',{status:'pending'},403],
 ['disabled account',{disabled:true},401],['missing token',{token:''},401],
 ['teacher enhancement',{body:enhance},403],['bad input',{body:{slots:[]}},400],
 ['unconfirmed free tier',{env:{...keys,GEMINI_FREE_TIER_CONFIRMED:'false'}},503],
 ['missing key',{env:{...keys,GEMINI_API_KEY:''}},503],['invalid origin',{origin:'https://example.org'},403],
 ['daily quota',{allow:false},429],['health missing key',{method:'GET',env:{}},503],
 ['health configured',{method:'GET'},200],
 ['preflight',{method:'OPTIONS'},204]
]){
  test(name,async()=>{const {res,calls}=await fixture(opts)();assert.equal(res.code,code);assert.ok(!calls.some(c=>c.url.includes('generativelanguage.googleapis.com')))});
}
test('provider quota exhaustion stops with 429; no retry',async()=>{const {res,calls}=await fixture({providerStatus:429})();assert.equal(res.code,429);assert.equal(calls.filter(c=>c.url.includes('generativelanguage.googleapis.com')).length,1);assert.match(res.data.error,/No paid fallback/)});
test('invalid provider output fails',async()=>{const {res}=await fixture({bodyText:'{"questions":[]}'})();assert.equal(res.code,502)});
test('quota marker fixed name and overwrite disabled',async()=>{let created;const blob={list:async()=>({blobs:[]}),put:async(path,data,opts)=>{created={path,data,opts}}};assert.equal(await reserve('user',blob,new Date('2026-12-16')),true);assert.match(created.path,/^limits\/2026-12-16\/[a-f0-9]{64}\/0\.txt$/);assert.equal(created.opts.allowOverwrite,false);assert.equal(created.opts.access,'private')});
test('20 occupied slots block request',async()=>{assert.equal(await reserve('user',{list:async()=>({blobs:Array(20).fill({})})}),false)});


test('paper generation requires math notation and includes requested subtopic',async()=>{
  const body={...paper,details:'Grade 9 · Chapter: Motion in a Plane · Subtopic: Vectors'};
  const {res,calls}=await fixture({body})();assert.equal(res.code,200);
  const request=JSON.parse(calls.at(-1).options.body);
  const prompt=request.systemInstruction.parts[0].text;
  assert.match(prompt,/every mathematical expression/);
  assert.match(prompt,/\$\.\.\.\$/);
  assert.match(prompt,/subtopic closely/);
  assert.match(JSON.stringify(request.contents),/Subtopic: Vectors/);
});
