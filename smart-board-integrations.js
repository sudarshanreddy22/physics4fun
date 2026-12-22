/* Smart Board media: shared, staff-scoped Google Drive authorization and Canva export workflow. */
(()=>{
'use strict';
const core=window.P4FBoardMediaCore,icons=window.P4FBoardIcons,select=window.P4FBoardSelection;
const el=(tag,cls='',text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
const btn=(parent,label,fn,cls='')=>{const b=el('button',cls,label);b.type='button';b.onclick=fn;parent.append(b);return b};
const railGroup=name=>[...document.querySelectorAll('.studioRailGroup')].find(g=>g.querySelector('.studioGroupLabel')?.textContent===name)?.querySelector('.studioRailGrid');
function dialog(title){const d=el('dialog','next-dialog mediaDialog'),body=el('div','next-main');d.append(P4FBoardPopups.header(d,title,'next-head'),body);document.body.append(d);return{d,body}}
const driveUI=dialog('Google Drive'),canvaUI=dialog('Canva designs');
let session=null,uid='',service=null,working=false,driveMode='all';
const authorized=()=>document.documentElement.classList.contains('sb-authorized')&&service?.auth.currentUser?.uid===uid&&uid===window.P4FBoardUserId;
const action=(name,b=board)=>window.P4FBoardWorkspace?.recordAction(name,b);
const context=()=>({board,page:p(),uid});
const current=ctx=>authorized()&&board===ctx.board&&p()===ctx.page&&ctx.uid===uid;
function assertCurrent(ctx){if(!current(ctx))throw Error('The account or page changed. Open the intended page and try again.')}
async function api(body){
 if(!authorized())throw Error('Sign in again to use Google Drive.');
 const token=await service.auth.currentUser.getIdToken();if(!authorized())throw Error('Account changed.');
 const res=await fetch('https://physics4fun-paper-api.vercel.app/api/generate',{method:'POST',signal:AbortSignal.timeout(45000),headers:{Authorization:'Bearer '+token,'Content-Type':'application/json','X-P4F-Drive':'1'},body:JSON.stringify(body)});
 const data=await res.json().catch(()=>({}));if(!res.ok)throw Error(data.error||'Google Drive service unavailable. Retry shortly.');return data
}
const identity=el('div','mediaStatus'),connection=el('strong','','Checking…'),accountLabel=el('small'),folderLabel=el('small'),message=el('p','mediaMessage');message.setAttribute('role','status');identity.append(connection,accountLabel,folderLabel);driveUI.body.append(identity);
const controls=el('div','mediaActions');driveUI.body.append(controls);
const connect=btn(controls,'Connect',()=>run(()=>session.connect()),'sb-primary'),retry=btn(controls,'Check setup',()=>run(configure)),choose=btn(controls,'Choose folder',()=>run(()=>picker(()=>session.chooseFolder()))),disconnect=btn(controls,'Disconnect',()=>run(()=>session.disconnect()));
const heading=el('p','mediaSection','Save to folder'),saveActions=el('div','mediaActions'),importHeading=el('p','mediaSection','Open from Drive'),importActions=el('div','mediaActions');driveUI.body.append(heading,saveActions,importHeading,importActions,message);
const saveChapter=btn(saveActions,'Save editable chapter',()=>run(()=>send('board')),'sb-primary'),savePNG=btn(saveActions,'Save page PNG',()=>run(()=>send('png'))),openFile=btn(importActions,'Import chapter / image',()=>run(()=>pickImport(false)),'sb-primary');
const canvaImport=btn(importActions,'Import Canva image',()=>run(()=>pickImport(true)));
function update(s=session?.state()||{phase:'checking'}){
 const phases={checking:'Checking connection…',loading:'Loading Google Drive…','not-configured':'Setup pending',unavailable:'Unavailable',disconnected:'Not connected',remembered:'Account remembered',connecting:'Connecting…',connected:'Connected',choosing:'Choosing a file or folder…',saving:'Saving…',expired:'Reconnect needed'};
 connection.textContent=phases[s.phase]||'Unavailable';accountLabel.textContent=s.account?.email||'';folderLabel.textContent=s.folder?'Folder: '+s.folder.name:'No destination folder selected';
 connect.textContent=s.remembered?'Reconnect':'Connect';connect.hidden=!!s.connected;connect.disabled=working||!['disconnected','remembered','expired'].includes(s.phase);
 retry.disabled=working||['checking','connecting','choosing','saving','loading'].includes(s.phase)&&!!session;disconnect.disabled=working||!s.remembered&& !s.connected;
 for(const b of [choose,saveChapter,savePNG,openFile,canvaImport])b.disabled=working||s.phase!=='connected';
 heading.hidden=saveActions.hidden=driveMode==='canva';openFile.hidden=driveMode==='canva';
 if(s.error&&!working)message.textContent=s.error;
}
async function ensureSession(){
 service=await window.P4FBoardCloud.service();const user=service.auth.currentUser;if(!user||user.uid!==window.P4FBoardUserId||!document.documentElement.classList.contains('sb-authorized'))throw Error('Sign in as a teacher or administrator first.');
 if(session&&uid===user.uid)return false;
 session?.dispose();uid=user.uid;session=window.P4FIntegrations.createDriveSession(uid,api);session.subscribe(update);
 service.authSDK.onAuthStateChanged(service.auth,u=>{if(u?.uid!==uid){session?.dispose();session=null;uid='';driveUI.d.close();canvaUI.d.close()}});return true
}
async function configure(){await ensureSession();session.check();try{const config=await api({mode:'drive-config'});if(authorized())await session.configure(config.drive)}catch(e){session?.configError(e.message);throw e}}
function run(fn){if(working)return;working=true;message.textContent='';update();let result;try{result=fn()}catch(e){result=Promise.reject(e)}Promise.resolve(result).catch(e=>{message.textContent=e.message;status(e.message)}).finally(()=>{working=false;update()})}
function openDrive(mode='all'){driveMode=mode;if(canvaUI.d.open)canvaUI.d.close();if(!driveUI.d.open)driveUI.d.showModal();update();run(async()=>{if(await ensureSession()||['checking','unavailable','not-configured'].includes(session.state().phase))await configure()})}
function reopen(){if(authorized()&&!document.querySelector('dialog[open]'))driveUI.d.showModal()}
async function picker(fn){if(driveUI.d.open)driveUI.d.close();try{return await fn()}finally{reopen()}}
const filename=(name,ext)=>String(name||'Chapter').replace(/[\\/:*?"<>|\x00-\x1f]/g,'_').slice(0,100)+ext;
async function pagePNG(){window.P4FBoardInk?.flush();draw();const blob=await new Promise(resolve=>c.toBlob(resolve,'image/png'));if(!blob)throw Error('Could not capture the current page.');return new File([blob],filename(board.name+' - Page '+(board.index+1),'.png'),{type:'image/png'})}
async function send(kind){
 const ctx=context();assertCurrent(ctx);if(!session.state().folder){const folder=await picker(()=>session.chooseFolder());if(!folder)return}
 assertCurrent(ctx);window.P4FBoardInk?.flush();save();const file=kind==='board'?new File([JSON.stringify(board)],filename(board.name,'.p4board'),{type:'application/json'}):await pagePNG();assertCurrent(ctx);
 const result=await session.save(file);if(result){if(current(ctx))action(kind==='board'?'Save chapter to Google Drive':'Save page PNG to Google Drive',ctx.board);message.textContent='Saved to '+result.folderName;status('Saved to Google Drive')}
}
async function importRaster(file,source,ctx){
 assertCurrent(ctx);if(!core.isRaster(file))throw Error('Choose a PNG, JPG or WebP image under 5 MB.');
 if((p().hiddenLayers||[]).includes('diagrams'))throw Error('Show the Diagrams layer before importing.');
 const url=URL.createObjectURL(file);try{
  const image=new Image();image.src=url;await image.decode();assertCurrent(ctx);
  if(!image.naturalWidth||!image.naturalHeight)throw Error('The image could not be decoded.');
  const scale=Math.min(1,1600/Math.max(image.naturalWidth,image.naturalHeight)),thumb=document.createElement('canvas');thumb.width=Math.max(1,Math.round(image.naturalWidth*scale));thumb.height=Math.max(1,Math.round(image.naturalHeight*scale));thumb.getContext('2d').drawImage(image,0,0,thumb.width,thumb.height);
  let src=thumb.toDataURL(file.type==='image/png'?'image/png':'image/webp',.86);if(src.length>1100000)src=thumb.toDataURL('image/webp',.78);if(src.length>1500000)throw Error('Image is too complex. Export a smaller image from Canva first.');
  let ratio=thumb.width/thumb.height,w=Math.min(430,c.clientWidth*.68,c.clientHeight*.56*ratio)/zoom,h=w/ratio;
  const i={type:'image',points:[{x:(c.clientWidth/2-ox)/zoom-w/2,y:(c.clientHeight/2-oy)/zoom-h/2}],src,w,h,width:1,color:'#000000',layer:'diagrams',diagramName:file.name.slice(0,100),imageSource:source};
  if(JSON.stringify(board).length+src.length>4500000)throw Error('This chapter is too large. Import the image into a new chapter.');
  assertCurrent(ctx);snapshot();p().items.push(i);select.select(i);change();action(source==='Canva export'?'Import Canva design':'Import image from Google Drive');status('Image inserted and saved')
 }finally{URL.revokeObjectURL(url)}
}
async function importChapter(file,ctx){
 assertCurrent(ctx);if(!/\.(p4board|json)$/i.test(file.name))throw Error('Choose an editable .p4board or .json file.');
 const parsed=core.validateBoard(JSON.parse(await file.text()));assertCurrent(ctx);
 // A Drive import is always a new chapter, never an overwrite or a recycle-bin item.
 const b={id:crypto.randomUUID(),name:String(parsed.name||'Imported chapter').slice(0,100),pages:parsed.pages,index:0,bookId:board.bookId,grade:board.grade,subjectId:board.subjectId,subjectName:board.subjectName,curriculum:board.curriculum};
 save();load(b);save();action('Import chapter from Google Drive');status('Imported as a new chapter')
}
async function pickImport(canva){const ctx=context();assertCurrent(ctx);const file=await picker(()=>session.chooseFile({mimeTypes:canva?'image/png,image/jpeg,image/webp':undefined}));if(!file)return;assertCurrent(ctx);if(canva||core.isRaster(file))await importRaster(file,canva?'Canva export':'Google Drive',ctx);else await importChapter(file,ctx);message.textContent='Imported and saved';driveUI.d.close()}
const canvaNote=el('p','mediaNote','Create or edit a design in Canva. Download your own design as PNG, JPG or WebP, then insert it here. Your image remains editable as a board object.');
const canvaButtons=el('div','mediaActions');canvaUI.body.append(canvaNote,canvaButtons);
btn(canvaButtons,'Open Canva',()=>window.open('https://www.canva.com/','_blank','noopener,noreferrer'),'sb-primary');
const exportPNG=btn(canvaButtons,'Download page for Canva',async()=>{try{await ensureSession();const ctx=context(),file=await pagePNG();assertCurrent(ctx);downloadBlob(file,file.name);action('Export page for Canva')}catch(e){canvaMessage.textContent=e.message}});
const input=el('input');input.type='file';input.accept='image/png,image/jpeg,image/webp';input.hidden=true;canvaUI.body.append(input);
btn(canvaButtons,'Import Canva export',()=>input.click(),'sb-primary');btn(canvaButtons,'Import from Drive',()=>openDrive('canva'));
const canvaMessage=el('p','mediaMessage','Import designs that you have permission to use.');canvaMessage.setAttribute('role','status');canvaUI.body.append(canvaMessage);
input.onchange=async()=>{const file=input.files[0];input.value='';if(!file)return;try{await ensureSession();await importRaster(file,'Canva export',context());canvaUI.d.close()}catch(e){canvaMessage.textContent=e.message}};
function openCanva(){if(!canvaUI.d.open)canvaUI.d.showModal()}
const launch=(group,title,key,fn)=>{const root=railGroup(group);if(!root)return;const b=btn(root,title,fn);b.title=title;icons.render(b,key)};
launch('Files','Google Drive','drive',()=>openDrive());launch('Insert','Canva designs','canva',openCanva);
window.P4FBoardIntegrations={openCanva,openDrive};update()
})();
