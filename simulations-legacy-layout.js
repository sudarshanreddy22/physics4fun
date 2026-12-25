/* Keep the existing chapter simulation scripts and their element IDs intact.
   Move their known canvas/control/info nodes into the same full-screen layout. */
(()=>{'use strict';
function layoutOriginal(html){
  try{
    const doc=new DOMParser().parseFromString(html,'text/html'),body=doc.body;
    const canvas=[...body.children].filter(n=>n.tagName==='CANVAS'),controls=[...body.children].filter(n=>n.classList.contains('controls')),info=[...body.children].filter(n=>n.classList.contains('info'));
    if(canvas.length!==1||controls.length!==1)return html;
    const unexpected=[...body.children].filter(n=>!canvas.includes(n)&&!controls.includes(n)&&!info.includes(n)&&!['SCRIPT','STYLE','LINK'].includes(n.tagName));
    if(unexpected.length)return html;
    const scene=doc.createElement('main'),rail=doc.createElement('aside'),title=doc.createElement('h2');
    scene.className='p4f-legacy-visual';rail.className='p4f-legacy-rail';title.textContent='Controls';rail.append(title,controls[0]);
    if(info.length){const h=doc.createElement('h2');h.textContent='Live results';h.className='p4f-legacy-stat-title';rail.append(h,...info)}
    const toggle=doc.createElement('button');toggle.textContent='‹';toggle.className='p4f-legacy-toggle';toggle.setAttribute('aria-controls','p4f-legacy-rail');toggle.setAttribute('aria-expanded','true');toggle.setAttribute('aria-label','Hide controls');rail.id='p4f-legacy-rail';body.prepend(scene,rail,toggle);const script=doc.createElement('script');script.textContent="document.querySelector('.p4f-legacy-toggle').addEventListener('click',function(){const closed=document.body.classList.toggle('p4f-legacy-closed');this.textContent=matchMedia('(max-width:760px)').matches?(closed?'▾':'▴'):(closed?'›':'‹');this.setAttribute('aria-expanded',String(!closed));this.setAttribute('aria-label',closed?'Show controls':'Hide controls');window.dispatchEvent(new Event('resize'))});";body.append(script);scene.append(canvas[0]);body.classList.add('p4f-legacy-shell');
    let viewport=doc.querySelector('meta[name=viewport]');if(!viewport){viewport=doc.createElement('meta');viewport.name='viewport';viewport.content='width=device-width,initial-scale=1';doc.head.prepend(viewport)}
    const style=doc.createElement('style');style.textContent=`
      html,body.p4f-legacy-shell{height:100%;height:100dvh;overflow:hidden!important;box-sizing:border-box;overscroll-behavior:none}
      body.p4f-legacy-shell{margin:0!important;padding:0!important;display:grid!important;grid-template-columns:clamp(245px,25vw,400px) minmax(0,1fr);grid-template-rows:minmax(0,1fr);gap:8px;background:#f8f4ff!important;color:#30145f!important;font-family:system-ui,sans-serif!important}
      .p4f-legacy-visual{grid-column:2;grid-row:1;min-width:0;min-height:0;display:grid;place-items:center;background:#102333;border-radius:9px;overflow:hidden}
      .p4f-legacy-visual>canvas{display:block!important;width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;object-fit:contain!important;margin:0!important;box-sizing:border-box;border:0!important;border-radius:0!important}
      .p4f-legacy-rail{grid-column:1;grid-row:1;min-width:0;min-height:0;overflow:auto;display:flex;flex-direction:column;gap:9px;padding:13px;border:1px solid #e0d2f3;border-radius:9px;background:#fff!important}
      .p4f-legacy-rail h2{font-size:17px;color:#4c1d95;margin:0;font-weight:750}
      .p4f-legacy-rail .controls{display:flex!important;flex-direction:column;gap:9px;min-width:0;background:#fff!important;padding:0!important;margin:0!important;border:0!important;color:#4c1d95!important}
      .p4f-legacy-rail .control-group{margin:0!important;min-width:0}
      .p4f-legacy-rail label{display:block!important;font-size:13px!important;font-weight:650;color:#4c1d95!important;margin:0 0 3px!important}
      .p4f-legacy-rail button,.p4f-legacy-rail select{width:100%!important;min-width:0;min-height:40px;padding:7px 9px!important;border:1px solid #d9c6f2!important;border-radius:9px!important;margin:0!important;background:#fff!important;color:#5b21b6!important;font-size:13px!important;font-weight:700!important;white-space:normal}
      .p4f-legacy-rail button.active{background:#7134cc!important;color:#fff!important}
      .p4f-legacy-rail input[type=range]{appearance:auto!important;accent-color:#7134cc;width:100%!important;min-width:0;height:28px!important;margin:0!important;padding:0!important}
      .p4f-legacy-rail .value-display{color:#7134cc!important}
      .p4f-legacy-rail .p4f-legacy-stat-title{margin-top:auto;padding-top:9px;border-top:1px solid #e0d2f3}
      .p4f-legacy-rail .info{margin:0!important;padding:9px!important;background:#f8f4ff!important;color:#4c1d95!important;border:1px solid #e1d5f4;border-radius:8px;font-size:13px!important;line-height:1.45!important;overflow-wrap:anywhere}
      @media(max-height:550px) and (min-aspect-ratio:1/1){.p4f-legacy-rail{padding:7px;gap:5px}.p4f-legacy-rail h2{font-size:14px}.p4f-legacy-rail .controls{gap:5px}.p4f-legacy-rail button,.p4f-legacy-rail select{min-height:30px;padding:4px 6px!important;font-size:11px!important}.p4f-legacy-rail label{font-size:11px!important}.p4f-legacy-rail input[type=range]{height:20px!important}.p4f-legacy-rail .info{padding:5px!important;font-size:11px!important;line-height:1.3!important}}
      @media(max-aspect-ratio:1/1){body.p4f-legacy-shell{grid-template-columns:1fr;grid-template-rows:minmax(0,1fr) auto;gap:4px}.p4f-legacy-visual{grid-column:1;grid-row:1}.p4f-legacy-rail{grid-column:1;grid-row:2;padding:7px;gap:5px}.p4f-legacy-rail h2{font-size:13px}.p4f-legacy-rail .controls{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px}.p4f-legacy-rail button,.p4f-legacy-rail select{min-height:33px;font-size:11px!important;padding:5px!important}.p4f-legacy-rail label{font-size:11px!important}.p4f-legacy-rail input[type=range]{height:22px!important}.p4f-legacy-rail .info{padding:5px!important;font-size:11px!important;line-height:1.3!important}.p4f-legacy-rail .p4f-legacy-stat-title{margin-top:0;padding-top:5px}}
      body.p4f-legacy-shell{--rail:clamp(180px,23vw,320px);grid-template-columns:var(--rail) minmax(0,1fr)!important;grid-template-rows:minmax(0,1fr)!important;position:relative}
      .p4f-legacy-visual{grid-column:2!important;grid-row:1!important}.p4f-legacy-rail{grid-column:1!important;grid-row:1!important;overflow:auto!important}
      .p4f-legacy-rail .controls{display:flex!important;flex-direction:column;flex-shrink:0}.p4f-legacy-toggle{position:absolute;top:50%;left:calc(var(--rail) - 12px);z-index:10;width:24px;height:44px;border:0;background:#6527b9;color:white;border-radius:7px;font-size:24px}
      body.p4f-legacy-closed{--rail:24px}.p4f-legacy-closed .p4f-legacy-rail{display:none}.p4f-legacy-closed .p4f-legacy-toggle{left:0}
      @media(max-width:760px){
 body.p4f-legacy-shell{grid-template-columns:minmax(0,1fr)!important;grid-template-rows:minmax(110px,43dvh) 30px minmax(0,1fr)!important;gap:4px}
 .p4f-legacy-visual{grid-column:1!important;grid-row:1!important}.p4f-legacy-rail{grid-column:1!important;grid-row:3!important}
 .p4f-legacy-toggle{position:static;grid-row:2;grid-column:1;justify-self:center;width:48px;height:28px;transform:none}
 body.p4f-legacy-closed{grid-template-rows:minmax(0,1fr) 30px!important}.p4f-legacy-closed .p4f-legacy-rail{display:none}
}
    `;doc.head.append(style);
    return '<!doctype html>'+doc.documentElement.outerHTML;
  }catch{return html}
}
function bridge(token){
 const send=(type,data={})=>parent.postMessage({type,token,...data},'*'),nodes=()=>[...document.querySelectorAll('input[type=range],input[type=number],input[type=checkbox],input[type=radio],select,button,input[type=button]')].filter(e=>!e.disabled&&!e.hidden&&!e.closest('[hidden]')&&!e.classList.contains('p4f-legacy-toggle')&&!e.classList.contains('p4f-legacy-remote')).slice(0,40);
 function label(e){return (e.getAttribute('aria-label')||e.labels?.[0]?.textContent||e.closest('label')?.textContent||e.textContent||e.value||e.id||e.type||'Control').trim().replace(/\s+/g,' ').slice(0,90)}
 function describe(e){const name=label(e);if(e.tagName==='BUTTON'||e.type==='button')return {type:'action',label:name,value:1};if(e.tagName==='SELECT')return {type:'choice',label:name,values:[...e.options].map(o=>o.textContent.slice(0,90)),value:e.selectedIndex};if(e.type==='checkbox'||e.type==='radio')return {type:'choice',label:name,values:['Off','On'],value:e.checked?1:0};let min=e.min===''?0:Number(e.min),max=e.max===''?100:Number(e.max),step=e.step==='any'||e.step===''?1:Number(e.step);if(!Number.isFinite(min)||!Number.isFinite(max)||max<min||!Number.isFinite(step)||step<=0){min=0;max=100;step=1}return {type:'range',label:name,min,max,step,value:Number(e.value)||0}}
 function snapshot(){send('p4f-sim-state',{parameters:nodes().map(describe)})}
 function apply(index,value){const e=nodes()[index];if(!e||typeof value!=='number'||!Number.isFinite(value))return;const p=describe(e);if(p.type==='action'){if(value===1)e.click()}else if(p.type==='choice'){if(!Number.isInteger(value)||value<0||value>=p.values.length)return;if(e.tagName==='SELECT')e.selectedIndex=value;else e.checked=!!value;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))}else{e.value=Math.max(p.min,Math.min(p.max,p.min+Math.round((value-p.min)/p.step)*p.step));e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))}snapshot()}
 addEventListener('message',e=>{if(e.source!==parent||e.data?.token!==token)return;if(e.data.type==='p4f-sim-query')snapshot();else if(e.data.type==='p4f-sim-apply'&&Number.isInteger(e.data.index))apply(e.data.index,e.data.value)});
 const rail=document.querySelector('.p4f-legacy-rail,.controls');if(rail){const b=document.createElement('button');b.type='button';b.className='p4f-legacy-remote';b.textContent='Remote';b.onclick=()=>send('p4f-sim-remote');rail.append(b)}snapshot();
}
function layoutLegacy(html,token){const result=layoutOriginal(html);if(!token)return result;try{const doc=new DOMParser().parseFromString(result,'text/html'),script=doc.createElement('script');script.textContent='('+bridge.toString()+')('+JSON.stringify(token)+');';doc.body.append(script);return '<!doctype html>'+doc.documentElement.outerHTML}catch{return result}}
window.P4FLegacySimulationLayout={layoutLegacy};
})();

