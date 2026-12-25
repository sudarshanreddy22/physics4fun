/* Shared, testable data model for the Smart Board notebook library. */
(function(g){
'use strict';
const clean=(v,max=100)=>String(v??'').trim().slice(0,max);
const subject=(id,name)=>({id,name});
function defaultSubjects(grade){
 const base=[subject('general','General'),subject('mathematics','Mathematics'),subject('science','Science')];
 if(!grade||Number(grade)>=6)base.push(subject('physics','Physics'),subject('chemistry','Chemistry'),subject('biology','Biology'));
 return [...base,subject('english','English'),subject('social-science','Social Science')];
}
function normalizeSubjects(value,grade){
 if(!Array.isArray(value)||!value.length)return defaultSubjects(grade);
 const result=[],seen=new Set();
 for(const item of value){if(!item||typeof item.id!=='string'||seen.has(item.id)||!clean(item.name))continue;seen.add(item.id);result.push(subject(item.id,clean(item.name)))}
 if(!seen.has('general'))result.unshift(subject('general','General'));
 return result;
}
const defaults=()=>Array.from({length:12},(_,i)=>({id:'class-'+(i+1),grade:String(i+1),name:'Class '+(i+1)+' Book',subjects:defaultSubjects(String(i+1))}));
function curriculumSubject(name,curriculum,grade){
 if(!curriculum)return 'general';
 if(/perimeter|fractions?|exponents?|calculus|algebra|geometry|arithmetic/i.test(name))return 'mathematics';
 if(curriculum==='CBSE'&&Number(grade)<=8)return 'science';
 return 'physics';
}
const subjectOf=(book,id)=>book?.subjects?.find(s=>s.id===id);
const newPage=(title='Page 1',bg='Black',pattern)=>({title:clean(title)||'Page 1',bg,...(pattern?{pattern}:{}),items:[]});
function chapter(id,book,name,curriculum='',folder){
 const subjectId=folder?.id||curriculumSubject(name,curriculum,book.grade),subjectName=folder?.name||subjectOf(book,subjectId)?.name||defaultSubjects(book.grade).find(s=>s.id===subjectId)?.name||'General';
 return {id,bookId:book.id,grade:book.grade||'',curriculum:clean(curriculum,80),subjectId,subjectName,name:clean(name)||'Untitled chapter',index:0,pages:[newPage()]};
}
function proposals(book,syllabus){
 if(!book.grade)return [];
 const general=subjectOf(book,'general')||subject('general','General');
 return [{id:book.id+'-general',name:'General notes',curriculum:'',subjectId:general.id,subjectName:general.name},...(syllabus[book.grade]||[]).map(x=>{const id=curriculumSubject(x.name,x.board,book.grade),folder=subjectOf(book,id)||defaultSubjects(book.grade).find(s=>s.id===id);return {id:book.id+'-curriculum-'+x.id,name:x.name,curriculum:x.board,subjectId:id,subjectName:folder?.name||'General'}})];
}
function boardSubject(b,book,syllabus){
 const existing=subjectOf(book,b.subjectId);if(existing)return existing;
 if(b.subjectId)return subject(b.subjectId,clean(b.subjectName)||'Recovered subject');
 const template=proposals(book||{},syllabus).find(p=>p.id===b.id||p.curriculum&&p.curriculum===b.curriculum&&p.name===b.name);
 const id=template?.subjectId||curriculumSubject(b.name,b.curriculum,book?.grade||b.grade);
 return subjectOf(book,id)||defaultSubjects(book?.grade||b.grade).find(s=>s.id===id)||subject('general','General');
}
function pageName(page,index){return clean(page?.title)||'Page '+(index+1)}
function splitPayload(value){const raw=JSON.stringify(value),parts=[];for(let start=0;start<raw.length;){let end=Math.min(raw.length,start+120000);if(end<raw.length&&/[\uD800-\uDBFF]/.test(raw[end-1]))end--;parts.push(raw.slice(start,end));start=end}if(parts.length>40)throw Error('Board is too large for cloud sync; export a copy.');return parts}
function joinPayload(parts){return JSON.parse(parts.join(''))}
function activity(b,books,action,now=Date.now()){
 const book=books.find(x=>x.id===b.bookId),folder=subjectOf(book,b.subjectId);
 return {kind:'smart-board',title:clean([book?.name,b.subjectId&&b.subjectId!=='general'?(folder?.name||b.subjectName):'',b.name,pageName(b.pages[b.index],b.index)].filter(Boolean).join(' · '),300),board:clean(b.curriculum,80),grade:clean(book?.grade||b.grade,20),format:clean(action,80),count:0,occurredAt:now};
}
function difference(before,after,tool){
 if(!before||before.id!==after.id)return 'Open chapter';
 if(before.name!==after.name)return 'Rename chapter';
 if(before.bookId!==after.bookId)return 'Move chapter';
 if(before.subjectId!==after.subjectId)return 'Move chapter to subject';
 if(before.pages.length!==after.pages.length)return before.pages.length<after.pages.length?'Add or duplicate page':'Delete page';
 if(before.index!==after.index)return 'Open page';
 const a=before.pages[before.index],b=after.pages[after.index];
 if(a.title!==b.title)return 'Rename page';
 if(a.bg!==b.bg||a.pattern!==b.pattern||before.backgroundImageScope!==after.backgroundImageScope||before.backgroundImageTag!==after.backgroundImageTag)return 'Change background';
 const ac=a.itemCount??a.items?.length??0,bc=b.itemCount??b.items?.length??0;
 if(ac!==bc){
  if(!bc)return 'Clear page';
  if(ac>bc)return 'Erase or delete object';
  const type=b.lastItemType||b.items?.at(-1)?.type||'object';
  return ({pen:'Write stroke',highlight:'Highlight stroke',image:'Insert image or diagram',text:'Insert text',line:'Draw line',arrow:'Draw vector',rect:'Draw rectangle',ellipse:'Draw ellipse'})[type]||'Insert or clone object';
 }
 return tool==='select'||tool==='lasso'?'Move or edit selection':'Edit page';
}
const api={defaults,defaultSubjects,normalizeSubjects,curriculumSubject,subjectOf,boardSubject,clean,newPage,chapter,proposals,pageName,splitPayload,joinPayload,activity,difference};
if(typeof module==='object'&&module.exports)module.exports=api;else g.P4FBoardBooksCore=api;
})(typeof window==='object'?window:globalThis);

