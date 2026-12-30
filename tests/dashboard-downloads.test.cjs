const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const api=require('../downloads-manager.js');
const originalLinks=[["Class 6 Notes","https://drive.google.com/drive/folders/1D8B32kZXNN1AMbDZ19dNY8wVouu2uqsQ"],["Class 7 Notes","https://drive.google.com/drive/folders/1iXmw5zaoPmhsedKTeEQvZnbl0iuc4n_B"],["Class 8 Notes","https://drive.google.com/drive/folders/1iDtfqiC0zdVW62xh2EVTxAVTSsZ6aYUR"],["Class 9 Notes","https://drive.google.com/drive/folders/1DgfpQ8ybfvCaLMlzsRD0fnyuYC83taVS"],["Class 10 Notes","https://drive.google.com/drive/folders/1lYqFejW_sdEAFc_oeC6ESaTqqrQbIJSz"],["Class 10 PYQs","https://drive.google.com/drive/folders/1wlq4_8kIp9SHViJuoKo6SXwd-A0l2jiY"],["Class 12 PYQs","https://drive.google.com/drive/folders/1O_wqMyQc6A2uzDw_lA3CZ-RrZstOpCpy"],["Class 10 Marking Schemes","https://drive.google.com/drive/folders/1YBMEVX_7za3cCzu0KVMceEWEAO7nA3iO"],["Class 12 Marking Schemes","https://drive.google.com/drive/folders/1ss68OUcOz1kkSfydgfpc_GOtCEQrmg-N"]];
test('all original resources are preserved in real folder links; placeholder boards stay empty',()=>{
 assert.deepEqual(api.catalog.children.map(x=>x.name),['CBSE','AP State','Intermediate','Other Resources']);
 assert.equal(api.at([0]).children.length,3);
 assert.deepEqual(api.at([0]).children.flatMap(x=>x.children.map(f=>[f.name,f.url])),originalLinks);
 assert.ok(api.catalog.children.slice(1).every(x=>x.children.length===0));
});
test('folder navigation, recursive search and name sorting work',()=>{
 assert.deepEqual(api.entries([0,0]).map(x=>x.item.name),['Class 6 Notes','Class 7 Notes','Class 8 Notes','Class 9 Notes','Class 10 Notes']);
 assert.equal(api.entries([],'class 10').length,3);
 assert.equal(api.entries([1]).length,0);
 assert.equal(api.entries([0,0],'class 7')[0].item.url,originalLinks[1][1]);
 assert.equal(api.entries([0,0],'','desc')[0].item.name,'Class 10 Notes');
});
test('Learn hosts the shared Downloads explorer on all four dashboards and header links are gone',()=>{
 for(const f of ['admin.html','teacher.html','student.html','school.html']){
  const s=read(f);assert.match(s,/downloads-manager\.js\?v=20261230/);assert.match(s,/downloads-manager\.css\?v=20261230/);assert.doesNotMatch(s,/<a (?:class="p4f-header-download"|id="schoolDownload")/);
 }
 const d=read('dashboard-home.js');assert.match(d,/if\(!assessing\)grid\.append\(button\('Downloads'/);assert.match(d,/P4FDownloads\.render\(parent\)/);assert.doesNotMatch(d,/dashboardDownload\.id|syncDashboardDownload/);
 const s=read('school.html');assert.match(s,/name==='Learn'/);assert.match(s,/P4FDownloads\.render\(panel\)/);assert.match(s,/schoolPage==='Downloads'\?'Learn':'Overview'/);
 assert.match(read('downloads.html'),/P4FDownloads\.render/);
});
test('CBSE notes subtopic navigation uses violet without changing note body content',()=>{
 assert.match(read('learning-interface.html'),/data-notes-board="cbse"[\s\S]*?background:linear-gradient\(145deg,#7c3aed,#6d28d9\)/);
 assert.match(read('learning-engine.js'),/wrap\.dataset\.notesBoard=board/);
 for(const f of ['boards/cbse/grade6/prime-time/Prime_Time_Interactive_Notes-02.html','boards/cbse/grade6/ch2/Measurement_of_Length_and_Motion_Interactive_Notes-08.html'])assert.match(read(f),/#topicNav\{[^}]*background:linear-gradient\(165deg,#6d28d9,#5b21b6\)/);
});

test('file manager controls render real links and update explorer state',()=>{
 class Node{constructor(tag,doc){this.tagName=tag;this.ownerDocument=doc;this.children=[];this.attributes={};this.value='';this.textContent='';this.className=''}append(...nodes){this.children.push(...nodes)}replaceChildren(...nodes){this.children=nodes}setAttribute(k,v){this.attributes[k]=String(v)}}
 const doc={createElement:tag=>new Node(tag,doc)},host=doc.createElement('main');
 api.render(host);const shell=host.children[0],[toolbar,crumb,listing,status]=shell.children,[up,search,sort,grid,list]=toolbar.children;
 const names=()=>listing.children.map(n=>n.children[1]?.children[0]?.textContent).filter(Boolean);
 assert.equal(names().length,4);listing.children.find(n=>n.children[1]?.children[0]?.textContent==='CBSE').onclick();
 assert.equal(names().length,3);listing.children.find(n=>n.children[1]?.children[0]?.textContent==='NCERT Notes').onclick();
 assert.equal(listing.children.length,5);assert.equal(listing.children[0].href,originalLinks[0][1]);
 assert.equal(listing.children[0].target,'_blank');assert.equal(listing.children[0].rel,'noopener noreferrer');
 list.onclick();assert.match(listing.className,/fm-list/);grid.onclick();assert.match(listing.className,/fm-grid/);
 search.value='class 9';search.oninput();assert.deepEqual(names(),['Class 9 Notes']);
 search.value='';search.oninput();sort.value='desc';sort.onchange();assert.equal(names()[0],'Class 10 Notes');
 up.onclick();assert.equal(names().length,3);crumb.children[0].onclick();assert.equal(names().length,4);assert.equal(status.textContent,'4 items');
});
