const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {projectile,wave,dayKey,curriculum,challenges}=require('../homepage.js');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
test('ideal projectile equations and boundary values',()=>{
 const m=projectile(45,20);assert.equal(m.range.toFixed(1),'40.8');assert.equal(m.height.toFixed(1),'10.2');
 for(const a of [15,45,75])for(const v of [5,20,30]){const x=projectile(a,v);assert.ok(x.range>0&&x.range<=100&&x.height>0&&x.height<=50);assert.ok(Math.abs(x.vy*x.time-4.9*x.time*x.time)<1e-9)}
});
test('sound wavelength and period',()=>{assert.equal(wave(250,3).wavelength,1.36);assert.equal(wave(500,5).period,2);assert.ok(wave(100,1).wavelength>wave(500,1).wavelength)});
test('curriculum restricts preview to verified class and topic listings',()=>{assert.deepEqual(Object.keys(curriculum.cbse),['6','7','8','9','10','11','12']);assert.deepEqual(Object.keys(curriculum['iit-foundation']),['6','7','8','9','10']);assert.ok(curriculum['iit-foundation']['6'].includes('Prime Time'));assert.ok(curriculum['iit-foundation']['9'].includes('Motion in a Plane'));for(const board of Object.values(curriculum))for(const chapters of Object.values(board)){assert.ok(chapters.length);assert.equal(new Set(chapters).size,chapters.length)}});
test('daily questions rotate by Indian calendar date and have valid answers',()=>{assert.equal(dayKey(new Date('2026-12-24T18:30:00Z')),dayKey(new Date('2026-12-25T00:00:00Z')));assert.equal(dayKey(new Date('2026-12-24T18:29:59Z'))+1,dayKey(new Date('2026-12-24T18:30:00Z')));for(const q of challenges){assert.equal(q.a.length,4);assert.ok(q.correct>=0&&q.correct<4);assert.ok(q.why)}});
test('homepage maintains existing auth entry points and optional intro',()=>{for(const id of ['p4fHomeSignIn','p4fStartExploring','p4fHomeAccount','p4fAuthOverlay','p4fAuthForm','p4fModalGoogle','p4fForgotPassword','p4f-home-firebase','homeLabCanvas','homeGrade','homeChapter','homeAnswers'])assert.equal([...html.matchAll(new RegExp('id="'+id+'"','g'))].length,1,id);assert.match(html,/<div id="physicsIntro" hidden/);assert.match(html,/data-register-role="teacher"/);assert.match(html,/data-register-role="school"/);assert.match(html,/src="\/homepage.js/);assert.match(html,/href="\/homepage.css/)});
