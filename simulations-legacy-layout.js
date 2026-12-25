/* Keep the existing chapter simulation scripts and their element IDs intact.
   Move their known canvas/control/info nodes into the same full-screen layout. */
(()=>{'use strict';
function layoutLegacy(html){
  try{
    const doc=new DOMParser().parseFromString(html,'text/html'),body=doc.body;
    const canvas=[...body.children].filter(n=>n.tagName==='CANVAS'),controls=[...body.children].filter(n=>n.classList.contains('controls')),info=[...body.children].filter(n=>n.classList.contains('info'));
    if(canvas.length!==1||controls.length!==1)return html;
    const unexpected=[...body.children].filter(n=>!canvas.includes(n)&&!controls.includes(n)&&!info.includes(n)&&!['SCRIPT','STYLE','LINK'].includes(n.tagName));
    if(unexpected.length)return html;
    const scene=doc.createElement('main'),rail=doc.createElement('aside'),title=doc.createElement('h2');
    scene.className='p4f-legacy-visual';rail.className='p4f-legacy-rail';title.textContent='Controls';rail.append(title,controls[0]);
    if(info.length){const h=doc.createElement('h2');h.textContent='Live results';h.className='p4f-legacy-stat-title';rail.append(h,...info)}
    const toggle=doc.createElement('button');toggle.textContent='‹';toggle.className='p4f-legacy-toggle';toggle.setAttribute('aria-controls','p4f-legacy-rail');toggle.setAttribute('aria-expanded','true');toggle.setAttribute('aria-label','Hide controls');rail.id='p4f-legacy-rail';body.prepend(scene,rail,toggle);const script=doc.createElement('script');script.textContent="document.querySelector('.p4f-legacy-toggle').addEventListener('click',function(){const closed=document.body.classList.toggle('p4f-legacy-closed');this.textContent=closed?'›':'‹';this.setAttribute('aria-expanded',String(!closed));this.setAttribute('aria-label',closed?'Show controls':'Hide controls');window.dispatchEvent(new Event('resize'))});";body.append(script);scene.append(canvas[0]);body.classList.add('p4f-legacy-shell');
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
      @media(max-width:760px){body.p4f-legacy-shell{--rail:clamp(130px,35vw,205px)}body.p4f-legacy-closed{--rail:24px}}
    `;doc.head.append(style);
    return '<!doctype html>'+doc.documentElement.outerHTML;
  }catch{return html}
}
window.P4FLegacySimulationLayout={layoutLegacy};
})();

