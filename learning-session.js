// The dashboard reads only the authorised frame's currently selectable curriculum.
(() => {
  const id = name => document.getElementById(name);
  const board=id('p4fBoardSelect'),grade=id('p4fClassSelect'),chapter=id('p4fChapterSelect');
  const allowed=()=>document.documentElement.classList.contains('p4f-access-allowed');
  function current(){
    if(!allowed() || chapter.value==='' || !CUR.slug || !document.querySelector('#sidebar .ch-item.active')) return null;
    const tab=document.querySelector('#sectionBar .sec-btn.active');
    if(!tab)return null;
    const x={board:board.value,grade:grade.value,chapter:chapter.value,slug:CUR.slug,
      name:CUR.chapter,section:tab.id,label:tab.textContent.trim(),className:grade.selectedOptions[0]?.textContent||''};
    if(CUR.section==='iitoth'){
      const sheet=IITOTH.worksheets[IITOTH.worksheetIdx];
      if(!sheet || id('p4fWorksheetTree')?.dataset.loading)return null;
      Object.assign(x,{sheet:sheet.name,group:sheet.group||'',level:IITOTH.level,question:IIT_PRACTICE.index});
    }
    if(CUR.section==='mock'){
      const test=window.p4fActivePracticeSet;
      if(test&&test.grade===CUR.grade&&test.slug===CUR.slug)Object.assign(x,{sheet:test.title,group:test.group||''});
    }
    return x;
  }
  const choose=(el,value)=>{
    if(![...el.options].some(o=>o.value===value&&!o.disabled))throw Error('This selection is no longer available.');
    if(el.value!==value){
      if(el.disabled)throw Error('This selection is outside your current curriculum.');
      el.value=value;el.dispatchEvent(new Event('change',{bubbles:true}));
    }
  };
  function resume(x){
    if(!allowed())throw Error('Please wait for the curriculum to load.');
    choose(board,x.board);choose(grade,x.grade);
    const match=chapters().find(c=>c.slug===x.slug);
    if(!match)throw Error('Choose the updated chapter in Learn.');
    choose(chapter,match.chapter);
    const tab=id(x.section);
    if(!tab?.matches('#sectionBar .sec-btn')||tab.hidden||tab.style.display==='none')throw Error('Resource unavailable for this chapter.');
    window.p4fRestoreSheet=x.section==='btn-iit-worksheets'?x:null;
    tab.click();
  }
  function chapters(){
    if(!allowed() || !grade.value)return [];
    const list=id(grade.value);
    if(!list)return [];
    return [...list.querySelectorAll('.ch-item')].filter(el=>el.closest('.chapter-list')===list).map((el,i)=>{
      const slug=el.getAttribute('onclick')?.match(/['"]([\w-]+)['"]\s*\)\s*;?\s*$/)?.[1];
      return {name:el.querySelector('.ch-name')?.textContent.trim(),slug,chapter:String(i),grade:grade.value,board:board.value};
    }).filter(x=>x.slug);
  }
  function files(x){
    if(!allowed()||!x||x.grade!==grade.value||!x.slug||!GRADE_ID_MAP[x.grade])return {};
    const [b,g]=parseGradeId(x.grade), base='/boards/'+b+'/grade'+g+'/';
    const path=base+x.slug+'/';
    const result={notes:path+'notes.js',ppt:base+(b==='cbse'&&g==='6'&&x.slug==='ch3'?'ch7':x.slug)+'/ppts.js'};
    if(b==='iit-foundation')return {...result,examples:path+'examples.js',formulas:path+'formulas.js',
      worksheets:base+(g==='8'&&x.slug==='motion-in-a-starlight-line'?'ch3':x.slug)+'/others.js',
      practice:path+'mocktest.js'};
    if(b==='cbse'&&String(g)==='6'&&['ch2','prime-time'].includes(x.slug))result.practice=path+'mocktest.js';
    return {...result,desc:path+'descriptive.js',objective:path+'objective.js',sim:path+'simulation.js',flash:path+'flashcards.js',games:path+'games.js',mind:path+'mindmap.js',gloss:path+'glossary.js',pyq:path+'pyqs.js'};
  }
  window.p4fSession={current,resume,chapters,files};
  // Capture deliberate navigation promptly as well as the dashboard's fallback polling.
  let scheduled=false;
  function notifyVisit(){
    if(scheduled)return;
    scheduled=true;
    requestAnimationFrame(()=>{scheduled=false;if(allowed()&&window.parent!==window)window.parent.postMessage('p4f-activity-view',location.origin)});
  }
  document.addEventListener('click',notifyVisit,true);
  document.addEventListener('change',notifyVisit,true);

})();

