/* Shared read-only Downloads file manager — one catalog for every role. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.P4FDownloads=api})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const catalog={
  "name": "Downloads",
  "children": [
    {
      "name": "CBSE",
      "children": [
        {
          "name": "NCERT Notes",
          "children": [
            {
              "name": "Class 6 Notes",
              "url": "https://drive.google.com/drive/folders/1D8B32kZXNN1AMbDZ19dNY8wVouu2uqsQ"
            },
            {
              "name": "Class 7 Notes",
              "url": "https://drive.google.com/drive/folders/1iXmw5zaoPmhsedKTeEQvZnbl0iuc4n_B"
            },
            {
              "name": "Class 8 Notes",
              "url": "https://drive.google.com/drive/folders/1iDtfqiC0zdVW62xh2EVTxAVTSsZ6aYUR"
            },
            {
              "name": "Class 9 Notes",
              "url": "https://drive.google.com/drive/folders/1DgfpQ8ybfvCaLMlzsRD0fnyuYC83taVS"
            },
            {
              "name": "Class 10 Notes",
              "url": "https://drive.google.com/drive/folders/1lYqFejW_sdEAFc_oeC6ESaTqqrQbIJSz"
            }
          ]
        },
        {
          "name": "CBSE Previous Year Question Papers",
          "children": [
            {
              "name": "Class 10 PYQs",
              "url": "https://drive.google.com/drive/folders/1wlq4_8kIp9SHViJuoKo6SXwd-A0l2jiY"
            },
            {
              "name": "Class 12 PYQs",
              "url": "https://drive.google.com/drive/folders/1O_wqMyQc6A2uzDw_lA3CZ-RrZstOpCpy"
            }
          ]
        },
        {
          "name": "CBSE Marking Schemes",
          "children": [
            {
              "name": "Class 10 Marking Schemes",
              "url": "https://drive.google.com/drive/folders/1YBMEVX_7za3cCzu0KVMceEWEAO7nA3iO"
            },
            {
              "name": "Class 12 Marking Schemes",
              "url": "https://drive.google.com/drive/folders/1ss68OUcOz1kkSfydgfpc_GOtCEQrmg-N"
            }
          ]
        }
      ]
    },
    {
      "name": "AP State",
      "children": []
    },
    {
      "name": "Intermediate",
      "children": []
    },
    {
      "name": "Other Resources",
      "children": []
    }
  ]
};
function at(path){return path.reduce((folder,i)=>folder?.children?.[i],catalog)}
function entries(path,query='',sort='asc'){
 const folder=at(path),q=query.trim().toLowerCase(),result=[];
 function walk(node,indices,parents){(node.children||[]).forEach((item,i)=>{const next=[...indices,i];if(!q||item.name.toLowerCase().includes(q))result.push({item,path:next,parents});if(q&&item.children)walk(item,next,[...parents,item.name])})}
 if(folder)walk(folder,path,[]);
 return result.sort((a,b)=>a.item.name.localeCompare(b.item.name,undefined,{numeric:true})*(sort==='desc'?-1:1));
}
function render(host){
 const doc=host.ownerDocument,make=(tag,cls,text)=>{const n=doc.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
 const btn=(label,cls,fn)=>{const b=make('button',cls,label);b.type='button';b.onclick=fn;return b};
 const icon=(kind)=>{const n=make('span','fm-folder-art'+(kind==='drive'?' fm-drive':''));n.setAttribute('aria-hidden','true');n.innerHTML='<svg data-brand="folder" viewBox="0 0 64 52" xmlns="http://www.w3.org/2000/svg"><path d="M4 8q0-4 4-4h17l7 7h24q4 0 4 4v29q0 4-4 4H8q-4 0-4-4Z" fill="#b48a46"/><path d="M5 7q0-4 4-4h16l7 8h24q4 0 4 4v25H5Z" fill="#ebc577"/><path d="M9 16h47v24H9Z" fill="#fff1cf"/><path d="M4 20q0-4 4-4h49q4 0 3 5l-4 24q-1 4-5 4H9q-4 0-5-4Z" fill="#dca64f"/><path d="M4 21q0-4 4-4h49q4 0 3 4l-4 22q-1 3-5 3H9q-3 0-4-4Z" fill="#f4ca72"/><path d="M8 18h48" stroke="#fff2cd" stroke-width="2" stroke-linecap="round"/></svg>'+(kind==='drive'?'<span class="fm-drive-mark">↗</span>':'');return n};
 let path=[],view='grid',sort='asc',query='';
 const shell=make('div','p4f-file-manager'),toolbar=make('div','fm-toolbar'),crumb=make('div','fm-breadcrumb'),listing=make('div','fm-entries'),status=make('div','fm-status');
 status.setAttribute('aria-live','polite');crumb.setAttribute('aria-label','Folder path');listing.setAttribute('aria-label','Folder contents');
 const up=btn('↑','fm-up',()=>navigate(path.slice(0,-1)));up.title='Parent folder';up.setAttribute('aria-label','Parent folder');
 const search=make('input','fm-search');search.type='search';search.placeholder='Search folders';search.setAttribute('aria-label','Search folders');search.oninput=()=>{query=search.value;draw()};
 const sortSelect=make('select','fm-sort');sortSelect.setAttribute('aria-label','Sort folders');for(const [v,t] of [['asc','Name A–Z'],['desc','Name Z–A']]){const o=make('option','',t);o.value=v;sortSelect.append(o)}sortSelect.onchange=()=>{sort=sortSelect.value;draw()};
 const grid=btn('▦','fm-mode',()=>{view='grid';draw()});grid.setAttribute('aria-label','Grid view');grid.title='Grid view';
 const list=btn('☰','fm-mode',()=>{view='list';draw()});list.setAttribute('aria-label','List view');list.title='List view';
 toolbar.append(up,search,sortSelect,grid,list);shell.append(toolbar,crumb,listing,status);host.replaceChildren(shell);
 function navigate(next){path=next;query='';search.value='';draw()}
 function draw(){
  up.disabled=!path.length;grid.setAttribute('aria-pressed',String(view==='grid'));list.setAttribute('aria-pressed',String(view==='list'));
  crumb.replaceChildren();for(let i=0;i<=path.length;i++){if(i)crumb.append(make('span','fm-chevron','›'));const next=path.slice(0,i),node=at(next),b=btn(node.name,'fm-crumb',()=>navigate(next));if(i===path.length)b.setAttribute('aria-current','page');crumb.append(b)}
  listing.className='fm-entries fm-'+view;listing.replaceChildren();
  const rows=entries(path,query,sort);
  for(const row of rows){const {item}=row,card=item.url?make('a','fm-entry'):btn('','fm-entry',()=>navigate(row.path));
   if(item.url){card.href=item.url;card.target='_blank';card.rel='noopener noreferrer';card.setAttribute('aria-label',item.name+' — open Google Drive folder in new tab');card.addEventListener('click',()=>void window.P4FAccountActivity?.record('resource','Opened download folder',item.name.slice(0,120)))}
   const label=make('span','fm-label'),title=make('strong','fm-name',item.name),meta=make('small','fm-meta',item.url?'Google Drive folder':(item.children.length+' '+(item.children.length===1?'folder':'folders')));
   label.append(title,meta);if(query&&row.parents.length)label.append(make('small','fm-path',row.parents.join(' / ')));
   card.append(icon(item.url?'drive':'folder'),label,make('span','fm-entry-arrow',item.url?'↗':'›'));listing.append(card)
  }
  if(!rows.length)listing.append(make('div','fm-empty',query?'No matching folders.':'No resources added to this folder yet.'));
  status.textContent=rows.length+' '+(rows.length===1?'item':'items');
 }
 draw();return {navigate,entries:()=>entries(path,query,sort)};
}
return {catalog,at,entries,render};
});
