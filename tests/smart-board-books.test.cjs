const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const C=require('../smart-board-books-core.js');
test('twelve independently named class books with default chapter and editable pages',()=>{
 const books=C.defaults();assert.equal(books.length,12);assert.equal(new Set(books.map(b=>b.id)).size,12);
 const context={window:{}};vm.runInNewContext(fs.readFileSync('smart-board-curriculum.js','utf8'),context);
 const p=C.proposals(books[5],context.window.P4FBoardCurriculum);
 assert.equal(p[0].name,'General notes');assert.ok(p.some(c=>c.name==='Kinematics'&&c.curriculum==='IIT Foundation'));
 const c=C.chapter(p[1].id,books[5],p[1].name,p[1].curriculum);
 c.pages.push(C.newPage('Example problems'));assert.equal(C.pageName(c.pages[1],1),'Example problems');
 assert.equal(c.grade,'6');assert.equal(c.bookId,'class-6');
});
test('chunked cloud serialization preserves large unicode drawings and page names',()=>{
 const value={pages:[{title:'Vectors → 📘',items:[{type:'image',src:'🧲'.repeat(180000)}]}]};
 const parts=C.splitPayload(value);assert.ok(parts.length>1);assert.ok(parts.every(p=>p.length<=120000));
 assert.deepEqual(C.joinPayload(parts),value);
 assert.throws(()=>C.splitPayload('a'.repeat(120000*41)),/too large/);
});
test('activity includes class, chapter, page, operation and time, not lesson contents',()=>{
 const b=C.chapter('chapter',C.defaults()[8],'Vectors','IIT Foundation');
 b.pages[0].title='Dot product';b.pages[0].items.push({type:'text',text:'private lesson content'});
 const event=C.activity(b,C.defaults(),'Write stroke',1234);
 assert.deepEqual(event,{kind:'smart-board',title:'Class 9 Book · Vectors · Dot product',board:'IIT Foundation',grade:'9',format:'Write stroke',count:0,occurredAt:1234});
 assert.doesNotMatch(JSON.stringify(event),/private lesson/);
});
test('committed operations classify stroke, page addition, rename, delete, move',()=>{
 const a=C.chapter('chapter',C.defaults()[5],'Kinematics'),b=structuredClone(a);
 b.pages[0].items.push({type:'pen',points:[{x:0,y:0}]});assert.equal(C.difference(a,b,'pen'),'Write stroke');
 assert.equal(C.difference(b,a,'erase'),'Clear page');
 b.pages.push(C.newPage());assert.equal(C.difference(a,b,'pen'),'Add or duplicate page');
 const renamed=structuredClone(a);renamed.name='Motion';assert.equal(C.difference(a,renamed,'pen'),'Rename chapter');
 const moved=structuredClone(a);moved.bookId='class-7';assert.equal(C.difference(a,moved,'pen'),'Move chapter');
});
test('standalone route, activity filter, rules and load order are integrated',()=>{
 const dashboard=fs.readFileSync('dashboard-home.js','utf8'),html=fs.readFileSync('smart-board.html','utf8'),rules=fs.readFileSync('firestore.rules','utf8'),admin=fs.readFileSync('admin-activity.js','utf8');
 assert.match(dashboard,/location\.assign\('smart-board\.html\?from=/);
 assert.doesNotMatch(dashboard,/p4fSmartBoardFrame/);
 assert.match(rules,/match \/users\/\{uid\}\/smartBoardFiles\/\{file\}/);
 assert.match(rules,/request\.auth\.uid == uid && \(admin\(\) \|\| teacher\(\)\)/);
 assert.match(rules,/smart-board.*\]\)/);
 assert.match(admin,/'smart-board':'Smart Board'/);
 assert.ok(html.indexOf('smart-board-books-core.js')<html.indexOf('smart-board-books.js'));
 assert.ok(html.indexOf('smart-board-responsive-ink.js')<html.indexOf('smart-board-books.js'));
});
