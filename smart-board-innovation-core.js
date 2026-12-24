/* Pure helpers for notebook discovery, versions, and contextual teaching. */
(function(root){
'use strict';
const copy=x=>JSON.parse(JSON.stringify(x));
const norm=s=>String(s??'').normalize('NFKC').toLowerCase();
const visible=(page,item)=>!item.hidden&&!(page.hiddenLayers||[]).includes(item.layer||(item.type==='image'?'diagrams':item.type==='text'?'text':'ink'));
function search(boards,query,limit=100){
 const words=norm(query).trim().split(/\s+/).filter(Boolean);if(!words.length)return[];
 let results=[];
 for(const b of Object.values(boards||{})){if(!b?.id||b.deletedAt||!Array.isArray(b.pages))continue;
  b.pages.forEach((pg,index)=>{const content=(pg.items||[]).filter(i=>visible(pg,i)).map(i=>[i.text,i.diagramName].filter(Boolean).join(' ')).join(' '),title=[b.name,b.subjectName,b.grade?'Class '+b.grade:'',pg.title||'Page '+(index+1)].filter(Boolean).join(' · '),hay=norm(title+' '+content);
   if(words.every(w=>hay.includes(w)))results.push({id:b.id,index,title,excerpt:content.slice(0,160),updated:b.updated||0});
  });
 }
 return results.sort((a,b)=>b.updated-a.updated||a.index-b.index).slice(0,limit);
}
const MAX_VERSIONS=5,MAX_VERSION_CHARS=900000;
function version(board,label,date=Date.now()){
 const data={name:board.name,index:board.index,pages:copy(board.pages)};
 const v={id:String(date)+'-'+Math.random().toString(36).slice(2,8),label:String(label||'Checkpoint').trim().slice(0,80),date,data};
 if(JSON.stringify(v).length>MAX_VERSION_CHARS)throw Error('This chapter is too large for a checkpoint. Export an editable backup instead.');
 const versions=[v,...(board.checkpoints||[])].slice(0,MAX_VERSIONS);
 while(JSON.stringify(versions).length>MAX_VERSION_CHARS)versions.pop();
 return versions;
}
function restored(board,entry){if(!entry?.data?.pages?.length)throw Error('Checkpoint unavailable');return {...board,...copy(entry.data),checkpoints:copy(board.checkpoints||[])}}
const templates={
 'Lesson outline':['Learning objective','Key concepts','Worked example','Check for understanding','Recap'],
 'Numerical practice':['Given','Required','Formula','Substitution','Answer with units'],
 'Lab observation':['Aim','Materials','Procedure','Observations','Conclusion'],
 'Class discussion':['Question','Ideas','Evidence','Summary'],
 'Revision':['Key terms','Formulae','Common errors','Practice question']
};
const actions={
 'Explain':'Explain the selected concept clearly, with a worked example.',
 'Solve':'Solve step by step, showing equations and units. Flag missing information.',
 'Examples':'Give three classroom-ready real-world examples.',
 'Quiz':'Make an original short quiz and separate answer key.',
 'Notes':'Make organised revision notes with headings and key points.',
 'Translate':'Translate the content accurately into the selected language.',
 'Lesson plan':'Draft objectives, a lesson sequence, classroom activity and assessment.',
 'Recap':'Summarise what was taught and give one check question.',
 'Diagram plan':'Describe an accurate labelled diagram with positions and labels.',
 'Mind map':'Produce a hierarchy of connected concepts and short branch labels.',
 'Handwriting':'Transcribe the supplied image only. Preserve mathematical symbols and line order. Mark unreadable text [unclear]; do not infer missing text.'
};
function inkBounds(items){
 let x=Infinity,y=Infinity,r=-Infinity,b=-Infinity;
 for(const i of items||[])for(const q of i.points||[]){if(!Number.isFinite(q.x)||!Number.isFinite(q.y))continue;
  const pad=Math.max(2,Math.min(100,Number(i.width)||2));x=Math.min(x,q.x-pad);y=Math.min(y,q.y-pad);r=Math.max(r,q.x+pad);b=Math.max(b,q.y+pad)}
 return Number.isFinite(x)?{x,y,w:Math.max(1,r-x),h:Math.max(1,b-y)}:null;
}
const api={visible,search,version,restored,templates,actions,inkBounds,MAX_VERSIONS};
if(typeof module==='object'&&module.exports)module.exports=api;else root.P4FBoardInnovationCore=api;
})(typeof window!=='undefined'?window:globalThis);
