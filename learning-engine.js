
/* ══════ STATE ══════ */
let CUR = { gradeId:null, grade:null, chapter:null, slug:null, hasPyq:false, section:'notes' };

/* ══ Convert plain-text math written with Unicode symbols (as used in the question-data
   files, e.g. "√(8² + 6²)", "10√2", "π/2") into LaTeX MathJax can typeset properly:
   - a radical that spans the WHOLE expression under it (not just a lone √ glyph)
   - a real stacked fraction instead of a flat "a/b"
   Only digit/π/θ numerators over digit denominators are converted, so unit-style
   slashes like "km/h", "m/s", "and/or" are left untouched (their denominator has letters). ══ */
function mathify(str) {
  if (str === undefined || str === null) return str;
  str = String(str);
  const protectedParts = [];
  str = str.replace(/<svg\b[\s\S]*?<\/svg>|\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]|<[^>]+>/gi, part => {
    protectedParts.push(part);
    return '\uE000' + (protectedParts.length - 1) + '\uE001';
  });
  const supMap = {'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁺':'+','⁻':'-'};
  const supToCaret = s => s.replace(/([0-9a-zA-Zπθ)\]])([⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+)/g,
    (m, base, sup) => `${base}^{${sup.split('').map(c=>supMap[c]||c).join('')}}`);
  // √(...) — one level of nested parentheses supported, e.g. √(8² + 6²)
  str = str.replace(/√\(((?:[^()]|\([^()]*\))*)\)/g, (m, inner) => `\\(\\sqrt{${supToCaret(inner)}}\\)`);
  // √ followed by a bare atom (digits/letters/π/θ, optional unicode superscript), e.g. 10√2
  str = str.replace(/√([0-9a-zA-Zπθ]+[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]*)/g, (m, atom) => `\\(\\sqrt{${supToCaret(atom)}}\\)`);
  // simple numeric/Greek fractions like 3/4, π/2 — denominator must be digits (excludes km/h, m/s, and/or, his/her)
  str = str.replace(/(^|[^a-zA-Z0-9])([0-9]+|[πθ])\/([0-9]+)(?![a-zA-Z0-9])/g,
    (m, pre, n, d) => `${pre}\\(\\frac{${n}}{${d}}\\)`);
  return str.replace(/\uE000(\d+)\uE001/g, (_, i) => protectedParts[Number(i)]);
}

/* ══ Pick a 1x4 / 2x2 / 4x1 option layout based on how long the option text is,
   so short options sit compactly and long ones each get their own full line. ══ */
function optionsLayoutClass(options) {
  const vals = Object.values(options || {}).map(v => String(v).replace(/\s+/g,' ').trim());
  const maxLen = vals.reduce((m,v) => Math.max(m, v.length), 0);
  if (maxLen <= 10) return 'opts-row4';
  if (maxLen <= 24) return 'opts-grid2';
  return 'opts-col1';
}

/* ══════ PYQ TYPES ══════ */
const PYQ_TYPES = [
  {id:'mcq',  file:'msq.js',   varName:'mcqData',      label:'Objective'},
  {id:'ar',   file:'ar.js',    varName:'arData',        label:'A&R'},
  {id:'one',  file:'one.js',   varName:'oneMarkData',   label:'1 Mark'},
  {id:'two',  file:'two.js',   varName:'twoMarkData',   label:'2 Marks'},
  {id:'three',file:'three.js', varName:'threeMarkData', label:'3 Marks'},
  {id:'four', file:'four.js',  varName:'fourMarkData',  label:'4 Marks'},
  {id:'five', file:'five.js',  varName:'fiveMarkData',  label:'5 Marks'},
];

/* ══════ SCRIPT LOADER ══════ */
const _resourcePromises = new Map();
function loadScript(url) {
  if (_resourcePromises.has(url)) return _resourcePromises.get(url);
  const promise = new Promise(resolve => {
    const existing = [...document.scripts].find(s => s.dataset.src === url);
    if (existing && existing.dataset.loaded === 'true') { resolve(true); return; }
    if (existing) existing.remove();
    const s = document.createElement('script');
    s.dataset.src = url;
    s.src = url;
    s.async = true;
    s.onload = () => { s.dataset.loaded = 'true'; resolve(true); };
    s.onerror = () => { s.remove(); _resourcePromises.delete(url); console.warn('Missing chapter resource:', url); resolve(false); };
    document.head.appendChild(s);
  });
  _resourcePromises.set(url, promise);
  return promise;
}

/* ══════ BOARD TOGGLE ══════ */
function toggleBoard(boardId, el) {
 if(window.p4fCurriculumScope&&boardId!==window.p4fCurriculumScope.board)return;
  const content = document.getElementById(boardId);
  const arrow = el.querySelector('.board-arrow');
  const isOpen = content.style.display !== 'none';
  
  document.querySelectorAll('.board-content').forEach(b => {
    if (b.id !== boardId) b.style.display = 'none';
  });
  document.querySelectorAll('.board-header').forEach(h => {
    if (h !== el) {
      const arr = h.querySelector('.board-arrow');
      if (arr) arr.textContent = '▶';
    }
  });
  
  if (isOpen) {
    content.style.display = 'none';
    arrow.textContent = '▶';
  } else {
    content.style.display = 'block';
    arrow.textContent = '▼';
  }
}

/* ══════ SIDEBAR ══════ */
function toggleGrade(id, row) {
 if(window.p4fCurriculumScope&&id!==window.p4fCurriculumScope.grade)return;
  const list = document.getElementById(id), open = list.classList.contains('open');
  /* Keep ancestor chapter-lists/rows open when toggling a NESTED list (e.g. Institute > Grade),
     otherwise closing all lists globally also hides the parent that contains the clicked row. */
  const keepLists = new Set(), keepRows = new Set();
  let anc = list.parentElement ? list.parentElement.closest('.chapter-list') : null;
  while (anc) {
    keepLists.add(anc);
    const prevRow = anc.previousElementSibling;
    if (prevRow && prevRow.classList.contains('grade-row')) keepRows.add(prevRow);
    anc = anc.parentElement ? anc.parentElement.closest('.chapter-list') : null;
  }
  document.querySelectorAll('.chapter-list').forEach(x => { if (!keepLists.has(x)) x.classList.remove('open'); });
  document.querySelectorAll('.grade-row').forEach(x => { if (!keepRows.has(x)) x.classList.remove('open'); });
  if (!open) { 
    list.classList.add('open'); 
    row.classList.add('open'); 
    CUR.grade = id;
    updateSectionVisibility();
  }
}

function toggleSidebar() { document.getElementById('sidebar').classList.toggle('hide'); }

/* ══════ CHAPTER SELECT ══════ */
function selectChapter(name, grade, icon, el, hasPyq, slug) {
  pauseObjectivePrimeLabs();
 const scope=window.p4fCurriculumScope;if(scope&&(el.closest('.chapter-list')?.id!==scope.grade||el.closest('.board-content')?.id!==scope.board))return;
  document.querySelectorAll('.ch-item').forEach(i => i.classList.remove('active'));
  el.classList.add('active');
  // CUR.grade is already set by toggleGrade() which uses the full ID (e.g., 'cbse-g10')
  CUR.chapter = name;
  CUR.slug = slug;
  CUR.hasPyq = hasPyq;
  CUR.section = 'notes';

  document.getElementById('bc-grade').textContent = 'Class ' + grade;
  document.getElementById('bc-chapter').textContent = icon + ' ' + name.replace(/&amp;/g,'&');
  document.getElementById('breadcrumb').classList.add('visible');
  document.getElementById('welcome').style.display = 'none';
  document.getElementById('sectionBar').classList.add('visible');

  updateSectionVisibility();

  if (isIITFoundation()) {
    CALCULUS_EXAMPLE_TAB = 'illustrations-1';
    COMP.exam = null; COMP.sub = null;      // reset Competitive Exams selection for the new chapter
    IITOTH.worksheetIdx = 0; IITOTH.level = 'core'; // reset Others (Worksheets) selection for the new chapter
    switchSection('notes', document.getElementById('btn-iit-notes'));
  } else {
    switchSection('notes', document.getElementById('btn-notes'));
  }
  document.getElementById('content').scrollTop = 0;

  // Mobile: auto-close sidebar
  if (window.innerWidth <= 640) document.getElementById('sidebar').classList.add('hide');
}

/* ══════ SECTION SWITCH ══════ */

/* Control visibility of PYQs and Objective based on board-grade */
const PYQ_GRADES = ['cbse-g10', 'cbse-g12', 'ap-g10', 'ap-inter-1', 'ap-inter-2'];

const NON_IIT_SECTION_BTN_IDS = ['btn-notes','btn-pyq','btn-desc','btn-objective','btn-runthrough','btn-ppt','btn-flash','btn-sim','btn-games','btn-mind','btn-gloss'];
const IIT_SECTION_BTN_IDS = ['btn-iit-notes','btn-iit-ppt','btn-iit-playlearn','btn-iit-compexams','btn-iit-examples','btn-iit-formulas','btn-iit-worksheets','btn-iit-practice'];

// Use the established practice-test renderer for CBSE Grade 6 chapters with mock sets.
function hasCbseGrade6MotionMock() { return CUR.grade === 'cbse-g6' && ['ch2','prime-time'].includes(CUR.slug); }

function updateSectionVisibility() {
  const downloadsBtn = document.getElementById('downloadsBtn');
  if (downloadsBtn) downloadsBtn.style.display = isIITFoundation() ? 'none' : 'flex';

  const globalToggle = document.getElementById('globalViewToggle');

  if (isIITFoundation()) {
    // IIT Foundation: hide Notes/PYQs/Descriptive/PPTs/Simulations/Flashcards/MindMap/Glossary,
    // show only Notes/PPTs/Competitive Exams/Examples/Worksheets + global view toggle
    NON_IIT_SECTION_BTN_IDS.forEach(id => { const b = document.getElementById(id); if (b) b.style.display = 'none'; });
    IIT_SECTION_BTN_IDS.forEach(id => { const b = document.getElementById(id); if (b) b.style.display = 'flex'; });
    const practiceBtn=document.getElementById('btn-iit-practice'); if(practiceBtn)practiceBtn.style.display='flex';
    if (globalToggle) globalToggle.style.display = 'flex';
    return;
  }

  if (globalToggle) globalToggle.style.display = 'none';
  IIT_SECTION_BTN_IDS.forEach(id => { const b = document.getElementById(id); if (b) b.style.display = 'none'; });
  const cbsePracticeBtn = document.getElementById('btn-iit-practice');
  if (cbsePracticeBtn && hasCbseGrade6MotionMock()) cbsePracticeBtn.style.display = 'flex';

  const mcqBtn = document.getElementById('btn-objective');
  const pyqBtn = document.getElementById('btn-pyq');
  const mcqPanel = document.getElementById('panel-objective');
  const pyqPanel = document.getElementById('panel-pyq');

  ['btn-notes','btn-desc','btn-ppt','btn-flash','btn-sim','btn-games','btn-mind','btn-gloss'].forEach(id => {
    const b = document.getElementById(id); if (b) b.style.display = 'flex';
  });
  const runBtn=document.getElementById('btn-runthrough');
  if(runBtn) runBtn.style.display=isCISCECambridge()?'flex':'none';
  configurePlayLearnForBoard();

  if (!mcqBtn || !pyqBtn) return;

  const isPyqGrade = PYQ_GRADES.includes(CUR.grade);
  
  // PYQs available only for specific grades
  pyqBtn.style.display = isPyqGrade ? 'flex' : 'none';
  
  // For PYQ grades, hide the separate Objective section (as Objective are inside PYQs)
  // For all other grades, show only the Objective section
  mcqBtn.style.display = isPyqGrade ? 'none' : 'flex';

  // If we are on a section that just got hidden, switch to notes
  if (isPyqGrade && mcqPanel && mcqPanel.style.display !== 'none') {
    switchSection('notes', document.getElementById('btn-notes'));
  } else if (!isPyqGrade && pyqPanel && pyqPanel.style.display !== 'none') {
    switchSection('notes', document.getElementById('btn-notes'));
  }
}

function switchSection(type, el, sub) {
  if (CUR.section === 'objective') pauseObjectivePrimeLabs();
  CUR.section = type;
  if (type === 'objective' && isIITFoundation()) CUR.iitTab = sub || 'mcq';
  document.querySelectorAll('.sec-btn').forEach(b => b.classList.remove('active'));
  if (el) el.classList.add('active');
  ['notes','desc','objective','runthrough','playlearn','mock','ppt','flash','gloss','mind','sim','games','pyq','iitcomp','iitexamples','iitformulas','iitoth'].forEach(p => {
    const panel = document.getElementById('panel-'+p);
    if (panel) panel.style.display = 'none';
  });
  
  document.getElementById('pyq-tabbar').classList.toggle('visible', type === 'pyq');
  document.getElementById('desc-tabbar').classList.toggle('visible', type === 'desc');
  document.getElementById('obj-tabbar').classList.toggle('visible', type === 'objective');
  document.getElementById('runthrough-tabbar').classList.toggle('visible', type === 'runthrough' && isCISCECambridge());
  document.getElementById('playlearn-tabbar').classList.toggle('visible', type === 'playlearn' && (isCBSEorCISCE() || isIITFoundation()));
  setTimeout(placeCISCETools,0);
  if(type==='desc' || type==='objective') configureCISCESubsections();
  if(type==='desc' && isCISCECambridge()) setTimeout(()=>{configureCISCESubsections(); const t=document.querySelector('#desc-tabbar .t-two'); if(t && !document.querySelector('#desc-tabbar .pyq-tab.active')) showDescSec('2marks',t);},50);
  const _dvt=document.getElementById('descViewToggle'), _ovt=document.getElementById('objViewToggle');
  if(_dvt) _dvt.style.display=(type==='desc'&&isCisceObjGrade())?'flex':'none';
  if(_ovt) _ovt.style.display=(type==='objective'&&isCisceObjGrade())?'flex':'none';

  updateGlobalToggleAvailability(type);
  
  const panel = document.getElementById('panel-'+type);
  if (panel) panel.style.display = 'block';

  switch(type) {
    case 'notes': loadNotes(); break;
    case 'desc':
      // loadDesc() finishes loading descriptive.js before it activates the first tab.
      loadDesc();
      break;
    case 'objective': loadObjective(); break;
    case 'runthrough': loadRunThrough(); break;
    case 'playlearn': loadPlayLearn(); break;
    case 'gloss': loadGlossary(); break;
    case 'mind':  loadMindMap(); break;
    case 'mock':  loadMock(); break;
    case 'ppt':   loadPPT(); break;
    case 'flash': loadFlash(); break;
    case 'sim':   loadSim(); break;
    case 'games': loadGames(); break;
    case 'pyq':
      if (CUR.hasPyq) loadPYQ();
      else renderNoPYQ();
      showPyqSec('mcq', document.querySelector('.pyq-tab.t-mcq'));
      break;
    case 'iitcomp': renderCompExamsView(); break;
    case 'iitexamples': renderIITExamplesView(); break;
    case 'iitformulas': renderIITFormulasView(); break;
    case 'iitoth':  renderIITOthersView(); break;
  }
  document.getElementById('content').scrollTop = 0;
}

/* ══════ NOTES ══════ */
const GRADE_ID_MAP = {
  'cbse-g6':['cbse','6'], 'cbse-g7':['cbse','7'], 'cbse-g8':['cbse','8'], 'cbse-g9':['cbse','9'],
  'cbse-g10':['cbse','10'], 'cbse-g11':['cbse','11'], 'cbse-g12':['cbse','12'],
  'ap-g6':['ap-state','6'], 'ap-g7':['ap-state','7'], 'ap-g8':['ap-state','8'], 'ap-g9':['ap-state','9'], 'ap-g10':['ap-state','10'],
  'ap-inter-1':['ap-inter','11'], 'ap-inter-2':['ap-inter','12'],
  'cisce-g6':['cisce','6'], 'cisce-g7':['cisce','7'], 'cisce-g8':['cisce','8'],
  'iit-f-g6':['iit-foundation','6'], 'iit-f-g7':['iit-foundation','7'], 'iit-f-g8':['iit-foundation','8'],
  'iit-f-g9':['iit-foundation','9'], 'iit-f-g10':['iit-foundation','10']
};
function isIITFoundation() { return !!(CUR.grade && CUR.grade.indexOf('iit-f-') === 0); }

function isCBSEBoard(){ return /^cbse-g(?:6|7|8|9|10|11|12)$/.test(CUR.grade||''); }
function isCBSEorCISCE(){ return isCBSEBoard() || isCISCECambridge(); }

function configurePlayLearnForBoard(){
  const grouped=isCBSEorCISCE();
  const flash=document.getElementById('btn-flash');
  const sim=document.getElementById('btn-sim');
  const games=document.getElementById('btn-games'); // existing Play & Learn button
  if(flash) flash.style.display=grouped?'none':'flex';
  if(sim) sim.style.display=grouped?'none':'flex';
  if(games){
    games.style.display='flex';
    games.onclick=function(){ switchSection(grouped?'playlearn':'games',this); };
  }
}
function isCISCECambridge(){
  return /^(cisce|cambridge)-g[6-8]$/.test(CUR.grade||'');
}
function configureCISCESubsections(){
  if(!isCISCECambridge()) return;
  const dbar=document.getElementById('desc-tabbar');
  if(dbar){
    [...dbar.querySelectorAll('.pyq-tab')].forEach(tab=>{
      const txt=tab.textContent.replace(/[^A-Za-z]/g,'').toLowerCase();
      if(tab.classList.contains('t-all') || txt==='all') tab.remove();
    });
    const twoTab=dbar.querySelector('.t-two');
    const threeTab=dbar.querySelector('.t-three');
    const caseTab=dbar.querySelector('.t-case');
    [twoTab,threeTab,caseTab].forEach(x=>{if(x)dbar.appendChild(x);});
    /* CISCE exact order: 2 Marks > 3 Marks > Case-Based */
    if(twoTab) dbar.insertBefore(twoTab,dbar.firstChild);
    if(threeTab) dbar.insertBefore(threeTab,twoTab.nextSibling);
    if(caseTab) dbar.insertBefore(caseTab,threeTab.nextSibling);
  }
  const obar=document.getElementById('obj-tabbar');
  if(obar){
    [...obar.querySelectorAll('.pyq-tab')].forEach(tab=>{
      const txt=tab.textContent.replace(/[^A-Za-z]/g,'').toLowerCase();
      if(tab.classList.contains('t-all') || txt==='all') tab.remove();
    });
  }
}

function isCisceObjGrade() {
  const g = CUR.grade||'';
  return /^(cisce|cambridge)-g[6-8]$/.test(g) || /^cbse-g[6-9]$/.test(g);
}
function isDescNoAllGrade() {
  const g = CUR.grade||'';
  return /^(cisce|cambridge)-g[6-8]$/.test(g) || /^cbse-g[6-9]$/.test(g) || g==='cbse-g11';
}

/* ── Desc/Obj view-mode state (mirrors PYQ_VIEW pattern) ── */
const DESC_VIEW = { mode:'practice', index:{}, tab:'all' };
const OBJ_VIEW  = { mode:'practice', index:{}, tab:'mcq' };

const DESC_PT = { all:'pt-dall', '2marks':'pt-d2m', '3marks':'pt-d3m', case:'pt-dcase', revise:'pt-drevise' };
const OBJ_PT  = { mcq:'pt-omcq', tof:'pt-otof', fib:'pt-ofib', match:'pt-omatch' };

const DESC_SV_COLOR = {all:'var(--col-desc)','2marks':'var(--desc-two)','3marks':'var(--desc-three)',case:'var(--desc-case)',revise:'var(--desc-revise)'};
function descPaletteHTML(tabId, count) { return ''; }
function descNavHTML(tabId) {
  const c = DESC_SV_COLOR[tabId]||'var(--col-desc)';
  return `<div class="iit-practice-nav iit-practice-nav-combined sv-nav-row" id="descNav-${tabId}" style="--qc:${c};--sv-c:${c};">
    <button class="iit-nav-btn iit-nav-accent" id="descPrev-${tabId}" onclick="descJump('${tabId}',(DESC_VIEW.index['${tabId}']||0)-1)">◀ Previous</button>
    <button class="iit-nav-btn iit-nav-accent" id="descNext-${tabId}" onclick="descJump('${tabId}',(DESC_VIEW.index['${tabId}']||0)+1)">Next ▶</button>
    <div class="sv-circles iit-palette" id="descCircles-${tabId}"></div>
    <span class="sv-progress iit-nav-progress" id="descProg-${tabId}"></span>
  </div>`;
}
const OBJ_SV_COLOR = {mcq:'var(--pyq-mcq)',tof:'var(--pyq-two)',fib:'var(--pyq-three)',match:'var(--pyq-four)'};
function objPaletteHTML(tabId, count) { return ''; }
function objNavHTML(tabId) {
  const c = OBJ_SV_COLOR[tabId]||'var(--pyq-mcq)';
  return `<div class="iit-practice-nav iit-practice-nav-combined sv-nav-row" id="objNav-${tabId}" style="--qc:${c};--sv-c:${c};">
    <button class="iit-nav-btn iit-nav-accent" id="objPrev-${tabId}" onclick="objJump('${tabId}',(OBJ_VIEW.index['${tabId}']||0)-1)">◀ Previous</button>
    <button class="iit-nav-btn iit-nav-accent" id="objNext-${tabId}" onclick="objJump('${tabId}',(OBJ_VIEW.index['${tabId}']||0)+1)">Next ▶</button>
    <div class="sv-circles iit-palette" id="objCircles-${tabId}"></div>
    <span class="sv-progress iit-nav-progress" id="objProg-${tabId}"></span>
  </div>`;
}
function applyDescViewMode(sec) {
  if (!sec) return;
  const tabId = sec.id.replace('desc-','');
  const cards = sec.querySelectorAll('[data-desc-id]');
  if (!cards.length) return;
  const total = cards.length;
  let idx = DESC_VIEW.index[tabId]||0;
  if (idx>=total) idx=total-1; if(idx<0) idx=0;
  DESC_VIEW.index[tabId]=idx;
  const isPractice = DESC_VIEW.mode==='practice';
  cards.forEach((c,i)=>{ c.style.display=(!isPractice||i===idx)?'':'none'; });
  const nav=document.getElementById('descNav-'+tabId);
  if(nav){
    nav.classList.toggle('visible',isPractice);
    if(isPractice){
      const cc=document.getElementById('descCircles-'+tabId);
      if(cc && cc.children.length!==total){
        cc.innerHTML=Array.from({length:total},(_,i)=>`<div class="sv-circle${i===idx?' current':''}" onclick="descGoTo('${tabId}',${i})">${i+1}</div>`).join('');
      } else if(cc){
        cc.querySelectorAll('.sv-circle').forEach((el,i)=>el.classList.toggle('current',i===idx));
        const cur=cc.children[idx]; if(cur) cur.scrollIntoView({block:'nearest',inline:'center'});
      }
    }
    const prog=document.getElementById('descProg-'+tabId);
    if(prog) prog.textContent=(idx+1)+' / '+total;
    const pb=document.getElementById('descPrev-'+tabId),nb=document.getElementById('descNext-'+tabId);
    if(pb) pb.disabled=idx===0; if(nb) nb.disabled=idx===total-1;
  }
}
function descJump(tabId, idx) {
  const sec=document.getElementById('desc-'+tabId); if(!sec) return;
  const total=sec.querySelectorAll('[data-desc-id]').length;
  if(idx<0||idx>=total) return;
  DESC_VIEW.index[tabId]=idx; applyDescViewMode(sec);
}
function descGoTo(tabId,idx){ DESC_VIEW.index[tabId]=idx; applyDescViewMode(document.getElementById('desc-'+tabId)); }
function setDescViewMode(mode){
  DESC_VIEW.mode=mode;
  const lb=document.getElementById('descListBtn'),sb=document.getElementById('descSingleBtn');
  if(lb) lb.classList.toggle('active',mode==='list');
  if(sb) sb.classList.toggle('active',mode==='practice');
  document.querySelectorAll('.desc-section').forEach(applyDescViewMode);
}
function pauseObjectivePrimeLabs() {
  document.querySelectorAll('#objective-content-wrap .p4f-prime-lab').forEach(lab=>window.P4FPrimeTimeLab?.unmount(lab));
}
function syncObjectivePrimeLab(card, open) {
  const lab=card?.querySelector('.p4f-prime-lab');
  if (!lab || !window.P4FPrimeTimeLab) return;
  if (open) window.P4FPrimeTimeLab.mount(lab);
  else window.P4FPrimeTimeLab.unmount(lab);
}
function applyObjViewMode(sec) {
  if (!sec) return;
  const tabId = sec.id.replace('obj-','');
  const cards = sec.querySelectorAll('.mcq-card');
  if (!cards.length) return;
  const total=cards.length;
  let idx=OBJ_VIEW.index[tabId]||0;
  if(idx>=total) idx=total-1; if(idx<0) idx=0;
  OBJ_VIEW.index[tabId]=idx;
  const isPractice=OBJ_VIEW.mode==='practice';
  cards.forEach((c,i)=>{ const visible=!isPractice||i===idx; c.style.display=visible?'':'none'; syncObjectivePrimeLab(c,visible && c.querySelector('.explanation')?.style.display==='block' && sec.style.display!=='none'); });
  const nav=document.getElementById('objNav-'+tabId);
  if(nav){
    nav.classList.toggle('visible',isPractice);
    if(isPractice){
      const cc=document.getElementById('objCircles-'+tabId);
      if(cc && cc.children.length!==total){
        cc.innerHTML=Array.from({length:total},(_,i)=>`<div class="sv-circle${i===idx?' current':''}" onclick="objGoTo('${tabId}',${i})">${i+1}</div>`).join('');
      } else if(cc){
        cc.querySelectorAll('.sv-circle').forEach((el,i)=>el.classList.toggle('current',i===idx));
        const cur=cc.children[idx]; if(cur) cur.scrollIntoView({block:'nearest',inline:'center'});
      }
    }
    const prog=document.getElementById('objProg-'+tabId);
    if(prog) prog.textContent=(idx+1)+' / '+total;
    const pb=document.getElementById('objPrev-'+tabId),nb=document.getElementById('objNext-'+tabId);
    if(pb) pb.disabled=idx===0; if(nb) nb.disabled=idx===total-1;
  }
}
function objJump(tabId,idx){
  const sec=document.getElementById('obj-'+tabId); if(!sec) return;
  const total=sec.querySelectorAll('.mcq-card').length;
  if(idx<0||idx>=total) return;
  OBJ_VIEW.index[tabId]=idx; applyObjViewMode(sec);
}
function objGoTo(tabId,idx){ OBJ_VIEW.index[tabId]=idx; applyObjViewMode(document.getElementById('obj-'+tabId)); }
function setObjViewMode(mode){
  OBJ_VIEW.mode=mode;
  const lb=document.getElementById('objListBtn'),sb=document.getElementById('objSingleBtn');
  if(lb) lb.classList.toggle('active',mode==='list');
  if(sb) sb.classList.toggle('active',mode==='practice');
  document.querySelectorAll('.obj-section').forEach(applyObjViewMode);
}
function toggleAllObjAnswers(){
  const answers=document.querySelectorAll('#objective-content-wrap .explanation');
  const allOpen=Array.from(answers).every(a=>a.style.display!=='none');
  answers.forEach(a=>{a.style.setProperty('display',allOpen?'none':'block','important'); const card=a.closest('.mcq-card'); if(card) syncObjectivePrimeLab(card,!allOpen&&card.style.display!=='none'&&card.closest('.obj-section')?.style.display!=='none');});
  const btn=document.getElementById('objShowAnsBtn');
  if(btn) btn.classList.toggle('active',!allOpen);
}
function adjustQFontSize(panelId,key,delta){
  const QFS_MAP=window._QFS||(window._QFS={});
  const isGrade9CBSE = (CUR.grade === 'cbse-g9' && (panelId === 'panel-objective' || panelId === 'panel-desc'));
  const maxScale = isGrade9CBSE ? 1.8 : 1.4;
  QFS_MAP[key]=Math.min(maxScale,Math.max(0.8,+((QFS_MAP[key]||1)+delta).toFixed(2)));
  const el=document.getElementById(panelId);
  if(el) el.style.setProperty('--qfs',QFS_MAP[key]);
}
function adjustActiveIITFont(delta){
  const target=activeIITQuestionPanel();
  if(target) adjustQFontSize(target.panel,target.key,delta);
}
function toggleActiveIITFullscreen(){
  const target=activeIITQuestionPanel();
  if(target) toggleFullscreen(target.panel);
}
/* File per IIT Foundation tab; all populate window.objectiveData when loaded */
const IIT_TAB_FILES = {
  mcq:'objective.js', numericals:'numericals.js', jeemain:'jeemain.js',
  jeeadvanced:'jeeadvanced.js', neet:'neet.js', apeapcet:'apeapcet.js', tseapcet:'tseapcet.js'
};
function parseGradeId(gradeId) {
  return GRADE_ID_MAP[gradeId] || ['cbse', '6'];
}

let lastNotes, notesRequest=0;
async function loadNotes() {
  const request=++notesRequest;
  const wrap = document.getElementById('notes-content-wrap');
  const [board, gradeNum] = parseGradeId(CUR.grade);
  wrap.dataset.notesBoard=board;
  if (!CUR.slug) { renderComingSoon(wrap,'📖','Notes','Notes for this chapter are being prepared. Check back soon!'); return; }
  wrap.innerHTML = spinnerHTML('📖','Loading notes…');
  const url='boards/'+board+'/grade'+gradeNum+'/'+CUR.slug+'/notes.js'+(board==='cbse'&&String(gradeNum)==='6'&&['ch2','prime-time'].includes(CUR.slug)?'?v=20261230.interactive-notes.2':'');
  if(lastNotes?.url!==url){
    window.chapterNotes=undefined;
    const pending=new Promise(resolve=>{
      const script=document.createElement('script');
      script.dataset.note='1';
      script.src=url;
      script.onload=()=>{const data=window.chapterNotes;script.remove();resolve(data)};
      script.onerror=()=>{script.remove();resolve(null)};
      document.head.appendChild(script);
    });
    lastNotes={url,pending};
  }
  const data=await lastNotes.pending;
  if(request!==notesRequest)return;
  if(!data)lastNotes=null;
  window.chapterNotes=data;
  window.chapterNotes ? renderNotes(window.chapterNotes, wrap)
    : renderComingSoon(wrap,'📖','Notes',`Notes could not be loaded for this chapter. Check that <code>boards/${board}/grade${gradeNum}/${CUR.slug}/notes.js</code> exists and defines <code>window.chapterNotes</code>.`);
}


function renderExactHtmlNotes(d, wrap){
  const secs=d.sections||[];
  const tabs=secs.map((s,i)=>
    `<button class="notes-quicknav-btn n-clr${i%8}" data-note-tab="${i}" onclick="jumpExactNote('${s.target}',this)" title="${s.heading}">
      <span class="notes-tab-icon">📌</span><span class="notes-tab-label">${s.heading}</span>
    </button>`
  ).join('');

  wrap.innerHTML=`
    <style>${d.exactStyle||''}</style>
    <div class="notes-sticky-header" id="notesStickyHeader">
      <div class="notes-title">
        <div class="notes-title-main">
          <span class="n-sec-icon" style="width:25px;height:25px;font-size:13px;">${d.icon||'📖'}</span>
          <span class="notes-title-text">${d.title}</span>
          <span class="notes-title-class">Class ${d.grade}</span>
        </div>
        <div class="notes-font-controls">
          <button class="notes-font-btn" title="Decrease Notes font size" onclick="adjustExactNotesScale(-0.05)">A−</button>
          <button class="notes-font-btn" title="Increase Notes font size" onclick="adjustExactNotesScale(0.05)">A+</button>
          <button class="notes-font-btn notes-fs" id="notesFullscreenBtn" aria-label="Fullscreen Notes" title="Enter Fullscreen" onclick="toggleNotesFullscreen()">⛶</button>
        </div>
      </div>
      <div class="notes-quicknav">${tabs}</div>
    </div>
    <div id="exact-notes-stage">${d.rawHtml||''}</div>
  `;

  pinNotesHeader();
  setTimeout(pinNotesHeader,80);
  setTimeout(pinNotesHeader,250);
  setupExactNotesObserver();
  if(window.MathJax?.typesetPromise) MathJax.typesetPromise([wrap]).catch(()=>{});
}
function jumpExactNote(target,btn){
  const el=document.getElementById(target);
  if(!el) return;

  const header=document.getElementById('notesStickyHeader');
  const hh=(header?.offsetHeight||78)+10;
  el.style.scrollMarginTop=hh+'px';
  el.scrollIntoView({behavior:'smooth',block:'start'});

  document.querySelectorAll('.notes-quicknav-btn').forEach(x=>x.classList.remove('active'));
  btn?.classList.add('active');
  btn?.scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'});
}
function adjustExactNotesScale(delta){
  const stage=document.getElementById('exact-notes-stage');
  if(!stage) return;

  let scale=parseFloat(stage.dataset.fontScale||'1');
  scale=Math.max(.80,Math.min(1.30,+(scale+delta).toFixed(2)));
  stage.dataset.fontScale=scale;

  const targets=stage.querySelectorAll(
    '.block .head,.block .body,.block p,.block li,.block td,.block th,'+
    '.callout,.note-box,.rule-pill,.rule-pill em,.figcap,.vibgyor span,'+
    '.sequence div,.qbox,.number-chip,.defect-name-card,.col-title,.row-head,'+
    '.cell,.part-card,.rainbow-seq-head,.conditions-head,.seq-box,.condition-item,'+
    '.atm-app,.tyndall-examples-title,.example-cap,.pres-box,.pres-part,'+
    '.formula,.formula span,.chip,.chip span,.domestic-sub,.domestic-sub h3,'+
    '.wire-card,.wire-card b,.wire-card span,.domestic-note,.domestic-label,'+
    '.rule-card-head,.rule-card-body,.fleming-note,.force-table,.field-compare,'+
    '.thumb-statement,.fleming-statement'
  );

  targets.forEach(el=>{
    if(!el.dataset.heBaseFont){
      const px=parseFloat(getComputedStyle(el).fontSize);
      if(Number.isFinite(px)) el.dataset.heBaseFont=px.toFixed(3);
    }
    const base=parseFloat(el.dataset.heBaseFont||'0');
    if(base>0) el.style.fontSize=(base*scale).toFixed(2)+'px';
  });

  // Recalculate fixed header spacing after text reflow.
  setTimeout(pinNotesHeader,20);
}
function setupExactNotesObserver(){
  const buttons=[...document.querySelectorAll('.notes-quicknav-btn')];
  const secs=buttons.map(b=>document.getElementById((window.chapterNotes.sections[+b.dataset.noteTab]||{}).target)).filter(Boolean);
  if(!secs.length) return;
  const header=document.getElementById('notesStickyHeader');
  const offset=(header?.offsetHeight||80)+10;
  const obs=new IntersectionObserver(entries=>{
    const vis=entries.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top)[0];
    if(!vis) return;
    const idx=secs.indexOf(vis.target);
    buttons.forEach(b=>b.classList.remove('active'));
    if(buttons[idx]) buttons[idx].classList.add('active');
  },{root:null,rootMargin:`-${offset}px 0px -65% 0px`,threshold:[0,.05,.15]});
  secs.forEach(s=>obs.observe(s));
}

function renderInteractiveChapterNotes(d, wrap) {
  const allowed = new Set([
    '/boards/cbse/grade6/ch2/Measurement_of_Length_and_Motion_Interactive_Notes-08.html',
    '/boards/cbse/grade6/prime-time/Prime_Time_Interactive_Notes-02.html'
  ]);
  if(!allowed.has(d?.interactiveHtml)) return false;
  const frame=document.createElement('iframe');
  frame.title=d.title+' — Interactive notes';
  frame.setAttribute('sandbox','allow-scripts');
  frame.setAttribute('referrerpolicy','no-referrer');
  frame.className='p4f-interactive-notes-frame';
  frame.style.cssText='display:block;width:100%;height:100%;border:0;background:transparent';
  frame.src=d.interactiveHtml+'?v=20261230.violet-subtopics1';
  wrap.replaceChildren(frame);
  // The parent learning frame already excludes the dashboard header and footer.
  // Measure its real content box, including any active learning zoom.
  const viewport=wrap.closest?.('#content');
  if(viewport && typeof ResizeObserver==='function'){
    const fit=()=>{
      if(!frame.isConnected){observer.disconnect();return;}
      if(!frame.offsetWidth || !viewport.clientHeight) return;
      const bounds=viewport.getBoundingClientRect();
      const box=frame.getBoundingClientRect();
      const scale=box.width/frame.offsetWidth || 1;
      const height=Math.max(0,Math.floor((bounds.bottom-box.top)/scale));
      const size=height+'px';
      if(frame.style.height!==size)frame.style.height=size;
    };
    const observer=new ResizeObserver(fit);
    observer.observe(viewport);
    observer.observe(frame);
    observer.observe(wrap);
    fit();
  }
  return true;
}

function renderNotes(d, wrap) {
  if(renderInteractiveChapterNotes(d, wrap)) return;
  if(d && d.exactHtmlMode){
    renderExactHtmlNotes(d, wrap);
    return;
  }
  const allSections = d.sections || [];
  const hasVector3 = allSections.some(s=>s.heading==='Vectors-3 — Scalar product');
  if(hasVector3 && !d.vectorPartView){
    const split=allSections.findIndex(s=>s.heading==='Vectors-3 — Scalar product');
    const part=wrap.dataset.vectorNotesPart==='3'?'3':'2';
    const selected={...d,vectorPartView:true,title:'Motion in a Plane — Vectors-'+part,sections:part==='3'?allSections.slice(split):allSections.slice(0,split)};
    renderNotes(selected,wrap);
    const header=wrap.querySelector('#notesStickyHeader');
    const nav=document.createElement('div');
    nav.style.cssText='display:flex;gap:6px;padding:4px 8px';
    ['2','3'].forEach(n=>{
      const b=document.createElement('button');
      b.type='button';b.textContent='Vectors-'+n;
      b.style.cssText='flex:1;padding:6px;border:1px solid #7c3aed;border-radius:8px;background:'+(part===n?'#7c3aed':'transparent')+';color:'+(part===n?'white':'#7c3aed');
      b.setAttribute('aria-pressed',String(part===n));
      b.onclick=()=>{wrap.dataset.vectorNotesPart=n;renderNotes(d,wrap);document.getElementById('content')?.scrollTo({top:0});};
      nav.appendChild(b);
    });
    header.insertBefore(nav,header.querySelector('.notes-quicknav'));
    pinNotesHeader();
    return;
  }
  const secs = allSections;
  const quicknav = secs.length > 1 ? `<div class="notes-quicknav" id="notesQuicknav">${secs.map((s,i)=>`<button class="notes-quicknav-btn n-clr${i%8}${i===0?' active':''}" id="notes-tab-${i}" title="${s.heading}" onclick="scrollToNotesSection(${i})"><span class="notes-tab-icon">${s.icon||'📌'}</span><span class="notes-tab-text">${s.heading}</span></button>`).join('')}</div>` : '';
  wrap.innerHTML = `<div class="notes-sticky-header" id="notesStickyHeader"><div class="notes-title"><div class="notes-title-main"><span class="n-sec-icon" style="width:38px;height:38px;font-size:20px;">${d.icon||'📖'}</span><span class="notes-title-text">${d.title}</span><span class="notes-title-class">Class ${d.grade}</span></div><div class="notes-font-controls" aria-label="Notes controls"><button class="notes-font-btn" title="Decrease notes font size" onclick="adjustNotesFont(-1)">A−</button><button class="notes-font-btn" title="Increase notes font size" onclick="adjustNotesFont(1)">A+</button><button class="notes-font-btn notes-fs" id="notesFullscreenBtn" aria-label="Fullscreen Notes" title="Enter Fullscreen" onclick="toggleNotesFullscreen()">⛶</button></div></div>${quicknav}</div>`
    + secs.map((s,i) =>
      `<div class="notes-section n-b${i%8}" id="notes-sec-${i}"><div class="notes-section-heading"><span class="n-sec-icon n-clr${i%8}">${s.icon||'📌'}</span>${s.heading}</div>${mathify(s.content)}</div>`
    ).join('');
  applyNotesFontSize();
  syncHumanEyeSectionHeadingColours();
  setupNotesSectionTracking();
  pinNotesHeader();
  setTimeout(pinNotesHeader,80);
  setTimeout(pinNotesHeader,260);
  // Trigger MathJax rendering for formulas in notes
  if (window.MathJax && typeof MathJax.typesetPromise === 'function') {
    MathJax.typesetPromise([wrap]).catch(err => console.warn('MathJax typesetting skipped:', err));
  }
}

function pinNotesHeader(){
  const panel=document.getElementById('panel-notes');
  const wrap=document.getElementById('notes-content-wrap');
  const header=document.getElementById('notesStickyHeader');
  if(!panel || !wrap || !header) return;

  const isFs = document.fullscreenElement === panel || document.webkitFullscreenElement === panel;
  const r = panel.getBoundingClientRect();

  header.style.left = (isFs ? 0 : Math.round(r.left)) + 'px';
  header.style.top  = (isFs ? 0 : Math.round(r.top)) + 'px';
  header.style.width = (isFs ? window.innerWidth : Math.round(r.width)) + 'px';

  requestAnimationFrame(()=>{
    const h=header.offsetHeight||0;
    wrap.style.paddingTop=(h+8)+'px';
    wrap.style.setProperty('--notes-fixed-header-height',h+'px');
    document.querySelectorAll('#notes-content-wrap .notes-section').forEach(sec=>{
      sec.style.scrollMarginTop=(h+10)+'px';
    });
  });
}
async function toggleNotesFullscreen(){
  const panel=document.getElementById('panel-notes');
  if(!panel) return;

  try{
    const current=document.fullscreenElement || document.webkitFullscreenElement;
    if(!current){
      if(panel.requestFullscreen){
        await panel.requestFullscreen();
      }else if(panel.webkitRequestFullscreen){
        panel.webkitRequestFullscreen();
      }
    }else{
      if(document.exitFullscreen){
        await document.exitFullscreen();
      }else if(document.webkitExitFullscreen){
        document.webkitExitFullscreen();
      }
    }
  }catch(err){
    console.log('Notes fullscreen error:',err);
  }finally{
    setTimeout(pinNotesHeader,50);
    setTimeout(pinNotesHeader,220);
  }
}

function applyNotesFontSize(){
  const wrap=document.getElementById('notes-content-wrap');
  if(!wrap) return;
  let size=parseFloat(wrap.dataset.notesFontSize||'13.2');
  size=Math.max(11.0,Math.min(16.2,size));
  wrap.dataset.notesFontSize=size.toFixed(1);
  wrap.style.setProperty('--notes-base-size',size.toFixed(1)+'px');
  const v=document.getElementById('notesFontValue');
  if(v) v.textContent=Math.round(size/13.2*100)+'%';
}
function adjustNotesFont(delta){
  const wrap=document.getElementById('notes-content-wrap');
  if(!wrap) return;
  let size=parseFloat(wrap.dataset.notesFontSize||'13.2');
  size=Math.max(11.0,Math.min(16.2,size+delta));
  wrap.dataset.notesFontSize=size.toFixed(1);
  applyNotesFontSize();
  if(window.MathJax?.typesetPromise) MathJax.typesetPromise([wrap]).catch(()=>{});
}
function setActiveNotesTab(i){
  document.querySelectorAll('.notes-quicknav-btn').forEach((b,n)=>b.classList.toggle('active',n===i));
  const tab=document.getElementById('notes-tab-'+i);
  if(tab) tab.scrollIntoView({behavior:'smooth',block:'nearest',inline:'center'});
}
function scrollToNotesSection(i) {
  const el=document.getElementById('notes-sec-'+i);
  const scroller=document.getElementById('content');
  const header=document.getElementById('notesStickyHeader');
  if(!el||!scroller) return;
  setActiveNotesTab(i);
  const sr=scroller.getBoundingClientRect(), er=el.getBoundingClientRect();
  const hh=header?header.offsetHeight:0;
  const target=scroller.scrollTop+(er.top-sr.top)-hh-10;
  scroller.scrollTo({top:Math.max(0,target),behavior:'smooth'});
}

function syncHumanEyeSectionHeadingColours(){
  const map={
    blue:'he-head-blue',
    pink:'he-head-pink',
    green:'he-head-green',
    yellow:'he-head-yellow',
    peach:'he-head-peach'
  };
  document.querySelectorAll('#notes-content-wrap .notes-section').forEach(sec=>{
    const card=sec.querySelector('.he-card');
    const head=sec.querySelector('.notes-section-heading');
    if(!card || !head) return;
    Object.values(map).forEach(c=>head.classList.remove(c));
    for(const key of Object.keys(map)){
      if(card.classList.contains(key)){
        head.classList.add(map[key]);
        break;
      }
    }
  });
}

function setupNotesSectionTracking(){
  const scroller=document.getElementById('content');
  if(!scroller) return;
  if(window._notesScrollHandler) scroller.removeEventListener('scroll',window._notesScrollHandler);
  window._notesScrollHandler=()=>{
    const header=document.getElementById('notesStickyHeader');
    const cutoff=(header?header.getBoundingClientRect().bottom:0)+18;
    const secs=[...document.querySelectorAll('#notes-content-wrap .notes-section')];
    let active=0;
    for(let i=0;i<secs.length;i++){if(secs[i].getBoundingClientRect().top<=cutoff) active=i; else break;}
    document.querySelectorAll('.notes-quicknav-btn').forEach((b,n)=>b.classList.toggle('active',n===active));
  };
  scroller.addEventListener('scroll',window._notesScrollHandler,{passive:true});
}
function toggleNoteQA(el) { el.classList.toggle('open'); }

/* ══════ DESCRIPTIVE ══════ */
/*
 * Descriptive data separation:
 * - window.descriptiveData = regular 2-Marks / 3-Marks / Case-Based data
 * - window.reviseReflectRefineData = dedicated "Revise, Reflect, Refine" data
 * RRR items are explicitly classified as "revise" before marks are checked,
 * so they cannot leak into the 2-Marks or 3-Marks tabs.
 */
async function loadDesc() {
  const wrap = document.getElementById('desc-content-wrap');
  const [board, gradeNum] = parseGradeId(CUR.grade);
  DESC_VIEW.index = {}; DESC_VIEW.mode = p4fQuestionView==='single'?'practice':'list';
  if (!CUR.slug) { renderComingSoon(wrap,'✏️','Descriptive Questions','Questions being prepared.'); return; }

  // Keep the already-existing Descriptive data completely separate.
  window.descriptiveData = undefined;
  window.reviseReflectRefineData = undefined;

  // Additional textbook subsections.
  window.examplesData = undefined;
  window.exampleData = undefined;
  window.pauseAndPonderData = undefined;
  window.pausePonderData = undefined;
  window.questionsData = undefined;
  window.questionData = undefined;
  window.exerciseData = undefined;
  window.exercisesData = undefined;

  document.querySelectorAll('[data-descq]').forEach(s=>s.remove());
  await new Promise(res => {
    const sc = document.createElement('script');
    sc.dataset.descq = '1';
    sc.src = `boards/${board}/grade${gradeNum}/${CUR.slug}/descriptive.js` + (board === 'cbse' && String(gradeNum) === '9' && CUR.slug === 'ch3' ? '?v=20261202-desc-theory-3' : '');
    sc.onload = sc.onerror = res;
    document.head.appendChild(sc);
  });

  const normalDescData = Array.isArray(window.descriptiveData) ? window.descriptiveData : [];
  const workEnergyFallback = board==='cbse' && String(gradeNum)==='9' && CUR.slug==='ch3' ? {"pause":[{"type":"pause","marks":0,"question":"In the previous chapter, a weightlifter is shown holding a barbell steady in her hands (Fig. 6.8). Is she doing any work on the barbell while holding it steady?","answer":"\u003cdiv style=\"text-align:left;line-height:1.65;max-width:100%;overflow-wrap:anywhere;\">\u003cdiv style=\"margin:5px 0;\">The barbell is stationary, so its displacement is zero.\u003c/div>\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}W&=Fs\\\\&=F\\times0\\\\&=\\boxed{0\\,\\mathrm J}\\end{aligned}\\)\u003c/div>\u003cdiv style=\"margin:7px 0;\">Although her muscles consume chemical energy, no mechanical work is done on the stationary barbell.\u003c/div>\u003c/div>"},{"type":"pause","marks":0,"question":"Is the work done by friction on the stack of coins that travels on a rough surface (Fig. 6.13c) — positive, negative or zero?","answer":"\u003cdiv style=\"text-align:left;line-height:1.65;max-width:100%;overflow-wrap:anywhere;\">\u003cdiv style=\"margin:5px 0;\">Friction acts opposite to displacement.\u003c/div>\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}W&=Fs\\cos180^\\circ\\\\&=-Fs\u003c0\\end{aligned}\\)\u003c/div>\u003cdiv style=\"margin:5px 0;\">Therefore, work done by friction is negative.\u003c/div>\u003cdiv style=\"margin:7px 0;\">Friction reduces the kinetic energy of the moving stack, converting some of it into thermal energy.\u003c/div>\u003c/div>"},{"type":"pause","marks":0,"question":"When you pedal a bicycle on a flat road, your muscles supply energy. In what forms does this muscular energy appear as you ride?","answer":"\u003cdiv style=\"text-align:left;line-height:1.65;max-width:100%;overflow-wrap:anywhere;\">\u003cdiv style=\"margin:5px 0;\">1. Chemical energy stored in the muscles is converted into mechanical energy.\u003c/div>\u003cdiv style=\"margin:5px 0;\">2. Some energy appears as kinetic energy of the bicycle and rider.\u003c/div>\u003cdiv style=\"margin:5px 0;\">3. Some is dissipated as heat and sound.\u003c/div>\u003cdiv style=\"margin:7px 0;\">At constant speed, kinetic energy remains constant; muscular energy mainly compensates for friction and air resistance.\u003c/div>\u003c/div>"},{"type":"pause","marks":0,"question":"Two objects A and B of mass m and 4m have the same kinetic energy. What is the ratio of the magnitude of velocities of A and B?","answer":"\u003cdiv style=\"text-align:left;line-height:1.65;max-width:100%;overflow-wrap:anywhere;\">\u003cdiv style=\"margin:5px 0;\">\u003cstrong>Given:\u003c/strong>\u003c/div>\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}m_A&=m\\\\m_B&=4m\\\\K_A&=K_B\\end{aligned}\\)\u003c/div>\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}K_A&=K_B\\\\\\frac12mv_A^2&=\\frac12(4m)v_B^2\\\\v_A^2&=4v_B^2\\\\\\frac{v_A}{v_B}&=2\\\\v_A:v_B&=\\boxed{2:1}\\end{aligned}\\)\u003c/div>\u003c/div>"},{"type":"pause","marks":0,"question":"Does the kinetic energy of an object which moves with constant velocity change with its position?","answer":"\u003cdiv style=\"text-align:left;line-height:1.65;max-width:100%;overflow-wrap:anywhere;\">\u003cdiv style=\"margin:5px 0;\">Kinetic energy depends on mass and speed.\u003c/div>\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}K&=\\frac12mv^2\\end{aligned}\\)\u003c/div>\u003cdiv style=\"margin:5px 0;\">Both are constant, so kinetic energy does not change with position.\u003c/div>\u003cdiv style=\"margin:7px 0;\">Changing position alone does not change kinetic energy. A change in speed is necessary when mass is constant.\u003c/div>\u003c/div>"},{"type":"pause","marks":0,"question":"Does the potential energy of an object near the surface of the Earth change if it moves with constant velocity in the horizontal direction? What if the object is gradually raised in the vertical direction?","answer":"\u003cdiv style=\"text-align:left;line-height:1.65;max-width:100%;overflow-wrap:anywhere;\">\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}U&=mgh\\\\\\Delta U&=mg\\Delta h\\end{aligned}\\)\u003c/div>\u003cdiv style=\"margin:5px 0;\">1. Horizontal motion: height is unchanged, so potential energy remains constant.\u003c/div>\u003cdiv style=\"margin:5px 0;\">2. Vertical upward motion: height increases, so potential energy increases.\u003c/div>\u003cdiv style=\"margin:7px 0;\">Gravitational potential energy depends on vertical height, not on horizontal distance or speed.\u003c/div>\u003c/div>"},{"type":"pause","marks":0,"question":"For the situation depicted in Fig. 7.19, calculate the mechanical energy of the ball just before it hits the ground and show that even at this position, it is mgh.","answer":"\u003cdiv style=\"text-align:left;line-height:1.65;max-width:100%;overflow-wrap:anywhere;\">\u003cdiv style=\"display:flex;flex-wrap:wrap;gap:12px 24px;align-items:flex-start;\">\u003cdiv style=\"flex:1 1 330px;min-width:0;\">\u003cdiv style=\"margin:5px 0;\">\u003cstrong>Given:\u003c/strong>\u003c/div>\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}u&=0\\\\h&=h\\end{aligned}\\)\u003c/div>\u003cdiv style=\"margin:5px 0;\">Assume release from rest and negligible air resistance.\u003c/div>\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}v^2&=2gh\\end{aligned}\\)\u003c/div>\u003c/div>\u003cdiv style=\"flex:1 1 330px;min-width:0;\">\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}K&=\\frac12mv^2\\\\&=\\frac12m(2gh)\\\\&=mgh\\end{aligned}\\)\u003c/div>\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}E&=K+U\\\\&=mgh+0\\\\&=\\boxed{mgh}\\end{aligned}\\)\u003c/div>\u003c/div>\u003c/div>\u003c/div>"},{"type":"pause","marks":0,"question":"You may have seen an exhibit like that in Fig. 7.22 in a science park, where a ball is released from the highest point. Describe how the kinetic energy and potential energy change at points A, B and C. Why do subsequent points, such as C, D and E, usually have lower heights compared to the starting point?","answer":"\u003cdiv style=\"text-align:left;line-height:1.65;max-width:100%;overflow-wrap:anywhere;\">\u003cdiv style=\"margin:5px 0;\">1. At A (high point), potential energy is high and kinetic energy is low.\u003c/div>\u003cdiv style=\"margin:5px 0;\">2. At B (low point), potential energy decreases and kinetic energy increases.\u003c/div>\u003cdiv style=\"margin:5px 0;\">3. Towards C, kinetic energy converts back into potential energy.\u003c/div>\u003cdiv style=\"margin:5px 0;\">4. Friction and air resistance dissipate mechanical energy, making later peaks lower.\u003c/div>\u003cdiv style=\"margin:7px 0;\">Total energy is conserved, but some mechanical energy becomes thermal energy and sound. Therefore the ball cannot regain its original height without external energy.\u003c/div>\u003c/div>"},{"type":"pause","marks":0,"question":"Explain why roads on hills are built to wind around in gentle slopes rather than going straight up (Fig. 4.26).","answer":"\u003cdiv style=\"text-align:left;line-height:1.65;max-width:100%;overflow-wrap:anywhere;\">\u003cdiv style=\"margin:5px 0;\">A gentle slope increases the distance over which effort is applied.\u003c/div>\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}F L&=mgh\\\\F&=\\frac{mgh}{L}\\end{aligned}\\)\u003c/div>\u003cdiv style=\"margin:5px 0;\">For the same height, a longer path requires less ideal effort.\u003c/div>\u003cdiv style=\"margin:7px 0;\">Vehicles need less driving force on a gentle slope. In an ideal case, the work against gravity remains the same despite the longer distance.\u003c/div>\u003c/div>"},{"type":"pause","marks":0,"question":"To reach a higher floor, we find climbing an inclined ladder easier in comparison to climbing a vertical ladder (Fig. 7.30). Explain why.","answer":"\u003cdiv style=\"text-align:left;line-height:1.65;max-width:100%;overflow-wrap:anywhere;\">\u003cdiv style=\"margin:5px 0;\">An inclined ladder provides a longer path to the same height, reducing the component of weight along the climbing direction.\u003c/div>\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}F&=mg\\sin\\theta\\end{aligned}\\)\u003c/div>\u003cdiv style=\"margin:5px 0;\">For a gentler inclination, this component is smaller.\u003c/div>\u003cdiv style=\"margin:7px 0;\">The inclined ladder also allows the climber to use its support more conveniently. The gain in gravitational potential energy is the same for either path.\u003c/div>\u003c/div>"},{"type":"pause","marks":0,"question":"Why is it easier to open the lid of a can by using a spoon as shown in Fig. 7.35?","answer":"\u003cdiv style=\"text-align:left;line-height:1.65;max-width:100%;overflow-wrap:anywhere;\">\u003cdiv style=\"margin:5px 0;\">The spoon acts as a lever with a long effort arm.\u003c/div>\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}F_Ed_E&=F_Ld_L\\\\F_E&=\\frac{F_Ld_L}{d_E}\\end{aligned}\\)\u003c/div>\u003cdiv style=\"margin:5px 0;\">A longer effort arm reduces the required effort.\u003c/div>\u003cdiv style=\"margin:7px 0;\">The rim of the can acts as the fulcrum, the lid is the load, and the force applied at the handle is the effort.\u003c/div>\u003c/div>"},{"type":"pause","marks":0,"question":"Why do you push an object closer to scissors fulcrum when you want to cut an object which is hard?","answer":"\u003cdiv style=\"text-align:left;line-height:1.65;max-width:100%;overflow-wrap:anywhere;\">\u003cdiv style=\"margin:5px 0;\">Scissors act as levers.\u003c/div>\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}F_Ed_E&=F_Ld_L\\\\F_L&=\\frac{F_Ed_E}{d_L}\\end{aligned}\\)\u003c/div>\u003cdiv style=\"margin:5px 0;\">Moving the object closer to the fulcrum reduces the load arm and increases the cutting force.\u003c/div>\u003cdiv style=\"margin:7px 0;\">For the same effort at the handles, a smaller load arm produces a larger force at the blades.\u003c/div>\u003c/div>"},{"type":"pause","marks":0,"question":"Throughout history, many designs of perpetual machines (using wheels, weights or magnets) have been proposed but none actually work. Why do all real machines eventually slow down and stop? Explain in terms of work and energy.","answer":"\u003cdiv style=\"text-align:left;line-height:1.65;max-width:100%;overflow-wrap:anywhere;\">\u003cdiv style=\"margin:5px 0;\">1. Friction and air resistance convert mechanical energy into heat and sound.\u003c/div>\u003cdiv style=\"margin:5px 0;\">2. Useful mechanical energy decreases unless energy is supplied.\u003c/div>\u003cdiv style=\"margin:5px 0;\">3. Machines cannot create energy; perpetual motion is impossible.\u003c/div>\u003cdiv style=\"margin:7px 0;\">Energy is not destroyed; it is transferred to the surroundings in less useful forms. Continuous motion requires an external energy supply to compensate for these losses.\u003c/div>\u003c/div>"}],"revise":[{"type":"revise-reflect-refine","marks":2,"question":"State True or False: (i) applying force without displacement always does work; (ii) lifting a bucket involves positive work by the lifting force; (iii) work and energy have SI unit joule; (iv) a motionless stretched band has kinetic energy; (v) energy can transform.","answer":"\u003cdiv style=\"text-align:left;line-height:1.65;max-width:100%;overflow-wrap:anywhere;\">\u003cdiv style=\"margin:5px 0;\">(i) False — displacement is necessary.\u003c/div>\u003cdiv style=\"margin:5px 0;\">(ii) True — force and displacement are aligned.\u003c/div>\u003cdiv style=\"margin:5px 0;\">(iii) True — both have SI unit joule.\u003c/div>\u003cdiv style=\"margin:5px 0;\">(iv) False — the band stores elastic potential energy.\u003c/div>\u003cdiv style=\"margin:5px 0;\">(v) True — energy can transform.\u003c/div>\u003cdiv style=\"margin:7px 0;\">Mechanical work requires displacement with a component along the force. A stretched stationary band stores energy because of its deformation, not its motion.\u003c/div>\u003c/div>"},{"type":"revise-reflect-refine","marks":2,"question":"Fill in: (i) work = ___ × ___ along force; (ii) 1 J is done by ___ N over 1 m; (iii) kinetic energy; (iv) potential energy; (v) power is the ___ of doing work.","answer":"\u003cdiv style=\"text-align:left;line-height:1.65;max-width:100%;overflow-wrap:anywhere;\">\u003cdiv style=\"margin:5px 0;\">(i) Force × displacement along the force.\u003c/div>\u003cdiv style=\"margin:5px 0;\">(ii) 1 N.\u003c/div>\u003cdiv style=\"margin:5px 0;\">(iii) Kinetic energy: \\(K=\\frac12mv^2\\).\u003c/div>\u003cdiv style=\"margin:5px 0;\">(iv) Potential energy: \\(U=mgh\\).\u003c/div>\u003cdiv style=\"margin:5px 0;\">(v) Rate of doing work.\u003c/div>\u003cdiv style=\"margin:7px 0;\">One joule is the work done when a force of one newton moves an object one metre along the force. Power measures how quickly work is done.\u003c/div>\u003c/div>"},{"type":"revise-reflect-refine","marks":2,"question":"At the highest point of a ball thrown upward, which statements are correct: (i) force is zero; (ii) acceleration is zero; (iii) kinetic energy is zero; (iv) potential energy is maximum?","answer":"\u003cdiv style=\"text-align:left;line-height:1.65;max-width:100%;overflow-wrap:anywhere;\">\u003cdiv style=\"margin:5px 0;\">At the highest point, instantaneous speed is zero.\u003c/div>\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}K&=\\frac12m(0)^2\\\\&=0\\end{aligned}\\)\u003c/div>\u003cdiv style=\"margin:5px 0;\">Gravity and acceleration remain downward. Potential energy is maximum. Correct statements: (iii) and (iv).\u003c/div>\u003cdiv style=\"margin:7px 0;\">Zero instantaneous velocity does not imply zero acceleration. Gravity continues acting, so the ball begins moving downward.\u003c/div>\u003c/div>"},{"type":"revise-reflect-refine","marks":2,"question":"Identify energy transformations in: (i) truck uphill; (ii) unwinding watch spring; (iii) photosynthesis; (iv) water from dam; (v) matchstick burning; (vi) firecracker; (vii) microphone; (viii) glowing bulb; (ix) solar panel.","answer":"\u003cdiv style=\"text-align:left;line-height:1.65;max-width:100%;overflow-wrap:anywhere;\">\u003cdiv style=\"margin:5px 0;\">1. Chemical energy → gravitational potential energy (truck uphill).\u003c/div>\u003cdiv style=\"margin:5px 0;\">2. Elastic potential energy → kinetic energy (watch spring).\u003c/div>\u003cdiv style=\"margin:5px 0;\">3. Light energy → chemical energy (photosynthesis).\u003c/div>\u003cdiv style=\"margin:5px 0;\">4. Gravitational potential energy → kinetic energy (dam water).\u003c/div>\u003cdiv style=\"margin:5px 0;\">5. Chemical energy → heat and light (matchstick).\u003c/div>\u003cdiv style=\"margin:5px 0;\">6. Chemical energy → heat, light, sound and kinetic energy (firecracker).\u003c/div>\u003cdiv style=\"margin:5px 0;\">7. Sound energy → electrical energy (microphone).\u003c/div>\u003cdiv style=\"margin:5px 0;\">8. Electrical energy → light and heat (bulb).\u003c/div>\u003cdiv style=\"margin:5px 0;\">9. Solar energy → electrical energy (solar panel).\u003c/div>\u003cdiv style=\"margin:7px 0;\">In each example energy changes form rather than being created or destroyed. Some energy may also be transferred to the surroundings as heat.\u003c/div>\u003c/div>"},{"type":"revise-reflect-refine","marks":3,"question":"A 50 kg student goes up 72.5 m, once by lift and once by stairs. With g = 10 m/s², find potential energy gained in both cases and infer path dependence.","answer":"\u003cdiv style=\"text-align:left;line-height:1.65;max-width:100%;overflow-wrap:anywhere;\">\u003cdiv style=\"margin:5px 0;\">\u003cstrong>Given:\u003c/strong>\u003c/div>\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}m&=50\\,\\mathrm{kg}\\\\h&=72.5\\,\\mathrm m\\\\g&=10\\,\\mathrm{m\\,s^{-2}}\\end{aligned}\\)\u003c/div>\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}\\Delta U&=mgh\\\\&=50\\times10\\times72.5\\\\&=\\boxed{36250\\,\\mathrm J}\\end{aligned}\\)\u003c/div>\u003cdiv style=\"margin:5px 0;\">Both lift and stairs give the same gain: gravitational potential energy depends only on vertical height.\u003c/div>\u003c/div>"},{"type":"revise-reflect-refine","marks":3,"question":"A crane lifts the same mass to the 10th floor and then to the 20th floor in twice the time. Compare energy and average power, assuming equal floor heights.","answer":"\u003cdiv style=\"text-align:left;line-height:1.65;max-width:100%;overflow-wrap:anywhere;\">\u003cdiv style=\"display:flex;flex-wrap:wrap;gap:12px 24px;align-items:flex-start;\">\u003cdiv style=\"flex:1 1 330px;min-width:0;\">\u003cdiv style=\"margin:5px 0;\">\u003cstrong>Given:\u003c/strong>\u003c/div>\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}h_2&=2h_1\\\\t_2&=2t_1\\end{aligned}\\)\u003c/div>\u003cdiv style=\"margin:5px 0;\">Assume equal floor heights and both lifts start from the same reference level.\u003c/div>\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}\\frac{E_2}{E_1}&=\\frac{mgh_2}{mgh_1}\\\\&=\\frac{20}{10}\\\\&=2\\end{aligned}\\)\u003c/div>\u003c/div>\u003cdiv style=\"flex:1 1 330px;min-width:0;\">\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}\\frac{P_2}{P_1}&=\\frac{E_2/t_2}{E_1/t_1}\\\\&=\\frac{2E_1/(2t_1)}{E_1/t_1}\\\\&=\\boxed{1}\\end{aligned}\\)\u003c/div>\u003cdiv style=\"margin:5px 0;\">Energy doubles; average power remains unchanged.\u003c/div>\u003c/div>\u003c/div>\u003c/div>"},{"type":"revise-reflect-refine","marks":3,"question":"What determines the work required to raise a flag using a pulley? Does speed affect work? What if speed doubles?","answer":"\u003cdiv style=\"text-align:left;line-height:1.65;max-width:100%;overflow-wrap:anywhere;\">\u003cdiv style=\"margin:5px 0;\">Ideal work depends on mass, gravity and vertical rise.\u003c/div>\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}W&=mgh\\end{aligned}\\)\u003c/div>\u003cdiv style=\"margin:5px 0;\">Doubling the speed halves the time for the same height.\u003c/div>\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}P_2&=\\frac{W}{t_1/2}\\\\&=2\\frac{W}{t_1}\\\\&=\\boxed{2P_1}\\end{aligned}\\)\u003c/div>\u003cdiv style=\"margin:5px 0;\">Work is unchanged; average power doubles.\u003c/div>\u003cdiv style=\"margin:7px 0;\">For the same vertical rise, lifting faster does not increase ideal work. It increases the rate at which the work is performed.\u003c/div>\u003c/div>"},{"type":"revise-reflect-refine","marks":3,"question":"A 60 kg man rides a 100 kg scooter at speed v. The next day a 40 kg son joins. Find the ratio of fuel used to reach the same speed, ignoring losses.","answer":"\u003cdiv style=\"text-align:left;line-height:1.65;max-width:100%;overflow-wrap:anywhere;\">\u003cdiv style=\"display:flex;flex-wrap:wrap;gap:12px 24px;align-items:flex-start;\">\u003cdiv style=\"flex:1 1 330px;min-width:0;\">\u003cdiv style=\"margin:5px 0;\">\u003cstrong>Given:\u003c/strong>\u003c/div>\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}m_{\\rm man}&=60\\,\\mathrm{kg}\\\\m_{\\rm scooter}&=100\\,\\mathrm{kg}\\\\m_{\\rm son}&=40\\,\\mathrm{kg}\\end{aligned}\\)\u003c/div>\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}m_1&=60+100\\\\&=160\\,\\mathrm{kg}\\end{aligned}\\)\u003c/div>\u003c/div>\u003cdiv style=\"flex:1 1 330px;min-width:0;\">\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}m_2&=160+40\\\\&=200\\,\\mathrm{kg}\\end{aligned}\\)\u003c/div>\u003cdiv style=\"margin:5px 0;\">Ignoring losses and assuming equal fuel conversion efficiency, fuel energy is proportional to kinetic energy.\u003c/div>\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}\\frac{K_1}{K_2}&=\\frac{\\frac12m_1v^2}{\\frac12m_2v^2}\\\\&=\\frac{160}{200}\\\\&=\\frac45\\end{aligned}\\)\u003c/div>\u003cdiv style=\"margin:5px 0;\">Fuel ratio = 4 : 5.\u003c/div>\u003c/div>\u003c/div>\u003c/div>"},{"type":"revise-reflect-refine","marks":3,"question":"A seesaw balances when an adult weighs twice a child. Show their positions relative to the fulcrum.","answer":"\u003cdiv style=\"text-align:left;line-height:1.65;max-width:100%;overflow-wrap:anywhere;\">\u003cdiv style=\"margin:5px 0;\">\u003cstrong>Given:\u003c/strong>\u003c/div>\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}W_c&=W\\\\W_a&=2W\\end{aligned}\\)\u003c/div>\u003cdiv style=\"margin:5px 0;\">Let the child’s weight be W and the adult’s weight be 2W.\u003c/div>\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}Wd_c&=2Wd_a\\\\d_c&=2d_a\\end{aligned}\\)\u003c/div>\u003cdiv style=\"margin:5px 0;\">The child sits twice as far from the fulcrum as the adult, on the opposite side.\u003c/div>\u003cdiv style=\"margin:7px 0;\">The heavier person must sit closer to the fulcrum so that the turning effects of the two weights are equal.\u003c/div>\u003c/div>"},{"type":"revise-reflect-refine","marks":3,"question":"A 2 kg ball is thrown vertically upward at 20 m/s and reaches 19.4 m (g=10 m/s²). (i) Signs of gravity work upward and downward? (ii) Work by air resistance on ascent?","answer":"\u003cdiv style=\"text-align:left;line-height:1.65;max-width:100%;overflow-wrap:anywhere;\">\u003cdiv style=\"display:flex;flex-wrap:wrap;gap:12px 24px;align-items:flex-start;\">\u003cdiv style=\"flex:1 1 330px;min-width:0;\">\u003cdiv style=\"margin:5px 0;\">\u003cstrong>Given:\u003c/strong>\u003c/div>\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}m&=2\\,\\mathrm{kg}\\\\u&=20\\,\\mathrm{m\\,s^{-1}}\\\\h&=19.4\\,\\mathrm m\\\\g&=10\\,\\mathrm{m\\,s^{-2}}\\end{aligned}\\)\u003c/div>\u003cdiv style=\"margin:5px 0;\">Gravity does negative work during ascent and positive work during descent.\u003c/div>\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}K_i&=\\frac12mu^2\\\\&=\\frac12\\times2\\times20^2\\\\&=400\\,\\mathrm J\\end{aligned}\\)\u003c/div>\u003c/div>\u003cdiv style=\"flex:1 1 330px;min-width:0;\">\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}U_f&=mgh\\\\&=2\\times10\\times19.4\\\\&=388\\,\\mathrm J\\end{aligned}\\)\u003c/div>\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}W_{\\rm air}&=E_f-E_i\\\\&=388-400\\\\&=\\boxed{-12\\,\\mathrm J}\\end{aligned}\\)\u003c/div>\u003c/div>\u003c/div>\u003c/div>"},{"type":"revise-reflect-refine","marks":3,"question":"A 10 kg block has 180 J kinetic energy at x=0. A variable force acts over 0–4 m as in Fig. 7.37. Find speeds at 0 and 4 m and comment on negative acceleration.","answer":"\u003cdiv style=\"text-align:left;line-height:1.65;max-width:100%;overflow-wrap:anywhere;\">\u003cdiv style=\"display:flex;flex-wrap:wrap;gap:12px 24px;align-items:flex-start;\">\u003cdiv style=\"flex:1 1 330px;min-width:0;\">\u003cdiv style=\"margin:5px 0;\">\u003cstrong>Given:\u003c/strong>\u003c/div>\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}m&=10\\,\\mathrm{kg}\\\\K_0&=180\\,\\mathrm J\\\\x&=4\\,\\mathrm m\\end{aligned}\\)\u003c/div>\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}v_0&=\\sqrt{\\frac{2K_0}{m}}\\\\&=\\sqrt{\\frac{2\\times180}{10}}\\\\&=\\boxed{6\\,\\mathrm{m\\,s^{-1}}}\\end{aligned}\\)\u003c/div>\u003c/div>\u003cdiv style=\"flex:1 1 330px;min-width:0;\">\u003cdiv style=\"margin:5px 0;\">At x = 4 m, W is the signed area under the force–displacement graph.\u003c/div>\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}K_4&=180+W\\\\v_4&=\\sqrt{\\frac{2(180+W)}{10}}\\end{aligned}\\)\u003c/div>\u003cdiv style=\"margin:5px 0;\">Acceleration is negative wherever force is negative. The numerical value requires Fig. 7.37.\u003c/div>\u003c/div>\u003c/div>\u003c/div>"},{"type":"revise-reflect-refine","marks":3,"question":"On the Moon, gravity is one-sixth Earth gravity. A ball reaches 8 m on Earth. How high with the same launch speed on the Moon?","answer":"\u003cdiv style=\"text-align:left;line-height:1.65;max-width:100%;overflow-wrap:anywhere;\">\u003cdiv style=\"margin:5px 0;\">\u003cstrong>Given:\u003c/strong>\u003c/div>\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}g_M&=g_E/6\\\\h_E&=8\\,\\mathrm m\\end{aligned}\\)\u003c/div>\u003cdiv style=\"margin:5px 0;\">For the same launch speed:\u003c/div>\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}u^2&=2g_Eh_E\\\\&=2g_Mh_M\\end{aligned}\\)\u003c/div>\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}h_M&=\\frac{g_E}{g_M}h_E\\\\&=6\\times8\\\\&=\\boxed{48\\,\\mathrm m}\\end{aligned}\\)\u003c/div>\u003c/div>"},{"type":"revise-reflect-refine","marks":3,"question":"A 1000 kg car travels at 35 m/s, then brakes to rest (Fig. 7.38). (i) Describe A–B; (ii) KE at A; (iii) braking work B–C; (iv) energy conversion.","answer":"\u003cdiv style=\"text-align:left;line-height:1.65;max-width:100%;overflow-wrap:anywhere;\">\u003cdiv style=\"display:flex;flex-wrap:wrap;gap:12px 24px;align-items:flex-start;\">\u003cdiv style=\"flex:1 1 330px;min-width:0;\">\u003cdiv style=\"margin:5px 0;\">\u003cstrong>Given:\u003c/strong>\u003c/div>\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}m&=1000\\,\\mathrm{kg}\\\\v_A=v_B&=35\\,\\mathrm{m\\,s^{-1}}\\\\v_C&=0\\end{aligned}\\)\u003c/div>\u003cdiv style=\"margin:5px 0;\">(i) A–B: constant speed of 35 m/s.\u003c/div>\u003cdiv style=\"margin:5px 0;\">(ii) Kinetic energy at A:\u003c/div>\u003c/div>\u003cdiv style=\"flex:1 1 330px;min-width:0;\">\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}K_A&=\\frac12mv^2\\\\&=\\frac12\\times1000\\times35^2\\\\&=\\boxed{612500\\,\\mathrm J}\\end{aligned}\\)\u003c/div>\u003cdiv style=\"margin:5px 0;\">(iii) Work during braking:\u003c/div>\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}W&=K_C-K_B\\\\&=0-612500\\\\&=\\boxed{-612500\\,\\mathrm J}\\end{aligned}\\)\u003c/div>\u003cdiv style=\"margin:5px 0;\">(iv) Kinetic energy is converted mainly into thermal energy.\u003c/div>\u003c/div>\u003c/div>\u003c/div>"},{"type":"revise-reflect-refine","marks":3,"question":"A 0.5 kg ball moves on a frictionless track. At O its speed is zero and PE=30 J. From Fig. 7.39 find its speed at P, Q and R.","answer":"\u003cdiv style=\"text-align:left;line-height:1.65;max-width:100%;overflow-wrap:anywhere;\">\u003cdiv style=\"margin:5px 0;\">\u003cstrong>Given:\u003c/strong>\u003c/div>\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}m&=0.5\\,\\mathrm{kg}\\\\v_O&=0\\\\U_O&=30\\,\\mathrm J\\end{aligned}\\)\u003c/div>\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}K+U&=30\\\\\\frac12mv^2&=30-U\\\\v&=\\sqrt{\\frac{2(30-U)}{0.5}}\\\\&=2\\sqrt{30-U}\\end{aligned}\\)\u003c/div>\u003cdiv style=\"margin:5px 0;\">Substitute the potential energy in joules at P, Q and R from Fig. 7.39 to obtain each speed in m/s. The graph values are needed for numerical answers.\u003c/div>\u003c/div>"},{"type":"revise-reflect-refine","marks":3,"question":"A 1.5 kg coconut falls 10 m and stops in wet sand. Find (i) impact speed; (ii) penetration depth if sand exerts 3000 N (g=10 m/s²).","answer":"\u003cdiv style=\"text-align:left;line-height:1.65;max-width:100%;overflow-wrap:anywhere;\">\u003cdiv style=\"display:flex;flex-wrap:wrap;gap:12px 24px;align-items:flex-start;\">\u003cdiv style=\"flex:1 1 330px;min-width:0;\">\u003cdiv style=\"margin:5px 0;\">\u003cstrong>Given:\u003c/strong>\u003c/div>\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}m&=1.5\\,\\mathrm{kg}\\\\h&=10\\,\\mathrm m\\\\F_s&=3000\\,\\mathrm N\\\\g&=10\\,\\mathrm{m\\,s^{-2}}\\end{aligned}\\)\u003c/div>\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}v&=\\sqrt{2gh}\\\\&=\\sqrt{2\\times10\\times10}\\\\&\\approx\\boxed{14.14\\,\\mathrm{m\\,s^{-1}}}\\end{aligned}\\)\u003c/div>\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}K&=mgh\\\\&=1.5\\times10\\times10\\\\&=150\\,\\mathrm J\\end{aligned}\\)\u003c/div>\u003c/div>\u003cdiv style=\"flex:1 1 330px;min-width:0;\">\u003cdiv style=\"margin:5px 0;\">Neglecting additional gravitational work during penetration:\u003c/div>\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}d&=\\frac{K}{F}\\\\&=\\frac{150}{3000}\\\\&=0.05\\,\\mathrm m\\\\&=\\boxed{5\\,\\mathrm{cm}}\\end{aligned}\\)\u003c/div>\u003cdiv style=\"margin:5px 0;\">Including gravity during penetration:\u003c/div>\u003cdiv style=\"margin:5px 0;text-align:left;\">\\(\\displaystyle \\begin{aligned}d&=\\frac{150}{3000-15}\\\\&\\approx0.0503\\,\\mathrm m\\end{aligned}\\)\u003c/div>\u003c/div>\u003c/div>\u003c/div>"}]} : null;
  const rrrDescData = workEnergyFallback ? workEnergyFallback.revise : (Array.isArray(window.reviseReflectRefineData) ? window.reviseReflectRefineData : []);
  const examplesData = Array.isArray(window.examplesData) ? window.examplesData
    : (Array.isArray(window.exampleData) ? window.exampleData : []);
  const pauseData = workEnergyFallback ? workEnergyFallback.pause : (Array.isArray(window.pauseAndPonderData) ? window.pauseAndPonderData
    : (Array.isArray(window.pausePonderData) ? window.pausePonderData : []));
  const questionsData = Array.isArray(window.questionsData) ? window.questionsData
    : (Array.isArray(window.questionData) ? window.questionData : []);
  const exercisesData = Array.isArray(window.exercisesData) ? window.exercisesData
    : (Array.isArray(window.exerciseData) ? window.exerciseData : []);

  const isCbse69 = /^cbse-g[6-9]$/.test(CUR.grade||'');
  const isCbse10 = /^cbse-g10$/.test(CUR.grade||'');

  // Keep every source array separate. This prevents Examples / Pause & Ponder /
  // RRR / Questions / Exercises from being mixed with 2M, 3M or Case-Based.
  if (isCbse69 || isCbse10) {
    const grouped = {
      normal: normalDescData,
      examples: examplesData,
      pause: pauseData,
      revise: rrrDescData,
      questions: questionsData,
      exercises: exercisesData
    };

    const hasAny = Object.values(grouped).some(arr => Array.isArray(arr) && arr.length);
    hasAny
      ? renderDesc(grouped, wrap)
      : renderComingSoon(wrap,'✏️','Descriptive Questions','Descriptive material for this chapter is being added in <code>descriptive.js</code>.');
    return;
  }

  const allDescData = normalDescData.concat(rrrDescData);
  allDescData.length
    ? renderDesc(allDescData, wrap)
    : renderComingSoon(wrap,'✏️','Descriptive Questions','Long-answer questions for this chapter are being added. Add them in <code>descriptive.js</code>');
}

function renderDesc(data, wrap) {
  const usePalette = isCisceObjGrade();
  const isCbse69 = /^cbse-g[6-9]$/.test(CUR.grade||'');
  const isCbse10 = /^cbse-g10$/.test(CUR.grade||'');
  const isCbseTextbookDesc = isCbse69 || isCbse10;

  // CBSE Descriptive — each tab is rendered from its OWN source array.
  if (isCbseTextbookDesc) {
    const toolbar = document.getElementById('descViewToggle');
    const bar = document.getElementById('desc-tabbar');

    const normal = Array.isArray(data.normal) ? data.normal : [];
    const examples = Array.isArray(data.examples) ? data.examples : [];
    const pause = Array.isArray(data.pause) ? data.pause : [];
    const revise = Array.isArray(data.revise) ? data.revise : [];
    const questions = Array.isArray(data.questions) ? data.questions : [];
    const exercises = Array.isArray(data.exercises) ? data.exercises : [];

    // Existing descriptiveData alone supplies these three tabs.
    const twoMarks = normal.filter(q => Number(q.marks) === 2 &&
      String(q.type||'').toLowerCase() !== 'case' &&
      String(q.type||'').toLowerCase() !== 'case-based' &&
      !(q.question && String(q.question).toLowerCase().includes('case-based')));

    const threeMarks = normal.filter(q => Number(q.marks) === 3 &&
      String(q.type||'').toLowerCase() !== 'case' &&
      String(q.type||'').toLowerCase() !== 'case-based' &&
      !(q.question && String(q.question).toLowerCase().includes('case-based')));

    const caseBased = normal.filter(q => {
      const qt = String(q.type||'').toLowerCase();
      return qt === 'case' || qt === 'case-based' ||
        (q.question && String(q.question).toLowerCase().includes('case-based'));
    });

    const sections = isCbse69
      ? [
          {id:'2marks', label:'2 Marks', letter:'2', color:'var(--desc-two)', items:twoMarks},
          {id:'3marks', label:'3 Marks', letter:'3', color:'var(--desc-three)', items:threeMarks},
          {id:'case', label:'Case-Based', letter:'C', color:'var(--desc-case)', items:caseBased},
          {id:'examples', label:'Examples', letter:'E', color:'#0284c7', items:examples},
          {id:'pause', label:'Pause and Ponder', letter:'P', color:'#f59e0b', items:pause},
          {id:'revise', label:'Revise, Reflect, Refine', letter:'R', color:'var(--desc-revise)', items:revise}
        ]
      : [
          {id:'2marks', label:'2 Marks', letter:'2', color:'var(--desc-two)', items:twoMarks},
          {id:'3marks', label:'3 Marks', letter:'3', color:'var(--desc-three)', items:threeMarks},
          {id:'case', label:'Case-Based', letter:'C', color:'var(--desc-case)', items:caseBased},
          {id:'examples', label:'Examples', letter:'E', color:'#0284c7', items:examples},
          {id:'questions', label:'Questions', letter:'Q', color:'#7c3aed', items:questions},
          {id:'exercises', label:'Exercises', letter:'X', color:'#16a34a', items:exercises}
        ];

    // Rebuild tabs in the exact requested order.
    if (bar) {
      bar.querySelectorAll('.pyq-tab').forEach(el => el.remove());
      sections.forEach((sec, idx) => {
        const el = document.createElement('div');
        el.className = 'pyq-tab t-' + (sec.id==='2marks'?'two':sec.id==='3marks'?'three':sec.id) +
                       (idx===0 ? ' active' : '');
        el.onclick = () => showDescSec(sec.id, el);
        el.innerHTML = `<span class="tab-dot" style="background:${sec.color};">${sec.letter}</span>${sec.label}`;
        bar.insertBefore(el, toolbar || null);
      });
    }

    // Render one independent container per tab.
    // Each section has LIST view and IIT-style SINGLE view.
    wrap.innerHTML = sections.map((sec, secIndex) => {
      const cards = sec.items.map((q, i) => {
        const uid = `cbse-${sec.id}-${i}`;
        const question = q && q.question != null ? q.question : '';
        const answer = q && q.answer != null ? q.answer : '';
        const diagram = q && q.diagramUrl
          ? `<div style="margin-top:10px;text-align:center;"><img src="${q.diagramUrl}" alt="" style="max-width:100%;height:auto;"></div>`
          : '';
        return `<div class="pyq-question-item" data-cbse-desc-card="${sec.id}" data-cbse-index="${i}">
          <div class="pyq-question-top" data-cbse-reveal="1" role="button" tabindex="0" aria-expanded="false" style="cursor:pointer;">
            <div class="qno desc" style="flex-shrink:0;background:${sec.color};">${i+1}</div>
            <div style="flex:1;">
              <div style="font-size:calc(13.5px*var(--qfs,1));line-height:1.8;">${mathify(question)}${diagram}</div>
            </div>
            <span class="pyq-q-icon" id="icon-${uid}" style="color:${sec.color};">▶</span>
          </div>
          <div class="pyq-answer" id="ans-${uid}" style="display:none;font-size:calc(13px*var(--qfs,1));background:color-mix(in srgb,${sec.color} 8%,transparent);border-left-color:${sec.color};">${mathify(answer)||'Answer coming soon.'}</div>
        </div>`;
      }).join('');

      const empty = `<div class="no-content-state"><div class="no-content-icon">✏️</div><h3>${sec.label}</h3><p>Questions for this subsection are being added.</p></div>`;
      return `<div class="cbse-desc-section" id="cbse-desc-${sec.id}" data-section-id="${sec.id}" data-section-color="${sec.color}" style="${secIndex===0?'':'display:none;'}">
        <div class="cbse-desc-list">${cards || empty}</div>
        <div class="cbse-desc-single" style="display:none;"></div>
      </div>`;
    }).join('');

    // Store section data for IIT-style single-question navigation.
    window.CBSE_DESC_SECTIONS = {};
    sections.forEach(sec => {
      window.CBSE_DESC_SECTIONS[sec.id] = {
        color: sec.color,
        label: sec.label,
        items: sec.items,
        index: 0
      };
    });

    // 🎯 switches CBSE Descriptive to single-question view.
    const descToggle = document.getElementById('descViewToggle');
    if (descToggle) {
      descToggle.style.display = '';
      descToggle.onclick = toggleCbseDescView;
      descToggle.title = 'Single question view';
    }

    const initial = sections.find(sec=>sec.items.length) || sections[0];
    const initialTab = bar && Array.from(bar.querySelectorAll('.pyq-tab'))[sections.indexOf(initial)];
    if(initial) showDescSec(initial.id, initialTab);
    if (window.MathJax?.typesetPromise) MathJax.typesetPromise([wrap]).catch(err=>console.log('MathJax error:',err));
    return;
  }

  // Existing behaviour for non-CBSE boards remains unchanged. Restore its original tabs if needed.
  const legacyBar = document.getElementById('desc-tabbar');
  if (legacyBar && !document.getElementById('descTabAll')) {
    legacyBar.querySelectorAll('.pyq-tab').forEach(el=>el.remove());
    const toolbar = document.getElementById('descViewToggle');
    const defs = [
      ['all','A','All','descTabAll','var(--col-desc)'],
      ['2marks','2','Marks','', 'var(--desc-two)'],
      ['3marks','3','Marks','', 'var(--desc-three)'],
      ['case','C','Case-Based','', 'var(--desc-case)'],
      ['revise','R','Revise, Reflect, Refine','descTabRevise','var(--desc-revise)']
    ];
    defs.slice().reverse().forEach(([id,letter,label,domId,color],ri)=>{
      const el=document.createElement('div'); el.className='pyq-tab t-'+(id==='2marks'?'two':id==='3marks'?'three':id)+(ri===defs.length-1?' active':'');
      if(domId) el.id=domId; if(id==='revise') el.style.display='none';
      el.onclick=()=>showDescSec(id,el); el.innerHTML=`<span class="tab-dot" style="background:${color};">${letter}</span>${label}`;
      legacyBar.insertBefore(el,toolbar||legacyBar.firstChild);
    });
  }
  const hasRRR = data.some(q => q.type==='revise'||q.type==='revise-reflect-refine');
  const reviseTabEl = document.getElementById('descTabRevise');
  if (reviseTabEl) reviseTabEl.style.display = hasRRR ? '' : 'none';
  const baseTabs = isDescNoAllGrade() ? ['2marks','3marks','case'] : ['all','2marks','3marks','case'];
  const tabs = hasRRR ? [...baseTabs, 'revise'] : baseTabs;
  const cardHTML = (q,i) => {
    const t = (q.type==='revise'||q.type==='revise-reflect-refine')?'revise':q.type==='case'||(q.question&&q.question.toLowerCase().includes('case-based'))?'case':q.marks==2?'2marks':q.marks==3?'3marks':'all';
    const c = DESC_SV_COLOR[t]||'var(--col-desc)';
    const sectionNo = data.slice(0,i+1).filter(x => {
      const xt = (x.type==='revise'||x.type==='revise-reflect-refine')?'revise':x.type==='case'||(x.question&&x.question.toLowerCase().includes('case-based'))?'case':x.marks==2?'2marks':x.marks==3?'3marks':'all';
      return xt === t;
    }).length;
    return `<div class="pyq-question-item" data-desc-id="${i}" data-desc-type="${t}">
    <div class="pyq-question-top" onclick="toggleDescAnswer(${i})" style="cursor:pointer;">
      <div class="qno desc" style="flex-shrink:0;background:${c};">${sectionNo}</div>
      <div style="flex:1;"><div style="font-size:calc(13.5px*var(--qfs,1));line-height:1.8;">${mathify(q.question)}</div></div>
      <span class="pyq-q-icon" data-icon-id="desc-${i}" style="color:${c};">▶</span>
    </div>
    <div class="pyq-answer" id="desc-ans-${i}" style="display:none;font-size:calc(13px*var(--qfs,1));background:color-mix(in srgb,${c} 8%,transparent);border-left-color:${c};">${mathify(q.answer)||'Answer coming soon.'}</div>
  </div>`;
  };
  if (usePalette) {
    let html = '';
    tabs.forEach((tabId, tabIdx) => {
      const items = tabId==='all' ? data.map((q,i)=>({q,i})) : data.map((q,i)=>({q,i})).filter(({q})=>{ let t='all'; if(q.type==='revise'||q.type==='revise-reflect-refine')t='revise'; else if(q.type==='case'||(q.question&&q.question.toLowerCase().includes('case-based')))t='case'; else if(q.marks==2)t='2marks'; else if(q.marks==3)t='3marks'; return t===tabId; });
      html += `<div class="desc-section" id="desc-${tabId}" style="${tabIdx!==0?'display:none':''}">`;
      html += descPaletteHTML(tabId, items.length) + descNavHTML(tabId);
      html += items.map(({q,i})=>cardHTML(q,i)).join('');
      html += '</div>';
    });
    wrap.innerHTML = html;
    document.querySelectorAll('.desc-section').forEach(applyDescViewMode);
  } else {
    let html = `<button id="desc-toggle-all" class="pyq-toggle-all-btn" style="background:var(--col-desc);margin-bottom:15px;margin-top:5px;" onclick="toggleAllDesc()">Show Answers</button>`;
    html += data.map((q,i)=>cardHTML(q,i)).join('');
    wrap.innerHTML = html;
  }
  if (window.MathJax?.typesetPromise) MathJax.typesetPromise([wrap]).catch(err=>console.log('MathJax error:',err));
}

function showDescSec(type, el) {
  if(isCISCECambridge() && type==='all') type='2marks';
  document.querySelectorAll('#desc-tabbar .pyq-tab').forEach(t => t.classList.remove('active'));
  if (el) el.classList.add('active');

  if (/^cbse-g(?:[6-9]|10)$/.test(CUR.grade||'')) {
    document.querySelectorAll('#desc-content-wrap .cbse-desc-section').forEach(sec => {
      const selected = sec.id === 'cbse-desc-' + type;
      sec.classList.toggle('active', selected);
      sec.style.setProperty('display', selected ? 'block' : 'none', 'important');
    });
    const activeSection = document.getElementById('cbse-desc-' + type);
    const viewBtn = document.getElementById('descViewToggle');
    if (activeSection) {
      const list = activeSection.querySelector('.cbse-desc-list');
      const single = activeSection.querySelector('.cbse-desc-single');
      if (list) list.style.display = p4fQuestionView==='single'?'none':'';
      if (single) {
        single.style.display = p4fQuestionView==='single'?'block':'none';
        if(p4fQuestionView==='single') renderCbseDescSingle(type);
      }
    }
  } else if (isCisceObjGrade()) {
    ['all','2marks','3marks','case','revise'].forEach(id => {
      const sec=document.getElementById('desc-'+id);
      if(sec) sec.style.display = id===type?'':'none';
    });
    DESC_VIEW.index[type]=0;
    applyDescViewMode(document.getElementById('desc-'+type));
  } else {
    document.querySelectorAll('#desc-content-wrap [data-desc-type]').forEach(item => {
      item.style.display = item.dataset.descType===type ? 'block' : 'none';
    });
    updateToggleAllBtn();
  }
  document.getElementById('content').scrollTop = 0;
}


function getActiveCbseDescSectionId() {
  const active = document.querySelector('#desc-tabbar .pyq-tab.active');
  if (!active) return '2marks';
  const txt = active.textContent.trim().toLowerCase();
  if (txt.includes('2') && txt.includes('mark')) return '2marks';
  if (txt.includes('3') && txt.includes('mark')) return '3marks';
  if (txt.includes('case')) return 'case';
  if (txt.includes('example')) return 'examples';
  if (txt.includes('pause')) return 'pause';
  if (txt.includes('revise')) return 'revise';
  if (txt.includes('exercise')) return 'exercises';
  if (txt.includes('question')) return 'questions';
  return '2marks';
}

function toggleCbseDescView() {
  const id = getActiveCbseDescSectionId();
  const sec = window.CBSE_DESC_SECTIONS && window.CBSE_DESC_SECTIONS[id];
  if (!sec || !sec.items || !sec.items.length) return;
  const sectionEl = document.getElementById('cbse-desc-' + id);
  if (!sectionEl) return;

  const list = sectionEl.querySelector('.cbse-desc-list');
  const single = sectionEl.querySelector('.cbse-desc-single');
  const btn = document.getElementById('descViewToggle');
  const openingSingle = single.style.display === 'none';

  if (openingSingle) {
    list.style.display = 'none';
    single.style.display = 'block';
    if (btn) { btn.textContent = '☷'; btn.title = 'Multi-question view'; }
    renderCbseDescSingle(id);
  } else {
    single.style.display = 'none';
    list.style.display = 'block';
    if (btn) { btn.textContent = '🎯'; btn.title = 'Single-question view'; }
  }
}

function renderCbseDescSingle(id) {
  const sec = window.CBSE_DESC_SECTIONS && window.CBSE_DESC_SECTIONS[id];
  const sectionEl = document.getElementById('cbse-desc-' + id);
  if (!sec || !sectionEl || !sec.items.length) return;

  sec.index = Math.max(0, Math.min(sec.index || 0, sec.items.length - 1));
  const i = sec.index;
  const q = sec.items[i] || {};
  const solutionOn = sec.solutionOn === true;
  const single = sectionEl.querySelector('.cbse-desc-single');
  const diagram = q.diagramUrl
    ? `<div style="margin-top:12px;text-align:center;"><img src="${q.diagramUrl}" alt="" style="max-width:100%;height:auto;"></div>`
    : '';

  // SAME IIT Foundation Grades 8 & 9 pattern:
  // Previous | Next | circular question palette | question progress.
  const paletteHTML = sec.items.map((item, n) =>
    `<div class="iit-palette-num${n===i?' current':''}"
          style="--qc:${sec.color};border-color:${sec.color};${n===i?`background:${sec.color};color:#fff;`:''}"
          onclick="jumpCbseDescSingle('${id}',${n})">${item.no || (n+1)}</div>`
  ).join('');

  single.innerHTML = `
    <div class="iit-practice-nav iit-practice-nav-combined"
         style="display:flex;--qc:${sec.color};">
      <button class="iit-nav-btn iit-nav-accent"
              onclick="moveCbseDescSingle('${id}',-1)" ${i===0?'disabled':''}>◀ Previous</button>
      <button class="iit-nav-btn iit-nav-accent"
              onclick="moveCbseDescSingle('${id}',1)" ${i===sec.items.length-1?'disabled':''}>Next ▶</button>
      <div class="iit-palette">${paletteHTML}</div>
      <span class="iit-nav-progress">${i+1} / ${sec.items.length}</span>
      <button type="button" class="cbse-solution-switch" role="switch" aria-checked="${solutionOn}" onclick="toggleCbseSolutionSwitch(this)" title="Show or hide solutions"><span>Solution</span><span class="cbse-switch-track"><span></span></span><span class="cbse-switch-label">${solutionOn?'ON':'OFF'}</span></button>
    </div>

    <div class="pyq-question-item">
      <div class="pyq-question-top" data-cbse-reveal="1" role="button" tabindex="0" aria-expanded="${solutionOn}" style="cursor:pointer;">
        <div class="qno desc" style="flex-shrink:0;background:${sec.color};">${q.no || (i+1)}</div>
        <div style="flex:1;">
          <div style="font-size:calc(13.5px*var(--qfs,1));line-height:1.8;">${mathify(q.question||'')}${diagram}</div>
        </div>
        <span class="pyq-q-icon" id="cbse-single-icon" style="color:${sec.color};">${solutionOn?'▼':'▶'}</span>
      </div>
      <div class="pyq-answer" id="cbse-single-answer"
           style="display:${solutionOn?'block':'none'};font-size:calc(13px*var(--qfs,1));background:color-mix(in srgb,${sec.color} 8%,transparent);border-left-color:${sec.color};">
        ${mathify(q.answer||'')||'Answer coming soon.'}
      </div>
    </div>`;

  // Ensure all palette circles use the active tab colour exactly.
  single.querySelectorAll('.iit-palette-num').forEach((el,n)=>{
    el.style.borderColor = sec.color;
    el.style.color = n===i ? '#fff' : sec.color;
    el.style.background = n===i ? sec.color : 'transparent';
  });

  const current = single.querySelector('.iit-palette-num.current');
  if (current) current.scrollIntoView({block:'nearest',inline:'center'});

  if (window.MathJax?.typesetPromise) MathJax.typesetPromise([single]).catch(()=>{});
}

function moveCbseDescSingle(id, delta) {
  const sec = window.CBSE_DESC_SECTIONS && window.CBSE_DESC_SECTIONS[id];
  if (!sec || !sec.items.length) return;
  sec.index = Math.max(0, Math.min(sec.items.length - 1, (sec.index || 0) + delta));
  renderCbseDescSingle(id);
  document.getElementById('content').scrollTop = 0;
}

function jumpCbseDescSingle(id, index) {
  const sec = window.CBSE_DESC_SECTIONS && window.CBSE_DESC_SECTIONS[id];
  if (!sec || !sec.items.length) return;
  sec.index = Math.max(0, Math.min(sec.items.length - 1, index));
  renderCbseDescSingle(id);
  document.getElementById('content').scrollTop = 0;
}

// Delegated reveal uses the clicked card, not global IDs (single/multi may coexist).
function toggleCbseSolutionSwitch(button) {
  const single = button.closest('.cbse-desc-single');
  const header = single && single.querySelector('[data-cbse-reveal]');
  if(header) revealCbseCard(header);
}
function revealCbseCard(header) {
  const card = header.closest('.pyq-question-item');
  const answer = card && card.querySelector('.pyq-answer');
  if (!answer) return;
  const opening = header.getAttribute('aria-expanded') !== 'true';
  header.setAttribute('aria-expanded', String(opening));
  answer.style.setProperty('display', opening ? 'block' : 'none', 'important');
  const icon = header.querySelector('.pyq-q-icon');
  if (icon) icon.textContent = opening ? '▼' : '▶';
  const single = header.closest('.cbse-desc-single');
  if(single){
    const section = single.closest('.cbse-desc-section');
    const sec = section && window.CBSE_DESC_SECTIONS && window.CBSE_DESC_SECTIONS[section.dataset.sectionId];
    if(sec) sec.solutionOn = opening;
    const button = single.querySelector('.cbse-solution-switch');
    if(button){button.setAttribute('aria-checked',String(opening));button.querySelector('.cbse-switch-label').textContent=opening?'ON':'OFF';}
  }
  if (opening && window.MathJax && typeof MathJax.typesetPromise === 'function') {
    MathJax.typesetPromise([answer]).catch(()=>{});
  }
}
document.addEventListener('click', function(e) {
  const header = e.target.closest && e.target.closest('#desc-content-wrap [data-cbse-reveal]');
  if (header) revealCbseCard(header);
}, true);
document.addEventListener('keydown', function(e) {
  const header = e.target.closest && e.target.closest('#desc-content-wrap [data-cbse-reveal]');
  if (header && (e.key === 'Enter' || e.key === ' ')) {
    e.preventDefault(); revealCbseCard(header);
  }
});
function toggleCbseSingleAnswer() {
  const ans = document.getElementById('cbse-single-answer');
  const icon = document.getElementById('cbse-single-icon');
  if (!ans) return;
  const show = ans.style.display === 'none' || ans.style.display === '';
  ans.style.setProperty('display', show ? 'block' : 'none', 'important');
  if (icon) icon.textContent = show ? '▼' : '▶';
  if (show) typesetMathSafe(ans);
}

function toggleCbseDescAnswer(uid) {
  const answer = document.getElementById('ans-' + uid);
  const icon = document.getElementById('icon-' + uid);
  if (!answer) return;
  const opening = answer.style.display === 'none' || answer.style.display === '';
  answer.style.setProperty('display', opening ? 'block' : 'none', 'important');
  if (icon) icon.textContent = opening ? '▼' : '▶';
  if (opening) typesetMathSafe(answer);
}

function toggleDescAnswer(id) {
  const answer = document.getElementById(`desc-ans-${id}`);
  const icon = document.querySelector(`[data-icon-id="desc-${id}"]`);
  if (answer.style.display === 'none') {
    answer.style.display = 'block';
    if (icon) icon.textContent = '▼';
  } else {
    answer.style.display = 'none';
    if (icon) icon.textContent = '▶';
  }
  updateToggleAllBtn();
}
function toggleAllDesc() {
  const answers = document.querySelectorAll('[id^="desc-ans-"]');
  const allOpen = Array.from(answers).every(a => a.style.display !== 'none');
  answers.forEach((answer, i) => {
    answer.style.display = allOpen ? 'none' : 'block';
    const icon = document.querySelector(`[data-icon-id="desc-${i}"]`);
    if (icon) icon.textContent = allOpen ? '▶' : '▼';
  });
  updateToggleAllBtn();
}



/* ══════ Objective ══════ */
async function loadObjective() {
  const wrap = document.getElementById('objective-content-wrap');
  const [board, gradeNum] = parseGradeId(CUR.grade);
  if (!CUR.slug) { renderComingSoon(wrap,'🎯','Objective','Objective questions for this chapter are being prepared.'); return; }
  pauseObjectivePrimeLabs();
  const requestedSlug = CUR.slug;
  window.objectiveData = undefined;
  document.querySelectorAll('[data-mcqs]').forEach(s=>s.remove());
  const fileName = isIITFoundation() ? (IIT_TAB_FILES[CUR.iitTab || 'mcq'] || 'objective.js') : 'objective.js';
  IIT_PRACTICE.index = 0; // reset practice position on new tab/chapter load
  OBJ_VIEW.index = {}; OBJ_VIEW.mode = p4fQuestionView==='single'?'practice':'list';
  if (isIITFoundation() && CUR.iitTab === 'mcq') { IIT_MCQ.concept = null; IIT_MCQ.level = 'levelC'; } // reset concept/level on new chapter
  await new Promise(res => {
    const s = document.createElement('script');
    s.dataset.mcqs = '1'; s.src = `boards/${board}/grade${gradeNum}/${requestedSlug}/${fileName}` + (board==='cbse' && gradeNum==='6' && requestedSlug==='prime-time' ? '?v=20261230.prime-time-objective.1' : '');
    s.onload = () => res(true); s.onerror = () => { console.warn('Unable to load chapter resource:', s.src); s.remove(); res(false); }; document.head.appendChild(s);
  });
  if (CUR.section!=='objective' || CUR.slug!==requestedSlug || parseGradeId(CUR.grade).join('/')!==[board,gradeNum].join('/')) return;
  const hasData = isIITMCQNested(window.objectiveData)
    ? Object.keys(window.objectiveData || {}).length > 0
    : (window.objectiveData && window.objectiveData.length);
  hasData
    ? renderObjective(window.objectiveData, wrap)
    : renderComingSoon(wrap,'🎯','Objective','Objective questions for this chapter are being added. Add them in <code>objective.js</code>');
}

function renderObjective(data, wrap) {
  if (isIITFoundation()) { renderIITObjective(data, wrap); return; }
  const usePalette = isCisceObjGrade();
  const tabs = ['mcq','tof','fib','match'];
  const makeCard = (q, num) => {
    const type = q.type||'mcq';
    const badgeClass = {mcq:'mcq',tof:'two',fib:'three',match:'four',ar:'ar'}[type]||'mcq';
    let body='', questionOverride=null;
    if (type==='mcq') {
      body=`<div class="options" data-answer="${q.answer}">${(q.options||[]).map((opt,idx)=>`<div class="option" data-opt="${idx}"><span class="opt-label">${String.fromCharCode(65+idx)}</span><span class="opt-text">${mathify(opt)}</span></div>`).join('')}</div>`;
    } else if (type==='tof') {
      body=`<div class="options options-tof" data-answer="${q.answer}"><div class="option" data-opt="true"><span class="opt-label">T</span><span class="opt-text">True</span></div><div class="option" data-opt="false"><span class="opt-label">F</span><span class="opt-text">False</span></div></div>`;
    } else if (type==='fib') {
      const ans=(q.answer||'').replace(/"/g,'&quot;');
      const blankHtml=`<span class="fib-blank" data-answer="${ans}"><button class="fib-toggle-btn" onclick="toggleFibAnswer(this)">Show Answer</button></span>`;
      questionOverride=/_{3,}/.test(q.question||'')?mathify(q.question||'').replace(/_{3,}/,blankHtml):`${mathify(q.question||'')} ${blankHtml}`;
    } else if (type==='ar') {
      const opts={A:'Both A & R true; R is correct explanation',B:'Both A & R true; R is not correct explanation',C:'A is true, R is false',D:'A is false, R is true'};
      questionOverride=`<strong>Assertion:</strong> ${mathify(q.assertion)||''}<br><strong>Reason:</strong> ${mathify(q.reason)||''}`;
      body=`<div class="options" data-answer="${q.answer}">${Object.entries(opts).map(([k,v])=>`<div class="option" data-opt="${k}"><span class="opt-label">${k}</span>${v}</div>`).join('')}</div>`;
    } else if (type==='match') {
      const pairs=q.pairs||[];
      const shuffled=pairs.map((p,idx)=>({text:p[1],idx})).sort(()=>Math.random()-0.5);
      body=`<div class="match-wrap" data-total="${pairs.length}"><div class="match-col">${pairs.map((p,idx)=>`<div class="match-item" data-match-left="${idx}">${mathify(p[0])}</div>`).join('')}</div><div class="match-col">${shuffled.map(s=>`<div class="match-item match-right" data-match-right="${s.idx}">${mathify(s.text)}</div>`).join('')}</div></div><div class="match-result"></div><button class="fib-check-btn" onclick="checkMatch(this)">Check Matches</button>`;
    }
    const image = q.image ? `<img class="mcq-question-image" src="${q.image}" alt="Question ${num} figure" loading="lazy"${q.imageWidth ? ` style="width:min(${q.imageWidth},100%);max-width:100%;"` : ''}>` : '';
    const lab = q.primeLab&&window.P4FPrimeTimeLab ? window.P4FPrimeTimeLab.markup(q) : '';
    return `<div class="mcq-card" data-qtype="${type}"><div class="mcq-header"><span class="qno ${badgeClass}">${num}</span><div class="mcq-question" style="margin-bottom:0;">${questionOverride!==null?questionOverride:mathify(q.question)}</div></div>${image}${body}${q.explanation?`<div class="explanation" style="display:none;margin-top:10px;padding:10px;background:var(--sbg-desc);border-radius:8px;border-left:3px solid var(--col-desc);">${mathify(q.explanation)}${lab}</div>`:''}</div>`;
  };
  if (usePalette) {
    let html = '';
    tabs.forEach(tabId => {
      const items = data.filter(q=>(q.type||'mcq')===tabId);
      html += `<div class="obj-section" id="obj-${tabId}" style="${tabId!=='mcq'?'display:none':''}">`;
      html += objPaletteHTML(tabId, items.length) + objNavHTML(tabId);
      let n=0; html += items.map(q=>makeCard(q,++n)).join('');
      html += '</div>';
    });
    wrap.innerHTML = html;
    applyOptionsLayout(wrap);
    document.querySelectorAll('.obj-section').forEach(applyObjViewMode);
  } else {
    let html = `<div class="desc-tabs" style="margin-bottom:16px;">
      <div class="pyq-tab t-mcq active" onclick="filterObjective('mcq')"><span class="tab-dot" style="background:var(--pyq-mcq);">M</span>MCQs</div>
      <div class="pyq-tab t-two" onclick="filterObjective('tof')"><span class="tab-dot" style="background:var(--pyq-two);">T</span>True/False</div>
      <div class="pyq-tab t-three" onclick="filterObjective('fib')"><span class="tab-dot" style="background:var(--pyq-three);">F</span>Fill in the Blanks</div>
      <div class="pyq-tab t-four" onclick="filterObjective('match')"><span class="tab-dot" style="background:var(--pyq-four);">M</span>Matching Type</div>
    </div>`;
    const counters={};
    html += data.map(q=>{ counters[q.type||'mcq']=(counters[q.type||'mcq']||0)+1; return makeCard(q,counters[q.type||'mcq']); }).join('');
    wrap.innerHTML = html;
    applyOptionsLayout(wrap);
    filterObjective('mcq');
  }
  if (window.MathJax?.typesetPromise) MathJax.typesetPromise([wrap]).catch(err=>console.log('MathJax error:',err));
}

function filterObjSection(level, el) {
  document.querySelectorAll('#obj-tabbar .pyq-tab').forEach(t=>t.classList.remove('active'));
  if(el) el.classList.add('active');
  if (isCisceObjGrade()) {
    ['mcq','tof','fib','match'].forEach(id=>{
      const sec=document.getElementById('obj-'+id);
      if(sec) { sec.style.display=id===level?'':'none'; if(id!==level) sec.querySelectorAll('.mcq-card').forEach(card=>syncObjectivePrimeLab(card,false)); }
    });
    OBJ_VIEW.index[level]=0;
    applyObjViewMode(document.getElementById('obj-'+level));
  } else {
    filterObjective(level);
  }
}



/* ══════ CBSE + CISCE PLAY & LEARN ══════ */
let PLAYLEARN_ACTIVE='sim';

async function loadPlayLearn(){
  if(!isCBSEorCISCE() && !isIITFoundation()) return;

  const simHost=document.getElementById('playlearn-sim');
  const flashHost=document.getElementById('playlearn-flash');

  if(isIITFoundation()){
    const [board,grade]=parseGradeId(CUR.grade);
    const slug=CUR.slug;
    simHost.innerHTML='<div class="coming-soon"><h3>Loading simulations…</h3></div>';
    window.simulationData=undefined;
    await new Promise(resolve=>{
      const script=document.createElement('script');
      script.src='boards/'+board+'/grade'+grade+'/'+slug+'/simulation.js'+(board==='iit-foundation'&&String(grade)==='6'&&slug==='exponents-and-powers'?'?v=20261219.3':'');
      script.onload=()=>{script.remove();resolve();};
      script.onerror=()=>{script.remove();resolve();};
      document.head.appendChild(script);
    });
    if(CUR.slug!==slug || parseGradeId(CUR.grade).join('/')!==[board,grade].join('/') || CUR.section!=='playlearn') return;
    const simulations=window.simulationData;
    simHost.replaceChildren();
    if(Array.isArray(simulations)&&simulations.length){
      simulations.forEach(sim=>{
        const card=document.createElement('div');card.className='sim-card';
        const heading=document.createElement('div');heading.className='sim-header';
        const title=document.createElement('div');title.className='sim-title';title.textContent=sim.title;
        const frame=document.createElement('iframe');frame.title=sim.title;
        frame.style.cssText='width:100%;height:clamp(420px,82dvh,980px);border:0;display:block;background:#fff;border-radius:12px';
        frame.setAttribute('sandbox','allow-scripts');frame.setAttribute('allowfullscreen','');
        frame.srcdoc=sim.html;
        heading.append(title);card.append(heading,frame);simHost.append(card);
      });
    }else simHost.innerHTML='<div class="coming-soon"><h3>Simulation</h3><p>Coming soon</p></div>';
    flashHost.innerHTML='<div class="coming-soon"><h3>Flash Cards</h3><p>Coming soon</p></div>';
    document.getElementById('playlearn-quiz-wrap').innerHTML='<div class="coming-soon"><h3>Quiz</h3><p>Coming soon</p></div>';
    showPlayLearnSec('sim',document.querySelector('#playlearn-tabbar .pl-sim'));
    return;
  }
  try{
    if(typeof loadSim==='function') await loadSim();
    const src=document.getElementById('panel-sim');
    if(simHost && src) simHost.innerHTML=src.innerHTML;
  }catch(e){
    if(simHost) simHost.innerHTML='<div class="coming-soon"><h3>Simulation</h3></div>';
  }

  try{
    if(typeof loadFlash==='function') await loadFlash();
    const src=document.getElementById('panel-flash');
    if(flashHost && src) flashHost.innerHTML=src.innerHTML;
  }catch(e){
    if(flashHost) flashHost.innerHTML='<div class="coming-soon"><h3>Flash Cards</h3></div>';
  }

  const quiz=document.getElementById('playlearn-quiz-wrap');
  if(quiz) quiz.innerHTML='<div class="coming-soon"><div class="cs-icon">🧠</div><h3>Quiz</h3><p>Quiz questions for this chapter are being added.</p></div>';

  showPlayLearnSec(PLAYLEARN_ACTIVE,document.querySelector('#playlearn-tabbar .pl-'+PLAYLEARN_ACTIVE));
  if(window.MathJax?.typesetPromise) MathJax.typesetPromise([document.getElementById('panel-playlearn')]).catch(()=>{});
}
function showPlayLearnSec(type,el){
  PLAYLEARN_ACTIVE=type;
  document.querySelectorAll('#playlearn-tabbar .pyq-tab').forEach(x=>x.classList.remove('active'));
  if(el) el.classList.add('active');
  ['sim','quiz','flash'].forEach(id=>{
    const x=document.getElementById('playlearn-'+id);
    if(x) x.style.display=(id===type)?'block':'none';
  });
  const c=document.getElementById('content'); if(c) c.scrollTop=0;
}


/* ══════ CISCE CAMBRIDGE SECTION CONTROLS ══════ */
function cisceToolbarHTML(){
  return `<div class="cisce-section-tools">
    <button class="gv-btn" title="Multi View" onclick="event.stopPropagation();cisceSetView('multi')">☰</button>
    <button class="gv-btn" title="Single View" onclick="event.stopPropagation();cisceSetView('single')">🎯</button>
    <button class="gv-btn" title="Font Smaller" onclick="event.stopPropagation();globalAdjustFont(-0.1)">A-</button>
    <button class="gv-btn" title="Font Larger" onclick="event.stopPropagation();globalAdjustFont(0.1)">A+</button>
    <button class="gv-btn" title="Theme" onclick="event.stopPropagation();toggleTheme()">◐</button>
    <button class="gv-btn" title="Expand View" onclick="event.stopPropagation();toggleFullscreen()">⛶</button>
  </div>`;
}
function placeCISCETools(){
  document.querySelectorAll('.cisce-section-tools').forEach(x=>x.remove());
}
function cisceSetView(mode){
  const sec=CUR.section;
  if(sec==='desc'){
    if(typeof setDescViewMode==='function') setDescViewMode(mode==='single'?'practice':'list');
    return;
  }
  if(sec==='objective'){
    if(typeof setObjViewMode==='function') setObjViewMode(mode==='single'?'practice':'list');
    return;
  }
  if(sec==='runthrough'){
    setCISCERunThroughView(mode);
  }
}
let CISCE_RT_VIEW='single', CISCE_RT_INDEX={};
function getActiveCISCERunThroughSection(){
  return [...document.querySelectorAll('#runthrough-content-wrap .runthrough-section')]
    .find(x=>getComputedStyle(x).display!=='none') || null;
}
function renderCISCERunThroughNav(sec){
  if(!sec) return;
  const type=sec.id.replace('runthrough-','');
  const cards=[...sec.querySelectorAll('.runthrough-card')];
  let nav=sec.querySelector('.cisce-rt-single-nav');
  if(!cards.length){ if(nav) nav.remove(); return; }
  let idx=CISCE_RT_INDEX[type]||0;
  if(idx<0) idx=0;
  if(idx>=cards.length) idx=cards.length-1;
  CISCE_RT_INDEX[type]=idx;
  if(!nav){
    nav=document.createElement('div');
    nav.className='iit-practice-nav iit-practice-nav-combined cisce-rt-single-nav';
    sec.insertBefore(nav,sec.firstChild);
  }
  const circles=cards.map((_,i)=>`<div class="iit-palette-num${i===idx?' current':''}" onclick="cisceRTGoTo('${type}',${i})">${i+1}</div>`).join('');
  nav.innerHTML=`
    <button class="iit-nav-btn iit-nav-accent" onclick="cisceRTMove('${type}',-1)" ${idx===0?'disabled':''}>◀ Previous</button>
    <button class="iit-nav-btn iit-nav-accent" onclick="cisceRTMove('${type}',1)" ${idx===cards.length-1?'disabled':''}>Next ▶</button>
    <div class="iit-palette">${circles}</div>
    <span class="iit-nav-progress">${idx+1} / ${cards.length}</span>`;
}
function setCISCERunThroughView(mode){
  CISCE_RT_VIEW=mode;
  const sec=getActiveCISCERunThroughSection();
  if(!sec) return;
  const type=sec.id.replace('runthrough-','');
  const cards=[...sec.querySelectorAll('.runthrough-card')];
  if(!cards.length) return;
  let idx=CISCE_RT_INDEX[type]||0;
  if(idx>=cards.length) idx=cards.length-1;
  CISCE_RT_INDEX[type]=Math.max(0,idx);
  cards.forEach((c,i)=>c.style.display=(mode==='multi'||i===CISCE_RT_INDEX[type])?'':'none');
  let nav=sec.querySelector('.cisce-rt-single-nav');
  if(mode==='single'){
    renderCISCERunThroughNav(sec);
    nav=sec.querySelector('.cisce-rt-single-nav');
    if(nav) nav.style.display='flex';
  }else if(nav){ nav.style.display='none'; }
}
function cisceRTGoTo(type,idx){
  CISCE_RT_INDEX[type]=idx;
  setCISCERunThroughView('single');
  const c=document.getElementById('content'); if(c) c.scrollTop=0;
}
function cisceRTMove(type,delta){
  const sec=document.getElementById('runthrough-'+type); if(!sec) return;
  const total=sec.querySelectorAll('.runthrough-card').length;
  CISCE_RT_INDEX[type]=Math.max(0,Math.min(total-1,(CISCE_RT_INDEX[type]||0)+delta));
  setCISCERunThroughView('single');
  const c=document.getElementById('content'); if(c) c.scrollTop=0;
}

/* ══════ CISCE CAMBRIDGE RUN-THROUGH ══════
   Optional chapter file: boards/cisce/gradeN/<chapter>/runthrough.js
   Supported globals: window.runThroughData or window.runthroughData.
   Items use type: mcq, fib, match, tof, define, concept, saq, laq, numericals, challenge. */
const RUNTHROUGH_TYPES=[
  ['mcq','MCQs'],['fib','Fill in the Blanks'],['match','Matching'],
  ['tof','True/False'],['define','Define'],['concept','Concept Map'],
  ['saq','SAQs'],['laq','LAQs'],['numericals','Numericals'],['challenge','Challenge']
];

async function loadRunThrough(){
  const wrap=document.getElementById('runthrough-content-wrap');
  if(!wrap) return;
  if(!isCISCECambridge()){
    wrap.innerHTML='';
    return;
  }
  wrap.innerHTML='<div class="loading">Loading Run-through…</div>';
  window.runThroughData=undefined; window.runthroughData=undefined;
  document.querySelectorAll('[data-runthrough]').forEach(x=>x.remove());

  const map=GRADE_ID_MAP[CUR.grade];
  if(!map || !CUR.slug){ renderRunThrough([]); return; }
  const [board,gradeNum]=map;

  await new Promise(res=>{
    const sc=document.createElement('script');
    sc.dataset.runthrough='1';
    sc.src=`boards/${board}/grade${gradeNum}/${CUR.slug}/runthrough.js`;
    sc.onload=sc.onerror=res;
    document.head.appendChild(sc);
  });
  const data=window.runThroughData || window.runthroughData || [];
  renderRunThrough(Array.isArray(data)?data:[]);
}

function runThroughCard(q,n){
  const question=mathify(q.question || q.q || q.prompt || '');
  const answer=mathify(q.answer || q.ans || q.solution || '');
  return `<div class="mcq-card runthrough-card">
    <div class="mcq-header"><span class="qno">${n}</span><div class="mcq-question">${question}</div></div>
    ${answer?`<div class="explanation" style="display:none;"><strong>Answer:</strong> ${answer}</div>`:''}
  </div>`;
}
function renderRunThrough(data){
  const wrap=document.getElementById('runthrough-content-wrap');
  if(!wrap) return;
  let html='';
  RUNTHROUGH_TYPES.forEach(([id,label],idx)=>{
    const items=data.filter(q=>(q.type||'').toLowerCase()===id);
    html+=`<div class="runthrough-section" id="runthrough-${id}" style="${idx?'display:none':''}">`;
    if(items.length){
      html+=items.map((q,i)=>runThroughCard(q,i+1)).join('');
    }else{
      html+=`<div class="coming-soon"><div class="cs-icon">⚡</div><h3>${label}</h3><p>Questions for this subsection are being added.</p></div>`;
    }
    html+='</div>';
  });
  wrap.innerHTML=html;
  wrap.querySelectorAll('.runthrough-card').forEach(card=>{
    card.addEventListener('click',()=>{
      const ans=card.querySelector('.explanation');
      if(ans) ans.style.display=ans.style.display==='none'?'block':'none';
    });
  });
  showRunThroughSec('mcq',document.querySelector('#runthrough-tabbar .rt-mcq'));
  if(window.MathJax?.typesetPromise) MathJax.typesetPromise([wrap]).catch(()=>{});
}
function showRunThroughSec(type,el){
  document.querySelectorAll('#runthrough-tabbar .pyq-tab').forEach(t=>t.classList.remove('active'));
  if(el) el.classList.add('active');
  document.querySelectorAll('#runthrough-content-wrap .runthrough-section').forEach(sec=>{
    sec.style.display=sec.id===`runthrough-${type}`?'block':'none';
  });
  setCISCERunThroughView(CISCE_RT_VIEW);
  const c=document.getElementById('content'); if(c) c.scrollTop=0;
}

/* ══════ IIT FOUNDATION: Objective questions with List/Practice view ══════ */
const IIT_PRACTICE = { index: 0, mode: 'practice' };

/* ══ IIT Foundation MCQs: Concept + Level (Level-C / Level-O / Level-A) state ══ */
const IIT_MCQ = { concept: null, level: 'levelC' };
const IIT_LEVELS = [
  {id:'levelC', label:'Level-C'},
  {id:'levelO', label:'Level-O'},
  {id:'levelA', label:'Level-A'}
];
function isIITMCQNested(data) {
  return CUR.iitTab === 'mcq' && data && !Array.isArray(data) && typeof data === 'object';
}
function getIITMCQArray(data) {
  if (!isIITMCQNested(data)) return data || [];
  const concepts = Object.keys(data);
  if (!IIT_MCQ.concept || !data[IIT_MCQ.concept]) IIT_MCQ.concept = concepts[0];
  const levels = data[IIT_MCQ.concept] || {};
  if (!levels[IIT_MCQ.level] || !levels[IIT_MCQ.level].length) {
    const firstNonEmpty = IIT_LEVELS.find(l => levels[l.id] && levels[l.id].length);
    if (firstNonEmpty) IIT_MCQ.level = firstNonEmpty.id;
  }
  return levels[IIT_MCQ.level] || [];
}
function currentIITArray() { return ACTIVE_QARRAY; }
let ACTIVE_QARRAY = []; // question array currently shown in the shared Multi-Questions/Single-Question viewer
function setIITConcept(concept) {
  IIT_MCQ.concept = concept;
  IIT_MCQ.level = 'levelC';
  IIT_PRACTICE.index = 0;
  renderIITObjective(window.objectiveData, document.getElementById('objective-content-wrap'));
}
function setIITLevel(level) {
  IIT_MCQ.level = level;
  IIT_PRACTICE.index = 0;
  renderIITObjective(window.objectiveData, document.getElementById('objective-content-wrap'));
}

/* ══ Shared Multi-Questions/Single-Question card viewer (reused by IIT Foundation, Competitive Exams, Premier Institutes and Others) ══ */
function worksheetSolutionMethods(q){
 const items=[{solution:q.explanation},...(Array.isArray(q.methods)?q.methods:[])];
 if(typeof q.shortcut==='string')items.push({solution:q.shortcut,quick:true});
 const seen=new Set(),valid=items.filter(m=>m&&typeof m.solution==='string'&&m.solution.trim()&&!seen.has(m.solution.trim())&&seen.add(m.solution.trim()));
 const renderWorked=(solution)=>{
   if(Array.isArray(q.solutionSteps)&&q.solutionSteps.length){
     return '<div class="p4f-solution-steps">'+q.solutionSteps.map((step,i)=>'<section class="p4f-solution-step"><span class="p4f-step-number">'+(i+1)+'</span><div class="p4f-step-copy">'+(typeof step==='string'?mathify(step):mathify(step.text||''))+'</div></section>').join('')+'</div>';
   }
   const raw=String(solution||'');
   // Rich solutions are complete HTML/MathJax fragments. Splitting them at
   // punctuation can close a question card early and nest subsequent cards.
   if (/<\/?[a-z][\w:-]*(?:\s|\/?>)/i.test(raw) || /\\[([]|\$\$/.test(raw)) return formatIITSolution(raw);
   const clean=raw;
   const parts=clean.split(/(?<=[.!?])\s+(?=[A-Z0-9])/).map(x=>x.trim()).filter(Boolean);
   if(parts.length<2)return formatIITSolution(clean);
   return '<div class="p4f-solution-steps">'+parts.map((part,i)=>'<section class="p4f-solution-step"><span class="p4f-step-number">'+(i+1)+'</span><div class="p4f-step-copy">'+formatIITSolution(part)+'</div></section>').join('')+'</div>';
 };
 if(valid.length<=1)return renderWorked(q.explanation);
 return '<div class="p4f-method-tabs">'+valid.map((m,i)=>'<button type="button" aria-pressed="'+(i===0)+'" onclick="switchWorksheetMethod(event,this,'+i+')">'+(m.quick?'⚡ Short-cut':'Method-'+(i+1))+'</button>').join('')+'</div>'+valid.map((m,i)=>'<div class="p4f-method-body" data-method="'+i+'" '+(i?'hidden':'')+'>'+renderWorked(m.solution)+'</div>').join('');
}
function escapeWorksheetLabel(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function switchWorksheetMethod(e,b,i){e.stopPropagation();const box=b.closest('.explanation');box.querySelectorAll('.p4f-method-body').forEach(p=>p.hidden=Number(p.dataset.method)!==i);box.querySelectorAll('.p4f-method-tabs button').forEach((p,j)=>p.setAttribute('aria-pressed',String(j===i)));typesetMathSafe(box);}
async function p4fSimulationFullscreen(event,button){event.stopPropagation();const pane=button.closest('.p4f-sim-pane');if(!pane)return;try{if(document.fullscreenElement===pane){await document.exitFullscreen();button.textContent='⛶';return;}if(pane.requestFullscreen){await pane.requestFullscreen();button.textContent='×';return;}}catch(e){}pane.classList.toggle('p4f-sim-expanded');button.setAttribute('aria-pressed',String(pane.classList.contains('p4f-sim-expanded')));button.textContent=pane.classList.contains('p4f-sim-expanded')?'×':'⛶';}
function p4fPlaceQuestionTools(card){const box=card.querySelector('.explanation');if(!box)return;card.querySelectorAll('.p4f-question-tools,.p4f-question-actions').forEach(el=>{if(!box.contains(el)&&!el.contains(box)&&!el.parentElement.closest('.p4f-question-tools,.p4f-question-actions'))box.before(el);});}
function ensureP4FSolutionStyles(){if(document.getElementById('p4f-responsive-solutions'))return;const style=document.createElement('style');style.id='p4f-responsive-solutions';style.textContent=".p4f-sim-pane:fullscreen,.p4f-sim-expanded{background:var(--sbg-desc,#fff);padding:8px;box-sizing:border-box;display:flex!important;flex-direction:column}.p4f-sim-expanded{position:fixed!important;inset:0;z-index:99999;margin:0!important}.p4f-sim-pane:fullscreen iframe,.p4f-sim-expanded iframe{flex:1;height:100%!important;min-height:0}.p4f-sim-toolbar{display:flex;justify-content:flex-end;align-items:center;gap:4px;margin-bottom:2px}.p4f-sim-pane{margin-top:4px!important}.p4f-sim-pane iframe{box-sizing:border-box}.p4f-sim-toolbar button{padding:5px 9px;border:1px solid #8b5cf6;border-radius:6px;background:transparent;color:inherit}.p4f-mobile-close{display:none!important}.iit-q-card .p4f-sim-tabs{display:flex!important;gap:6px;margin-bottom:8px}.iit-q-card .p4f-sim-tabs button{flex:1;padding:7px;border:1px solid #8b5cf6;border-radius:7px;background:transparent;color:inherit}.iit-q-card .p4f-sim-tabs button[aria-pressed=true]{background:#6d28d9;color:white}.iit-q-card .explanation .p4f-mobile-hide{display:none!important}.p4f-method-body[hidden]{display:none!important}.p4f-method-tabs{display:flex;flex-wrap:wrap;gap:5px}@media(max-width:900px){.iit-q-card.p4f-mobile-solution .p4f-question-content,.iit-q-card.p4f-mobile-solution .mcq-header,.iit-q-card.p4f-mobile-solution .options,.iit-q-card.p4f-mobile-solution .iit-answer-wrap{display:none!important}.iit-q-card.p4f-mobile-solution>.explanation{margin:0!important;padding:8px!important;min-width:0;max-width:100%;box-sizing:border-box}.iit-q-card .p4f-mobile-close{display:block!important;margin:0 0 4px auto;border:0;background:transparent;color:inherit;font-size:22px}.iit-q-card .p4f-sim-tabs{display:flex!important;gap:6px;margin-bottom:6px}.p4f-sim-tabs button{flex:1;padding:6px;border:1px solid #8b5cf6;border-radius:7px;background:transparent;color:inherit}.p4f-sim-tabs button[aria-pressed=true]{background:#6d28d9;color:white}.iit-q-card .p4f-sim-pane iframe{height:clamp(340px,76dvh,780px)!important;max-width:100%}.iit-q-card .p4f-mobile-hide{display:none!important}}";style.textContent+=".iit-q-card.p4f-mobile-solution>.explanation{margin:0!important;padding:6px!important;width:100%;box-sizing:border-box}.iit-q-card.p4f-mobile-solution .p4f-mobile-close{display:block!important;float:right;margin:0;border:0;background:transparent;color:inherit;font-size:22px;line-height:28px}.iit-q-card .p4f-sim-tabs{justify-content:flex-start;gap:5px;margin:0 32px 4px 0}.iit-q-card .p4f-sim-tabs button{flex:0 0 auto!important;width:auto!important;padding:4px 10px!important;font-size:12px;min-height:28px}.iit-q-card .p4f-sim-pane iframe{height:clamp(300px,64dvh,560px)!important;width:100%!important}.iit-q-card .p4f-sim-pane:fullscreen iframe,.iit-q-card .p4f-sim-expanded iframe{height:100%!important}";style.textContent+=".iit-q-card .explanation:has(.p4f-vector-switch){position:relative;padding-top:8px!important}.iit-q-card .explanation:has(.p4f-vector-switch)>.p4f-mobile-close{display:flex!important;position:absolute;top:6px;right:6px;align-items:center;justify-content:center;width:34px;height:34px;border:0;border-radius:8px;background:linear-gradient(145deg,#9061e9,#6941c6);color:#fff;box-shadow:0 2px 0 #4c1d95;font-size:24px;z-index:3;float:none;margin:0}.iit-q-card .p4f-vector-switch{min-height:36px;align-items:center;margin-right:46px!important}.iit-q-card .p4f-vector-switch button{background:#6941c6!important;color:white!important;border:0!important;border-radius:7px!important;min-height:32px!important}.iit-q-card ";style.textContent+=".p4f-vector-switch{display:flex!important;align-items:center!important;justify-content:space-between!important;flex-wrap:nowrap!important;gap:7px!important;margin:0 46px 8px 0!important;min-height:38px!important}.p4f-vector-switch>button{flex:0 0 auto!important;min-height:36px!important;padding:0 14px!important;border-radius:9px!important;font-size:13px!important;letter-spacing:.1px}.p4f-vector-controls{display:flex!important;flex:0 0 auto!important;align-items:center!important;justify-content:flex-end!important;gap:6px!important;margin-left:auto!important;margin-right:0!important}.p4f-vector-controls button{width:36px!important;min-width:36px!important;height:36px!important;border-radius:9px!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;font-size:17px!important;line-height:1!important;padding:0!important;background:linear-gradient(145deg,#8754df,#5b2bb7)!important;color:#fff!important;border:1px solid rgba(255,255,255,.22)!important;box-shadow:0 2px 0 #45208f,0 3px 7px rgba(65,35,120,.18)!important}.p4f-vector-controls button:active,.p4f-vector-switch>button:active{transform:translateY(1px)}.p4f-solution-steps{display:grid;gap:9px;margin:8px 0}.p4f-solution-step{display:grid;grid-template-columns:28px minmax(0,1fr);align-items:start;gap:9px;padding:9px 11px;border:1px solid rgba(105,65,198,.16);border-radius:10px;background:rgba(105,65,198,.045)}.p4f-step-number{display:flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:50%;background:linear-gradient(145deg,#8754df,#5b2bb7);color:#fff;font-size:13px;font-weight:800;box-shadow:0 2px 0 #45208f}.p4f-step-copy{min-width:0;line-height:1.65}.p4f-step-copy p{margin:0}.iit-q-card .explanation:has(.p4f-vector-switch)>.p4f-mobile-close{right:5px!important;top:6px!important;width:36px!important;height:36px!important}.iit-q-card .p4f-vector-switch{margin-right:48px!important}@media(max-width:520px){.p4f-vector-switch{gap:5px!important;margin-right:43px!important}.p4f-vector-switch>button{padding:0 10px!important;font-size:12px!important}.p4f-vector-controls{gap:4px!important}.p4f-vector-controls button{width:32px!important;min-width:32px!important;height:32px!important;font-size:15px!important}.p4f-solution-step{grid-template-columns:25px minmax(0,1fr);gap:7px;padding:8px}.p4f-step-number{width:24px;height:24px;font-size:12px}}";style.textContent+=".p4f-vector-switch{display:flex!important;justify-content:space-between!important;gap:4px!important;margin-left:0!important}.p4f-vector-switch>button{font-weight:700!important;white-space:nowrap;box-shadow:0 2px 0 #4c1d95;background:linear-gradient(145deg,#9061e9,#6941c6)!important}.p4f-vector-controls{display:flex;gap:4px;margin-left:auto;align-items:center}.p4f-vector-controls[hidden],.p4f-sim-toolbar[hidden]{display:none!important}.p4f-vector-controls button{width:32px!important;min-width:32px;padding:0!important;height:32px;font-size:15px!important;box-shadow:0 2px 0 #4c1d95}.p4f-vector-expanded,.explanation:has(.p4f-vector-switch):fullscreen{background:var(--sbg-desc,#fff);overflow:auto;padding:10px!important}.p4f-vector-expanded{position:fixed!important;inset:0;z-index:99999}.p4f-vector-expanded iframe,.explanation:fullscreen iframe{height:calc(100dvh - 65px)!important}.p4f-vector-switch~.p4f-sim-pane{margin-top:4px!important}";document.head.appendChild(style);}
function p4fMobile(){return window.matchMedia('(max-width:900px)').matches;}
function p4fSetHidden(el,hide){if(!el)return;if(hide){if(!el.hasAttribute('data-p4f-display'))el.setAttribute('data-p4f-display',JSON.stringify([el.style.getPropertyValue('display'),el.style.getPropertyPriority('display')]));el.style.setProperty('display','none','important');}else if(el.hasAttribute('data-p4f-display')){const [v,p]=JSON.parse(el.getAttribute('data-p4f-display'));el.removeAttribute('data-p4f-display');if(v)el.style.setProperty('display',v,p);else el.style.removeProperty('display');}}
function p4fSeparateEmbeddedSimulation(box){const written=box.querySelector('.p4f-written-pane');if(!written)return;const frames=Array.from(written.querySelectorAll('iframe'));if(!frames.length)return;let pane=box.querySelector('.p4f-sim-pane');if(!pane){pane=document.createElement('div');pane.className='p4f-sim-pane p4f-mobile-hide';pane.innerHTML='<div class="p4f-sim-toolbar"><button type="button" onclick="p4fSimulationFullscreen(event,this)">⛶</button></div>';box.appendChild(pane);}frames.forEach(frame=>{frame.setAttribute('allowfullscreen','');const src=frame.getAttribute('srcdoc');if(src&&!src.includes('p4f-compact-diagram')){frame.setAttribute('srcdoc',src.replace(/<\/style>/i,'<style id="p4f-compact-diagram"></style></style>').replace('<style id="p4f-compact-diagram"></style></style>','</style><style id="p4f-compact-diagram">body{margin:4px!important}body>b{display:none}label{margin:2px 0!important;font-size:12px}input[type=number]{width:65px!important;padding:2px!important}input[type=range]{margin:0!important}svg{width:100%!important;height:clamp(200px,62vh,420px)!important;max-height:none!important;margin:4px auto!important}#r{padding:3px!important;line-height:1.3!important;font-size:12px}button{padding:3px 7px!important}</style>'));}if(frame.getAttribute('srcdoc')?.includes('Vector laboratory')){const html=frame.getAttribute('srcdoc');if(!html.includes('p4fFitVector'))frame.setAttribute('srcdoc',html.replace('</body>','<script>function p4fFitVector(){const svg=document.getElementById("g");if(!svg)return;try{const b=svg.getBBox();if(b.width>0&&b.height>0){const pad=18;svg.setAttribute("viewBox",[b.x-pad,b.y-pad,b.width+2*pad,b.height+2*pad].join(" "));}}catch(e){}}document.addEventListener("input",p4fFitVector);document.addEventListener("click",p4fFitVector);p4fFitVector();</script></body>'));}pane.appendChild(frame);});if(!box.querySelector('.p4f-sim-tabs')){const tabs=document.createElement('div');tabs.className='p4f-sim-tabs';tabs.innerHTML='<button type="button" aria-pressed="true" onclick="switchP4FSimulation(event,this,false)">Written Solution</button><button type="button" aria-pressed="false" onclick="switchP4FSimulation(event,this,true)">Simulation</button>';box.insertBefore(tabs,written);}}
function worksheetSolutionView(card,on){if(!card)return;if(card.classList.contains('vector-ws1-card')){vectorWorksheetSolutionView(card,on);return;}const box=card.querySelector('.explanation');if(!box)return;ensureP4FSolutionStyles();p4fSeparateEmbeddedSimulation(box);const primeLab=box.querySelector(".p4f-prime-lab");if(primeLab&&window.P4FPrimeTimeLab){if(on)window.P4FPrimeTimeLab.mount(primeLab);else window.P4FPrimeTimeLab.unmount(primeLab);}p4fPlaceQuestionTools(card);card.classList.remove('p4f-solution-only');card.classList.toggle('p4f-mobile-solution',!!on);card.querySelectorAll('.p4f-back-question').forEach(b=>b.remove());Array.from(card.children).filter(el=>el!==box).forEach(el=>p4fSetHidden(el,!!on));if(on){const tab=box.querySelector('.p4f-sim-tabs button');if(tab)switchP4FSimulation(null,tab,false);}}
function p4fVectorControl(e,b,control){e.stopPropagation();b.closest('.explanation').querySelector('.p4f-sim-pane iframe')?.contentWindow?.postMessage({type:'p4f-vector-control',control},'*');}
async function p4fVectorFull(e,b){e.stopPropagation();const box=b.closest('.explanation');try{if(document.fullscreenElement===box){await document.exitFullscreen();return;}if(box.requestFullscreen){await box.requestFullscreen();return;}}catch(_){}box.classList.toggle('p4f-vector-expanded');}
function switchP4FSimulation(e,b,sim){if(e)e.stopPropagation();const box=b.closest('.explanation');if(!box)return;const written=box.querySelector('.p4f-written-pane'),pane=box.querySelector('.p4f-sim-pane');if(!written||!pane)return;written.classList.toggle('p4f-mobile-hide',sim);pane.classList.toggle('p4f-mobile-hide',!sim);p4fSetHidden(written,sim);p4fSetHidden(pane,!sim);written.style.setProperty("display",sim?"none":"block","important");pane.style.setProperty("display",sim?"block":"none","important");box.querySelectorAll('.p4f-sim-tabs button').forEach((x,i)=>x.setAttribute('aria-pressed',String(i===Number(sim))));const vectorTabs=box.querySelector('.p4f-vector-switch');if(vectorTabs){const buttons=vectorTabs.querySelectorAll(':scope > button');const controls=vectorTabs.querySelector('.p4f-vector-controls');if(controls)controls.hidden=false;buttons.forEach((x,i)=>{x.style.removeProperty('display');x.setAttribute('aria-pressed',String(i===Number(sim)));});}if(!sim)typesetMathSafe(box);}
window.matchMedia('(max-width:900px)').addEventListener('change',()=>document.querySelectorAll('.iit-q-card.p4f-mobile-solution').forEach(card=>worksheetSolutionView(card,true)));
function formatIITSolution(explanation) {
  const raw = String(explanation || '');
  const match = raw.match(/^\s*(<div[^>]*>\s*<svg\b[\s\S]*?<\/svg>\s*<\/div>)/i);
  if (!match) return mathify(raw);
  const diagram = match[1];
  const calculation = raw.slice(match[0].length);
  return '<div class="iit-solution-split"><div class="iit-solution-calculation">' +
    mathify(calculation) + '</div><div class="iit-solution-diagram">' + diagram + '</div></div>';
}
// Only explicitly aligned equations share a relation column.
function vectorCalculationRow(step) {
  const prefix = '\\(\\displaystyle ';
  if (step.startsWith(prefix)) {
    const expression = step.slice(prefix.length,-2);
    const parts = expression.match(/^(.*?)(=|\\approx)(.*)$/);
    if (parts || expression.startsWith('\\quad')) {
      const [,left,sign,right] = parts || ['', '', '', expression];
      const math = value => value ? prefix + value + '\\)' : '';
      return `<span class="vector-lhs">${math(left)}</span><span class="vector-relation">${sign==='\\approx'?'≈':sign}</span><span>${math(right)}</span>`;
    }
  }
  return `<div class="vector-step-copy">${mathify(step)}</div>`;
}
function vectorWorksheetSolutionHTML(q, idx) {
  const number = q.no || idx + 1;
  const steps = q.solutionSteps || [q.explanation];
  return `<div class="explanation vector-ws1-solution" style="display:none" aria-hidden="true">
    <div class="vector-ws1-toolbar" role="group" aria-label="Question ${number} solution controls">
      <span class="vector-ws1-number" aria-label="Question ${number}">${number}</span>
      ${q.solutionSimulation?`<span class="vector-ws1-sim-controls">
        <button type="button" aria-label="Play simulation" title="Play simulation" onclick="vectorWorksheetControl(this,'play')">▶ Play</button>
        <button type="button" aria-label="Reset simulation" title="Reset simulation" onclick="vectorWorksheetControl(this,'reset')">↻ Reset</button>
        ${q.spatialSimulation?`<button type="button" class="vector-3d" aria-label="Toggle 3D view" title="Toggle 3D view" aria-pressed="false" onclick="vectorWorksheetControl(this,'3d')">3D</button>`:''}
        <button type="button" class="vector-expand" aria-label="Full screen simulation" title="Full screen simulation" onclick="vectorWorksheetFullscreen(this)">⛶ Full screen</button>
      </span>`:''}
      <button type="button" class="vector-close" aria-label="Return to question" title="Return to question" onclick="vectorWorksheetClose(this)">×</button>
    </div>
      <strong class="vector-ws1-context">${mathify(q.solutionSummary || q.question)}</strong>
    <div class="vector-ws1-written">
      ${q.solutionSimulation?`<div class="vector-figure vector-ws1-sim${q.flatDiagram?' vector-flat':''}">
        <iframe title="Vector construction for question ${number}" data-src="${q.solutionSimulation}" sandbox="allow-scripts" allowfullscreen></iframe>
      </div>`:''}
      <div class="vector-ws1-steps">${steps.map(vectorCalculationRow).join('')}</div>
    </div>
  </div>`;
}
function vectorWorksheetSolutionView(card,on) {
  const box=card.querySelector('.vector-ws1-solution');
  if(!box)return;
  p4fPlaceQuestionTools(card);
  Array.from(card.children).filter(el=>el!==box).forEach(el=>p4fSetHidden(el,on));
  card.classList.toggle('vector-ws1-open',!!on);
  const diagram=box.querySelector('.vector-figure iframe');
  if(on && diagram && !diagram.hasAttribute('src'))diagram.src=diagram.dataset.src;
  if(on)typesetMathSafe(box);
  else {
    vectorWorksheetExitFullscreen(box);
    diagram?.contentWindow?.postMessage({type:'p4f-vector-control',control:'reset'},'*');
  }
}
function vectorWorksheetControl(button,control) {
  button.closest('.vector-ws1-solution').querySelector('.vector-ws1-sim iframe').contentWindow?.postMessage({type:'p4f-vector-control',control},'*');
}
function vectorWorksheetExitFullscreen(box) {
  if(document.fullscreenElement===box)document.exitFullscreen?.().catch(()=>{});
  box.classList.remove('vector-ws1-fullscreen');
  const button=box.querySelector('.vector-expand');
  if(button){button.textContent='⛶ Full screen';button.setAttribute('aria-label','Full screen simulation');}
}
function vectorWorksheetClose(button) {
  const box=button.closest('.vector-ws1-solution');
  vectorWorksheetExitFullscreen(box);
  toggleIITCardAnswer(null,button.closest('.iit-q-card'));
}
async function vectorWorksheetFullscreen(button) {
  const box=button.closest('.vector-ws1-solution');
  if(document.fullscreenElement===box || box.classList.contains('vector-ws1-fullscreen')){vectorWorksheetExitFullscreen(box);return;}
  try {if(box.requestFullscreen){await box.requestFullscreen();return;}}catch(e){}
  box.classList.add('vector-ws1-fullscreen');
  button.textContent='⛶ Exit';button.setAttribute('aria-label','Exit full screen');
}
document.addEventListener('fullscreenchange',()=>{
  document.querySelectorAll('.vector-ws1-solution .vector-expand').forEach(button=>{
    const full=document.fullscreenElement===button.closest('.vector-ws1-solution');
    button.textContent=full?'⛶ Exit':'⛶ Full screen';
    button.setAttribute('aria-label',full?'Exit full screen':'Full screen simulation');
    button.title=full?'Exit full screen':'Full screen simulation';
  });
});
window.addEventListener('message',e=>{
  if(e.data?.type==='p4f-vector-sweep'){
    for(const frame of document.querySelectorAll('.vector-flat iframe')){
      if(frame.contentWindow===e.source)frame.parentElement.classList.toggle('sweeping',!!e.data.active);
    }
    return;
  }
  if(e.data?.type!=='p4f-vector-view')return;
  for(const box of document.querySelectorAll('.vector-ws1-solution')){
    if(box.querySelector('.vector-ws1-sim iframe')?.contentWindow!==e.source)continue;
    const button=box.querySelector('.vector-3d');
    if(button)button.setAttribute('aria-pressed',String(!!e.data.spatial));
    break;
  }
});
function buildQuestionCardsHTML(qArray, opts) {
  ensureP4FSolutionStyles();
  opts = opts || {};
  const showExam = !!opts.showExam;
  const showAnswerButton = !!opts.showAnswerButton;
  const tapCardForAnswer = !!opts.tapCardForAnswer;
  const worksheetDescUI = !!opts.worksheetDescUI;
  const accent = opts.accentColor;
  const total = qArray.length;
  if (IIT_PRACTICE.index >= total) IIT_PRACTICE.index = 0;
  const paletteHTML = qArray.map((q,i)=>`<div class="iit-palette-num pt-iit${i===IIT_PRACTICE.index?' current':''}" onclick="jumpToIITQuestion(${i})">${q.no||(i+1)}</div>`).join('');
  const navHtml = opts.combinedNav ? `
    <div class="iit-practice-nav iit-practice-nav-combined" id="iitPracticeNav" style="display:${IIT_PRACTICE.mode==='practice'?'flex':'none'};${accent?`--qc:${accent};`:''}">
      <button class="iit-nav-btn iit-nav-accent" id="iitPrevBtn" onclick="prevIITQuestion()">◀ Previous</button>
      <button class="iit-nav-btn iit-nav-accent" id="iitNextBtn" onclick="nextIITQuestion()">Next ▶</button>
      <div class="iit-palette" id="iitPalette">${paletteHTML}</div>
      <span class="iit-nav-progress" id="iitNavProgress"></span>
    </div>` : `
    <div class="iit-palette-wrap" id="iitPaletteWrap" style="display:${IIT_PRACTICE.mode==='practice'?'block':'none'};${accent?`--qc:${accent};`:''}">
      <div class="iit-palette" id="iitPalette">${paletteHTML}</div>
    </div>
    <div class="iit-practice-nav iit-practice-nav-top" id="iitPracticeNav" style="display:${IIT_PRACTICE.mode==='practice'?'flex':'none'};${accent?`--qc:${accent};`:''}">
      <div class="iit-nav-group">
        <button class="iit-nav-btn iit-nav-accent" id="iitPrevBtn" onclick="prevIITQuestion()">◀ Previous</button>
        <button class="iit-nav-btn iit-nav-accent" id="iitNextBtn" onclick="nextIITQuestion()">Next ▶</button>
      </div>
      <span class="iit-nav-progress" id="iitNavProgress"></span>
    </div>`;
  let html = navHtml + `
    <div class="iit-questions" id="iitQuestions">`;

  html += total ? qArray.map((q, idx) => {
    const options = q.options || {};
    const optsHtml = Object.entries(options).map(([k,v]) => `<div class="option" data-opt="${k}"><span class="opt-label">${k}</span><span class="opt-text">${mathify(v)}</span></div>`).join('');
    const badgesHtml = `<div class="qy-badges">${(showExam && q.exam)?`<span class="qy-badge qy-badge-paper">${q.exam}</span>`:''}${q.year?`<span class="qy-badge qy-badge-year">${q.year}</span>`:''}</div>`;
    const qnoClass = accent ? 'qno qno-accent' : 'qno mcq';
    const qnoStyle = accent ? ` style="--qc:${accent};"` : '';
    const imageHtml = q.image ? `<img class="mcq-question-image" src="${q.image}" alt="Question ${q.no||idx+1} figure" loading="lazy"${q.imageWidth ? ` style="width:min(${q.imageWidth},100%) !important;max-width:min(${q.imageWidth},100%) !important;"` : ''}>` : '';
    return `<div class="mcq-card iit-q-card${tapCardForAnswer?' iit-example-card':''}${q.vectorWorksheetLayout?' vector-ws1-card':''}" data-qidx="${idx}" ${tapCardForAnswer && q.explanation ? 'onclick="toggleIITCardAnswer(event,this)"' : ''} style="display:${IIT_PRACTICE.mode==='list' || idx===IIT_PRACTICE.index ? 'flex':'none'};${q.vectorWorksheetLayout&&accent?`--qc:${accent};`: ''}">
      <div class="p4f-question-content" style="display:contents"><div class="mcq-header"><span class="${qnoClass}"${qnoStyle}>${q.no||idx+1}</span><div class="mcq-question q-text" style="margin-bottom:0;flex:1;">${mathify(q.question)}</div>${(showExam && q.exam) || q.year ? badgesHtml : ''} ${worksheetDescUI && q.explanation ? `<span class="pyq-q-icon iit-desc-reveal" aria-hidden="true">▶</span>` : ''} </div>
      ${imageHtml}
      ${p4fWorksheetChoices(q,options,optsHtml)}
      ${showAnswerButton && q.answer ? `<div class="iit-answer-wrap"><div class="iit-answer-box">${mathify(q.answer)}</div></div>` : ''}
      </div>${q.vectorWorksheetLayout ? vectorWorksheetSolutionHTML(q,idx) : q.explanation ? `<div class="explanation" style="display:none;margin-top:10px;padding:10px;background:var(--sbg-desc);border-radius:8px;border-left:3px solid var(--col-desc);"><button type="button" class="p4f-mobile-close" aria-label="Close solution" onclick="event.stopPropagation();const box=this.closest('.explanation');if(document.fullscreenElement===box)document.exitFullscreen();box.classList.remove('p4f-vector-expanded');toggleIITCardAnswer(null,this.closest('.iit-q-card'))">×</button>${q.solutionSimulation ? `${q.compactSimulationToolbar ? `<div class="p4f-sim-tabs p4f-vector-switch"><button type="button" aria-pressed="true" onclick="switchP4FSimulation(event,this,false)">Written Solution</button><button type="button" aria-pressed="false" onclick="switchP4FSimulation(event,this,true)">Show Simulation</button><div class="p4f-vector-controls"><button type="button" title="Play Motion" aria-label="Play Motion" onclick="p4fVectorControl(event,this,'play')">▶</button><button type="button" title="Reset" aria-label="Reset" onclick="p4fVectorControl(event,this,'reset')">↻</button>${q.spatialSimulation?`<button type="button" title="Rotate 3D view" aria-label="Rotate 3D view" onclick="p4fVectorControl(event,this,'rotate')">3D</button>`:''}<button type="button" title="Full screen" aria-label="Full screen" onclick="p4fVectorFull(event,this)">⛶</button></div></div>` : `<div class="p4f-sim-tabs"><button type="button" aria-pressed="true" onclick="switchP4FSimulation(event,this,false)">Written Solution</button><button type="button" aria-pressed="false" onclick="switchP4FSimulation(event,this,true)">Simulation</button></div>`}` : ''}<div class="p4f-written-pane">${worksheetDescUI?worksheetSolutionMethods(q):formatIITSolution(q.explanation)}${q.primeLab&&window.P4FPrimeTimeLab?window.P4FPrimeTimeLab.markup(q):""}</div>${q.solutionSimulation ? `<div class="p4f-sim-pane p4f-mobile-hide" style="margin-top:12px;position:relative;border:0;background:transparent" onclick="event.stopPropagation()"><div class="p4f-sim-toolbar" ${q.compactSimulationToolbar?'hidden':''} style="position:absolute;top:${q.compactSimulationToolbar?8:4}px;${q.compactSimulationToolbar?'left:8px':'right:8px'};z-index:2"><button type="button" title="Full screen simulation" aria-label="Full screen simulation" style="${q.compactSimulationToolbar?'height:34px;width:34px;padding:0;box-sizing:border-box;background:#6941c6;color:white':''}" onclick="p4fSimulationFullscreen(event,this)">⛶</button></div><iframe allowfullscreen title="Interactive solution for question ${q.no||idx+1}" src="${q.solutionSimulation}" loading="lazy" sandbox="allow-scripts" style="width:100%;height:780px;border:0;background:transparent;display:block"></iframe></div>` : ''}</div>` : ''}
    </div>`;
  }).join('') : `<div class="no-content-state"><div class="no-content-icon">🎯</div><h3>No questions yet</h3><p>Questions for this section are being prepared.</p></div>`;

  html += `</div>`;
  return html;
}
function toggleIITAnswer(btn) {
  const box = btn.nextElementSibling;
  if (!box) return;
  const open = box.style.display === 'block';
  box.style.display = open ? 'none' : 'block';
  btn.textContent = open ? 'Answer' : 'Hide Solution';
  if (!open) typesetMathSafe(box);
}

function toggleIITCardAnswer(event, card) {
  if (event && event.target && event.target.closest('a,button,.option,input,label,select,textarea,.p4f-special,.p4f-multi-tools,.p4f-sim-pane,.p4f-sim-tabs,.p4f-method-tabs,.iit-example-solution')) return;
  if(event)event.stopPropagation();
  const box = card.querySelector('.explanation');
  if (!box) return;
  const open = box.style.display !== 'block';
  box.style.setProperty('display',open?'block':'none','important');
  box.classList.toggle('show',open);
  box.setAttribute('aria-hidden', open ? 'false' : 'true');
  const indicator = card.querySelector('.iit-desc-reveal');
  if (indicator) indicator.textContent = open ? '▼' : '▶';
  worksheetSolutionView(card,open);
  syncIITManualSolution(card,open);
  if (open) typesetMathSafe(box);
}

function finalizeQuestionCards(wrap, qArray) {
  syncIITSingleViewport(wrap);
  applyOptionsLayout(wrap);
  updateIITPracticeMeta(qArray);
  if (window.MathJax && typeof MathJax.typesetPromise === 'function') {
    MathJax.typesetPromise([wrap]).catch(err => console.warn('MathJax typesetting skipped:', err));
  }
}

function renderIITObjective(data, wrap) {
  const nested = isIITMCQNested(data);
  const qArray = nested ? getIITMCQArray(data) : (data || []);
  ACTIVE_QARRAY = qArray;
  if (IIT_PRACTICE.index >= qArray.length) IIT_PRACTICE.index = 0;
  const isObjTab = CUR.iitTab === 'mcq' || CUR.iitTab === 'numericals';

  let html = isObjTab ? `<div class="desc-tabs" style="margin-bottom:16px;">
      <div class="pyq-tab t-mcq ${CUR.iitTab==='mcq'?'active':''}" onclick="setIITObjectiveTab('mcq')"><span class="tab-dot" style="background:var(--pyq-mcq);">M</span>MCQs</div>
      <div class="pyq-tab t-two ${CUR.iitTab==='numericals'?'active':''}" onclick="setIITObjectiveTab('numericals')"><span class="tab-dot" style="background:var(--pyq-two);">N</span>Numericals</div>
    </div>` : '';

  if (nested) {
    const concepts = Object.keys(data);
    html += `<div class="iit-concept-tabs" id="iitConceptTabs">
      ${concepts.map(c => `<button class="iit-concept-tab${c===IIT_MCQ.concept?' active':''}" onclick="setIITConcept('${c.replace(/'/g,"\\'")}')">${c}</button>`).join('')}
    </div>
    <div class="iit-level-tabs" id="iitLevelTabs">
      ${IIT_LEVELS.map(l => `<button class="iit-level-tab${l.id===IIT_MCQ.level?' active':''}" onclick="setIITLevel('${l.id}')">${l.label}</button>`).join('')}
    </div>`;
  }

  const showExam = CUR.iitTab !== 'mcq' && CUR.iitTab !== 'numericals';
  html += buildQuestionCardsHTML(qArray, {showExam});

  wrap.innerHTML = html;
  finalizeQuestionCards(wrap, qArray);
}

/* Global ☰ Multi-Questions / 🎯 Single Question toggle — lives once in the top tab bar,
   persists across Notes/PPTs/Competitive Exams/Premier Institutes/Others/Worksheets/Levels/Institutes. */
/* The active section owns one set of question nodes. Never fall back to
   hidden worksheets from another section, or clone interactive cards. */
function activeQuestionCardsRoot() {
  const ids = {iitoth:'iitOthBody', iitexamples:'iitExamplesBody', iitcomp:'compExamBody',
    objective:'objective-content-wrap', others:'othersBody'};
  return document.getElementById(ids[CUR.section] || 'panel-' + (CUR.section || '')) || null;
}
function iitQuestionContainer(root) {
  return root?.querySelector('.iit-questions') || null;
}
function iitQuestionCards(root) {
  const container = iitQuestionContainer(root);
  return container ? Array.from(container.children).filter(card=>card.matches('.iit-q-card[data-qidx]')) : [];
}
function resetIITCardSolution(card) {
  if (!card || !['iitoth','iitexamples'].includes(CUR.section)) return;
  worksheetSolutionView(card,false);
  card.querySelectorAll('.explanation,.iit-example-solution,.iit-answer-wrap').forEach(box=>{
    box.classList.remove('show');
    box.style.setProperty('display','none','important');
    box.setAttribute('aria-hidden','true');
  });
  const indicator=card.querySelector('.iit-desc-reveal');
  if(indicator)indicator.textContent='▶';
}
function revealActiveQuestionCard(root, index, mode) {
  const container = iitQuestionContainer(root);
  if (!container) return null;
  const cards = iitQuestionCards(root);
  const single = mode === 'practice';
  const selected = single ? cards.find(card=>Number(card.dataset.qidx)===index) : null;
  const previous = cards.find(card=>card.dataset.iitCurrent==='true');
  if (previous && previous!==selected) resetIITCardSolution(previous);
  container.dataset.iitView=single?'practice':'list';
  container.classList.toggle('iit-single-viewport',single);
  container.hidden=false;
  container.style.setProperty('display','block','important');
  cards.forEach(card=>{
    const current=card===selected;
    const show=!single || current;
    if(card.hidden===show)card.hidden=!show;
    if(current)card.dataset.iitCurrent='true';else delete card.dataset.iitCurrent;
    card.style.setProperty('display',show?'flex':'none','important');
    if(show){card.style.removeProperty('visibility');card.style.removeProperty('opacity');}
  });
  return selected;
}
function iitSolutionSwitchHTML(){
  if(!['iitoth','iitexamples'].includes(CUR.section)) return '';
  const on=solutionViewOn();
  return '<button type="button" class="cbse-solution-switch iit-solution-switch" role="switch" aria-checked="'+on+'" onclick="toggleIITSolutionSwitch(this)" title="Show or hide solutions"><span>Solution</span><span class="cbse-switch-track"><span></span></span><span class="cbse-switch-label">'+(on?'ON':'OFF')+'</span></button>';
}
// Preserve the regular worksheet preference outside Vectors-2.
let vectorSolutionOn = true;
function viewingVectorWorksheet(){
  return CUR.section==='iitoth' && !!ACTIVE_QARRAY?.[0]?.vectorWorksheetLayout;
}
function solutionViewOn(){
  return viewingVectorWorksheet() ? vectorSolutionOn : IIT_PRACTICE.solutionOn===true;
}
function setSolutionView(on){
  if(viewingVectorWorksheet())vectorSolutionOn=on;
  else IIT_PRACTICE.solutionOn=on;
}
function applyIITSolutionState(root,card){
  if(!root || !['iitoth','iitexamples'].includes(CUR.section) || IIT_PRACTICE.mode!=='practice') return;
  const on=solutionViewOn();
  const button=document.getElementById('p4fToolbarSolution');
  if(button){button.setAttribute('aria-checked',String(on));button.querySelector('.cbse-switch-label').textContent=on?'ON':'OFF';}
  if(!card)return;
  worksheetSolutionView(card,on);
  card.querySelectorAll('.explanation,.iit-example-solution,.iit-answer-wrap').forEach(box=>{
    box.classList.toggle('show',on);
    box.style.setProperty('display',on?'block':'none','important');
    box.setAttribute('aria-hidden',String(!on));
    if(on)typesetMathSafe(box);
  });
  const indicator=card.querySelector('.iit-desc-reveal');
  if(indicator)indicator.textContent=on?'▼':'▶';
}
function toggleIITSolutionSwitch(button){
  setSolutionView(!solutionViewOn());
  const root=button.closest('#iitOthBody,#iitExamplesBody')||activeQuestionCardsRoot();
  const card=iitQuestionCards(root).find(c=>Number(c.dataset.qidx)===IIT_PRACTICE.index);
  applyIITSolutionState(root,card);
}
function syncIITManualSolution(card,open){
  if(IIT_PRACTICE.mode!=='practice' || card.dataset.iitCurrent!=='true' || !['iitoth','iitexamples'].includes(CUR.section))return;

  setSolutionView(open);
  applyIITSolutionState(activeQuestionCardsRoot(),card);
}
function syncIITSingleViewport(root) {
  const card=revealActiveQuestionCard(root,IIT_PRACTICE.index,IIT_PRACTICE.mode);
  if(card){
    p4fPlaceQuestionTools(card);
    applyIITSolutionState(root,card);
    syncVectorWorksheetSpace(root);
  }
  return card;
}
/* Measure the actual available area below the navigation bar, rather than
   guessing the header height. Never size other worksheets this way. */
function syncVectorWorksheetSpace(root = document.getElementById('iitOthBody')) {
  const host = root?.querySelector('.iit-single-viewport');
  const card = host?.querySelector(':scope > .vector-ws1-card[data-iit-current="true"]');
  if(!card || IIT_PRACTICE.mode!=='practice')return;
  requestAnimationFrame(()=>{
    if(!card.isConnected || card.getBoundingClientRect().width===0)return;
    const rect=host.getBoundingClientRect();
    const content=document.getElementById('content');
    const bottom=Math.min(window.innerHeight,content?.getBoundingClientRect().bottom ?? window.innerHeight);
    const available=Math.max(200,Math.floor(bottom-rect.top-8));
    host.style.setProperty('--vector-workspace-height',available+'px');
  });
}
window.addEventListener('resize',()=>syncVectorWorksheetSpace());
function setGlobalViewMode(mode) {
  mode = (mode === 'practice') ? 'practice' : 'list';
  IIT_PRACTICE.mode = mode;

  const activePanel = activeQuestionCardsRoot();
  const cards = iitQuestionCards(activePanel);

  if (!cards.some(card=>Number(card.dataset.qidx)===IIT_PRACTICE.index)) IIT_PRACTICE.index = 0;

  syncIITSingleViewport(activePanel);

  const practiceNav = activePanel ? activePanel.querySelector('#iitPracticeNav') : document.getElementById('iitPracticeNav');
  const paletteWrap = activePanel ? activePanel.querySelector('#iitPaletteWrap') : document.getElementById('iitPaletteWrap');

  if (practiceNav) practiceNav.style.display = mode === 'practice' ? 'flex' : 'none';
  if (paletteWrap) paletteWrap.style.display = mode === 'practice' ? 'block' : 'none';

  const listBtn = document.getElementById('gvListBtn');
  const practiceBtn = document.getElementById('gvPracticeBtn');
  if (listBtn) listBtn.classList.toggle('active', mode === 'list');
  if (practiceBtn) practiceBtn.classList.toggle('active', mode === 'practice');

  if (activePanel) {
    activePanel.querySelectorAll('.iit-rendered-utility .gv-btn').forEach(btn => {
      const title = (btn.getAttribute('title') || '').toLowerCase();
      if (title === 'multi view') btn.classList.toggle('active', mode === 'list');
      if (title === 'single view') btn.classList.toggle('active', mode === 'practice');
    });
  }

  if (mode === 'practice') {
    updateIITPracticeMeta(currentIITArray());
    scrollIITPaletteIntoView();
  }
}
/* Enable/disable the global toggle per section: active for question sections, inactive (visible but disabled) on Notes/PPTs */
function updateGlobalToggleAvailability(type) {
  const listBtn = document.getElementById('gvListBtn'), practiceBtn = document.getElementById('gvPracticeBtn');
  if (!listBtn || !practiceBtn) return;
  const isQuestionSection = ['iitcomp','iitexamples','iitoth'].includes(type);
  listBtn.disabled = !isQuestionSection;
  practiceBtn.disabled = !isQuestionSection;
  listBtn.classList.toggle('active', isQuestionSection && IIT_PRACTICE.mode==='list');
  practiceBtn.classList.toggle('active', isQuestionSection && IIT_PRACTICE.mode==='practice');
}

function jumpToIITQuestion(idx) {
  const data=currentIITArray();
  if(!Array.isArray(data) || !data.length) return;

  if(!Number.isInteger(idx))return;
  idx=Math.max(0,Math.min(idx,data.length-1));
  const activePanel=activeQuestionCardsRoot();
  if(!iitQuestionCards(activePanel).some(c=>Number(c.dataset.qidx)===idx))return;
  IIT_PRACTICE.index=idx;
  syncIITSingleViewport(activePanel);
  updateIITPracticeMeta(data);
  scrollIITPaletteIntoView();

  const content=document.getElementById('content');
  if(content) content.scrollTop=0;
}
function prevIITQuestion() { if (IIT_PRACTICE.index > 0) jumpToIITQuestion(IIT_PRACTICE.index - 1); }
function nextIITQuestion() {
  const total = currentIITArray().length;
  if (IIT_PRACTICE.index < total - 1) jumpToIITQuestion(IIT_PRACTICE.index + 1);
}
function activeIITQuestionPanel() {
  return activeQuestionCardsRoot();
}
function scrollIITPaletteIntoView() {
  const panel = activeIITQuestionPanel();
  const palette=panel?.querySelector('#iitPalette');
  const el=palette?.querySelectorAll('.iit-palette-num')[IIT_PRACTICE.index];
  if(!el)return;
  const frame=palette.getBoundingClientRect(), dot=el.getBoundingClientRect();
  palette.scrollLeft += dot.left + dot.width/2 - frame.left - frame.width/2;
}
function updateIITPracticeMeta(data) {
  const q = data[IIT_PRACTICE.index]; if (!q) return;
  const total = data.length;
  const panel = activeIITQuestionPanel();
  panel?.querySelectorAll('#iitPalette .iit-palette-num').forEach((el,i)=>{
    const current=i===IIT_PRACTICE.index;
    el.classList.toggle('current',current);
    if(current)el.setAttribute('aria-current','true');else el.removeAttribute('aria-current');
  });
  const prog = panel?.querySelector('#iitNavProgress');
  if (prog) {
    const wsLabel = q.paper || '';
    prog.textContent = ['iitoth','iitexamples'].includes(CUR.section) ? `${IIT_PRACTICE.index+1} / ${total}` : `${IIT_PRACTICE.index+1} of ${total}${wsLabel?' · '+wsLabel:''}`;
  }
  const prevBtn = panel?.querySelector('#iitPrevBtn'); if (prevBtn) prevBtn.disabled = IIT_PRACTICE.index === 0;
  const nextBtn = panel?.querySelector('#iitNextBtn'); if (nextBtn) nextBtn.disabled = IIT_PRACTICE.index === total-1;
}
function setIITObjectiveTab(tab) {
  CUR.iitTab = tab;
  loadObjective();
}

/* ══════════════════════════════════════════════════════════════════ */
/* 🏫 OTHERS (Institutes) — reuses .pyq-tab component + the shared    */
/* Multi-Questions/Single-Question viewer (buildQuestionCardsHTML)     */
/* ══════════════════════════════════════════════════════════════════ */
/* Reuse existing semantic colors for IIT Foundation parent/sub-tab accents (no new colors introduced) */
const IIT_COLOR_CYCLE = ['var(--pyq-mcq)','var(--pyq-ar)','var(--pyq-two)','var(--pyq-three)','var(--pyq-four)','var(--pyq-five)','var(--col-desc)'];
function iitColor(i) { return IIT_COLOR_CYCLE[((i%IIT_COLOR_CYCLE.length)+IIT_COLOR_CYCLE.length)%IIT_COLOR_CYCLE.length]; }
function iit2colHTML(leftHtml, rightHtml) {
  return `<div class="iit2col"><div class="iit2col-left">${leftHtml}</div><div class="iit2col-right">${rightHtml || '<span class="iit-sub-empty">—</span>'}</div></div>`;
}
/* Single-row nav: main tabs laid out inline; the active tab's sub-tabs are spliced in
   immediately after it so they render to its RIGHT in the same horizontal row. */
function iitInlineHTML(parentItemsHtml, activeIndex, subHtml) {
  const parts = parentItemsHtml.slice();
  if (subHtml) {
    parts.splice(activeIndex + 1, 0, '<span class="iit-row-sep"></span>' + subHtml);
  }
  return `<div class="iit-inline-row">${parts.join('')}</div>`;
}
function iitLevels(prefix, dot) {
  return [1,2,3,4,5].map(n => ({ id:'level-'+n, label:'Level '+n, file: prefix+'level-'+n+'.js' }));
}
const OTHERS_TREE = {
  'Narayana':  {
      'WS-1': {
        'CUQ': { type:'mcq', file:'boards/others/narayana/synopsis-1/worksheet-01/cuq.js' },
        'JEE Main': { type:'leveled', dot:'var(--pyq-mcq)', levels:iitLevels('boards/others/narayana/synopsis-1/worksheet-01/jee-main/','var(--pyq-mcq)') },
        'JEE Advanced': {
          'SCQ': { type:'leveled', dot:'var(--pyq-ar)', levels:iitLevels('boards/others/narayana/synopsis-1/worksheet-01/jee-advanced/scq/','var(--pyq-ar)') },
          'MCQ': { type:'leveled', dot:'var(--pyq-two)', levels:iitLevels('boards/others/narayana/synopsis-1/worksheet-01/jee-advanced/mcq/','var(--pyq-two)') },
          'Matching': { type:'mcq', file:'boards/others/narayana/synopsis-1/worksheet-01/jee-advanced/matching.js' },
          'Statement': { type:'mcq', file:'boards/others/narayana/synopsis-1/worksheet-01/jee-advanced/statement.js' },
          'Comprehension': { type:'mcq', file:'boards/others/narayana/synopsis-1/worksheet-01/jee-advanced/comprehension.js' },
          'Matrix Match': { type:'mcq', file:'boards/others/narayana/synopsis-1/worksheet-01/jee-advanced/matrix-match.js' }
        }
      }
    },
  'Sri Chaitanya': {
    'Concept-1': {
      'Clarity Achiever-1': {
        'Single Answer': { type:'mcq', file:'boards/others/sri-chaitanya/concept-1/clarity-achiever-1/single-answer.js' },
        'Statement': { type:'mcq', file:'boards/others/sri-chaitanya/concept-1/clarity-achiever-1/statement.js' },
        'Matching': { type:'mcq', file:'boards/others/sri-chaitanya/concept-1/clarity-achiever-1/matching.js' }
      },
      'Application Skill Achiever-1': {
        'Classroom Task': {
          'Single Answer': { type:'mcq', file:'boards/others/sri-chaitanya/concept-1/application-skill-achiever-1/classroom-task/single-answer.js' },
          'Statement': { type:'mcq', file:'boards/others/sri-chaitanya/concept-1/application-skill-achiever-1/classroom-task/statement.js' },
          'Matching': { type:'mcq', file:'boards/others/sri-chaitanya/concept-1/application-skill-achiever-1/classroom-task/matching.js' }
        },
        'Student Task': {
          'Single Answer': { type:'mcq', file:'boards/others/sri-chaitanya/concept-1/application-skill-achiever-1/student-task/single-answer.js' },
          'Statement': { type:'mcq', file:'boards/others/sri-chaitanya/concept-1/application-skill-achiever-1/student-task/statement.js' },
          'Matching': { type:'mcq', file:'boards/others/sri-chaitanya/concept-1/application-skill-achiever-1/student-task/matching.js' }
        }
      },
      'JEE Main': { type:'leveled', dot:'var(--pyq-mcq)', levels:iitLevels('boards/others/sri-chaitanya/concept-1/jee-main/','var(--pyq-mcq)') },
      'JEE Advanced': { type:'leveled', dot:'var(--pyq-ar)', levels:iitLevels('boards/others/sri-chaitanya/concept-1/jee-advanced/','var(--pyq-ar)') }
    }
  },
  'Bhashyam': {
    'WS-1': {
      'JEE Main': { type:'mcq', file:'boards/others/bhashyam/worksheet-1/jee-main.js' },
      'JEE Descriptive': { type:'desc', file:'boards/others/bhashyam/worksheet-1/jee-descriptive.js' }
    }
  },
  'Allen': { 'Practice Set 1': { type:'mcq', file:'boards/others/allen/practice-set-1.js' } },
  'Aakash': { 'Practice Set 1': { type:'mcq', file:'boards/others/aakash/practice-set-1.js' } },
  'Resonance': { 'Practice Set 1': { type:'mcq', file:'boards/others/resonance/practice-set-1.js' } },
  'Physics Wallah': { 'Practice Set 1': { type:'mcq', file:'boards/others/physics-wallah/practice-set-1.js' } },
  'Vedantu': { 'Practice Set 1': { type:'mcq', file:'boards/others/vedantu/practice-set-1.js' } }
};
const INSTITUTE_ICONS = { 'Narayana':'🏛️','Sri Chaitanya':'🎓','Bhashyam':'📘','Allen':'🅰️','Aakash':'🌌','Physics Wallah':'📱','Resonance':'🎯','Vedantu':'💡' };

const OTH = { institute:null, grade:null, chapter:null, path:[] };

function isOthersBoard() { return CUR.grade === 'others-board'; }

function selectOthersBoard(name, grade, el, chapter, icon) {
  document.querySelectorAll('#premier-institutes-board .ch-item, #premier-institutes-board .grade-row').forEach(i => i.classList.remove('active'));
  if (el) el.classList.add('active');
  CUR.grade = 'others-board';
  CUR.chapter = name;
  CUR.slug = null;
  CUR.hasPyq = false;

  document.getElementById('bc-grade').textContent = 'Premier Institutes';
  document.getElementById('bc-chapter').textContent = (icon||'🏫') + ' ' + name + (grade ? ' · Class ' + grade : '') + (chapter ? ' · ' + chapter : '');
  document.getElementById('breadcrumb').classList.add('visible');
  document.getElementById('welcome').style.display = 'none';
  document.getElementById('sectionBar').classList.remove('visible');
  document.getElementById('pyq-tabbar').classList.remove('visible');
  document.getElementById('desc-tabbar').classList.remove('visible');

  ['notes','desc','objective','runthrough','mock','ppt','flash','gloss','mind','sim','games','pyq','iitcomp','iitexamples','iitformulas','iitoth'].forEach(p => {
    const panel = document.getElementById('panel-'+p);
    if (panel) panel.style.display = 'none';
  });
  document.getElementById('panel-others').style.display = 'block';

  selectOthersInstitute(name, grade, chapter, icon);
  document.getElementById('content').scrollTop = 0;
  if (window.innerWidth <= 640) document.getElementById('sidebar').classList.add('hide');
}

function selectOthersInstitute(name, grade, chapter, icon) {
  OTH.institute = name;
  OTH.grade = grade || null;
  OTH.chapter = chapter || null;
  OTH.path = [];
  const bcChapter = document.getElementById('bc-chapter');
  if (bcChapter) bcChapter.textContent = (icon||'🏫') + ' ' + name + (grade ? ' · Class ' + grade : '') + (chapter ? ' · ' + chapter : '');
  renderOthersView();
}

function othersNavigate(level, key) {
  OTH.path = OTH.path.slice(0, level);
  OTH.path.push(key);
  renderOthersView();
}

function renderOthersView() {
  const tabsWrap = document.getElementById('othersTabsWrap');
  const bodyWrap = document.getElementById('othersBody');
  if (!tabsWrap || !bodyWrap) return;

  if (!OTH.institute) {
    tabsWrap.innerHTML = '';
    bodyWrap.innerHTML = `<div class="no-content-state"><div class="no-content-icon">🏫</div><h3>Select an institute</h3><p>Pick an institute and grade from the sidebar to view its material.</p></div>`;
    return;
  }

  let tabsHtml = '';
  let node = OTHERS_TREE[OTH.institute];
  let level = 0;
  while (node && !node.type) {
    const keys = Object.keys(node);
    const selectedKey = (OTH.path[level] !== undefined && node[OTH.path[level]]) ? OTH.path[level] : keys[0];
    OTH.path[level] = selectedKey;
    tabsHtml += `<div class="desc-tabs" style="margin-bottom:10px;">
      ${keys.map(k => `<div class="pyq-tab${k===selectedKey?' active':''}" onclick="othersNavigate(${level},'${k.replace(/'/g,"\\'")}')">${k}</div>`).join('')}
    </div>`;
    node = node[selectedKey];
    level++;
  }
  OTH.path = OTH.path.slice(0, level);
  tabsWrap.innerHTML = tabsHtml;

  if (!node) {
    bodyWrap.innerHTML = `<div class="no-content-state"><div class="no-content-icon">🎯</div><h3>Coming soon</h3><p>This section is being prepared.</p></div>`;
    return;
  }
  if (node.type === 'leveled') {
    if (IIT_LVL.node !== node) loadIITLeveledNode(node, bodyWrap);
    else renderIITLevelSection(node, bodyWrap);
    return;
  }
  loadOthersLeaf(node);
}

async function loadOthersLeaf(node) {
  const bodyWrap = document.getElementById('othersBody');
  bodyWrap.innerHTML = spinnerHTML('🎯','Loading…');
  window.othersQuestionData = undefined;
  document.querySelectorAll('[data-othersq]').forEach(s=>s.remove());
  IIT_PRACTICE.index = 0;
  await new Promise(res => {
    const s = document.createElement('script');
    s.dataset.othersq = '1'; s.src = node.file;
    s.onload = () => res(true); s.onerror = () => { console.warn('Unable to load chapter resource:', s.src); s.remove(); res(false); }; document.head.appendChild(s);
  });
  const qArray = window.othersQuestionData || [];
  ACTIVE_QARRAY = qArray;
  if (node.type === 'desc') {
    qArray.length
      ? renderDesc(qArray, bodyWrap)
      : renderComingSoon(bodyWrap,'✏️','Descriptive Questions','Descriptive questions for this section are being added.');
  } else {
    bodyWrap.innerHTML = buildQuestionCardsHTML(qArray, {showExam:false});
    finalizeQuestionCards(bodyWrap, qArray);
  }
}

/* Leveled leaf (e.g. Narayana/Sri Chaitanya JEE Main|Advanced → Level 1-5): loads all levels once,
   assigns CONTINUOUS global question numbers across levels, then filters the display by selected level. */
const IIT_LVL = { node:null, levelId:null, arrays:{} };
async function loadIITLeveledNode(node, bodyWrap) {
  bodyWrap.innerHTML = spinnerHTML('🏛️','Loading…');
  document.querySelectorAll('[data-iitlvl]').forEach(s=>s.remove());
  const arrays = {};
  let running = 0;
  for (const lvl of node.levels) {
    window.othersQuestionData = undefined;
    await new Promise(res => {
      const s = document.createElement('script');
      s.dataset.iitlvl = '1'; s.src = lvl.file;
      s.onload = () => res(true); s.onerror = () => { console.warn('Unable to load chapter resource:', s.src); s.remove(); res(false); }; document.head.appendChild(s);
    });
    const arr = window.othersQuestionData || [];
    arr.forEach(q => { running++; q.no = running; });
    arrays[lvl.id] = arr;
  }
  window.othersQuestionData = undefined;
  IIT_LVL.node = node;
  IIT_LVL.arrays = arrays;
  if (!IIT_LVL.levelId || !arrays[IIT_LVL.levelId]) IIT_LVL.levelId = node.levels[0].id;
  renderIITLevelSection(node, bodyWrap);
}
function selectIITLevel(levelId) {
  IIT_LVL.levelId = levelId;
  renderIITLevelSection(IIT_LVL.node, document.getElementById('othersBody'));
}
function renderIITLevelSection(node, bodyWrap) {
  const accent = node.dot || 'var(--brand)';
  const pills = `<div class="iit-sub-row" style="margin-bottom:12px;">
    ${node.levels.map(l => `<div class="iit-sub-pill${l.id===IIT_LVL.levelId?' active':''}" style="--sc:${accent};" onclick="selectIITLevel('${l.id}')">${l.label}</div>`).join('')}
  </div>`;
  const qArray = IIT_LVL.arrays[IIT_LVL.levelId] || [];
  ACTIVE_QARRAY = qArray;
  IIT_PRACTICE.index = 0;
  bodyWrap.innerHTML = pills + buildQuestionCardsHTML(qArray, {showExam:false, accentColor:accent});
  finalizeQuestionCards(bodyWrap, qArray);
}

/* ══════════════════════════════════════════════════════════════════ */
/* 🏆 IIT FOUNDATION — COMPETITIVE EXAMS                                */
/* JEE Main(MCQs/Numericals) · JEE Advanced(Single/Multi/Numericals) ·  */
/* NEET(MCQs) · AP EAPCET(MCQs) · TS EAPCET(MCQs)                       */
/* ══════════════════════════════════════════════════════════════════ */
const COMP_EXAMS = {
  jeemain:     { label:'JEE Main',     icon:'🚀', dot:'#7c3aed', subtabs:[
      {id:'mcq',        label:'MCQs',        file:'jeemain.js'},
      {id:'numericals', label:'Numericals',  file:'jeemain-numericals.js'}
    ]},
  jeeadvanced: { label:'JEE Advanced', icon:'🏆', dot:'#dc2626', subtabs:[
      {id:'single',      label:'Single Correct', file:'jeeadvanced.js'},
      {id:'multi',       label:'Multi Correct',  file:'jeeadvanced-multi.js'},
      {id:'numericals',  label:'Numericals',      file:'jeeadvanced-numericals.js'}
    ]},
  neet:        { label:'NEET',        icon:'🩺', dot:'#16a34a', subtabs:[{id:'mcq', label:'MCQs', file:'neet.js'}]},
  apeapcet:    { label:'AP EAPCET',   icon:'📍', dot:'#0ea5e9', subtabs:[{id:'mcq', label:'MCQs', file:'apeapcet.js'}]},
  tseapcet:    { label:'TS EAPCET',   icon:'📍', dot:'#ec4899', subtabs:[{id:'mcq', label:'MCQs', file:'tseapcet.js'}]}
};
const COMP = { exam:null, sub:null };

function renderCompExamsView() {
  if (!CUR.slug) {
    document.getElementById('compExamTabsWrap').innerHTML = '';
    document.getElementById('compSubTabsWrap').innerHTML = '';
    renderComingSoon(document.getElementById('compExamBody'),'🏆','Competitive Exams','Select a chapter to view Competitive Exams questions.');
    return;
  }
  if (!COMP.exam) COMP.exam = 'jeemain';
  if (!COMP.sub) COMP.sub = COMP_EXAMS[COMP.exam].subtabs[0].id;
  renderCompExamTabs();
  loadCompExamData();
}
function selectCompExam(examId) {
  COMP.exam = examId;
  COMP.sub = COMP_EXAMS[examId].subtabs[0].id;
  renderCompExamTabs();
  loadCompExamData();
}
function selectCompSub(subId) {
  COMP.sub = subId;
  renderCompExamTabs();
  loadCompExamData();
}
function renderCompExamTabs() {
  const examIds = Object.keys(COMP_EXAMS);
  const activeIdx = examIds.indexOf(COMP.exam);
  const parentItems = examIds.map(id => { const e = COMP_EXAMS[id];
    return `<div class="iit-parent-item${id===COMP.exam?' active':''}" style="--pc:${e.dot};" onclick="selectCompExam('${id}')">${e.icon} ${e.label}</div>`; });
  const subtabs = COMP_EXAMS[COMP.exam].subtabs;
  const subHtml = subtabs.length > 1 ? `<div class="iit-sub-row">
    ${subtabs.map(s => `<div class="iit-sub-pill${s.id===COMP.sub?' active':''}" style="--sc:${COMP_EXAMS[COMP.exam].dot};" onclick="selectCompSub('${s.id}')">${s.label}</div>`).join('')}
  </div>` : `<span class="iit-sub-note">${subtabs[0].label}</span>`;
  document.getElementById('compExamTabsWrap').innerHTML = iitInlineHTML(parentItems, activeIdx, subHtml);
  document.getElementById('compSubTabsWrap').innerHTML = '';
}
async function loadCompExamData() {
  const bodyWrap = document.getElementById('compExamBody');
  bodyWrap.innerHTML = spinnerHTML('🏆','Loading…');
  const [board, gradeNum] = parseGradeId(CUR.grade);
  const subtab = COMP_EXAMS[COMP.exam].subtabs.find(s => s.id === COMP.sub) || COMP_EXAMS[COMP.exam].subtabs[0];
  window.objectiveData = undefined;
  document.querySelectorAll('[data-compexam]').forEach(s=>s.remove());
  IIT_PRACTICE.index = 0;
  await new Promise(res => {
    const s = document.createElement('script');
    s.dataset.compexam = '1'; s.src = `boards/${board}/grade${gradeNum}/${CUR.slug}/${subtab.file}`;
    s.onload = () => res(true); s.onerror = () => { console.warn('Unable to load chapter resource:', s.src); s.remove(); res(false); }; document.head.appendChild(s);
  });
  const qArray = window.objectiveData || [];
  ACTIVE_QARRAY = qArray;
  bodyWrap.innerHTML = buildQuestionCardsHTML(qArray, {showExam:true, accentColor:COMP_EXAMS[COMP.exam].dot});
  finalizeQuestionCards(bodyWrap, qArray);
}

/* ══════════════════════════════════════════════════════════════════ */
/* 💡 IIT FOUNDATION — EXAMPLES                                      */
/* Loads boards/iit-foundation/gradeN/<chapter>/examples.js          */
/* Supported arrays: window.iitExamplesData or window.examplesData    */
/* ══════════════════════════════════════════════════════════════════ */

function typesetMathSafe(target){
 const el=(typeof target==='string')?document.querySelector(target):target;
 if(!el)return;
 let tries=0;
 const run=()=>{
  tries++;
  if(window.MathJax && MathJax.startup && MathJax.startup.promise && typeof MathJax.typesetPromise==='function'){
   MathJax.startup.promise.then(()=>{
    try{if(typeof MathJax.typesetClear==='function')MathJax.typesetClear([el]);}catch(e){}
    MathJax.typesetPromise([el]).catch(err=>console.log('MathJax error:',err));
   });
   return;
  }
  if(tries<60)setTimeout(run,100);
 };
 run();
}



function iitRenderedUtilityHTML(){
  return `<div class="iit-rendered-utility">
    <button class="gv-btn${IIT_PRACTICE.mode==='list'?' active':''}" onclick="event.stopPropagation();setGlobalViewMode('list')" title="Multi View">☰</button>
    <button class="gv-btn${IIT_PRACTICE.mode==='practice'?' active':''}" onclick="event.stopPropagation();setGlobalViewMode('practice')" title="Single View">🎯</button>
    <button class="gv-btn" onclick="event.stopPropagation();adjustActiveIITFont(-0.1)" title="Font Smaller">A-</button>
    <button class="gv-btn" onclick="event.stopPropagation();adjustActiveIITFont(0.1)" title="Font Larger">A+</button>
    <button class="gv-btn" onclick="event.stopPropagation();toggleTheme()" title="Theme">◐</button>
    <button class="gv-btn" onclick="event.stopPropagation();toggleActiveIITFullscreen()" title="Expand View">⛶</button>
  </div>`;
}

let CALCULUS_EXAMPLE_TAB = 'illustrations-1';
function setCalculusExampleTab(tab){
  if(!['illustrations-1','examples-1','illustrations-2','examples-2'].includes(tab)) return;
  CALCULUS_EXAMPLE_TAB=tab;
  renderIITExamplesView();
}
function calculusExamplesTabs(){
  const tabs=[['illustrations-1','Illustrations-1 · Differentiation'],['examples-1','Examples-1 · Differentiation'],['illustrations-2','Illustrations-2 · Integration'],['examples-2','Examples-2 · Integration']];
  return `<div class="calculus-examples-tabs" role="tablist" aria-label="Calculus illustrations and examples">${tabs.map(([key,label])=>`<button type="button" class="calculus-example-tab${CALCULUS_EXAMPLE_TAB===key?' active':''}" onclick="setCalculusExampleTab('${key}')">${label}</button>`).join('')}</div>`;
}
function buildIITExamplesHTML(qArray){
  const total=qArray.length;
  if(IIT_PRACTICE.index>=total) IIT_PRACTICE.index=0;
  const palette=qArray.map((q,i)=>`<div class="iit-palette-num pt-iit${i===IIT_PRACTICE.index?' current':''}" onclick="event.stopPropagation();jumpToIITQuestion(${i})">${q.no||(i+1)}</div>`).join('');
  const nav=`<div class="iit-practice-nav iit-practice-nav-combined" id="iitPracticeNav" style="display:${IIT_PRACTICE.mode==='practice'?'flex':'none'};--qc:#f59e0b;">
    <button class="iit-nav-btn iit-nav-accent" id="iitPrevBtn" onclick="event.stopPropagation();prevIITQuestion()">◀ Previous</button>
    <button class="iit-nav-btn iit-nav-accent" id="iitNextBtn" onclick="event.stopPropagation();nextIITQuestion()">Next ▶</button>
    <div class="iit-palette" id="iitPalette">${palette}</div>
    <span class="iit-nav-progress" id="iitNavProgress"></span>
  </div>`;
  const cards=qArray.map((q,idx)=>`<div class="mcq-card iit-q-card iit-example-card" data-qidx="${idx}" onclick="toggleIITExampleSolution(event,this)" style="display:${IIT_PRACTICE.mode==='list'||idx===IIT_PRACTICE.index?'flex':'none'};">
    <div class="mcq-header">
      <span class="qno qno-accent" style="--qc:#f59e0b;">${q.no||(idx+1)}</span>
      <div class="mcq-question q-text iit-example-question">${q.question||''}</div>
    </div>
    <div class="iit-example-solution" aria-hidden="true">${q.answer||''}</div>
  </div>`).join('');
  return iitRenderedUtilityHTML()+nav+`<div class="iit-questions" id="iitQuestions">${cards}</div>`;
}
function toggleIITExampleSolution(event,card){
  if(event && event.target && event.target.closest('button,a,input,label,select,textarea,.iit-palette-num,.iit-example-solution,.explanation')) return;
  if(event)event.stopPropagation();
  const box=card.querySelector('.iit-example-solution');
  if(!box)return;
  const open=!box.classList.contains('show');
  box.style.setProperty('display',open?'block':'none','important');
  box.classList.toggle('show',open);
  box.setAttribute('aria-hidden',open?'false':'true');
  syncIITManualSolution(card,open);
  if(open)typesetMathSafe(box);
}

async function renderIITExamplesView() {
  const bodyWrap = document.getElementById('iitExamplesBody');
  if (!bodyWrap) return;
  if (!CUR.slug) {
    renderComingSoon(bodyWrap,'💡','Examples','Select a chapter to view Examples.');
    return;
  }

  bodyWrap.innerHTML = spinnerHTML('💡','Loading examples…');
  const [board, gradeNum] = parseGradeId(CUR.grade);

  window.iitExamplesData = undefined;
  window.examplesData = undefined;
  window.calculusExamplesData = undefined;
  document.querySelectorAll('[data-iitexamples]').forEach(s=>s.remove());

  const calculus = board === 'iit-foundation' && gradeNum === '9' && CUR.slug === 'ch4';
  const tabAtStart = CALCULUS_EXAMPLE_TAB;
  const chapterAtStart = CUR.slug;
  // Calculus uses the supplied examples.js as a four-tab data source.
  // Other chapters continue loading examples.js exactly as before.
  const filename = 'examples.js';
  await new Promise(resolve => {
    const sc=document.createElement('script'); sc.dataset.iitexamples='1';
    sc.src=`boards/${board}/grade${gradeNum}/${CUR.slug}/${filename}`;
    sc.onload=sc.onerror=()=>resolve(); document.head.appendChild(sc);
  });
  if(CUR.slug!==chapterAtStart || (calculus && CALCULUS_EXAMPLE_TAB!==tabAtStart)) return;
  const allData=Array.isArray(window.iitExamplesData)?window.iitExamplesData:(Array.isArray(window.examplesData)?window.examplesData:(calculus?window.P4F_CALCULUS_ORIGINAL_BUNDLED:[]));
  const grouped=(calculus && (!window.calculusExamplesData || !Object.keys(window.calculusExamplesData).length)) ? window.P4F_CALCULUS_EXAMPLES_BUNDLED : window.calculusExamplesData;
  const examplesForTab=calculus ? ((grouped && Array.isArray(grouped[tabAtStart])) ? grouped[tabAtStart] : (tabAtStart==='illustrations-1'?allData:[])) : allData;
  if (!examplesForTab.length) {
    bodyWrap.innerHTML = (calculus ? calculusExamplesTabs() : '') +
      `<div class="iit-empty">No ${calculus ? tabAtStart : 'example'} questions have been added yet.</div>`;
    updateGlobalToggleAvailability('iitexamples');
    return;
  }

  ACTIVE_QARRAY = examplesForTab;
  IIT_PRACTICE.index = 0;
  bodyWrap.innerHTML = (calculus ? calculusExamplesTabs() : '') + buildIITExamplesHTML(examplesForTab);
  syncIITSingleViewport(bodyWrap);
  updateIITPracticeMeta(examplesForTab);
  typesetMathSafe(bodyWrap);
  updateGlobalToggleAvailability('iitexamples');
}

/* IIT Foundation formula reference: chapter-local formulas.js with a built-in fallback. */
async function renderIITFormulasView(){
  const el=document.getElementById('iitFormulasBody'); if(!el)return;
  if(!CUR.slug){renderComingSoon(el,'🧮','Formulas','Select a chapter to view formulas.');return;}
  const [board,gradeNum]=parseGradeId(CUR.grade), slug=CUR.slug;
  el.innerHTML=spinnerHTML('🧮','Loading formulas…');
  window.iitFormulasData=undefined;
  document.querySelectorAll('[data-iitformulas]').forEach(sc=>sc.remove());
  await new Promise(resolve=>{const sc=document.createElement('script');sc.dataset.iitformulas='1';sc.src=`boards/${board}/grade${gradeNum}/${slug}/formulas.js`;sc.onload=sc.onerror=()=>resolve();document.head.appendChild(sc);});
  if(CUR.slug!==slug||CUR.section!=='iitformulas')return;
  const groups=Array.isArray(window.iitFormulasData)?window.iitFormulasData:((board==='iit-foundation' && gradeNum==='9' && slug==='ch4')?window.P4F_CALCULUS_FORMULAS_BUNDLED:[]);
  if(!groups.length){el.innerHTML='<div class="iit-empty">Formulas are not yet available for this chapter. Add a chapter-specific <code>formulas.js</code>.</div>';return;}
  el.innerHTML='<div class="iit-formulas-grid">'+groups.map(g=>`<section class="iit-formula-group"><h3>${g.title}</h3>${(g.items||[]).map(f=>`<div class="iit-formula-item"><strong>${f.name}</strong><div class="iit-formula-math">\\(${f.formula}\\)</div>${f.note?`<small>${f.note}</small>`:''}</div>`).join('')}</section>`).join('')+'</div>';
  typesetMathSafe(el);
}
/* ══════════════════════════════════════════════════════════════════ */
/* 📚 IIT FOUNDATION — WORKSHEETS (fully driven by others.js)        */
/* - Number of worksheets = exactly what exists in JS                 */
/* - Worksheet title = exact w.name from JS                           */
/* - Level-C / Level-O / Level-A shown only when present in that WS   */
/* ══════════════════════════════════════════════════════════════════ */
const IIT_OTH_LEVELS = [
  {id:'core',     label:'Level-C', dot:'#16a34a'},
  {id:'optimal',  label:'Level-O', dot:'#0ea5e9'},
  {id:'achiever', label:'Level-A', dot:'#dc2626'}
];
const IITOTH = { worksheetIdx:0, level:'core', worksheets:[] };

let iitWorksheetLoadToken = 0;
// Keep two recent chapters in this signed-in frame. Failed requests remain retryable.
const worksheetCache = new Map();
function worksheetFile(url, key) {
  return new Promise(resolve=>{
    const script=document.createElement('script');
    script.dataset.iitoth='1';
    script.src=url;
    script.onload=()=>{const value=window[key];script.remove();resolve(value)};
    script.onerror=()=>{script.remove();resolve(null)};
    document.head.appendChild(script);
  });
}
function fetchWorksheets(url) {
  if(worksheetCache.has(url)) return worksheetCache.get(url);
  window.iitOthersData=undefined;
  const pending=worksheetFile(url,'iitOthersData').then(data=>{
    if (!data?.worksheets?.length && worksheetCache.get(url)===pending) worksheetCache.delete(url);
    return data;
  });
  if(worksheetCache.size>=2) worksheetCache.delete(worksheetCache.keys().next().value);
  worksheetCache.set(url,pending);
  return pending;
}
async function renderIITOthersView() {
  const loadToken = ++iitWorksheetLoadToken;
  const resume=window.p4fRestoreSheet;
  window.p4fRestoreSheet=null;
  const requestedSlug = CUR.slug;
  const tabsWrap = document.getElementById('iitOthWorksheetTabsWrap');
  const levelWrap = document.getElementById('iitOthLevelTabsWrap');
  const bodyWrap = document.getElementById('iitOthBody');

  if (!CUR.slug) {
    tabsWrap.innerHTML = '';
    levelWrap.innerHTML = '';
    renderComingSoon(bodyWrap,'📚','Worksheets','Select a chapter to view its Worksheets.');
    return;
  }

  bodyWrap.innerHTML = spinnerHTML('📚','Loading worksheets…');
  const [board, gradeNum] = parseGradeId(CUR.grade);

  const tree=document.getElementById('p4fWorksheetTree');
  if(tree){tree.replaceChildren();tree.dataset.loading='true';tree.hidden=false;}
    const worksheetSlug = board === 'iit-foundation' && gradeNum === '8' && requestedSlug === 'motion-in-a-starlight-line' ? 'ch3' : CUR.slug;
    const url = `boards/${board}/grade${gradeNum}/${worksheetSlug}/others.js` + (board === 'iit-foundation' && gradeNum === '9' && worksheetSlug === 'ch5' ? '?v=20261217-vector-board' : '') + (worksheetSlug === 'ch3' && board === 'iit-foundation' && gradeNum === '8' ? '?v=20261127-split-1' : (board === 'iit-foundation' && gradeNum === '10' && worksheetSlug === 'ch1' ? '?v=20261128-diagrams-2' : ''));
  const data=await fetchWorksheets(url);
  const fallbackGrade8Motion=board==='iit-foundation' && gradeNum==='8' && requestedSlug==='motion-in-a-starlight-line';
  if(fallbackGrade8Motion && !Array.isArray(data?.worksheets) && !window.P4F_GRADE8_MOTION_WORKSHEETS){
    await worksheetFile('/learning-worksheet-data.js?v=20261210.8','P4F_GRADE8_MOTION_WORKSHEETS');
  }
  if(loadToken!==iitWorksheetLoadToken || requestedSlug!==CUR.slug || CUR.section!=='iitoth' || parseGradeId(CUR.grade).join('/')!==[board,gradeNum].join('/'))return;
  if(tree)delete tree.dataset.loading;
  window.iitOthersData=data;
  /* IMPORTANT: do not invent worksheet counts or placeholder worksheets.
     Display exactly the worksheets supplied by the chapter's others.js. */

  const loaded = (window.iitOthersData && Array.isArray(window.iitOthersData.worksheets))
    ? window.iitOthersData.worksheets
    : (fallbackGrade8Motion ? (window.P4F_GRADE8_MOTION_WORKSHEETS||[]) : []);


  IITOTH.worksheets = loaded;

  if (!loaded.length) {
    tabsWrap.innerHTML = '';
    levelWrap.innerHTML = '';
    renderComingSoon(bodyWrap,'📚','Worksheets','Worksheets for this chapter are being prepared. Add them in <code>others.js</code>');
    return;
  }

  if (IITOTH.worksheetIdx >= loaded.length || IITOTH.worksheetIdx < 0) IITOTH.worksheetIdx = 0;

  if(resume?.slug===requestedSlug && resume.grade===CUR.grade){
    const idx=loaded.findIndex(w=>w.name===resume.sheet && (w.group||'')===resume.group);
    if(idx>=0){IITOTH.worksheetIdx=idx;IITOTH.level=resume.level;}
  }
  const current = loaded[IITOTH.worksheetIdx];
  const available = availableWorksheetLevels(current);
  if (available.length && !available.some(l => l.id === IITOTH.level)) {
    IITOTH.level = available[0].id;
  }

  renderIITOthTabs();
  renderIITOthLevel();
  if(resume && current.name===resume.sheet && (current.group||'')===resume.group && Number.isInteger(resume.question)){
    setGlobalViewMode('practice');
    jumpToIITQuestion(resume.question);
  }
}

function selectIITOthWorksheet(idx,preferredLevel) {
  if (!Number.isInteger(idx) || idx < 0 || idx >= IITOTH.worksheets.length) return;
  IITOTH.worksheetIdx = idx;
  const worksheet = IITOTH.worksheets[idx];
  const available = availableWorksheetLevels(worksheet);
  IITOTH.level = available.some(l=>l.id===preferredLevel) ? preferredLevel : (available[0]?.id || 'core');
  renderIITOthTabs();
  renderIITOthLevel();
}

function selectIITOthLevel(level) {
  const ws = IITOTH.worksheets[IITOTH.worksheetIdx];
  if (!availableWorksheetLevels(ws).some(item => item.id === level)) return;
  IITOTH.level = level;
  renderIITOthTabs();
  renderIITOthLevel();
}

function isSingleLevelWorksheetChapter() {
  const [board, gradeNum] = parseGradeId(CUR.grade);
  return board === 'iit-foundation' &&
    ((gradeNum === '9' && CUR.slug === 'ch4') ||
     (gradeNum === '8' && CUR.slug === 'ch1'));
}
function singleLevelWorksheetQuestions(w) {
  if (!w) return [];
  if (Array.isArray(w.questions) && w.questions.length) return w.questions;
  return ['core','optimal','achiever'].flatMap(k => Array.isArray(w[k]) ? w[k] : []);
}
function availableWorksheetLevels(w) {
  if (!w || isSingleLevelWorksheetChapter()) return [];
  return IIT_OTH_LEVELS.filter(l => Array.isArray(w[l.id])).map(l =>
    w[l.id][0]?.vectorWorksheetLayout ? {...l,dot:'#6d28d9'} : l);
}

function worksheetHasLevels(w) {
  return availableWorksheetLevels(w).length > 0;
}

function worksheetQuestions(w, level) {
  if (!w) return [];
  if (isSingleLevelWorksheetChapter()) return singleLevelWorksheetQuestions(w);
  if (worksheetHasLevels(w)) return Array.isArray(w[level]) ? w[level] : [];
  return Array.isArray(w.questions) ? w.questions : [];
}

function renderIITOthTabs() {
  const active = IITOTH.worksheets[IITOTH.worksheetIdx];
  if (!active) return;
  const groups = [...new Set(IITOTH.worksheets.map(w=>w.group).filter(Boolean))];
  const grouped = groups.length > 0;
  const tab = (label, color, selected, action, letter) => { const numbered=String(label).match(/^(WS|Worksheet|Level)\s*[-–]?\s*(\d+|III|II|I|C|O|A)$/i); const body=numbered ? `<span>${numbered[1].toLowerCase()==='level'?'Level':'WS'}-</span><span class="tab-dot iit-trailing-number" style="background:${color}">${numbered[2]}</span>` : `<span class="tab-dot" style="background:${color}">${letter}</span>${label}`; return `<button type="button" class="pyq-tab iit-desc-tab${selected?' active':''}" style="--ws-accent:${color}" aria-pressed="${selected}" aria-label="${label}" onclick="${action}">${body}</button>`; };
  const worksheetTabs = IITOTH.worksheets.map((w,i)=>{
    if(grouped && w.group!==active.group) return '';
    const selected=i===IITOTH.worksheetIdx;
    const label=w.name || 'Worksheet '+(i+1);
    const color=w.core?.[0]?.vectorWorksheetLayout?'#6d28d9':iitColor(i);
    const levels=selected?availableWorksheetLevels(w):[];
    return tab(label,color,selected,'selectIITOthWorksheet('+i+')',String(label).match(/\d+/)?.[0]||String(label).charAt(0))+
      levels.map(l=>{const label=CUR.slug==='kinematics' ? ({core:'Level-I',optimal:'Level-II',achiever:'Level-III'}[l.id]||l.label) : l.label;return tab(label,l.dot,l.id===IITOTH.level,"selectIITOthLevel('"+l.id+"')",label.split('-').pop());}).join('');
  }).join('');
  const groupRows = grouped ? groups.map((g,i)=>{
    const selected=active.group===g;
    const heading=tab(g,selected&&active.core?.[0]?.vectorWorksheetLayout?'#6d28d9':iitColor(i),selected,'selectIITOthWorksheet('+IITOTH.worksheets.findIndex(w=>w.group===g)+')',i+1);
    if(!selected)return '<div class="p4f-ws-group">'+heading+'</div>';
    const conceptRows=[], regularRows=[];
    IITOTH.worksheets.forEach((w,j)=>{
      if(w.group!==g)return;
      const label=w.name||'Worksheet '+(j+1), chosen=j===IITOTH.worksheetIdx;
      const item=tab(label,w.core?.[0]?.vectorWorksheetLayout?'#6d28d9':iitColor(j),chosen,'selectIITOthWorksheet('+j+')',String(label).match(/\d+/)?.[0]||String(label).charAt(0));
      const levels=chosen?availableWorksheetLevels(w).map(l=>tab(l.label,l.dot,l.id===IITOTH.level,"selectIITOthLevel('"+l.id+"')",l.label.split('-').pop())).join(''):'';
      (/concept/i.test(label)?conceptRows:regularRows).push(item+levels);
    });
    return '<div class="p4f-ws-group">'+heading+'<div class="p4f-ws-children"><div class="p4f-ws-horizontal">'+regularRows.join('')+'</div>'+(conceptRows.length?'<div class="p4f-ws-horizontal">'+conceptRows.join('')+'</div>':'')+'</div></div>';
  }).join('') : '<div class="iit-desc-tabrow iit-desc-inline">'+worksheetTabs+'</div>';
  document.getElementById('iitOthWorksheetTabsWrap').innerHTML='<style>.p4f-ws-group{display:flex;flex-direction:column;align-items:stretch;gap:5px;width:100%;min-width:0}.p4f-ws-group>.pyq-tab{align-self:stretch;justify-content:flex-start}.p4f-ws-group>.pyq-tab:after{content:"▸";margin-left:auto}.p4f-ws-group>.pyq-tab.active:after{content:"▾"}.p4f-ws-children{display:grid;gap:5px;padding:0 0 4px 8px}.p4f-ws-horizontal{display:flex;flex-wrap:nowrap;gap:5px;overflow-x:auto;min-width:0}.p4f-ws-horizontal>.pyq-tab{flex:0 0 auto;white-space:nowrap}.p4f-ws-group+.p4f-ws-group{margin-top:5px}</style><div class="iit-worksheet-tabs-with-tools iit-desc-tabs"><div class="iit-desc-tabrows" style="min-width:0;flex:1">'+groupRows+'</div>'+iitRenderedUtilityHTML()+'</div>';
  document.getElementById('iitOthLevelTabsWrap').innerHTML='';
  renderWorksheetDrawer();
}
function renderWorksheetDrawer(){
 const host=document.getElementById('p4fWorksheetTree');if(!host)return;
 host.replaceChildren();host.hidden=CUR.section!=='iitoth';
 const exclusive=(d)=>{d.addEventListener('toggle',()=>{if(!d.open||!d.parentElement)return;for(const sibling of d.parentElement.children){if(sibling!==d&&sibling.tagName==='DETAILS'&&sibling.open)sibling.open=false;}});return d;};
 const groups=new Map();IITOTH.worksheets.forEach((w,i)=>{const g=w.group||'';if(!groups.has(g))groups.set(g,[]);groups.get(g).push([w,i])});
 const btn=(label,active,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.className='p4f-ws-link'+(active?' active':'');b.onclick=fn;return b};
 const close=()=>{if(matchMedia("(max-width:850px)").matches)document.getElementById("p4fNavClose")?.click()};
 for(const [group,items] of groups){let parent=host;if(group){const d=document.createElement('details'),summary=document.createElement('summary');summary.textContent=group;d.open=items.some(([,i])=>i===IITOTH.worksheetIdx);d.append(summary);host.append(exclusive(d));parent=d}
 for(const [w,i] of items){const levels=availableWorksheetLevels(w),selected=i===IITOTH.worksheetIdx,label=w.name||'Worksheet '+(i+1);if(!levels.length){parent.append(btn(label,selected,()=>{selectIITOthWorksheet(i);close()}));continue}
 const d=document.createElement('details'),summary=document.createElement('summary');summary.textContent=label;d.open=selected;d.append(summary);for(const l of levels){const name=CUR.slug==='kinematics'?({core:'Level-I',optimal:'Level-II',achiever:'Level-III'}[l.id]||l.label):l.label;d.append(btn(name,selected&&IITOTH.level===l.id,()=>{selectIITOthWorksheet(i,l.id);close()}))}parent.append(exclusive(d))}
 }
}

function renderIITOthLevel() {
  const bodyWrap = document.getElementById('iitOthBody');
  const worksheet = IITOTH.worksheets[IITOTH.worksheetIdx] || {};
  const available = availableWorksheetLevels(worksheet);
  const hasLevels = available.length > 0;

  if (hasLevels && !available.some(l => l.id === IITOTH.level)) {
    IITOTH.level = available[0].id;
  }

  const offset = hasLevels ? available.slice(0,available.findIndex(l=>l.id===IITOTH.level)).reduce((n,l)=>n+(worksheet[l.id]||[]).length,0) : 0;
  const qArray = worksheetQuestions(worksheet, IITOTH.level).map((q,i)=>({...q,no:offset+i+1}));
  ACTIVE_QARRAY = qArray;
  IIT_PRACTICE.index = 0;

  const selectedLevel = IIT_OTH_LEVELS.find(l => l.id === IITOTH.level);
  const accent = qArray[0]?.vectorWorksheetLayout ? '#6d28d9' : hasLevels && selectedLevel
    ? selectedLevel.dot
    : iitColor(IITOTH.worksheetIdx);

  if (!qArray.length) {
    const wsName = worksheet.name || `Worksheet ${IITOTH.worksheetIdx+1}`;
    renderComingSoon(bodyWrap,'📚',wsName,'No questions have been added to this worksheet/level yet.');
    return;
  }

  bodyWrap.innerHTML = buildQuestionCardsHTML(qArray, {
    showExam:false,
    accentColor:accent,
    combinedNav:true,
    showAnswerButton: false,
    tapCardForAnswer: true,
    worksheetDescUI: true
  });
  // Set the question visibility independently of asynchronous MathJax loading.
  // Every worksheet question must remain reachable in Single View.
  try { finalizeQuestionCards(bodyWrap, qArray); }
  catch (err) { console.warn('Worksheet formatting failed; navigation retained:', err); }
  setGlobalViewMode(IIT_PRACTICE.mode);
  updateIITPracticeMeta(qArray);
}

function typeColor(type) {
  return { mcq:'#7c3aed', tof:'#16a34a', fib:'#dc2626', match:'#0ea5e9' }[type] || '#f59e0b';
}
function typeLabel(type) {
  return { mcq:'MCQ', tof:'TRUE/FALSE', fib:'FILL BLANK', match:'MATCH' }[type] || type.toUpperCase();
}

function toggleFibAnswer(btn) {
  const blank = btn.parentElement;
  const revealed = blank.classList.toggle('revealed');
  blank.innerHTML = revealed
    ? `<span class="fib-answer-text">${blank.dataset.answer}</span><button class="fib-toggle-btn small" onclick="toggleFibAnswer(this)">Hide Answer</button>`
    : `<button class="fib-toggle-btn" onclick="toggleFibAnswer(this)">Show Answer</button>`;
}
function checkFib(input) {
  const wrap = input.closest('.fib-wrap');
  const result = wrap.querySelector('.fib-result');
  const correct = input.value.trim().toLowerCase() === wrap.dataset.answer;
  result.innerHTML = correct ? '✅ Correct!' : `❌ Incorrect. Answer: <strong>${wrap.dataset.answer}</strong>`;
  result.style.color = correct ? '#34d399' : '#f87171';
  input.disabled = true;
}

document.addEventListener('click', e => {
  const item = e.target.closest('.match-item'); if (!item || item.classList.contains('paired')) return;
  const wrap = item.closest('.match-wrap');
  if (item.hasAttribute('data-match-left')) {
    wrap.querySelectorAll('[data-match-left]').forEach(x=>x.classList.remove('selected'));
    item.classList.add('selected');
  } else if (item.hasAttribute('data-match-right')) {
    const leftSel = wrap.querySelector('[data-match-left].selected'); if (!leftSel) return;
    const correct = leftSel.dataset.matchLeft === item.dataset.matchRight;
    leftSel.classList.add('paired', correct?'match-correct':'match-wrong');
    item.classList.add('paired', correct?'match-correct':'match-wrong');
    leftSel.classList.remove('selected');
  }
});
function checkMatch(btn) {
  const container = btn.closest('.mcq-card');
  const wrap = container.querySelector('.match-wrap');
  const total = parseInt(wrap.dataset.total);
  const correctCount = wrap.querySelectorAll('[data-match-left].match-correct').length;
  const resultDiv = container.querySelector('.match-result');
  resultDiv.innerHTML = `${correctCount}/${total} matched correctly.`;
  resultDiv.style.color = correctCount===total ? '#34d399' : '#f59e0b';
}

function filterObjective(level) {
  document.querySelectorAll('#objective-content-wrap .pyq-tab').forEach(t => t.classList.remove('active'));
  const tabs = document.querySelectorAll('#objective-content-wrap .pyq-tab');
  tabs.forEach(tab => {
    const onclick = tab.getAttribute('onclick');
    if (onclick && onclick.includes(`'${level}'`)) tab.classList.add('active');
  });
  document.querySelectorAll('#objective-content-wrap .mcq-card').forEach(card => {
    card.style.display = (card.dataset.qtype === level) ? 'block' : 'none';
  });
}
function updateToggleAllBtn() {
  const btn = document.getElementById('desc-toggle-all');
  const answers = document.querySelectorAll('[id^="desc-ans-"]');
  const allOpen = Array.from(answers).every(a => a.style.display !== 'none');
  if (btn) btn.textContent = allOpen ? 'Hide Answers' : 'Show Answers';
  const ab=document.getElementById('descShowAnsBtn'); if(ab) ab.classList.toggle('active',allOpen);
}

/* ══════ MOCK TEST ══════ */
async function loadMock() {
  const wrap = document.getElementById('mock-content-wrap');
  const [board, gradeNum] = parseGradeId(CUR.grade);
  if (!CUR.slug) { renderComingSoon(wrap,'🎯','Mock Test','Mock tests coming soon!'); return; }
  window.mockTestData = undefined;
  document.querySelectorAll('[data-mock]').forEach(s=>s.remove());
  await new Promise(res => {
    const s = document.createElement('script');
    s.dataset.mock = '1'; s.src = `boards/${board}/grade${gradeNum}/${CUR.slug}/mocktest.js?v=${CUR.slug==='prime-time'&&hasCbseGrade6MotionMock()?'20261230.prime-time-mock.1':hasCbseGrade6MotionMock()?'20261229.length-motion.1':'20261217-1'}`;
    s.onload = () => res(true); s.onerror = () => { console.warn('Unable to load chapter resource:', s.src); s.remove(); res(false); }; document.head.appendChild(s);
  });
  window.mockTestData
    ? renderMock(window.mockTestData, wrap)
    : renderComingSoon(wrap,'🎯','Mock Test','Mock test for this chapter is being prepared. Add questions in <code>mocktest.js</code>');
}

function renderChapterPracticeMenu(data, wrap) {
  window.p4fActivePracticeSet=null;
  wrap.replaceChildren();
  const groups = new Map();
  for (const set of data.sets) {
    const label = set.worksheet || data.title;
    if (!groups.has(label)) {
      const heading = document.createElement('h3');
      heading.textContent = label;
      const row = document.createElement('div');
      row.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px';
      wrap.append(heading, row);
      groups.set(label, row);
    }
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'gv-btn active';
    const duration = set.duration || data.duration || 20;
    button.textContent = set.title + ' · ' + set.questions.length + ' Q · ' + duration + ' min';
    button.onclick = () => {
      const test = {
        ...set, duration, totalMarks: set.totalMarks || set.questions.length,
        title: [data.title, set.worksheet, set.title].filter(Boolean).join(' · ')
      };
      window.mockTestData = test;
      renderMock(test, wrap);
      const back = document.createElement('button');
      back.type = 'button';
      back.className = 'gv-btn';
      back.textContent = '← All sets';
      back.onclick = () => {
        window.mockTestData = data;
        renderChapterPracticeMenu(data, wrap);
      };
      wrap.prepend(back);
    };
    groups.get(label).append(button);
  }
}

function renderMock(d, wrap) {
  window.p4fActivePracticeSet=Array.isArray(d.sets)?null:{title:d.title||CUR.chapter,grade:CUR.grade,slug:CUR.slug};
  window.p4fMockStart=Date.now();
  if (Array.isArray(d.sets)) {
    if (typeof renderPracticeSets === 'function') return renderPracticeSets(d, wrap);
    return renderChapterPracticeMenu(d, wrap);
  }
  let html = `<div class="mock-header"><span class="mock-icon">🎯</span><div class="mock-info"><h3>${d.title}</h3><p>Test your understanding chapter-wise!</p><div class="mock-badges"><span class="mock-badge">⏱ ${d.duration} min</span><span class="mock-badge">📝 ${d.questions.length} Qs</span><span class="mock-badge">⭐ ${d.totalMarks} Marks</span></div></div></div>`;
  html += d.questions.map((q,i) =>
    `<div class="mock-q-card"><div class="mock-q-num">Question ${i+1}</div><div class="mock-q-text">${mathify(q.question)}</div>
    <div class="mock-options" data-answer="${q.answer}" data-idx="${i}">
      ${Object.entries(q.options).map(([k,v])=>`<div class="mock-opt" data-opt="${k}" onclick="pickMockOpt(this)"><span class="mock-opt-label">${k}</span>${mathify(v)}</div>`).join('')}
    </div>
    <div class="mock-exp" id="mexp${i}">${mathify(q.explanation)||'Explanation coming soon.'}</div></div>`
  ).join('');
  html += `<button id="mock-submit" onclick="submitMock(${d.questions.length},${d.totalMarks})">✅ Submit Test</button><div id="mock-score"></div>`;
  wrap.innerHTML = html;
  if (window.MathJax && typeof MathJax.typesetPromise === 'function') {
    MathJax.typesetPromise([wrap]).catch(err => console.warn('MathJax typesetting skipped:', err));
  }
}

function pickMockOpt(opt) {
  const box = opt.closest('.mock-options');
  if (box.classList.contains('answered')) return;
  box.querySelectorAll('.mock-opt').forEach(o => { o.classList.remove('selected'); delete o.dataset.selected; });
  opt.classList.add('selected'); opt.dataset.selected = '1';
}

function submitMock(total, totalMarks) {
  if(document.getElementById('mock-submit')?.hidden)return;
  const data=window.mockTestData, uid=window.p4fPracticeUid;
  if(uid && data?.questions){
    const items=data.questions.map((q,i)=>{
      const selected=document.querySelector('.mock-options[data-idx="'+i+'"] [data-selected]')?.dataset.opt;
      return {...q,selected,correct:!!selected && selected===String(q.answer)};
    });
    const title=data.title||CUR.chapter, stats={};
    for(const q of items)for(const key of new Set([q.difficulty,q.topic].filter(Boolean))){const a=stats[key]||(stats[key]={correct:0,total:0});a.total++;a.correct+=Number(q.correct)}
    const record={title,board:parseGradeId(CUR.grade)[0],grade:CUR.grade,chapter:CUR.chapter,testKey:[CUR.grade,CUR.slug,title].join('|'),date:new Date().toISOString(),items,total:items.length,score:items.filter(x=>x.correct).length,stats,seconds:Math.round((Date.now()-window.p4fMockStart)/1000)};
    try{const key='p4f-practice:'+uid;localStorage.setItem(key,JSON.stringify([record,...JSON.parse(localStorage.getItem(key)||'[]')].slice(0,100)))}catch(e){console.warn('Result storage unavailable',e)}
  }
  document.getElementById('mock-submit').hidden=true;
  let correct = 0;
  document.querySelectorAll('.mock-options').forEach(box => {
    box.classList.add('answered');
    const ans = box.dataset.answer, idx = box.dataset.idx;
    const sel = box.querySelector('[data-selected]');
    if (sel) { if (sel.dataset.opt === ans) { sel.classList.add('correct'); correct++; } else sel.classList.add('wrong'); }
    const corrEl = box.querySelector(`[data-opt="${ans}"]`); if (corrEl) corrEl.classList.add('correct');
    const exp = document.getElementById('mexp'+idx); if (exp) exp.classList.add('open');
  });
  const score = document.getElementById('mock-score'); score.style.display='block';
  const pct = Math.round(correct/total*100);
  score.innerHTML = `<h3>${pct>=80?'🏆':pct>=60?'✅':pct>=40?'📚':'💪'} ${correct}/${total} — ${pct}%</h3><p>${pct>=80?'Excellent work!':pct>=60?'Good job!':pct>=40?'Keep practising!':'Review your notes and retry!'}</p>`;
  score.scrollIntoView({behavior:'smooth',block:'center'});
  document.getElementById('mock-submit').style.display='none';
}

/* ══════ PPT ══════ */
async function loadPPT() {
  const wrap = document.getElementById('ppt-content-wrap');
  const [board, gradeNum] = parseGradeId(CUR.grade);
  if (!CUR.slug) { renderComingSoon(wrap,'📊','PPTs','Slide decks coming soon!'); return; }
  window.pptsData = undefined;
  document.querySelectorAll('[data-ppt]').forEach(s=>s.remove());
  await new Promise(res => {
    const s = document.createElement('script');
    s.dataset.ppt = '1'; const pptSlug = board === 'cbse' && gradeNum === '6' && CUR.slug === 'ch3' ? 'ch7' : CUR.slug;
    s.src = `boards/${board}/grade${gradeNum}/${pptSlug}/ppts.js`;
    s.onload = () => res(true); s.onerror = () => { console.warn('Unable to load chapter resource:', s.src); s.remove(); res(false); }; document.head.appendChild(s);
  });
  if (window.pptsData && window.pptsData.length) {
    wrap.innerHTML = `<div class="ppt-grid">${window.pptsData.map(p=>`<div class="ppt-card ${p.source || 'onedrive'}" onclick="window.open('${p.url}','_blank')"><div class="ppt-thumb">${p.icon || '📊'}<div class="ppt-source-badge ${p.source || 'onedrive'}">${p.source === 'canva' ? '🎨 Canva' : p.source === 'html' ? '🖥️ HTML Slides' : '☁️ OneDrive'}</div></div><div class="ppt-name">${p.title}</div><div class="ppt-slides">${p.slides || '?'} slides</div></div>`).join('')}</div>`;
  } else {
    renderComingSoon(wrap,'📊','PPTs / Slides','Chapter slide decks are being prepared. Add PPT links in <code>ppts.js</code>');
  }
  if (window.MathJax && typeof MathJax.typesetPromise === 'function') {
    MathJax.typesetPromise([wrap]).catch(err => console.warn('MathJax typesetting skipped:', err));
  }
}

/* ══════ FLASH CARDS ══════ */
async function loadFlash() {
  const wrap = document.getElementById('flash-content-wrap');
  const [board, gradeNum] = parseGradeId(CUR.grade);
  if (!CUR.slug) { renderComingSoon(wrap,'🃏','Flash Cards','Flash cards coming soon!'); return; }
  window.flashcardsData = undefined;
  document.querySelectorAll('[data-flash]').forEach(s=>s.remove());
  await new Promise(res => {
    const s = document.createElement('script');
    s.dataset.flash = '1'; s.src = `boards/${board}/grade${gradeNum}/${CUR.slug}/flashcards.js`;
    s.onload = () => res(true); s.onerror = () => { console.warn('Unable to load chapter resource:', s.src); s.remove(); res(false); }; document.head.appendChild(s);
  });
  window.flashcardsData && window.flashcardsData.length
    ? renderFlash(window.flashcardsData, wrap)
    : renderComingSoon(wrap,'🃏','Flash Cards','Flash cards coming soon. Add cards in <code>flashcards.js</code>');
}

function renderFlash(data, wrap) {
  const colors = ["rgba(192,132,252,.2),rgba(99,102,241,.1)","rgba(168,85,247,.2),rgba(139,92,246,.1)","rgba(236,72,153,.2),rgba(244,114,182,.1)","rgba(59,130,246,.2),rgba(96,165,250,.1)","rgba(34,197,94,.2),rgba(74,222,128,.1)","rgba(251,146,60,.2),rgba(253,186,116,.1)","rgba(14,165,233,.2),rgba(56,189,248,.1)","rgba(168,85,247,.2),rgba(196,181,253,.1)"];
  const borders = ["rgba(192,132,252,.28)","rgba(168,85,247,.28)","rgba(236,72,153,.28)","rgba(59,130,246,.28)","rgba(34,197,94,.28)","rgba(251,146,60,.28)","rgba(14,165,233,.28)","rgba(168,85,247,.28)"];
  const shadows = ["rgba(192,132,252,.12)","rgba(168,85,247,.12)","rgba(236,72,153,.12)","rgba(59,130,246,.12)","rgba(34,197,94,.12)","rgba(251,146,60,.12)","rgba(14,165,233,.12)","rgba(168,85,247,.12)"];
  wrap.innerHTML = `<div class="flashcard-controls">
    <button class="fc-ctrl-btn" onclick="document.querySelectorAll('.flashcard').forEach(c=>c.classList.toggle('flipped'))">🔄 Flip All</button>
    <button class="fc-ctrl-btn" onclick="shuffleCards()">🔀 Shuffle</button>
    <span class="fc-count">${data.length} cards</span>
  </div>
  <div class="flashcard-wrap" id="fc-wrap">`
  + data.map((c,i)=>{
    const colorIdx = i % colors.length;
    return `<div class="flashcard" id="fc${i}" onclick="this.classList.toggle('flipped')">
      <div class="flashcard-inner">
        <div class="fc-face fc-front" style="background:linear-gradient(135deg,${colors[colorIdx]});border:1px solid ${borders[colorIdx]};box-shadow:0 4px 18px ${shadows[colorIdx]};"><div class="fc-label">Question</div><div class="fc-text">${c.front}</div><div class="fc-hint">Tap to flip ↩</div></div>
        <div class="fc-face fc-back"><div class="fc-label">Answer</div><div class="fc-text">${(c.back||'').replace(/\n/g,'<br>')}</div></div>
      </div>
    </div>`;
  }).join('') + `</div>`;
}


function shuffleCards() {
  const w = document.getElementById('fc-wrap'); if (!w) return;
  [...w.children].sort(()=>Math.random()-.5).forEach(c=>w.appendChild(c));
}

/* ══════ SIMULATIONS ══════ */
async function loadSim() {
  const wrap = document.getElementById('sim-content-wrap');
  const [board, gradeNum] = parseGradeId(CUR.grade);
  if (!CUR.slug) { renderComingSoon(wrap,'🔬','Simulations','Interactive simulations coming soon!'); return; }
  window.simulationData = undefined;
  document.querySelectorAll('[data-sim]').forEach(s=>s.remove());
  await new Promise(res => {
    const s = document.createElement('script');
    s.dataset.sim = '1'; s.src = `boards/${board}/grade${gradeNum}/${CUR.slug}/simulation.js`;
    s.onload = () => res(true); s.onerror = () => { console.warn('Unable to load chapter resource:', s.src); s.remove(); res(false); }; document.head.appendChild(s);
  });
  window.simulationData && window.simulationData.length
    ? renderSim(window.simulationData, wrap)
    : renderComingSoon(wrap,'🔬','Simulations','Simulations for this chapter are being built. Add them in <code>simulation.js</code>');
}

function renderSim(data, wrap) {
  wrap.dataset.simJson = JSON.stringify(data.map(s=>({title:s.title,icon:s.icon,description:s.description})));
  wrap.innerHTML = `<div class="sim-list">`
    + data.map((s,i)=>
      `<div class="sim-card">
        <div class="sim-header" onclick="toggleSim(${i})">
          <span class="sim-icon-3d">${s.icon||'🔬'}</span>
          <div><div class="sim-title">${s.title}</div><div class="sim-desc">${s.description||''}</div></div>
          <button class="sim-launch-btn" id="simBtn${i}">▶ Launch</button>
        </div>
        <div class="sim-embed" id="simEmbed${i}">
          <iframe class="sim-iframe" id="simFrame${i}" height="320" sandbox="allow-scripts"></iframe>
        </div>
      </div>`
    ).join('') + `</div>`;
  // Store html separately
  wrap._simHtmls = data.map(s=>s.html);
}

function toggleSim(i) {
  const embed = document.getElementById('simEmbed'+i);
  const btn = document.getElementById('simBtn'+i);
  const frame = document.getElementById('simFrame'+i);

  // Close all other simulations first (accordion behavior)
  const wrap = document.getElementById('sim-content-wrap');
  if (wrap && wrap._simHtmls) {
    wrap._simHtmls.forEach((_, idx) => {
      if (idx !== i) {
        const otherEmbed = document.getElementById('simEmbed'+idx);
        const otherBtn = document.getElementById('simBtn'+idx);
        if (otherEmbed && otherEmbed.classList.contains('open')) {
          otherEmbed.classList.remove('open');
          if (otherBtn) otherBtn.textContent = '▶ Launch';
        }
      }
    });
  }

  const open = embed.classList.toggle('open');
  btn.textContent = open ? '✕ Close' : '▶ Launch';
  if (open && !frame.dataset.loaded) {
    if (wrap._simHtmls && wrap._simHtmls[i]) {
      frame.srcdoc = wrap._simHtmls[i];
      frame.dataset.loaded = '1';
    }
  }
}

/* ══════ Learn & Play ══════ */
async function loadGames() {
  const wrap = document.getElementById('games-content-wrap');
  const [board, gradeNum] = parseGradeId(CUR.grade);
  if (!CUR.slug) { renderComingSoon(wrap,'🎮','Games & Puzzles','Interactive games and puzzles coming soon!'); return; }
  window.gamesData = undefined;
  document.querySelectorAll('[data-games]').forEach(s=>s.remove());
  await new Promise(res => {
    const s = document.createElement('script');
    s.dataset.games = '1'; s.src = `boards/${board}/grade${gradeNum}/${CUR.slug}/games.js`;
    s.onload = () => res(true); s.onerror = () => { console.warn('Unable to load chapter resource:', s.src); s.remove(); res(false); }; document.head.appendChild(s);
  });
  window.gamesData && window.gamesData.length
    ? renderGames(window.gamesData, wrap)
    : renderComingSoon(wrap,'🎮','Games & Puzzles','Games and puzzles for this chapter are coming soon. Add them in <code>games.js</code>');
}

function renderGames(data, wrap) {
  wrap.innerHTML = `<div class="games-grid">`
    + data.map((g,i)=>
      `<div class="game-card" onclick="toggleGame(${i})">
        <div class="game-header">
          <div class="game-icon">${g.icon||'🎮'}</div>
          <div class="game-title">${g.title}</div>
        </div>
        <div class="game-desc">${g.description||''}</div>
        <span class="game-badge">${g.type||'Interactive'}</span>
        <div class="game-content" id="gameContent${i}">
          <div id="gameArea${i}"></div>
        </div>
      </div>`
    ).join('') + `</div>`;
  wrap._gamesData = data;
}

function toggleGame(i) {
  const content = document.getElementById('gameContent'+i);
  const area = document.getElementById('gameArea'+i);

  // Close all other games first (accordion behavior)
  const wrap = document.getElementById('games-content-wrap');
  if (wrap && wrap._gamesData) {
    wrap._gamesData.forEach((_, idx) => {
      if (idx !== i) {
        const otherContent = document.getElementById('gameContent'+idx);
        if (otherContent && otherContent.classList.contains('open')) {
          otherContent.classList.remove('open');
        }
      }
    });
  }

  const open = content.classList.toggle('open');

  if (open && !area.dataset.loaded) {
    if (wrap._gamesData && wrap._gamesData[i]) {
      const game = wrap._gamesData[i];
      if (game.html) {
        area.innerHTML = game.html;
        area.dataset.loaded = '1';
        // Execute embedded scripts if any
        area.querySelectorAll('script').forEach(oldScript => {
          const newScript = document.createElement('script');
          Array.from(oldScript.attributes).forEach(attr => newScript.setAttribute(attr.name, attr.value));
          newScript.appendChild(document.createTextNode(oldScript.innerHTML));
          oldScript.parentNode.replaceChild(newScript, oldScript);
        });
        if (game.init && typeof game.init === 'function') {
          game.init(area);
        }
      }
    }
  }
}

/* ══════ MIND MAP ══════ */
async function loadMindMap() {
  const wrap = document.getElementById('mind-content-wrap');
  const [board, gradeNum] = parseGradeId(CUR.grade);
  if (!CUR.slug) { renderComingSoon(wrap,'🗺️','Mind Map','Mind map for this chapter is being prepared.'); return; }
  window.mindmapData = undefined;
  document.querySelectorAll('[data-mindmap]').forEach(s=>s.remove());
  await new Promise(res => {
    const s = document.createElement('script');
    s.dataset.mindmap = '1'; s.src = `boards/${board}/grade${gradeNum}/${CUR.slug}/mindmap.js`;
    s.onload = () => res(true); s.onerror = () => { console.warn('Unable to load chapter resource:', s.src); s.remove(); res(false); }; document.head.appendChild(s);
  });
  if (window.mindmapData && window.mindmapData.branches) {
    const d = window.mindmapData;
    wrap.innerHTML = `<div class="notes-section"><div class="notes-section-heading"><span class="n-sec-icon">🗺️</span>${d.title||d.root}</div>`
      + d.branches.map(b => `<div class="n-law-box"><div class="n-law-title">${b.label}</div>`
        + (b.children||[]).map(c => `<div class="n-law-item">• ${c}</div>`).join('') + `</div>`).join('') + `</div>`;
  } else {
    renderComingSoon(wrap,'🗺️','Mind Map','Mind map for this chapter is being prepared. Add it in <code>mindmap.js</code>');
  }
}

/* ══════ GLOSSARY ══════ */
async function loadGlossary() {
  const wrap = document.getElementById('gloss-content-wrap');
  const [board, gradeNum] = parseGradeId(CUR.grade);
  if (!CUR.slug) { renderComingSoon(wrap,'📚','Glossary','Glossary for this chapter is being prepared.'); return; }
  window.glossaryData = undefined;
  document.querySelectorAll('[data-glossary]').forEach(s=>s.remove());
  await new Promise(res => {
    const s = document.createElement('script');
    s.dataset.glossary = '1'; s.src = `boards/${board}/grade${gradeNum}/${CUR.slug}/glossary.js`;
    s.onload = () => res(true); s.onerror = () => { console.warn('Unable to load chapter resource:', s.src); s.remove(); res(false); }; document.head.appendChild(s);
  });
  if (window.glossaryData && window.glossaryData.terms && window.glossaryData.terms.length) {
    const d = window.glossaryData;
    wrap.innerHTML = `<input class="fib-input" style="width:100%;margin-bottom:12px;" placeholder="Search terms…" oninput="filterGlossary(this.value)">`
      + `<div class="n-two-col" id="gloss-grid">` + d.terms.map(t=>`<div class="n-term-card" data-term="${(t.term||'').toLowerCase()}"><span class="n-term-label">${t.term}</span><span class="n-term-desc">${t.definition}</span></div>`).join('') + `</div>`;
  } else {
    renderComingSoon(wrap,'📚','Glossary','Glossary for this chapter is being prepared. Add it in <code>glossary.js</code>');
  }
}
function filterGlossary(q) {
  const lq = q.toLowerCase();
  document.querySelectorAll('#gloss-grid .n-term-card').forEach(card => {
    card.style.display = card.dataset.term.includes(lq) || card.textContent.toLowerCase().includes(lq) ? 'block' : 'none';
  });
}

/* ══════ PYQ LOADER ══════ */
async function loadPYQ() {
  if (!CUR.slug || !CUR.hasPyq) { renderNoPYQ(); return; }
  PYQ_VIEW.index = {};
  document.querySelectorAll('#pyq-mcq .p4fm-lab').forEach(lab => window.P4FMagneticPYQLab?.unmount(lab));
  const [board, gradeNum] = parseGradeId(CUR.grade);
  // Clear + show loading
  PYQ_TYPES.forEach(t => {
    const el = document.getElementById('pyq-'+t.id);
    if (el) { el.innerHTML = spinnerHTML('📋','Loading…'); window[t.varName] = undefined; }
  });
  // Remove stale scripts
  document.querySelectorAll('[data-pyq]').forEach(s=>s.remove());
  window.pyqsData = undefined;
  // Load single consolidated pyqs.js file
  await new Promise(res => {
    const s = document.createElement('script');
    s.dataset.pyq = '1';
    const magneticRevision = board === 'cbse' && String(gradeNum) === '10' && CUR.slug === 'magnetic-effects' ? '?v=20261231.selective.1' : '';
    s.src = `boards/${board}/grade${gradeNum}/${CUR.slug}/pyqs.js${magneticRevision}`;
    s.onload = () => res(true); s.onerror = () => { console.warn('Unable to load chapter resource:', s.src); s.remove(); res(false); }; document.head.appendChild(s);
  });
  const rawData = window.pyqsData || {};
  const data = board === 'cbse' && String(gradeNum) === '10' ? (window.P4FCBSEPYQSolutions?.apply(CUR.slug,rawData) || rawData) : rawData;
  PYQ_TYPES.forEach(t => { window[t.varName] = data[t.id] || []; });
  renderAllPYQ();
}

function renderAllPYQ() {
  PYQ_TYPES.forEach(t => {
    const el = document.getElementById('pyq-'+t.id); if (!el) return;
    el.innerHTML = '';
    const data = window[t.varName];
    if (!data || !data.length) {
      el.innerHTML = `<div class="no-content-state"><div class="no-content-icon">📭</div><h3>No ${t.label} yet</h3><p>Add ${t.label} questions to the <code>${t.id}</code> array in <code>pyqs.js</code> for this chapter.</p><span class="no-content-tag">✨ Coming Soon</span></div>`;
      return;
    }
    if (t.id==='mcq') renderObjectiveSection(data,el);
    else if (t.id==='ar') renderARSection(data,el);
    else renderWrittenSection(data,el,t.id);
  });
}

function applyOptionsLayout(scope) {
  (scope || document).querySelectorAll('.options').forEach(box => {
    const opts = box.querySelectorAll('.option');
    if (opts.length < 3) return;
    const allShort = [...opts].every(o => o.textContent.trim().length <= 30);
    box.classList.toggle('options-grid2', allShort);
  });
}

/* ══ PYQ ☰ All Questions / 🎯 Single Question view toggle (CBSE PYQ tab bar) ══ */
const PYQ_VIEW = { mode: 'practice', index: {} };
/* ══ PYQ table field → HTML table (e.g. I–V data tables) ══ */
function pyqTableHTML(table) {
  if (!table || !table.headers) return '';
  const rows = [table.headers, ...(table.rows || [])];
  return `<div class="pyq-table-wrap"><table class="pyq-table"><tbody>
    ${rows.map(r => `<tr>${r.map(c => `<td>${mathify(c)}</td>`).join('')}</tr>`).join('')}
  </tbody></table></div>`;
}
const PYQ_SV_COLOR = {mcq:'#7c3aed',ar:'#f97316',one:'#4d7c0b',two:'#15803d',three:'#b91c1c',four:'#0369a1',five:'#be185d'};
function pyqPaletteHTML(typeId, count) { return ''; } // circles now inside sv-nav-row
function pyqNavHTML(typeId) {
  const c = PYQ_SV_COLOR[typeId]||'var(--brand)';
  return `<div class="sv-nav-row" id="pyqNav-${typeId}" style="--sv-c:${c};">
    <button class="sv-nav-btn" id="pyqPrev-${typeId}" onclick="pyqJump('${typeId}',(PYQ_VIEW.index['${typeId}']||0)-1)">◀ Previous</button>
    <button class="sv-nav-btn" id="pyqNext-${typeId}" onclick="pyqJump('${typeId}',(PYQ_VIEW.index['${typeId}']||0)+1)">Next ▶</button>
    <div class="sv-circles" id="pyqCircles-${typeId}"></div>
    <span class="sv-progress" id="pyqProgress-${typeId}"></span>
  </div>`;
}
function applyPyqViewMode(sec) {
  if (!sec) return;
  const typeId = sec.id.replace('pyq-', '');
  const cards = sec.querySelectorAll(`[data-pyq-type="${typeId}"]`);
  if (!cards.length) return;
  const total = cards.length;
  let idx = PYQ_VIEW.index[typeId] || 0;
  if (idx >= total) idx = total - 1;
  if (idx < 0) idx = 0;
  PYQ_VIEW.index[typeId] = idx;
  const isPractice = PYQ_VIEW.mode === 'practice';
  cards.forEach((c, i) => {
    const visible=!isPractice||i===idx;
    if(!visible&&c.classList.contains('p4fm-open'))setMagneticPYQSolution(c,false);
    c.style.display=visible?'':'none';
  });
  const nav = document.getElementById('pyqNav-' + typeId);
  if (nav) {
    nav.classList.toggle('visible', isPractice);
    if (isPractice) {
      // build circles if needed
      const cc = document.getElementById('pyqCircles-' + typeId);
      if (cc && cc.children.length !== total) {
        cc.innerHTML = Array.from({length:total},(_,i)=>`<div class="sv-circle${i===idx?' current':''}" onclick="pyqJump('${typeId}',${i})">${i+1}</div>`).join('');
      } else if (cc) {
        cc.querySelectorAll('.sv-circle').forEach((el,i)=>{el.classList.toggle('current',i===idx);});
        // scroll current into view
        const cur=cc.children[idx]; if(cur) cur.scrollIntoView({block:'nearest',inline:'center'});
      }
    }
    const prog = document.getElementById('pyqProgress-' + typeId);
    if (prog) prog.textContent = (idx+1)+' / '+total;
    const prevBtn = document.getElementById('pyqPrev-' + typeId), nextBtn = document.getElementById('pyqNext-' + typeId);
    if (prevBtn) prevBtn.disabled = idx === 0;
    if (nextBtn) nextBtn.disabled = idx === total - 1;
  }
}
function pyqJump(typeId, idx) {
  const sec = document.getElementById('pyq-' + typeId); if (!sec) return;
  const total = sec.querySelectorAll(`[data-pyq-type="${typeId}"]`).length;
  if (idx < 0 || idx >= total) return;
  PYQ_VIEW.index[typeId] = idx;
  applyPyqViewMode(sec);
  document.getElementById('content').scrollTop = 0;
}
function setPyqViewMode(mode) {
  PYQ_VIEW.mode = mode;
  const listBtn = document.getElementById('pyqListBtn'), singleBtn = document.getElementById('pyqSingleBtn');
  if (listBtn) listBtn.classList.toggle('active', mode === 'list');
  if (singleBtn) singleBtn.classList.toggle('active', mode === 'practice');
  document.querySelectorAll('.pyq-section').forEach(applyPyqViewMode);
}

function badges(q, marksType = '') {
  const setClass = marksType ? `set-badge-${marksType}mark` : 'set-badge';
  return `<div class="mcq-card-badges">
    ${q.set?`<span class="set-badge ${setClass}">${q.set}</span>`:''}${q.year?`<span class="year-badge ${setClass}">${q.year}</span>`:''}
  </div>`;
}

/* Follow the vector worksheet interaction: the question and solution share one card. */
function setMagneticPYQSolution(card, open, focus=false) {
  const exp=card.querySelector('.p4fm-explanation'), question=card.querySelector('.p4fm-question-content');
  if(!exp||!question)return;
  const trigger=question.querySelector('.p4fm-question-tap');
  const lab=exp.querySelector('.p4fm-lab');
  if(open){
    question.hidden=true;
    exp.style.setProperty('display','block','important');
    exp.setAttribute('aria-hidden','false');
    card.classList.add('p4fm-open');
    trigger?.setAttribute('aria-expanded','true');
    if(lab&&card._magneticLab)window.P4FMagneticPYQLab?.mount(lab,card._magneticLab)?.request();
    if(focus)exp.querySelector('.p4fm-close')?.focus({preventScroll:true});
  }else{
    // Stop the simulation and exit full screen when returning or navigating.
    if(lab)window.P4FMagneticPYQLab?.unmount(lab);
    exp.style.setProperty('display','none','important');
    exp.setAttribute('aria-hidden','true');
    card.classList.remove('p4fm-open');
    question.hidden=false;
    trigger?.setAttribute('aria-expanded','false');
    if(focus)trigger?.focus({preventScroll:true});
  }
}
function magneticPYQSolutionHTML(q,idx,accepted) {
  const answerLabel=accepted.length>1?'Accepted answers: '+accepted.join(' and '):(q.intendedAnswer?'Intended answer: ':'Correct answer: ')+accepted[0];
  return `<div id="p4fm-exp-${idx}" class="explanation p4fm-explanation" aria-hidden="true" style="display:none">
    <div class="p4fm-toolbar" role="group" aria-label="Question ${idx+1} solution controls">
      <span class="p4fm-number" aria-label="Question ${idx+1}">${idx+1}</span>
      <span class="p4fm-title">Solution</span>
      ${q.magneticLab?'<div class="p4fm-primary" role="group" aria-label="Simulation controls"></div>':''}
      <button type="button" class="p4fm-close" aria-label="Return to question" title="Return to question">×</button>
    </div>
    <div class="p4fm-solution-grid${q.magneticLab?' has-lab':''}">
      <div class="p4fm-written">
        <div class="p4fm-feedback" role="status" hidden></div>
        <div class="p4fm-answer">${answerLabel}</div>
        <p>${escapeWorksheetLabel(q.explanation)}</p>
        <div class="p4fm-paper">${q.set?'<span>'+escapeWorksheetLabel(q.set)+'</span>':''}${q.year?'<span>'+escapeWorksheetLabel(q.year)+'</span>':''}</div>
      </div>
      ${q.magneticLab?'<div class="p4fm-lab"></div>':''}
    </div>
  </div>`;
}
function renderObjectiveSection(data, el) {
  el.querySelectorAll('.p4fm-lab').forEach(lab => window.P4FMagneticPYQLab?.unmount(lab));
  if(data.some(q=>q.magneticSolution))window.P4FMagneticPYQLab?.styles();
  el.innerHTML = pyqPaletteHTML('mcq', data.length) + pyqNavHTML('mcq');
  data.forEach((q, idx) => {
    const c = document.createElement('div'); c.className='mcq-card'; c.dataset.pyqType='mcq';
    const mcqImg = q.image ? `<img class="mcq-question-image" src="${q.image}" alt="Question ${idx+1} figure" loading="lazy"${q.imageWidth?` style="width:${q.imageWidth} !important;max-width:${q.imageWidth} !important;"`:''}>` : '';
    let mcqQ = mathify(q.question);
    if (mcqImg) mcqQ = mcqQ.includes('[[image]]') ? mcqQ.replace('[[image]]', mcqImg) : mcqQ + mcqImg;
    const enhanced = q.magneticSolution === true;
    const accepted = enhanced && Array.isArray(q.acceptedAnswers) ? q.acceptedAnswers.filter(k=>/^[A-D]$/.test(k)) : [q.answer];
    c._magneticLab=enhanced ? q.magneticLab : null;
    if(enhanced)c.classList.add('p4fm-card');
    c.innerHTML = `<div class="mcq-card-top${enhanced?' p4fm-question-content':''}">
      <div class="qno mcq">${idx+1}</div>
      <div style="flex:1;min-width:0">
        <div class="q-text${enhanced?' p4fm-question-tap':''}" ${enhanced?`role="button" tabindex="0" aria-expanded="false" aria-controls="p4fm-exp-${idx}" title="Tap to view solution"`:''} style="font-size:calc(13.5px*var(--qfs,1));line-height:1.8;margin-bottom:9px;">${mcqQ}${enhanced?'<span class="p4fm-reveal" aria-hidden="true">›</span>':''}</div>
        <div class="options ${optionsLayoutClass(q.options)}" data-answer="${q.answer}"${enhanced?' data-p4fm-accepted="'+accepted.join(',')+'"':''}>
          ${Object.entries(q.options).map(([k,v])=>`<div class="option" data-opt="${k}"><span class="opt-label">${k}</span>${mathify(v)}</div>`).join('')}
        </div>
        ${enhanced?'':'<div class="explanation">💡 Explanation will be updated shortly.</div>'}
        <div class="qy-badges qy-badges-bottom">${q.set?`<span class="qy-badge qy-badge-paper qy-set-mcq">${q.set}</span>`:''}${q.year?`<span class="qy-badge qy-badge-year">${q.year}</span>`:''}</div>
      </div>
    </div>${enhanced?magneticPYQSolutionHTML(q,idx,accepted):''}`;
    if(enhanced){
      const trigger=c.querySelector('.p4fm-question-tap');
      trigger.addEventListener('keydown',e=>{
        if(e.key==='Enter'||e.key===' '){e.preventDefault();setMagneticPYQSolution(c,true,true);}
      });
      c.querySelector('.p4fm-close').addEventListener('click',e=>{
        e.stopPropagation();setMagneticPYQSolution(c,false,true);
      });
    }
    el.appendChild(c);
  });
  applyOptionsLayout(el);
  applyPyqViewMode(el);
  if (window.MathJax?.typesetPromise) MathJax.typesetPromise([el]).catch(err => console.log('MathJax error:', err));
}

function renderARSection(data, el) {
  const opts = {A:'Both A & R true; R is correct explanation',B:'Both A & R true; R is not correct explanation',C:'A is true, R is false',D:'A is false, R is true'};
  el.innerHTML = pyqPaletteHTML('ar', data.length) + pyqNavHTML('ar');
  data.forEach((q, idx) => {
    const c = document.createElement('div'); c.className='mcq-card'; c.dataset.pyqType='ar';
    const arImg = q.image ? `<img class="mcq-question-image" src="${q.image}" alt="Question ${idx+1} figure" loading="lazy"${q.imageWidth?` style="width:${q.imageWidth} !important;max-width:${q.imageWidth} !important;"`:''}>` : '';
    c.innerHTML = `<div class="mcq-card-top">
      <div class="qno ar">${idx+1}</div>
      <div style="flex:1">
        <div class="q-text">
            <div style="font-size:calc(13px*var(--qfs,1));line-height:1.8;margin-bottom:5px;"><strong>Assertion:</strong> ${mathify(q.assertion)}</div>
            <div style="font-size:calc(13px*var(--qfs,1));line-height:1.8;margin-bottom:9px;"><strong>Reason:</strong> ${mathify(q.reason)}</div>
            ${arImg}
        </div>
        <div class="options ${optionsLayoutClass(opts)}" data-answer="${q.answer}">
          ${Object.entries(opts).map(([k,v])=>`<div class="option" data-opt="${k}"><span class="opt-label">${k}</span>${v}</div>`).join('')}
        </div>
        <div class="explanation">💡 Explanation will be updated shortly.</div>
        <div class="qy-badges qy-badges-bottom">${q.set?`<span class="qy-badge qy-badge-paper qy-set-ar">${q.set}</span>`:''}${q.year?`<span class="qy-badge qy-badge-year">${q.year}</span>`:''}</div>
      </div>
    </div>`;
    el.appendChild(c);
  });
  applyOptionsLayout(el);
  applyPyqViewMode(el);
  if (window.MathJax?.typesetPromise) MathJax.typesetPromise([el]).catch(err => console.log('MathJax error:', err));
}

function renderWrittenSection(data, el, type) {
  const markClass = type === 'one' ? 'set-badge-1mark' : type === 'two' ? 'set-badge-2mark' : type === 'three' ? 'set-badge-3mark' : type === 'four' ? 'set-badge-4mark' : 'set-badge-5mark';
  const typeId = type === 'one' ? 'one' : type === 'two' ? 'two' : type === 'three' ? 'three' : type === 'four' ? 'four' : 'five';
  let html = pyqPaletteHTML(typeId, data.length) + pyqNavHTML(typeId);
  html += data.map((q, idx) => {
    const imageHtml = q.image ? `<img class="mcq-question-image" src="${q.image}" alt="Question ${idx+1} figure" loading="lazy"${q.imageWidth ? ` style="width:min(${q.imageWidth},100%) !important;max-width:min(${q.imageWidth},100%) !important;"` : ''}>` : '';
    let qHtml = mathify(q.question);
    if (imageHtml) qHtml = qHtml.includes('[[image]]') ? qHtml.replace('[[image]]', imageHtml) : qHtml + imageHtml;
    const tableHtml = q.table ? pyqTableHTML(q.table) : '';
    let tableBelow = tableHtml;
    if (tableHtml && qHtml.includes('[[table]]')) { qHtml = qHtml.replace('[[table]]', tableHtml); tableBelow = ''; }
    return `
    <div class="pyq-question-item" data-pyq-id="${idx}" data-pyq-type="${typeId}">
      <div class="pyq-question-top" onclick="togglePYQAnswer('${typeId}', ${idx})" style="cursor:pointer;">
        <div class="qno ${type}" style="flex-shrink:0;">${idx+1}</div>
        <div style="flex:1;">
          <div style="font-size:calc(13.5px*var(--qfs,1));line-height:1.8;">${qHtml}</div>
          ${tableBelow}
        </div>
        <span class="pyq-q-icon" data-icon-id="${typeId}-${idx}">▶</span>
      </div>
      <div class="pyq-answer" id="pyq-ans-${typeId}-${idx}" style="display:none;">${mathify(q.answer)||'Answer will be updated shortly.'}</div>
      <div class="qy-badges qy-badges-bottom">${q.set?`<span class="qy-badge qy-badge-paper qy-set-${typeId}">${q.set}</span>`:''}${q.year?`<span class="qy-badge qy-badge-year">${q.year}</span>`:''}</div>
    </div>
  `;
  }).join('');
  el.innerHTML = html;
  applyPyqViewMode(el);
  if (window.MathJax?.typesetPromise) MathJax.typesetPromise([el]).catch(err => console.log('MathJax error:', err));
}
function togglePYQAnswer(typeId, idx) {
  const answer = document.getElementById(`pyq-ans-${typeId}-${idx}`);
  const icon = document.querySelector(`[data-icon-id="${typeId}-${idx}"]`);
  if (answer.style.display === 'none') {
    answer.style.display = 'block';
    if (icon) icon.textContent = '▼';
  } else {
    answer.style.display = 'none';
    if (icon) icon.textContent = '▶';
  }
  updatePYQToggleBtn(typeId);
}
function toggleAllPYQ(typeId) {
  const answers = document.querySelectorAll(`[id^="pyq-ans-${typeId}-"]`);
  const allOpen = Array.from(answers).every(a => a.style.display !== 'none');
  answers.forEach((answer, i) => {
    answer.style.display = allOpen ? 'none' : 'block';
    const icon = document.querySelector(`[data-icon-id="${typeId}-${i}"]`);
    if (icon) icon.textContent = allOpen ? '▶' : '▼';
  });
  updatePYQToggleBtn(typeId);
}
function updatePYQToggleBtn(typeId) {
  if (CUR_PYQ_TAB !== typeId) return;
  const btn = document.getElementById('pyqShowAnsBtn');
  const answers = document.querySelectorAll(`[id^="pyq-ans-${typeId}-"]`);
  const allOpen = answers.length > 0 && Array.from(answers).every(a => a.style.display !== 'none');
  if (btn) { btn.classList.toggle('active', allOpen); btn.title = allOpen ? 'Hide Answers' : 'Show Answers'; }
}

function renderNoPYQ() {
  document.querySelectorAll('#pyq-mcq .p4fm-lab').forEach(lab=>window.P4FMagneticPYQLab?.unmount(lab));
  PYQ_TYPES.forEach(t => {
    const el = document.getElementById('pyq-'+t.id); if (!el) return;
    el.innerHTML = `<div class="no-content-state"><div class="no-content-icon">📚</div><h3>PYQs available for Class 10 &amp; 12 only</h3><p>Board exam previous year questions are provided for Class 10 and Class 12 chapters.</p><span class="no-content-tag">✨ Coming Soon</span></div>`;
  });
}

let CUR_PYQ_TAB = 'mcq';
function showPyqSec(id, el) {
  if(id!=='mcq')document.querySelectorAll('#pyq-mcq .p4fm-open').forEach(card=>setMagneticPYQSolution(card,false));
  document.querySelectorAll('#pyq-tabbar .pyq-tab').forEach(t=>t.classList.remove('active'));
  if(el) el.classList.add('active');
  document.querySelectorAll('.pyq-section').forEach(s=>s.style.display='none');
  const sec = document.getElementById('pyq-'+id); if(sec) sec.style.display='block';
  document.getElementById('content').scrollTop=0;
  CUR_PYQ_TAB = id;
  const ansBtn = document.getElementById('pyqShowAnsBtn');
  if (ansBtn) {
    const showable = id !== 'mcq' && id !== 'ar';
    ansBtn.style.display = showable ? 'inline-flex' : 'none';
    if (showable) updatePYQToggleBtn(id);
  }
}
function pyqToggleAnswersActive() {
  if (CUR_PYQ_TAB === 'mcq' || CUR_PYQ_TAB === 'ar') return;
  toggleAllPYQ(CUR_PYQ_TAB);
}

/* ══════ Objective CLICK HANDLERS ══════ */
document.addEventListener('click', e => {
  const opt = e.target.closest('.option'); if (!opt) return;
  const box = opt.closest('.options'); if (!box || box.classList.contains('answered')) return;
  if (box.dataset.multi === '1') return;
  const ans = box.dataset.answer, sel = opt.dataset.opt;
  box.classList.add('answered');
  if(box.hasAttribute('data-p4fm-accepted')){
    const keys=box.dataset.p4fmAccepted.split(',');
    box.querySelectorAll('.option').forEach(choice=>{if(keys.includes(choice.dataset.opt))choice.classList.add('correct');});
    if(!keys.includes(sel))opt.classList.add('wrong');
    const card=box.closest('.mcq-card'), feedback=card.querySelector('.p4fm-feedback');
    if(feedback){
      feedback.hidden=false;
      feedback.textContent='Your answer: '+sel+' — '+(keys.includes(sel)?'Correct':'Incorrect');
      feedback.classList.toggle('is-correct',keys.includes(sel));
    }
    setMagneticPYQSolution(card,true);
  } else if (sel===ans) opt.classList.add('correct');
  else { opt.classList.add('wrong'); const c=box.querySelector(`[data-opt="${ans}"]`); if(c) c.classList.add('correct'); }
});

document.addEventListener('click', e => {
  if (e.target.closest('.option,.mock-opt,.p4f-multi-tools,.p4f-special')) return;
  const card = e.target.closest('.mcq-card,.question-item'); if (!card) return;
  if (card.matches('.iit-q-card[onclick]') || e.target.closest('button,a,input,label,select,textarea,.explanation,.iit-example-solution')) return;
  if(card.classList.contains('p4fm-card')){if(!card.classList.contains('p4fm-open'))setMagneticPYQSolution(card,true);return;}
  const exp = card.querySelector('.explanation'); if (exp) { const open=exp.style.display!=='block'; exp.style.setProperty('display',open?'block':'none','important'); exp.setAttribute('aria-hidden',String(!open)); if(card.closest('#objective-content-wrap')) syncObjectivePrimeLab(card,open); if(open)typesetMathSafe(exp); }
});

/* ══════ HELPERS ══════ */
function spinnerHTML(icon, msg) {
  return `<div class="no-content-state"><div class="no-content-icon">${icon}</div><p style="color:var(--text-muted)">${msg}</p></div>`;
}
function renderComingSoon(wrap, icon, name, msg) {
  wrap.innerHTML = `<div class="no-content-state"><div class="no-content-icon">${icon}</div><h3>${name}</h3><p>${msg}</p><span class="no-content-tag">✨ Coming Soon</span></div>`;
}

/* ══════ FULLSCREEN ══════ */



/* ══ Put utility controls beside the ACTIVE subsection tabs ══ */


function applyExactSubsectionUnderlineColors(){
  const selectors = [
    '#desc-tabbar button','.desc-tabbar button','.desc-tabs button',
    '#obj-tabbar button','.obj-tabbar button','.objective-tabs button',
    '#pyq-tabbar button','.pyq-tabbar button','.pyq-tabs button',
    '#iitExamplesTabs button','#iit-examples-tabs button','.iit-examples-tabs button',
    '#iitWorksheetsTabs button','#iit-worksheets-tabs button','.iit-worksheets-tabs button',
    '.iit-subtabs button'
  ];
  document.querySelectorAll(selectors.join(',')).forEach(function(tab){
    const cs = getComputedStyle(tab);
    let c =
      tab.dataset.color ||
      tab.style.getPropertyValue('--tab-color') ||
      tab.style.getPropertyValue('--qc') ||
      tab.style.borderColor ||
      cs.borderTopColor ||
      cs.color;
    if(!c || c==='transparent' || c==='rgba(0, 0, 0, 0)') c=cs.color;
    tab.style.setProperty('--sub-tab-line-color', c);
  });
}

function syncCbseSubTabActiveColor(tab){
  if(!tab) return;
  const cs = getComputedStyle(tab);
  let c = tab.dataset.color || tab.style.getPropertyValue('--tab-color') ||
          tab.style.borderColor || cs.borderColor || cs.color;
  if(!c || c === 'transparent' || c === 'rgba(0, 0, 0, 0)') c = cs.color;
  tab.style.setProperty('--tab-active-color', c);
}

function syncAllCbseSubTabColors(){
  document.querySelectorAll(
    '#desc-tabbar button,.desc-tabbar button,.desc-tabs button,'+
    '#obj-tabbar button,.obj-tabbar button,.objective-tabs button,'+
    '#pyq-tabbar button,.pyq-tabbar button,.pyq-tabs button'
  ).forEach(syncCbseSubTabActiveColor);
}

function subsectionUtilityHTML(){
  return `<div class="subsection-utility-controls" id="subsectionUtilityControls">
    <button class="gv-btn" id="globalMultiViewBtn" title="Multi-Questions View" onclick="globalMultiView()">☰</button>
    <button class="gv-btn" id="globalSingleViewBtn" title="Single-Question View" onclick="globalSingleView()">🎯</button>
    <button class="gv-btn" title="Decrease font size" onclick="globalAdjustFont(-0.1)">A-</button>
    <button class="gv-btn" title="Increase font size" onclick="globalAdjustFont(0.1)">A+</button>
    <button class="gv-btn" title="Dark / Light Mode" onclick="toggleTheme()">◐</button>
    <button class="gv-btn" title="Fullscreen" onclick="toggleFullscreen()">⛶</button>
  </div>`;
}

function placeControlsBesideSubsections(){
  document.querySelectorAll('.subsection-utility-controls').forEach(x=>x.remove());
}
function removeDuplicateSectionControls(){
  const global = document.getElementById('subsectionUtilityControls');
  const selectors = [
    '.global-view-toggle','.view-toggle','.view-mode-toggle',
    '.font-controls','.font-size-controls','.question-controls',
    '.display-controls','.section-controls','.panel-controls',
    '.pyq-view-toggle','.desc-view-toggle','.obj-view-toggle',
    'button[id*="ViewToggle"]','button[id*="viewToggle"]',
    'button[id*="FontSize"]','button[id*="fontSize"]',
    'button[title*="Single Question"]','button[title*="Single question"]',
    'button[title*="Multi Question"]','button[title*="Multi-question"]',
    'button[title="Decrease Font"]','button[title="Increase Font"]',
    'button[title="Enter Fullscreen"]','button[title="Exit Fullscreen"]'
  ];
  document.querySelectorAll(selectors.join(',')).forEach(function(el){
    if (el.closest && el.closest('.iit-rendered-utility')) return;
    if (!global || !global.contains(el)) el.style.display = 'none';
  });
}

/* ══ Universal header controls — routes to the active board/grade/section ══ */


/* ══ IIT FOUNDATION: utility controls for Examples + Worksheets ══ */
function ensureIITExampleWorksheetControls(){
  // v6: The universal toolbar is the sole visible control group.
  // Legacy IIT controls are kept in the DOM only for internal event/state compatibility.
  document.querySelectorAll('.subsection-utility-controls').forEach(el => el.remove());
  document.querySelectorAll('.iit-rendered-utility').forEach(el => {
    el.style.setProperty('display','none','important');
    el.style.setProperty('visibility','hidden','important');
    el.style.setProperty('pointer-events','none','important');
  });
}

/* IIT uses its own view-state API. Resolve the mode names supported by the
   existing implementation, then route the global buttons through it. */
function setIITRequestedView(single){
  if(typeof setGlobalViewMode !== 'function') return false;
  setGlobalViewMode(single ? 'practice' : 'list');
  return true;
}

function getActiveCbseDescSection(){
  return document.querySelector('#desc-content-wrap .cbse-desc-section.active') ||
         Array.from(document.querySelectorAll('#desc-content-wrap .cbse-desc-section'))
              .find(el => getComputedStyle(el).display !== 'none') ||
         document.querySelector('#desc-content-wrap .cbse-desc-section');
}

function setCbseDescView(mode){
  const section = getActiveCbseDescSection();
  if(!section) return;
  const list = section.querySelector('.cbse-desc-list');
  const single = section.querySelector('.cbse-desc-single');
  if(!list || !single) return;

  if(mode === 'single'){
    list.style.display = 'none';
    single.style.display = 'block';
    const id = section.id ? section.id.replace(/^cbse-desc-/, '') : '';
    if(id && typeof renderCbseDescSingle === 'function'){
      if(!window.CBSE_DESC_SINGLE_INDEX) window.CBSE_DESC_SINGLE_INDEX = {};
      if(window.CBSE_DESC_SINGLE_INDEX[id] == null) window.CBSE_DESC_SINGLE_INDEX[id] = 0;
      renderCbseDescSingle(id);
    }
  } else {
    single.style.display = 'none';
    list.style.display = '';
  }
}

function globalMultiView(){
  const sec = CUR.section || 'notes';

  if(sec === 'desc' && /^cbse-g(?:[6-9]|10)$/.test(CUR.grade||'')){
    setCbseDescView('multi');
    return;
  }
  if(sec === 'objective' && /^cbse-g(?:[6-9]|10)$/.test(CUR.grade||'')){
    if(typeof setObjViewMode === 'function') setObjViewMode('list');
    return;
  }
  if(sec === 'pyq' && /^cbse-g(?:[6-9]|10)$/.test(CUR.grade||'')){
    if(typeof setPyqViewMode === 'function') setPyqViewMode('list');
    return;
  }

  if(typeof isIITFoundation === 'function' && isIITFoundation() &&
     ['iitcomp','iitexamples','iitoth'].includes(sec)){
    setIITRequestedView(false);
    return;
  }

  if(sec === 'desc' && typeof setDescViewMode === 'function') setDescViewMode('list');
  else if(sec === 'objective' && typeof setObjViewMode === 'function') setObjViewMode('list');
  else if(sec === 'pyq' && typeof setPyqViewMode === 'function') setPyqViewMode('list');
}

function globalSingleView(){
  const sec = CUR.section || 'notes';

  if(sec === 'desc' && /^cbse-g(?:[6-9]|10)$/.test(CUR.grade||'')){
    setCbseDescView('single');
    return;
  }
  if(sec === 'objective' && /^cbse-g(?:[6-9]|10)$/.test(CUR.grade||'')){
    if(typeof setObjViewMode === 'function') setObjViewMode('practice');
    return;
  }
  if(sec === 'pyq' && /^cbse-g(?:[6-9]|10)$/.test(CUR.grade||'')){
    if(typeof setPyqViewMode === 'function') setPyqViewMode('practice');
    return;
  }

  if(typeof isIITFoundation === 'function' && isIITFoundation() &&
     ['iitcomp','iitexamples','iitoth'].includes(sec)){
    setIITRequestedView(true);
    return;
  }

  if(sec === 'desc' && typeof setDescViewMode === 'function') setDescViewMode('practice');
  else if(sec === 'objective' && typeof setObjViewMode === 'function') setObjViewMode('practice');
  else if(sec === 'pyq' && typeof setPyqViewMode === 'function') setPyqViewMode('practice');
}

let p4fQuestionView="single";
function universalSetView(mode){
  p4fQuestionView=mode;
  const single=mode==='single';
  const sec=(CUR&&CUR.section)||'notes';
  if(typeof isCISCECambridge==='function' && isCISCECambridge() && ['desc','objective','runthrough'].includes(sec)){
    cisceSetView(single?'single':'multi');
  }else if(sec==='runthrough' && typeof setCISCERunThroughView==='function'){
    setCISCERunThroughView(single?'single':'multi');
  }else if(typeof isIITFoundation==='function' && isIITFoundation() && ['iitcomp','iitexamples','iitoth'].includes(sec)){
    if(typeof setIITRequestedView==='function') setIITRequestedView(single);
  }else if(sec==='desc' && typeof setCbseDescView==='function' && /^cbse-g/.test(CUR.grade||'')){
    setCbseDescView(single?'single':'multi');
  }else if(sec==='objective' && typeof setObjViewMode==='function'){
    setObjViewMode(single?'practice':'list');
  }else if(sec==='pyq' && typeof setPyqViewMode==='function'){
    setPyqViewMode(single?'practice':'list');
  }else if(sec==='desc' && typeof setDescViewMode==='function'){
    setDescViewMode(single?'practice':'list');
  }else if(typeof setGlobalViewMode==='function' && ['iitcomp','iitexamples','iitoth'].includes(sec)){
    setGlobalViewMode(single?'practice':'list');
  }
  document.getElementById('universalMulti')?.classList.toggle('active',!single);
  document.getElementById('universalSingle')?.classList.toggle('active',single);
}

/* v16: one consistent visual text scale for every board, grade and section.
   CSS zoom scales fixed px/rem, inline styles, MathJax, and dynamically rendered content.
   Do not combine zoom with --qfs/font-size scaling (which double-scaled some panels).
   Panel-level zoom survives content re-renders and tab changes. */
function globalAdjustFont(delta){
  const sec = (window.CUR && CUR.section) || 'notes';
  const panel = document.getElementById('panel-' + sec);
  if (!panel) return;
  const old = Number.parseFloat(panel.dataset.universalScale || '1') || 1;
  const next = Math.max(0.7, Math.min(1.8, Math.round((old + delta) * 100) / 100));
  panel.dataset.universalScale = String(next);
  panel.style.setProperty('zoom', String(next));
  panel.style.removeProperty('font-size');
  panel.style.removeProperty('--qfs');
  panel.dataset.globalFontScale = String(next);
  try { localStorage.setItem('physics4fun:font:'+sec, String(next)); } catch(e) {}
}
/* Restore per-section font scale on page load. */
function restoreUniversalFontScales(){
  document.querySelectorAll('[id^="panel-"]').forEach(panel => {
    const sec = panel.id.substring(6);
    let value = 1;
    try { value = Number.parseFloat(localStorage.getItem('physics4fun:font:'+sec) || '1') || 1; } catch(e) {}
    value = Math.max(0.7, Math.min(1.8, value));
    panel.dataset.universalScale = String(value);
    panel.style.setProperty('zoom', String(value));
    panel.style.removeProperty('font-size');
  });
}
if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', restoreUniversalFontScales);
else restoreUniversalFontScales();

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    const el = document.getElementById('contentWrap') || document.documentElement;
    el.requestFullscreen && el.requestFullscreen();
  } else {
    document.exitFullscreen && document.exitFullscreen();
  }
}
function updateFullscreenBtn() {
  const isFs = !!document.fullscreenElement;
  ['fullscreenBtn','pyqFullscreenBtn','othFullscreenBtn','notesFullscreenBtn'].forEach(id => {
    const btn = document.getElementById(id);
    if (btn) { btn.textContent = isFs ? '🗗' : '⛶'; btn.title = isFs ? 'Exit Fullscreen' : 'Enter Fullscreen'; }
  });
}
document.addEventListener('fullscreenchange',()=>{
  updateFullscreenBtn();
  const btn=document.getElementById('notesFullscreenBtn');
  const panel=document.getElementById('panel-notes');
  if(btn && panel){
    const on=document.fullscreenElement===panel || document.webkitFullscreenElement===panel;
    btn.textContent=on?'⛶':'⛶';
    btn.title=on?'Exit Fullscreen':'Enter Fullscreen';
    btn.setAttribute('aria-label',on?'Exit Fullscreen Notes':'Fullscreen Notes');
  }
  setTimeout(pinNotesHeader,50);
  setTimeout(pinNotesHeader,220);
});

document.addEventListener('webkitfullscreenchange',()=>{
  updateFullscreenBtn();
  setTimeout(pinNotesHeader,50);
  setTimeout(pinNotesHeader,220);
});

window.addEventListener('resize',()=>{ if(document.getElementById('notesStickyHeader')) pinNotesHeader(); });
document.addEventListener('transitionend',(e)=>{
  if(document.getElementById('notesStickyHeader') && (e.target?.classList?.contains('sidebar') || e.target?.classList?.contains('content-wrap'))) {
    pinNotesHeader();
  }
});

/* ══════ THEME ══════ */
function toggleTheme() {
  document.body.classList.toggle('light');
  const btn=document.getElementById('themeBtn'); if(btn) btn.textContent='◐';
}

/* ══════ MOBILE / DESKTOP VIEW TOGGLE ══════ */
let mobileMode = false;
function toggleViewMode() {
  mobileMode = !mobileMode;
  const contentWrap = document.getElementById('contentWrap');
  const sidebar = document.getElementById('sidebar');
  const btn = document.getElementById('viewToggleBtn');
  
  if (mobileMode) {
    // Switch to mobile-optimized layout
    contentWrap.style.maxWidth = '100%';
    contentWrap.style.width = '100%';
    sidebar.classList.add('hide');
    btn.textContent = '🖥️';
    btn.classList.add('toggled');
    btn.title = 'Switch to Desktop View';
    showToast('📱 Mobile Layout - Optimized for small screens');
  } else {
    // Switch to desktop layout
    contentWrap.style.maxWidth = '';
    contentWrap.style.width = '';
    sidebar.classList.remove('hide');
    btn.textContent = '📱';
    btn.classList.remove('toggled');
    btn.title = 'Switch to Mobile Layout';
    showToast('🖥️ Desktop Layout - Full view');
  }
}

/* ══════ TOAST ══════ */
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  clearTimeout(window._tt); window._tt = setTimeout(()=>t.classList.remove('show'),2600);
}

/* ══════ INIT ══════ */
window.addEventListener('DOMContentLoaded', () => {
  const cbseG10 = document.querySelector('[onclick*="\'cbse-g10\'"]');
  if (cbseG10) toggleGrade('cbse-g10', cbseG10);
});

/* Keep dynamically rendered section-local controls hidden. */
document.addEventListener('DOMContentLoaded', function () {
  removeDuplicateSectionControls();
  placeControlsBesideSubsections();
  ensureIITExampleWorksheetControls();
  syncAllCbseSubTabColors();
  applyExactSubsectionUnderlineColors();
  const content = document.getElementById('content');
  if (content) {
    let _contentUiTimer=null;
    new MutationObserver(function () {
      clearTimeout(_contentUiTimer);
      _contentUiTimer=setTimeout(function(){
        removeDuplicateSectionControls();
        placeControlsBesideSubsections();
        ensureIITExampleWorksheetControls();
        syncAllCbseSubTabColors();
        applyExactSubsectionUnderlineColors();
      },40);
    }).observe(content,{childList:true,subtree:true});
  }
});


document.addEventListener('click', function(e){
  const b = e.target.closest && e.target.closest('#tab-iitexamples,#tab-iitoth');
  if(b){
    setTimeout(ensureIITExampleWorksheetControls,0);
  }
});


(function(){
  const bar=document.getElementById('desc-tabbar');
  if(!bar) return;
  const obs=new MutationObserver(()=>{
    if(!isCISCECambridge()) return;
    const all=[...bar.querySelectorAll('.pyq-tab')].filter(x=>x.classList.contains('t-all') || x.textContent.replace(/[^A-Za-z]/g,'').toLowerCase()==='all');
    all.forEach(x=>x.remove());
    const two=bar.querySelector('.t-two'), three=bar.querySelector('.t-three'), cas=bar.querySelector('.t-case');
    if(two && bar.firstElementChild!==two) bar.insertBefore(two,bar.firstElementChild);
    if(three && two && two.nextElementSibling!==three) bar.insertBefore(three,two.nextElementSibling);
    if(cas && three && three.nextElementSibling!==cas) bar.insertBefore(cas,three.nextElementSibling);
  });
  obs.observe(bar,{childList:true,subtree:false});
})();

function p4fWorksheetChoices(q,options,optsHtml){
 const ans=String(q.answer||'').trim(), entries=Object.entries(options), matrix=[...ans.matchAll(/([a-z])\s*[-–—:]\s*([a-z](?:\s*,\s*[a-z])*)/gi)];
 const group=(items,correct,label)=>'<fieldset style="border:0;padding:4px;margin:4px 0" data-correct="'+correct.toUpperCase().replace(/[^A-Z]/g,'')+'"><legend>'+label+'</legend>'+items.map(([k,v])=>'<label style="display:inline-flex;align-items:center;gap:6px;padding:8px;cursor:pointer"><input type="checkbox" value="'+k.toUpperCase()+'" style="width:18px;height:18px;accent-color:#228b22">'+mathify(v)+'</label>').join('')+'</fieldset>';
 const wrap=body=>'<div class="p4f-special" onclick="event.stopPropagation()">'+body+'<button type="button" onclick="p4fCheckWorksheetChoices(this)">Check Answer</button> <button type="button" onclick="this.parentElement.querySelectorAll(\'input\').forEach(x=>x.checked=false);this.parentElement.querySelector(\'.p4f-choice-result\').textContent=\'\'">Reset</button><div class="p4f-choice-result" aria-live="polite"></div></div>';
 if(!entries.length&&matrix.length>1){const keys=[...new Set(matrix.flatMap(m=>m[2].split(',').map(x=>x.trim().toLowerCase())))].sort();return wrap(matrix.map(m=>group(keys.map(k=>[k,k]),m[2],m[1]+')')).join(''))}
 if(entries.length&&/^[A-D](?:\s*,\s*[A-D])+$/i.test(ans))return wrap(group(entries,ans,'Select all correct options'));
 return entries.length?'<div class="options '+optionsLayoutClass(options)+'" data-answer="'+ans+'">'+optsHtml+'</div>':'';
}
function p4fCheckWorksheetChoices(btn){const box=btn.closest('.p4f-special'),groups=[...box.querySelectorAll('fieldset')];const count=groups.filter(g=>[...g.querySelectorAll('input:checked')].map(x=>x.value).sort().join('')===g.dataset.correct.split('').sort().join('')).length;const result=box.querySelector('.p4f-choice-result');result.textContent=count===groups.length?'Correct!':groups.length===1?'Try again.':count+'/'+groups.length+' rows correct. Try again.';result.style.color=count===groups.length?'#228b22':'#b45309';}
