window.createPaperStudio = account => {
  const root=document.createElement("div");
  root.innerHTML=`
<section id="paperStudio">
<style>
#paperStudio{color:#282343;background:white;border:1px solid #ddd6fe;border-radius:16px;padding:16px;margin:12px 0;font:15px/1.5 system-ui;text-align:left}
#paperStudio summary{cursor:pointer;font-weight:750;color:#6638bf;font-size:18px}
#paperStudio .ps-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(160px,100%),1fr));gap:10px;margin:12px 0}
#paperStudio :is(select,input,textarea){display:block;box-sizing:border-box;width:100%;min-width:0;border:1px solid #d9d5e7;border-radius:8px;padding:9px;background:white;color:#201c34;font:inherit}
#paperStudio textarea{resize:vertical;min-height:80px}
#paperStudio button{width:auto;cursor:pointer;background:#eee9fc;color:#562898;border:0;border-radius:9px;font:600 14px system-ui;padding:10px;margin:4px 4px 4px 0}
#paperStudio button.primary{background:#6934c6;color:white}
#paperStudio article{border-top:1px solid #ded7f3;margin-top:14px;padding:12px 0}
#paperStudio output{display:block;font-weight:bold;color:#55329b;margin:8px 0}
#paperStudio fieldset{border:0;min-width:0;padding:0;margin:0}
#paperStudio fieldset:disabled{opacity:.65}
</style>
<details><summary>✦ AI Studio · Papers & worksheets</summary>
<fieldset>
<div class="ps-grid">
<label>Format<select name="kind"><option>Question paper</option><option>Worksheet</option></select></label>
<label>Curriculum<select name="board"><option>CBSE</option><option>IIT Foundation</option><option>ICSE</option><option>State Board</option></select></label>
<label>Grade<input name="grade" type="number" min="1" max="12" value="9" required></label>
<label>Subject<input name="subject" value="Physics" required maxlength="60"></label>
<label>Chapters<input name="topics" placeholder="Motion, Gravitation" required maxlength="300"></label>
<label>Title / set<input name="exam" value="Practice • Set A" maxlength="80"></label>
<label>Difficulty<select name="level"><option>Moderate</option><option>Easy</option><option>Difficult</option><option>Mixed</option></select></label>
<label>Minutes<input name="minutes" type="number" min="1" max="300" value="90" required></label>
</div>
<label>Optional source material<textarea name="source" maxlength="16000" placeholder="Paste syllabus, notes or worksheet excerpts. Exclude personal information."></textarea></label>
<article><b>Blueprint</b> · Question count × marks each
<div class="ps-grid" id="ps-types"></div><output id="ps-total"></output></article>
<button type="button" class="primary" data-do="generate">Generate with AI</button>
<button type="button" data-do="manual">Create blank draft</button>
<p>Gemini free-tier generation sends the specification and pasted text to Google. Do not include student details or confidential information. Review all answers before printing. Up to 20 AI requests per account per day, subject to the shared free quota.</p>
<details><summary>Saved papers & question bank</summary>
<p>Saved for this account in this browser only. Source notes are excluded.</p>
<div id="ps-saved"></div></details>
<details><summary>Use an external AI chat</summary><button type="button" data-do="prompt">Prepare prompt</button><textarea id="ps-json" aria-label="Prompt or AI response" placeholder="Copy the prompt to your AI chat, then replace it here with the JSON reply."></textarea><button type="button" data-do="import">Import reply</button></details>
<div id="ps-draft"></div>
</fieldset><output id="ps-status" role="status"></output></details></section>
  `;
  const $=s=>root.querySelector(s), draft=$('#ps-draft'), status=$('#ps-status');
  const inputs=[...root.querySelectorAll('[name]')];
  const types=['MCQ','Assertion–reason','Short answer','Numerical','Case study','Long answer'];
  const key='p4f-papers:'+account.uid;
  let rows=[], saved=[];
  try {saved=JSON.parse(localStorage.getItem(key)||'[]')} catch {}
  function node(parent,tag,text=''){
    const el=document.createElement(tag);
    el.textContent=text;
    parent.append(el);
    return el;
  }
  function button(parent,text,fn){
    const b=node(parent,'button',text);
    b.type='button';
    b.onclick=fn;
  }
  const controls=types.map((type,i)=>{
    const label=node($('#ps-types'),'div',type);
    const line=node(label,'div');
    line.style.display='flex';
    line.style.gap='5px';
    return [[8,2,4,4,1,1][i],[1,1,2,3,5,5][i]].map((value,j)=>{
      if(j)node(line,'span','×');
      const input=node(line,'input');
      Object.assign(input,{type:'number',value,min:j?1:0,max:j?10:25,required:true});
      input.setAttribute('aria-label',type+(j?' marks':' count'));
      input.oninput=total;
      return input;
    });
  });
  function slots(){
    return controls.flatMap(([count,marks],i)=>Array.from({length:Math.min(25,+count.value)},()=>({type:types[i],marks:+marks.value})));
  }
  function summary(list){
    return list.length+' questions · '+list.reduce((n,q)=>n+q.marks,0)+' marks';
  }
  function total(){ $('#ps-total').textContent=summary(slots())+' · Maximum 25 questions'; }
  total();
  const fields=()=>Object.fromEntries(inputs.filter(x=>x.name!=='source').map(x=>[x.name,x.value]));
  const heading=f=>[f.kind,f.exam,f.board,'Grade '+f.grade,f.subject,f.topics,f.level,f.minutes+' min'].join(' · ');
  const labels={chapter:'Chapter',question:'Question',answer:'Answer key',solution:'Worked solution'};
  function validate(list){
    if(!list.length||list.length>25||list.some(q=>Object.keys(labels).some(k=>typeof q?.[k]!=='string'||!q[k].trim())))
      throw Error('Provide 1–25 complete questions with chapters, answers and solutions.');
    if(new Set(list.map(q=>q.question.trim().toLowerCase())).size!==list.length)throw Error('Duplicate question. Please revise.');
  }
  function persist(next){
    try {localStorage.setItem(key,JSON.stringify(next));saved=next;library();return true}
    catch {status.textContent='Browser storage unavailable or full.';return false}
  }
  function library(){
    const box=$('#ps-saved');
    box.replaceChildren();
    if(!saved.length)node(box,'p','Save a draft to start your question bank.');
    saved.forEach((p,i)=>{
      const a=node(box,'article',heading(p.fields)+' · '+summary(p.rows));
      node(a,'br');
      button(a,'Open',()=>{
        if(rows.length&&!confirm('Replace the current draft?'))return;
        inputs.forEach(x=>x.value=p.fields[x.name]??'');
        controls.forEach(([c,m],j)=>{
          const matching=p.rows.filter(q=>q.type===types[j]);
          c.value=matching.length;
          if(matching.length)m.value=matching[0].marks;
        });
        total();rows=structuredClone(p.rows);render();
      });
      button(a,'Delete',()=>{if(confirm('Delete this saved copy?'))persist(saved.filter((_,j)=>j!==i))});
      const bank=node(a,'details');
      node(bank,'summary','Reuse questions');
      p.rows.forEach(q=>{
        node(bank,'p',q.question);
        button(bank,'Add to draft',()=>{
          if(rows.length>=25)return status.textContent='Maximum 25 questions.';
          rows.push({...q});render();
        });
      });
    });
  }
  library();
  async function generate(plan,index){
    const token=await account.getIdToken();
    let res;
    try {
      res=await fetch('https://physics4fun-paper-api.vercel.app/api/generate',{
        method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},
        body:JSON.stringify({details:heading(fields()),slots:plan,source:$('[name=source]').value})
      });
    } catch {throw Error('Gemini service unreachable. Try again later.')}
    const data=await res.json().catch(()=>({}));
    if(!res.ok)throw Error(data.error||'Gemini service unavailable. No paid fallback is used.');
    accept(plan,data.questions,index);
  }
  function accept(plan,items,index){
    if(!Array.isArray(items)||items.length!==plan.length)throw Error('Question count differs from blueprint.');
    const result=items.map((q,i)=>({...Object.fromEntries(Object.keys(labels).map(k=>[k,q?.[k]])),...plan[i]}));
    const next=index==null?result:rows.with(index,result[0]);
    validate(next);rows=next;render();
  }
  function printPaper(answers){
    validate(rows);
    const w=window.open('','_blank');
    if(!w)throw Error('Allow pop-ups to print.');
    const body=w.document.body;
    body.style.cssText='font:12pt/1.5 Georgia;white-space:pre-wrap;overflow-wrap:anywhere';
    node(body,'h2',answers?'Answer key & worked solutions':fields().kind);
    node(body,'p',heading(fields())+' · '+summary(rows));
    rows.forEach((q,i)=>{
      const a=node(body,'section');
      a.style.breakInside='avoid';
      node(a,'strong',(i+1)+'. '+q.type+' ('+q.marks+')');
      node(a,'p',answers?q.answer+'\n'+q.solution:q.question);
    });
    w.document.close();w.print();
  }
  function render(){
    draft.replaceChildren();
    status.textContent='';
    if(!rows.length)return;
    node(draft,'h3','Draft · '+summary(rows));
    node(draft,'p','Check the questions, answers and marks. Blueprint changes apply to the next generation.');
    button(draft,'Save copy',()=>run(()=>{
      validate(rows);
      if(persist([{fields:fields(),rows:structuredClone(rows)},...saved]))status.textContent='Saved in this browser.';
    }));
    button(draft,'Print paper / PDF',()=>run(()=>printPaper(false)));
    button(draft,'Print solutions / PDF',()=>run(()=>printPaper(true)));
    rows.forEach((q,i)=>{
      const a=node(draft,'article');
      node(a,'strong',(i+1)+'. '+q.type+' · '+q.marks+' marks');
      node(a,'br');
      button(a,'Regenerate',()=>run(()=>generate([{type:q.type,marks:q.marks}],i)));
      button(a,'Remove',()=>{rows.splice(i,1);render()});
      for(const [k,label] of Object.entries(labels)){
        const input=node(node(a,'label',label),k==='chapter'?'input':'textarea');
        input.value=q[k];
        input.oninput=()=>q[k]=input.value;
      }
    });
  }
  async function run(fn){
    const lock=$('fieldset');
    lock.disabled=true;
    status.textContent='Working…';
    try {await fn();if(status.textContent==='Working…')status.textContent=''}
    catch(e){status.textContent=e.message;status.scrollIntoView({block:'nearest'})}
    finally {lock.disabled=false}
  }
  root.querySelectorAll('[data-do]').forEach(b=>b.onclick=()=>{
    if([...inputs,...controls.flat()].some(x=>!x.reportValidity()))return;
    const plan=slots(),action=b.dataset.do,box=$('#ps-json');
    if(!plan.length||plan.length>25)return status.textContent='Choose 1–25 questions.';
    if(action==='prompt'){
      box.value='Create a school assessment for '+heading(fields())+'. Return only JSON {"questions":[{"chapter":"...","question":"...","answer":"...","solution":"..."}]} with one item per slot in order. Include options in MCQs and assertion-reason questions, full case passages, stepwise solutions and units. Slots: '+JSON.stringify(plan)+'\nSource notes: '+$('[name=source]').value;
      box.focus();box.select();return;
    }
    if(rows.length&&!confirm('Replace the current draft?'))return;
    run(()=>{
      if(action==='generate')return generate(plan);
      if(action==='import'){
        let data;
        try{data=JSON.parse(box.value.trim().replace(/^\x60{3}(json)?|\x60{3}$/gi,''))}
        catch{throw Error('Paste a valid JSON reply from your AI chat.')}
        return accept(plan,data.questions);
      }
      rows=plan.map(s=>({...s,chapter:fields().topics,question:'',answer:'',solution:''}));
      render();
    });
  });
  return root;
};
