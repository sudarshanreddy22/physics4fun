/* Ordered, resumable question generation. No automatic retries or paid fallback. */
(function(global){
  'use strict';
  const fields=['question','answer','solution'];
  const objective=new Set(['MCQ','Assertion–reason']);
  const fingerprint=s=>String(s??'').trim().replace(/\s+/g,' ').toLowerCase();
  function nextBatch(plan,offset){
    const look=plan.slice(offset,offset+5);
    return look.slice(0,look.some(s=>!objective.has(s.type))?3:5);
  }
  function prepare(plan,items,f,existing=[]){
    if(!Array.isArray(items)||items.length!==plan.length)throw Error('Gemini returned an incomplete batch.');
    const known=new Set(existing.map(q=>fingerprint(q.question)));
    return items.map((q,i)=>{
      if(fields.some(k=>typeof q?.[k]!=='string'||!q[k].trim()))throw Error('Gemini returned an incomplete question.');
      const math=global.P4FPaperMath,slot=plan[i],multi=!objective.has(slot.type)&&Number(slot.subparts)>1;
      let question=math?.questionText(q.question,slot.type)??q.question;
      if(multi&&math&&!math.hasSubparts(question,Number(slot.subparts)))throw Error('Gemini returned incomplete subquestions. Resume to request a complete question.');
      const label=value=>multi&&math?math.subpartLabels(value,f.subpartStyle):value;
      question=label(question);
      if(objective.has(plan[i].type)&&!['A','B','C','D'].every(letter=>question.split('\n').some(line=>line.startsWith('('+letter+') ')&&line.slice(4).trim())))throw Error('Gemini returned a question without four complete options. Resume to try again.');
      const sig=fingerprint(question);
      if(!sig||known.has(sig))throw Error('Gemini repeated a question. Resume to request a new one.');
      known.add(sig);
      return {...plan[i],chapter:typeof q.chapter==='string'&&q.chapter.trim()?q.chapter:f.topics,question,answer:label(q.answer.replace(/\r\n?/g,'\n')),solution:label(q.solution.replace(/\r\n?/g,'\n'))};
    });
  }
  async function continueJob(job,existing,request,onBatch,onProgress){
    // Any earlier paper stays intact until the first successful batch.
    let done=job.offset?existing.slice():[];
    if(done.length!==job.offset)throw Error('The draft was changed. Start a new generation.');
    while(job.offset<job.plan.length){
      const batch=nextBatch(job.plan,job.offset);
      onProgress(job.offset,job.plan.length,batch.length);
      const result=await request(batch,done.map(q=>q.question.slice(0,400)));
      const next=prepare(batch,result,job.f,done);
      done=done.concat(next);job.offset=done.length;
      onBatch(done,job.offset,job.plan.length);
    }
    return done;
  }
  global.P4FPaperDraft={nextBatch,prepare,continueJob};
})(globalThis);

