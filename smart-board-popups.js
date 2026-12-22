/* Shared accessible Smart Board menu headers and themed decisions. */
(()=>{
'use strict';
let sequence=0,active=null;
const node=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
function header(dialog,title,headingClass='sb-popup-head'){
 const h=node('div',headingClass),label=node('h2','',title),close=node('button','sb-popup-close','×');
 label.id='sb-popup-title-'+(++sequence);dialog.setAttribute('aria-labelledby',label.id);
 close.type='button';close.setAttribute('aria-label','Close '+title);close.onclick=()=>dialog.close();
 h.append(label,close);return h
}
function decision(options){
 // Keep one decision at a time so a repeated pointer tap cannot stack unrelated dialogs.
 if(active)return Promise.resolve(null);
 return new Promise(resolve=>{
  const d=node('dialog','sb-decision'),body=node('form','sb-decision-body'),actions=node('div','sb-decision-actions');
  let value=null,input;
  active=d;d.append(header(d,options.title),body);
  if(options.message)body.append(node('p','sb-decision-message',options.message));
  if(options.input){
   const field=node('label','sb-decision-field',options.input.label||'Text');input=node(options.input.multiline?'textarea':'input');
   input.value=options.input.value||'';input.required=true;if(options.input.multiline)input.rows=3;else input.type='text';
   input.maxLength=options.input.maxLength||2000;input.setAttribute('aria-label',options.input.label||'Text');field.append(input);body.append(field);
  }
  for(const choice of options.choices||[]){
   const b=node('button',choice.primary?'sb-primary':'',choice.label);
   b.type=choice.submit?'submit':'button';
   if(!choice.submit)b.onclick=()=>{value=choice.value;d.close()};
   if(choice.autofocus&&!input)b.autofocus=true;
   actions.append(b)
  }
  body.append(actions);body.onsubmit=e=>{e.preventDefault();if(!input?.value.trim()){input?.focus();return}value=input.value;d.close()};
  d.addEventListener('close',()=>{active=null;d.remove();resolve(value)},{once:true});
  document.body.append(d);
  try{d.showModal();input?.focus()}catch{active=null;d.remove();resolve(null)}
 })
}
function confirm(options){return decision({...options,choices:[{label:options.cancel||'Cancel',value:false,autofocus:true},{label:options.action||'Confirm',value:true,primary:true}]}).then(v=>v===true)}
function text(options){return decision({...options,input:{label:options.label||'Text',value:options.value||'',multiline:!!options.multiline,maxLength:options.maxLength},choices:[{label:'Cancel',value:null},{label:options.action||'Insert',primary:true,submit:true}]})}
window.P4FBoardPopups={header,decision,confirm,text};
})();
