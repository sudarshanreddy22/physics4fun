/* Shared pairing UI. Closing the dialog deliberately keeps the private session active. */
(()=>{
'use strict';
if(window.P4FRemotePairing)return;
let active=null;
function open({title,start,stop,qr}){
  if(active){if(!active.open)active.showModal();return;}
  if(!document.querySelector('link[href*="remote-pairing.css"]')){
    const link=document.createElement('link');link.rel='stylesheet';link.href='/remote-pairing.css?v=1';document.head.append(link);
  }
  const d=document.createElement('dialog');d.className='p4f-remote-pair';d.setAttribute('aria-labelledby','remote-pair-title');
  d.innerHTML='<div class="pair-header"><div><strong id="remote-pair-title">Connect phone</strong><span data-title></span></div><button type="button" class="pair-close" aria-label="Close pairing window">×</button></div><div class="pair-body"><p class="pair-status" role="status"></p><div class="pair-qr" aria-label="Pairing QR code"></div><div class="pair-info"><strong>Scan with your phone camera</strong><p>Use the same Admin or Teacher account.</p></div><div class="pair-actions"><button type="button" class="pair-copy">Copy link</button><button type="button" class="pair-end">End session</button><button type="button" class="pair-retry" hidden>Start session</button></div><input class="pair-link" readonly aria-label="Pairing link" hidden><p class="pair-feedback" role="status">Private session · 2 hours</p></div>';
  const find=s=>d.querySelector(s),status=find('.pair-status'),image=find('.pair-qr'),copy=find('.pair-copy'),end=find('.pair-end'),retry=find('.pair-retry'),link=find('.pair-link'),feedback=find('.pair-feedback'),info=find('.pair-info');
  find('[data-title]').textContent=title;
  let url='',busy=false;
  function cleanup(){if(!busy&&!d.open){if(active===d)active=null;d.remove()}}
  function update(message,kind){status.textContent=message;status.dataset.state=kind}
  function unavailable(message,kind){url='';link.value='';link.hidden=true;image.replaceChildren();image.hidden=true;info.hidden=true;copy.hidden=true;end.hidden=true;retry.hidden=false;feedback.textContent='';update(message,kind)}
  async function begin(){
    if(busy)return;busy=true;retry.hidden=true;copy.hidden=true;end.hidden=true;link.hidden=true;image.hidden=false;info.hidden=false;image.replaceChildren();feedback.textContent='';update('Preparing session…','loading');
    try{
      const result=await start();if(!result?.url)throw Error('No pairing link received');
      url=result.url;link.value=url;
      try{image.append(qr(url));image.hidden=false}catch{image.hidden=true;feedback.textContent='QR unavailable. Use Copy link instead.'}
      if(!feedback.textContent)feedback.textContent='Private session · 2 hours';
      update('Ready to pair','ready');copy.hidden=false;end.hidden=false;
    }catch(e){unavailable(e.message||'Unable to start session','error');retry.textContent='Try again'}
    finally{busy=false;cleanup()}
  }
  copy.onclick=async()=>{
    if(!url)return;
    try{await navigator.clipboard.writeText(url);feedback.textContent='Link copied';link.hidden=true}
    catch{link.hidden=false;link.focus();link.select();feedback.textContent='Copy the selected link.'}
  };
  end.onclick=async()=>{
    if(busy)return;busy=true;copy.disabled=end.disabled=true;
    try{await stop();unavailable('Session ended','idle');retry.textContent='Start new session'}
    catch(e){update(e.message||'Unable to end session','error')}
    finally{busy=false;copy.disabled=end.disabled=false;cleanup()}
  };
  retry.onclick=begin;find('.pair-close').onclick=()=>d.close();
  d.addEventListener('close',cleanup);
  active=d;document.body.append(d);d.showModal();begin();
}
window.P4FRemotePairing={open};
})();
