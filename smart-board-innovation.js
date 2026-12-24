/* Board Copilot and precision geometry, layered over the existing canvas and account gate. */
(()=>{
'use strict';
const C=window.P4FBoardInnovationCore, next=window.P4FNext, icons=window.P4FBoardIcons;
if(!C||!next||!icons)return;
const make=(tag,cls='',value)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(value!==undefined)n.textContent=value;return n};
const btn=(root,text,fn,cls='')=>{const b=make('button',cls,text);b.type='button';b.onclick=fn;root.append(b);return b};
const field=(root,label,control)=>{const n=make('label','sb-ai-field');n.append(make('span','',label),control);root.append(n);return control};
const options=(items)=>{const s=make('select');for(const item of items)s.add(new Option(item,item));return s};
const launch=make('button','sb-ai-launch');launch.type='button';launch.title='Board Copilot';launch.setAttribute('aria-label','Open Board Copilot');launch.setAttribute('aria-expanded','false');launch.innerHTML=icons.svg('ai');document.body.append(launch);
const panel=make('section','sb-ai-panel');panel.id='sb-board-copilot';panel.hidden=true;panel.setAttribute('aria-label','Board Copilot');launch.setAttribute('aria-controls',panel.id);document.body.append(panel);
const heading=make('div','sb-ai-heading'),handle=make('div','sb-ai-handle');handle.append(make('strong','','Board Copilot'),make('small','','Drag to reposition'));heading.append(handle);
const collapse=btn(heading,'−',()=>toggle(false));collapse.setAttribute('aria-label','Minimise Board Copilot');const close=btn(heading,'×',()=>{toggle(false);resetContext()});close.setAttribute('aria-label','Close Board Copilot and clear context');panel.append(heading);
const body=make('div','sb-ai-body');panel.append(body);
const action=field(body,'Teaching action',options(Object.keys(C.actions))),selectors=make('div','sb-ai-columns');body.append(selectors);
const grade=field(selectors,'Class',options(Array.from({length:12},(_,i)=>String(i+1))));
const language=field(selectors,'Language',options(['English','Telugu','Hindi']));
const source=field(body,'Concept or selected text',make('textarea'));source.rows=4;source.maxLength=3500;source.placeholder='Type a concept or use content from the board';
const contextButtons=make('div','sb-ai-buttons');body.append(contextButtons);
const message=make('p','sb-ai-status','Select a board item, lasso handwriting, or enter a concept.');message.setAttribute('role','status');
const preview=make('img','sb-ai-preview');preview.alt='Selected handwriting to transcribe';preview.hidden=true;
let image=null,sourcePage=null,sourceBoard=null,sourceUid=null,requestSerial=0,controller=null;
function resetContext(){controller?.abort();controller=null;requestSerial++;run.disabled=false;insert.disabled=true;image=null;preview.hidden=true;preview.removeAttribute('src');source.value='';output.value='';sourcePage=null;sourceBoard=null;sourceUid=null;message.textContent='Select a board item, lasso handwriting, or enter a concept.'}
function markContext(){sourcePage=p();sourceBoard=board.id;sourceUid=window.P4FBoardUserId}
function toggle(isOpen){if(!document.documentElement.classList.contains('sb-authorized'))return;panel.hidden=!isOpen;launch.setAttribute('aria-expanded',String(isOpen));if(isOpen){if(sourceUid&&sourceUid!==window.P4FBoardUserId)resetContext();if(!sourceBoard){markContext();if(/^(?:[1-9]|1[0-2])$/.test(board.grade))grade.value=board.grade;else grade.value='6'}fit();source.focus()}else launch.focus()}
launch.onclick=()=>toggle(panel.hidden);window.P4FBoardCopilot={open:()=>toggle(true)};
function selected(){return next.selectedItems().filter(i=>C.visible(p(),i))}
function selectedText(items){return items.map(i=>i.type==='text'?i.text:i.simulation?window.P4FNextCore.models[i.simulation.id]?.title+' '+JSON.stringify(i.simulation.values):i.diagramName||'').filter(Boolean).join('\n').slice(0,3500)}
btn(contextButtons,'Use selection',()=>{const items=selected(),text=selectedText(items);if(!text){message.textContent='Select editable text or a diagram first. For handwriting, use Lasso and then Capture handwriting.';return}markContext();source.value=text;image=null;preview.hidden=true;message.textContent='Check the selected text before sending.'});
btn(contextButtons,'Use page text',()=>{markContext();source.value=selectedText(p().items.filter(i=>C.visible(p(),i)));image=null;preview.hidden=true;message.textContent=source.value?'Visible typed notes loaded. Review them before sending.':'No typed notes on this page.'});
btn(contextButtons,'Capture handwriting',()=>{
 const strokes=selected().filter(i=>['pen','highlight','line','arrow','rect','ellipse'].includes(i.type)),bounds=C.inkBounds(strokes);
 if(!bounds){message.textContent='Use the Lasso writing tool to select only the handwriting you want to transcribe.';return}
 const temp=document.createElement('canvas'),scale=Math.min(2,1000/Math.max(bounds.w,bounds.h)),pad=14;
 temp.width=Math.ceil(bounds.w*scale+2*pad);temp.height=Math.ceil(bounds.h*scale+2*pad);const gc=temp.getContext('2d');gc.fillStyle='#fff';gc.fillRect(0,0,temp.width,temp.height);gc.translate(pad,pad);gc.scale(scale,scale);gc.translate(-bounds.x,-bounds.y);
 for(const stroke of strokes){const q=stroke.points[0],z=stroke.points.at(-1);if(!q||!z)continue;gc.strokeStyle=gc.fillStyle='#191919';gc.lineWidth=Math.max(1.2,stroke.width||2);gc.lineCap=gc.lineJoin='round';gc.beginPath();
  if(stroke.type==='rect')gc.rect(q.x,q.y,z.x-q.x,z.y-q.y);else if(stroke.type==='ellipse')gc.ellipse((q.x+z.x)/2,(q.y+z.y)/2,Math.max(.1,Math.abs(z.x-q.x)/2),Math.max(.1,Math.abs(z.y-q.y)/2),0,0,Math.PI*2);else{gc.moveTo(q.x,q.y);for(const v of stroke.points.slice(1))gc.lineTo(v.x,v.y);if(stroke.points.length===1){gc.lineTo(q.x+.1,q.y+.1)}if(stroke.type==='arrow'){const a=Math.atan2(z.y-q.y,z.x-q.x);gc.moveTo(z.x-10*Math.cos(a-.5),z.y-10*Math.sin(a-.5));gc.lineTo(z.x,z.y);gc.lineTo(z.x-10*Math.cos(a+.5),z.y-10*Math.sin(a+.5))}}gc.stroke()
 }
 const uri=temp.toDataURL('image/png');image=uri.split(',')[1];if(image.length>1500000){image=null;preview.hidden=true;message.textContent='Selection is too large. Select fewer strokes.';return}
 preview.src=uri;preview.hidden=false;action.value='Handwriting';source.value='';markContext();message.textContent='Only the preview will be sent to Gemini. Check that it contains no student or private information.'
});
body.append(preview,message);
const policy=make('p','sb-ai-note','Uses the existing school Gemini allowance. Send only teaching content; review all results before inserting.');body.append(policy);
const buttons=make('div','sb-ai-buttons');body.append(buttons);
const output=field(body,'Review and edit result',make('textarea'));output.rows=5;output.placeholder='Generated teaching content appears here';
const final=make('div','sb-ai-buttons');body.append(final);
const insert=btn(final,'Insert into this page',()=>{if(!output.value.trim()||sourceUid!==window.P4FBoardUserId||sourceBoard!==board.id||sourcePage!==p()){message.textContent='This result belongs to a different page. Generate again on the intended page.';return}if((p().hiddenLayers||[]).includes('text')||(p().lockedLayers||[]).includes('text')){message.textContent='Unhide and unlock the text layer first.';return}const ink=['Black','Green'].includes(p().bg)?'#ffffff':'#30244b';const max=Math.max(18,Math.floor((c.clientWidth*.72)/(Math.max(18,20*zoom)*.58)));const wrapped=output.value.split('\n').flatMap(line=>{const words=line.split(/\s+/);let result=[],row='';for(const word of words){if(row&&row.length+1+word.length>max){result.push(row);row=word}else row+=(row?' ':'')+word}if(row)result.push(row);return result.length?result:['']}).join('\n');if(wrapped.split('\n').length>60){message.textContent='This answer is too long to insert at once. Shorten it or insert it in sections.';return}next.addText(wrapped,{color:ink});window.P4FBoardWorkspace?.recordAction('Insert reviewed Copilot text');message.textContent='Inserted as editable text. Undo to revert.'},'sb-ai-primary');insert.disabled=true;
btn(final,'Copy',async()=>{try{await navigator.clipboard.writeText(output.value);message.textContent='Copied.'}catch{output.select();message.textContent='Select and copy the text manually.'}});
const run=btn(buttons,'Generate',async()=>{
 if(!document.documentElement.classList.contains('sb-authorized'))return;
 const choice=action.value,lang=language.value,gradeValue=grade.value,handwriting=choice==='Handwriting',input=source.value.trim(),selectedImage=image;if(handwriting?!image:!input){message.textContent=handwriting?'Capture selected handwriting first.':'Enter a concept or selected text.';return}
 if(sourcePage&&sourcePage!==p()&&handwriting){message.textContent='Page changed. Capture handwriting from this page again.';return}markContext();const uid=sourceUid,originBoard=sourceBoard,originPage=sourcePage,serial=++requestSerial;controller?.abort();controller=new AbortController();const signal=controller.signal;run.disabled=true;insert.disabled=true;output.value='';message.textContent='Connecting to Gemini…';
 const activeController=controller;const timer=setTimeout(()=>activeController.abort(),150000);
 try{
  const account=await window.P4FBoardCloud.account();if(!account||account.uid!==uid)throw Error('Please sign in again.');const token=await account.getIdToken();
  const map={'Notes':'notes','Lesson plan':'lesson','Mind map':'mindmap','Diagram plan':'diagram'};
  const payload=handwriting?{mode:'board-handwriting',image:selectedImage,language:lang}:{mode:'teaching-tool',tool:map[choice]||'assistant',grade:gradeValue,language:lang,prompt:(C.actions[choice]+'\nTeaching content:\n'+input).slice(0,4000)};
  const res=await fetch('https://physics4fun-paper-api.vercel.app/api/generate',{method:'POST',signal,headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},body:JSON.stringify(payload)});const data=await res.json().catch(()=>({}));
  if(!res.ok)throw Error(data.error||'Gemini unavailable. Try again later.');
  if(typeof data.text!=='string'||!data.text.trim())throw Error('No usable response was returned.');
  if(serial!==requestSerial||uid!==window.P4FBoardUserId||!document.documentElement.classList.contains('sb-authorized'))return;
  if(originBoard!==board.id||originPage!==p()){message.textContent='Board changed during generation. Run the assistant on the new page.';return}
  output.value=data.text;insert.disabled=false;message.textContent='Review the answer for correctness. Edit it before inserting.';window.P4FBoardWorkspace?.recordAction('Generate Copilot teaching content');
 }catch(err){if(serial===requestSerial)message.textContent=err.name==='AbortError'?'Generation cancelled or timed out.':err.message}finally{clearTimeout(timer);if(serial===requestSerial){run.disabled=false;controller=null}}
},'sb-ai-primary');
btn(buttons,'Cancel request',()=>controller?.abort());
action.onchange=()=>{if(action.value!=='Handwriting'){preview.hidden=true;image=null}message.textContent=action.value==='Handwriting'?'Capture selected handwriting to transcribe.':'Review your teaching content and generate.'};
const gateObserver=new MutationObserver(()=>{if(!document.documentElement.classList.contains('sb-authorized')){panel.hidden=true;resetContext()}});gateObserver.observe(document.documentElement,{attributes:true,attributeFilter:['class']});
function fit(){if(panel.hidden)return;const r=panel.getBoundingClientRect();if(r.right>innerWidth-6||r.bottom>innerHeight-6||r.left<6||r.top<6){panel.style.right='auto';panel.style.bottom='auto';panel.style.left=Math.max(6,Math.min(innerWidth-r.width-6,r.left))+'px';panel.style.top=Math.max(6,Math.min(innerHeight-r.height-6,r.top))+'px'}}
let position=null;handle.onpointerdown=e=>{if(e.button!==0)return;const r=panel.getBoundingClientRect();position={id:e.pointerId,x:e.clientX-r.left,y:e.clientY-r.top};handle.setPointerCapture(e.pointerId)};handle.onpointermove=e=>{if(position?.id!==e.pointerId)return;panel.style.right='auto';panel.style.bottom='auto';panel.style.left=Math.max(6,Math.min(innerWidth-panel.offsetWidth-6,e.clientX-position.x))+'px';panel.style.top=Math.max(6,Math.min(innerHeight-panel.offsetHeight-6,e.clientY-position.y))+'px'};handle.onpointerup=handle.onpointercancel=()=>position=null;window.addEventListener('resize',fit);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)toggle(false)});

// Precision line + angle tools, using ordinary reversible native board items.
const precision=make('button','sb-precision-launch');precision.type='button';precision.title='Precision geometry';precision.setAttribute('aria-label','Precision geometry');precision.dataset.toolCaption='Precision geometry';precision.classList.add('sb-labelled-tool');icons.render(precision,'math');const insertGrid=document.querySelector('#sb-tool-drawer button[data-tool-caption="Math & text"]')?.parentElement;insertGrid?.append(precision);
const dialog=make('dialog','sb-precision-dialog');dialog.append(P4FBoardPopups.header(dialog,'Precision geometry'));document.body.append(dialog);
const geom=make('div','sb-ai-body');dialog.append(geom);
const toolSel=field(geom,'Tool',options(['Line','Vector','Rectangle','Circle']));
const dimensions=make('div','sb-ai-columns');geom.append(dimensions);
const number=(label,value,min,max)=>{const n=make('input');n.type='number';n.value=value;n.min=min;n.max=max;n.step='1';return field(dimensions,label,n)};
const length=number('Length / diameter (board units)',180,10,600),second=number('Height (rectangle) / angle (degrees)',45,-360,360);
const info=make('p','sb-ai-note','A board unit is a canvas coordinate, not a physical centimetre. Line and arrow angles are measured counterclockwise from the rightward horizontal.');geom.append(info);
const result=make('p','sb-ai-status');geom.append(result);
function updateGeometry(){const a=Number(length.value),b=Number(second.value),type=toolSel.value;second.disabled=type==='Circle';second.min=type==='Rectangle'?10:-360;second.max=type==='Rectangle'?600:360;result.textContent=type==='Circle'?'Radius = '+(a/2)+' · Circumference ≈ '+(Math.PI*a).toFixed(2):type==='Rectangle'?'Area = '+a*b+' square board units':'Horizontal = '+(a*Math.cos(b*Math.PI/180)).toFixed(2)+' · vertical = '+(a*Math.sin(b*Math.PI/180)).toFixed(2)}
toolSel.onchange=length.oninput=second.oninput=updateGeometry;updateGeometry();
btn(geom,'Insert precise shape',()=>{const l=+length.value,s=+second.value,type=toolSel.value;if(!length.checkValidity()||(!second.disabled&&!second.checkValidity())||!Number.isFinite(l)||!Number.isFinite(s)){result.textContent='Enter valid dimensions.';return}const visibleW=c.clientWidth/zoom,visibleH=c.clientHeight/zoom,x=(c.clientWidth/2-ox)/zoom,y=(c.clientHeight/2-oy)/zoom,angle=s*Math.PI/180,kind={Line:'line',Vector:'arrow',Rectangle:'rect',Circle:'ellipse'}[type];let a,b;if(type==='Circle'){a={x:x-l/2,y:y-l/2};b={x:x+l/2,y:y+l/2}}else if(type==='Rectangle'){a={x:x-l/2,y:y-s/2};b={x:x+l/2,y:y+s/2}}else{const dx=l*Math.cos(angle)/2,dy=-l*Math.sin(angle)/2;a={x:x-dx,y:y-dy};b={x:x+dx,y:y+dy}}if(Math.abs(b.x-a.x)>visibleW||Math.abs(b.y-a.y)>visibleH){result.textContent='Shape exceeds the visible board; zoom out or reduce dimensions.';return}if((p().hiddenLayers||[]).includes('ink')||(p().lockedLayers||[]).includes('ink')){result.textContent='Unlock and show the ink layer first.';return}snapshot();p().items.push({type:kind,points:[a,b],width:+$('width').value||3,color:$('color').value,layer:'ink'});change();window.P4FBoardWorkspace?.recordAction('Insert precise geometry');dialog.close()},'sb-ai-primary');
precision.onclick=()=>dialog.showModal();
})();
