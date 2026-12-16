window.createPaperStudio = account => {
  const root=document.createElement('div');
  root.innerHTML=`
<section id="paperStudio">
<style>
#paperStudio{--ps-violet:#6c36c8;--ps-ink:#29203d;--ps-soft:#f5f0ff;--ps-line:#e3d9f6;color:var(--ps-ink);background:#fff;border:1px solid var(--ps-line);border-radius:18px;padding:15px;margin:12px 0;font:14px/1.45 system-ui;text-align:left}
#paperStudio *{box-sizing:border-box}
#paperStudio [hidden]{display:none!important}
#paperStudio summary{cursor:pointer;font-weight:750;color:#5b2ca4}
#paperStudio .ps-top{display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:19px;list-style:none}
#paperStudio .ps-top::-webkit-details-marker{display:none}
#paperStudio .ps-top::after{content:'⌄';font-size:19px;margin-left:auto}
#paperStudio details[open]>.ps-top::after{content:'⌃'}
#paperStudio .ps-brand{display:flex;align-items:center;gap:9px}
#paperStudio .ps-spark{display:grid;place-items:center;width:34px;height:34px;flex:none;border-radius:11px;background:linear-gradient(145deg,#a985f4,#6834c8);color:white;font-size:21px}
#paperStudio .ps-live{color:#6734ba;background:#f1eaff;border-radius:20px;padding:4px 9px;font:700 12px system-ui;white-space:nowrap}
#paperStudio .ps-board{display:flex;flex-wrap:wrap;gap:7px;margin:14px 0 8px}
#paperStudio .ps-board button{flex:1;min-width:max-content;white-space:nowrap;border:1px solid var(--ps-line);background:#faf8ff;color:#5d477b;margin:0}
#paperStudio .ps-board button[aria-pressed="true"]{color:#fff;background:var(--ps-violet);border-color:var(--ps-violet)}
#paperStudio .ps-mode{display:block;color:#66459a;font-size:12px;margin:0 0 12px;line-height:1.35}
#paperStudio .ps-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(155px,100%),1fr));gap:9px;margin:10px 0}
#paperStudio .ps-wide{grid-column:1/-1}
#paperStudio label{display:flex;flex-direction:column;gap:4px;color:#51446b;font-size:12px;font-weight:650;min-width:0}
#paperStudio :is(select,input,textarea){display:block;box-sizing:border-box;width:100%;min-width:0;border:1px solid #dcd4eb;border-radius:9px;padding:8px 9px;background:#fff;color:#251d35;font:500 14px/1.3 system-ui}
#paperStudio :is(select,input,textarea):focus{outline:2px solid #bda3f2;outline-offset:1px}
#paperStudio textarea{resize:vertical;min-height:72px;white-space:pre-wrap}
#paperStudio button{cursor:pointer;width:auto;min-height:34px;background:#f1eaff;color:#562898;border:0;border-radius:9px;font:650 13px/1.25 system-ui;padding:8px 12px;margin:3px 3px 3px 0;text-align:center}
#paperStudio button.primary{background:var(--ps-violet);color:white;padding:10px 15px}
#paperStudio button:disabled{cursor:not-allowed;opacity:.5}
#paperStudio .ps-totals{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 0}
#paperStudio .ps-stat{padding:12px;border-radius:12px;background:var(--ps-soft);border:1px solid #e9dffc;display:flex;align-items:center;justify-content:space-between;gap:6px}
#paperStudio .ps-stat span{color:#67499a;font-size:12px;font-weight:650}
#paperStudio .ps-stat strong{font:800 24px/1 system-ui;color:#6330bd;font-variant-numeric:tabular-nums}
#paperStudio .ps-stat.ps-over{background:#fff2ea;border-color:#f2c49c}
#paperStudio .ps-panel{border:1px solid var(--ps-line);border-radius:12px;padding:12px;margin:10px 0;background:#fff}
#paperStudio .ps-panel-title{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin:0 0 9px;color:#42256f}
#paperStudio .ps-panel-title strong{font-size:15px}
#paperStudio .ps-section-number{font-weight:750;color:#6c36c8;font-size:12px;background:#f3edff;padding:4px 8px;border-radius:6px}
#paperStudio .ps-row{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(65px,.75fr) minmax(65px,.75fr) minmax(58px,.6fr);gap:8px;align-items:end;padding:7px 0}
#paperStudio .ps-row>strong{font-size:13px;align-self:center;color:#46365c}
#paperStudio .ps-subtotal{align-self:end;text-align:right;color:#6634ba;font-size:13px;font-weight:750;padding:8px 0;white-space:nowrap}
#paperStudio .ps-descriptive-title{display:flex;gap:10px;align-items:center;justify-content:space-between;margin:12px 0 6px}
#paperStudio .ps-descriptive-title label{width:112px}
#paperStudio .ps-section-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px}
#paperStudio .ps-section-grid .ps-row{grid-column:1/-1;grid-template-columns:1fr 1fr auto;padding:0}
#paperStudio .ps-actions{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0 8px}
#paperStudio .ps-actions button{flex:1;margin:0}
#paperStudio .ps-muted{font-size:12px;color:#796b8e;margin:6px 0;line-height:1.45}
#paperStudio .ps-extra{border-top:1px solid var(--ps-line);padding-top:8px;margin-top:8px}
#paperStudio article{border:1px solid var(--ps-line);border-radius:11px;margin:8px 0;padding:11px}
#paperStudio article label{margin-top:7px}
#paperStudio .ps-draft-header{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-top:16px}
#paperStudio .ps-draft-header h3{margin:0;color:#5b2ca4;font-size:17px}
#paperStudio .ps-group{margin:14px 0 5px;padding:7px 10px;background:var(--ps-soft);border-radius:8px;color:#57289f;font-weight:750}
#paperStudio output{display:block;color:#5b3296;font-weight:650;margin:8px 0;overflow-wrap:anywhere}
#paperStudio output:empty{display:none}
#paperStudio fieldset{border:0;min-width:0;padding:0;margin:0}
#paperStudio fieldset:disabled{opacity:.65}
@media(max-width:480px){#paperStudio{padding:11px;border-radius:13px}#paperStudio .ps-grid{grid-template-columns:repeat(2,minmax(0,1fr))}#paperStudio .ps-row{grid-template-columns:minmax(0,1fr) 64px 64px 52px;gap:5px}#paperStudio .ps-row>strong{font-size:12px}#paperStudio .ps-row input{padding:7px 5px}#paperStudio .ps-panel{padding:9px}#paperStudio .ps-board button{font-size:12px;padding:7px 9px}#paperStudio .ps-stat{padding:9px}#paperStudio .ps-stat strong{font-size:21px}}
</style>
<details><summary class="ps-top"><span class="ps-brand"><span class="ps-spark" aria-hidden="true">✦</span>AI Studio</span><span class="ps-live" id="ps-top-total"></span></summary>
<fieldset>
<div class="ps-board" aria-label="Curriculum">
<button type="button" data-board="CBSE" aria-pressed="true">CBSE</button><button type="button" data-board="IIT Foundation" aria-pressed="false">IIT Foundation</button><button type="button" data-board="ICSE" aria-pressed="false">ICSE</button><button type="button" data-board="State Board" aria-pressed="false">State Board</button>
</div>
<span id="ps-mode" class="ps-mode"></span>
<div class="ps-grid">
<label>Format<select name="kind"><option>Question paper</option><option>Worksheet</option></select></label>
<label>Grade<input name="grade" type="number" min="1" max="12" value="9" required></label>
<label>Subject<input name="subject" value="Physics" required maxlength="60"></label>
<label>Difficulty<select name="level"><option>Moderate</option><option>Easy</option><option>Difficult</option><option>Mixed</option></select></label>
<label class="ps-wide">Chapters / topics<input name="topics" placeholder="Motion, Gravitation" required maxlength="300"></label>
<label class="ps-wide">Title / set<input name="exam" value="Practice • Set A" maxlength="80"></label>
</div>
<div class="ps-totals" aria-live="polite"><div class="ps-stat" id="ps-question-stat"><span>No. of questions</span><strong id="ps-question-total">0</strong></div><div class="ps-stat"><span>Total marks</span><strong id="ps-mark-total">0</strong></div></div>
<div class="ps-panel" id="ps-objective">
<div class="ps-panel-title"><span class="ps-section-number" id="ps-objective-no">Section A</span><strong>Objective questions</strong></div>
<div class="ps-row"><strong>MCQs</strong><label>Questions<input id="ps-mcq-count" type="number" min="0" max="25" value="8" required></label><label>Marks each<input id="ps-mcq-marks" type="number" min="1" max="10" value="1" required></label><output class="ps-subtotal" id="ps-mcq-total"></output></div>
<div class="ps-row" id="ps-ar-row"><strong>Assertion–reason</strong><label>Questions<input id="ps-ar-count" type="number" min="0" max="25" value="2" required></label><label>Marks each<input id="ps-ar-marks" type="number" min="1" max="10" value="1" required></label><output class="ps-subtotal" id="ps-ar-total"></output></div>
</div>
<div id="ps-descriptive"><div class="ps-descriptive-title"><strong>Descriptive sections</strong><label>No. of sections<input id="ps-section-count" type="number" min="0" max="6" value="3" required></label></div><div id="ps-sections"></div></div>
<p id="ps-limit" class="ps-muted">Maximum 25 questions per draft.</p>
<details class="ps-extra"><summary>Source material (optional)</summary><label>Notes or syllabus<textarea name="source" maxlength="16000" placeholder="Paste notes, syllabus or excerpts. Exclude personal information."></textarea></label></details>
<div class="ps-actions"><button type="button" class="primary" data-do="generate">✦ Generate with AI</button><button type="button" data-do="manual">Create blank draft</button></div>
<p class="ps-muted">Gemini free-tier · 20 requests per account per day, subject to shared quota. Review answers before printing. Do not send confidential or personal information.</p>
<details class="ps-extra"><summary>Saved papers &amp; question bank</summary><p class="ps-muted">Saved only in this browser for your account. Source notes are excluded.</p><div id="ps-saved"></div></details>
<details class="ps-extra"><summary>Use an external AI chat</summary><button type="button" data-do="prompt">Prepare prompt</button><textarea id="ps-json" aria-label="Prompt or AI response" placeholder="Copy the prompt to your AI chat, then replace it here with the JSON reply."></textarea><button type="button" data-do="import">Import reply</button></details>
<div id="ps-draft"></div>
</fieldset><output id="ps-status" role="status"></output></details></section>
  `;
  const $=s=>root.querySelector(s), draft=$('#ps-draft'), status=$('#ps-status');
  const inputs=[...root.querySelectorAll('[name]')], boardButtons=[...root.querySelectorAll('[data-board]')];
  const descTypes=['Short answer','Numerical','Case study','Long answer'];
  const objectiveTypes=['MCQ','Assertion–reason'];
  const LIMIT=25, MAX_SECTIONS=6;
  const labels={chapter:'Chapter',question:'Question',answer:'Answer key',solution:'Worked solution'};
  const key='p4f-papers:'+account.uid;
  let board='CBSE', rows=[], draftFields=null, saved=[], descControls=[];
  let iitObjective={count:20,marks:1}, mixedObjective={count:8,marks:1};
  const defaultSections=[
    {name:'Short Answer',type:'Short answer',count:4,marks:2},
    {name:'Numericals',type:'Numerical',count:4,marks:3},
    {name:'Long Answer',type:'Long answer',count:2,marks:5}
  ];
  let sectionData=defaultSections.map(s=>({...s}));
  try{const value=JSON.parse(localStorage.getItem(key)||'[]');saved=Array.isArray(value)?value.filter(p=>p?.fields&&Array.isArray(p.rows)):[]}catch{}
  function node(parent,tag,text=''){
    const el=document.createElement(tag);el.textContent=text;parent.append(el);return el;
  }
  function button(parent,text,fn){
    const b=node(parent,'button',text);b.type='button';b.onclick=fn;return b;
  }
  const isIIT=()=>board==='IIT Foundation';
  const sectionLetter=index=>'Section '+String.fromCharCode(65+index);
  const number=(id)=>Number($(id).value);
  const integer=(value,min,max)=>Number.isInteger(Number(value))&&Number(value)>=min&&Number(value)<=max;
  const safeCount=value=>integer(value,0,LIMIT)?Number(value):0;
  const safeMarks=value=>integer(value,1,10)?Number(value):0;
  function sectionSettings(){return descControls.map(({name,type,count,marks})=>({name:name.value,type:type.value,count:count.value,marks:marks.value}));}
  function syncSections(){
    sectionSettings().forEach((s,i)=>{sectionData[i]=s});
  }
  function labeled(parent,label,tag='input'){
    return node(node(parent,'label',label),tag);
  }
  function numeric(parent,label,value,min,max){
    const el=labeled(parent,label);Object.assign(el,{type:'number',value,min,max,required:true});return el;
  }
  function renderSections(){
    const target=$('#ps-sections');target.replaceChildren();descControls=[];
    const count=number('#ps-section-count');
    if(!integer(count,0,MAX_SECTIONS))return;
    for(let i=0;i<count;i++){
      const s=sectionData[i]??{name:'Descriptive Questions',type:'Short answer',count:2,marks:2};
      const card=node(target,'div');card.className='ps-panel';
      const top=node(card,'div');top.className='ps-panel-title';
      const badge=node(top,'span',sectionLetter(i+1));badge.className='ps-section-number';
      const sub=node(top,'strong');sub.setAttribute('aria-live','polite');
      const grid=node(card,'div');grid.className='ps-section-grid';
      const name=labeled(grid,'Section name');Object.assign(name,{value:s.name,maxLength:60,required:true});
      const type=labeled(grid,'Question type','select');
      descTypes.forEach(t=>node(type,'option',t).value=t);type.value=descTypes.includes(s.type)?s.type:descTypes[0];
      const line=node(grid,'div');line.className='ps-row';
      const n=numeric(line,'No. of questions',s.count,1,LIMIT);
      const marks=numeric(line,'Marks / question',s.marks,1,10);
      const subtotal=node(line,'output');subtotal.className='ps-subtotal';
      for(const field of [name,type,n,marks])field.addEventListener('input',total);
      descControls.push({name,type,count:n,marks,subtotal,sub});
    }
  }
  function optionsForBoard(next){
    const before=isIIT()?iitObjective:mixedObjective;
    before.count=$('#ps-mcq-count').value;before.marks=$('#ps-mcq-marks').value;
    board=next;
    const setting=isIIT()?iitObjective:mixedObjective;
    $('#ps-mcq-count').value=setting.count;$('#ps-mcq-marks').value=setting.marks;
    refreshBoard();
  }
  function refreshBoard(){
    boardButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.board===board)));
    const iit=isIIT();
    $('#ps-mode').textContent=iit?'Objective only · Multiple-choice questions':board==='CBSE'?'Objective + descriptive · Section-wise marking':'Objective + descriptive · Section-wise marking';
    $('#ps-ar-row').hidden=iit;$('#ps-descriptive').hidden=iit;
    $('#ps-objective-no').hidden=iit;
    $('#ps-mcq-count').min=iit?1:0;
    total();
  }
  boardButtons.forEach(b=>b.onclick=()=>optionsForBoard(b.dataset.board));
  $('#ps-section-count').addEventListener('input',()=>{syncSections();renderSections();total()});
  ['#ps-mcq-count','#ps-mcq-marks','#ps-ar-count','#ps-ar-marks'].forEach(id=>$(id).addEventListener('input',total));
  function slots(){
    const add=(type,count,marks,section,sectionName)=>Array.from({length:safeCount(count)},()=>({type,marks:safeMarks(marks),section,sectionName}));
    const objective=add('MCQ',number('#ps-mcq-count'),number('#ps-mcq-marks'),'A',isIIT()?'Multiple-choice questions':'Objective questions');
    if(isIIT())return objective;
    return [...objective,...add('Assertion–reason',number('#ps-ar-count'),number('#ps-ar-marks'),'A','Objective questions'),...sectionSettings().flatMap((s,i)=>add(s.type,s.count,s.marks,String.fromCharCode(66+i),s.name.trim()))];
  }
  function summary(list){return list.length+' questions · '+list.reduce((n,q)=>n+Number(q.marks||0),0)+' marks';}
  function total(){
    const plan=slots(), marks=plan.reduce((n,q)=>n+q.marks,0);
    $('#ps-question-total').textContent=plan.length;
    $('#ps-mark-total').textContent=marks;
    $('#ps-top-total').textContent=plan.length+' Q · '+marks+' M';
    $('#ps-question-stat').classList.toggle('ps-over',plan.length>LIMIT||plan.length===0);
    $('#ps-mcq-total').textContent=safeCount(number('#ps-mcq-count'))*safeMarks(number('#ps-mcq-marks'))+' marks';
    $('#ps-ar-total').textContent=safeCount(number('#ps-ar-count'))*safeMarks(number('#ps-ar-marks'))+' marks';
    descControls.forEach(c=>{c.subtotal.textContent=safeCount(c.count.value)*safeMarks(c.marks.value)+' marks';c.sub.textContent=safeCount(c.count.value)+' Q · '+safeCount(c.count.value)*safeMarks(c.marks.value)+' M';});
    $('#ps-limit').textContent=plan.length>LIMIT?'Reduce the total to 25 questions or fewer.':'Maximum 25 questions per draft.';
  }
  const fields=()=>({board,...Object.fromEntries(inputs.filter(x=>x.name!=='source').map(x=>[x.name,x.value]))});
  const heading=f=>[f.kind,f.exam,f.board,'Grade '+f.grade,f.subject,f.topics,f.level].filter(Boolean).join(' · ');
  function blueprint(){
    return {mcq:{count:$('#ps-mcq-count').value,marks:$('#ps-mcq-marks').value},ar:{count:$('#ps-ar-count').value,marks:$('#ps-ar-marks').value},sections:isIIT()?[]:sectionSettings()};
  }
  function normalize(list,f){
    let legacySection=0;const groups=new Map();
    return list.map(q=>{
      if(f.board==='IIT Foundation')return {...q,section:'A',sectionName:'Multiple-choice questions'};
      if(q.section&&q.sectionName)return {...q};
      if(objectiveTypes.includes(q.type))return {...q,section:'A',sectionName:'Objective questions'};
      if(!groups.has(q.type))groups.set(q.type,String.fromCharCode(66+legacySection++));
      return {...q,section:groups.get(q.type),sectionName:q.type||'Descriptive questions'};
    });
  }
  function grouped(list){
    const groups=new Map();
    list.forEach((q,i)=>{
      const id=q.section+'|'+q.sectionName;
      if(!groups.has(id))groups.set(id,{section:q.section,name:q.sectionName,items:[]});
      groups.get(id).items.push({q,i});
    });
    return [...groups.values()].sort((a,b)=>String(a.section).localeCompare(String(b.section)));
  }
  function groupedHeading(g,f){
    return (f.board==='IIT Foundation'?'':('Section '+g.section+' · '))+g.name+' ('+summary(g.items.map(x=>x.q))+')';
  }
  function validate(list,f){
    if(!list.length||list.length>LIMIT||list.some(q=>Object.keys(labels).some(k=>typeof q?.[k]!=='string'||!q[k].trim())||!integer(q.marks,1,10)||![...objectiveTypes,...descTypes].includes(q.type)))
      throw Error('Provide 1–25 complete questions with chapters, answers, marks and solutions.');
    if(f.board==='IIT Foundation'&&list.some(q=>q.type!=='MCQ'))throw Error('IIT Foundation permits MCQs only.');
    if(f.board==='CBSE'&&f.kind==='Question paper'&&(!list.some(q=>objectiveTypes.includes(q.type))||!list.some(q=>descTypes.includes(q.type))))throw Error('CBSE question papers require objective and descriptive questions.');
    if(new Set(list.map(q=>q.question.trim().toLowerCase())).size!==list.length)throw Error('Duplicate question. Please revise.');
  }
  function validPlan(){
    const core=[...inputs,$('#ps-mcq-count'),$('#ps-mcq-marks')];
    if(!isIIT())core.push($('#ps-ar-count'),$('#ps-ar-marks'),$('#ps-section-count'),...descControls.flatMap(c=>[c.name,c.type,c.count,c.marks]));
    if(core.some(x=>!x.reportValidity()))return null;
    const plan=slots();
    if(!plan.length||plan.length>LIMIT){status.textContent='Choose 1–25 questions.';return null}
    if(!isIIT()&&sectionSettings().some(s=>!s.name.trim())){status.textContent='Enter a name for each descriptive section.';return null}
    if(board==='CBSE'&&fields().kind==='Question paper'&&(!plan.some(q=>objectiveTypes.includes(q.type))||!plan.some(q=>descTypes.includes(q.type)))){
      status.textContent='CBSE question papers need objective and descriptive questions.';return null;
    }
    return plan;
  }
  function persist(next){
    try{localStorage.setItem(key,JSON.stringify(next));saved=next;library();return true}
    catch{status.textContent='Browser storage unavailable or full.';return false}
  }
  function fromRows(list){
    const get=type=>{const matching=list.filter(q=>q.type===type);return {count:matching.length,marks:matching[0]?.marks??1}};
    return {mcq:get('MCQ'),ar:get('Assertion–reason'),sections:grouped(list.filter(q=>descTypes.includes(q.type))).map(g=>({name:g.name,type:g.items[0].q.type,count:g.items.length,marks:g.items[0].q.marks})).slice(0,MAX_SECTIONS)};
  }
  function restore(p){
    const f={...p.fields};if(!boardButtons.some(b=>b.dataset.board===f.board))f.board='CBSE';
    const list=normalize(p.rows,f);
    if(f.board==='IIT Foundation'&&list.some(q=>q.type!=='MCQ')){status.textContent='This older IIT draft contains non-MCQs. Reuse its MCQs from the question bank instead.';return}
    inputs.forEach(x=>{if(x.name==='source')x.value='';else if(f[x.name]!=null)x.value=f[x.name]});
    optionsForBoard(f.board);
    const bp=p.blueprint??fromRows(list);
    $('#ps-mcq-count').value=bp.mcq.count;$('#ps-mcq-marks').value=bp.mcq.marks;
    if(!isIIT()){
      $('#ps-ar-count').value=bp.ar.count;$('#ps-ar-marks').value=bp.ar.marks;
      sectionData=(bp.sections??[]).slice(0,MAX_SECTIONS);
      $('#ps-section-count').value=sectionData.length;renderSections();
    }
    refreshBoard();
    rows=structuredClone(list);draftFields=f;render();
  }
  function reuse(q){
    if(rows.length>=LIMIT){status.textContent='Maximum 25 questions.';return}
    const f=draftFields??fields();
    if(f.board==='IIT Foundation'&&q.type!=='MCQ'){status.textContent='IIT Foundation permits MCQs only.';return}
    if(rows.some(r=>r.question.trim().toLowerCase()===q.question.trim().toLowerCase())){status.textContent='This question is already in the draft.';return}
    let target=rows.find(r=>r.type===q.type&&r.marks===q.marks);
    if(!target){
      const plan=slots().find(s=>s.type===q.type&&s.marks===q.marks);
      target=plan;
    }
    const section=objectiveTypes.includes(q.type)?'A':(target?.section||String.fromCharCode(66+grouped(rows.filter(r=>descTypes.includes(r.type))).length));
    const sectionName=f.board==='IIT Foundation'?'Multiple-choice questions':objectiveTypes.includes(q.type)?'Objective questions':target?.sectionName||q.type;
    rows.push({...q,section,sectionName});draftFields=f;render();
  }
  function library(){
    const box=$('#ps-saved');box.replaceChildren();
    if(!saved.length)node(box,'p','Save a draft to start your question bank.');
    saved.forEach((p,i)=>{
      const a=node(box,'article',heading(p.fields)+' · '+summary(p.rows));
      node(a,'br');
      button(a,'Open',()=>{if(rows.length&&!confirm('Replace the current draft?'))return;restore(p)});
      button(a,'Delete',()=>{if(confirm('Delete this saved copy?'))persist(saved.filter((_,j)=>j!==i))});
      const bank=node(a,'details');node(bank,'summary','Reuse questions');
      p.rows.forEach(q=>{node(bank,'p',q.question);button(bank,'Add to draft',()=>reuse(q));});
    });
  }
  function generationDetails(f,plan){
    const base=heading(f);
    const groups=grouped(plan).map(g=>g.section+': '+g.name+' ('+g.items.length+' Q)').join('; ');
    return (base+' · '+groups).slice(0,1200);
  }
  async function generate(plan,index,f){
    const token=await account.getIdToken();let res;
    try{
      res=await fetch('https://physics4fun-paper-api.vercel.app/api/generate',{
        method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},
        body:JSON.stringify({details:generationDetails(f,plan),slots:plan.map(({type,marks})=>({type,marks})),source:$('[name=source]').value})
      });
    }catch{throw Error('Gemini service unreachable. Try again later.')}
    const data=await res.json().catch(()=>({}));
    if(!res.ok)throw Error(data.error||'Gemini service unavailable. No paid fallback is used.');
    accept(plan,data.questions,index,f);
  }
  function accept(plan,items,index,f){
    if(!Array.isArray(items)||items.length!==plan.length)throw Error('Question count differs from blueprint.');
    const result=items.map((q,i)=>({...Object.fromEntries(Object.keys(labels).map(k=>[k,q?.[k]])),...plan[i]}));
    const next=index==null?result:rows.map((q,i)=>i===index?result[0]:q);
    // A single regeneration may replace one blank question in a manual draft.
    if(index==null)validate(next,f);else{
      if(Object.keys(labels).some(k=>typeof result[0][k]!=='string'||!result[0][k].trim()))throw Error('Incomplete AI response.');
      if(next.some((q,i)=>i!==index&&q.question.trim().toLowerCase()===result[0].question.trim().toLowerCase()))throw Error('Duplicate question. Please regenerate.');
    }
    rows=next;draftFields=f;render();
  }
  function printPaper(answers){
    const f=draftFields??fields();validate(rows,f);
    const w=window.open('','_blank');if(!w)throw Error('Allow pop-ups to print.');
    const body=w.document.body;
    body.style.cssText='font:12pt/1.5 Georgia;white-space:pre-wrap;overflow-wrap:anywhere';
    node(body,'h2',answers?'Answer key & worked solutions':f.kind);
    node(body,'p',heading(f));node(body,'p',summary(rows));
    let n=0;
    grouped(rows).forEach(g=>{
      const h=node(body,'h3',groupedHeading(g,f));h.style.breakAfter='avoid';
      g.items.forEach(({q})=>{
        const a=node(body,'section');a.style.breakInside='avoid';
        node(a,'strong',(++n)+'. '+q.type+' ('+q.marks+' '+(q.marks===1?'mark':'marks')+')');
        node(a,'p',answers?q.answer+'\n'+q.solution:q.question);
      });
    });
    w.document.close();w.print();
  }
  function render(){
    draft.replaceChildren();status.textContent='';
    if(!rows.length){draftFields=null;return}
    const f=draftFields??fields();
    const top=node(draft,'div');top.className='ps-draft-header';
    node(top,'h3','Your draft');node(top,'strong',summary(rows));
    const meta=node(draft,'p',heading(f));meta.className='ps-muted';
    const actions=node(draft,'div');actions.className='ps-actions';
    button(actions,'Save copy',()=>run(()=>{validate(rows,f);if(persist([{fields:f,blueprint:fromRows(rows),rows:structuredClone(rows)},...saved]))status.textContent='Saved in this browser.'}));
    button(actions,'Print paper / PDF',()=>run(()=>printPaper(false)));
    button(actions,'Print solutions / PDF',()=>run(()=>printPaper(true)));
    let n=0;
    grouped(rows).forEach(g=>{
      const h=node(draft,'h4',groupedHeading(g,f));h.className='ps-group';
      g.items.forEach(({q,i})=>{
        const a=node(draft,'article');node(a,'strong',(++n)+'. '+q.type+' · '+q.marks+' marks');node(a,'br');
        button(a,'Regenerate',()=>run(()=>generate([{type:q.type,marks:q.marks,section:q.section,sectionName:q.sectionName}],i,f)));
        button(a,'Remove',()=>{rows.splice(i,1);render()});
        for(const [k,label] of Object.entries(labels)){
          const input=labeled(a,label,k==='chapter'?'input':'textarea');input.value=q[k];input.oninput=()=>q[k]=input.value;
        }
      });
    });
  }
  async function run(fn){
    const lock=$('fieldset');lock.disabled=true;status.textContent='Working…';
    try{await fn();if(status.textContent==='Working…')status.textContent=''}
    catch(e){status.textContent=e.message;status.scrollIntoView({block:'nearest'})}
    finally{lock.disabled=false}
  }
  root.querySelectorAll('[data-do]').forEach(b=>b.onclick=()=>{
    const plan=validPlan();if(!plan)return;
    const action=b.dataset.do,box=$('#ps-json'),f=fields();
    if(action==='prompt'){
      box.value='Create a school assessment for '+generationDetails(f,plan)+'. Return only JSON {"questions":[{"chapter":"...","question":"...","answer":"...","solution":"..."}]} with one item per slot in order. Include four options in MCQs and assertion-reason questions, full case passages, stepwise solutions and units. Slots: '+JSON.stringify(plan)+'\nSource notes: '+$('[name=source]').value;
      box.focus();box.select();return;
    }
    if(rows.length&&!confirm('Replace the current draft?'))return;
    run(()=>{
      if(action==='generate')return generate(plan,null,f);
      if(action==='import'){
        let data;try{data=JSON.parse(box.value.trim().replace(/^\x60{3}(json)?|\x60{3}$/gi,''))}catch{throw Error('Paste a valid JSON reply from your AI chat.')}
        return accept(plan,data.questions,null,f);
      }
      rows=plan.map(s=>({...s,chapter:f.topics,question:'',answer:'',solution:''}));
      draftFields=f;render();
    });
  });
  renderSections();refreshBoard();library();
  return root;
};
