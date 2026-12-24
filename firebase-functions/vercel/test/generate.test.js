import test from 'node:test';
import assert from 'node:assert/strict';
import {createHandler,reserve,quota} from '../api/generate.js';

const jwt=(admin=false)=>'abc.'+Buffer.from(JSON.stringify({aud:'physics4fun-eea28',iss:'https://securetoken.google.com/physics4fun-eea28',sub:'u1',exp:Date.now()/1000+600,auth_time:Date.now()/1000-10,admin})).toString('base64url')+'.abc';
const paper={slots:[{type:'MCQ',marks:1}],details:'Grade 9 physics',source:''};
const enhance={mode:'enhance',source:'Vector A',instructions:'Explain',context:{grade:'9'}};
const keys={GEMINI_API_KEY:'mock-key',GEMINI_FREE_TIER_CONFIRMED:'true',BLOB_READ_WRITE_TOKEN:'mock-blob'};
const question={question:'Q',answer:'A',solution:'S',chapter:'Vectors'};
function fixture({role='teacher',admin=false,status='active',providerStatus=200,bodyText,provider,env=keys,allow=true,token=jwt(admin),origin='https://physics4fun.in',method='POST',body=paper,disabled=false,driveHeader}={}){
  const calls=[];let reserved=0;
  const fetchImpl=async(url,options)=>{
    calls.push({url,options});
    if(url.includes('accounts:lookup'))return Response.json({users:[{localId:'u1',disabled,validSince:'0',customAttributes:JSON.stringify({admin})}]});
    if(url.includes('firestore.googleapis.com'))return Response.json({fields:{role:{stringValue:role},status:{stringValue:status},grade:{stringValue:'9'}}});
    if(url.includes('generativelanguage.googleapis.com')&&provider)return provider(options.body?JSON.parse(options.body):null,url);
    if(url.includes('generativelanguage.googleapis.com'))return providerStatus!==200?new Response('',{status:providerStatus}):Response.json({candidates:[{finishReason:'STOP',content:{parts:[{thought:true,text:'hidden'},{text:bodyText??(body.mode==='enhance'?'worked explanation':JSON.stringify({questions:[question]}))}]}}]});
    throw Error('Unexpected provider '+url);
  };
  const handler=createHandler({fetchImpl,env,readQuota:async()=>({limit:20,used:7,remaining:13,resetAt:'2026-12-18T00:00:00.000Z'}),reserveSlot:async()=>{reserved++;return typeof allow==='function'?allow(reserved):allow},sleep:async()=>{}});
  const res={code:0,headers:{},setHeader(k,v){this.headers[k]=v},status(n){this.code=n;return this},json(v){this.data=v;return this},end(){return this}};
  return async()=>{await handler({method,headers:{origin,authorization:token?'Bearer '+token:undefined,'x-p4f-drive':driveHeader},body},res);return {res,calls,reserved}};
}
test('active teacher gets questions from Gemini only',async()=>{const {res,calls,reserved}=await fixture()();assert.equal(res.code,200);assert.deepEqual(res.data,{questions:[question]});assert.equal(reserved,1);const provider=calls.at(-1);assert.match(provider.url,/gemini-3\.1-flash-lite:generateContent$/);assert.equal(provider.options.headers['x-goog-api-key'],'mock-key');assert.equal(JSON.parse(provider.options.body).generationConfig.responseMimeType,'application/json');assert.equal(calls.length,3)});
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


test('legacy twenty-question request is batched and each Gemini call consumes one allowance',async()=>{
  let counter=0;const body={...paper,slots:Array.from({length:20},()=>({type:'MCQ',marks:1}))};
  const provider=req=>{
    const input=JSON.parse(req.contents[0].parts[0].text),count=input.slots.length;
    assert.equal(count,5);assert.equal(input.excludeQuestions.length,counter);
    const schema=req.generationConfig.responseJsonSchema.properties.questions;
    assert.equal(schema.minItems,count);assert.equal(schema.maxItems,count);
    return Response.json({candidates:[{finishReason:'STOP',content:{parts:[{text:JSON.stringify({questions:Array.from({length:count},()=>({...question,question:'Q'+(++counter)}))})}]}}]});
  };
  const {res,reserved,calls}=await fixture({body,provider})();
  assert.equal(res.code,200);assert.equal(reserved,4);assert.equal(res.data.questions.length,20);
  assert.equal(calls.filter(x=>x.url.includes('generativelanguage.googleapis.com')).length,4);
});
test('legacy batching stops immediately on provider quota exhaustion',async()=>{
  const body={...paper,slots:Array.from({length:20},()=>({type:'MCQ',marks:1}))};
  const {res,reserved,calls}=await fixture({body,providerStatus:429})();
  assert.equal(res.code,429);assert.equal(res.data.code,'QUOTA');assert.equal(reserved,1);
  assert.equal(calls.filter(x=>x.url.includes('generativelanguage.googleapis.com')).length,1);
});
test('timeout and invalid JSON have actionable distinct messages',async()=>{
  const a=await fixture({provider:()=>{throw new DOMException('timeout','TimeoutError')}})();
  assert.equal(a.res.code,504);assert.equal(a.res.data.code,'TIMEOUT');assert.match(a.res.data.error,/Resume/);
  const b=await fixture({bodyText:'broken JSON'})();
  assert.equal(b.res.code,502);assert.equal(b.res.data.code,'INVALID_JSON');
  const c=await fixture({provider:()=>Response.json({candidates:[{finishReason:'MAX_TOKENS'}]})})();
  assert.equal(c.res.data.code,'INCOMPLETE');assert.match(c.res.data.error,/output limit/);
});


const geminiCalls=calls=>calls.filter(c=>c.url.includes('generativelanguage.googleapis.com'));
const goodResponse=questions=>Response.json({candidates:[{finishReason:'STOP',content:{parts:[{text:JSON.stringify({questions})}]}}]});
test('HTTP 503 switches once to another documented free-tier model',async()=>{
  const provider=(req,url)=>url.includes('gemini-3.1-flash-lite')?new Response('',{status:503}):goodResponse([question]);
  const {res,calls,reserved}=await fixture({provider})();
  assert.equal(res.code,200);assert.deepEqual(res.data,{questions:[question]});
  assert.equal(reserved,2);const requests=geminiCalls(calls);
  assert.match(requests[0].url,/gemini-3\.1-flash-lite:generateContent$/);
  assert.match(requests[1].url,/gemini-3\.5-flash-lite:generateContent$/);
  assert.deepEqual(JSON.parse(requests[0].options.body),JSON.parse(requests[1].options.body));
});
test('if both free-tier models return 503, stop without repeated calls or paid fallback',async()=>{
  const {res,calls,reserved}=await fixture({providerStatus:503})();
  assert.equal(res.code,503);assert.equal(res.data.code,'PROVIDER_OVERLOADED');assert.match(res.data.error,/Both free-tier Gemini models/);
  assert.equal(reserved,2);assert.equal(geminiCalls(calls).length,2);
});
test('never bypass per-account limit to try the alternate model',async()=>{
  const {res,calls,reserved}=await fixture({providerStatus:503,allow:n=>n===1})();
  assert.equal(res.code,429);assert.equal(res.data.code,'DAILY_LIMIT');assert.equal(reserved,2);assert.equal(geminiCalls(calls).length,1);
});
for(const status of [400,401,403,404,429,500,502,504]){
  test('no alternate on HTTP '+status,async()=>{
    const {calls,reserved}=await fixture({providerStatus:status})();
    assert.equal(reserved,1);assert.equal(geminiCalls(calls).length,1);
  });
}
test('successful alternate is retained for subsequent batches without duplicate calls',async()=>{
  let n=0;const body={...paper,slots:Array.from({length:10},()=>({type:'MCQ',marks:1}))};
  const provider=(req,url)=>{
    if(url.includes('gemini-3.1-flash-lite'))return new Response('',{status:503});
    const slots=JSON.parse(req.contents[0].parts[0].text).slots;
    return goodResponse(slots.map(()=>({...question,question:'Question '+(++n)})));
  };
  const request=fixture({body,provider});const {res,calls,reserved}=await request();
  assert.equal(res.code,200);assert.equal(res.data.questions.length,10);
  assert.equal(reserved,3);assert.equal(geminiCalls(calls).filter(c=>c.url.includes('gemini-3.1-flash-lite')).length,1);
  const second=await request();assert.equal(second.res.code,200);assert.equal(second.reserved,5);
  assert.equal(geminiCalls(second.calls).filter(c=>c.url.includes('gemini-3.1-flash-lite')).length,1);
});
test('health reports both allowlisted models without claiming upstream availability',async()=>{
  const {res,calls}=await fixture({method:'GET'})();
  assert.deepEqual(res.data,{service:'Physics4Fun Gemini API',model:'gemini-3.1-flash-lite',freeTierAlternate:'gemini-3.5-flash-lite',ready:true,personalGeminiSupported:true,drivePersistentConfigured:false,paidFallback:false});
  assert.equal(geminiCalls(calls).length,0);
});


test('quota status is authenticated, free to check, and returns real remaining slots',async()=>{
 const {res,calls,reserved}=await fixture({body:{mode:'quota'}})();
 assert.equal(res.code,200);assert.equal(res.data.remaining,13);assert.equal(reserved,0);assert.equal(geminiCalls(calls).length,0);
 const denied=await fixture({body:{mode:'quota'},role:'student'})();
 assert.equal(denied.res.code,403);
});
test('quota counts same UTC day as reservations and caps at 20',async()=>{
 const result=await quota('u1',{list:async({prefix})=>{assert.match(prefix,/limits\/2026-12-17\//);return {blobs:Array(3).fill({})}}},new Date('2026-12-17T05:00Z'));
 assert.deepEqual(result,{limit:20,used:3,remaining:17,resetAt:'2026-12-18T00:00:00.000Z'});
});
test('multiple inline references are passed as provider parts, not prompt text',async()=>{
 const references=[{mimeType:'application/pdf',data:'JVBERg=='},{mimeType:'image/png',data:'aGVsbG8='}];
 const body={...paper,references};
 const {res,calls,reserved}=await fixture({body})();
 assert.equal(res.code,200);assert.equal(reserved,1);
 const parts=JSON.parse(geminiCalls(calls)[0].options.body).contents[0].parts;
 assert.deepEqual(parts.slice(1),references.map(inlineData=>({inlineData})));assert.ok(!parts[0].text.includes(references[0].data));
});
test('analyzing references consumes one request and returns text',async()=>{
 const body={mode:'analyze',details:'Grade 9',source:'Vectors',references:[]};
 const {res,reserved}=await fixture({body,bodyText:'Question blueprint'})();
 assert.equal(res.code,200);assert.equal(reserved,1);assert.equal(res.data.text,'Question blueprint');
});
test('unsupported MIME and oversized reference rejected before consuming quota',async()=>{
 for(const references of [[{mimeType:'text/html',data:'AAAA'}],[{mimeType:'application/pdf',data:'AAAA'.repeat(875001)}]]){
  const {res,reserved}=await fixture({body:{...paper,references}})();assert.equal(res.code,400);assert.equal(reserved,0);
 }
});


test('Drive config is staff-only and independent of Gemini and quota',async()=>{
 const env={P4F_DRIVE_CLIENT_ID:'123-test.apps.googleusercontent.com',P4F_DRIVE_PICKER_API_KEY:'restricted-browser-key',P4F_DRIVE_PROJECT_NUMBER:'123'};
 const body={mode:'drive-config'};
 for(const account of [{role:'teacher'},{admin:true}]){
  const {res,calls,reserved}=await fixture({env,body,...account})();
  assert.equal(res.code,200);assert.deepEqual(res.data,{drive:{clientId:env.P4F_DRIVE_CLIENT_ID,apiKey:env.P4F_DRIVE_PICKER_API_KEY,projectNumber:'123',persistent:false}});
  assert.equal(reserved,0);assert.equal(geminiCalls(calls).length,0);
 }
 const missing=await fixture({env:{},body})();assert.deepEqual(missing.res.data,{drive:null});
 const student=await fixture({env,body,role:'student'})();assert.equal(student.res.code,403);
 const guest=await fixture({env,body,token:''})();assert.equal(guest.res.code,401);
});


test('30 questions fit in ordered batches while preserving the 20-request daily cap',async()=>{
  let counter=0;
  const body={...paper,slots:Array.from({length:30},()=>({type:'MCQ',marks:1,subparts:1}))};
  const provider=req=>{
    const input=JSON.parse(req.contents[0].parts[0].text);
    assert.equal(input.slots.length,5);
    assert.equal(input.excludeQuestions.length,counter);
    assert.ok(input.slots.every(s=>s.subparts===1));
    return Response.json({candidates:[{finishReason:'STOP',content:{parts:[{text:JSON.stringify({questions:input.slots.map(()=>({...question,question:'Question '+(++counter)}))})}]}}]});
  };
  const {res,reserved}=await fixture({body,provider})();
  assert.equal(res.code,200);assert.equal(reserved,6);assert.equal(res.data.questions.length,30);
});
test('last partial batch receives 29 earlier questions; subparts metadata reaches Gemini',async()=>{
  const body={...paper,slots:[{type:'Long answer',marks:5,subparts:3}],excludeQuestions:Array.from({length:29},(_,i)=>'Earlier question '+i)};
  const provider=req=>{
    const input=JSON.parse(req.contents[0].parts[0].text);assert.equal(input.excludeQuestions.length,29);assert.equal(input.slots[0].subparts,3);
    assert.match(req.systemInstruction.parts[0].text,/marks are the total marks for all subparts/);
    return Response.json({candidates:[{finishReason:'STOP',content:{parts:[{text:JSON.stringify({questions:[{...question,question:'(a) First\n(b) Second\n(c) Third'}]})}]}}]});
  };
  assert.equal((await fixture({body,provider})()).res.code,200);
});
test('31 questions and invalid objective subparts are rejected before quota',async()=>{
  for(const body of [{...paper,slots:Array.from({length:31},()=>({type:'MCQ',marks:1}))},{...paper,slots:[{type:'MCQ',marks:1,subparts:2}]},{...paper,slots:[{type:'Long answer',marks:5,subparts:6}]},{...paper,excludeQuestions:Array.from({length:31},(_,i)=>'Q '+i)}]){
    const {res,reserved}=await fixture({body})();assert.equal(res.code,400);assert.equal(reserved,0);
  }
});


const personalKey='AIza'+'X'.repeat(35);
test('personal Gemini uses caller key rather than shared key and returns no credential',async()=>{
  const {res,calls,reserved}=await fixture({body:{...paper,mode:'personal-paper',personalGeminiKey:personalKey,freeTierConfirmed:true},env:{BLOB_READ_WRITE_TOKEN:'mock-blob'}})();
  assert.equal(res.code,200);assert.equal(calls.at(-1).options.headers['x-goog-api-key'],personalKey);
  assert.equal(reserved,1);assert.ok(!JSON.stringify(res.data).includes(personalKey));
  assert.ok(!calls.at(-1).options.body.includes(personalKey));
});
test('personal Gemini requires explicit free-tier confirmation',async()=>{
  const {res,calls,reserved}=await fixture({body:{...paper,personalGeminiKey:personalKey}})();
  assert.equal(res.code,400);assert.equal(reserved,0);assert.equal(geminiCalls(calls).length,0);
});
test('personal API key check uses model metadata, not generation',async()=>{
  const {res,calls,reserved}=await fixture({body:{mode:'personal-gemini-check',personalGeminiKey:personalKey,freeTierConfirmed:true},provider:()=>Response.json({supportedGenerationMethods:['generateContent']})})();
  assert.equal(res.code,200);assert.deepEqual(res.data,{personalGemini:true,verified:true});assert.equal(reserved,0);
  assert.ok(!calls.at(-1).url.includes(':generateContent'));
});

test('personal mode cannot silently fall back to the shared key',async()=>{const {res,calls}=await fixture({body:{...paper,mode:'personal-paper'}})();assert.equal(res.code,400);assert.equal(geminiCalls(calls).length,0)});


test('offline Drive credential operations demand staff auth, site origin and custom CSRF header',async()=>{
 const body={mode:'drive-restore'};
 const env={P4F_DRIVE_CLIENT_ID:'123-test.apps.googleusercontent.com',P4F_DRIVE_CLIENT_SECRET:'secret',P4F_DRIVE_TOKEN_ENCRYPTION_KEY:'ab'.repeat(32),BLOB_READ_WRITE_TOKEN:'private'};
 assert.equal((await fixture({body,env})()).res.code,403);
 assert.equal((await fixture({body,env,driveHeader:'1',role:'student'})()).res.code,403);
 assert.equal((await fixture({body,env,driveHeader:'1',origin:'https://example.com'})()).res.code,403);
 assert.equal((await fixture({body,env:{},driveHeader:'1'})()).res.code,503);
});

test('student tutor requires opt-in and registered grade; cannot access staff operations',async()=>{
 const tutor={mode:'tutor',prompt:'Explain vectors',grade:'9',language:'English'};
 const env={...keys,P4F_STUDENT_TUTOR_ENABLED:'true'};
 const ok=await fixture({role:'student',env,body:tutor,bodyText:'Vectors have magnitude and direction.'})();
 assert.equal(ok.res.code,200);assert.equal(ok.reserved,1);assert.match(JSON.parse(ok.calls.at(-1).options.body).systemInstruction.parts[0].text,/academic tutor/);
 for(const body of [paper,{...tutor,grade:'10'},{...tutor,personalGeminiKey:'secret'},{mode:'drive-config'},{mode:'teaching-tool',tool:'lesson',prompt:'vectors',grade:'9',language:'English'}]){
  const denied=await fixture({role:'student',env,body})();assert.equal(denied.res.code,403);assert.equal(denied.reserved,0);
 }
 const disabled=await fixture({role:'student',body:tutor})();assert.equal(disabled.res.code,403);
});
test('staff teaching drafts use shared quota and validate supported mode',async()=>{
 const body={mode:'teaching-tool',tool:'lesson',prompt:'Vectors',grade:'9',language:'Telugu'};
 const result=await fixture({body,bodyText:'Lesson draft'})();assert.equal(result.res.code,200);assert.equal(result.reserved,1);
 const bad=await fixture({body:{...body,tool:'arbitrary'}})();assert.equal(bad.res.code,400);assert.equal(bad.reserved,0);
});


test('staff board handwriting uses only bounded PNG input and the shared allowance',async()=>{
 const image='iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAACklEQVR42mP8/x8AAwMCAO+a5WQAAAAASUVORK5CYII=';
 const body={mode:'board-handwriting',language:'English',image};
 const {res,calls,reserved}=await fixture({body,bodyText:'F = ma'})();
 assert.equal(res.code,200);assert.equal(reserved,1);assert.equal(res.data.text,'F = ma');
 const parts=JSON.parse(calls.at(-1).options.body).contents[0].parts;
 assert.deepEqual(parts[1],{inlineData:{mimeType:'image/png',data:image}});
 for(const opts of [{body:{...body,image:'AAAA'}},{body:{...body,language:'French'}},{body,role:'student'},{body,allow:false},{body:{...body,personalGeminiKey:'test-key-for-staff-only',freeTierConfirmed:true}}]){
   const r=await fixture(opts)();assert.ok(r.res.code>=400);assert.equal(geminiCalls(r.calls).length,0);
 }
});
