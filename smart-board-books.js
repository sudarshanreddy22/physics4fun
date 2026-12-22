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
function normalizeBook(b){return b&&typeof b.id==='string'&&typeof b.name==='string'?{id:b.id,name:C.clean(b.name)||'Book',grade:C.clean(b.grade,20)}:null}
function validBoard(b){return b&&typeof b.id==='string'&&typeof b.name==='string'&&Array.isArray(b.pages)&&b.pages.length&&b.pages.every(p=>p&&Array.isArray(p.items))}
function normalizeBoard(b){if(!validBoard(b))return null;b.index=Math.max(0,Math.min(b.pages.length-1,Number.isInteger(b.index)?b.index:0));return b}
function applyBooks(value){const list=Array.isArray(value)?value.map(normalizeBook).filter(Boolean):[];books=C.defaults().map(b=>list.find(x=>x.id===b.id)||b).concat(list.filter(x=>!C.defaults().some(b=>b.id===x.id)&&x.id!=='loose'));books.push({id:'loose',grade:'',name:list.find(b=>b.id==='loose')?.name||'Other boards'})}
function storeLibrary(){try{localStorage.setItem(libraryKey,JSON.stringify(books))}catch{status('Device storage full — cloud backup pending')}sync?.file('library',{books:clone(books)})}
function track(action,b=board){if(ready&&sync&&validBoard(b))return sync.activity(C.activity(b,books,action));return Promise.resolve()}
function last(){try{localStorage.setItem(lastKey,board.id)}catch{}}
function summary(){return {id:board.id,name:$('name').value.trim()||board.name,bookId:board.bookId,index:board.index,pages:board.pages.map(page=>({title:page.title,bg:page.bg,items:page.items.slice()}))}}
const header=document.querySelector('header'),identity=header.querySelector('.boardIdentity')||header;
const bookButton=btn(identity,'Books',()=>openBooks(),'sb-books-launch');bookButton.id='sb-books';bookButton.title='Books, chapters and pages';bookButton.setAttribute('aria-label','Open Books, chapters and pages');bookButton.replaceChildren(make('span','','Books'));
const syncState=make('span','','Connecting…');syncState.id='sb-sync';syncState.setAttribute('role','status');header.append(syncState);
const dlg=make('dialog','sb-book-dialog'),head=make('div','sb-book-head'),heading=make('div');heading.append(make('h2','','My teaching books'),make('small','','Books › Chapters › Pages'));head.append(heading);btn(head,'Close',()=>dlg.close()).setAttribute('aria-label','Close teaching books');dlg.append(head);
const columns=make('div','sb-book-columns'),bookCol=make('section','sb-book-col'),chapterCol=make('section','sb-book-col'),pageCol=make('section','sb-book-col');columns.append(bookCol,chapterCol,pageCol);dlg.append(columns);
const foot=make('div','sb-book-foot');foot.append(make('span','','Your changes save automatically. Activity is visible to authorized administrators.'));const legacyButton=btn(foot,'Import older device boards',importLegacy);dlg.append(foot);document.body.append(dlg);
function refreshTitle(){
 const book=bookOf(board.bookId);bookButton.firstChild.textContent=book?.name||'Books';bookButton.title=(book?.name||'Other boards')+' · '+board.name+' · '+C.pageName(p(),board.index);$('page').title=C.pageName(p(),board.index);
}
function setCurrent(){currentBook=bookOf(board.bookId)?.id||'loose';currentChapter=board.id;lastState=summary();refreshTitle();last()}
function promptName(label,initial=''){const value=prompt(label,initial);return value===null?'':C.clean(value)}
function bookAction(b,action){track(action,{...board,bookId:b.id,grade:b.grade,name:'Book settings',pages:[C.newPage()],index:0})}
function newChapter(book,name,template){let b=C.chapter(template?.id||crypto.randomUUID(),book,name,template?.curriculum||'');return b}
function activate(b,close=false){const created=!chapterOf(b.id);if(board.id!==b.id){save();load(b);save()}else{currentChapter=b.id;currentBook=b.bookId||'loose'}if(created)track('Create chapter');if(close)dlg.close();else renderBooks()}
function switchTo(b,i,close=true){if(board.id!==b.id){save();load(b)}if(board.index!==i){board.index=i;change()}else save();track('Open page');if(close)dlg.close();else renderBooks()}
function openBooks(){if(!ready)return;save();currentBook=bookOf(board.bookId)?.id||'loose';currentChapter=board.id;renderBooks();if(!dlg.open)dlg.showModal()}
function renderBooks(){
 if(!ready)return;
 bookCol.replaceChildren(make('h3','','Books'));
 const bookActions=make('div','sb-book-actions');bookCol.append(bookActions);
 btn(bookActions,'+ Book',()=>{const name=promptName('New book name');if(!name)return;const grade=promptName('Class / grade (optional, 1–12)');if(grade&&!/^(?:[1-9]|1[0-2])$/.test(grade))return alert('Enter a class from 1 to 12, or leave blank.');const b={id:crypto.randomUUID(),name,grade};books.push(b);storeLibrary();currentBook=b.id;currentChapter='';bookAction(b,'Create book');renderBooks()},'sb-primary');
 const chosen=bookOf(currentBook)||books[0];
 btn(bookActions,'Rename',()=>{const name=promptName('Rename book',chosen.name);if(!name)return;chosen.name=name;storeLibrary();bookAction(chosen,'Rename book');refreshTitle();renderBooks()});
 if(!/^class-\d+$/.test(chosen.id)&&chosen.id!=='loose')btn(bookActions,'Delete',()=>{if(Object.values(boards).some(b=>b.bookId===chosen.id))return alert('Move or remove the chapters (including recycled chapters) first.');if(!confirm('Delete this empty book?'))return;bookAction(chosen,'Delete book');books=books.filter(b=>b.id!==chosen.id);storeLibrary();currentBook=books[0].id;currentChapter='';renderBooks()});
 const bl=make('div','sb-book-list');bookCol.append(bl);
 for(const b of books){const row=make('div','sb-book-row');const button=btn(row,b.name,()=>{currentBook=b.id;currentChapter='';bookAction(b,'Browse book');renderBooks()},'sb-book-item'+(b.id===chosen.id?' sb-selected':''));if(b.grade)button.append(make('small','','Class '+b.grade));bl.append(row)}
 chapterCol.replaceChildren(make('h3','',chosen.name+' · Chapters'));
 const ca=make('div','sb-book-actions');chapterCol.append(ca);
 btn(ca,'+ Chapter',()=>{const name=promptName('Chapter name');if(name)activate(newChapter(chosen,name))},'sb-primary');
 const actual=Object.values(boards).filter(b=>!b.deletedAt&&(b.bookId||'loose')===chosen.id);
 const suggested=C.proposals(chosen,syllabus).filter(b=>!Object.prototype.hasOwnProperty.call(boards,b.id)&&!actual.some(a=>a.templateId===b.id));
 const items=[...actual.map(b=>({...b,saved:true})),...suggested];
 const selection=chapterOf(currentChapter);
 if(selection&&(selection.bookId||'loose')===chosen.id){
  btn(ca,'Rename',()=>{const n=promptName('Rename chapter',selection.name);if(!n)return;if(board.id!==selection.id){save();load(selection)}snapshot();$('name').value=n;board.name=n;change();track('Rename chapter');renderBooks()});
  btn(ca,'Move',()=>{const submenu=make('dialog','sb-book-dialog');const pane=make('div','sb-book-col');pane.append(make('h3','','Move chapter to book'));const s=make('select');for(const b of books.filter(b=>b.id!==chosen.id))s.add(new Option(b.name,b.id));pane.append(s);btn(pane,'Move chapter',()=>{const to=bookOf(s.value);if(!to)return;if(board.id!==selection.id){save();load(selection)}snapshot();board.bookId=to.id;board.grade=to.grade;change();currentBook=to.id;currentChapter=board.id;track('Move chapter');submenu.close();renderBooks()},'sb-primary');btn(pane,'Cancel',()=>submenu.close());submenu.append(pane);document.body.append(submenu);submenu.onclose=()=>submenu.remove();submenu.showModal()});
  btn(ca,'Recycle',()=>{if(window.P4FBoardFiles.recycle(selection.id)){currentBook=chosen.id;currentChapter='';renderBooks()}});
 }
 const cl=make('div','sb-book-list');chapterCol.append(cl);
 if(!items.length)cl.append(make('p','sb-book-empty','Create a chapter to begin teaching.'));
 for(const b of items){const row=make('div','sb-book-row'),button=btn(row,b.name,()=>{const saved=chapterOf(b.id);activate(saved||newChapter(chosen,b.name,b))},'sb-book-item'+(b.id===currentChapter?' sb-selected':''));button.append(make('small','',[b.curriculum||'General',b.saved?b.pages.length+' page'+(b.pages.length===1?'':'s'):'Ready to start'].join(' · ')));cl.append(row)}
 const current=chapterOf(currentChapter);
 pageCol.replaceChildren(make('h3','','Pages'));
 if(!current||(current.bookId||'loose')!==chosen.id){pageCol.append(make('p','sb-book-empty','Select a chapter to open its pages.'));return}
 const pa=make('div','sb-book-actions');pageCol.append(pa);
 const ensure=()=>{if(board.id!==current.id){save();load(current)}};
 btn(pa,'+ Page',()=>{ensure();snapshot();board.pages.push(C.newPage('Page '+(board.pages.length+1),p().bg));board.index=board.pages.length-1;change();track('Create page');renderBooks()},'sb-primary');
 btn(pa,'Rename page',()=>{ensure();const name=promptName('Page name',C.pageName(p(),board.index));if(!name)return;snapshot();p().title=name;change();track('Rename page');renderBooks()});
 btn(pa,'Duplicate',()=>{ensure();snapshot();const copy=clone(p());copy.title=C.pageName(p(),board.index)+' copy';board.pages.splice(board.index+1,0,copy);board.index++;change();track('Duplicate page');renderBooks()});
 btn(pa,'Delete page',()=>{ensure();if(board.pages.length===1)return alert('Keep at least one page in each chapter.');if(!confirm('Delete this page? Use Undo to restore it during this session.'))return;snapshot();board.pages.splice(board.index,1);board.index=Math.min(board.index,board.pages.length-1);change();track('Delete page');renderBooks()});
 const shift=delta=>{ensure();const n=board.index+delta;if(n<0||n>=board.pages.length)return;snapshot();[board.pages[board.index],board.pages[n]]=[board.pages[n],board.pages[board.index]];board.index=n;change();track('Reorder page');renderBooks()};
 btn(pa,'↑',()=>shift(-1)).title='Move selected page earlier';btn(pa,'↓',()=>shift(1)).title='Move selected page later';
 const pl=make('div','sb-book-list');pageCol.append(pl);
 current.pages.forEach((pg,i)=>{const row=make('div','sb-book-row');const b=btn(row,C.pageName(pg,i),()=>switchTo(current,i),'sb-book-item'+(i===current.index?' sb-selected':''));b.append(make('small','',((pg.items||[]).length)+' objects · Page '+(i+1)));pl.append(row)})
}
function importLegacy(){
 const old=safeJson(legacyKey,{}),entries=Object.values(old).filter(b=>validBoard(b)&&!b.deletedAt);
 if(!entries.length)return alert('No older saved boards on this device.');
 if(!confirm('Import '+entries.length+' older device boards into your account? Only import boards that belong to you. Original device copies will remain.'))return;
 for(const item of entries){const b=normalizeBoard(clone(item));b.id=crypto.randomUUID();b.bookId='loose';b.grade='';b.updated=Date.now();boards[b.id]=b;sync?.file(b.id,b);track('Import legacy board',b)}
 try{localStorage.setItem(key,JSON.stringify(boards))}catch{status('Device storage full — export a backup')}
 track('Import older device boards');renderBooks()
}
// The original file manager handles recycling. This hook also mirrors each committed
// file change to the durable outbox and records delete/restore operations.
window.P4FBoardWorkspace={filesChanged(next,previous){
 if(!ready)return;
 for(const [id,b] of Object.entries(next)){
  const old=previous[id];if(old===b)continue;
  if(old&&JSON.stringify({...old,updated:0})===JSON.stringify({...b,updated:0}))continue;
  sync?.file(id,b);
  if(old&&!insideChange&&!b.deletedAt&&!old.deletedAt)track('Autosave chapter',b);
  if(b.deletedAt&&!old?.deletedAt)track('Move chapter to recycle bin',b);
  else if(!b.deletedAt&&old?.deletedAt)track('Restore chapter',b);
 }
 for(const [id,b] of Object.entries(previous))if(!Object.prototype.hasOwnProperty.call(next,id)){sync?.file(id,null);track('Permanently delete chapter',b)}
}};
const originalLoad=load;
load=function(b){if(!b.bookId||!bookOf(b.bookId)){b={...b,bookId:'loose',grade:''}}originalLoad(b);if(ready){setCurrent();track('Open chapter')}};
const originalSave=save;
save=function(){
 if(!ready)return;
 if(!board.bookId||!bookOf(board.bookId)){board.bookId='loose';board.grade=''}
 originalSave();if(!boards[board.id]||boards[board.id].updated!==board.updated){sync?.file(board.id,clone(board));syncState.textContent='Device storage full · Cloud backup pending'}if(!insideChange&&lastState&&lastState.id===board.id){
  const now=summary();if(lastState.name!==now.name||lastState.index!==now.index||lastState.bookId!==now.bookId)track(C.difference(lastState,now,tool));lastState=now;
 }else if(!insideChange&&lastState?.id!==board.id){lastState=summary();track('Create or copy chapter')}
 last();refreshTitle()
};
const originalChange=change;
change=function(){
 if(!ready){originalChange();return}
 const before=lastState;insideChange=true;
 try{originalChange()}finally{insideChange=false}
 const now=summary();track(C.difference(before,now,tool));lastState=now;refreshTitle();last();
};
const originalRestore=restore;restore=function(from,to){if(from.length){track(from===undo?'Undo':'Redo');originalRestore(from,to)}};
$('save').onclick=()=>{save();track('Manual save')};
$('name').onchange=()=>save();
$('new').onclick=()=>{const b=bookOf(board.bookId)||books[0],name=promptName('New chapter in '+b.name);if(name){save();load(newChapter(b,name));save();track('Create chapter')}};
$('add').onclick=()=>{snapshot();board.pages.push(C.newPage('Page '+(board.pages.length+1),p().bg));board.index=board.pages.length-1;change()};
$('close').onclick=async()=>{save();await track('Close Smart Board');sync?.drain();location.assign((role==='admin'?'admin.html':'teacher.html')+'#aiStudio')};
// Record tool/control activation without collecting typed text, pointer coordinates,
// student names, or the private notes themselves. Canvas content is recorded on commit.
document.addEventListener('click',event=>{
 if(!ready||!event.isTrusted)return;
 const target=event.target.closest('button');if(!target||dlg.contains(target)||target.id==='sb-books'||target.id==='save'||target.id==='close')return;
 if(target.closest('.studioRail, footer, header, .next-top, .studioObjectBar')){
  const label=target.getAttribute('aria-label')||target.title||target.id||target.dataset.tool;
  if(label)track('Tool: '+C.clean(label,70));
 }else if(target.closest('dialog')){const label=(target.getAttribute('aria-label')||target.title||target.textContent||'').trim();if(/^(?:Import|Export|Save|Restore|Delete forever|Clear|Print|PNG|PDF|Insert|Play|Pause|Reset|Start|Stop|Connect|Disconnect|Duplicate|Apply|Cancel|Close)(?:$|[ /·-])/i.test(label)&&label.length<=70)track('Command: '+label);else track('Teaching dialog control')}
},true);
document.addEventListener('change',event=>{
 if(!ready||!event.isTrusted||!event.target.matches('input,select,textarea')||dlg.contains(event.target)||event.target.id==='name')return;
 const label=event.target.getAttribute('aria-label')||event.target.id;
 if(label&&event.target.type!=='file')track('Setting: '+C.clean(label,65));
},true);
const remoteApply=window.P4FNext?.apply;if(remoteApply)window.P4FNext.apply=function(cmd){if(ready&&typeof cmd?.kind==='string')track('Remote: '+C.clean(cmd.kind,70));return remoteApply.call(this,cmd)};
window.addEventListener('pagehide',()=>{if(ready){save();sync?.drain()}});
function deny(message){gate.replaceChildren(make('strong','',message));const a=make('a','','Return to Physics4Fun');a.href='index.html';gate.append(a);btn(gate,'Try again',()=>location.reload());document.documentElement.classList.remove('sb-authorized')}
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
  ready=true;load(initial);save();document.documentElement.classList.add('sb-authorized');gate.hidden=true;sync?.drain();track('Open Smart Board');if(!id)openBooks();
  service.authSDK.onAuthStateChanged(service.auth,x=>{if(x?.uid!==uid){ready=false;sync?.stop();boards={};deny('Your session has ended. Sign in again to continue.')}});
 }catch(e){deny(e.code==='permission-denied'?'Your account cannot access Smart Board.':'Could not open Smart Board. Check your connection and sign in again.');console.warn('Smart Board access',e)}
}
initialize();
})();
