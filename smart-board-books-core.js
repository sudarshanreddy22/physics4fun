/* Shared, testable data model for the Smart Board notebook library. */
(function(g){
'use strict';
const defaults=()=>Array.from({length:12},(_,i)=>({id:'class-'+(i+1),grade:String(i+1),name:'Class '+(i+1)+' Book'}));
const clean=(v,max=100)=>String(v??'').trim().slice(0,max);
const newPage=(title='Page 1',bg='White')=>({title:clean(title)||'Page 1',bg,items:[]});
function chapter(id,book,name,curriculum=''){
 return {id,bookId:book.id,grade:book.grade||'',curriculum:clean(curriculum,80),name:clean(name)||'Untitled chapter',index:0,pages:[newPage()]};
}
function proposals(book,syllabus){
 if(!book.grade)return [];
 return [{id:book.id+'-general',name:'General notes',curriculum:''},...(syllabus[book.grade]||[]).map((x,i)=>({id:book.id+'-curriculum-'+x.id,name:x.name,curriculum:x.board}))];
}
function pageName(page,index){return clean(page?.title)||'Page '+(index+1)}
function splitPayload(value){const raw=JSON.stringify(value),parts=[];for(let start=0;start<raw.length;){let end=Math.min(raw.length,start+120000);if(end<raw.length&&/[\uD800-\uDBFF]/.test(raw[end-1]))end--;parts.push(raw.slice(start,end));start=end}if(parts.length>40)throw Error('Board is too large for cloud sync; export a copy.');return parts}
function joinPayload(parts){return JSON.parse(parts.join(''))}
function activity(b,books,action,now=Date.now()){
 const book=books.find(x=>x.id===b.bookId);
 return {kind:'smart-board',title:clean([book?.name,b.name,pageName(b.pages[b.index],b.index)].filter(Boolean).join(' · '),300),board:clean(b.curriculum,80),grade:clean(book?.grade||b.grade,20),format:clean(action,80),count:0,occurredAt:now};
}
function difference(before,after,tool){
 if(!before||before.id!==after.id)return 'Open chapter';
 if(before.name!==after.name)return 'Rename chapter';
 if(before.bookId!==after.bookId)return 'Move chapter';
 if(before.pages.length!==after.pages.length)return before.pages.length<after.pages.length?'Add or duplicate page':'Delete page';
 if(before.index!==after.index)return 'Open page';
 const a=before.pages[before.index],b=after.pages[after.index];
 if(a.title!==b.title)return 'Rename page';
 if(a.bg!==b.bg)return 'Change background';
 if(a.items.length!==b.items.length){
  if(!b.items.length)return 'Clear page';
  if(a.items.length>b.items.length)return 'Erase or delete object';
  const type=b.items.at(-1)?.type||'object';
  return ({pen:'Write stroke',highlight:'Highlight stroke',image:'Insert image or diagram',text:'Insert text',line:'Draw line',arrow:'Draw vector',rect:'Draw rectangle',ellipse:'Draw ellipse'})[type]||'Insert or clone object';
 }
 return tool==='select'||tool==='lasso'?'Move or edit selection':'Edit page';
}
const api={defaults,clean,newPage,chapter,proposals,pageName,splitPayload,joinPayload,activity,difference};
if(typeof module==='object'&&module.exports)module.exports=api;else g.P4FBoardBooksCore=api;
})(typeof window==='object'?window:globalThis);
