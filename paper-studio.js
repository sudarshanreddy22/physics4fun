window.createPaperStudio = (account,services={}) => {
  const root=document.createElement('div');
  root.innerHTML=`
<section id="paperStudio">
<style>
#paperStudio{--ps-violet:#6c36c8;--ps-ink:#29203d;--ps-soft:#f5f0ff;--ps-line:#e3d9f6;color:var(--ps-ink);background:#fff;border:1px solid var(--ps-line);border-radius:18px;padding:15px;margin:12px 0;font:14px/1.45 system-ui;text-align:left}
#paperStudio *{box-sizing:border-box}
#paperStudio [hidden]{display:none!important}
#paperStudio summary{cursor:pointer;font-weight:750;color:#5b2ca4}
#paperStudio .ps-board{display:flex;flex-wrap:wrap;gap:7px;margin:14px 0 8px}
#paperStudio .ps-board button{flex:1;min-width:max-content;white-space:nowrap;border:1px solid var(--ps-line);background:#faf8ff;color:#5d477b;margin:0}
#paperStudio .ps-board button[aria-pressed="true"]{color:#fff;background:var(--ps-violet);border-color:var(--ps-violet)}
#paperStudio .ps-mode{display:block;color:#66459a;font-size:12px;margin:0 0 12px;line-height:1.35}
#paperStudio .ps-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(155px,100%),1fr));gap:9px;margin:10px 0}
#paperStudio .ps-wide{grid-column:1/-1}
#paperStudio .ps-topic-pair{grid-column:1/-1;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:9px}
#paperStudio .p4f-math{display:inline-block;max-width:100%;overflow-x:auto;vertical-align:middle;overflow-y:hidden;white-space:normal}
#paperStudio .p4f-math math{font-size:1.06em;line-height:normal}
#paperStudio .p4f-math-display{display:block;text-align:left;margin:5px 0;max-width:100%;overflow:auto}
#paperStudio label{display:flex;flex-direction:column;gap:4px;color:#51446b;font-size:12px;font-weight:650;min-width:0}
#paperStudio :is(select,input,textarea){display:block;box-sizing:border-box;width:100%;min-width:0;border:1px solid #dcd4eb;border-radius:9px;padding:8px 9px;background:#fff;color:#251d35;font:500 14px/1.3 system-ui}
#paperStudio :is(select,input,textarea):focus{outline:2px solid #bda3f2;outline-offset:1px}
#paperStudio textarea{resize:vertical;min-height:72px;white-space:pre-wrap}
#paperStudio button{cursor:pointer;width:auto;min-height:34px;background:#f1eaff;color:#562898;border:0;border-radius:9px;font:650 13px/1.25 system-ui;padding:8px 12px;margin:3px 3px 3px 0;text-align:center}
#paperStudio button.primary{background:var(--ps-violet);color:white;padding:10px 15px}
#paperStudio button:disabled{cursor:not-allowed;opacity:.5}
#paperStudio .ps-totals{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 0}
#paperStudio .ps-stat{padding:12px;border-radius:12px;background:var(--ps-soft);border:1px solid #e9dffc;display:flex;align-items:center;justify-content:space-between;gap:6px}
#paperStudio .ps-stat span{color:#67499a;font-size:12px;font-weight:650}
#paperStudio .ps-stat strong{font:800 24px/1 system-ui;color:#6330bd;font-variant-numeric:tabular-nums}
#paperStudio .ps-stat.ps-over{background:#fff2ea;border-color:#f2c49c}
#paperStudio .ps-panel{border:1px solid var(--ps-line);border-radius:12px;padding:12px;margin:10px 0;background:#fff}
#paperStudio .ps-panel-title{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin:0 0 9px;color:#42256f}
#paperStudio .ps-panel-title strong{font-size:15px}
#paperStudio .ps-section-number{font-weight:750;color:#6c36c8;font-size:12px;background:#f3edff;padding:4px 8px;border-radius:6px}
#paperStudio .ps-row{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(65px,.75fr) minmax(65px,.75fr) minmax(58px,.6fr);gap:8px;align-items:end;padding:7px 0}
#paperStudio .ps-row>strong{font-size:13px;align-self:center;color:#46365c}
#paperStudio .ps-subtotal{align-self:end;text-align:right;color:#6634ba;font-size:13px;font-weight:750;padding:8px 0;white-space:nowrap}
#paperStudio .ps-descriptive-title{display:flex;gap:10px;align-items:center;justify-content:space-between;margin:12px 0 6px}
#paperStudio .ps-descriptive-title label{width:112px}
#paperStudio .ps-section-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px}
#paperStudio .ps-section-grid .ps-row{grid-column:1/-1;grid-template-columns:1fr 1fr auto;padding:0}
#paperStudio .ps-actions{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0 8px}
#paperStudio .ps-actions button{flex:1;margin:0}
#paperStudio .ps-muted{font-size:12px;color:#796b8e;margin:6px 0;line-height:1.45}
#paperStudio .ps-extra{border-top:1px solid var(--ps-line);padding-top:8px;margin-top:8px}
#paperStudio article{border:1px solid var(--ps-line);border-radius:11px;margin:8px 0;padding:11px}
#paperStudio article label{margin-top:7px}
#paperStudio .ps-draft-header{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-top:16px}
#paperStudio .ps-draft-header h3{margin:0;color:#5b2ca4;font-size:17px}
#paperStudio .ps-group{margin:14px 0 5px;padding:7px 10px;background:var(--ps-soft);border-radius:8px;color:#57289f;font-weight:750}
#paperStudio output{display:block;color:#5b3296;font-weight:650;margin:8px 0;overflow-wrap:anywhere}
#paperStudio output:empty{display:none}
#paperStudio fieldset{border:0;min-width:0;padding:0;margin:0}
#paperStudio fieldset:disabled{opacity:.65}
@media(max-width:480px){#paperStudio{padding:11px;border-radius:13px}#paperStudio .ps-grid{grid-template-columns:repeat(2,minmax(0,1fr))}#paperStudio .ps-row{grid-template-columns:minmax(0,1fr) 64px 64px 52px;gap:5px}#paperStudio .ps-row>strong{font-size:12px}#paperStudio .ps-row input{padding:7px 5px}#paperStudio .ps-panel{padding:9px}#paperStudio .ps-board button{font-size:12px;padding:7px 9px}#paperStudio .ps-stat{padding:9px}#paperStudio .ps-stat strong{font-size:21px}}
/* Dashboard themes apply wide button rules; explicitly scope the compact controls. */
html body #paperStudio#paperStudio button{box-sizing:border-box!important;display:inline-flex!important;flex-direction:row!important;align-items:center!important;justify-content:center!important;gap:5px!important;width:auto!important;min-width:0!important;max-width:100%!important;min-height:32px!important;height:auto!important;padding:6px 10px!important;margin:0!important;border:1px solid #e2d8f4!important;border-radius:9px!important;background:#f3eeff!important;color:#5826ab!important;font:650 12px/1.15 system-ui!important;letter-spacing:normal!important;text-align:center!important;white-space:normal!important;box-shadow:none!important;letter-spacing:0!important}
html body #paperStudio#paperStudio button.primary,html body #paperStudio#paperStudio .ps-board button[aria-pressed="true"]{background:linear-gradient(140deg,#8a55e5,#612abb)!important;color:white!important;border-color:#713bcc!important}
html body #paperStudio#paperStudio button:disabled{opacity:.45!important;cursor:not-allowed!important}
html body #paperStudio#paperStudio .ps-board button{flex:1 1 auto!important;min-width:max-content!important;white-space:nowrap!important;padding:6px 9px!important}
html body #paperStudio#paperStudio .ps-actions button{flex:1 1 auto!important;min-height:34px!important}
html body #paperStudio#paperStudio .ps-draft-header{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:5px!important;margin:14px 0 4px!important;flex-wrap:wrap!important}
html body #paperStudio#paperStudio .ps-draft-header h3{font:750 16px/1.2 system-ui!important;margin:0!important;color:#4b1d95!important}
html body #paperStudio#paperStudio .ps-draft-count{color:#6130b7!important;font:750 12px/1.2 system-ui!important;background:#f1e9ff;padding:5px 8px;border-radius:8px;white-space:nowrap}
html body #paperStudio#paperStudio .ps-export-bar{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1fr) minmax(0,1.3fr) 34px;gap:5px!important;margin:7px 0!important;align-items:center!important}
html body #paperStudio#paperStudio .ps-export-bar button{display:inline-flex!important;width:100%!important;min-height:34px!important;height:34px!important;padding:4px 6px!important;white-space:nowrap!important;font-size:11px!important}
html body #paperStudio#paperStudio button.ps-file-pdf{background:#fcecf2!important;color:#a22654!important;border-color:#f3d6e0!important}
html body #paperStudio#paperStudio button.ps-file-docx{background:#eee9ff!important;color:#5533a6!important;border-color:#dcd0fa!important}
html body #paperStudio#paperStudio button.ps-share{background:#e8f9ef!important;color:#11653c!important;border-color:#c5ecd4!important}
html body #paperStudio#paperStudio button.ps-save{background:#f2eafe!important;color:#6334b5!important}
html body #paperStudio#paperStudio .ps-file-controls{display:flex!important;gap:6px!important;align-items:center!important;justify-content:space-between!important;margin:6px 0}
html body #paperStudio#paperStudio .ps-file-controls select{width:auto!important;min-width:0!important;max-width:100%!important;flex:1!important;min-height:32px!important;height:32px!important;padding:4px 7px!important;font:600 12px/1.2 system-ui!important;border-radius:8px!important}
html body #paperStudio#paperStudio .ps-file-controls>span{color:#6c5e80;font-size:11px;font-weight:650;white-space:nowrap}
html body #paperStudio#paperStudio .ps-share-menu{display:flex!important;align-items:center!important;gap:5px!important;flex-wrap:wrap!important;padding:7px 8px!important;background:#f5f9f7!important;border:1px solid #d0e9da!important;border-radius:9px!important;margin-bottom:7px!important}
html body #paperStudio#paperStudio .ps-share-menu[hidden]{display:none!important}
html body #paperStudio#paperStudio .ps-share-menu button{min-height:32px!important}
html body #paperStudio#paperStudio .ps-group{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:6px!important;margin:12px 0 4px!important;padding:7px 9px!important;background:#eee6ff!important;border:0!important;border-radius:8px!important;color:#5426a0!important;font:750 13px/1.25 system-ui!important}
html body #paperStudio#paperStudio .ps-section-count{font:650 11px/1.1 system-ui!important;white-space:nowrap;color:#6e47b1}
html body #paperStudio#paperStudio #ps-draft article.ps-question-card{display:block!important;box-sizing:border-box!important;padding:9px!important;margin:5px 0!important;border:1px solid #e5ddef!important;border-radius:12px!important;background:#fff!important;box-shadow:none!important;overflow:visible!important}
html body #paperStudio#paperStudio .ps-question-head{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:6px!important;margin-bottom:6px!important;min-width:0!important}
html body #paperStudio#paperStudio .ps-question-id{display:flex!important;align-items:center!important;gap:6px!important;min-width:0!important;flex:1 1 auto!important}
html body #paperStudio#paperStudio .ps-q-number{display:inline-grid!important;place-items:center!important;width:25px!important;height:25px!important;flex:0 0 25px!important;border-radius:50%!important;background:#864fe0!important;color:white!important;font:750 12px/1 system-ui!important}
html body #paperStudio#paperStudio .ps-q-type{white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;font:650 11px/1.2 system-ui!important;color:#625178!important}
html body #paperStudio#paperStudio .ps-q-marks{white-space:nowrap!important;color:#6334b5!important;background:#f2eafe!important;padding:3px 6px!important;border-radius:5px!important;font:700 11px/1.1 system-ui!important}
html body #paperStudio#paperStudio .ps-q-actions{display:inline-flex!important;align-items:center!important;justify-content:flex-end!important;gap:4px!important;flex:0 0 auto!important}
html body #paperStudio#paperStudio button.ps-icon-btn{display:inline-flex!important;align-items:center!important;justify-content:center!important;width:30px!important;min-width:30px!important;max-width:30px!important;height:30px!important;min-height:30px!important;padding:0!important;margin:0!important;border-radius:8px!important;border:0!important;flex:0 0 30px!important;background:#f1e9ff!important;color:#6934bd!important;box-shadow:none!important}
html body #paperStudio#paperStudio button.ps-remove{color:#a23d69!important;background:#faedf4!important}
html body #paperStudio#paperStudio button.ps-icon-btn:hover{filter:brightness(.94)}
html body #paperStudio#paperStudio .ps-control-icon{width:16px!important;height:16px!important;min-width:16px!important;flex-shrink:0!important;display:block!important;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
html body #paperStudio#paperStudio .ps-readable{font:500 14px/1.52 system-ui!important;white-space:pre-wrap!important;overflow-wrap:anywhere!important;color:#241c34!important;margin:2px 0 7px!important;display:block!important;max-height:none!important;height:auto!important}
html body #paperStudio#paperStudio .ps-solution{border-top:1px solid #eee8f5!important;margin:6px 0 0!important;padding:5px 0 0!important}
html body #paperStudio#paperStudio .ps-solution summary{font:650 12px/1.2 system-ui!important;color:#6734b5!important;cursor:pointer!important;padding:4px 0!important;list-style:none!important;display:flex!important;align-items:center!important;gap:7px!important}
html body #paperStudio#paperStudio .ps-solution summary::-webkit-details-marker{display:none!important}
html body #paperStudio#paperStudio .ps-solution summary::after{content:'⌄';margin-left:auto}
html body #paperStudio#paperStudio .ps-solution[open] summary::after{content:'⌃'}
html body #paperStudio#paperStudio .ps-answer-line{font:650 12px/1.45 system-ui!important;color:#5e2eab!important;background:#f6f1ff!important;padding:6px 8px!important;border-radius:7px!important;margin:5px 0!important;overflow-wrap:anywhere!important;white-space:pre-wrap!important}
html body #paperStudio#paperStudio .ps-editors{border-top:1px solid #e9ddf5!important;padding-top:5px!important;margin-top:6px!important}
html body #paperStudio#paperStudio .ps-editors label{font:650 11px/1.2 system-ui!important;color:#6c5885!important;margin:6px 0 3px!important}
html body #paperStudio#paperStudio .ps-editors textarea{display:block!important;width:100%!important;min-height:36px!important;max-height:none!important;resize:none!important;overflow:hidden!important;font:500 14px/1.45 system-ui!important;padding:7px 8px!important;border:1px solid #d9c9ee!important;border-radius:7px!important}
html body #paperStudio#paperStudio #ps-draft{scroll-margin-top:calc(var(--p4f-title-height,56px) + 52px)}
html body #paperStudio#paperStudio .ps-export-notice{font:600 11px/1.3 system-ui!important;color:#5b3499!important;margin:4px 0!important}
html body #paperStudio#paperStudio .ps-draft-meta{font:500 11px/1.4 system-ui!important;margin:3px 0!important;color:#796e8d!important}
html body #paperStudio#paperStudio button:focus-visible{outline:2px solid #ac8bef!important;outline-offset:2px!important}
@media(max-width:380px){html body #paperStudio#paperStudio button.ps-icon-btn{width:28px!important;min-width:28px!important;max-width:28px!important;height:28px!important;min-height:28px!important;flex-basis:28px!important}html body #paperStudio#paperStudio .ps-q-actions{gap:3px!important}html body #paperStudio#paperStudio .ps-q-type{font-size:10px!important}html body #paperStudio#paperStudio .ps-export-bar{gap:4px!important;grid-template-columns:1fr 1fr 1.35fr 30px}html body #paperStudio#paperStudio .ps-export-bar button{font-size:10px!important;padding:4px!important}}
html body #paperStudio#paperStudio [hidden]{display:none!important}
html body #paperStudio#paperStudio .ps-regenerating .ps-refresh .ps-control-icon{animation:ps-spin .85s linear infinite}
@keyframes ps-spin{to{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){html body #paperStudio#paperStudio .ps-regenerating .ps-refresh .ps-control-icon{animation:none}}
html body #paperStudio#paperStudio .ps-question-line{display:grid!important;grid-template-columns:25px minmax(0,1fr);align-items:start;gap:8px;min-width:0}
html body #paperStudio#paperStudio .ps-question-content{min-width:0!important}
html body #paperStudio#paperStudio .ps-question-line>.ps-q-number{margin-top:2px}
html body #paperStudio#paperStudio .ps-question-content>.ps-readable{margin:0!important}
html body #paperStudio#paperStudio .ps-q-actions{display:flex!important;justify-content:flex-end!important;margin-top:5px}
html body #paperStudio#paperStudio .ps-section-count{white-space:normal;text-align:right}
html body #paperStudio#paperStudio .ps-editors{border-top:0!important;margin:0!important;padding:0!important}
html body #paperStudio#paperStudio .ps-math-field{border-bottom:1px solid #e9ddf5;padding:7px 0}
html body #paperStudio#paperStudio .ps-field-title{font:750 12px system-ui;color:#5b2ca4;display:block;margin-bottom:4px}
html body #paperStudio#paperStudio .ps-edit-preview{white-space:pre-wrap;overflow-wrap:anywhere;min-width:0;background:#faf7ff;border:1px solid #e4d9f7;border-radius:8px;padding:8px;font:500 14px/1.5 system-ui;color:#241c34}
html body #paperStudio#paperStudio .p4f-math-editable{cursor:pointer;border-radius:3px}
html body #paperStudio#paperStudio .p4f-math-editable:focus-visible,html body #paperStudio#paperStudio .p4f-math-editable:hover{outline:1px dashed #8a55e5;background:#f2eafe}
html body #paperStudio#paperStudio .ps-equation-panel{border:1px solid #cbb7f0;border-radius:9px;background:#f7f3ff;padding:8px;margin-top:6px}
html body #paperStudio#paperStudio .ps-math-tools{display:flex;align-items:center;flex-wrap:wrap;gap:4px;margin:5px 0}
html body #paperStudio#paperStudio .ps-math-tools button{min-width:30px!important}
html body #paperStudio#paperStudio button.ps-insert-equation{margin-top:5px!important}
#paperStudio #ps-progress{font-size:12px;line-height:1.4}
 
html body #paperStudio#paperStudio .ps-grade-picks{display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px;align-items:center}
html body #paperStudio#paperStudio .ps-grade-picks label{position:relative;display:grid!important;place-items:center;gap:0!important;padding:0!important;background:transparent!important;border:0!important}
html body #paperStudio#paperStudio .ps-grade-picks input{position:absolute!important;opacity:0;width:100%!important;height:100%!important;margin:0!important;cursor:pointer}
html body #paperStudio#paperStudio .ps-grade-picks label span{display:grid;place-items:center;width:30px;height:30px;border:1px solid #8b5cf6;border-radius:50%;color:#6d28d9;font-weight:750}
html body #paperStudio#paperStudio .ps-grade-picks input:checked+span{background:#7540cc;color:white}
html body #paperStudio#paperStudio .ps-grade-picks input:focus-visible+span{outline:2px solid #a78bfa;outline-offset:2px}
html body #paperStudio#paperStudio .ps-grade-picks details{grid-column:span 3;margin:0!important}
html body #paperStudio#paperStudio .ps-reference{display:block!important;padding:8px!important}
html body #paperStudio#paperStudio .ps-reference-inline{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px;align-items:center}
html body #paperStudio#paperStudio .ps-upload{min-height:34px!important;padding:5px!important;display:flex!important;flex-direction:row!important;align-items:center!important;justify-content:center!important}
html body #paperStudio#paperStudio .ps-upload small{display:none!important}
html body #paperStudio#paperStudio .ps-reference-actions{margin:3px 0!important}
html body #paperStudio#paperStudio .ps-radios label{min-height:25px!important;padding:3px 5px!important;gap:3px!important}
html body #paperStudio#paperStudio .ps-form-row{padding-block:4px!important}
html body #paperStudio#paperStudio .ps-form{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:4px!important}
html body #paperStudio#paperStudio .ps-full{grid-column:1/-1!important}
html body #paperStudio#paperStudio #ps-question-stat,html body #paperStudio#paperStudio .ps-marks-row{display:flex!important;flex-direction:row!important;align-items:center!important;gap:5px!important;flex-wrap:wrap}
html body #paperStudio#paperStudio #ps-total-count{width:60px!important}
html body #paperStudio#paperStudio .ps-panel,html body #paperStudio#paperStudio .ps-section-card{padding:6px!important;margin-block:4px!important}
html body #paperStudio#paperStudio .ps-section-grid{gap:4px!important}
html body #paperStudio#paperStudio .ps-pattern-row{padding:4px!important}

html body #paperStudio#paperStudio .ps-form{grid-template-columns:minmax(0,1fr)!important;gap:0!important}
html body #paperStudio#paperStudio .ps-form .ps-form-row,html body #paperStudio#paperStudio .ps-pattern-row{display:grid!important;grid-template-columns:92px minmax(0,1fr)!important;align-items:center!important;gap:7px!important;min-width:0!important;padding:4px 0!important}
html body #paperStudio#paperStudio .ps-form-row[hidden]{display:none!important}
html body #paperStudio#paperStudio .ps-form-row>.ps-row-label{margin:0!important;align-self:center!important;text-align:left!important}
html body #paperStudio#paperStudio .ps-form-row :is(input:not([type=radio]),select){min-height:30px!important;padding:4px 7px!important}
html body #paperStudio#paperStudio .ps-form .ps-radios{display:flex!important;flex-wrap:wrap!important;gap:3px!important;align-items:center!important}
html body #paperStudio#paperStudio .ps-form .ps-radios label{white-space:nowrap!important;font-size:11px!important;min-height:24px!important;padding:2px 4px!important}
html body #paperStudio#paperStudio .ps-form .ps-grade-picks{max-width:245px}
html body #paperStudio#paperStudio .ps-section-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;align-items:end!important}
html body #paperStudio#paperStudio .ps-section-grid .ps-descriptive-fields{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:5px!important}
html body #paperStudio#paperStudio .ps-section-grid label{gap:2px!important}
html body #paperStudio#paperStudio .ps-section-grid :is(input,select){min-height:30px!important;height:30px!important;padding:4px 6px!important}
html body #paperStudio#paperStudio .ps-panel-title{margin-bottom:3px!important}
html body #paperStudio#paperStudio .ps-totals-inline{display:grid;grid-template-columns:1.15fr 1fr;gap:8px;align-items:center}
html body #paperStudio#paperStudio .ps-totals-inline .ps-form-row{display:flex!important;flex-wrap:nowrap!important;gap:5px!important;justify-content:space-between!important}
html body #paperStudio#paperStudio .ps-totals-inline .ps-row-label{font-size:11px!important;white-space:normal!important}

/* Shared compact field rhythm; override older dashboard form rules. */
html body #paperStudio#paperStudio{--ps-field-h:30px;--ps-label-w:88px;--ps-gap:6px}
html body #paperStudio#paperStudio .ps-form .ps-form-row,html body #paperStudio#paperStudio .ps-pattern-row{grid-template-columns:var(--ps-label-w) minmax(0,1fr)!important;column-gap:var(--ps-gap)!important;padding:3px 0!important;align-items:center!important}
html body #paperStudio#paperStudio .ps-form .ps-form-row>*{min-width:0!important;margin:0!important}
html body #paperStudio#paperStudio .ps-form .ps-grade-picks{grid-template-columns:repeat(5,26px)!important;gap:5px!important;justify-content:start!important}
html body #paperStudio#paperStudio .ps-grade-picks label span{width:24px!important;height:24px!important;box-sizing:border-box!important;font-size:11px!important}
html body #paperStudio#paperStudio .ps-grade-picks label{width:26px!important;height:26px!important;min-height:0!important}
html body #paperStudio#paperStudio .ps-grade-picks details .ps-grade-picks{grid-template-columns:repeat(5,24px)!important}
html body #paperStudio#paperStudio .ps-form :is(input:not([type=radio]),select),html body #paperStudio#paperStudio .ps-descriptive-card :is(input,select){height:var(--ps-field-h)!important;min-height:var(--ps-field-h)!important;padding:4px 6px!important;font-size:12px!important;box-sizing:border-box!important}
html body #paperStudio#paperStudio .ps-descriptive-card{padding:6px!important;margin:4px 0!important}
html body #paperStudio#paperStudio .ps-descriptive-card .ps-section-grid{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:5px!important;align-items:end!important}
html body #paperStudio#paperStudio .ps-descriptive-card .ps-section-grid>label{display:grid!important;grid-template-columns:32px minmax(0,1fr)!important;align-items:center!important;gap:3px!important;margin:0!important;font-size:10px!important}
html body #paperStudio#paperStudio .ps-descriptive-card .ps-descriptive-fields{display:grid!important;grid-column:1/-1!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:5px!important;margin:0!important;padding:0!important}
html body #paperStudio#paperStudio .ps-descriptive-fields>label{display:flex!important;flex-direction:column!important;gap:2px!important;margin:0!important;font-size:10px!important}
html body #paperStudio#paperStudio .ps-descriptive-card .ps-panel-title{margin:0 0 4px!important;min-height:22px!important}
html body #paperStudio#paperStudio .ps-radios input[type=radio]{width:13px!important;height:13px!important;min-width:13px!important;margin:0!important;accent-color:#7540cc}
html body #paperStudio#paperStudio .ps-grade-picks input[type=radio]{width:100%!important;height:100%!important}
html body #paperStudio#paperStudio .ps-radios label{min-height:23px!important;padding:2px 4px!important;gap:3px!important}

html body #paperStudio#paperStudio .ps-desc-table-wrap{width:100%;overflow-x:auto;margin:4px 0}
html body #paperStudio#paperStudio .ps-desc-table{width:100%;min-width:280px;table-layout:fixed;border-collapse:collapse;font-size:11px}
html body #paperStudio#paperStudio .ps-desc-table :is(th,td){padding:4px 2px!important;text-align:center;vertical-align:middle;border-bottom:1px solid var(--ps-line)}
html body #paperStudio#paperStudio .ps-desc-table th{font-size:10px;color:#6330bd;background:var(--ps-soft);white-space:nowrap}
html body #paperStudio#paperStudio .ps-desc-table th:nth-child(1){width:8%}
html body #paperStudio#paperStudio .ps-desc-table th:nth-child(2){width:36%}
html body #paperStudio#paperStudio .ps-desc-table th:nth-child(3),html body #paperStudio#paperStudio .ps-desc-table th:nth-child(4),html body #paperStudio#paperStudio .ps-desc-table th:nth-child(5){width:14%}
html body #paperStudio#paperStudio .ps-desc-table th:nth-child(6){width:14%}
html body #paperStudio#paperStudio .ps-desc-table :is(input,select){width:100%!important;min-width:0!important;height:28px!important;min-height:28px!important;padding:3px 2px!important;font-size:11px!important;margin:0!important;box-sizing:border-box!important}
html body #paperStudio#paperStudio .ps-desc-names input{margin-bottom:3px!important}
html body #paperStudio#paperStudio .ps-desc-table .ps-section-number{padding:3px!important;font-size:11px!important}
html body #paperStudio#paperStudio .ps-desc-marks{margin:0!important;color:#6330bd;font-weight:750;font-size:12px}
html body #paperStudio#paperStudio [hidden]{display:none!important}
html body #paperStudio#paperStudio :is(.ps-choice-labels,.ps-radios) label:has(input:is([name=optionStyle],[name=subpartStyle],[name=examType])){position:relative;padding:0!important;border:0!important;background:transparent!important;min-height:0!important}
html body #paperStudio#paperStudio input:is([name=optionStyle],[name=subpartStyle],[name=examType]){position:absolute!important;opacity:0;width:100%!important;height:100%!important;cursor:pointer}
html body #paperStudio#paperStudio input:is([name=optionStyle],[name=subpartStyle],[name=examType])+span{display:block;border:1px solid #9463df;border-radius:5px;padding:4px 6px;color:#7540cc;font-size:11px}
html body #paperStudio#paperStudio input:is([name=optionStyle],[name=subpartStyle],[name=examType]):checked+span{background:#7540cc;color:white}
html body #paperStudio#paperStudio input:is([name=optionStyle],[name=subpartStyle],[name=examType]):focus-visible+span{outline:2px solid #a78bfa}
html body #paperStudio#paperStudio .ps-exam-types{display:flex!important;gap:4px!important;flex-wrap:wrap}
html body #paperStudio#paperStudio .ps-times-cell{position:relative;padding-right:12px!important}
html body #paperStudio#paperStudio .ps-times-cell::after{content:'×';position:absolute;right:0;top:50%;transform:translateY(-50%)}
html body #paperStudio#paperStudio .ps-equals-cell::before{content:'= ';color:inherit}
html body #paperStudio#paperStudio .ps-settings-summary{display:flex!important;align-items:center;gap:6px;color:#7540cc;cursor:pointer}
html body #paperStudio#paperStudio .ps-totals-inline{display:block!important}
html body #paperStudio#paperStudio .ps-totals-inline .ps-form-row{display:grid!important;grid-template-columns:var(--ps-label-w) minmax(0,1fr)!important;gap:var(--ps-gap)!important;align-items:center!important}
html body #paperStudio#paperStudio #ps-total-count{width:100%!important}
html body #paperStudio#paperStudio .ps-desc-table{min-width:300px}
html body #paperStudio#paperStudio .ps-desc-table th:nth-child(1){width:9%}
html body #paperStudio#paperStudio .ps-desc-table th:nth-child(2){width:29%}
html body #paperStudio#paperStudio .ps-desc-table th:nth-child(3){width:12%}
html body #paperStudio#paperStudio .ps-desc-table th:nth-child(4){width:16%}
html body #paperStudio#paperStudio .ps-desc-table th:nth-child(5),html body #paperStudio#paperStudio .ps-desc-table th:nth-child(7){width:4%}
html body #paperStudio#paperStudio .ps-desc-table th:nth-child(6){width:15%}
html body #paperStudio#paperStudio .ps-desc-table th:nth-child(8){width:11%}
html body #paperStudio#paperStudio .ps-desc-table th{font-size:9px!important}
html body #paperStudio#paperStudio .ps-library-card{padding:8px!important;min-width:0!important}
html body #paperStudio#paperStudio .ps-lib-title{min-width:0!important;gap:5px!important}
html body #paperStudio#paperStudio .ps-lib-title h4{min-width:0!important;overflow-wrap:anywhere;font-size:13px!important;margin:0!important}
html body #paperStudio#paperStudio .ps-lib-meta{white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;display:block!important;max-width:100%!important;font-size:10px!important;margin:2px 0!important}
html body #paperStudio#paperStudio .ps-lib-date{font-size:10px!important}
html body #paperStudio#paperStudio .ps-lib-options{display:grid!important;grid-template-columns:minmax(0,1fr) auto!important;gap:6px!important;align-items:center!important}
html body #paperStudio#paperStudio .ps-lib-formats{display:flex!important;gap:4px!important;align-items:center!important}
html body #paperStudio#paperStudio .ps-lib-formats .ps-format-pick{display:flex!important;align-items:center!important;gap:3px!important;padding:3px 5px!important;border:1px solid #d9c9ee!important;border-radius:6px!important;background:transparent!important;color:inherit!important;min-height:30px!important;font-size:10px!important}
html body #paperStudio#paperStudio .ps-lib-formats .ps-format-pick[aria-pressed=true]{border-color:#7540cc!important;background:#ede4ff!important;color:#5426a0!important;box-shadow:inset 0 0 0 1px #7540cc}
html body #paperStudio#paperStudio .ps-lib-formats .ps-control-icon{width:20px!important;height:20px!important}
html body #paperStudio#paperStudio .ps-lib-actions{display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr))!important;gap:3px!important}
html body #paperStudio#paperStudio .ps-lib-actions .ps-tool{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:2px!important;padding:4px 1px!important;font-size:9px!important;min-width:0!important;min-height:38px!important}
html body #paperStudio#paperStudio .ps-lib-actions .ps-control-icon{width:20px!important;height:20px!important}
html body #paperStudio#paperStudio .ps-desc-table th:nth-child(1){width:15%}
html body #paperStudio#paperStudio .ps-desc-table th:nth-child(2){width:17%}
html body #paperStudio#paperStudio .ps-desc-table th:nth-child(3){width:22%}
html body #paperStudio#paperStudio .ps-desc-table th:nth-child(4),html body #paperStudio#paperStudio .ps-desc-table th:nth-child(6){width:6%}
html body #paperStudio#paperStudio .ps-desc-table th:nth-child(5){width:20%}
html body #paperStudio#paperStudio .ps-desc-table th:nth-child(7){width:14%}
html body #paperStudio#paperStudio .ps-desc-table th:nth-child(8){width:auto}
html body #paperStudio#paperStudio .p4f-math{display:inline-block;vertical-align:middle;max-width:100%;font-size:1.12em;line-height:normal;white-space:normal}
html body #paperStudio#paperStudio .p4f-math math{font-family:"Cambria Math","STIX Two Math",math,serif;font-size:1em}
html body #paperStudio#paperStudio .p4f-math-display{display:block;overflow-x:auto;text-align:center;margin:5px 0;padding:2px 0}
html body #paperStudio#paperStudio .ps-readable{line-height:1.65!important;overflow-wrap:break-word!important}
</style>
<fieldset>
<div id="ps-create-view">
<div class="ps-quota"><div class="ps-quota-main"><span>Daily AI requests</span><strong id="ps-quota-count" role="status">— / 20 left</strong><button type="button" id="ps-quota-refresh" aria-label="Refresh available requests" title="Refresh usage">↻</button></div><small id="ps-quota-detail">Checking usage…</small></div>
<section class="ps-drive-panel" id="ps-drive-panel" aria-labelledby="ps-drive-title">
<div class="ps-drive-head"><span class="ps-drive-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26"><path fill="#34a853" d="M8 2L0 16l4 7 8-14z"/><path fill="#fbbc04" d="M8 2h8l8 14h-8z"/><path fill="#4285f4" d="M4 23h16l4-7H8z"/></svg></span><div><h3 id="ps-drive-title">Google Drive</h3></div><span id="ps-drive-state" role="status" data-phase="checking">Checking…</span></div>
<div id="ps-drive-connected" hidden><div class="ps-drive-info"><strong id="ps-drive-account"></strong></div><div class="ps-drive-info"><span>Folder</span><strong id="ps-drive-folder">Not selected</strong></div></div>
<div class="ps-drive-actions"><button type="button" id="ps-drive-connect" aria-label="Connect Google Drive">Connect</button><button type="button" id="ps-drive-choose" hidden>Choose folder</button><button type="button" id="ps-drive-disconnect" hidden>Disconnect</button><button type="button" id="ps-drive-retry" hidden>Check setup</button></div>
<output id="ps-drive-message" aria-live="polite"></output><a id="ps-drive-last-file" target="_blank" rel="noopener noreferrer" hidden>Open last saved file</a>
</section>
<div class="ps-builder">
<div class="ps-form">
<div class="ps-form-row ps-full"><span class="ps-row-label" id="ps-kind-label">Paper type</span><div class="ps-radios" role="radiogroup" aria-labelledby="ps-kind-label"><label><input type="radio" name="kind" value="Question paper" checked>Question paper</label><label><input type="radio" name="kind" value="Worksheet">Worksheet</label></div></div>
<div class="ps-form-row ps-full"><span class="ps-row-label" id="ps-board-label">Board</span><div class="ps-radios" role="radiogroup" aria-labelledby="ps-board-label"><label><input type="radio" name="board" data-board="CBSE" value="CBSE" checked>CBSE</label><label><input type="radio" name="board" data-board="IIT Foundation" value="IIT Foundation">IIT Foundation</label><label><input type="radio" name="board" data-board="ICSE" value="ICSE">ICSE</label><label><input type="radio" name="board" data-board="State Board" value="State Board">State Board</label></div></div>
<div class="ps-form-row ps-full ps-grade-row"><span class="ps-row-label" id="ps-grade-label">Class</span><div class="ps-grade-picks" role="radiogroup" aria-labelledby="ps-grade-label"><label><input type="radio" name="grade" value="6"><span>6</span></label><label><input type="radio" name="grade" value="7"><span>7</span></label><label><input type="radio" name="grade" value="8"><span>8</span></label><label><input type="radio" name="grade" value="9" checked><span>9</span></label><label><input type="radio" name="grade" value="10"><span>10</span></label><label><input type="radio" name="grade" value="11"><span>11</span></label><label><input type="radio" name="grade" value="12"><span>12</span></label><details class="ps-extra"><summary>1–5</summary><div class="ps-grade-picks"><label><input type="radio" name="grade" value="1"><span>1</span></label><label><input type="radio" name="grade" value="2"><span>2</span></label><label><input type="radio" name="grade" value="3"><span>3</span></label><label><input type="radio" name="grade" value="4"><span>4</span></label><label><input type="radio" name="grade" value="5"><span>5</span></label></div></details></div></div>
<label class="ps-form-row"><span class="ps-row-label">Subject</span><input name="subject" value="Physics" required maxlength="60"></label>
<div class="ps-form-row ps-full"><span class="ps-row-label" id="ps-exam-label">Exam name</span><div class="ps-exam-controls"><select id="ps-exam-preset" aria-labelledby="ps-exam-label"></select><input name="exam" aria-label="Custom exam name" maxlength="80" required hidden></div></div>
<details class="ps-extra ps-full"><summary class="ps-settings-summary"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/><circle cx="8" cy="6" r="2" fill="white"/><circle cx="16" cy="12" r="2" fill="white"/><circle cx="10" cy="18" r="2" fill="white"/></svg> Additional settings</summary><label class="ps-form-row ps-full"><span class="ps-row-label">File name</span><input name="fileName" maxlength="100" placeholder="e.g. Grade 9 – Vectors Test"></label><small>Leave blank to use the automatic file name.</small><label class="ps-form-row ps-full"><span class="ps-row-label">Font style</span><select name="fontStyle"><option>Times New Roman</option><option>Arial</option><option>Cambria</option><option>Calibri</option><option>Comic Sans MS</option><option>Georgia</option><option>Verdana</option></select></label><div id="ps-label-settings"><div class="ps-form-row ps-pattern-row" id="ps-section-style"><span class="ps-row-label" id="ps-section-style-label">Section labels</span><div class="ps-radios" role="radiogroup" aria-labelledby="ps-section-style-label"><label><input type="radio" name="sectionStyle" value="letters" checked>A, B, C, D</label><label><input type="radio" name="sectionStyle" value="roman">I, II, III, IV</label></div></div></div></details>
<label class="ps-form-row"><span class="ps-row-label">Chapter</span><input name="topics" placeholder="Motion in a Plane" required maxlength="300"></label>
<label class="ps-form-row"><span class="ps-row-label">Subtopic</span><input name="subtopic" placeholder="Vectors, projectile motion" maxlength="200"></label>
<div class="ps-form-row ps-full"><span class="ps-row-label" id="ps-level-label">Difficulty</span><div class="ps-radios" role="radiogroup" aria-labelledby="ps-level-label"><label><input type="radio" name="level" value="Easy">Easy</label><label><input type="radio" name="level" value="Moderate">Moderate</label><label><input type="radio" name="level" value="Difficult">Difficult</label><label><input type="radio" name="level" value="Mixed" checked>Mix</label></div></div>
<div class="ps-form-row ps-full"><span class="ps-row-label">Exam type</span><div class="ps-choice-labels ps-exam-types"><label><input type="radio" name="examType" value="Objective"><span>Objective</span></label><label><input type="radio" name="examType" value="Descriptive"><span>Descriptive</span></label><label><input type="radio" name="examType" value="Mixed" checked><span>Mixed</span></label></div></div><div class="ps-totals-inline ps-full"><div class="ps-form-row" id="ps-question-stat"><label class="ps-row-label" for="ps-total-count">No. of questions</label><select id="ps-total-count" aria-label="Total number of questions"><option value="">Choose</option></select><strong id="ps-question-total" hidden>0</strong></div><div class="ps-form-row ps-marks-row"><span class="ps-row-label">Total marks</span><strong id="ps-mark-total" aria-live="polite">0</strong></div></div>
</div>
<details class="ps-pattern" id="ps-pattern"><summary><span>Question types &amp; marks</span><small id="ps-mode" class="ps-mode"></small></summary>

<div class="ps-panel" id="ps-objective">
<div class="ps-panel-title"><span class="ps-section-number" id="ps-objective-no">Section A</span><strong>Objective questions</strong></div>
<div class="ps-choice-labels" role="group" aria-label="MCQ option labels"><span>Option labels</span><label><input type="radio" name="optionStyle" value="letters" checked><span>A B C D</span></label><label><input type="radio" name="optionStyle" value="numbers"><span>1 2 3 4</span></label></div>
<div class="ps-row"><strong>MCQs</strong><label>Questions<input id="ps-mcq-count" type="number" min="0" max="30" value="8" required></label><label>Marks each<input id="ps-mcq-marks" type="number" min="1" max="10" value="1" required></label><output class="ps-subtotal" id="ps-mcq-total"></output></div>
<div class="ps-row" id="ps-ar-row"><strong>Assertion–reason</strong><label>Questions<input id="ps-ar-count" type="number" min="0" max="30" value="2" required></label><label>Marks each<input id="ps-ar-marks" type="number" min="1" max="10" value="1" required></label><output class="ps-subtotal" id="ps-ar-total"></output></div>
</div>
<div id="ps-descriptive"><div class="ps-descriptive-title"><strong>Descriptive sections</strong><div class="ps-stepper" role="group" aria-label="Number of descriptive sections"><button type="button" id="ps-section-minus" aria-label="Remove last descriptive section">−</button><output id="ps-section-display">3</output><button type="button" id="ps-section-plus" aria-label="Add descriptive section">+</button><input id="ps-section-count" type="hidden" value="3"></div></div>
<div class="ps-form-row ps-pattern-row"><span class="ps-row-label" id="ps-subparts-label">Subquestion labels</span><div class="ps-radios" role="radiogroup" aria-labelledby="ps-subparts-label"><label><input type="radio" name="subpartStyle" value="letters" checked><span>a, b, c, d</span></label><label><input type="radio" name="subpartStyle" value="roman"><span>i, ii, iii, iv</span></label></div></div>
<div id="ps-sections"></div></div>
<p id="ps-limit" class="ps-muted">Maximum 30 questions per draft.</p></details>
<div class="ps-reference"><div class="ps-reference-title"><strong>Reference files <small>(optional)</small></strong></div><div class="ps-reference-inline"><label class="ps-upload"><span class="ps-upload-icon">＋</span><span><b>Attach files</b><small>PDF, DOCX, PPTX, XLSX, images &amp; text</small></span><input id="ps-attachments" type="file" multiple accept=".pdf,.docx,.pptx,.xlsx,.png,.jpg,.jpeg,.webp,.txt,.md,.csv,.tsv,.json,.html,.htm,.xml"></label><button type="button" id="ps-analyze">Analyze</button></div><div id="ps-attachment-list"></div><div class="ps-reference-actions"><small id="ps-attachment-count">0 / 6 files · 2.5 MB total</small></div><output id="ps-reference-report" hidden></output><details class="ps-extra"><summary>Add notes or syllabus</summary><textarea name="source" aria-label="Source notes" maxlength="16000" placeholder="Paste notes or excerpts; exclude personal information."></textarea></details></div>
<div class="ps-actions"><button type="button" class="primary" data-do="generate">✦ Generate</button><button type="button" data-do="manual" title="Create an empty paper and enter questions yourself; no AI request">Create manually</button></div>
<div class="ps-actions" id="ps-resume-controls" hidden><button type="button" id="ps-resume" class="primary">Resume generation</button><button type="button" id="ps-keep-draft">Keep current draft</button></div>
<output id="ps-progress" role="status" aria-live="polite"></output>
<p class="ps-muted">Review AI answers before printing. Never upload personal or confidential data. Free-tier shared quota applies.</p>

<details class="ps-extra"><summary>Use an external AI chat</summary><button type="button" data-do="prompt">Prepare prompt</button><textarea id="ps-json" aria-label="Prompt or AI response" placeholder="Copy the prompt to your AI chat, then replace it here with the JSON reply."></textarea><button type="button" data-do="import">Import reply</button></details>
</div><!-- ps-builder -->
<div id="ps-draft"></div></div>
<section id="ps-library-view" hidden>
<div class="ps-lib-toolbar"><input id="ps-lib-search" type="search" placeholder="Search papers" aria-label="Search papers"><button type="button" id="ps-library-sync" aria-label="Sync saved papers" title="Sync saved papers">↻</button></div>
<div class="ps-lib-sort-row"><output id="ps-lib-count" aria-live="polite"></output><select id="ps-lib-sort" aria-label="Sort papers"><option value="new">Newest first</option><option value="old">Oldest first</option><option value="name">Name A–Z</option></select></div>
<details class="ps-lib-filter-panel"><summary>Filters <span id="ps-lib-filter-count"></span></summary><div class="ps-lib-filters"><select id="ps-lib-board" aria-label="Board"><option value="">All boards</option></select><select id="ps-lib-grade" aria-label="Class"><option value="">All classes</option></select><select id="ps-lib-kind" aria-label="Paper type"><option value="">All types</option><option>Question paper</option><option>Worksheet</option></select><select id="ps-lib-subject" aria-label="Subject"><option value="">All subjects</option></select><select id="ps-lib-date" aria-label="Date"><option value="">All dates</option><option value="7">Last 7 days</option><option value="30">Last 30 days</option></select><label class="ps-lib-fav"><input type="checkbox" id="ps-lib-favorite">Favourites only</label><button type="button" id="ps-lib-clear">Clear filters</button></div></details>
<output id="ps-library-state" aria-live="polite"></output><div id="ps-saved"></div></section>
</fieldset><output id="ps-status" role="status"></output></section>
  `;
  const $=s=>root.querySelector(s), draft=$('#ps-draft'), status=$('#ps-status');
  const inputs=[...root.querySelectorAll('[name]')].filter(x=>x.name!=='board'), boardButtons=[...root.querySelectorAll('[data-board]')];
  const descTypes=['Short answer','Numerical','Case study','Long answer'];
  const objectiveTypes=['MCQ','Assertion–reason'];
  const LIMIT=30, MAX_SECTIONS=6;
  const labels={question:'Question',answer:'Answer key',solution:'Worked solution'};
  let activePaperId=null,saveTimer=null,librarySwitch=null;
  let board='CBSE', rows=[], draftFields=null, saved=[], descControls=[], pending=null, attachments=[], analysis='';
  let personalGeminiKey='';
  const endpoint='https://physics4fun-paper-api.vercel.app/api/generate';
  const record=(kind,data={})=>{try{const event=data.count>25?{...data,title:String(data.title||'Paper').slice(0,270)+' ('+data.count+' questions)',count:0}:data;Promise.resolve(services.record?.(kind,event)).catch(()=>{})}catch{}};
  async function api(body){
    const key=personalGeminiKey,driveRequest=typeof body.mode==='string'&&body.mode.startsWith('drive-');
    if(key&&!driveRequest&&body.mode!=='personal-gemini-check')body={...body,mode:'personal-'+(body.mode||'paper'),personalGeminiKey:key,freeTierConfirmed:true};
    const token=await account.getIdToken();
    if(disposed)throw Error('Account signed out.');
    const res=await fetch(endpoint,{method:'POST',signal:AbortSignal.timeout(driveRequest?45000:['quota','personal-quota','personal-gemini-check'].includes(body.mode)?15000:160000),headers:{Authorization:'Bearer '+token,'Content-Type':'application/json',...(driveRequest?{'X-P4F-Drive':'1'}:{})},body:JSON.stringify(body)});
    const data=await res.json().catch(()=>({}));
    if(!res.ok)throw Error(data.error||(driveRequest?'Google Drive service unavailable. Retry shortly.':'Gemini service unavailable. No paid fallback is used.'));
    return data;
  }
  async function refreshQuota(){
    try{
      const q=await api({mode:'quota'});
      $('#ps-quota-count').textContent=q.remaining+' / '+q.limit+' left';
      $('#ps-quota-detail').textContent='Resets '+new Date(q.resetAt).toLocaleString('en-IN',{timeZone:'Asia/Kolkata',weekday:'short',hour:'numeric',minute:'2-digit'})+' IST · '+(q.personalGemini?'Personal project':'Shared API')+(q.ready?'':' · AI not configured');
    }catch{ $('#ps-quota-count').textContent='— / 20 left';$('#ps-quota-detail').textContent='Usage unavailable · tap refresh'; }
  }
  $('#ps-quota-refresh').onclick=refreshQuota;
  const drive=window.P4FIntegrations?.createDriveSession?.(account.uid,api);
  const drivePanel=$('#ps-drive-panel');
  drivePanel.remove();
  const geminiPanel=document.createElement('section');
  geminiPanel.id='ps-gemini-panel';
  geminiPanel.innerHTML='<div class="ps-integration-head"><span class="ps-gemini-mark" aria-hidden="true"><svg viewBox="0 0 24 24"><defs><linearGradient id="p4fGeminiGradient" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#4285f4"/><stop offset=".55" stop-color="#9b72cb"/><stop offset="1" stop-color="#d96570"/></linearGradient></defs><path fill="url(#p4fGeminiGradient)" d="M12 0C12 7 17 12 24 12 17 12 12 17 12 24 12 17 7 12 0 12 7 12 12 7 12 0Z"/></svg></span><strong>Google Gemini</strong><span id="ps-gemini-state" role="status">Shared API</span></div><div id="ps-gemini-form"><a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer">Get your Gemini API key ↗</a><label for="ps-personal-key">Personal API key</label><input type="password" id="ps-personal-key" placeholder="Paste key" autocomplete="off" spellcheck="false"><label class="ps-gemini-confirm"><input type="checkbox" id="ps-gemini-free"> My project is free tier (billing disabled).</label><button type="button" id="ps-gemini-connect">Connect</button></div><button type="button" id="ps-gemini-disconnect" hidden>Disconnect</button><small id="ps-gemini-message" role="status">Use your own Google AI Studio project quota. Key stays in this tab only.</small>';

  const serviceStyle=document.createElement('style');
  serviceStyle.textContent=`
  #workspaceNav #ps-drive-panel#ps-drive-panel,#workspaceNav #ps-gemini-panel#ps-gemini-panel{background:white!important;color:#20172e!important;border:0!important;border-radius:12px!important;padding:10px!important;margin:8px 0!important;letter-spacing:0!important}
  #workspaceNav .ps-drive-head,#workspaceNav .ps-integration-head{display:flex!important;align-items:center!important;gap:6px!important;margin-bottom:8px!important}
  #workspaceNav .ps-drive-head h3,#workspaceNav .ps-integration-head strong{font-size:14px!important;color:#20172e!important;margin:0!important}
  #workspaceNav #ps-drive-state,#workspaceNav #ps-gemini-state{margin-left:auto!important;font-size:10px!important;color:#655d70!important}
  #workspaceNav .ps-drive-actions.ps-drive-actions{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:4px!important}
  #workspaceNav #ps-drive-panel#ps-drive-panel button{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:5px!important;width:100%!important;min-width:0!important;padding:6px 1px!important;min-height:48px!important;font-size:9px!important;background:#f0eafa!important;color:#7135ce!important;border:0!important;border-radius:8px!important}
  #workspaceNav #ps-drive-panel button[hidden],#workspaceNav #ps-gemini-panel [hidden]{display:none!important}
  #workspaceNav #ps-drive-panel button::before,#workspaceNav #ps-gemini-panel button::before{content:none!important}
  #workspaceNav .p4f-service-icon{width:19px;height:19px;flex:none;color:#7135ce;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
  #workspaceNav #ps-drive-connected .ps-drive-info{display:flex!important;align-items:center;gap:5px;font-size:11px!important;margin:3px 0!important;overflow-wrap:anywhere}
  #workspaceNav #ps-drive-folder{margin-right:auto!important}
  #workspaceNav #ps-drive-message,#workspaceNav #ps-gemini-message{display:block;font-size:10px!important;line-height:1.3!important;letter-spacing:0!important;margin-top:5px!important;color:#655d70!important}
  #workspaceNav #ps-gemini-form#ps-gemini-form:not([hidden]){display:grid!important;gap:5px!important}
  #workspaceNav .p4f-gem-key{display:flex;align-items:center;gap:6px;border:1px solid #ddd5e8;border-radius:8px;padding:0 7px}
  #workspaceNav #ps-personal-key#ps-personal-key{border:0!important;background:transparent!important;min-width:0;width:100%;margin:0!important;padding:7px 0!important;font-size:12px!important;color:#20172e!important}
  #workspaceNav .p4f-gem-actions{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:3px;align-items:center}
  #workspaceNav .p4f-gem-actions button,#workspaceNav .p4f-gem-actions a{display:flex!important;align-items:center;justify-content:center;gap:3px;padding:5px 0!important;font-size:10px!important;color:#7135ce!important;background:transparent!important;border:0!important;text-decoration:none!important;min-width:0!important;width:auto!important}
  #workspaceNav .p4f-gem-actions button:disabled{opacity:.45}
  #workspaceNav .ps-gemini-confirm{font-size:10px!important;letter-spacing:0!important}
  `;
  serviceStyle.textContent+=`
  #workspaceNav #ps-drive-panel#ps-drive-panel,#workspaceNav #ps-gemini-panel#ps-gemini-panel{background:rgba(255,255,255,.055)!important;color:#fff!important;border:1px solid rgba(221,204,255,.22)!important;border-radius:10px!important;padding:9px!important;box-shadow:none!important}
  #workspaceNav #ps-drive-panel#ps-drive-panel h3,#workspaceNav #ps-gemini-panel#ps-gemini-panel .ps-integration-head strong{color:#fff!important;font-size:13px!important}
  #workspaceNav #ps-drive-panel #ps-drive-state,#workspaceNav #ps-gemini-panel #ps-gemini-state{color:#d8c6ff!important;font-size:10px!important}
  #workspaceNav #ps-drive-panel .ps-drive-info,#workspaceNav #ps-drive-panel .ps-drive-info strong{color:#eee5ff!important;font-size:11px!important}
  #workspaceNav #ps-drive-panel#ps-drive-panel .ps-drive-actions{gap:3px!important;grid-template-columns:repeat(4,minmax(0,1fr))!important}
  #workspaceNav #ps-drive-panel#ps-drive-panel .ps-drive-actions button,#workspaceNav #ps-gemini-panel#ps-gemini-panel .p4f-gem-actions button,#workspaceNav #ps-gemini-panel#ps-gemini-panel .p4f-gem-actions a{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:4px!important;box-sizing:border-box!important;width:100%!important;min-width:0!important;max-width:100%!important;min-height:44px!important;padding:4px 0!important;margin:0!important;border:0!important;border-radius:6px!important;background:rgba(255,255,255,.09)!important;color:#eee5ff!important;font-size:9px!important;line-height:1.15!important;letter-spacing:0!important;white-space:normal!important;text-align:center!important;text-decoration:none!important}
  #workspaceNav #ps-drive-panel#ps-drive-panel button span,#workspaceNav #ps-gemini-panel#ps-gemini-panel .p4f-gem-actions span{font-size:9px!important;line-height:1.15!important;max-width:100%!important;overflow-wrap:anywhere!important;letter-spacing:0!important}
  #workspaceNav #ps-drive-panel#ps-drive-panel button[hidden],#workspaceNav #ps-gemini-panel#ps-gemini-panel [hidden]{display:none!important}
  #workspaceNav #ps-drive-panel button:disabled,#workspaceNav #ps-gemini-panel button:disabled{opacity:.45!important}
  #workspaceNav #ps-drive-panel .p4f-service-icon,#workspaceNav #ps-gemini-panel .p4f-service-icon{color:#d5baff!important;width:18px!important;height:18px!important}
  #workspaceNav #ps-gemini-panel#ps-gemini-panel .p4f-gem-key{background:rgba(255,255,255,.07)!important;border:1px solid rgba(221,204,255,.28)!important}
  #workspaceNav #ps-gemini-panel#ps-gemini-panel #ps-personal-key{color:white!important;background:transparent!important;box-shadow:none!important}
  #workspaceNav #ps-personal-key::placeholder{color:#d8c6ff!important}
  #workspaceNav #ps-gemini-panel#ps-gemini-panel .ps-gemini-confirm,#workspaceNav #ps-drive-panel#ps-drive-panel #ps-drive-message,#workspaceNav #ps-gemini-panel#ps-gemini-panel #ps-gemini-message{color:#d8c6ff!important;font-size:10px!important;line-height:1.35!important;letter-spacing:0!important}
  #workspaceNav #ps-gemini-panel#ps-gemini-panel .p4f-gem-actions{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:4px!important;margin-top:5px!important}
  #workspaceNav #ps-drive-panel a{color:#e4d4ff!important}
  `;
  serviceStyle.textContent+=`#p4fSettingsServices #ps-drive-panel,#p4fSettingsServices #ps-gemini-panel{background:var(--card,#fff)!important;color:var(--text,#29203d)!important;border:1px solid #bca8e566!important;border-radius:12px!important;padding:12px!important;margin:0!important;box-shadow:none!important}#p4fSettingsServices .ps-drive-actions,#p4fSettingsServices .p4f-gem-actions{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px}#p4fSettingsServices .p4f-gem-actions{grid-template-columns:repeat(3,minmax(0,1fr))}#p4fSettingsServices .ps-drive-actions button,#p4fSettingsServices .p4f-gem-actions button,#p4fSettingsServices .p4f-gem-actions a{display:flex;flex-direction:column;align-items:center;justify-content:center;min-width:0;width:100%;padding:6px 2px;font-size:11px;gap:4px;white-space:normal;overflow-wrap:anywhere;text-align:center;border-radius:8px;background:#ede9fe;color:#6327bd;border:0}#p4fSettingsServices [hidden]{display:none!important}#p4fSettingsServices .p4f-service-icon{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;color:#7135ce}#p4fSettingsServices .p4f-gem-key{display:flex;align-items:center;gap:6px}#p4fSettingsServices #ps-personal-key{min-width:0;flex:1}#p4fSettingsServices .ps-drive-head,#p4fSettingsServices .ps-integration-head{display:flex;align-items:center;gap:8px}#p4fSettingsServices #ps-drive-state,#p4fSettingsServices #ps-gemini-state{margin-left:auto;font-size:11px}`;document.head.append(serviceStyle);
  const serviceIcon=d=>'<svg class="p4f-service-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>';
  const servicePaths={connect:'M20 7v5h-5M4 17v-5h5M5 9a8 8 0 0 1 13-4l2 3M19 15a8 8 0 0 1-13 4l-2-3',folder:'M3 6h7l2 3h9v11H3z',disconnect:'M8 16l-2 2a4 4 0 0 1-6-6l4-4m12 0 2-2a4 4 0 0 1 6 6l-4 4M9 9l6 6',setup:'M12 3v3m0 12v3M3 12h3m12 0h3M6 6l2 2m8 8 2 2M6 18l2-2m8-8 2-2M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8',key:'M15 3a6 6 0 0 0-5 9L3 19v2h4l2-2v-2h2l3-3a6 6 0 1 0 1-11',external:'M13 3h8v8m0-8L10 14M10 5H4v15h15v-6',link:'M10 8l3-3a5 5 0 0 1 7 7l-3 3M14 16l-3 3a5 5 0 0 1-7-7l3-3M8 16l8-8'};
  function serviceButton(b,key,label){b.innerHTML=serviceIcon(servicePaths[key])+'<span>'+label+'</span>';b.title=label;b.setAttribute('aria-label',label)}
  const gf=geminiPanel.querySelector('#ps-gemini-form'),gkey=gf.querySelector('#ps-personal-key'),ga=gf.querySelector('a'),gc=gf.querySelector('#ps-gemini-connect'),gd=geminiPanel.querySelector('#ps-gemini-disconnect');
  const keyWrap=document.createElement('div');keyWrap.className='p4f-gem-key';keyWrap.innerHTML=serviceIcon(servicePaths.key);keyWrap.append(gkey);gkey.placeholder='Personal API key';gf.querySelector('label[for="ps-personal-key"]').remove();gf.prepend(keyWrap);
  const actions=document.createElement('div');actions.className='p4f-gem-actions';actions.append(gc,gd,ga);geminiPanel.insertBefore(actions,geminiPanel.querySelector('#ps-gemini-message'));serviceButton(gc,'link','Connect');serviceButton(gd,'disconnect','Disconnect');ga.innerHTML=serviceIcon(servicePaths.external)+'<span>API key</span>';ga.setAttribute('aria-label','Get Gemini API key');
  serviceStyle.textContent+=`
#p4fSettingsServices #ps-drive-panel #ps-drive-state{color:#655278!important;font-size:11px!important}
#p4fSettingsServices #ps-drive-connected{display:grid!important;gap:4px!important;margin:8px 0!important}
#p4fSettingsServices #ps-drive-connected[hidden]{display:none!important}
#p4fSettingsServices #ps-drive-panel .ps-drive-info{display:flex!important;align-items:center!important;gap:6px!important;min-height:0!important;padding:0!important;margin:0!important;color:#35254c!important;font-size:12px!important}
#p4fSettingsServices #ps-drive-panel .ps-drive-info strong{color:#35254c!important;font-size:12px!important;overflow-wrap:anywhere!important}
#p4fSettingsServices :is(#ps-drive-message,#ps-gemini-message){color:#655278!important;font-size:12px!important;line-height:1.4!important;margin:6px 0 0!important}
#p4fSettingsServices :is(.ps-drive-actions,.p4f-gem-actions) :is(button,a){min-height:40px!important;padding:5px 2px!important;margin:0!important}
#p4fSettingsServices :is(.ps-drive-head,.ps-integration-head){margin:0 0 6px!important;min-height:0!important}
#p4fSettingsServices :is(#ps-drive-panel,#ps-gemini-panel){padding:10px!important}
`;
  const folderRow=drivePanel.querySelector('#ps-drive-folder').parentElement;folderRow.firstElementChild.innerHTML=serviceIcon(servicePaths.folder);
  serviceButton(drivePanel.querySelector('#ps-drive-disconnect'),'disconnect','Disconnect');serviceButton(drivePanel.querySelector('#ps-drive-retry'),'setup','Setup');
  const gem=q=>geminiPanel.querySelector(q);
  let geminiAttempt=0;
  function syncGemini(message){
    gem('#ps-gemini-state').textContent=personalGeminiKey?'Connected':'Shared API';
    gem('#ps-gemini-form').hidden=!!personalGeminiKey;
    gem('#ps-gemini-disconnect').hidden=false;gem('#ps-gemini-disconnect').disabled=!personalGeminiKey;gem('#ps-gemini-connect').hidden=!!personalGeminiKey;
    gem('#ps-gemini-message').textContent=message||(personalGeminiKey?'Using your project quota. Key is kept only until page refresh, tab closure or sign-out.':'Use your own Google AI Studio project quota. Key stays in this tab only.');
  }
  gem('#ps-gemini-connect').onclick=async()=>{
    if($('fieldset').disabled){syncGemini('Finish the current paper action first.');return}
    const key=gem('#ps-personal-key').value.trim(),button=gem('#ps-gemini-connect');
    if(!/^[\x21-\x7E]{20,256}$/.test(key)||!gem('#ps-gemini-free').checked){syncGemini('Enter an API key and confirm that billing is disabled.');return}
    const attempt=++geminiAttempt;button.disabled=true;syncGemini('Verifying API key…');
    try{const result=await api({mode:'personal-gemini-check',personalGeminiKey:key,freeTierConfirmed:true});
      if(!result.personalGemini||!result.verified)throw Error('Personal Gemini is not available on the deployed API yet.');
      if(disposed||attempt!==geminiAttempt)return;
      if($('fieldset').disabled)throw Error('Finish the current paper action, then reconnect.');
      personalGeminiKey=key;gem('#ps-personal-key').value='';syncGemini();refreshQuota();
    }catch(e){if(!disposed&&attempt===geminiAttempt)syncGemini(e.message)}
    finally{button.disabled=false}
  };
  gem('#ps-gemini-disconnect').onclick=()=>{if($('fieldset').disabled){syncGemini('Finish the current paper action first.');return}geminiAttempt++;personalGeminiKey='';gem('#ps-personal-key').value='';gem('#ps-gemini-free').checked=false;syncGemini();refreshQuota()};
  const driveEl=s=>drivePanel.querySelector(s);
  const driveMessage=driveEl('#ps-drive-message'),driveLink=driveEl('#ps-drive-last-file');
  let quotaLoaded=false,disposed=false;
  // The settings panel lives in Profile, not in the generation form. Both views
  // share this one staff-scoped Drive session even when the studio is detached.
  root.mountDriveProfile=host=>{
    if(host&&drivePanel.parentNode!==host){host.append(drivePanel,geminiPanel);}
  };
  root.activate=()=>{if(!quotaLoaded){quotaLoaded=true;refreshQuota()}};
  function setDrawer(open){
    const toggle=document.getElementById('p4fDashboardToggle');
    if(toggle&&(toggle.getAttribute('aria-expanded')==='true')!==open)toggle.click();
  }
  function openDriveProfile(){
    if(disposed)return;
    setDrawer(false);location.hash='settings';
    requestAnimationFrame(()=>{drivePanel.scrollIntoView({block:'nearest'});});
    drivePanel.scrollIntoView({block:'nearest'});
    const control=drivePanel.querySelector('button:not([hidden]):not(:disabled)');
    control?.focus({preventScroll:true});
  }
  function syncDrive(state){
    const {phase,connected,linked,remembered,account:identity,folder,error}=state;
    const map={checking:'Checking…',loading:'Loading…','not-configured':'Setup pending',unavailable:'Unavailable',disconnected:'Not connected',remembered:'Account saved',connecting:'Connecting…',connected:'Connected',choosing:'Choose folder',saving:'Saving…',expired:linked?'Linked · renew':'Reconnect needed'};
    const badge=driveEl('#ps-drive-state');badge.textContent=map[phase]||'Unavailable';badge.dataset.phase=phase;
    driveEl('#ps-drive-connected').hidden=!connected&&!remembered;
    driveEl('#ps-drive-account').textContent=identity?.email||identity?.name||'';
    driveEl('#ps-drive-folder').textContent=folder?.name||'No folder selected';
    const connect=driveEl('#ps-drive-connect'),choose=driveEl('#ps-drive-choose'),disconnect=driveEl('#ps-drive-disconnect'),retry=driveEl('#ps-drive-retry');
    connect.hidden=connected;connect.disabled=!['disconnected','remembered','expired'].includes(phase);
    serviceButton(connect,'connect',remembered||phase==='expired'?'Reconnect':'Connect');connect.setAttribute('aria-label',remembered||phase==='expired'?'Reconnect Google Drive':'Connect Google Drive');
    choose.hidden=false;choose.disabled=phase!=='connected';serviceButton(choose,'folder','Folder');
    disconnect.hidden=!connected&&!remembered&&phase!=='connecting';disconnect.disabled=['saving','connecting','loading','checking','choosing'].includes(phase);
    retry.hidden=false;retry.disabled=['saving','connecting','loading','checking','choosing'].includes(phase);
    driveMessage.textContent=error||(phase==='connected'?(folder?(linked?'Google Drive will reconnect automatically.':'Connected for this tab. Your account and folder are remembered.'):'Choose a destination folder for your exports.'):phase==='remembered'?'Your Google account and folder are saved. Tap Reconnect to renew access.':phase==='expired'?(linked?'Your saved Drive link will renew automatically when needed.':'Tap Reconnect to renew access to your saved account.'):phase==='disconnected'?'Connect your own account to save papers.':phase==='checking'||phase==='loading'?'Checking Google Drive availability…':'');
    if(!connected)driveLink.hidden=true;
  }
  drive?.subscribe(syncDrive);
  async function refreshDrive(){
    if(!drive){driveMessage.textContent='Drive tools are unavailable. Refresh the dashboard.';return}
    drive.check();
    try{const config=await api({mode:'drive-config'});if(!disposed)await drive.configure(config.drive)}
    catch(e){if(!disposed)drive.configError('Could not check Google Drive setup. Tap Check setup to retry.')}
  }
  function driveAction(fn){try{const result=fn();Promise.resolve(result).catch(e=>{driveMessage.textContent=e.message})}catch(e){driveMessage.textContent=e.message}}
  driveEl('#ps-drive-connect').onclick=()=>driveAction(()=>drive.connect());
  driveEl('#ps-drive-choose').onclick=()=>driveAction(async()=>{
    // The Google Picker is a page modal; close the high-z-index drawer before
    // opening it, then return to the destination settings when it finishes.
    setDrawer(false);
    try{await drive.chooseFolder()}finally{openDriveProfile()}
  });
  driveEl('#ps-drive-disconnect').onclick=()=>driveAction(async()=>{const result=await drive?.disconnect();driveMessage.textContent=result?.revoked===false?'Disconnected from Physics4Fun. You can also remove access in your Google Account.':'Disconnected from Physics4Fun.'});
  driveEl('#ps-drive-retry').onclick=refreshDrive;
  const onPageHide=()=>flush();window.addEventListener('pagehide',onPageHide);
  root.disconnectDrive=()=>{serviceStyle.remove();window.removeEventListener('pagehide',onPageHide);clearTimeout(saveTimer);if(saveTimer&&activePaperId&&rows.length)saveCurrent();disposed=true;geminiAttempt++;personalGeminiKey='';gem('#ps-personal-key').value='';geminiPanel.remove();paperStore.dispose();drive?.dispose();drivePanel.remove();root.remove()};

  function refs(){return window.P4FReferences.payload(attachments,$('[name=source]').value,analysis)}
  function updateAttachments(){
    const list=$('#ps-attachment-list');list.replaceChildren();
    attachments.forEach((f,i)=>{const row=node(list,'div');row.className='ps-attachment';node(row,'span',f.name);node(row,'small',Math.max(1,Math.round(f.bytes/1024))+' KB');const remove=button(row,'×',()=>{attachments.splice(i,1);analysis='';$('#ps-reference-report').hidden=true;updateAttachments()});remove.setAttribute('aria-label','Remove '+f.name)});
    $('#ps-attachment-count').textContent=attachments.length+' / 6 files · '+(attachments.reduce((n,f)=>n+f.bytes,0)/1000000).toFixed(2)+' / 2.5 MB';
  }
  $('#ps-attachments').onchange=async e=>{
    const selected=[...e.target.files];e.target.value='';
    await run(async()=>{
      const latest=[...attachments];
      if(latest.length+selected.length>6||latest.reduce((n,f)=>n+f.bytes,0)+selected.reduce((n,f)=>n+f.size,0)>2500000)throw Error('Attach up to 6 files, 2.5 MB combined.');
      for(const file of selected)latest.push(await window.P4FReferences.read(file));
      window.P4FReferences.payload(latest);attachments=latest;analysis='';$('#ps-reference-report').hidden=true;updateAttachments();
    });
  };
  $('#ps-analyze').onclick=()=>run(async()=>{
    const payload=window.P4FReferences.payload(attachments,$('[name=source]').value);
    if(!payload.source.trim()&&!payload.references.length)throw Error('Attach a reference or add notes first.');
    try{const data=await api({mode:'analyze',details:heading(fields()),...payload});analysis=data.text;const report=$('#ps-reference-report');report.hidden=false;showMath(report,analysis);record('analysis',{title:fields().topics||'Reference analysis',count:attachments.length});status.textContent='Reference analysis ready. Generate a paper using these references.'}finally{refreshQuota()}
  });
  let iitObjective={count:20,marks:1}, mixedObjective={count:8,marks:1};
  const defaultSections=[
    {name:'Short Answer',type:'Short answer',count:4,marks:2},
    {name:'Numericals',type:'Numerical',count:4,marks:3},
    {name:'Long Answer',type:'Long answer',count:2,marks:5}
  ];
  let sectionData=defaultSections.map(s=>({...s}));

  function node(parent,tag,text=''){
    const el=document.createElement(tag);el.textContent=text;parent.append(el);return el;
  }
  function button(parent,text,fn){
    const b=node(parent,'button',text);b.type='button';b.onclick=fn;return b;
  }
  const isIIT=()=>board==='IIT Foundation';
  const examType=()=>isIIT()?'Objective':($('[name=examType]:checked')?.value||'Mixed');
  const hasObj=()=>examType()!=='Descriptive',hasDesc=()=>examType()!=='Objective';
  const styleOf=name=>$('input[name="'+name+'"]:checked')?.value||'letters';
  const sectionLabel=(key,style)=>window.P4FPaperMath?.sectionLabel(key,style)??key;
  const sectionLetter=index=>'Section '+sectionLabel(String.fromCharCode(65+index),styleOf('sectionStyle'));
  const schoolExams=['Summative Assessment-1','Summative Assessment-2','Periodic Assessment-1','Periodic Assessment-2','Periodic Assessment-3','Periodic Assessment-4','Unit Test','Half-Yearly Examination','Annual Examination','Practice Test'];
  const iitExams=['Weekend Test','JEE Mains','JEE Advanced','Chapter Test','Practice Test'];
  const examPreset=$('#ps-exam-preset'),examInput=$('[name=exam]'),customExam='__custom__';
  function chooseExam(){
    const custom=examPreset.value===customExam;
    examInput.hidden=!custom;
    if(!custom)examInput.value=examPreset.value;
  }
  function syncExam(previous){
    const choices=isIIT()?iitExams:schoolExams;
    examPreset.replaceChildren();
    choices.forEach(name=>node(examPreset,'option',name).value=name);
    node(examPreset,'option','Add own name…').value=customExam;
    if(previous&&!choices.includes(previous)){examPreset.value=customExam;examInput.value=previous}
    else examPreset.value=previous||choices[0];
    chooseExam();
  }
  examPreset.onchange=()=>{
    if(examPreset.value===customExam){examInput.value='';chooseExam();examInput.focus()}
    else chooseExam();
  };
  const number=(id)=>Number($(id).value);
  const integer=(value,min,max)=>Number.isInteger(Number(value))&&Number(value)>=min&&Number(value)<=max;
  const safeCount=value=>integer(value,0,LIMIT)?Number(value):0;
  const safeMarks=value=>integer(value,1,10)?Number(value):0;
  function sectionSettings(){return descControls.map(({name,type,count,marks,subparts})=>({name:name.value,type:type.value,count:count.value,marks:marks.value,subparts:Number(subparts.value)}));}
  function syncSections(){
    sectionSettings().forEach((s,i)=>{sectionData[i]=s});
  }
  function labeled(parent,label,tag='input'){
    return node(node(parent,'label',label),tag);
  }
  function numeric(parent,label,value,min,max){
    const el=labeled(parent,label);Object.assign(el,{type:'number',value,min,max,required:true});return el;
  }
  function renderSections(){
    const target=$('#ps-sections');target.replaceChildren();descControls=[];
    const count=number('#ps-section-count');
    if(!integer(count,0,MAX_SECTIONS))return;
    $('#ps-section-display').textContent=count;
    if(!count)return;
    const wrap=node(target,'div');wrap.className='ps-desc-table-wrap';
    const table=node(wrap,'table');table.className='ps-desc-table';table.setAttribute('aria-label','Descriptive question sections');
    const head=node(node(table,'thead'),'tr');
    ['Section','Parts','Questions','×','Marks/Q','=','Total'].forEach(t=>{const th=node(head,'th',t);th.scope='col'});
    const body=node(table,'tbody');
    for(let i=0;i<count;i++){
      const s=sectionData[i]??{name:'Descriptive Questions',type:'Short answer',count:2,marks:2};
      const row=node(body,'tr');
      const badge=node(node(row,'td'),'span',sectionLetter(i+1));badge.className='ps-section-number';
      const label=(el,t)=>{el.setAttribute('aria-label','Section '+sectionLetter(i+1)+' '+t);return el};
      const names=node(row,'td');names.hidden=true;
      const name=label(node(names,'input'),'name');Object.assign(name,{value:'Descriptive questions',maxLength:60,required:true});
      const type=label(node(names,'select'),'question type');
      descTypes.forEach(t=>node(type,'option',t).value=t);type.value=descTypes.includes(s.type)?s.type:descTypes[0];
      const num=(title,value,min,max)=>{const el=label(node(node(row,'td'),'input'),title);Object.assign(el,{type:'number',value,min,max,required:true});return el};
      
      const subparts=label(node(node(row,'td'),'select'),'subparts per question');
      ['—','2','3','4','5'].forEach((t,j)=>node(subparts,'option',t).value=String(j+1));
      subparts.value=String(integer(s.subparts,1,5)?s.subparts:1);
      const n=num('quantity',s.count,1,LIMIT);node(row,'td','×');const marks=num('marks per question',s.marks,1,10);node(row,'td','=');
      const cell=node(row,'td');const subtotal=node(cell,'output');subtotal.className='ps-desc-marks';subtotal.setAttribute('aria-live','polite');
      const sub=node(cell,'span');sub.hidden=true;
      for(const field of [name,type,n,marks,subparts]){field.addEventListener('input',total);field.addEventListener('change',total)}
      descControls.push({name,type,count:n,marks,subparts,subtotal,sub,badge});
    }
  }
  function optionsForBoard(next){
    const before=isIIT()?iitObjective:mixedObjective;
    before.count=$('#ps-mcq-count').value;before.marks=$('#ps-mcq-marks').value;
    const previous=board;board=next;
    if(previous!==next)syncExam();
    const setting=isIIT()?iitObjective:mixedObjective;
    $('#ps-mcq-count').value=setting.count;$('#ps-mcq-marks').value=setting.marks;
    refreshBoard();
  }
  function refreshBoard(){
    boardButtons.forEach(b=>b.checked=b.dataset.board===board);
    const iit=isIIT();
    root.querySelectorAll('[name=examType]').forEach(x=>{x.disabled=iit&&x.value!=='Objective';if(iit)x.checked=x.value==='Objective'});
    if(hasDesc()&&!descControls.length){$('#ps-section-count').value=1;renderSections()}
    $('#ps-objective').hidden=!hasObj();
    $('#ps-mode').textContent=examType()+' · Section-wise marking';
    $('#ps-ar-row').hidden=iit;$('#ps-descriptive').hidden=!hasDesc();
    $('#ps-objective-no').hidden=iit;$('#ps-section-style').hidden=iit;
    $('#ps-mcq-count').min=iit?1:0;
    total();
  }
  boardButtons.forEach(b=>b.onchange=()=>{if(b.checked)optionsForBoard(b.dataset.board)});
  function minSections(){return hasDesc()?1:0}
  function changeSections(delta){
    const count=number('#ps-section-count'),next=count+delta;
    if(next<minSections()||next>MAX_SECTIONS)return;
    syncSections();
    if(delta<0)sectionData.splice(next);
    else sectionData[count]={name:'Descriptive Questions',type:'Short answer',count:1,marks:2,subparts:1};
    $('#ps-section-count').value=next;renderSections();total();
    // Preserve entered quantities when adding or removing a section; totals follow the actual rows.
  }
  $('#ps-section-minus').onclick=()=>changeSections(-1);
  $('#ps-section-plus').onclick=()=>changeSections(1);
  root.querySelectorAll('[name=examType]').forEach(x=>x.addEventListener('change',refreshBoard));
  root.querySelectorAll('[name=sectionStyle],[name=kind]').forEach(x=>x.addEventListener('change',total));
  ['#ps-mcq-count','#ps-mcq-marks','#ps-ar-count','#ps-ar-marks'].forEach(id=>{ $(id).addEventListener('input',total);$(id).addEventListener('change',total)});
  function markingRows(){
    const result=[];
    const add=(type,count,marks,section,sectionName,subparts=1)=>result.push({type,count:safeCount(count),marks:safeMarks(marks),section,sectionName,subparts});
    if(hasObj()){
      add('MCQ',number('#ps-mcq-count'),number('#ps-mcq-marks'),'A',isIIT()?'Multiple-choice questions':'Objective questions');
      if(!isIIT())add('Assertion–reason',number('#ps-ar-count'),number('#ps-ar-marks'),'A','Objective questions');
    }
    if(hasDesc())sectionSettings().forEach((s,i)=>add(s.type,s.count,s.marks,String.fromCharCode((hasObj()?66:65)+i),s.name.trim(),s.subparts));
    return result;
  }
  function slots(){
    return markingRows().flatMap(({count,...slot})=>Array.from({length:count},()=>({...slot})));
  }
  function summary(list){return list.length+' questions · '+list.reduce((n,q)=>n+Number(q.marks||0),0)+' marks';}
  const totalSelect=$('#ps-total-count');
  for(let i=1;i<=LIMIT;i++)node(totalSelect,'option',String(i)).value=String(i);
  totalSelect.onchange=()=>{
    const target=Number(totalSelect.value);if(!target)return;
    if(isIIT())$('#ps-mcq-count').value=target;
    else if(examType()==='Objective'){const ar=$('#ps-ar-count');ar.value=Math.min(safeCount(ar.value),target-1);$('#ps-mcq-count').value=target-Number(ar.value)}
    else if(examType()==='Descriptive'){if(target<descControls.length){total();return}descControls.forEach((c,i)=>c.count.value=Math.floor(target/descControls.length)+(i<target%descControls.length?1:0))}
    else{
      const mcq=$('#ps-mcq-count'),ar=$('#ps-ar-count'),descs=descControls.map(c=>c.count);
      const required=fields().board==='CBSE'&&fields().kind==='Question paper';
      const min=descs.length+(required?1:0);
      if(target<min||(required&&!descs.length)){status.textContent='Reduce the number of descriptive sections or choose a larger question count.';total();return}
      const ctrls=[mcq,ar,...descs],counts=ctrls.map(c=>safeCount(c.value));
      const base=[required?1:0,0,...descs.map(()=>1)];
      let left=target-base.reduce((a,b)=>a+b,0);
      const weights=counts.map((n,i)=>Math.max(0,n-base[i]));let sum=weights.reduce((a,b)=>a+b,0);
      if(!sum){weights[0]=1;sum=1}
      const allocation=weights.map(w=>Math.floor(left*w/sum));let rest=left-allocation.reduce((a,b)=>a+b,0);
      const order=weights.map((w,i)=>({i,r:left*w/sum-allocation[i]})).sort((a,b)=>b.r-a.r);
      for(let i=0;i<rest;i++)allocation[order[i%order.length].i]++;
      ctrls.forEach((c,i)=>c.value=base[i]+allocation[i]);
    }total();
  };
  function total(){
    const marking=markingRows(), plan=slots(), marks=marking.reduce((sum,q)=>sum+q.count*q.marks,0);
    $('#ps-question-total').textContent=plan.length;totalSelect.value=plan.length>=1&&plan.length<=LIMIT?String(plan.length):'';
    $('#ps-mark-total').textContent=String(marks);$('#ps-mark-total').title=marking.map(q=>q.count+' × '+q.marks).join(' + ')+' = '+marks;
    $('#ps-question-stat').classList.toggle('ps-over',plan.length>LIMIT||plan.length===0);
    $('#ps-objective-no').textContent=sectionLetter(0);
    $('#ps-section-display').textContent=number('#ps-section-count');
    $('#ps-section-minus').disabled=number('#ps-section-count')<=minSections();
    $('#ps-section-plus').disabled=number('#ps-section-count')>=MAX_SECTIONS;
    $('#ps-mcq-total').textContent=(marking.find(q=>q.type==='MCQ')?.count*marking.find(q=>q.type==='MCQ')?.marks||0)+' marks';
    $('#ps-ar-total').textContent=(marking.find(q=>q.type==='Assertion–reason')?.count*marking.find(q=>q.type==='Assertion–reason')?.marks||0)+' marks';
    descControls.forEach((c,i)=>{c.badge.textContent=sectionLetter(i+(hasObj()?1:0)).replace(/^Section /,'');c.subtotal.textContent=String(safeCount(c.count.value)*safeMarks(c.marks.value));c.sub.textContent=safeCount(c.count.value)+' Q · '+safeCount(c.count.value)*safeMarks(c.marks.value)+' M';});
    $('#ps-limit').textContent=plan.length>LIMIT?'Reduce the total to 30 questions or fewer.':'Maximum 30 questions per draft.';
  }
  const rawFields=()=>({board,...Object.fromEntries(inputs.filter(x=>x.name!=='source'&&(x.type!=='radio'||x.checked)).map(x=>[x.name,x.value]))});
  const defaultName=f=>[String(f.grade||9).padStart(2,'0'),f.board,f.subject,f.topics,f.exam||f.kind].filter(Boolean).join('-').replace(/[^\p{L}\p{N}_-]+/gu,'-').replace(/-+/g,'-').replace(/^-|-$/g,'').slice(0,100);
  const fields=()=>{const f=rawFields();f.fileName=f.fileName.trim()||defaultName(f);return f};
  function updateFilename(){const el=$('[name=fileName]');el.placeholder=defaultName(rawFields());}
  root.addEventListener('input',updateFilename);root.addEventListener('change',updateFilename);
  const heading=f=>[f.kind,f.exam,f.board,'Class '+f.grade,f.subject,f.topics,f.subtopic?'Subtopic: '+f.subtopic:'',f.level].filter(Boolean).join(' · ');
  const showMath=(el,value,onEdit)=>window.P4FPaperMath?window.P4FPaperMath.render(el,value,onEdit):(el.textContent=value,el);
  const questionText=(value,type)=>window.P4FPaperMath?.questionText(value,type)??value;
  function blueprint(){
    return {mcq:{count:hasObj()?$('#ps-mcq-count').value:0,marks:$('#ps-mcq-marks').value},ar:{count:hasObj()&&!isIIT()?$('#ps-ar-count').value:0,marks:$('#ps-ar-marks').value},sections:hasDesc()?sectionSettings():[]};
  }
  function normalize(list,f){
    let legacySection=0;const groups=new Map();
    return list.map(old=>{
      const q={...old,marks:Number(old.marks),question:questionText(old.question,old.type),answer:String(old.answer??'').replace(/\r\n?/g,'\n'),solution:String(old.solution??'').replace(/\r\n?/g,'\n')};
      if(f.board==='IIT Foundation')return {...q,section:'A',sectionName:'Multiple-choice questions'};
      if(q.section&&q.sectionName)return {...q};
      if(objectiveTypes.includes(q.type))return {...q,section:'A',sectionName:'Objective questions'};
      if(!groups.has(q.type))groups.set(q.type,String.fromCharCode(66+legacySection++));
      return {...q,section:groups.get(q.type),sectionName:q.type||'Descriptive questions'};
    });
  }
  function grouped(list){
    const groups=new Map();
    list.forEach((q,i)=>{
      const id=q.section+'|'+q.sectionName;
      if(!groups.has(id))groups.set(id,{section:q.section,name:q.sectionName,items:[]});
      groups.get(id).items.push({q,i});
    });
    return [...groups.values()].sort((a,b)=>String(a.section).localeCompare(String(b.section)));
  }
  function groupedHeading(g,f){
    return (f.board==='IIT Foundation'?'':('Section '+sectionLabel(g.section,f.sectionStyle)+' · '))+g.name+' ('+summary(g.items.map(x=>x.q))+')';
  }
  function validate(list,f){
    if(!list.length||list.length>LIMIT||list.some(q=>Object.keys(labels).some(k=>typeof q?.[k]!=='string'||!q[k].trim())||!integer(q.marks,1,10)||![...objectiveTypes,...descTypes].includes(q.type)))
      throw Error('Provide 1–30 complete questions with answers, marks and solutions.');
    if(f.board==='IIT Foundation'&&list.some(q=>q.type!=='MCQ'))throw Error('IIT Foundation permits MCQs only.');
    if(f.board==='CBSE'&&(f.examType||'Mixed')==='Mixed'&&(!list.some(q=>objectiveTypes.includes(q.type))||!list.some(q=>descTypes.includes(q.type))))throw Error('CBSE question papers require objective and descriptive questions.');
    if(list.some(q=>Number(q.subparts)>1&&!window.P4FPaperMath?.hasSubparts(q.question,Number(q.subparts))))throw Error('Each multi-part question needs the selected number of labelled subquestions.');
    if(new Set(list.map(q=>q.question.trim().toLowerCase())).size!==list.length)throw Error('Duplicate question. Please revise.');
  }
  function validPlan(){
    const core=[...inputs.filter(x=>!x.disabled)];if(hasObj())core.push($('#ps-mcq-count'),$('#ps-mcq-marks'));
    if(hasObj()&&!isIIT())core.push($('#ps-ar-count'),$('#ps-ar-marks'));if(hasDesc())core.push($('#ps-section-count'),...descControls.flatMap(c=>[c.name,c.type,c.count,c.marks,c.subparts]));
    const invalid=core.find(x=>!x.checkValidity());
    if(invalid){if($('#ps-pattern').contains(invalid))$('#ps-pattern').open=true;invalid.reportValidity();return null}
    const plan=slots();
    if(!plan.length||plan.length>LIMIT){$('#ps-pattern').open=true;status.textContent='Choose 1–30 questions.';return null}
    if(hasDesc()&&sectionSettings().some(s=>!s.name.trim())){$('#ps-pattern').open=true;status.textContent='Enter a name for each descriptive section.';return null}
    if(examType()==='Mixed'&&(!plan.some(q=>objectiveTypes.includes(q.type))||!plan.some(q=>descTypes.includes(q.type)))){
      $('#ps-pattern').open=true;status.textContent='CBSE question papers need objective and descriptive questions.';return null;
    }
    return plan;
  }
  const libraryFormats=new Map();
  const paperStore=window.P4FPaperLibrary.create(account.uid,services.paperCloud,(papers,info)=>{saved=papers;library();syncLabel(info)});
  saved=paperStore.list();
  function syncLabel(info){
    $('#ps-library-state').textContent=info.error||(info.pending?info.pending+' change(s) waiting for cloud sync':info.synced?'Synced to your Physics4Fun account':'Saved on this device');
  }
  function saveCurrent(allowNew=false){
    if(!rows.length||!draftFields||(!activePaperId&&!allowNew))return;
    const prev=saved.find(p=>p.id===activePaperId);
    const p=paperStore.save({...prev,id:activePaperId||undefined,fields:{...draftFields},blueprint:fromRows(rows),rows:structuredClone(rows)});
    activePaperId=p.id;return p;
  }
  function scheduleSave(){
    if(!activePaperId)return;
    clearTimeout(saveTimer);saveTimer=setTimeout(()=>{saveTimer=null;saveCurrent()},350);
  }
  function flush(){if(saveTimer){clearTimeout(saveTimer);saveTimer=null;if(activePaperId&&rows.length)saveCurrent()}}
  function newDraft(){flush();activePaperId=null}
  root.showView=(mode,switchView)=>{
    librarySwitch=switchView;$('#ps-create-view').hidden=mode==='library';$('#ps-library-view').hidden=mode!=='library';
    if(mode==='library'){if(saveTimer){clearTimeout(saveTimer);saveTimer=null;if(activePaperId&&rows.length)saveCurrent()}library();paperStore.sync()}
  };
  $('#ps-library-sync').onclick=()=>paperStore.sync();
  $('#ps-lib-clear').onclick=()=>{for(const id of ['board','grade','kind','subject','date'])$('#ps-lib-'+id).value='';$('#ps-lib-favorite').checked=false;library()};
  for(const id of ['search','board','grade','kind','subject','date','sort','favorite'])$('#ps-lib-'+id).addEventListener(id==='search'?'input':'change',library);
  function fromRows(list){
    const get=type=>{const matching=list.filter(q=>q.type===type);return {count:matching.length,marks:matching[0]?.marks??1}};
    return {mcq:get('MCQ'),ar:get('Assertion–reason'),sections:grouped(list.filter(q=>descTypes.includes(q.type))).map(g=>({name:g.name,type:g.items[0].q.type,count:g.items.length,marks:g.items[0].q.marks,subparts:g.items[0].q.subparts??1})).slice(0,MAX_SECTIONS)};
  }
  function restore(p){
    const f={...p.fields};if(!boardButtons.some(b=>b.dataset.board===f.board))f.board='CBSE';
    const list=normalize(p.rows,f);if(!f.examType)f.examType=list.some(q=>objectiveTypes.includes(q.type))?(list.some(q=>descTypes.includes(q.type))?'Mixed':'Objective'):'Descriptive';
    if(f.board==='IIT Foundation'&&list.some(q=>q.type!=='MCQ')){status.textContent='This older IIT draft contains non-MCQs. Reuse its MCQs from the question bank instead.';return}
    inputs.forEach(x=>{if(x.name==='source')x.value='';else if(['subtopic','fileName'].includes(x.name))x.value=f[x.name]||'';else if(x.type==='radio')x.checked=x.value===(f[x.name]??({kind:'Question paper',grade:'9',level:'Mixed',examType:'Mixed',optionStyle:'letters',sectionStyle:'letters',subpartStyle:'letters'}[x.name]));else if(x.name==='fontStyle')x.value=f.fontStyle||'Times New Roman';else if(f[x.name]!=null)x.value=f[x.name]});
    optionsForBoard(f.board);syncExam(f.exam);
    const bp=fromRows(list);
    $('#ps-mcq-count').value=bp.mcq.count;$('#ps-mcq-marks').value=bp.mcq.marks;
    if(!isIIT()){
      $('#ps-ar-count').value=bp.ar.count;$('#ps-ar-marks').value=bp.ar.marks;
      sectionData=(bp.sections??[]).slice(0,MAX_SECTIONS);
      $('#ps-section-count').value=sectionData.length;renderSections();
    }
    refreshBoard();updateFilename();
    clearPending();rows=structuredClone(list);draftFields=f;activePaperId=p.id;render();
  }
  function reuse(q){
    if(rows.length>=LIMIT){status.textContent='Maximum 30 questions.';return}
    const f=draftFields??fields();
    if(f.board==='IIT Foundation'&&q.type!=='MCQ'){status.textContent='IIT Foundation permits MCQs only.';return}
    if(rows.some(r=>r.question.trim().toLowerCase()===q.question.trim().toLowerCase())){status.textContent='This question is already in the draft.';return}
    let target=rows.find(r=>r.type===q.type&&r.marks===q.marks);
    if(!target){
      const plan=slots().find(s=>s.type===q.type&&s.marks===q.marks);
      target=plan;
    }
    const section=objectiveTypes.includes(q.type)?'A':(target?.section||String.fromCharCode(66+grouped(rows.filter(r=>descTypes.includes(r.type))).length));
    const sectionName=f.board==='IIT Foundation'?'Multiple-choice questions':objectiveTypes.includes(q.type)?'Objective questions':target?.sectionName||q.type;
    clearPending();rows.push({...q,question:questionText(q.question,q.type),section,sectionName});draftFields=f;render();scheduleSave();
  }
  function library(){
    const box=$('#ps-saved');box.replaceChildren();
    for(const [id,values] of [['board',['CBSE','IIT Foundation','ICSE','State Board']],['grade',Array.from({length:12},(_,i)=>String(i+1))],['subject',[...new Set(saved.map(p=>p.fields.subject).filter(Boolean))].sort()]]){
      const select=$('#ps-lib-'+id),previous=select.value;select.replaceChildren();node(select,'option','All '+(id==='grade'?'classes':id+'s')).value='';
      values.forEach(v=>node(select,'option',id==='grade'?'Class '+v:v).value=v);select.value=values.includes(previous)?previous:'';
    }
    const filter=id=>$('#ps-lib-'+id).value;
    const name=p=>p.fields.fileName?.trim()||[p.fields.exam,p.fields.topics].filter(Boolean).join(' · ')||'Untitled paper';
    const query=filter('search').trim().toLowerCase(),days=Number(filter('date'));
    const list=saved.filter(p=>(!query||[name(p),heading(p.fields)].join(' ').toLowerCase().includes(query))&&(!filter('board')||p.fields.board===filter('board'))&&(!filter('grade')||String(p.fields.grade)===filter('grade'))&&(!filter('kind')||p.fields.kind===filter('kind'))&&(!filter('subject')||p.fields.subject===filter('subject'))&&(!days||(p.createdAt&&Date.now()-p.createdAt<=days*86400000))&&(!$('#ps-lib-favorite').checked||p.favorite));
    list.sort((a,b)=>filter('sort')==='name'?name(a).localeCompare(name(b)):filter('sort')==='old'?(a.createdAt||0)-(b.createdAt||0):(b.createdAt||0)-(a.createdAt||0));
    $('#ps-lib-count').textContent=list.length===saved.length?list.length+' '+(list.length===1?'paper':'papers'):list.length+' of '+saved.length+' papers';
    const activeFilters=['board','grade','kind','subject','date'].filter(id=>filter(id)).length+Number($('#ps-lib-favorite').checked);
    $('#ps-lib-filter-count').textContent=activeFilters?'('+activeFilters+' active)':'';
    if(!list.length)node(box,'p',saved.length?'No matching papers.':'Your generated papers will appear here automatically.').className='ps-lib-empty';
    for(const p of list){
      const card=node(box,'article');card.className='ps-library-card';
      const row=node(card,'div');row.className='ps-lib-title';node(row,'h4',name(p));
      tool(row,'star',p.favorite?'Remove favourite':'Add favourite',()=>paperStore.save({...p,favorite:!p.favorite}),p.favorite?'ps-favorite':'');
      const meta=node(card,'p',[p.fields.board,'Class '+p.fields.grade,p.fields.subject,p.rows.length+' Q',p.rows.reduce((n,q)=>n+Number(q.marks||0),0)+' M'].filter(Boolean).join(' · '));meta.className='ps-lib-meta';meta.title=meta.textContent;
      node(card,'small',p.createdAt?new Date(p.createdAt).toLocaleString('en-IN',{timeZone:'Asia/Kolkata',dateStyle:'medium',timeStyle:'short'})+' IST':'Date unavailable').className='ps-lib-date';
      if(p.published)node(card,'small','Published').className='ps-lib-published';
      const options=node(card,'div');options.className='ps-lib-options';
      const scope=node(options,'select');scope.setAttribute('aria-label','Export content');[['paper','Paper only'],['solutions','Solutions'],['both','Paper + solutions']].forEach(([v,t])=>node(scope,'option',t).value=v);
      const fmt={value:libraryFormats.get(p.id)||'docx'};
      const formats=node(options,'div');formats.className='ps-lib-formats';formats.setAttribute('role','group');formats.setAttribute('aria-label','File format');
      const formatButtons=[];
      for(const v of ['docx','pdf']){
        const b=tool(formats,v,v.toUpperCase(),()=>{fmt.value=v;libraryFormats.set(p.id,v);formatButtons.forEach(([key,el])=>el.setAttribute('aria-pressed',String(key===v)))},'ps-format-pick',v.toUpperCase());
        b.setAttribute('aria-pressed',String(fmt.value===v));formatButtons.push([v,b]);
      }
      const actions=node(card,'div');actions.className='ps-lib-actions';
      tool(actions,'edit','Edit paper',async()=>{if(activePaperId!==p.id&&rows.length&&!await window.P4FUI.confirm('Open this saved paper?'))return;flush();restore(saved.find(x=>x.id===p.id)||p);librarySwitch?.('create')},'','Edit');
      tool(actions,'download','Download file',()=>run(()=>exportFile(p.fields,scope.value,fmt.value,'download',p.rows)),'','Download');
      tool(actions,'drive','Save to Drive',()=>run(()=>exportFile(p.fields,scope.value,fmt.value,'drive',p.rows)),'','Drive');
      tool(actions,'share','Share to WhatsApp',()=>run(()=>exportFile(p.fields,scope.value,fmt.value,'whatsapp',p.rows)),'','WhatsApp');
      tool(actions,'send','Share file',()=>run(()=>exportFile(p.fields,scope.value,fmt.value,'share',p.rows)),'','Share');
      const more=node(card,'details');more.className='ps-lib-more';node(more,'summary','More actions');const extra=node(more,'div');extra.className='ps-lib-actions';
      tool(extra,'copy','Duplicate paper',()=>{paperStore.save({...p,id:undefined,createdAt:Date.now(),published:false,favorite:false,fields:{...p.fields,fileName:name(p)+' – Copy'}});status.textContent='Copy added to your library.'},'','Copy');
      tool(extra,'print','Print paper',()=>run(()=>printPaper(scope.value,p.fields,p.rows)),'','Print');
      tool(extra,'publish',p.published?'Update published paper':'Publish to students',()=>run(async()=>{
        validate(p.rows,p.fields);if(!await window.P4FUI.confirm('Publish the questions (without answers) to '+p.fields.board+' Class '+p.fields.grade+' students?'))return;
        if(!services.publish)throw Error('Publishing unavailable.');await services.publish(p);paperStore.save({...p,published:true});status.textContent='Published to Assessments.';
      }),'','Publish');
      if(p.published)tool(extra,'eye','Unpublish paper',()=>run(async()=>{if(!await window.P4FUI.confirm('Remove this published paper from student Assessments?'))return;await services.unpublish(p);paperStore.save({...p,published:false});status.textContent='Unpublished.'}),'','Unpublish');
      tool(extra,'trash','Delete paper',()=>run(async()=>{if(!await window.P4FUI.confirm('Delete this saved paper?'))return;if(p.published)await services.unpublish(p);if(activePaperId===p.id){clearTimeout(saveTimer);activePaperId=null;rows=[];draftFields=null;render()}paperStore.remove(p.id)}),'ps-remove','Delete');
      const bank=node(more,'details');node(bank,'summary','Reuse individual questions');
      bank.ontoggle=()=>{if(!bank.open||bank.children.length>1)return;p.rows.forEach(q=>{const block=node(bank,'div');showMath(node(block,'p'),q.question);button(block,'Add to draft',()=>{reuse(q);librarySwitch?.('create')})})};
    }
    syncLabel(paperStore.status());
  }
  function generationDetails(f,plan){
    const base=heading(f);
    const groups=grouped(plan).map(g=>sectionLabel(g.section,f.sectionStyle)+': '+g.name+' ('+g.items.length+' Q)').join('; ');
    return (base+' · '+groups+' · Use LaTeX math delimiters for every mathematical expression in questions, options, answers and solutions. Use \\( ... \\) inline and \\[ ... \\] for display equations. Use \\frac for fractions, \\sqrt for roots, braced powers and subscripts, \\vec for vectors, and aligned equations for derivations. Never output raw Markdown code fences or plain slash fractions.').slice(0,1200);
  }
  async function requestBatch(plan,f,payload,excludeQuestions=[]){
    try{
      const data=await api({details:generationDetails(f,plan),slots:plan.map(({type,marks,subparts=1})=>({type,marks,subparts})),...payload,excludeQuestions});
      return data.questions;
    }finally{refreshQuota()}
  }
  function clearPending(message=''){
    pending=null;$('#ps-resume-controls').hidden=true;$('#ps-progress').textContent=message;
  }
  async function continuePending(){
    const job=pending;if(!job)return;
    const helper=window.P4FPaperDraft;if(!helper)throw Error('Refresh the dashboard to load the generation tools.');
    $('#ps-resume-controls').hidden=true;
    try{
      await helper.continueJob(job,rows,(batch,exclude)=>requestBatch(batch,job.f,job.payload,exclude),(list,done,total)=>{
        rows=list;draftFields=job.f;render();if(rows.length)saveCurrent(true);$('#ps-progress').textContent=done+' / '+total+' questions ready';
      },(done,total,count)=>{$('#ps-progress').textContent=done+' / '+total+' questions ready · Generating next '+count+'…'});
      validate(rows,job.f);
      clearPending(rows.length+' questions generated.');
      record('generation',{title:job.f.topics,board:job.f.board,grade:String(job.f.grade),count:rows.length,format:job.f.kind});status.textContent='Paper ready.';draft.scrollIntoView({block:'start',behavior:'smooth'});
    }catch(e){
      $('#ps-progress').textContent=job.offset+' / '+job.plan.length+' questions ready. '+e.message;
      $('#ps-resume-controls').hidden=false;
      throw Error((job.offset?job.offset+' questions retained. ':'')+e.message);
    }
  }
  $('#ps-resume').onclick=()=>run(continuePending);
  $('#ps-keep-draft').onclick=()=>clearPending('Generation stopped. Current questions retained.');
  function startGeneration(plan,f){
    newDraft();rows=[];draftFields=f;render();pending={plan:structuredClone(plan),f,payload:refs(),offset:0};
    return continuePending();
  }
  async function generateOne(plan,index,f){
    const previous=rows.filter((_,i)=>i!==index);
    const items=await requestBatch(plan,f,refs(),previous.map(q=>q.question.slice(0,400)));
    accept(plan,items,index,f);record('generation',{title:f.topics,board:f.board,grade:String(f.grade),count:1,format:'Regenerate'});
  }
  function accept(plan,items,index,f){
    const helper=window.P4FPaperDraft;if(!helper)throw Error('Refresh the dashboard to load the generation tools.');
    const result=helper.prepare(plan,items,f,index==null?[]:rows.filter((_,i)=>i!==index));
    const next=index==null?result:rows.map((q,i)=>i===index?result[0]:q);
    if(index==null){validate(next,f);newDraft();clearPending()}
    rows=next;draftFields=f;render();saveCurrent(true);if(index==null)draft.scrollIntoView({block:'start',behavior:'smooth'});
  }
  function printPaper(mode,f=draftFields??fields(),list=rows){
    validate(list,f);
    const w=window.open('','_blank');if(!w)throw Error('Allow pop-ups to print.');
    const exporter=window.P4FPaperExport;
    if(!exporter){w.close();throw Error('Export tools did not load. Refresh the page.')}
    w.document.title=f.fileName||f.exam||'Physics4Fun';
    exporter.printLayout(w.document,f,list,mode);
    w.document.close();w.print();record('export',{title:f.topics,format:'Print',count:list.length});
  }
  // Inline vector icons, with accessible labels and fixed compact hit areas.
  const iconPaths={
    star:'<path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z"/>',
    copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 5V4H4v12h1"/>',
    publish:'<path d="M12 19V4m-6 6 6-6 6 6M4 19v2h16v-2"/>',
    spark:'<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5Z"/>',
    refresh:'<path d="M20 11a8 8 0 1 0-2.4 5.7L21 13"/><path d="M21 5v8h-8"/>',
    trash:'<path d="M4 7h16M9 7V4h6v3m3 0-1 13H7L6 7m4 4v5m4-5v5"/>',
    edit:'<path d="m5 16-1 4 4-1L20 7l-4-4L5 16Zm9-11 4 4"/>',
    check:'<path d="m5 12 4 4L19 6"/>',
    chevron:'<path d="m6 9 6 6 6-6"/>',
    eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    save:'<path d="M5 3h12l4 4v14H3V3h2Zm2 0v7h10V3M7 21v-7h10v7"/>',
    download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4"/>',
    file:'<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7"/>',
    share:'<path d="M20 11.5a8.5 8.5 0 0 1-12.8 7.4L3 20l1.1-4.1A8.5 8.5 0 1 1 20 11.5Z"/><path d="M9 8c.5 3 2 4.5 5 5l1-1 2 1c0 2-1 3-3 2-4-1-7-4-7-7 0-1 1-2 2-2l1 2-1 1"/>',
    drive:'<path d="M9 3h6l7 12-3 6H5l-3-6L9 3Zm0 0 7 12m6 0H8M5 21l4-6"/>',
    send:'<circle cx="6" cy="12" r="3"/><circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.5 10.5 7-4m-7 7 7 4"/>',
    print:'<path d="M7 8V3h10v5M6 17H3V9h18v8h-3M7 14h10v7H7z"/>'
  };
  const brandIcons={
    drive:'<path fill="#34A853" d="M8 2L0 16l4 7 8-14z"/><path fill="#FBBC04" d="M8 2h8l8 14h-8z"/><path fill="#4285F4" d="M4 23h16l4-7H8z"/>',
    share:'<path fill="#25D366" d="M12 1a11 11 0 0 0-9.5 16.5L1 23l5.7-1.5A11 11 0 1 0 12 1z"/><path fill="#fff" d="M12 3a9 9 0 0 0-7.8 13.5l.3.5-.9 3.4 3.5-.9.5.3A9 9 0 1 0 12 3zm-3.7 4c.3-.3.7-.3 1-.1l1.4 2.4c.2.4-.1.8-.7 1.4.6 1.5 1.9 2.7 3.4 3.4.6-.7 1-1 1.4-.7l2.4 1.3c.3.2.3.7.1 1.1-1 1.8-3.5 1.1-5.4.1-2.1-1.1-4.2-3.4-4.9-5.7-.5-1.5.1-2.6.7-3.2z"/>',
    pdf:'<path fill="#D9272E" d="M5 1h10l5 5v15a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2Z"/><path fill="#F6A6A6" d="M15 1v5h5Z"/><path fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" d="M6.6 18c2.1-2.5 4.8-7.9 4.6-10.2-.2-2.1-2.5.1-1 3.6 1.5 3.4 5.4 5.5 7.2 4.6 1.7-.9-1.5-2.6-5.8-1.4-3.4 1-6.5 3-5 3.4Z"/>',
    docx:'<path fill="#185ABD" d="M7 1h10l5 5v15a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2Z"/><path fill="#79B5F4" d="M17 1v5h5Z"/><path stroke="#D5E9FF" stroke-width="1.4" stroke-linecap="round" d="M14 10h5m-5 4h5m-5 4h5"/><rect x="1" y="6" width="13" height="13" rx="1.8" fill="#103F91"/><path fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" d="m3.5 10 1.6 5.2L7.5 11l2.2 4.2 1.8-5.2"/>'
  };
  function icon(parent,name){
    const span=node(parent,'span');span.className='ps-icon-wrap';span.setAttribute('aria-hidden','true');const brand=brandIcons[name];
    span.innerHTML='<svg class="ps-control-icon '+(brand?'ps-brand-icon':'')+'" viewBox="0 0 24 24" aria-hidden="true">'+(brand?brand:'<g stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" fill="none">'+iconPaths[name]+'</g>')+'</svg>';return span;
  }
  function tool(parent,name,label,fn,theme='',visible=''){
    const b=button(parent,'',fn);b.className=visible?'ps-tool '+theme:'ps-icon-btn '+theme;
    b.title=label;b.setAttribute('aria-label',label);icon(b,name);if(visible)b.append(visible);return b;
  }
  function grow(el){
    el.style.height='auto';el.style.height=Math.max(36,el.scrollHeight+2)+'px';
  }
  // A source editor is paired with an editable mathematical preview. Tapping
  // an equation edits just that formula; the rest of the question is unchanged.
  function mathEditor(parent,label,q,k){
    const box=node(parent,'div');box.className='ps-math-field';
    const caption=node(box,'strong',label);caption.className='ps-field-title';
    const preview=node(box,'div');preview.className='ps-edit-preview';
    const source=labeled(box,'Edit text & notation','textarea');source.rows=1;source.value=q[k]||'';
    const insert=button(box,'＋ Equation',()=>openEquation());insert.className='ps-insert-equation';
    const panel=node(box,'div');panel.className='ps-equation-panel';panel.hidden=true;
    const formula=labeled(panel,'Equation','textarea');formula.rows=1;
    const symbols=node(panel,'div');symbols.className='ps-math-tools';
    const templates=[
      ['a⁄b','Fraction',String.raw`\frac{a}{b}`,6,1],
      ['√x','Square root',String.raw`\sqrt{x}`,6,1],
      ['xⁿ','Power','x^{2}',0,1],
      ['x₁','Subscript','x_{1}',0,1],
      ['v⃗','Vector',String.raw`\vec{v}`,5,1],
      ['î','Unit vector',String.raw`\hat{i}`,5,1],
      ['θ','Theta',String.raw`\theta`,6,0],
      ['°','Degrees',String.raw`60^\circ`,0,2],
      ['±','Plus or minus',String.raw`\pm`,3,0],
      ['×','Multiply',String.raw`\times`,6,0]
    ];
    const formulaPreview=node(panel,'div');formulaPreview.className='ps-edit-preview';
    let selected=null;
    function renderFormula(){showMath(formulaPreview,formula.value.trim()?'$'+formula.value+'$':'Enter an equation.');grow(formula)}
    for(const [symbol,name,tex,offset,length] of templates){
      const b=button(symbols,symbol,()=>{
        const start=formula.selectionStart??formula.value.length,end=formula.selectionEnd??start;
        formula.setRangeText(tex,start,end,'end');formula.focus();formula.setSelectionRange(start+offset,start+offset+length);renderFormula();
      });b.title=name;b.setAttribute('aria-label',name);
    }
    function openEquation(part){
      const start=part?.start??source.selectionStart??source.value.length,end=part?.end??source.selectionEnd??start;
      selected={start,end,display:!!part?.display};
      formula.value=part?.tex??source.value.slice(start,end).replace(/^\$\$?|\$\$?$/g,'');
      panel.hidden=false;renderFormula();formula.focus();formula.select();
    }
    formula.oninput=renderFormula;
    const controls=node(panel,'div');controls.className='ps-math-tools';
    button(controls,'Apply equation',()=>{
      if(!selected)return;
      const tex=formula.value.trim().replace(/^\$\$?|\$\$?$/g,''),delimiter=selected.display?'$$':'$';
      source.setRangeText(tex?delimiter+tex+delimiter:'',selected.start,selected.end,'end');
      panel.hidden=true;selected=null;change();source.focus();
    }).className='primary';
    button(controls,'Cancel',()=>{panel.hidden=true;selected=null});
    function refresh(){showMath(preview,source.value||'Enter '+label.toLowerCase()+'.',openEquation);grow(source)}
    function change(){q[k]=source.value;refresh();scheduleSave()}
    source.oninput=()=>{panel.hidden=true;selected=null;change()};
    refresh();
    return {source,refresh,openEquation,close(){panel.hidden=true;selected=null}};
  }
  function exportFile(f,mode,format,action,list=rows){
    const report=message=>{status.textContent=message;const el=draft.querySelector('.ps-export-notice');if(el)el.textContent=message};
    validate(list,f);
    const exporter=window.P4FPaperExport;
    if(!exporter)throw Error('Export tools did not load. Refresh the page and try again.');
    format=String(format).toLowerCase();if(!['docx','pdf'].includes(format))throw Error('Select DOCX or PDF.');
    const file=exporter.file(f,list,mode,format);if(!file.name.toLowerCase().endsWith('.'+format)||file.type!==(format==='docx'?'application/vnd.openxmlformats-officedocument.wordprocessingml.document':'application/pdf'))throw Error('Export format mismatch. Refresh the page.');const meta={title:f.topics,format:format.toUpperCase(),count:list.length};
    if(action==='whatsapp'||action==='share'){
      let canShare=false;try{canShare=!!(navigator.share&&navigator.canShare&&navigator.canShare({files:[file]}))}catch{}
      if(canShare)return navigator.share({files:[file]}).then(()=>{record('share',meta);report('Shared '+file.name+' via your device.')}).catch(e=>{if(e.name==='AbortError'){report('Sharing cancelled.');return}report('Unable to share this '+format.toUpperCase()+' file. Use Download and attach it manually.')});
      if(action==='whatsapp'){window.open('https://wa.me/?text='+encodeURIComponent(file.name),'_blank','noopener');report('WhatsApp opened. This browser cannot attach files directly. Use Download to attach the selected '+format.toUpperCase()+' file manually.');return}
      report('File sharing is not supported by this browser. Use Download to attach the selected '+format.toUpperCase()+' file manually.');return;
    }
    if(action==='drive'){
      const state=drive?.state();
      if(state?.folder&&(state.phase==='connected'||(state.linked&&state.phase==='expired'))){
        return drive.save(file).then(data=>{
          if(data){
            record('drive',meta);report('Saved to '+data.folderName+': '+file.name);
            driveMessage.textContent='Saved: '+file.name+' · '+data.folderName;
            driveLink.href='https://drive.google.com/open?id='+encodeURIComponent(data.id);driveLink.hidden=false;
          }else report('Drive saving cancelled.');
        });
      }
      openDriveProfile();
      report('Connect Google Drive and choose a folder in Profile, then tap Drive again to save.');
      return;
    }
    exporter.download(file);record('export',meta);report(format.toUpperCase()+' file downloaded.');
  }
  let exportMode='paper';
  function render(){
    draft.replaceChildren();status.textContent='';
    if(!rows.length){draftFields=null;return}
    const f=draftFields??fields();
    const top=node(draft,'div');top.className='ps-draft-header';
    node(top,'h3',f.fileName?.trim()||'Your paper');node(top,'strong',rows.length+' Q · '+rows.reduce((n,q)=>n+Number(q.marks),0)+' M').className='ps-draft-count';
    node(draft,'p',heading(f)).className='ps-draft-meta';
    const format=node(draft,'div');format.className='ps-file-controls';node(format,'span','Export');
    const scope=node(format,'select');scope.setAttribute('aria-label','Export content');
    [['paper','Question paper'],['solutions','Answer key & solutions'],['both','Paper + solutions']].forEach(([v,t])=>node(scope,'option',t).value=v);
    scope.value=exportMode;scope.onchange=()=>{exportMode=scope.value};
    
    const bar=node(draft,'div');bar.className='ps-export-bar';
    tool(bar,'pdf','Download PDF',()=>run(()=>exportFile(f,scope.value,'pdf','download')),'ps-file-pdf','PDF');
    tool(bar,'docx','Download Word DOCX',()=>run(()=>exportFile(f,scope.value,'docx','download')),'ps-file-docx','DOCX');
    tool(bar,'print','Print selected content',()=>run(()=>printPaper(scope.value)),'','Print');
    tool(bar,'save','Save in Paper Library',()=>run(()=>{validate(rows,f);saveCurrent(true);status.textContent='Saved in Paper Library.'}),'ps-save');
    const shareRow=node(draft,'div');shareRow.className='ps-share-row';
    const fmt=node(shareRow,'select');fmt.setAttribute('aria-label','Sharing file type');['docx','pdf'].forEach(v=>node(fmt,'option',v.toUpperCase()).value=v);
    tool(shareRow,'drive','Save to your selected Google Drive folder',()=>run(()=>exportFile(f,scope.value,fmt.value,'drive')),'ps-drive','Save to Drive');
    tool(shareRow,'share','Share to WhatsApp',()=>run(()=>exportFile(f,scope.value,fmt.value,'whatsapp')),'ps-share','WhatsApp');
    tool(shareRow,'send','Share actual file using your device',()=>run(()=>exportFile(f,scope.value,fmt.value,'share')),'','Share file');
    node(draft,'small','Share file opens the system file-share menu. WhatsApp uses the device file-share menu when available, otherwise opens WhatsApp after downloading the file.').className='ps-muted';
    const notice=node(draft,'output');notice.className='ps-export-notice';notice.setAttribute('role','status');
    let n=0;
    grouped(rows).forEach(g=>{
      const head=node(draft,'h4');head.className='ps-group';node(head,'span',(f.board==='IIT Foundation'?'':'Section '+sectionLabel(g.section,f.sectionStyle)+' · ')+g.name);
      node(head,'span',g.items.length+' Q · '+g.items.reduce((sum,x)=>sum+Number(x.q.marks),0)+' M'+(g.items.every(x=>x.q.marks===g.items[0].q.marks)?' · '+g.items[0].q.marks+' each':'')).className='ps-section-count';
      g.items.forEach(({q,i})=>{
        const a=node(draft,'article');a.className='ps-question-card';
        const number=++n,line=node(a,'div');line.className='ps-question-line';
        node(line,'span',String(number)).className='ps-q-number';
        const content=node(line,'div');content.className='ps-question-content';
        const read=node(content,'div');read.className='ps-readable';
        const editors=node(content,'div');editors.className='ps-editors';editors.hidden=true;
        let entries=[];
        const actions=node(a,'div');actions.className='ps-q-actions';
        const solution=node(a,'div');solution.className='ps-solution';solution.hidden=true;
        const answer=node(solution,'div');answer.className='ps-answer-line';
        const explanation=node(solution,'div');explanation.className='ps-readable';
        tool(actions,'refresh','Regenerate question '+number,()=>{
          a.classList.add('ps-regenerating');a.setAttribute('aria-busy','true');
          return run(async()=>{try{await generateOne([{type:q.type,marks:q.marks,section:q.section,sectionName:q.sectionName,subparts:q.subparts??1}],i,f)}finally{a.classList.remove('ps-regenerating');a.setAttribute('aria-busy','false')}});
        },'ps-refresh');
        const edit=tool(actions,'edit','Edit question '+number,()=>setEditing(editors.hidden));
        tool(actions,'trash','Remove question '+number,()=>{clearPending();rows.splice(i,1);if(!rows.length&&activePaperId){paperStore.remove(activePaperId);activePaperId=null}render();scheduleSave()},'ps-remove');
        const toggle=button(actions,'',()=>{solution.hidden=!solution.hidden;syncSolutionToggle()});
        toggle.className='ps-solution-toggle';toggle.setAttribute('aria-expanded','false');
        function syncSolutionToggle(){toggle.textContent=solution.hidden?'View Solution':'Hide Solution';icon(toggle,'chevron');toggle.setAttribute('aria-expanded',String(!solution.hidden))}
        syncSolutionToggle();
        function editEquation(index,part){setEditing(true,false);entries[index].openEquation(part)}
        function refreshRead(){
          const math=window.P4FPaperMath,parts=math?.optionParts(q.question,q.type);
          const numeric=objectiveTypes.includes(q.type)?f.optionStyle:'letters';
          if(parts?.options.length){
            read.replaceChildren();showMath(node(read,'div'),parts.stem,part=>editEquation(0,part));
            const options=node(read,'div');options.className='ps-option-grid';options.dataset.columns=parts.columns;
            parts.options.forEach(o=>showMath(node(options,'div'),math.optionLabels(o.text,numeric),part=>editEquation(0,{...part,start:part.start+o.start,end:part.end+o.start})));
          }else showMath(read,q.question||'Tap edit to enter the question.',part=>editEquation(0,part));
          // Answer label is a separate text node so formula offsets refer to the answer itself.
          answer.replaceChildren();node(answer,'span','Answer: ');showMath(node(answer,'span'),math?.optionLabels(q.answer||'—',numeric)??q.answer,part=>editEquation(1,part));
          showMath(explanation,math?.optionLabels(q.solution||'—',numeric)??q.solution,part=>editEquation(2,part));
        }
        function setEditing(editing,focus=true){
          editors.hidden=!editing;read.hidden=editing;solution.hidden=true;toggle.hidden=editing;syncSolutionToggle();
          edit.replaceChildren();icon(edit,editing?'check':'edit');edit.title=editing?'Done editing':'Edit question';edit.setAttribute('aria-label',editing?'Done editing':'Edit question');
          edit.setAttribute('aria-pressed',String(editing));
          if(editing){if(!entries.length)entries=Object.entries(labels).map(([k,label])=>mathEditor(editors,label,q,k));entries.forEach(e=>e.refresh());if(focus)entries[0].source.focus()}
          else{entries.forEach(e=>e.close());q.question=questionText(q.question,q.type);if(Number(q.subparts)>1&&window.P4FPaperMath)for(const k of Object.keys(labels)){q[k]=window.P4FPaperMath.subpartLabels(q[k],f.subpartStyle)}entries[0].source.value=q.question;refreshRead();scheduleSave()}
        }
        refreshRead();if(!q.question?.trim())setEditing(true,false);
      });
    });
  }
  async function run(fn){
    const lock=$('fieldset');lock.disabled=true;status.textContent='Working…';
    try{await fn();if(status.textContent==='Working…')status.textContent=''}
    catch(e){status.textContent=e.message;status.scrollIntoView({block:'nearest'})}
    finally{lock.disabled=false}
  }
  root.querySelectorAll('[data-do]').forEach(b=>b.onclick=async()=>{
    const plan=validPlan();if(!plan)return;
    const action=b.dataset.do,box=$('#ps-json'),f=fields();
    if(action==='prompt'){
      box.value='Create a school assessment for '+generationDetails(f,plan)+'. Return only JSON {"questions":[{"chapter":"...","question":"...","answer":"...","solution":"..."}]} with one item per slot in order. Include four options in MCQs and assertion-reason questions, each on its own line (A), (B), (C), (D). Do not include question numbers, MCQ tags or marks in question text. Include full case passages, stepwise solutions and units. For descriptive slots with subparts greater than one, include exactly that number of related subquestions on separate lines (a), (b), (c), etc., with matching answer and solution labels. Marks are the combined total for the question. Enclose every mathematical expression (including in options, answers and solutions) in $...$ for inline math or $$...$$ for display math. Use standard LaTeX for fractions, radicals, powers, subscripts, vectors, Greek letters and SI notation; escape backslashes correctly for JSON. Slots: '+JSON.stringify(plan)+'\nSource notes: '+$('[name=source]').value;
      if(attachments.length)status.textContent='External prompt includes pasted notes only. Attach your reference files separately in the external chat.';box.focus();box.select();return;
    }
    if(rows.length&&!await window.P4FUI.confirm('Replace the current draft?'))return;
    run(()=>{
      if(action==='generate')return startGeneration(plan,f);
      if(action==='import'){
        let data;try{data=JSON.parse(box.value.trim().replace(/^\x60{3}(json)?|\x60{3}$/gi,''))}catch{throw Error('Paste a valid JSON reply from your AI chat.')}
        return accept(plan,data.questions,null,f);
      }
      newDraft();clearPending();rows=plan.map(s=>({...s,chapter:f.topics,question:'',answer:'',solution:''}));
      draftFields=f;render();
    });
  });
  $('[name=fileName]').addEventListener('input',()=>{if(draftFields){draftFields.fileName=$('[name=fileName]').value;const title=draft.querySelector('.ps-draft-header h3');if(title)title.textContent=draftFields.fileName.trim()||'Your paper';scheduleSave()}});
  root.querySelectorAll('[name=optionStyle]').forEach(x=>x.addEventListener('change',()=>{if(draftFields&&rows.length){draftFields={...draftFields,optionStyle:x.value};render();scheduleSave()}}));
  root.querySelectorAll('[name=sectionStyle],[name=subpartStyle]').forEach(x=>x.addEventListener('change',()=>{
    if(!draftFields||!rows.length)return;
    draftFields={...draftFields,[x.name]:x.value};
    if(x.name==='subpartStyle')rows=rows.map(q=>Number(q.subparts)>1?{...q,...Object.fromEntries(Object.keys(labels).map(k=>[k,window.P4FPaperMath?.subpartLabels(q[k],x.value)??q[k]]))}:q);
    render();scheduleSave();
  }));
  for(const [selector,name] of [['[data-do=generate]','spark'],['[data-do=manual]','file'],['#ps-analyze','spark']]){const b=$(selector);if(b){b.textContent=b.textContent.replace('✦ ','');const art=icon(b,name);b.prepend(art);b.classList.add('ps-generation-icon')}}
  syncExam();renderSections();refreshBoard();updateFilename();library();paperStore.sync();refreshDrive();
  return root;
};












