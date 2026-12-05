/* ------------------------------------------------------------------
   The editor layer: mode, toolbar, Playbook / Changes / Comments.

   This is the enhancement prototype's own file, kept word for word.
   It is left verbatim on purpose: it is the design, it is still being
   drawn, and every edit made here is a divergence somebody has to
   reconcile by hand the next time a new copy arrives. Anything this
   app needs doing differently is done in xeditor-attach.js, which is
   the only file that knows both sides.

   What it offers the rest of the app, and all it offers:

     window.xeKit.tb()      the toolbar's markup
     window.xeKit.mode()    the mode button's markup
     window.xeKit.bind(el)  wire a pane that already has both
     window.xeEnhance(p,o)  insert all of it into a pane, then wire it
     window.xeMode()        'edit' | 'suggest' | 'view'
     window.xeRegroup(p)    re-group del/ins into changes after an edit

   xeEnhance expects five hooks in the pane it is given: .fl-ph (the
   header, holding [data-fl="exp"]), .fl-paper, .fl-art (the
   contenteditable article), .fl-side and .fl-pg. This app's panes are
   named doc-* and rq-*, so xeditor-attach.js puts those five classes
   on the elements that already play those parts rather than renaming
   anything here.

   One line in this file is not the prototype's: the window.xeDraw export
   beside the others, marked where it sits. The two functions that fill
   the side panel are private and only xeEnhance calls them, so a pane
   that brings its own panel had no way to fill it. Everything else is
   untouched.

   Modes: Suggesting is the default, and it is the one that matters —
   edits are tracked as del/ins for review rather than going straight
   in. Editing applies them immediately; Viewing is read-only.
   ------------------------------------------------------------------ */


/* ---------- editor layer on the document pane: mode, toolbar, Playbook / Changes / Comments ---------- */
(function(){
const SV=(p,c='',w=1.5)=>`<svg class="xe-i ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const CH=SV('<path d="m8 10 4 4 4-4"/>','s',1.6),TK=SV('<path d="m5 12.5 4.5 4.5L19 7.5"/>','',1.8),XX=SV('<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>','',1.6);
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let MODE='suggest',TAB='pb',CLEAN=false,ZOOM=1;
let OPEN=-1;const OPEN_CHK=i=>OPEN===i;
let CMTS=[{who:'Matt Rivera',av:'MR',t:'2h',q:'Limitation of Liability',p:'Northwind pushed back on the cap last year. Do we open at twenty-four months and hold at eighteen?',r:[{who:'Grace Coleman',t:'1h',p:'Eighteen is our floor. Open at twenty-four and trade it for the data super-cap.'}]},{who:'Grace Coleman',av:'GC',t:'40m',q:'Governing Law',p:'Fine with this. Flagging that their DPA points somewhere else.'}];
const DOC_CM={msa:CMTS,nda:[{who:'Matt Rivera',av:'MR',t:'25m',q:'1. Purpose',p:'Can we narrow the purpose to the analytics pilot? “Data analytics partnership” reads broad.',r:[{who:'Grace Coleman',t:'10m',p:'Agreed. Suggest “evaluating the Lumen analytics pilot”.'}]},{who:'Grace Coleman',av:'GC',t:'1h',q:'5. Term',p:'Three years matches our standard. If Northwind asks for five, we can agree to five for trade secrets only.'}]};
const TB=`<div class="xe-tb" role="toolbar" aria-label="Formatting">
<button class="xe-b" data-xc="undo" data-tip="Undo">${SV('<path d="M9.5 6.5 5.5 10.5l4 4"/><path d="M5.5 10.5h9a4.5 4.5 0 0 1 0 9H12"/>')}</button>
<button class="xe-b" data-xc="redo" data-tip="Redo">${SV('<path d="m14.5 6.5 4 4-4 4"/><path d="M18.5 10.5h-9a4.5 4.5 0 0 0 0 9H12"/>')}</button>
<span class="xe-s"></span>
<button class="xe-b xe-dd" data-xm="zoom"><span class="xe-zt">100%</span>${CH}</button>
<span class="xe-s"></span>
<button class="xe-b xe-dd" data-xm="style"><span class="xe-st">Normal</span>${CH}</button>
<button class="xe-b xe-dd" data-xm="size"><span class="xe-sz">11</span>${CH}</button>
<span class="xe-s"></span>
<button class="xe-b" data-xc="bold" data-tip="Bold">${SV('<path d="M7.5 5h5.25a3.25 3.25 0 0 1 0 6.5H7.5zM7.5 11.5h6a3.5 3.5 0 0 1 0 7h-6z"/>','',1.9)}</button>
<button class="xe-b" data-xc="italic" data-tip="Italic">${SV('<path d="M10.5 5h7M6.5 19h7M14 5l-4 14"/>')}</button>
<button class="xe-b" data-xc="underline" data-tip="Underline">${SV('<path d="M7.5 5v6.25a4.5 4.5 0 0 0 9 0V5M6 19.5h12"/>')}</button>
<button class="xe-b" data-xc="strikeThrough" data-tip="Strikethrough">${SV('<path d="M16.25 7.75C15.7 6 14.1 5 12 5c-2.5 0-4.25 1.25-4.25 3.1 0 1.1.55 1.9 1.55 2.4M4.5 12h15M8 15.75C8.55 17.75 10.15 19 12.4 19c2.6 0 4.35-1.3 4.35-3.25 0-.6-.15-1.1-.45-1.5"/>')}</button>
<span class="xe-s"></span> <button class="xe-b" data-xc="link" data-tip="Link">${SV('<path d="M10.5 13.5a3.5 3.5 0 0 0 5 0l3-3a3.54 3.54 0 0 0-5-5l-.75.75"/><path d="M13.5 10.5a3.5 3.5 0 0 0-5 0l-3 3a3.54 3.54 0 0 0 5 5l.75-.75"/>')}</button>
<button class="xe-b xe-dd xe-ins" data-xm="layout" data-tip="Layout">${SV('<rect x="4.5" y="4" width="15" height="16" rx="2.5"/><path d="M4.5 9.5h15M10 9.5V20"/>')}${CH}</button>
<button class="xe-b xe-dd xe-ins" data-xm="insert" data-tip="Insert">${SV('<path d="M12 6.5v11M6.5 12h11"/>')}${CH}</button>
<button class="xe-b" data-xc="comment" data-tip="Comment">${SV('<path d="M4.5 7a2.5 2.5 0 0 1 2.5-2.5h10A2.5 2.5 0 0 1 19.5 7v6.5A2.5 2.5 0 0 1 17 16h-5.5l-4 3.5V16H7a2.5 2.5 0 0 1-2.5-2.5z"/>')}</button>
 <span class="xe-s"></span> <button class="xe-b" data-xc="insertUnorderedList" data-tip="Bulleted list">${SV('<path d="M10 7h9.5M10 12h9.5M10 17h9.5"/><circle cx="5.75" cy="7" r="1.1" fill="currentColor" stroke="none"/><circle cx="5.75" cy="12" r="1.1" fill="currentColor" stroke="none"/><circle cx="5.75" cy="17" r="1.1" fill="currentColor" stroke="none"/>')}</button>
<button class="xe-b" data-xc="insertOrderedList" data-tip="Numbered list">${SV('<path d="M10.5 7h9M10.5 12h9M10.5 17h9"/><path d="M4.75 5.75 6 5v4.25M5 9.25h2" stroke-width="1.3"/><path d="M4.75 14.5c.15-.6.65-1 1.3-1 .75 0 1.25.45 1.25 1.05 0 .4-.2.7-.55 1L4.75 18.5H7.5" stroke-width="1.3"/>')}</button>
<button class="xe-b xe-al" data-xm="align" data-tip="Align">${SV('<path d="M4.5 6.5h15M4.5 10.5h15M4.5 14.5h15M4.5 18.5h9"/>')}${CH}</button> <span class="xe-sp"></span>
</div>`;
const MODEB=()=>`<button type="button" class="xe-mode" data-xm="mode" data-m="${MODE}"><i></i><span>${{edit:'Editing',suggest:'Suggesting',view:'Viewing'}[MODE]}</span>${CH}</button>`;

window.xeRegroup=p=>regroup(p);window.xeMode=()=>MODE;
window.xeKit={mode:()=>MODEB(),tb:()=>TB,bind:p=>bind(p)};
/* ADDED HERE, and the only line in this file that is not the prototype's.
   Everything that draws the side panel is private, and the only public way
   to fill it is xeEnhance, which also insists on building the panel itself
   out of .fl-ph / .fl-paper / .fl-side. A pane that supplies its own panel
   — which is what xeKit.bind is for — therefore had no way to put anything
   in it, so Comments stayed empty for good and Changes only filled on the
   next mode switch. These are the two draws, handed out under the same
   object. Delete this line when the prototype grows a way of its own. */
window.xeDraw={chg:p=>drawChg(p),cmt:p=>drawCmt(p)};
window.xeEnhance=function(p,o){
 CMTS=DOC_CM.msa;
 const hd=p.querySelector('.fl-ph'),exp=hd&&hd.querySelector('[data-fl="exp"]');if(!hd||!exp)return;
 exp.insertAdjacentHTML('beforebegin',MODEB());
 const paper=p.querySelector('.fl-paper');(paper||hd).insertAdjacentHTML(paper?'afterbegin':'afterend',TB);
 const art=p.querySelector('.fl-art');art.setAttribute('contenteditable',MODE!=='view');art.setAttribute('spellcheck','false');
 p.classList.toggle('xe-view',MODE==='view');p.classList.toggle('xe-clean',CLEAN);
 if(ZOOM!==1){art.style.zoom=ZOOM;p.querySelector('.xe-zt').textContent=Math.round(ZOOM*100)+'%'}
 /* group del/ins into changes */
 let gx=0;art.querySelectorAll('p,li').forEach(par=>{let last=null;[...par.childNodes].forEach(n=>{if(n.nodeType===1&&(n.tagName==='DEL'||n.tagName==='INS')){if(!last)last='x'+(++gx);n.dataset.x=last}else if(n.nodeType===3&&!n.textContent.trim()){}else last=null})});
 /* side tabs, only where the side is a playbook list */
 const side=p.querySelector('.fl-side');
 if(side&&/redlined/.test(o.title||'')){
  const inner=document.createElement('div');inner.className='xe-pv on';inner.dataset.v='pb';while(side.firstChild)inner.appendChild(side.firstChild);
  side.innerHTML=`<div class="xe-tabs" role="tablist"><button class="xe-t" role="tab" data-xt="pb">Playbook</button><button class="xe-t" role="tab" data-xt="chg">Changes <em class="xe-nc"></em></button><button class="xe-t" role="tab" data-xt="cmt">Comments <em>${CMTS.length}</em></button></div>`;
  side.appendChild(inner);side.insertAdjacentHTML('beforeend','<div class="xe-pv" data-v="chg"></div><div class="xe-pv" data-v="cmt"></div>');
  side.classList.add('xe-side');drawChg(p);drawCmt(p);tab(p,TAB)}
 else if(side&&side.querySelector('.fl-fl')){
  CMTS=DOC_CM.nda;p.classList.add('xe-nda');
  const rs=document.createElement('aside');rs.className='fl-side xe-side xe-rside';rs.setAttribute('aria-label','Changes and comments');
  const CI=SV('<path d="M4.5 7a2.5 2.5 0 0 1 2.5-2.5h10A2.5 2.5 0 0 1 19.5 7v6.5A2.5 2.5 0 0 1 17 16h-5.5l-4 3.5V16H7a2.5 2.5 0 0 1-2.5-2.5z"/>'),GI=SV('<path d="M5 6.5h9M5 11h6M5 15.5h4"/><path d="m13.5 17.5 1.8 1.8 3.7-4.3"/>');
  rs.innerHTML=`<div class="xe-rail" role="toolbar" aria-label="Review"><button type="button" data-xr="chg" aria-label="Changes" data-tip="Changes">${GI}<em class="xe-rn xe-rnc"></em></button><button type="button" data-xr="cmt" aria-label="Comments" data-tip="Comments">${CI}<em class="xe-rn">${CMTS.length}</em></button></div><div class="xe-rdh"><div class="xe-tabs" role="tablist"><button class="xe-t rpt" role="tab" data-xt="chg" aria-label="Changes" data-tip="Changes"><svg class="xe-i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5h4l10.2-10.2a2.1 2.1 0 0 0-3-3L5 16.5Z"/><path d="M13.5 8l3 3"/><path d="M13 19.5h7"/></svg><span class="lb">Changes</span><em class="xe-nc"></em></button><button class="xe-t rpt" role="tab" data-xt="cmt" aria-label="Comments" data-tip="Comments"><svg class="xe-i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5.5h14a1.5 1.5 0 0 1 1.5 1.5v8.5A1.5 1.5 0 0 1 19 17h-8l-4.5 3.5V17H5a1.5 1.5 0 0 1-1.5-1.5V7A1.5 1.5 0 0 1 5 5.5Z"/></svg><span class="lb">Comments</span><em>${CMTS.length}</em></button></div><button type="button" class="xe-rx" data-xr="x" aria-label="Close panel" data-tip="Close">${SV('<path d="M6 6l12 12M18 6 6 18"/>','',1.6)}</button></div><div class="xe-pv" data-v="chg"></div><div class="xe-pv" data-v="cmt"></div>`;
  p.querySelector('.fl-pg').appendChild(rs);
  rs.addEventListener('click',ev=>{const b=ev.target.closest('[data-xr]');if(!b)return;const k=b.dataset.xr;if(k==='x'){rs.classList.remove('open');return}if(rs.classList.contains('open')&&TAB===k){rs.classList.remove('open');return}tab(p,k);rs.classList.add('open')});
  const syncN=()=>{const n=rs.querySelector('.xe-nc'),r=rs.querySelector('.xe-rnc');if(n&&r&&r.textContent!==n.textContent){r.textContent=n.textContent;r.classList.toggle('z',r.textContent==='0')}const c=rs.querySelector('[data-xt="cmt"] em'),rc=rs.querySelector('[data-xr="cmt"] .xe-rn');if(c&&rc&&rc.textContent!==c.textContent)rc.textContent=c.textContent};new MutationObserver(syncN).observe(rs,{subtree:true,childList:true,characterData:true});drawChg(p);drawCmt(p);tab(p,TAB==='pb'?'chg':TAB);syncN();
  const lb=document.createElement('button');lb.type='button';lb.className='xe-lstg';lb.setAttribute('aria-label','Collapse fields');lb.dataset.tip='Collapse fields';lb.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5" width="16" height="14" rx="2.5"/><path d="M9.5 5v14"/></svg>';
  p.querySelector('.fl-pg').appendChild(lb);lb.addEventListener('click',()=>{const g=p.querySelector('.fl-pg');const sh=!g.classList.contains('lshut');g.classList.toggle('lshut',sh);lb.setAttribute('aria-label',sh?'Show fields':'Collapse fields');lb.dataset.tip=sh?'Show fields':'Collapse fields'});setTimeout(()=>{const g=p.querySelector('.fl-pg'),fs=g&&g.querySelector('.fl-side:not(.xe-rside)');if(!g||!fs)return;if(g.getBoundingClientRect().width-fs.getBoundingClientRect().width-rs.getBoundingClientRect().width<440){g.classList.add('shut');const b=g.querySelector('.fl-stg');if(b){b.setAttribute('aria-label','Show panel');b.dataset.tip='Show panel'}}},700)}
 bind(p);applyLayout(art)};

function tab(p,t){TAB=t;p.querySelectorAll('.xe-t').forEach(b=>b.classList.toggle('on',b.dataset.xt===t));p.querySelectorAll('.xe-rail [data-xr]').forEach(b=>b.classList.toggle('on',b.dataset.xr===t));p.querySelectorAll('.xe-pv').forEach(v=>v.classList.toggle('on',v.dataset.v===t))}
function groups(p){const m=new Map();p.querySelectorAll('.fl-art [data-x]').forEach(e=>{const k=e.dataset.x;m.has(k)||m.set(k,[]);m.get(k).push(e)});return m}
let CF='all',CUR=0;const AGE={};
const QAV0='<span class="xe-cav q"><svg viewBox="0 0 24 24" fill="none" stroke="#F1ECDF" stroke-width="1.7" stroke-linecap="round"><path d="M20 4C13 4.5 8 9 6 17"/><path d="M20 4c.4 3.6-1.4 7.5-6 9.6-2.2 1-4.7 1.6-7.6 3.1"/></svg></span>';
let QAVc=null;const qav=()=>{if(QAVc)return QAVc;try{if(typeof quillSVG==='function'&&typeof QUILL_TONES!=='undefined'){const T={f:'#2f4778',s:'#1f3160',n:'#B08A4E',i:'#2f4778',bg:'#efeeec'};QAVc=`<span class="xe-cav q" style="background:${T.bg}"><svg viewBox="4 1 42 42">${quillSVG(T)}</svg></span>`;return QAVc}}catch(e){}return QAV0};
function chgList(p){return [...groups(p)].map(([k,els])=>{const you=els.some(e=>e.classList.contains('xe-you'));const hasD=els.some(e=>e.tagName==='DEL'),hasI=els.some(e=>e.tagName==='INS');
 const type=hasD&&hasI?'Replaced':hasI?'Inserted':'Deleted';const sec=els[0].closest('.fl-cl'),h=sec&&sec.querySelector('h3');
 let ctx='';const ff=els[0].parentElement&&els[0].parentElement.classList.contains('fl-f')?els[0].parentElement:null;let n=(ff||els[0]).previousSibling;while(n&&ctx.length<60){if(n.nodeType===3||(n.tagName!=='DEL'&&n.tagName!=='INS'))ctx=(n.textContent||'')+ctx;else break;n=n.previousSibling}
 ctx=ctx.replace(/\s+/g,' ');const w=ctx.trim().split(' ');ctx=w.length>4?'…'+w.slice(-4).join(' '):ctx.trim();
 if(!AGE[k])AGE[k]=you?'now':'6m';
 return {k,els,you,type,clause:h?h.textContent:(ff?ff.dataset.fn||'':''),ctx}})}
function drawChg(p){const v=p.querySelector('.xe-pv[data-v="chg"]');if(!v)return;const all=chgList(p);p.querySelector('.xe-nc').textContent=all.length||'';
 const F={all:'All changes',clavia:'By Clavia',you:'By you',Inserted:'Insertions',Deleted:'Deletions',Replaced:'Replacements'};
 const L=all.filter(c=>CF==='all'||(CF==='clavia'&&!c.you)||(CF==='you'&&c.you)||c.type===CF);
 if(CUR>=L.length)CUR=Math.max(0,L.length-1);
 const ro=MODE==='view';
 const head=`<div class="xe-ch-h"><div class="xe-nav"><button class="xe-ib0" data-xa="prev" aria-label="Previous change" ${L.length?'':'disabled'}>${SV('<path d="m14 7-5 5 5 5"/>')}</button><span>${L.length?CUR+1:0} of ${L.length}</span><button class="xe-ib0" data-xa="next" aria-label="Next change" ${L.length?'':'disabled'}>${SV('<path d="m10 7 5 5-5 5"/>')}</button></div><span class="xe-sp"></span>${CF!=='all'?`<span class="xe-fl">${F[CF]}</span>`:''}<button class="xe-fb2${CF!=='all'?' on':''}" data-xm="cfilt" aria-label="Filter" data-tip="Filter">${SV('<path d="M4.5 7h15M7.5 12h9M10.5 17h3"/>')}</button></div>${ro?'<div class="xe-ro">Viewing is read only. Switch to Editing or Suggesting to accept or reject.</div>':''}`;
 const body=L.length?`<div class="xe-chl">${L.map((c,i)=>`<div class="xe-ch${i===CUR?' cur':''}" data-k="${c.k}" data-i="${i}"><div class="xe-c1">${c.you?'<span class="xe-cav">RB</span>':qav()}<b>${c.you?'You':'Clavia'}</b><span class="xe-ty">${c.type}</span><span class="xe-sp"></span><time>${AGE[c.k]}</time>${ro?'':`<span class="xe-ca"><button class="xe-ib0" data-xa="acc" data-k="${c.k}" aria-label="Accept" data-tip="Accept">${TK}</button><button class="xe-ib0" data-xa="rej" data-k="${c.k}" aria-label="Reject" data-tip="Reject">${XX}</button></span>`}</div><div class="xe-cl">${esc(c.clause)}</div><div class="xe-ct">${c.ctx?`<span class="xe-cx">${esc(c.ctx)}</span> `:''}${c.els.map(e=>`<${e.tagName.toLowerCase()}>${esc(e.textContent.trim())}</${e.tagName.toLowerCase()}>`).join(' ')}</div></div>`).join('')}</div>`:`<div class="xe-empty${!all.length?' xe-el':''}">${all.length?'No changes match this filter':p.classList.contains('xe-nda')?'No tracked changes yet. Edits made while Suggesting show up here.':'No tracked changes left'}</div>`;
 const foot=L.length&&!ro?`<div class="xe-cfoot"><button class="xe-btn" data-xa="rejall">Reject all</button><button class="xe-btn pri" data-xa="accall">Accept all</button></div>`:'';
 v.innerHTML=head+body+foot;v._L=L}
function goChange(p,i,scroll=true){const v=p.querySelector('.xe-pv[data-v="chg"]');const L=v&&v._L;if(!L||!L.length)return;CUR=(i+L.length)%L.length;
 v.querySelectorAll('.xe-ch').forEach(x=>x.classList.toggle('cur',+x.dataset.i===CUR));v.querySelector('.xe-nav span').textContent=`${CUR+1} of ${L.length}`;
 const row=v.querySelector(`.xe-ch[data-i="${CUR}"]`);row&&row.scrollIntoView({block:'nearest',behavior:'smooth'});
 const c=L[CUR];if(scroll&&c.els[0].isConnected){c.els[0].scrollIntoView({block:'center',behavior:'smooth'})}
 p.querySelectorAll('.fl-art .xe-hit').forEach(x=>x.classList.remove('xe-hit'));c.els.forEach(x=>x.classList.add('xe-hit'))}
function drawCmt(p){const v=p.querySelector('.xe-pv[data-v="cmt"]');if(!v)return;
 const ini=n=>n.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
 v.innerHTML=(CMTS.length?CMTS.map((c,i)=>`<div class="xe-row xe-thr${OPEN===i?' open':''}${(c.r||[]).length?' has-r':''}" data-ti="${i}"><div class="xe-rh"><span class="xe-av">${ini(c.who)}</span><b>${c.who==='Roger Bennett'?'You':esc(c.who)}</b><time>${esc(c.t)}</time><span class="xe-sp"></span><button class="xe-tmb" data-tm="${i}" aria-label="Thread actions" data-tip="More">${SV('<circle cx="6.5" cy="12" r=".9"/><circle cx="12" cy="12" r=".9"/><circle cx="17.5" cy="12" r=".9"/>')}</button></div><div class="xe-rb">${esc(c.p)}</div>${(c.r||[]).map(r=>`<div class="xe-rr"><div class="xe-rh"><span class="xe-av">${ini(r.who)}</span><b>${r.who==='Roger Bennett'?'You':esc(r.who)}</b><time>${esc(r.t)}</time></div><div class="xe-rb">${esc(r.p)}</div></div>`).join('')}<div class="xe-rm">${!OPEN_CHK(i)&&(c.r||[]).length?`<span>${c.r.length} ${c.r.length>1?'replies':'reply'}</span>`:''}</div>${OPEN===i?`<form class="xe-rpf"><span class="xe-av">RB</span><div class="xe-rpi"><input class="xe-rpin" placeholder="@mention or reply" aria-label="Reply"><button type="submit" class="xe-rps" aria-label="Send reply">${SV('<path d="M12 18.5v-13M6.5 11 12 5.5l5.5 5.5"/>')}</button></div></form>`:''}</div>`).join(''):'<div class="xe-empty">No open comments</div>')+
'';
 const t=v.closest('.fl-side').querySelector('[data-xt="cmt"] em');t&&(t.textContent=CMTS.length)}
const acc=e=>{e.tagName==='DEL'?e.remove():e.replaceWith(...e.childNodes)},rej=e=>{const sc=e.closest('section[data-new]'),np=e.closest('p.xe-new');e.tagName==='INS'?e.remove():e.replaceWith(...e.childNodes);if(sc&&!sc.textContent.trim())sc.remove();if(np&&!np.textContent.trim())np.remove()};

let lastSel='',saved=null;
document.addEventListener('selectionchange',()=>{const s=getSelection();const a=s.anchorNode&&(s.anchorNode.nodeType===1?s.anchorNode:s.anchorNode.parentElement);if(!a||!a.closest||!a.closest('.fl-art'))return;saved=s.getRangeAt(0).cloneRange();if(!s.isCollapsed){const h=a.closest('.fl-cl');lastSel=h&&h.querySelector('h3')?h.querySelector('h3').textContent:s.toString().slice(0,60)}sync()});
function restore(){if(saved){const s=getSelection();s.removeAllRanges();s.addRange(saved)}}
function sync(){const p=document.querySelector('.fl-pane');if(!p)return;['bold','italic','underline','strikeThrough','insertUnorderedList','insertOrderedList'].forEach(c=>{const b=p.querySelector(`[data-xc="${c}"]`);try{b&&b.classList.toggle('on',document.queryCommandState(c))}catch(_){}})}

function menu(btn,items,cb){let m=document.getElementById('xe-menu');if(m){m.classList.remove('xe-insm');m.onmouseover=null;m.onclick=null;const sb=document.getElementById('xe-sub');sb&&sb.classList.remove('on')}if(!m){m=document.createElement('div');m.id='xe-menu';m.className='xe-menu';document.body.appendChild(m);
  m.addEventListener('mousedown',e=>e.preventDefault());m.addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b)return;m.classList.remove('on');m._cb&&m._cb(b.dataset.v)});
  document.addEventListener('mousedown',e=>{if(!m.contains(e.target)&&!e.target.closest('[data-xm]'))m.classList.remove('on')});addEventListener('keydown',e=>{if(e.key==='Escape')m.classList.remove('on')})}
 if(m.classList.contains('on')&&m._b===btn){m.classList.remove('on');return}
 m.innerHTML=items.map(it=>it.sep?'<div class="xe-msep"></div>':it.h?`<div class="xe-mh">${it.h}</div>`:`<button class="xe-mi" data-v="${esc(it.v||it.t)}" style="${it.css||''}">${it.dot?`<i class="xe-md" style="background:${it.dot}"></i>`:''}<span>${it.t}${it.s?`<small>${esc(it.s)}</small>`:''}</span>${it.on?TK.replace('xe-i','xe-i xe-tk'):''}</button>`).join('');
 m._cb=cb;m._b=btn;m.classList.add('on');const r=btn.getBoundingClientRect(),w=m.offsetWidth;m.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left))+'px';m.style.top=(r.bottom+6)+'px'}

function bind(p){
 const art=p.querySelector('.fl-art');
 p.querySelector('.xe-tb').addEventListener('mousedown',e=>{if(e.target.closest('.xe-b'))e.preventDefault()});
 p.addEventListener('click',e=>{
  const t=e.target.closest('[data-xt]');if(t){closeLib(p);tab(p,t.dataset.xt);return}
  const c=e.target.closest('[data-xc]');
  if(c){const k=c.dataset.xc;
   if(k==='zin'||k==='zout'){ZOOM=Math.max(.7,Math.min(1.5,Math.round((ZOOM+(k==='zin'?.1:-.1))*10)/10));art.style.zoom=ZOOM;p.querySelector('.xe-zt').textContent=Math.round(ZOOM*100)+'%';return}
   if(MODE==='view')return;
   if(k==='undo'&&histUndo(p))return;if(k==='redo'&&histRedo(p))return;restore();
   if(k==='link'){const u=prompt('Link to');if(u)document.execCommand('createLink',false,u)}
   else if(k==='comment'){if(p.__onComment){p.__onComment()}else if(p.querySelector('.xe-side')){p.querySelector('.fl-pg').classList.remove('shut');tab(p,'cmt');setTimeout(()=>{const i=p.querySelector('.xe-ri');i&&i.focus()},60)}}
   else document.execCommand(k);sync();return}
  const m=e.target.closest('[data-xm]');
  if(m){const k=m.dataset.xm;
   if(k==='mode')menu(m,[{h:'Mode'},{t:'Editing',s:'Changes go straight in',dot:'#141d33',on:MODE==='edit'},{t:'Suggesting',s:'Your edits are tracked for review',dot:'#2c5fb8',on:MODE==='suggest'},{t:'Viewing',s:'Read only',dot:'#a9a8a3',on:MODE==='view'},{sep:1},{t:'Show clean copy',s:'Hide the markup while you read',on:CLEAN}],v=>{
     if(v==='Show clean copy'){CLEAN=!CLEAN;p.classList.toggle('xe-clean',CLEAN);return}
     MODE={Editing:'edit',Suggesting:'suggest',Viewing:'view'}[v];m.dataset.m=MODE;m.querySelector('span').textContent=v;art.setAttribute('contenteditable',MODE!=='view');p.classList.toggle('xe-view',MODE==='view');drawChg(p);p.__onMode&&p.__onMode()});
   if(k==='style')menu(m,[{t:'Title',v:'H1',css:'font-family:var(--serif,Spectral,serif);font-size:18px'},{t:'Heading',v:'H3',css:'font-weight:500'},{t:'Normal',v:'P'}],v=>{restore();document.execCommand('formatBlock',false,v);m.querySelector('.xe-st').textContent={H1:'Title',H3:'Heading',P:'Normal'}[v]});
   if(k==='size')menu(m,[9,10,11,12,14,16,18].map(n=>({t:String(n),on:m.textContent.trim()==n})),v=>{restore();document.execCommand('styleWithCSS',false,true);document.execCommand('fontSize',false,7);art.querySelectorAll('[style*="xxx-large"]').forEach(x=>x.style.fontSize=(v*1.33)+'px');m.querySelector('.xe-sz').textContent=v});
   if(k==='align')menu(m,[{t:'Left'},{t:'Centre'},{t:'Right'},{t:'Justify'}],v=>{restore();document.execCommand({Left:'justifyLeft',Centre:'justifyCenter',Right:'justifyRight',Justify:'justifyFull'}[v])});
   if(k==='zoom'){menu(m,[50,75,90,100,110,125,150].map(z=>({t:z+'%',on:Math.round(ZOOM*100)===z})).concat([{sep:1},{t:'Fit to width'}]),v=>{ZOOM=v==='Fit to width'?1:parseInt(v)/100;art.style.zoom=ZOOM;p.querySelector('.xe-zt').textContent=Math.round(ZOOM*100)+'%'});return}
   if(k==='cfilt'){const F=[['all','All changes'],['clavia','By Clavia'],['you','By you'],['Inserted','Insertions'],['Deleted','Deletions'],['Replaced','Replacements']];menu(m,[{h:'Show'},...F.slice(0,3).map(f=>({t:f[1],on:CF===f[0]})),{sep:1},...F.slice(3).map(f=>({t:f[1],on:CF===f[0]}))],v=>{CF=F.find(f=>f[1]===v)[0];CUR=0;drawChg(p)});return}
   if(k==='insert')insertMenu(m,p);
   if(k==='layout')layoutMenu(m,p);
   return}
  const a=e.target.closest('[data-xa]');
  if(a){const k=a.dataset.xa;
   if(k==='prev'||k==='next'){goChange(p,CUR+(k==='next'?1:-1));return}
   if(k==='acc'||k==='rej'){e.stopPropagation();p.querySelectorAll(`.fl-art [data-x="${a.dataset.k}"]`).forEach(k==='acc'?acc:rej);drawChg(p);goChange(p,CUR,false)}
   if(k==='accall'){p.querySelectorAll('.fl-art [data-x]').forEach(acc);drawChg(p)}
   if(k==='rejall'){p.querySelectorAll('.fl-art [data-x]').forEach(rej);drawChg(p)}
   if(k==='res'){CMTS.splice(+a.dataset.i,1);drawCmt(p)}
   if(k==='post')post(p);
   if(k==='rep'){const i=p.querySelector('.xe-ri');lastSel=CMTS[+a.dataset.i].q;i.placeholder='Reply to '+CMTS[+a.dataset.i].who.split(' ')[0];i.focus()}
   return}
  const tmb=e.target.closest('[data-tm]');if(tmb){e.stopPropagation();threadMenu(tmb,p);return}
  const tmi=e.target.closest('[data-tma]');if(tmi){const ix=+tmi.dataset.i;CMTS.splice(ix,1);OPEN=-1;document.querySelector('.xe-tmn')?.remove();drawCmt(p);return}
  const th=e.target.closest('.xe-thr');if(th&&!e.target.closest('input,button,form')){const ix=+th.dataset.ti;OPEN=OPEN===ix?-1:ix;drawCmt(p);if(OPEN>=0)p.querySelector('.xe-rpin')?.focus();return}
  const ch=e.target.closest('.xe-ch');if(ch){goChange(p,+ch.dataset.i)}
 });
 p.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&e.target.classList.contains('xe-ri')){e.preventDefault();post(p)}});
 p.addEventListener('submit',e=>{if(e.target.classList.contains('xe-rpf')){e.preventDefault();e.stopPropagation();const inp=e.target.querySelector('input');const val=inp.value.trim();if(!val)return;const c=CMTS[OPEN];(c.r=c.r||[]).push({who:'Roger Bennett',t:'now',p:val});drawCmt(p);p.querySelector('.xe-rpin')?.focus();return}
  if(e.target.classList.contains('xe-cf')){e.preventDefault();e.stopPropagation();post(p)}},true);
 p.addEventListener('input',e=>{if(e.target.classList.contains('xe-rpin'))e.target.closest('.xe-rpf').classList.toggle('ready',!!e.target.value.trim());if(e.target.classList.contains('xe-ri'))e.target.closest('.ra-cf').classList.toggle('ready',!!e.target.value.trim())});
 /* suggesting: typed text is tracked */
 art.addEventListener('beforeinput',e=>{if(MODE!=='suggest'||e.inputType!=='insertText')return;e.preventDefault();const s=getSelection();if(!s.rangeCount)return;const r=s.getRangeAt(0);
  let cur=r.startContainer.nodeType===3?r.startContainer.parentElement:r.startContainer;let ins=cur.closest('ins.xe-you');
  if(!r.collapsed){const d=document.createElement('del');d.className='xe-you';d.appendChild(r.extractContents());r.insertNode(d);r.setStartAfter(d);r.collapse(true);ins=null}
  if(!ins){ins=document.createElement('ins');ins.className='xe-you';r.insertNode(ins)}
  ins.appendChild(document.createTextNode(e.data));const nr=document.createRange();nr.selectNodeContents(ins);nr.collapse(false);s.removeAllRanges();s.addRange(nr);regroup(p)});
}
function regroup(p){let gx=0;p.querySelectorAll('.fl-art p,.fl-art li').forEach(par=>{let last=null;[...par.childNodes].forEach(n=>{if(n.nodeType===1&&(n.tagName==='DEL'||n.tagName==='INS')){if(!last)last='x'+(++gx);n.dataset.x=last}else if(n.nodeType===3&&!n.textContent.trim()){}else last=null})});p.querySelectorAll('.fl-art section[data-new] h3 ins').forEach(h=>{const q=h.closest('section').querySelector('p ins[data-x]');if(q)h.dataset.x=q.dataset.x});drawChg(p)}
function threadMenu(b,p){document.querySelector('.xe-tmn')?.remove();const r=b.getBoundingClientRect();const m=document.createElement('div');m.className='xe-tmn';m.innerHTML=`<button data-tma="res" data-i="${b.dataset.tm}">${SV('<path d="m6 12.5 4 4 8-9"/>')}Resolve thread</button><button class="dg" data-tma="del" data-i="${b.dataset.tm}">${SV('<path d="M5.5 7h13M10 7V5h4v2M7.5 7l.8 12h7.4l.8-12"/>')}Delete thread</button>`;m.style.top=(r.bottom+6)+'px';m.style.right=(innerWidth-r.right)+'px';p.appendChild(m);
 setTimeout(()=>document.addEventListener('click',function h(ev){if(!m.contains(ev.target)){m.remove();document.removeEventListener('click',h)}}),0)}
function post(p){const i=p.querySelector('.xe-ri');const v=i&&i.value.trim();if(!v)return;CMTS.push({who:'Roger Bennett',av:'R',t:'now',q:lastSel||'This document',p:v});drawCmt(p)}

/* ---------- insert menu: icons in the DS language, submenus ---------- */
const IG=(d)=>`<svg class="xe-i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const INS_IC={
 lib:IG('<path d="M4.5 5.5c2.5-1 5-1 7.5.5 2.5-1.5 5-1.5 7.5-.5v13c-2.5-1-5-1-7.5.5-2.5-1.5-5-1.5-7.5-.5z"/><path d="M12 6v13"/>'),
 brk:IG('<path d="M6.5 10V5.5a2 2 0 0 1 2-2h5l4 4V10"/><path d="M13.5 3.5v4h4"/><path d="M6.5 14v4.5a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2V14"/><path d="M4 12h1.5M8 12h2M12.5 12h2M17 12h3" stroke-width="1.3"/>'),
 tbl:IG('<rect x="4" y="5" width="16" height="14" rx="2.5"/><path d="M4 10h16M4 14.5h16M9.5 10v9M14.5 10v9"/>'),
 hdr:IG('<rect x="4.5" y="4" width="15" height="16" rx="2.5"/><path d="M4.5 9h15"/><path d="M8 6.5h4" stroke-width="1.3"/>'),
 ftr:IG('<rect x="4.5" y="4" width="15" height="16" rx="2.5"/><path d="M4.5 15h15"/><path d="M8 17.5h4" stroke-width="1.3"/>'),
 pgn:IG('<path d="M10 4.5 8.5 19.5M15.5 4.5 14 19.5M5.5 9.5h14M4.5 14.5h14"/>'),
 term:IG('<path d="M5 6.5h9M5 12h14M5 17.5h7"/><path d="M17.5 5v3M16 6.5h3" stroke-width="1.3"/>'),
 fn:IG('<path d="M5 7h10M5 11.5h14M5 16h8"/><path d="M17.5 15.5v4M16.25 16.25l1.25-.75" stroke-width="1.3"/>')};
const RT=IG('<path d="m10 7 5 5-5 5"/>').replace('xe-i','xe-i s');
const CLAUSES=[['Limitation of liability','Each party’s total liability will not exceed the fees paid or payable in the twelve (12) months preceding the claim.'],['Termination for convenience','Customer may terminate this Agreement for convenience on thirty (30) days’ written notice, and Provider will refund any prepaid fees for the remainder of the Subscription Term.'],['Security breach notice','Provider will notify Customer of a Security Breach within forty-eight (48) hours of becoming aware of it.'],['Governing law','This Agreement is governed by the laws of England and Wales.']];
function insertMenu(btn,p){
 const art=p.querySelector('.fl-art');
 const items=[
  {ic:'lib',t:'Clause library',s:'Browse and add clauses'},
  {sep:1},
  {ic:'brk',t:'Break',sub:()=>[{t:'Page break',k:'⌘↵'},{t:'Section break'},{t:'Column break'}]},
  {ic:'tbl',t:'Table',sub:'grid'},
  {sep:1},
  {ic:'hdr',t:'Header',sub:()=>[{t:'Blank header'},{t:'Title and date'},{t:'Confidential'},{sep:1},{t:'Remove header'}]},
  {ic:'ftr',t:'Footer',sub:()=>[{t:'Blank footer'},{t:'Page number'},{t:'Confidential'},{sep:1},{t:'Remove footer'}]},
  {ic:'pgn',t:'Page number',sub:()=>[{t:'Bottom centre'},{t:'Bottom right'},{t:'Top right'},{sep:1},{t:'Page 1 of N',s:'Shows the total'}]},
  {sep:1},
  {ic:'term',t:'Defined term',s:'Links to Section 1'},
  {ic:'fn',t:'Footnote'}];
 openIns(btn,items,(v,parent)=>{restore();act(p,art,v,parent)})}
function openIns(btn,items,cb){
 let m=document.getElementById('xe-menu');menu(btn,[],()=>{});m=document.getElementById('xe-menu');
 if(!m.classList.contains('on'))return;
 m.classList.add('xe-insm');
 m.innerHTML=items.map((it,i)=>it.sep?'<div class="xe-msep"></div>':`<button class="xe-mi${it.sub?' has':''}" data-ii="${i}">${it.icH||INS_IC[it.ic]}<span>${it.t}${it.s?`<small>${it.s}</small>`:''}</span>${it.sub?RT:''}</button>`).join('');
 const r=btn.getBoundingClientRect();m.style.left=Math.max(8,Math.min(innerWidth-m.offsetWidth-8,r.left))+'px';
 m._cb=null;
 let sub=document.getElementById('xe-sub');if(!sub){sub=document.createElement('div');sub.id='xe-sub';sub.className='xe-menu xe-subm';document.body.appendChild(sub);sub.addEventListener('mousedown',e=>e.preventDefault());
  document.addEventListener('mousedown',e=>{if(!sub.contains(e.target)&&!e.target.closest('#xe-menu'))sub.classList.remove('on')})}
 sub.classList.remove('on');
 const showSub=(b,it)=>{m.querySelectorAll('.xe-mi.open').forEach(x=>x.classList.remove('open'));if(!it.sub){sub.classList.remove('on');return}b.classList.add('open');
  if(it.sub==='grid'){sub.innerHTML=`<div class="xe-grid">${Array.from({length:48},(_,k)=>`<i data-c="${k%8}" data-r="${Math.floor(k/8)}"></i>`).join('')}</div><div class="xe-gl">Insert table</div>`;
   const g=sub.querySelector('.xe-grid'),gl=sub.querySelector('.xe-gl');
   g.onmousemove=e=>{const c=e.target.closest('i');if(!c)return;const cc=+c.dataset.c,rr=+c.dataset.r;g.querySelectorAll('i').forEach(x=>x.classList.toggle('on',+x.dataset.c<=cc&&+x.dataset.r<=rr));gl.textContent=`${cc+1} × ${rr+1} table`};
   g.onmouseleave=()=>{g.querySelectorAll('i').forEach(x=>x.classList.remove('on'));gl.textContent='Insert table'};
   g.onclick=e=>{const c=e.target.closest('i');if(!c)return;sub.classList.remove('on');m.classList.remove('on');cb(`table:${+c.dataset.c+1}x${+c.dataset.r+1}`,it.t)}}
  else{sub.innerHTML=it.sub().map(x=>x.sep?'<div class="xe-msep"></div>':x.h?`<div class="xe-mh">${x.h}</div>`:`<button class="xe-mi" data-v="${esc(x.t)}"><span>${x.t}${x.s?`<small>${x.s}</small>`:''}</span>${x.k?`<kbd class="xe-kb">${x.k}</kbd>`:''}${x.on?TK.replace('xe-i','xe-i xe-tk'):''}</button>`).join('');
   sub.onclick=e=>{const x=e.target.closest('[data-v]');if(!x)return;sub.classList.remove('on');m.classList.remove('on');cb(x.dataset.v,it.t)}}
  sub.classList.add('on');const br=b.getBoundingClientRect(),mr=m.getBoundingClientRect();let x=mr.right+4;if(x+sub.offsetWidth>innerWidth-8)x=mr.left-sub.offsetWidth-4;sub.style.left=x+'px';sub.style.top=Math.min(innerHeight-sub.offsetHeight-8,br.top-5)+'px'};
 m.onmouseover=e=>{const b=e.target.closest('[data-ii]');if(b)showSub(b,items[+b.dataset.ii])};
 m.onclick=e=>{const b=e.target.closest('[data-ii]');if(!b)return;const it=items[+b.dataset.ii];if(it.sub){showSub(b,it);return}m.classList.remove('on');sub.classList.remove('on');cb(it.t,null)};
}
function act(p,art,v,parent){
 const put=h=>{document.execCommand('insertHTML',false,h)};
 if(v==='Clause library'&&!parent){openLib(p);return}
 if(v.startsWith('table:')){const[c,r]=v.slice(6).split('x').map(Number);put(`<table class="xe-tbl"><tbody>${Array.from({length:r},(_,i)=>`<tr>${Array.from({length:c},()=>i?'<td><br></td>':'<th><br></th>').join('')}</tr>`).join('')}</tbody></table><p><br></p>`);return}
 if(parent==='Break'){put(`<div class="xe-brk" contenteditable="false"><span>${esc(v)}</span></div><p><br></p>`);return}
 const band=(cls,html)=>{let el=art.querySelector('.'+cls);if(!html){el&&el.remove();return}if(!el){el=document.createElement('div');el.className=cls;el.contentEditable='true';cls==='xe-hdr'?art.prepend(el):art.append(el)}el.innerHTML=html};
 const today=new Date().toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
 if(parent==='Header'){band('xe-hdr',{"Blank header":'<span><br></span>',"Title and date":`<span>${esc((art.querySelector('h1')||{}).textContent||'Agreement')}</span><span>${today}</span>`,"Confidential":'<span>Confidential</span><span>Draft for discussion</span>',"Remove header":''}[v]);return}
 if(parent==='Footer'){band('xe-ftr',{"Blank footer":'<span><br></span>',"Page number":'<span></span><span>Page 1</span>',"Confidential":'<span>Confidential · Not for distribution</span>',"Remove footer":''}[v]);return}
 if(parent==='Page number'){const where={"Bottom centre":['xe-ftr','c'],"Bottom right":['xe-ftr','r'],"Top right":['xe-hdr','r'],"Page 1 of N":['xe-ftr','r']}[v];const txt=v==='Page 1 of N'?'Page 1 of 3':'1';band(where[0],`<span class="xe-pn ${where[1]}">${txt}</span>`);return}
 if(v==='Defined term'){put('<span class="xe-term">“Services”</span>');return}
 if(v==='Footnote'){put('<sup class="xe-fn">1</sup>');let f=art.querySelector('.xe-fns');if(!f){f=document.createElement('div');f.className='xe-fns';art.append(f)}f.innerHTML='<p><sup>1</sup> <br></p>';return}
}

/* ---------- clause library: a drill-in view in the right panel ---------- */
const LIBG=[['saas','SaaS subscription agreement','SaaS'],['nda','Mutual NDA','Mutual NDA'],['dpa','Data processing agreement','DPA']];
const LP=['Starting position','Fallback'];
const LIB=[
 {id:'tfc',g:'saas',t:'Termination for convenience',sug:[5,4],v:{'Starting position':'Customer may terminate this Agreement for convenience effective at the end of the then-current annual period by giving Provider at least sixty (60) days’ written notice. Prepaid fees are non-refundable.','Fallback':'Customer may terminate this Agreement for convenience on ninety (90) days’ written notice, and Provider will refund prepaid fees for any full months remaining in the Subscription Term.'}},
 {id:'lol',g:'saas',t:'Limitation of liability',cov:9,sug:[9,10],v:{'Starting position':'Each party’s total liability under this Agreement will not exceed the fees paid or payable in the twelve (12) months preceding the claim.','Fallback':'Each party’s total liability under this Agreement will not exceed the fees paid or payable in the eighteen (18) months preceding the claim, except for breach of Section 7, which is capped at two times (2x) that amount.'}},
 {id:'sbn',g:'saas',t:'Security breach notice',sug:[7],v:{'Starting position':'Provider will notify Customer of a Security Breach without undue delay after becoming aware of it.','Fallback':'Provider will notify Customer of a Security Breach within seventy-two (72) hours of becoming aware of it.'}},
 {id:'wd',g:'saas',t:'Warranty disclaimer',sug:[6],v:{'Starting position':'Except as expressly stated in this Section, Provider disclaims all implied warranties, including merchantability and fitness for a particular purpose.'}},
 {id:'lp',g:'saas',t:'Late payment',sug:[3],v:{'Starting position':'Late amounts accrue interest at one percent (1%) per month or the maximum rate permitted by law, whichever is lower.'}},
 {id:'gl',g:'saas',t:'Governing law',cov:11,sug:[11],v:{'Starting position':'This Agreement is governed by the laws of {{governing_law}}, and the courts of {{venue}} have exclusive jurisdiction over any dispute arising from it.','Fallback':'This Agreement is governed by the laws of {{governing_law}}. Either party may seek injunctive relief in any court of competent jurisdiction.'}},
 {id:'asg',g:'saas',t:'Assignment',cov:12,sug:[12],v:{'Starting position':'Neither party may assign this Agreement without the other’s prior written consent, except to an Affiliate or to a successor to substantially all of its business.'}},
 {id:'np',g:'nda',t:'Purpose',v:{'Starting position':'The parties wish to share confidential information with each other for the purpose of {{purpose}}.'}},
 {id:'nci',g:'nda',t:'Confidential Information',sug:[1],v:{'Starting position':'“Confidential Information” means any information disclosed by one party to the other, in any form, that is marked confidential or that a reasonable person would understand to be confidential.'}},
 {id:'nob',g:'nda',t:'Obligations',v:{'Starting position':'Each party will use the other’s Confidential Information only for the Purpose, and will disclose it only to employees and advisers who need to know it and are bound by duties at least as protective.'}},
 {id:'nt',g:'nda',t:'Term',sug:[4],v:{'Starting position':'This Agreement applies to information disclosed during the {{term}} after the Effective Date, and obligations survive for three (3) years after disclosure.'}},
 {id:'nri',g:'nda',t:'Return of information',v:{'Starting position':'On request, each party will return or destroy the other’s Confidential Information, and will confirm in writing that it has done so.'}},
 {id:'dsp',g:'dpa',t:'Sub-processors',sug:[7],v:{'Starting position':'Provider will give Customer thirty (30) days’ notice before engaging a new sub-processor, and Customer may object on reasonable data protection grounds.','Fallback':'Provider maintains a list of sub-processors on its website and will update it before engaging a new one.'}},
 {id:'dau',g:'dpa',t:'Audit rights',sug:[7],v:{'Starting position':'Once a year, Provider will make available its most recent third-party audit report to demonstrate compliance with this Section.'}}];
let LST={q:'',g:'all',open:null,pos:{},vars:{},kb:-1,hov:null,drag:null},slot=null,lastIns=null,libP=null,tstT=0;
const LIC2={search:'<svg class="xe-i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/></svg>',back:SV('<path d="m14 7-5 5 5 5"/>'),plus:'<svg class="xe-i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',grip:'<svg class="xe-i" viewBox="0 0 24 24" fill="currentColor"><circle cx="9.5" cy="7" r="1.2"/><circle cx="14.5" cy="7" r="1.2"/><circle cx="9.5" cy="12" r="1.2"/><circle cx="14.5" cy="12" r="1.2"/><circle cx="9.5" cy="17" r="1.2"/><circle cx="14.5" cy="17" r="1.2"/></svg>',eye:SV('<path d="M3 12s3.2-6 9-6 9 6 9 6-3.2 6-9 6-9-6-9-6z"/><circle cx="12" cy="12" r="2.6"/>'),up:SV('<path d="m7 14 5-5 5 5"/>','',1.7),down:'<svg class="xe-i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m7 10 5 5 5-5"/></svg>',doc:'<svg class="xe-i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M6.5 3.5h7l4 4v13h-11z"/><path d="M13.5 3.5v4h4"/></svg>',chv:'<svg class="xe-i xe-lagc" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m7 10 5 5 5-5"/></svg>',pin:SV('<path d="M12 20.5s-6-5.4-6-10.5a6 6 0 0 1 12 0c0 5.1-6 10.5-6 10.5z"/><circle cx="12" cy="10" r="2.2"/>'),ok:SV('<path d="m5 12.5 4.5 4.5L19 7.5"/>','',1.8),sec:SV('<rect x="5" y="4" width="14" height="16" rx="2.5"/><path d="M8.5 9h7M8.5 12.5h7M8.5 16h4"/>')};
const secLabel=s=>{const h=s&&s.querySelector('h3');return h?h.textContent.trim().replace(/^(\d+)\.\s*/,'§$1 '):'the end'};
const posOf=c=>Object.keys(c.v)[0];
const varN=k=>k.replace(/_/g,' ');
function fillT(c,forDoc){const t=c.v[posOf(c)],V=LST.vars[c.id]||{};return esc(t).replace(/\{\{(\w+)\}\}/g,(m,k)=>V[k]?(forDoc?esc(V[k]):`<span class="xe-var on">${esc(V[k])}</span>`):`<span class="xe-var"${forDoc?' contenteditable="false"':''}>${varN(k)}</span>`)}
const hl=(t,q)=>{const s=esc(t);if(!q)return s;const i=s.toLowerCase().indexOf(q);return i<0?s:s.slice(0,i)+'<mark>'+s.slice(i,i+q.length)+'</mark>'+s.slice(i+q.length)};
function slotSec(){return slot&&slot.isConnected?slot.closest('.fl-cl'):null}
function mkSlot(){if(!slot){slot=document.createElement('div');slot.className='xe-slot';slot.contentEditable='false';slot.innerHTML='<span class="xe-slb"></span><div class="xe-slg"></div>'}return slot}
function placeSlot(p,ref,where){const art=p.querySelector('.fl-art');mkSlot();
 if(!ref||!art.contains(ref)){const secs=[...art.querySelectorAll('.fl-cl')];const paper=(p.querySelector('.fl-paper')||p.querySelector('.rq-pg')||art).getBoundingClientRect();if(secs.length){const s=secs.find(x=>x.getBoundingClientRect().bottom>paper.top+140)||secs[secs.length-1];ref=s&&[...s.children].filter(x=>x!==slot).pop()}else{const u=[...art.children].filter(x=>x!==slot);ref=u.find(x=>x.getBoundingClientRect().bottom>paper.top+140)||u[u.length-1]}where='after'}
 if(!ref)return;if(ref.tagName==='H3')where='after';
 if(where==='before'?ref.previousElementSibling===slot:ref.nextElementSibling===slot){updSlot();return}
 ref[where==='before'?'before':'after'](slot);updSlot();libHead()}
function slotFromCaret(p){const art=p.querySelector('.fl-art');let n=saved&&saved.startContainer;n=n&&(n.nodeType===3?n.parentElement:n);
 const ref=n&&art.contains(n)&&!(slot&&slot.contains(n))?n.closest('.fl-cl > *, .rq-paper > *'):null;placeSlot(p,ref,'after')}
function updSlot(){if(!slot)return;const s=slotSec();slot.querySelector('.xe-slb').innerHTML=`${LIC2.pin}Adds here · ${esc(secLabel(s))}`;
 const id=LST.drag||LST.hov||LST.open,c=LIB.find(x=>x.id===id),g=slot.querySelector('.xe-slg');
 slot.classList.toggle('gh',!!c);g.innerHTML=c?(LST.asSec&&!LST.drag?`<b>${esc(c.t)}</b>`:'')+`<p>${fillT(c,false)}</p>`:''}
function libToast(p,html,undo){const t=p.querySelector('.xe-ltst');if(!t)return;t.innerHTML=`${LIC2.ok}<span>${html}</span>${undo?'<button data-la="undo">Undo</button>':''}`;t.classList.add('on');clearTimeout(tstT);tstT=setTimeout(()=>t.classList.remove('on'),5000)}
function libAdd(p,id,asSec){const c=LIB.find(x=>x.id===id);if(!c)return;
 if(MODE==='view'){libToast(p,'Viewing is read only. Switch to Editing or Suggesting to add clauses.');return}
 const art=p.querySelector('.fl-art');if(!slot||!slot.isConnected)slotFromCaret(p);
 const w=h=>MODE==='suggest'?`<ins class="xe-you">${h}</ins>`:h;let node,where;
 if(asSec){const sec=slotSec()||[...art.querySelectorAll('.fl-cl')].pop();node=document.createElement('section');node.className='fl-cl xe-new';node.dataset.new='1';node.innerHTML=`<h3>${w(esc(c.t))}</h3><p>${w(fillT(c,true))}</p>`;sec.after(node);node.lastElementChild.after(slot);where=c.t}
 else{node=document.createElement('p');node.className='xe-new';node.innerHTML=w(fillT(c,true));slot.before(node);where=secLabel(slotSec())}
 LST.open=null;LST.hov=null;LST.asSec=false;regroup(p);updSlot();libList(p);
 node.classList.add('xe-flash');setTimeout(()=>node.classList.remove('xe-flash'),1600);node.scrollIntoView({block:'nearest',behavior:'smooth'});
 lastIns=node;HIST.push({node,par:node.parentNode});REDO.length=0;libToast(p,asSec?`Added <b>${esc(c.t)}</b> as a new section`:`Added <b>${esc(c.t)}</b>`,1)}
function libCard(c,q,i){const open=LST.open===c.id,ps=Object.keys(c.v),pos=posOf(c),vars=[...new Set((c.v[pos].match(/\{\{(\w+)\}\}/g)||[]).map(m=>m.slice(2,-2)))],sl=esc(secLabel(slotSec())),ro=MODE==='view';
 return `<div class="xe-lc${open?' open':''}${LST.kb===i?' xe-kbh':''}" data-lc="${c.id}" data-li="${i}" draggable="${!ro}">
<div class="xe-lch" data-la="tog"><span class="xe-lgr" aria-hidden="true">${LIC2.grip}</span><div class="xe-lct"><span class="xe-ltr"><b>${hl(c.t,q)}</b>${c.cov&&libP&&libP.querySelector(`.fl-art .fl-cl[data-cl="${c.cov}"]`)?`<button type="button" class="xe-lcov" data-la="goto" data-n="${c.cov}" data-tip="Jump to §${c.cov} in the document">§${c.cov} covers this</button>`:''}</span></div>
<button type="button" class="xe-lrd" data-la="tog" aria-label="${open?'Close':'Read'} ${esc(c.t)}" data-tip="${open?'Close':'Read full clause'}">${LIC2.down}</button><button type="button" class="xe-ladd" data-la="add" aria-label="Add ${esc(c.t)}" data-tip="Add clause"${ro?' disabled':''}>${LIC2.plus}</button></div>
${open?`<div class="xe-lcx">
<p class="xe-lft">${fillT(c,false)}</p>
${vars.length?`<div class="xe-lvars">${vars.map(k=>`<label><span>${esc(varN(k))}</span><input data-lv="${k}" placeholder="Fill in or leave blank" value="${esc((LST.vars[c.id]||{})[k]||'')}"></label>`).join('')}</div>`:''}

</div>`:`<p class="xe-lcp" data-la="tog">${hl(c.v[pos].replace(/\{\{(\w+)\}\}/g,(m,k)=>'['+varN(k)+']'),q)}</p>`}
</div>`}
function libList(p){const box=p.querySelector('.xe-lls');if(!box)return;const q=LST.q.trim().toLowerCase();
 const s=slotSec(),sn=s?+s.dataset.cl:0;
 const L=LIB.filter(c=>(LST.g==='all'||c.g===LST.g)&&(!q||(c.t+' '+Object.values(c.v).join(' ')).toLowerCase().includes(q)));
 let order=[],h='';
 if(!L.length){box.innerHTML=`<div class="xe-empty">No clauses match “${esc(LST.q)}”<br><button type="button" class="xe-lk" data-la="clr">Clear search</button></div>`;box._order=[];return}
 if(q){order=L;h=`<div class="xe-lgh">${L.length} ${L.length>1?'clauses':'clause'}</div>`+L.map((c,i)=>libCard(c,q,i)).join('')}
 else{const sug=[];
  if(sug.length){h+=`<div class="xe-lgh sug">Suggested</div>`+sug.map(c=>libCard(c,'',order.push(c)-1)).join('')}
  LIBG.forEach(g=>{const gl=L.filter(c=>c.g===g[0]&&!sug.includes(c));if(!gl.length)return;h+=`<div class="xe-lgh">${esc(g[1])}</div>`+gl.map(c=>libCard(c,'',order.push(c)-1)).join('')})}
 box.innerHTML=h;box._order=order}
function libHead(){const p=libP;if(!p)return;const t=p.querySelector('.xe-ltgt b');if(t)t.textContent=secLabel(slotSec());
 const s=slotSec(),k=s?s.dataset.cl:'';const box=p.querySelector('.xe-lls');if(box&&box._sec!==k){box._sec=k;libList(p)}}
function openLib(p){const side=p.querySelector('.xe-side')||p.querySelector('.fl-side');if(!side)return;libP=p;p.__onLib&&p.__onLib();
 p.querySelector('.fl-pg')?.classList.remove('shut');
 let v=side.querySelector('.xe-lib');
 if(!v){v=document.createElement('div');v.className='xe-lib';side.appendChild(v);
  v.innerHTML=`<div class="xe-lh"><b>Clause library</b><span class="xe-sp"></span><button type="button" class="xe-ib0" data-la="close" aria-label="Close clause library" data-tip="Close"><svg class="xe-lx" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
<label class="fl-srch xe-lsr">${LIC2.search}<input placeholder="Search clauses" aria-label="Search clauses"><kbd>/</kbd></label>
<div class="xe-lagw"><button type="button" class="xe-lag" data-la="agr" aria-haspopup="listbox" aria-expanded="false">${LIC2.doc}<span>All agreement types</span>${LIC2.chv}</button><div class="xe-lagm" role="listbox" hidden></div></div>
<div class="xe-ltgt"><div><em>Click the part of the document where you want the clause, then add it or drag and drop it there</em></div></div>
<div class="xe-lls" role="list"></div><div class="xe-ltst" role="status"></div>`;
  bindLib(p,v)}
 slotFromCaret(p);libHead();libList(p);
 requestAnimationFrame(()=>{v.classList.add('on');setTimeout(()=>v.querySelector('.xe-lsr input').focus({preventScroll:true}),180)});
 slot&&slot.scrollIntoView({block:'nearest',behavior:'smooth'})}
function closeLib(p){const v=p.querySelector('.xe-lib');v&&v.classList.remove('on');slot&&slot.remove();LST.open=LST.hov=null;libP=null}
function bindLib(p,v){const art=p.querySelector('.fl-art');
 v.addEventListener('mousedown',e=>{if(e.target.closest('button')&&!e.target.closest('input'))e.preventDefault()});
 v.addEventListener('click',e=>{if(!e.target.closest('.xe-lagw')){const m=v.querySelector('.xe-lagm');if(m&&!m.hidden){m.hidden=true;v.querySelector('.xe-lag').setAttribute('aria-expanded','false')}}const g=e.target.closest('[data-lg]');if(g){LST.g=g.dataset.lg;v.querySelectorAll('[data-lg]').forEach(x=>x.classList.toggle('on',x===g));LST.kb=-1;libList(p);return}
  const a=e.target.closest('[data-la]');if(!a)return;const k=a.dataset.la,card=a.closest('[data-lc]'),id=card&&card.dataset.lc;
  if(k==='agr'){const m=v.querySelector('.xe-lagm');if(!m.hidden){m.hidden=true;a.setAttribute('aria-expanded','false');return}
   m.innerHTML=[['all','All agreement types']].concat(LIBG.map(g=>[g[0],g[1]])).map(g=>`<button type="button" role="option" aria-selected="${LST.g===g[0]}" class="${LST.g===g[0]?'on':''}" data-la="agv" data-g="${g[0]}">${LIC2.doc}<span>${esc(g[1])}</span></button>`).join('');m.hidden=false;a.setAttribute('aria-expanded','true');return}
  if(k==='agv'){LST.g=a.dataset.g;const lab=v.querySelector('.xe-lag span');lab.textContent=a.querySelector('span').textContent;v.querySelector('.xe-lag').classList.toggle('set',LST.g!=='all');const m=v.querySelector('.xe-lagm');m.hidden=true;v.querySelector('.xe-lag').setAttribute('aria-expanded','false');LST.kb=-1;libList(p);return}
  if(k==='close'){closeLib(p);return}
  if(k==='clr'){LST.q='';v.querySelector('.xe-lsr input').value='';libList(p);return}
  if(k==='undo'){if(lastIns&&lastIns.isConnected){histDrop(lastIns);lastIns.remove();lastIns=null;regroup(p);libToast(p,'Removed');clearTimeout(tstT);tstT=setTimeout(()=>v.querySelector('.xe-ltst').classList.remove('on'),1600)}return}
  if(k==='goto'){e.stopPropagation();const s=art.querySelector(`.fl-cl[data-cl="${a.dataset.n}"]`);if(s){s.scrollIntoView({block:'center',behavior:'smooth'});s.classList.add('xe-flash');setTimeout(()=>s.classList.remove('xe-flash'),1600)}return}
  if(k==='add'){libAdd(p,id,false);return}
  if(k==='addsec'){libAdd(p,id,true);return}
  if(k==='pos'){LST.pos[id]=a.dataset.p;libList(p);updSlot();return}
  if(k==='tog'){LST.open=LST.open===id?null:id;LST.kb=-1;libList(p);updSlot();if(LST.open&&slot){slot.scrollIntoView({block:'nearest',behavior:'smooth'});const c=v.querySelector(`[data-lc="${id}"]`);c&&c.scrollIntoView({block:'nearest',behavior:'smooth'})}}});
 v.addEventListener('input',e=>{if(e.target.closest('.xe-lsr')){LST.q=e.target.value;LST.kb=LST.q?0:-1;libList(p);return}
  const vi=e.target.closest('[data-lv]');if(vi){const id=vi.closest('[data-lc]').dataset.lc;(LST.vars[id]=LST.vars[id]||{})[vi.dataset.lv]=vi.value;const ft=vi.closest('.xe-lcx').querySelector('.xe-lft');ft.innerHTML=fillT(LIB.find(c=>c.id===id),false);updSlot()}});
 v.addEventListener('keydown',e=>{const box=v.querySelector('.xe-lls'),o=box._order||[];
  if(e.key==='Escape'){e.stopPropagation();const am=v.querySelector('.xe-lagm');if(am&&!am.hidden){am.hidden=true;return}if(LST.open){LST.open=null;libList(p);updSlot()}else closeLib(p);return}
  if(!e.target.closest('.xe-lsr'))return;
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!o.length)return;LST.kb=(LST.kb+(e.key==='ArrowDown'?1:-1)+o.length)%o.length;box.querySelectorAll('.xe-lc').forEach(x=>x.classList.toggle('xe-kbh',+x.dataset.li===LST.kb));const c=box.querySelector('.xe-lc.xe-kbh');c&&c.scrollIntoView({block:'nearest'});LST.hov=o[LST.kb].id;updSlot()}
  if(e.key==='Enter'&&LST.kb>-1&&o[LST.kb]){e.preventDefault();libAdd(p,o[LST.kb].id,false)}});
 /* hovering the + previews the clause in place */
 v.addEventListener('mouseover',e=>{const b=e.target.closest('[data-la="add"],[data-la="addsec"]');const id=b&&b.closest('[data-lc]').dataset.lc;const as=!!(b&&b.dataset.la==='addsec');if(id!==LST.hov||as!==!!LST.asSec){LST.hov=id||null;LST.asSec=as;updSlot()}});
 v.addEventListener('mouseleave',()=>{LST.hov=null;LST.asSec=false;updSlot()});
 /* drag a card into the page */
 v.addEventListener('dragstart',e=>{const c=e.target.closest('[data-lc]');if(!c){return}LST.drag=c.dataset.lc;e.dataTransfer.effectAllowed='copy';e.dataTransfer.setData('text/x-clause',LST.drag);try{e.dataTransfer.setDragImage(c.querySelector('.xe-lch'),20,16)}catch(_){}c.classList.add('dragging');p.classList.add('xe-dragging');updSlot()});
 v.addEventListener('dragend',e=>{LST.drag=null;p.classList.remove('xe-dragging');v.querySelectorAll('.dragging').forEach(x=>x.classList.remove('dragging'));updSlot()});
 art.addEventListener('dragover',e=>{if(!LST.drag)return;e.preventDefault();e.dataTransfer.dropEffect='copy';if(slot&&slot.contains(e.target))return;
  const el=e.target.closest&&e.target.closest('.fl-cl > *, .rq-paper > *');if(!el||el===slot)return;const r=el.getBoundingClientRect();placeSlot(p,el,e.clientY<r.top+r.height/2?'before':'after')});
 art.addEventListener('drop',e=>{if(!LST.drag)return;e.preventDefault();const id=LST.drag;LST.drag=null;p.classList.remove('xe-dragging');libAdd(p,id,false)})}
document.addEventListener('selectionchange',()=>{if(!libP||!libP.isConnected||LST.drag)return;const s=getSelection();const a=s.anchorNode&&(s.anchorNode.nodeType===1?s.anchorNode:s.anchorNode.parentElement);if(!a||!a.closest||!a.closest('.fl-art')||(slot&&slot.contains(a)))return;slotFromCaret(libP)});
document.addEventListener('keydown',e=>{if(e.key!=='/'||!libP||!libP.isConnected)return;const t=e.target;if(t.closest&&t.closest('input,textarea,[contenteditable="true"]'))return;const i=libP.querySelector('.xe-lib.on .xe-lsr input');if(i){e.preventDefault();i.focus()}});

/* ---------- selection bar: format, comment, save clause, ask Clavia ---------- */
const QUILL=()=>{try{if(typeof quillSVG==='function'){const navy=document.body.classList.contains('th-navy');return `<svg class="xe-i xe-qi" viewBox="4 1 42 42">${quillSVG(navy?{f:'#2f4778',s:'#1f3160',n:'#B08A4E',i:'#2f4778'}:{f:'#2f5d43',s:'#1f4a33',n:'#B08A4E',i:'#2f5d43'})}</svg>`}}catch(_){}return SV('<path d="M20 4C13 4.5 8 9 6 17"/><path d="M20 4c.4 3.6-1.4 7.5-6 9.6-2.2 1-4.7 1.6-7.6 3.1"/>')};
let selBar=null,selPop=null,selR=null,selTxt='',selSec='';
function cleanText(r){const d=document.createElement('div');d.appendChild(r.cloneContents());d.querySelectorAll('del,.xe-slot').forEach(x=>x.remove());return d.textContent.replace(/\s+/g,' ').trim()}
const selHL=r=>{try{if(r)CSS.highlights.set('xe-sel',new Highlight(r));else CSS.highlights.delete('xe-sel')}catch(_){}};
function hideSel(){selHL(null);selBar&&selBar.classList.remove('on');selPop&&selPop.remove();selPop=null}
function placeSel(){if(!selBar||!selR)return;const r=selR.getBoundingClientRect();if(!r.width&&!r.height){hideSel();return}
 const w=selBar.offsetWidth,h=selBar.offsetHeight;let top=r.top-h-10;if(top<64)top=r.bottom+10;let left=r.left+r.width/2-w/2;left=Math.max(8,Math.min(innerWidth-w-8,left));selBar.style.left=left+'px';selBar.style.top=top+'px';
 if(selPop){const br=selBar.getBoundingClientRect();let pt=br.bottom+6;if(pt+selPop.offsetHeight>innerHeight-8)pt=br.top-selPop.offsetHeight-6;selPop.style.top=pt+'px';selPop.style.left=Math.max(8,Math.min(innerWidth-selPop.offsetWidth-8,br.left))+'px'}}
function mkSelBar(){if(selBar)return selBar;selBar=document.createElement('div');selBar.className='xe-selb';selBar.setAttribute('role','toolbar');selBar.setAttribute('aria-label','Selection');
 selBar.innerHTML=`<button type="button" data-sb="bold" aria-label="Bold" data-tip="Bold">${SV('<path d="M7.5 5h5.25a3.25 3.25 0 0 1 0 6.5H7.5zM7.5 11.5h6a3.5 3.5 0 0 1 0 7h-6z"/>','',1.9)}</button><button type="button" data-sb="italic" aria-label="Italic" data-tip="Italic">${SV('<path d="M10.5 5h7M6.5 19h7M14 5l-4 14"/>')}</button><button type="button" data-sb="underline" aria-label="Underline" data-tip="Underline">${SV('<path d="M7.5 5v6.25a4.5 4.5 0 0 0 9 0V5M6 19.5h12"/>')}</button><span class="xe-s"></span><button type="button" data-sb="comment" aria-label="Comment" data-tip="Comment">${SV('<path d="M4.5 7a2.5 2.5 0 0 1 2.5-2.5h10A2.5 2.5 0 0 1 19.5 7v6.5A2.5 2.5 0 0 1 17 16h-5.5l-4 3.5V16H7a2.5 2.5 0 0 1-2.5-2.5z"/>')}</button><span class="xe-s"></span><button type="button" class="wd" data-sb="save">${INS_IC.lib}<span>Save clause</span></button><button type="button" class="wd" data-sb="ask">${QUILL()}<span>Ask Clavia</span></button>`;
 document.body.appendChild(selBar);
 selBar.addEventListener('mousedown',e=>e.preventDefault());
 selBar.addEventListener('click',e=>{const b=e.target.closest('[data-sb]');if(!b)return;const k=b.dataset.sb,p=document.querySelector('.fl-pane');if(!p)return;
  if(k==='bold'||k==='italic'||k==='underline'){if(MODE==='view')return;restore();document.execCommand(k);sync();return}
  if(k==='comment'){lastSel=selSec||selTxt.slice(0,60);hideSel();if(p.querySelector('.xe-side')){closeLib(p);p.querySelector('.fl-pg').classList.remove('shut');tab(p,'cmt');setTimeout(()=>{const i=p.querySelector('.xe-ri');i&&i.focus()},60)}return}
  if(k==='ask'){const q=selTxt.length>140?selTxt.slice(0,140)+'…':selTxt;hideSel();const ta=[...document.querySelectorAll('textarea')].find(t=>t.offsetParent&&/message/i.test(t.placeholder||''));if(ta){ta.value=`About “${q}” — `;ta.dispatchEvent(new Event('input',{bubbles:true}));ta.focus();ta.setSelectionRange(ta.value.length,ta.value.length)}return}
  if(k==='save'){savePop(p)}});
 return selBar}
const IC_X=()=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>';
function wholeClause(){const r=selR;if(!r)return null;const a=r.commonAncestorContainer,el=a.nodeType===1?a:a.parentElement;const sec=(el&&el.closest('.fl-cl'))||(r.startContainer.parentElement&&r.startContainer.parentElement.closest('.fl-cl'));if(!sec)return null;
 const kids=[...sec.children].filter(x=>x.tagName!=='H3'&&!x.classList.contains('xe-slot'));if(!kids.length)return null;
 const nr=document.createRange();nr.setStartBefore(kids[0]);nr.setEndAfter(kids[kids.length-1]);const s=getSelection();s.removeAllRanges();s.addRange(nr);saved=nr.cloneRange();selR=nr.cloneRange();selHL(selR);
 const h=sec.querySelector('h3');return {sec,head:h?h.textContent.trim():'',text:kids.map(k=>cleanText((()=>{const x=document.createRange();x.selectNodeContents(k);return x})())).filter(Boolean).join('\n\n')}}
function savePop(p){const w=null;
 if(selBar)selBar.classList.remove('on');
 const AGI=LIC2.doc,PLUS=SV('<path d="M12 5v14M5 12h14"/>','',1.6);
 const VIS=[['me','Only me','Nobody else can see it','<rect x="5.5" y="10.5" width="13" height="9" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>'],['team','Legal team','Everyone in your team can use it','<circle cx="9" cy="9" r="3"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0M15.5 6.5a3 3 0 0 1 0 5.5M17 14.5a5 5 0 0 1 3.5 4.5"/>'],['org','Everyone at UnifyApps','Anyone signed in to your workspace','<path d="M5 20V6.5A1.5 1.5 0 0 1 6.5 5h7A1.5 1.5 0 0 1 15 6.5V20M15 10h3.5A1.5 1.5 0 0 1 20 11.5V20M3.5 20h17M8.5 9h3M8.5 12.5h3M8.5 16h3"/>']];
 const svg=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
 const S={ag:'',vis:0,menu:null,title:w?w.head:selSec,text:selTxt};
 const bg=document.createElement('div');bg.className='ex-bg';
 bg.innerHTML=`<div class="ex sc" role="dialog" aria-modal="true" aria-labelledby="sct"><div class="ex-h"><b id="sct">Save clause</b><button type="button" class="ex-x" data-sc="x" aria-label="Close" data-tip="Close">${IC_X()}</button></div>
 <div class="ex-b sc-b"><label class="ex-l" for="scag">Agreement type</label>
 <div class="sc-cw"><label class="sc-in">${AGI}<input id="scag" autocomplete="off" placeholder="Search or add an agreement type"></label><div class="ex-m sc-m" role="listbox" hidden></div></div>
 <label class="ex-l">Clause</label><div class="sc-box"><input class="sc-h" aria-label="Name of clause" value="${esc(S.title)}" placeholder="Name of clause">
 <textarea class="sc-t" aria-label="Clause text" rows="6" placeholder="Clause text">${esc(S.text)}</textarea></div>
 <label class="ex-l">Who can see it</label><div class="ex-vw sc-vw"><button type="button" class="ex-v sc-v" data-sc="v" aria-haspopup="listbox"></button><div class="ex-m sc-vm" hidden></div></div></div>
 <div class="ex-f"><span class="sp"></span><button type="button" class="ex-c" data-sc="x">Cancel</button><button type="button" class="ex-go" data-sc="ok">Save</button></div></div>`;
 document.body.appendChild(bg);requestAnimationFrame(()=>bg.classList.add('on'));
 const inp=bg.querySelector('#scag'),m=bg.querySelector('.sc-m'),vb=bg.querySelector('.sc-v'),vm=bg.querySelector('.sc-vm'),ta=bg.querySelector('.sc-t');
 const fit=()=>{ta.style.height='auto';ta.style.height=Math.min(240,Math.max(120,ta.scrollHeight+2))+'px'};fit();ta.addEventListener('input',fit);
 const drawV=()=>{const x=VIS[S.vis];vb.innerHTML=`<span class="ex-vi">${svg(x[3])}</span><span class="ex-vt"><b>${x[1]}</b><small>${x[2]}</small></span>${SV('<path d="m7 10 5 5 5-5"/>','sc-ch',1.6)}`;vm.innerHTML=VIS.map((o,i)=>`<button type="button" data-vi="${i}"><span class="ex-vi">${svg(o[3])}</span><span class="ex-vt"><b>${o[1]}</b><small>${o[2]}</small></span>${i===S.vis?TK:''}</button>`).join('')};drawV();
 const drawM=()=>{const q=inp.value.trim(),ql=q.toLowerCase();const L=LIBG.filter(g=>!ql||g[1].toLowerCase().includes(ql));const exact=LIBG.some(g=>g[1].toLowerCase()===ql);
  m.innerHTML=L.map(g=>`<button type="button" role="option" data-ag="${esc(g[1])}"><span class="sc-ai">${AGI}</span><span class="ex-vt"><b>${esc(g[1])}</b></span>${S.ag===g[1]?TK:''}</button>`).join('')+(q&&!exact?`${L.length?'<div class="sc-sep"></div>':''}<button type="button" data-ag="${esc(q)}" data-new="1"><span class="sc-ai">${PLUS}</span><span class="ex-vt"><b>Add “${esc(q)}”</b><small>New agreement type</small></span></button>`:'');m.hidden=!m.innerHTML};
 inp.addEventListener('focus',()=>{vm.hidden=true;drawM()});inp.addEventListener('input',()=>{S.ag='';inp.closest('.sc-in').classList.remove('err');drawM()});
 const close=()=>{bg.classList.remove('on');setTimeout(()=>bg.remove(),200);document.removeEventListener('keydown',kd,true);hideSel()};
 const kd=ev=>{if(ev.key==='Escape'){ev.stopPropagation();if(!m.hidden||!vm.hidden){m.hidden=vm.hidden=true;return}close()}if(ev.key==='Enter'&&ev.target===inp){ev.preventDefault();const b=m.querySelector('[data-ag]');b&&b.click()}};document.addEventListener('keydown',kd,true);
 bg.addEventListener('mousedown',ev=>{if(ev.target===bg)close()});
 bg.addEventListener('click',ev=>{const ag=ev.target.closest('[data-ag]');if(ag){S.ag=ag.dataset.ag;inp.value=S.ag;m.hidden=true;inp.closest('.sc-in').classList.remove('err');return}
  const vi=ev.target.closest('[data-vi]');if(vi){S.vis=+vi.dataset.vi;vm.hidden=true;drawV();return}
  if(!ev.target.closest('.sc-cw'))m.hidden=true;
  const b=ev.target.closest('[data-sc]');if(!b){if(!ev.target.closest('.sc-vw'))vm.hidden=true;return}const k=b.dataset.sc;
  if(k==='x'){close();return}
  if(k==='v'){vm.hidden=!vm.hidden;return}
  if(k==='ok'){const name=(S.ag||inp.value).trim(),t=bg.querySelector('.sc-h').value.trim().replace(/^\d+\.\s*/,''),txt=ta.value.trim();
   if(!name){inp.closest('.sc-in').classList.add('err');inp.focus();return}if(!txt){ta.focus();return}
   let g=LIBG.find(x=>x[1].toLowerCase()===name.toLowerCase());if(!g){g=['g'+Date.now(),name,name];LIBG.push(g)}
   const id='u'+Date.now();LIB.push({id,g:g[0],t:t||'Untitled clause',v:{'Starting position':txt}});close();
   const ts=document.createElement('div');ts.className='xe-svtst';ts.innerHTML=`${LIC2.ok}<span>Saved <b>${esc(t||'Untitled clause')}</b> to the clause library</span><button type="button">View</button>`;document.body.appendChild(ts);requestAnimationFrame(()=>ts.classList.add('on'));
   const kill=()=>{ts.classList.remove('on');setTimeout(()=>ts.remove(),250)};const tm=setTimeout(kill,5000);
   ts.querySelector('button').onclick=()=>{clearTimeout(tm);kill();LST.q='';LST.g='all';LST.open=id;openLib(p);const v=p.querySelector('.xe-lib');if(v){const si=v.querySelector('.xe-lsr input');si&&(si.value='');const lab=v.querySelector('.xe-lag span');lab&&(lab.textContent='All agreement types')}libList(p);setTimeout(()=>{const c=p.querySelector(`[data-lc="${id}"]`);c&&c.scrollIntoView({block:'center',behavior:'smooth'})},250)}}});
 setTimeout(()=>inp.focus(),60)}
document.addEventListener('mouseup',e=>{if(e.target.closest&&e.target.closest('.xe-selb,.xe-svp,#xe-menu'))return;setTimeout(()=>{const s=getSelection();if(!s.rangeCount||s.isCollapsed){if(!selPop)hideSel();return}const r=s.getRangeAt(0);const a=r.commonAncestorContainer;const el=a.nodeType===1?a:a.parentElement;if(!el||!el.closest('.fl-art')){hideSel();return}
 const t=cleanText(r);if(t.length<3){hideSel();return}selTxt=t;selR=r.cloneRange();selHL(selR);const sec=el.closest('.fl-cl')||(r.startContainer.parentElement&&r.startContainer.parentElement.closest('.fl-cl'));const h=sec&&sec.querySelector('h3');selSec=h?h.textContent.replace(/^\d+\.\s*/,'').trim():'';
 selPop&&(selPop.remove(),selPop=null);mkSelBar();selBar.querySelectorAll('[data-sb="bold"],[data-sb="italic"],[data-sb="underline"]').forEach(b=>b.disabled=MODE==='view');selBar.classList.add('on');placeSel()},10)});
document.addEventListener('mousedown',e=>{if(e.target.closest&&e.target.closest('.xe-selb,.xe-svp,#xe-menu'))return;hideSel()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&selBar&&selBar.classList.contains('on')&&!selPop)hideSel()});
document.addEventListener('scroll',()=>{if(selBar&&selBar.classList.contains('on'))placeSel()},true);

/* clause adds share the toolbar undo / redo */
const HIST=[],REDO=[];
function histDrop(n){const i=HIST.findIndex(h=>h.node===n);if(i>-1)HIST.splice(i,1)}
function histUndo(p){const h=HIST[HIST.length-1];if(!h||h.native)return false;HIST.pop();if(!h.node.isConnected)return histUndo(p);
 h.next=h.node.nextSibling;h.par=h.node.parentNode;h.node.remove();REDO.push(h);if(lastIns===h.node)lastIns=null;regroup(p);return true}
function histRedo(p){const h=REDO[REDO.length-1];if(!h)return false;REDO.pop();if(!h.par||!h.par.isConnected)return histRedo(p);
 h.par.insertBefore(h.node,h.next&&h.next.parentNode===h.par?h.next:null);HIST.push(h);regroup(p);h.node.classList.add('xe-flash');setTimeout(()=>h.node.classList.remove('xe-flash'),1600);h.node.scrollIntoView({block:'nearest',behavior:'smooth'});return true}
document.addEventListener('beforeinput',e=>{if(!e.target.closest||!e.target.closest('.fl-art'))return;if(/^history(Undo|Redo)$/.test(e.inputType)){const p=e.target.closest('.fl-pane');if(e.inputType==='historyUndo'&&histUndo(p)){e.preventDefault()}else if(e.inputType==='historyRedo'&&histRedo(p)){e.preventDefault()}return}
 const t=HIST[HIST.length-1];if(!t||!t.native)HIST.push({native:1});REDO.length=0},true);
document.addEventListener('keydown',e=>{if(!(e.metaKey||e.ctrlKey)||e.key.toLowerCase()!=='z'||!e.target.closest||!e.target.closest('.fl-art'))return;const p=e.target.closest('.fl-pane');if(MODE==='view')return;if(e.shiftKey?histRedo(p):histUndo(p))e.preventDefault()},true);

/* ---------- layout ---------- */
const LY={m:'Normal',o:'Portrait',z:'A4',c:'One',l:'1.5'};
const LIC={
 mar:IG('<rect x="4.5" y="4" width="15" height="16" rx="2.5"/><path d="M8.5 4v16M15.5 4v16M4.5 8h15M4.5 16h15" stroke-width="1" stroke-dasharray="1.5 1.75"/>'),
 ori:IG('<rect x="4.5" y="9" width="15" height="10.5" rx="2.5"/><path d="M8.5 6.25a5.5 5.5 0 0 1 7 0"/><path d="M15.75 3.75v2.75H13"/>'),
 siz:IG('<rect x="5" y="3.5" width="14" height="17" rx="2.5"/><path d="M8.5 10.5v-3h3M15.5 13.5v3h-3"/>'),
 col:IG('<rect x="4" y="4.5" width="16" height="15" rx="2.5"/><path d="M12 4.5v15"/><path d="M7 8.5h2.5M7 11.5h2.5M14.5 8.5H17M14.5 11.5H17" stroke-width="1.3"/>'),
 lsp:IG('<path d="M11 6.5h9M11 12h9M11 17.5h9"/><path d="M5.5 5v14M3.5 7l2-2 2 2M3.5 17l2 2 2-2"/>')};
function layoutMenu(btn,p){
 const art=p.querySelector('.fl-art');
 const tk=(cur,v)=>({t:v,on:cur===v});
 const items=[
  {ic:'mar',t:'Margins',s:LY.m,sub:()=>['Normal','Narrow','Wide'].map(v=>tk(LY.m,v))},
  {ic:'ori',t:'Orientation',s:LY.o,sub:()=>['Portrait','Landscape'].map(v=>tk(LY.o,v))},
  {ic:'siz',t:'Size',s:LY.z,sub:()=>['A4','Letter','Legal'].map(v=>tk(LY.z,v))},
  {sep:1},
  {ic:'col',t:'Columns',s:LY.c,sub:()=>['One','Two'].map(v=>tk(LY.c,v))},
  {ic:'lsp',t:'Line spacing',s:LY.l,sub:()=>['1.0','1.15','1.5','2.0'].map(v=>tk(LY.l,v))}];
 openIns(btn,items.map(it=>({...it,ic:null,icH:LIC[it.ic]})),(v,parent)=>{
  if(parent==='Margins')LY.m=v;if(parent==='Orientation')LY.o=v;if(parent==='Size')LY.z=v;if(parent==='Columns')LY.c=v;if(parent==='Line spacing')LY.l=v;applyLayout(art)})}
function applyLayout(art){if(!art)return;
 const pad={Normal:'44px 52px 56px',Narrow:'28px 28px 36px',Wide:'56px 84px 64px'}[LY.m];
 const w={A4:640,Letter:660,Legal:660}[LY.z]*(LY.o==='Landscape'?1.38:1);
 art.style.padding=pad;art.style.maxWidth=Math.round(w)+'px';art.style.minHeight=LY.z==='Legal'?'1060px':'';
 art.style.columnCount=LY.c==='Two'?2:'';art.style.columnGap=LY.c==='Two'?'32px':'';
 art.querySelectorAll('p,li').forEach(x=>x.style.lineHeight=LY.l==='1.5'?'':(+LY.l*1.25).toFixed(2))}
})();
