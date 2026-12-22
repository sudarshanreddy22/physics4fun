const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=f=>fs.readFileSync(require('node:path').join(__dirname,'..',f),'utf8');
function environment(){
 class Node{
  constructor(tag){this.tagName=tag.toUpperCase();this.children=[];this.attributes={};this.events={};this.open=false}
  setAttribute(k,v){this.attributes[k]=v}
  append(...kids){for(const k of kids){this.children.push(k);k.parent=this}}
  addEventListener(k,fn){this.events[k]=fn}
  showModal(){this.open=true}
  close(){this.open=false;this.events.close?.()}
  remove(){this.parent.children=this.parent.children.filter(k=>k!==this)}
  focus(){this.focused=true}
 }
 const body=new Node('body'),window={};vm.runInNewContext(read('smart-board-popups.js'),{window,document:{body,createElement:tag=>new Node(tag)}});
 const active=()=>body.children.at(-1);
 return {api:window.P4FBoardPopups,body,active};
}
test('shared confirmation resolves explicit action, cancel, and escape without orphan dialogs',async()=>{
 const {api,body,active}=environment();
 let answer=api.confirm({title:'Clear page?',message:'You can undo this.',action:'Clear page'});
 let d=active();assert.ok(d.attributes['aria-labelledby']);assert.equal(d.open,true);
 assert.equal(await api.confirm({title:'Duplicate request'}),false);assert.equal(body.children.length,1);
 d.children[1].children.at(-1).children[1].onclick();assert.equal(await answer,true);assert.equal(body.children.length,0);
 answer=api.confirm({title:'Delete page?'});active().children[1].children.at(-1).children[0].onclick();assert.equal(await answer,false);
 answer=api.confirm({title:'Delete page?'});active().close();assert.equal(await answer,false);assert.equal(body.children.length,0);
});
test('themed text input rejects blank input and returns submitted text',async()=>{
 const {api,active,body}=environment(),answer=api.text({title:'Text or equation',label:'Text',multiline:true});
 const d=active(),form=d.children[1],input=form.children[0].children[0];
 assert.equal(input.tagName,'TEXTAREA');assert.equal(input.required,true);assert.equal(input.focused,true);
 input.value='   ';form.onsubmit({preventDefault(){}});assert.equal(d.open,true);
 input.value='F = ma';form.onsubmit({preventDefault(){}});assert.equal(await answer,'F = ma');assert.equal(body.children.length,0);
});
test('all Smart Board dialogs share the violet theme and native prompts are replaced',()=>{
 const html=read('smart-board.html'),css=read('smart-board-popups.css');
 assert.ok(html.indexOf('smart-board-popups.js')<html.indexOf('c.onpointerdown'));
 assert.ok(html.indexOf('smart-board-popups.css')>html.indexOf('smart-board-books.css'));
 for(const cls of ['next-head','visualHead','studioDialogHead','libHead','sketchHeading','sb-popup-head','sb-decision','sb-popup-menu','sb-object-panel'])assert.ok(css.includes(cls),cls);
 assert.match(css,/#6d28d9/);assert.match(css,/#4c1d95/);assert.match(css,/100dvh/);
 for(const file of ['smart-board.html','smart-board-layout.js','smart-board-object-tools.js','smart-board-studio.js','smart-board-next.js','smart-board-visual-tools.js','smart-board-files-dictionary.js'])assert.doesNotMatch(read(file),/(?<![\w.])(?:prompt|confirm|alert)\(/,file);
 assert.doesNotMatch(css,/#sb-notes|\.sb-notes-panel/);
});
