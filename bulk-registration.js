(function(){
'use strict';
const core=window.P4FBulkCore;
const e=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n};
const button=(text,fn,cls)=>{const b=e('button',text,cls);b.type='button';b.onclick=fn;return b};
const chunkSize=20;
async function call(account,name,data={}){
 if(!account)throw Error('Sign in again.');
 const [{getFunctions,httpsCallable},{getAuth}]=await Promise.all([import('https://www.gstatic.com/firebasejs/11.10.0/firebase-functions.js'),import('https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js')]);
 if(getAuth().currentUser?.uid!==account.uid)throw Error('Account changed. Sign in again.');
 // Default Firebase app is initialized by the current dashboard.
 const run=httpsCallable(getFunctions(undefined,'us-central1'),name,{timeout:125000});
 return (await run(data)).data;
}
function download(name,text){const url=URL.createObjectURL(new Blob([text],{type:'text/csv;charset=utf-8'}));const a=e('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
const displayId=value=>window.P4FIds?.displayCode(value)||value||'';
function showId(parent,account,known){
 const line=e('div',undefined,'p4f-registration-id'),label=e('span','User ID'),value=e('strong',displayId(known)||'Not yet loaded'),copy=button('Copy',async()=>{try{await navigator.clipboard.writeText(value.textContent);copy.textContent='Copied'}catch{copy.textContent='Select ID to copy'}});
 copy.disabled=!known;value.setAttribute('role','status');line.append(label,value,copy);parent.append(line);
 if(!known&&account){
  const retry=button('Retry',load);retry.hidden=true;line.append(retry);
  async function load(){
   retry.hidden=true;copy.disabled=true;value.textContent='Loading…';
   try{const {id}=await window.P4FIds.own(account);if(!id)throw Error('Missing registration ID');value.textContent=displayId(id);copy.disabled=false}
   catch{value.textContent='Temporarily unavailable';retry.hidden=false}
  }
  load();
 }
}
function render(parent,account,actor,initialRole){
 const allowed=core.roles(actor);if(!allowed.length||!account){parent.append(e('p','Only authorized staff can register accounts.'));return}
 const shell=e('div',undefined,'p4f-bulk');
 const title=e('h3','Import accounts'),kind=e('select'),controls=e('div',undefined,'bulk-controls');
 for(const r of allowed){const op=e('option',r==='student'?'Students':'Teachers');op.value=r;kind.append(op)}
 kind.value=allowed.includes(initialRole)?initialRole:allowed[0];kind.setAttribute('aria-label','Account type');
 const template=button('↓ Sample CSV',()=>download('physics4fun-'+kind.value+'-registration.csv',core.sample(kind.value)),'bulk-secondary');
 controls.append(kind,template);
 const instruction=e('p','Download the sample, edit it in Excel or Google Sheets, then save as CSV (UTF-8). Upload up to 200 records. Each account needs an individual email; never include passwords.');
 const boardNote=e('details');boardNote.append(e('summary','Accepted board and gender values'),e('p',core.boards.join(' · ')+' | Gender (optional): '+core.genders.join(', ')));
 const file=e('input');file.type='file';file.accept='.csv,.tsv,text/csv,text/tab-separated-values';file.setAttribute('aria-label','Upload CSV file');
 const fileWrap=e('label','Choose CSV file','bulk-file');fileWrap.append(file);
 const summary=e('div',undefined,'bulk-summary'),status=e('p',undefined,'bulk-status');status.setAttribute('role','status');status.setAttribute('aria-live','polite');
 const tableWrap=e('div',undefined,'bulk-table'),consent=e('label',undefined,'bulk-consent'),check=e('input');check.type='checkbox';consent.append(check,e('span','I am authorized to register these people and have permission to use the supplied contact information.'));
 const submit=button('Register valid accounts',run,'bulk-primary'),exportBtn=button('↓ Results CSV',exportResults,'bulk-secondary'),reset=button('Clear upload',()=>clear(),'bulk-secondary');exportBtn.hidden=true;
 const footer=e('div',undefined,'bulk-controls');footer.append(submit,exportBtn,reset);
 const note=e('p','New users sign in using their email and the Forgot password option to set their own password. Teachers imported by a school need admin approval. Existing accounts are never overwritten.','bulk-note');
 shell.append(title,controls,instruction,boardNote,fileWrap,summary,tableWrap,consent,footer,status,note);parent.append(shell);
 let rows=[],busy=false,finished=false,version=0;
 const refresh=()=>{const valid=rows.filter(r=>!r.errors.length&&!r.result).length,invalid=rows.filter(r=>r.errors.length).length,created=rows.filter(r=>r.result?.status==='created').length;
  summary.replaceChildren(...[['Rows',rows.length],['Ready',valid],['Errors',invalid],['Created',created]].map(([k,v])=>{const n=e('div');n.append(e('strong',v),e('small',k));return n}));
  submit.disabled=busy||!check.checked||!valid||finished;kind.disabled=file.disabled=reset.disabled=check.disabled=busy;exportBtn.hidden=!rows.some(r=>r.result);exportBtn.disabled=busy;
  tableWrap.replaceChildren();if(!rows.length)return;
  const table=e('table'),head=e('thead'),h=e('tr');for(const v of ['Row','Name','Email',...(kind.value==='student'?['Board','Class']:[]),'Status','Registration ID'])h.append(e('th',v));head.append(h);table.append(head);const body=e('tbody');
  for(const r of rows){const tr=e('tr');const cols=[r.number,r.data.name,r.data.email,...(kind.value==='student'?[r.data.board,r.data.grade]:[]),r.errors.join(' ')||r.result?.message||'Ready',displayId(r.result?.id)||'—'];for(const c of cols)tr.append(e('td',c));tr.className=r.errors.length||r.result?.status==='failed'?'bulk-error':r.result?.status==='created'?'bulk-ok':'';body.append(tr)}table.append(body);tableWrap.append(table);
 };
 function clear(){if(busy)return;version++;rows=[];file.value='';check.checked=false;finished=false;status.textContent='';refresh()}
 kind.onchange=clear;check.onchange=refresh;
 file.onchange=async()=>{if(busy)return;const selected=file.files?.[0],v=++version;rows=[];finished=false;check.checked=false;status.textContent='';refresh();if(!selected)return;try{if(selected.size>256000)throw Error('File is larger than 256 KB.');const content=await selected.text();if(v!==version)return;rows=core.read(content,kind.value);status.textContent='Review the preview. Invalid rows will be skipped. Copy any invalid rows into a new sample template to correct them.'}catch(err){if(v===version)status.textContent=err.message}if(v===version)refresh()};
 async function run(){
  if(busy||!check.checked||finished)return;const valid=rows.filter(r=>!r.errors.length&&!r.result);if(!valid.length)return;
  const selectedVersion=version;
  if(window.P4FUI?.confirm&&!await window.P4FUI.confirm('Create '+valid.length+' new '+(kind.value==='student'?'student':'teacher')+' accounts? Existing emails will be skipped.'))return;
  if(busy||finished||!check.checked||version!==selectedVersion)return;busy=true;refresh();let count=0;
  try{for(let i=0;i<valid.length;i+=chunkSize){if(!shell.isConnected){return}const batch=valid.slice(i,i+chunkSize);status.textContent='Registering '+count+' / '+valid.length+'…';const response=await call(account,'bulkRegister',{kind:kind.value,authorized:true,rows:batch.map(r=>r.data)});if(!Array.isArray(response.results)||response.results.length!==batch.length)throw Error('Incomplete response. Check accounts before retrying.');batch.forEach((r,i)=>{r.result=response.results[i]});count+=batch.length;refresh()}
   finished=true;const created=rows.filter(r=>r.result?.status==='created').length;status.textContent='Finished: '+created+' created · '+(valid.length-created)+' not created · '+rows.filter(r=>r.errors.length).length+' invalid. Save the results.';
  }catch(err){finished=true;status.textContent='Import stopped after '+count+' confirmed rows. '+(err.message||'Registration service unavailable.')+' Download results, then verify any unconfirmed rows before re-uploading.'}
  finally{busy=false;refresh()}
 }
 function exportResults(){const h=core.headers[kind.value];download('physics4fun-registration-results.csv',core.csv([['row',...h,'status','userId','accountStatus','message'],...rows.map(r=>[r.number,...h.map(k=>r.data[k]),r.errors.length?'invalid':r.result?.status||'unconfirmed',displayId(r.result?.id),r.result?.accountStatus||'',r.errors.join(' ')||r.result?.message||'Not confirmed'])]))}
 refresh();
}
window.P4FBulkRegistration={render,showId};
})();
