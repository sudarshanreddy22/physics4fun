const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const paper=require('../smart-board-background-core.js'),books=require('../smart-board-books-core.js');
test('legacy patterns migrate to white paper, while coloured graph and dotted sheets remain independent',()=>{
 assert.deepEqual(paper.resolve({bg:'Grid'}),{name:'White',color:'#ffffff',pattern:'Grid'});
 assert.deepEqual(paper.resolve({bg:'Green',pattern:'Graph'}),{name:'Green',color:'#174c38',pattern:'Graph'});
 assert.deepEqual(paper.paperForNewPage({bg:'Green',pattern:'Dots'}),{bg:'Green',pattern:'Dots'});
 assert.equal(books.newPage('Page 2','Green','Graph').pattern,'Graph');
});
test('custom background is scoped to first page or all existing and future pages',()=>{
 const pages=[{bg:'Black'},{bg:'Green'}],board={pages,backgroundImage:'data:image/jpeg;base64,abc',backgroundImageScope:'first'};
 assert.equal(paper.imageFor(board,pages[0]),board.backgroundImage);assert.equal(paper.imageFor(board,pages[1]),'');
 board.backgroundImageScope='all';assert.equal(paper.imageFor(board,pages[1]),board.backgroundImage);
 pages.push({bg:'Ivory'});assert.equal(paper.imageFor(board,pages[2]),board.backgroundImage);
});
test('graph uses two line weights and dotted paper draws individual dots',()=>{
 let strokes=0,dots=0;
 const g={save(){},restore(){},beginPath(){},moveTo(){},lineTo(){},stroke(){strokes++},arc(){dots++},fill(){}};
 paper.paintPattern(g,paper.resolve({bg:'Green',pattern:'Graph'}),0,0,100,100);assert.equal(strokes,2);
 paper.paintPattern(g,paper.resolve({bg:'Green',pattern:'Dots'}),0,0,50,50);assert.equal(dots,9);
});
test('text entry is non-modal and empty cancellation restores pen',()=>{
 const html=fs.readFileSync('smart-board.html','utf8'),editor=html.slice(html.indexOf('let boardTextEditor'),html.indexOf('function point(e)'));
 assert.match(editor,/editor\.className='sb-inline-text'/);assert.match(editor,/if\(tool==='text'\)choose\('pen'\)/);
 assert.match(editor,/add\.disabled=!field\.value\.trim\(\)/);assert.doesNotMatch(editor,/showModal|P4FBoardPopups\.text/);
});
