/* Standalone Smart Board: books, chapter boards, named pages, autosave and activity. */
(()=>{
'use strict';
const C=window.P4FBoardBooksCore, syllabus=window.P4FBoardCurriculum||{};
const gate=$('sb-access'),legacyKey='p4f-smart-board-v1';
let books=C.defaults(),currentBook='class-6',currentChapter='',uid='',role='',sync,libraryKey,lastKey,ready=false,insideChange=false,lastState=null;
const make=(tag,cls='',text)=>{const n=document.createElement(tag);n.className=cls;if(text!==undefined)n.textContent=text;return n};
const btn=(root,label,fn,cls='')=>{const b=make('button',cls,label);b.type='button';b.onclick=fn;root.append(b);return b};
const bookOf=id=>books.find(x=>x.id===id);
const chapterOf=id=>boards[id]&&!boards[id].deletedAt?boards[id]:null;
const safeJson=(k,fallback)=>{try{return JSON.parse(localStorage.getItem(k)||'null')??fallback}catch{return fallback}};
function normalizeBook(b){return b&&typeof b.id==='string'&&typeof b.name==='string'?{id:b.id,name:C.clean(b.name)||'Book',grade:C.clean(b.grade,20),subjects:C.normalizeSubjects(b.subjects,b.grade)}:null}
function validBoard(b){return b&&typeof b.id==='string'&&typeof b.name==='string'&&Array.isArray(b.pages)&&b.pages.length&&b.pages.every(p=>p&&Array.isArray(p.items))}
function normalizeBoard(b){if(!validBoard(b))return null;b.index=Math.max(0,Math.min(b.pages.length-1,Number.isInteger(b.index)?b.index:0));return b}
function applyBooks(value){const list=Array.isArray(value)?value.map(normalizeBook).filter(Boolean):[];books=C.defaults().map(b=>list.find(x=>x.id===b.id)||b).concat(list.filter(x=>!C.defaults().some(b=>b.id===x.id)&&x.id!=='loose'));books.push(list.find(b=>b.id==='loose')||{id:'loose',grade:'',name:'Other boards',subjects:C.defaultSubjects('')})}
function storeLibrary(){try{localStorage.setItem(libraryKey,JSON.stringify(books))}catch{status('Device storage full — cloud backup pending')}sync?.file('library',{books:clone(books)})}
function track(action,b=board){if(ready&&sync&&validBoard(b))return sync.activity(C.activity(b,books,action));return Promise.resolve()}
function last(){try{localStorage.setItem(lastKey,board.id)}catch{}}
function summary(){return {id:board.id,name:$('name').value.trim()||board.name,backgroundImageScope:board.backgroundImageScope,backgroundImageTag:board.backgroundImage?.length,bookId:board.bookId,subjectId:board.subjectId,index:board.index,pages:board.pages.map(page=>({title:page.title,bg:page.bg,pattern:page.pattern,itemCount:page.items.length,lastItemType:page.items.at(-1)?.type}))}}
const header=document.querySelector('header'),identity=header.querySelector('.boardIdentity')||header;
const bookButton=btn(identity,'Notes',()=>setPanelOpen(panel.hidden),'sb-books-launch');bookButton.id='sb-books';bookButton.title='Organize notes';bookButton.setAttribute('aria-controls','sb-notes');bookButton.setAttribute('aria-expanded','false');
const syncState=make('span','','Connecting…');syncState.id='sb-sync';syncState.setAttribute('role','status');header.append(syncState);
const panel=make('aside','sb-notes-panel');panel.id='sb-notes';panel.hidden=true;panel.setAttribute('aria-label','Notes organizer');
const head=make('div','sb-notes-head');head.append(make('h2','','Notes'));btn(head,'Back to board',()=>setPanelOpen(false),'sb-back-board');panel.append(head);
const editor=make('div','sb-notes-editor');editor.hidden=true;panel.append(editor);
const searchBox=make('input','sb-note-search');searchBox.type='search';searchBox.placeholder='Search books, pages and typed notes';searchBox.setAttribute('aria-label','Search all notebooks');
const nav=make('div','sb-notes-nav'),chapterCol=make('section','sb-notes-section'),pageCol=make('section','sb-notes-section'),foot=make('div','sb-notes-foot');panel.append(searchBox,nav,chapterCol,pageCol,foot);searchBox.oninput=()=>{clearEditor();renderNotes()};document.body.append(panel);
let currentSubject='general',trash=false,structure='';
const desktop=matchMedia('(min-width:1050px)');
function folderFor(b){return C.boardSubject(b,bookOf(b.bookId)||bookOf('loose'),syllabus)}
function ensureFolder(b){
 const book=bookOf(b.bookId)||bookOf('loose');const folder=folderFor(b);
 if(book&&!C.subjectOf(book,folder.id)){book.subjects.push(folder);if(ready)storeLibrary()}
 b.subjectId=folder.id;b.subjectName=folder.name;return b
}
function refreshTitle(){
 const book=bookOf(board.bookId),folder=folderFor(board);
 bookButton.title=[book?.name,folder.name,board.name,C.pageName(p(),board.index)].filter(Boolean).join(' · ');$('page').title=C.pageName(p(),board.index);
}
function setCurrent(){currentBook=bookOf(board.bookId)?.id||'loose';currentSubject=folderFor(board).id;currentChapter=board.id;lastState=summary();refreshTitle();last()}
function setPanelOpen(open){
 if(!ready)return;
 panel.hidden=!open;document.body.classList.toggle('sb-notes-open',open);bookButton.setAttribute('aria-expanded',String(open));
 if(open){searchBox.value='';if(document.body.classList.contains('next-focus'))document.querySelector('.next-focus-exit')?.click();renderNotes();track('Open notes organizer')}else{clearEditor();track('Close notes organizer')}
}
if(typeof ResizeObserver==='function')new ResizeObserver(()=>{const size=boardBackingSize();if(c.width!==size.width||c.height!==size.height||boardPixelRatio!==size.ratio)resize()}).observe(c);
function clearEditor(){editor.hidden=true;editor.replaceChildren()}
function formField(form,label,input){const wrap=make('label','sb-field');wrap.append(make('span','',label),input);form.append(wrap);return input}
function selectList(items,value,aria){const s=make('select');s.setAttribute('aria-label',aria);for(const item of items)s.add(new Option(item.name,item.id));s.value=value;return s}
function editorForm(title,build,submit,action='Save'){
 editor.replaceChildren(make('h3','',title));editor.hidden=false;
 const form=make('form','sb-note-form'),message=make('p','sb-note-message');message.setAttribute('role','status');
 const input=build(form);form.append(message);
 const actions=make('div','sb-note-actions');const done=btn(actions,action,()=>{},'sb-primary');done.type='submit';btn(actions,'Cancel',clearEditor);form.append(actions);editor.append(form);
 form.onsubmit=e=>{e.preventDefault();try{const error=submit();if(error){message.textContent=error;return}clearEditor();renderNotes()}catch(err){message.textContent=err.message||'Could not save this change.'}};
 input?.focus()
}
function inlineName(title,initial,submit,grade){
 editorForm(title,form=>{const input=make('input');input.required=true;input.maxLength=100;input.value=initial;formField(form,'Name',input);if(grade){grade.control=selectList([{id:'',name:'No class'},...Array.from({length:12},(_,i)=>({id:String(i+1),name:'Class '+(i+1)}))],grade.value||'','Class');formField(form,'Class (optional)',grade.control)}return input},()=>{const name=C.clean(editor.querySelector('input').value);return name?submit(name,grade?.control.value):'Enter a name.'},initial?'Save':'Create')
}
function inlineCheck(title,detail,fn,action='Delete'){
 editorForm(title,form=>{form.append(make('p','sb-note-message',detail))},()=>fn()?'':'Could not complete this change. Try again.',action)
}
function bookAction(b,action,folder){track(action,{...board,bookId:b.id,grade:b.grade,subjectId:folder?.id||'general',subjectName:folder?.name||'General',name:folder?'Subject settings':'Book settings',pages:[C.newPage()],index:0})}
function newChapter(book,name,template,folder){return C.chapter(template?.id||crypto.randomUUID(),book,name,template?.curriculum||'',folder||C.subjectOf(book,template?.subjectId))}
function activate(b){const created=!chapterOf(b.id);if(board.id!==b.id){if(chapterOf(board.id))save();load(b);save()}else setCurrent();if(created)track('Create chapter');clearEditor();renderNotes()}
function switchTo(b,i){if(board.id!==b.id){if(chapterOf(board.id))save();load(b)}if(board.index!==i){board.index=i;change()}else save();track('Open page');renderNotes();if(!desktop.matches)setPanelOpen(false)}
function selectBook(id){currentBook=id;currentSubject=bookOf(id).subjects[0].id;currentChapter='';clearEditor();bookAction(bookOf(id),'Browse book');renderNotes()}
function selectSubject(id){currentSubject=id;currentChapter='';clearEditor();bookAction(bookOf(currentBook),'Browse subject',C.subjectOf(bookOf(currentBook),id));renderNotes()}
function uniqueName(items,name,except){return !items.some(item=>item.id!==except&&item.name.toLowerCase()===name.toLowerCase())}
function createBook(){inlineName('New book','',(name,grade)=>{if(!uniqueName(books,name))return 'A book with this name already exists.';const b={id:crypto.randomUUID(),name,grade,subjects:C.defaultSubjects(grade)};books.push(b);storeLibrary();currentBook=b.id;currentSubject='general';currentChapter='';bookAction(b,'Create book')},{value:''})}
function createSubject(book){inlineName('New subject','',name=>{if(!uniqueName(book.subjects,name))return 'This subject already exists.';const folder={id:crypto.randomUUID(),name};book.subjects.push(folder);storeLibrary();currentSubject=folder.id;currentChapter='';bookAction(book,'Create subject',folder)})}
function createChapter(){const b=bookOf(currentBook),folder=C.subjectOf(b,currentSubject);inlineName('New chapter','',name=>{activate(newChapter(b,name,null,folder))})}
function renameChapter(b){inlineName('Rename chapter',b.name,name=>{if(board.id!==b.id){save();load(b)}snapshot();$('name').value=name;board.name=name;change()})}
function moveChapter(b){
 editorForm('Move chapter',form=>{const book=selectList(books,b.bookId,'Destination book');formField(form,'Book',book);const subject=selectList(bookOf(book.value).subjects,folderFor(b).id,'Destination subject');formField(form,'Subject',subject);book.onchange=()=>{subject.replaceChildren(...bookOf(book.value).subjects.map(s=>new Option(s.name,s.id)))};return book},()=>{
  const [bookSelect,subjectSelect]=editor.querySelectorAll('select'),to=bookOf(bookSelect.value),folder=C.subjectOf(to,subjectSelect.value);if(!folder)return 'Choose a subject.';
  if(board.id!==b.id){save();load(b)}snapshot();Object.assign(board,{bookId:to.id,grade:to.grade,subjectId:folder.id,subjectName:folder.name});change();setCurrent()
 },'Move')
}
function recycleChapter(b){
 inlineCheck('Recycle chapter?','All pages can be restored from the recycle bin.',()=>{
  if(!window.P4FBoardFiles.recycle(b.id,true))return false;
  if(board.id!==b.id&&!chapterOf(board.id)){const fallback=Object.values(boards).find(x=>!x.deletedAt);if(fallback)load(fallback);else{const book=bookOf(b.bookId);load(newChapter(book,'General notes',null,C.subjectOf(book,'general')))}save()}
  currentBook=b.bookId;currentSubject=folderFor(b).id;currentChapter='';return true
 },'Recycle')
}
function pageActions(current,root){
 btn(root,'+ Page',()=>{snapshot();board.pages.push(C.newPage('Page '+(board.pages.length+1),p().bg,p().pattern));board.index=board.pages.length-1;change();track('Create page');renderNotes()},'sb-primary');
 btn(root,'Rename',()=>inlineName('Rename page',C.pageName(p(),board.index),name=>{snapshot();p().title=name;change()}));
 btn(root,'Duplicate',()=>{snapshot();const copy=clone(p());copy.title=C.pageName(p(),board.index)+' copy';board.pages.splice(board.index+1,0,copy);board.index++;change();track('Duplicate page');renderNotes()});
 btn(root,'Delete',()=>inlineCheck('Delete page?','Use Undo to restore it during this session.',()=>{if(board.pages.length<=1)return false;snapshot();board.pages.splice(board.index,1);board.index=Math.min(board.index,board.pages.length-1);change();return true})).disabled=board.pages.length<=1;
 const shift=delta=>{const n=board.index+delta;if(n<0||n>=board.pages.length)return;snapshot();[board.pages[board.index],board.pages[n]]=[board.pages[n],board.pages[board.index]];board.index=n;change();track('Reorder page');renderNotes()};
 btn(root,'↑',()=>shift(-1)).title='Move page earlier';btn(root,'↓',()=>shift(1)).title='Move page later'
}
function folderRow(label,items,value,onchange,create,rename){
 const wrap=make('div','sb-folder-row');const s=selectList(items,value,label);s.onchange=()=>onchange(s.value);const field=make('label','sb-field');field.append(make('span','',label),s);wrap.append(field);const actions=make('div','sb-folder-actions');
 const add=btn(actions,'+',create);add.title='New '+label.toLowerCase();add.setAttribute('aria-label',add.title);
 const edit=btn(actions,'✎',rename);edit.title='Rename '+label.toLowerCase();edit.setAttribute('aria-label',edit.title);wrap.append(actions);return wrap
}
function copyChapter(b){
 editorForm('Copy chapter to another book',form=>{const dest=selectList(books,b.bookId,'Destination book'),subject=selectList(bookOf(dest.value).subjects,folderFor(b).id,'Destination subject'),name=make('input');name.value=b.name+' copy';name.required=true;formField(form,'Book',dest);formField(form,'Subject',subject);formField(form,'Name',name);dest.onchange=()=>subject.replaceChildren(...bookOf(dest.value).subjects.map(x=>new Option(x.name,x.id)));return name},()=>{
 const [dest,subject]=editor.querySelectorAll('select'),to=bookOf(dest.value),folder=C.subjectOf(to,subject.value),name=C.clean(editor.querySelector('input').value);if(!folder||!name)return 'Choose a destination and name.';
 save();const next=clone(board.id===b.id?board:b);next.id=crypto.randomUUID();next.name=name;next.bookId=to.id;next.grade=to.grade;next.subjectId=folder.id;next.subjectName=folder.name;delete next.deletedAt;delete next.templateId;delete next.checkpoints;activate(next);track('Copy chapter to book',next)
 },'Copy chapter')
}
function templatePage(){
 const core=window.P4FBoardInnovationCore;if(!core)return;
 editorForm('Add lesson template',form=>{const select=selectList(Object.keys(core.templates).map(name=>({id:name,name})),'Lesson outline','Template');formField(form,'Template',select);return select},()=>{
 const name=editor.querySelector('select').value;const headings=core.templates[name];if(!headings)return 'Choose a template';
 snapshot();const pg=C.newPage(name,p().bg,p().pattern),ink=['Black','Green'].includes(pg.bg)?'#ffffff':'#30244b';const left=(Math.max(85,c.clientWidth*.16)-ox)/zoom,top=(Math.max(110,c.clientHeight*.19)-oy)/zoom;
 pg.items=headings.map((text,i)=>({type:'text',points:[{x:left,y:top+i*55/zoom}],text:text+' :',width:4/zoom,color:ink,layer:'text'}));board.pages.splice(board.index+1,0,pg);board.index++;change();track('Insert lesson template')
 },'Add page')
}
function checkpointPanel(){
 const core=window.P4FBoardInnovationCore;if(!core)return;
 editorForm('Chapter checkpoints',form=>{
  const input=make('input');input.placeholder='Before next lesson';input.maxLength=80;formField(form,'Checkpoint name',input);
  const entries=make('div','sb-note-list');(board.checkpoints||[]).forEach(v=>{const row=make('div','sb-trash-row');row.append(make('strong','',v.label),make('small','',new Date(v.date).toLocaleString()));btn(row,'Restore',()=>inlineCheck('Restore checkpoint?', 'The current chapter pages will be replaced. Undo can restore the previous state.',()=>{snapshot();const restored=core.restored(board,v);board.pages=restored.pages;board.index=restored.index;$('name').value=restored.name;board.name=restored.name;change();track('Restore checkpoint');return true},'Restore'));entries.append(row)});
  if(!entries.children.length)entries.append(make('p','sb-empty','No checkpoints saved.'));form.append(entries);return input
 },()=>{const checkpoints=core.version(board,editor.querySelector('input').value);C.splitPayload({...board,checkpoints});snapshot();board.checkpoints=checkpoints;change();track('Save chapter checkpoint')},'Save checkpoint')
}
function renderNotes(){
 if(!ready)return;
 const book=bookOf(currentBook)||books[0];currentBook=book.id;
 const folder=C.subjectOf(book,currentSubject)||book.subjects[0];currentSubject=folder.id;
 nav.replaceChildren();chapterCol.replaceChildren();pageCol.replaceChildren();foot.replaceChildren();
 searchBox.hidden=trash;
 if(!trash&&searchBox.value.trim()&&window.P4FBoardInnovationCore){
  chapterCol.append(make('h3','','Search results'));
  const entries={...boards,[board.id]:board},matches=window.P4FBoardInnovationCore.search(entries,searchBox.value);
  const list=make('div','sb-note-list');chapterCol.append(list);
  for(const match of matches){const b=btn(list,match.title,()=>{searchBox.value='';switchTo(entries[match.id],match.index)},'sb-note-item');if(match.excerpt)b.append(make('small','',match.excerpt))}
  if(!matches.length)list.append(make('p','sb-empty','No matching saved pages.'));
  pageCol.append(make('p','sb-empty','Search includes page titles, inserted text and diagram names. Transcribe handwriting using Board Copilot to make it searchable.'));
  btn(foot,'Clear search',()=>{searchBox.value='';renderNotes()});return
 }
 if(trash){
  nav.append(make('h3','','Recycle bin'));btn(nav,'← All notes',()=>{trash=false;clearEditor();renderNotes()});
  for(const b of Object.values(boards).filter(x=>x.deletedAt)){
   const row=make('div','sb-trash-row');row.append(make('strong','',b.name),make('small','',[bookOf(b.bookId)?.name,folderFor(b).name].filter(Boolean).join(' · ')));const actions=make('div','sb-note-actions');btn(actions,'Restore',()=>{if(window.P4FBoardFiles.restore(b.id))renderNotes()});btn(actions,'Delete forever',()=>inlineCheck('Permanently delete chapter?','This cannot be undone.',()=>window.P4FBoardFiles.purge(b.id,true)));row.append(actions);chapterCol.append(row)
  }
  if(!chapterCol.children.length)chapterCol.append(make('p','sb-empty','Recycle bin is empty.'));
  return
 }
 nav.append(folderRow('Book',books,book.id,selectBook,createBook,()=>inlineName('Rename book',book.name,name=>{if(!uniqueName(books,name,book.id))return 'A book with this name already exists.';book.name=name;storeLibrary();bookAction(book,'Rename book');refreshTitle()})));
 nav.append(folderRow('Subject',book.subjects,folder.id,selectSubject,()=>createSubject(book),()=>inlineName('Rename subject',folder.name,name=>{if(!uniqueName(book.subjects,name,folder.id))return 'This subject already exists.';folder.name=name;storeLibrary();bookAction(book,'Rename subject',folder);refreshTitle()})));
 const ch=make('div','sb-section-head');ch.append(make('h3','','Chapters'));btn(ch,'+ Chapter',createChapter,'sb-primary');chapterCol.append(ch);
 const actual=Object.values(boards).filter(b=>!b.deletedAt&&(b.bookId||'loose')===book.id&&folderFor(b).id===folder.id);
 const suggested=C.proposals(book,syllabus).filter(b=>b.subjectId===folder.id&&!Object.prototype.hasOwnProperty.call(boards,b.id)&&!actual.some(a=>a.templateId===b.id));
 const items=[...actual.map(b=>({...b,saved:true})),...suggested];
 const cl=make('div','sb-note-list');chapterCol.append(cl);
 if(!items.length)cl.append(make('p','sb-empty','No chapters yet. Add a chapter.'));
 for(const b of items){const item=btn(cl,b.name,()=>activate(chapterOf(b.id)||newChapter(book,b.name,b,folder)),'sb-note-item'+(b.id===currentChapter?' sb-selected':''));if(b.curriculum||b.saved)item.append(make('small','',[b.curriculum,b.saved?b.pages.length+' page'+(b.pages.length===1?'':'s'):''].filter(Boolean).join(' · ')))}
 const current=chapterOf(currentChapter);
 if(current&&current.id===board.id&&current.bookId===book.id&&folderFor(current).id===folder.id){
  const commands=make('div','sb-note-actions');btn(commands,'Rename',()=>renameChapter(current));btn(commands,'Move',()=>moveChapter(current));btn(commands,'Copy to book',()=>copyChapter(current));btn(commands,'Checkpoints',checkpointPanel);btn(commands,'Recycle',()=>recycleChapter(current));chapterCol.append(commands);
  pageCol.append(make('h3','','Pages'));
  const pa=make('div','sb-note-actions');pageActions(current,pa);btn(pa,'+ Template',templatePage);pageCol.append(pa);
  const pl=make('div','sb-note-list');pageCol.append(pl);
  current.pages.forEach((pg,i)=>{const item=btn(pl,C.pageName(pg,i),()=>switchTo(current,i),'sb-note-item sb-page-item'+(i===current.index?' sb-selected':''));item.setAttribute('aria-current',i===current.index?'page':'false')})
 }else{pageCol.append(make('h3','','Pages'),make('p','sb-empty','Select a chapter to view its pages.'))}
 btn(foot,'Recycle bin',()=>{trash=true;clearEditor();renderNotes()});btn(foot,'Import older boards',importLegacy);
 if(!/^class-\d+$/.test(book.id)&&book.id!=='loose'&&!Object.values(boards).some(b=>b.bookId===book.id))btn(foot,'Delete empty book',()=>inlineCheck('Delete empty book?','The book contains no saved chapters.',()=>{bookAction(book,'Delete book');books=books.filter(b=>b.id!==book.id);storeLibrary();selectBook(books[0].id);return true}));
 structure=structureKey()
}
function structureKey(){return JSON.stringify([board.id,board.name,board.bookId,board.subjectId,board.index,board.pages.map(x=>x.title)])}
function refreshNotes(){if(!panel.hidden&&!trash&&structure!==structureKey())renderNotes()}
function importLegacy(){
 const entries=Object.values(safeJson(legacyKey,{})).filter(b=>validBoard(b)&&!b.deletedAt);
 if(!entries.length){editorForm('Import older boards',form=>form.append(make('p','sb-empty','No older boards on this device.')),()=>{},'Done');return}
 inlineCheck('Import older boards?',entries.length+' boards will be copied to Other boards. Only import boards that belong to you.',()=>{
  for(const item of entries){const b=normalizeBoard(clone(item));b.id=crypto.randomUUID();b.bookId='loose';b.grade='';b.updated=Date.now();ensureFolder(b);boards[b.id]=b;sync?.file(b.id,b);track('Import legacy board',b)}
  try{localStorage.setItem(key,JSON.stringify(boards))}catch{status('Device storage full — export a backup')}
  track('Import older device boards');selectBook('loose');return true
 },'Import')
}
// The original file manager handles recycling. This hook also mirrors each committed
// file change to the durable outbox and records delete/restore operations.
window.P4FBoardWorkspace={recordAction:track,filesChanged(next,previous){
 if(!ready)return;
 for(const [id,b] of Object.entries(next)){
  const old=previous[id];if(old===b)continue;
  if(old&&!(id===board.id&&window.P4FBoardInk?.isFlushing?.())&&JSON.stringify({...old,updated:0})===JSON.stringify({...b,updated:0}))continue;
  sync?.file(id,b);
  if(old&&!insideChange&&!b.deletedAt&&!old.deletedAt)track('Autosave chapter',b);
  if(b.deletedAt&&!old?.deletedAt)track('Move chapter to recycle bin',b);
  else if(!b.deletedAt&&old?.deletedAt)track('Restore chapter',b);
 }
 for(const [id,b] of Object.entries(previous))if(!Object.prototype.hasOwnProperty.call(next,id)){sync?.file(id,null);track('Permanently delete chapter',b)}
}};
const originalLoad=load;
load=function(b){if(!b.bookId||!bookOf(b.bookId)){b={...b,bookId:'loose',grade:''}}originalLoad(ensureFolder(clone(b)));if(ready){setCurrent();track('Open chapter')}};
const originalSave=save;
save=function(){
 if(!ready)return;
 if(!board.bookId||!bookOf(board.bookId)){board.bookId='loose';board.grade=''}
 ensureFolder(board);originalSave();if(!boards[board.id]||boards[board.id].updated!==board.updated){sync?.file(board.id,clone(board));syncState.textContent='Device storage full · Cloud backup pending'}if(!insideChange&&lastState&&lastState.id===board.id){
  const now=summary();if(lastState.name!==now.name||lastState.index!==now.index||lastState.bookId!==now.bookId||lastState.subjectId!==now.subjectId)track(C.difference(lastState,now,tool));lastState=now;
 }else if(!insideChange&&lastState?.id!==board.id){lastState=summary();track('Create or copy chapter')}
 last();refreshTitle();refreshNotes()
};
const originalChange=change;
change=function(){
 if(!ready){originalChange();return}
 const before=lastState;insideChange=true;
 try{originalChange()}finally{insideChange=false}
 const inkCommit=window.P4FBoardInk?.isCommitting();
 // An append cannot change chapter structure. Update only this page's cheap activity
 // metadata instead of traversing every page in the notebook on each pen release.
 let now;if(inkCommit&&before?.id===board.id&&before.index===board.index&&before.pages.length===board.pages.length){const page=p();now={...before,pages:before.pages.slice()};now.pages[board.index]={title:page.title,bg:page.bg,pattern:page.pattern,itemCount:page.items.length,lastItemType:page.items.at(-1)?.type}}else now=summary();
 track(C.difference(before,now,tool));lastState=now;if(!inkCommit){refreshTitle();last();refreshNotes()}
};
const originalRestore=restore;restore=function(from,to){if(from.length){track(from===undo?'Undo':'Redo');originalRestore(from,to)}};
$('save').onclick=()=>{save();track('Manual save')};
$('name').onchange=()=>save();
function openActiveNotes(){trash=false;setCurrent();setPanelOpen(true)}
$('new').onclick=()=>{openActiveNotes();createChapter()};
$('saved').onclick=()=>{if(!panel.hidden&&!trash)setPanelOpen(false);else openActiveNotes()};
$('edit').onclick=()=>{openActiveNotes();renameChapter(board)};
$('saveas').onclick=()=>{openActiveNotes();inlineName('Save chapter copy',board.name+' copy',name=>{save();const copy=clone(board);copy.id=crypto.randomUUID();copy.name=name;delete copy.deletedAt;activate(copy)})};
for(const b of document.querySelectorAll('button')){if(b.title==='Recycle bin'||b.getAttribute('aria-label')==='Recycle bin'){b.onclick=()=>{trash=true;setPanelOpen(true)}}if(b.title==='Page tools'||b.getAttribute('aria-label')==='Page tools'){b.onclick=openActiveNotes}}
$('add').onclick=()=>{snapshot();board.pages.push(C.newPage('Page '+(board.pages.length+1),p().bg,p().pattern));board.index=board.pages.length-1;change()};
$('close').onclick=async()=>{save();await track('Close Smart Board');sync?.drain();await Promise.race([window.P4FBoardCloud?.stop().catch(()=>{}),new Promise(r=>setTimeout(r,1500))]);location.assign((role==='admin'?'admin.html':'teacher.html')+'#aiStudio')};
// Record tool/control activation without collecting typed text, pointer coordinates,
// student names, or the private notes themselves. Canvas content is recorded on commit.
document.addEventListener('click',event=>{
 if(!ready||!event.isTrusted)return;
 const target=event.target.closest('button');if(!target||panel.contains(target)||target.id==='sb-books'||target.id==='save'||target.id==='close')return;
 if(target.closest('.studioRail, .sb-tool-drawer, footer, header, .next-top, .studioObjectBar')){
  const label=target.getAttribute('aria-label')||target.title||target.id||target.dataset.tool;
  if(label)track('Tool: '+C.clean(label,70));
 }else if(target.closest('dialog')){const label=(target.getAttribute('aria-label')||target.title||target.textContent||'').trim();if(/^(?:Import|Export|Save|Restore|Delete forever|Clear|Print|PNG|PDF|Insert|Play|Pause|Reset|Start|Stop|Connect|Disconnect|Duplicate|Apply|Cancel|Close)(?:$|[ /·-])/i.test(label)&&label.length<=70)track('Command: '+label);else track('Teaching dialog control')}
},true);
document.addEventListener('change',event=>{
 if(!ready||!event.isTrusted||!event.target.matches('input,select,textarea')||panel.contains(event.target)||event.target.id==='name')return;
 const label=event.target.getAttribute('aria-label')||event.target.id;
 if(label&&event.target.type!=='file')track('Setting: '+C.clean(label,65));
},true);
const remoteApply=window.P4FNext?.apply;if(remoteApply)window.P4FNext.apply=function(cmd){if(ready&&typeof cmd?.kind==='string')track('Remote: '+C.clean(cmd.kind,70));return remoteApply.call(this,cmd)};
window.addEventListener('pagehide',()=>{if(ready){save();sync?.drain()}});
function deny(message){gate.hidden=false;gate.setAttribute('aria-busy','false');gate.removeAttribute('aria-label');gate.setAttribute('role','alert');gate.replaceChildren(make('strong','',message));const a=make('a','','Return to Physics4Fun');a.href='index.html';gate.append(a);btn(gate,'Try again',()=>location.reload());document.documentElement.classList.remove('sb-authorized')}
async function initialize(){
 try{
  const service=await window.P4FBoardCloud.service(),u=service.auth.currentUser;
  if(!u)return deny('Please sign in to Physics4Fun to open Smart Board.');
  const token=await u.getIdTokenResult();
  if(token.claims.admin===true)role='admin';
  else{const profile=(await service.sdk.getDoc(service.sdk.doc(service.db,'users',u.uid))).data();if(profile?.role!=='teacher'||profile.status!=='active')return deny('Smart Board is available to active teachers and administrators.');role='teacher'}
  uid=u.uid;window.P4FBoardUserId=uid;window.P4FNext?.setAccount?.(uid);
  key=legacyKey+':'+uid;libraryKey='p4f-smart-board-library:'+uid;lastKey='p4f-smart-board-active:'+uid;
  boards=Object.fromEntries(Object.entries(safeJson(key,{})).filter(([,b])=>validBoard(b)));applyBooks(safeJson(libraryKey,[]));
  try{
   sync=await window.P4FBoardWorkspaceSync.start(service,u,message=>{syncState.textContent=message;syncState.title=message});
   const pending=await sync.pending();for(const [id,value] of Object.entries(pending)){if(id==='library'){if(value?.books)applyBooks(value.books)}else if(value===null)delete boards[id];else if(validBoard(value))boards[id]=normalizeBoard(value)}
   const result=await Promise.race([sync.restore(),new Promise((_,reject)=>setTimeout(()=>reject(Error('Cloud restore timed out')),6500))]);
   if(result.library?.books)applyBooks(result.library.books);
   for(const [id,value] of Object.entries(result)){if(id==='library')continue;if(value===null)delete boards[id];else if(validBoard(value)){const local=boards[id];if(local&&(local.updated||0)>(value.updated||0)){sync.file(id,local)}else boards[id]=normalizeBoard(value)}}
   try{localStorage.setItem(key,JSON.stringify(boards));localStorage.setItem(libraryKey,JSON.stringify(books))}catch{}
  }catch(e){syncState.textContent=e.code==='permission-denied'?'Cloud access pending · Saved locally':'Cloud unavailable · Saved locally';syncState.title=e.message;console.warn('Smart Board restore',e)}
  if(service.auth.currentUser?.uid!==uid)return deny('Your sign-in changed. Please reopen Smart Board.');
  let id;try{id=localStorage.getItem(lastKey)}catch{}
  let initial=chapterOf(id)||Object.values(boards).filter(b=>!b.deletedAt).sort((a,b)=>(b.updated||0)-(a.updated||0))[0];
  if(!initial){const book=bookOf('class-6')||books[0],general=C.proposals(book,syllabus)[0];initial=newChapter(book,general.name,general)}
  for(const b of Object.values(boards)){if(!b.bookId||!bookOf(b.bookId)){b.bookId='loose';b.grade=''}ensureFolder(b)}
  ready=true;load(initial);save();document.documentElement.classList.add('sb-authorized');gate.setAttribute('aria-busy','false');gate.hidden=true;sync?.drain();track('Open Smart Board');setPanelOpen(false);
  service.authSDK.onAuthStateChanged(service.auth,x=>{if(x?.uid!==uid){ready=false;panel.hidden=true;document.body.classList.remove('sb-notes-open');sync?.stop();boards={};deny('Your session has ended. Sign in again to continue.')}});
 }catch(e){deny(e.code==='permission-denied'?'Your account cannot access Smart Board.':'Could not open Smart Board. Check your connection and sign in again.');console.warn('Smart Board access',e)}
}
initialize();
})();


