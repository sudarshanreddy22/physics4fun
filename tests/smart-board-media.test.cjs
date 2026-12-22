const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),source=n=>fs.readFileSync(path.join(root,n),'utf8');
const M=require('../smart-board-mind-core.js'),media=require('../smart-board-media-core.js'),art=require('../smart-board-subject-art.js');
test('all mind themes, layouts, shapes and edges preserve complete editable labels',()=>{
 for(const theme of Object.keys(M.themes))for(const layout of M.layouts){
  let m=M.initial();m.nodes.push(...Array.from({length:30},(_,i)=>({id:'n'+i,parent:i<15?'root':'n'+(i-15),text:'Detailed multiline label\n'+('longword'.repeat(12)),size:18,color:'#6543ad',shape:M.shapes[i%3]})));
  m=M.normalize({...m,layout,theme});M.arrange(m);M.recolor(m,theme);
  const b=M.bounds(m);assert.equal(m.nodes.length,35);assert.ok(b.w>0&&b.h>0);
  for(let i=0;i<m.nodes.length;i++){const n=m.nodes[i],q=M.metrics(n);assert.ok(n.x-q.w/2>=b.x&&n.x+q.w/2<=b.x+b.w);assert.ok(n.y-q.h/2>=b.y&&n.y+q.h/2<=b.y+b.h);
   for(const other of m.nodes.slice(i+1)){const h=M.metrics(other);assert.ok(Math.abs(n.x-other.x)>=(q.w+h.w)/2||Math.abs(n.y-other.y)>=(q.h+h.h)/2,'overlap '+theme+' '+layout+' '+n.id+' '+other.id)}
  }
  for(const c of M.connectors){m.connector=c;const svg=M.body(m,m.nodes[1].id);assert.equal((svg.match(/data-node=/g)||[]).length,35);assert.equal((svg.match(/data-edge=/g)||[]).length,34);assert.ok(!/NaN|Infinity/.test(svg));assert.ok(svg.includes('Detailed'))}
 }
});
test('legacy maps and malicious or cyclic node values are safely normalized',()=>{
 const m=M.normalize({nodes:[{id:'r',text:'<script>&',x:400,y:240,color:'#6d28d9'},{id:'a',parent:'b',text:'A'},{id:'b',parent:'a',text:'B'}]});
 assert.equal(m.nodes[0].x,400);assert.equal(m.nodes[1].parent,'r');assert.ok(M.body(m).includes('&lt;script&gt;&amp;'));assert.ok(!M.body(m).includes('<script>'));
 assert.equal(M.metrics({...m.nodes[0],text:'x'.repeat(160)}).lines.join(''),'x'.repeat(160));
});
test('nine subjects have new original illustrations with valid catalog links',()=>{
 assert.equal(Object.keys(art.catalog).length,9);for(const topics of Object.values(art.catalog))for(const names of Object.values(topics))for(const n of names){assert.ok(art.art[n]);assert.ok(!/https?:\/\/|<script|NaN/.test(art.art[n]))}
});
test('board import validates pages, embedded images and coordinates without allowing remote image URLs',()=>{
 const make=src=>({pages:[{bg:'White',items:[{type:'image',width:1,w:100,h:100,points:[{x:1,y:2}],src}]}]});
 assert.ok(media.validateBoard(make('data:image/png;base64,abc')));
 assert.ok(media.validateBoard(make('data:image/svg+xml;charset=utf-8,%3Csvg%3E')));
 assert.throws(()=>media.validateBoard(make('https://example.com/file.jpg')),/Invalid image/);
 const bad=make('data:image/png;base64,abc');bad.pages[0].items[0].points[0].x=Infinity;assert.throws(()=>media.validateBoard(bad),/Invalid board object/);
 assert.throws(()=>media.validateBoard({pages:[]}),/Invalid board pages/);
 assert.equal(media.isRaster({type:'image/webp',size:20}),true);assert.equal(media.isRaster({type:'image/svg+xml',size:20}),false);
});
test('Drive Picker reads selected files via scoped access and rejects over-limit downloads',async()=>{
 const store=new Map(),storage={getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)};
 let callback,visible,downloadSize=3,request;
 class View{setIncludeFolders(){return this}setMimeTypes(){return this}}
 class Builder{setOAuthToken(){return this}setDeveloperKey(){return this}setAppId(){return this}setOrigin(){return this}addView(){return this}setTitle(){return this}setCallback(fn){callback=fn;return this}build(){return{setVisible(v){visible=v}}}}
 const window={google:{accounts:{oauth2:{}},picker:{DocsView:View,PickerBuilder:Builder,ViewId:{DOCS:'docs'},Action:{PICKED:'picked',CANCEL:'cancel'}}}};
 const ctx={window,google:window.google,localStorage:storage,sessionStorage:storage,location:{origin:'https://example.org'},setTimeout:(fn,ms)=>{const t=setTimeout(fn,ms);t.unref();return t},clearTimeout,File,Blob,AbortSignal,crypto,fetch:async(url,opts)=>{request={url,opts};return new Response(new Uint8Array(downloadSize),{headers:{'Content-Type':'image/png','Content-Length':String(downloadSize)}})}};
 vm.runInNewContext(source('paper-integrations.js'),ctx);
 const d=ctx.P4FIntegrations.createDriveSession('test',async()=>({session:{accessToken:'mock-token',expiresAt:Date.now()+3600000,account:{email:'teacher@example.org'}}}));
 await d.configure({clientId:'test.apps.googleusercontent.com',apiKey:'abc',projectNumber:'123',persistent:true});
 let picked=d.chooseFile();assert.ok(visible);await callback({action:'picked',docs:[{id:'selected-file',name:'diagram.png',mimeType:'image/png'}]});const f=await picked;assert.equal(f.name,'diagram.png');assert.equal(f.size,3);assert.ok(request.url.includes('/selected-file?alt=media'));assert.equal(request.opts.headers.Authorization,'Bearer mock-token');
 picked=d.chooseFile({maxBytes:2});const rejection=assert.rejects(picked,/too large/);await callback({action:'picked',docs:[{id:'selected-file',name:'diagram.png',mimeType:'image/png'}]});await rejection;
 picked=d.chooseFile();await callback({action:'cancel'});assert.equal(await picked,null);d.dispose();
});
test('editor and external file actions are wired into their grouped tools and existing audit hook',()=>{
 const html=source('smart-board.html'),studio=source('smart-board-studio.js'),toolbar=source('smart-board-toolbar.js'),mediaJs=source('smart-board-integrations.js');
 for(const [core,app] of [['smart-board-mind-core.js','smart-board-studio.js'],['smart-board-media-core.js','smart-board-integrations.js'],['paper-integrations.js','smart-board-integrations.js'],['smart-board-integrations.js','smart-board-toolbar.js']])assert.ok(html.indexOf(core)>=0&&html.indexOf(core)<html.indexOf(app));
 assert.match(studio,/field\.oninput=.*selectedNode\(\)\.text/);assert.match(studio,/selection\.mutate\(i=>/);assert.match(toolbar,/\['drive','Google Drive'\]/);assert.match(toolbar,/\['canva','Canva designs'\]/);
 assert.match(mediaJs,/recordAction/);assert.match(source('smart-board-books.js'),/recordAction:track/);assert.match(html,/id="libLabels"/);
});
