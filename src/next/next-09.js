{
const $=s=>document.querySelector(s),wait=ms=>new Promise(r=>setTimeout(r,ms));
const go=async h=>{if(location.hash.slice(1)!==h){location.hash=h;await wait(650)}else await wait(80)};
const el=async(s,t=1500)=>{const e0=Date.now();while(Date.now()-e0<t){const e=document.querySelector(s);if(e)return e;await wait(80)}return null};
const ring=e=>{if(!e)return;e.scrollIntoView({block:'nearest',inline:'nearest'});e.classList.remove('fx-ring');void e.offsetWidth;e.classList.add('fx-ring');setTimeout(()=>e.classList.remove('fx-ring'),1900)};
const tap=async s=>{const e=await el(s);if(e)e.click();return e};
const show=async s=>ring(await el(s));
const NW='review/0';
const cell=async k=>{await go(NW);await tap('.rv-side .x[data-a="close"]');const e=await el(`[data-cell="${k}"]`);if(e){e.scrollIntoView({block:'center',inline:'center'});e.click()}await wait(350)};
const F=[
['Editor',[
 ['Document editor','Redlined MSA with the toolbar, tracked changes and comments',async()=>{await go('chat/flow-markup');const z=ms=>new Promise(r=>setTimeout(r,ms));for(let k=0;k<40&&!document.querySelector('.xe-tb');k++){const q=[...document.querySelectorAll('button.fl-qr[data-i="0"]')].filter(b=>b.offsetParent);q.length&&q[q.length-1].click();await z(700)}const mk=document.getElementById('mark');if(mk&&mk.getAttribute('aria-expanded')==='true')mk.click()}]]],
['Forms',[
 ['Obligation rule','Edit what Clavia tracks in signed contracts, and test it on one',()=>window.openObRule()],
 ['Obligation rule: five directions','Questions, composer, property sheet, settings and rule builder side by side',()=>window.openObVar()]]],
['Redline journeys',[
 ['1 · Playbook + a file from this laptop','',()=>go('chat/flow-markup'),1],
 ['12 · Two versions of the same agreement','A comparison, not a redline',()=>go('chat/flow-compare'),1]]],
['Templates and drafting',[
 ['Draft with the values in a spreadsheet','Their word for a thing is not always ours',()=>go('chat/flow-draft'),1]]],
['Review tables',[
 ['Review table list','All tables with owners, status and filters',()=>go('reviews')],
 ['Start in chat',"Add documents and say what you need; Clavia sets up the columns",()=>go('review/new')],
 ['Needs review','Answers Clavia was not sure of, waiting for a lawyer',async()=>{await go(NW);show('[data-a="rvm"]')}],
 ['Review mode','Go through flagged answers one by one, beside the document',async()=>{await go(NW);await tap('[data-a="rvm"]')}],
 ['Choose between readings','Two clauses disagree, pick the right answer',()=>cell('n4:coc')],
 ['New reading beside a verified answer','A re-run never overwrites what a lawyer verified',()=>cell('n3:coc')],
 ['Cell history and restore','Every change to an answer, with restore',async()=>{await cell('n3:coc');await tap('.rv-side [data-a="hist"]')}],
 ['Edit an answer','Manual edits are tracked with who and when',async()=>{await cell('n1:amt');await tap('.rv-side [data-a="edit"]')}],
 ['Run one cell again','Re-run a single answer instead of the column',async()=>{await cell('n2:cap');show('.rv-side [data-a="rerun"]')}],
 ['Verify and flag','Mark answers as checked or as a problem',async()=>{await cell('n2:cap');show('.rv-side [data-a="verify"]')}],
 ['Filter rows','All rows, needs review, flagged, verified',async()=>{await go(NW);await tap('[data-a="rfm"]')}],
 ['Sync new documents','Pull in files added to the source folder',async()=>{await go(NW);show('[data-a="sync"]')}],
 ['Folder view and file groups','Group files and analyse a group as one',async()=>{await go(NW);await tap('[data-a="vwm"]');await wait(150);await tap('[data-rm] [data-a="vfold"]')}],
 ['Add a column','Guided setup, conditional columns and reference files',async()=>{await go(NW);await tap('.rv-bar [data-a="addcol"]')}],
 ['Chat beside the table','Chat on the left, the table or a document on the right',()=>go('review/0/chat')],
 ['Rename and versions','Title menu with versions and delete',async()=>{await go(NW);await tap('[data-a="tmenu"]')}],
 ['Export with answer status','Excel or CSV with status and clause source',async()=>{await go(NW);await wait(100);await tap('.pd-top [data-a="share"]');await wait(150);await tap('[data-shm] [data-t="export"]')}],
 ['Verified-only sharing','Business users see an answer once Legal verifies it',async()=>{await go(NW);await wait(100);await tap('.pd-top .rv-ib[data-a="share"]')}],
 ['Preview as a business user','What a business user sees today',async()=>{await go(NW);await wait(100);await tap('.pd-top .rv-ib[data-a="share"]');await tap('[data-a="bizon"]')}],
 ['Table rules','Who verifies, what goes to review, exports and history',async()=>{await go(NW);await tap('.rv-side .x[data-a="close"]');await tap('[data-a="rules"]')}],
 ['Unreadable documents','Scanned files are marked, with a re-upload prompt',async()=>{await go(NW);const r=await el('[data-row="n11"]');if(r){r.scrollIntoView({block:'center'});ring(r.querySelector('.u1')||r)}}],
 ['Document view','One document with all its answers, verify all, jump to and a switcher',async()=>{await go(NW);await wait(100);await tap('[data-row="n4"] .dvo')},1],
 ['Assign rows','Row menu or selection bar, with people who get access to check',async()=>{await go(NW);await wait(100);await tap('[data-row="n3"] [data-a="rmenu"]')},1],
 ['Preview a column on 5 rows','Try a new question on five documents, then run it on all',async()=>{await go(NW);await tap('.rv-bar [data-a="addcol"]')},1],
 ['Filter or hide by column','Column menu: filter by an answer, or hide the column',async()=>{await go(NW);await tap('.rt .h [data-col="coc"]')},1],
 ['Wrap text','Show every answer in full, rows grow taller',async()=>{await go(NW);await tap('[data-a="vwm"]');await wait(150);await tap('[data-rm] [data-a="wr2"]')},1],
 ['Add files','From your computer, SharePoint, Google Drive or Vault',async()=>{await go(NW);await tap('[data-a="afm"]')},1],
 ['Save as template or to Vault','Reuse the columns, or keep the table with the client’s files',async()=>{await go(NW);await tap('[data-a="tmenu"]')},1],
 ['Filter rows','Conditions on any column: contains, is, needs review, verified, flagged',async()=>{await go(NW);await tap('.rv-bar [data-a="rlf"]')},1],
 ['Add template','Add columns from a template, field by field',async()=>{await go(NW);await new Promise(r=>setTimeout(r,300));window.openTplM&&openTplM()},1],
 ['Assign all rows','Give the rows in view to one reviewer',async()=>{await go(NW);await tap('.rv-bar [data-a="asgall"]')},1]]],
['Composer',[
 ['Add from Repository','Search with filters for counterparty, type, format, owner and date',async()=>{await go('home');CMP.openRepo()},1],
 ['Cloud services','SharePoint, Google Drive, OneDrive and Dropbox pickers',async()=>{await go('home');CMP.openSvc('sp')},1],
 ['@ to tag','People, playbooks, templates and tables inline',async()=>{await go('home');document.getElementById('atb').click()},1],
 ['Source window','All sources by tab, from View all',async()=>{await go('home');CMP.openSources()},1],
 ['Improve prompt','The pencil rewrites your words; Cmd-J, Cmd-Z to undo',async()=>{await go('home');const t=document.getElementById('ta');t.value='check liability cap in brightwell msa for the sales team';t.dispatchEvent(new Event('input'));CMP.runImprove()},1],
 ['Prompt library','Pinned prompts, search, edit, delete and pin',async()=>{await go('home');setTimeout(()=>CMP.plOpen(),50)},1],
 ['New prompt with AI','Write or edit a prompt with AI',async()=>{await go('home');CMP.openEditor()},1],
 ['Share a prompt','Only me, Restricted or Everyone',async()=>{await go('home');CMP.share()},1],
 ['Delete a prompt','A card that names the prompt; no key deletes',async()=>{await go('home');CMP.del()},1],
 ['Keep this as a prompt','Offered once, under your first message',async()=>{CMP_resetOffer();await go('home');const t=document.getElementById('ta');t.value='Which contracts can the other side end if we buy Northwind?';t.dispatchEvent(new Event('input'));document.getElementById('send').click()},1],
 ['Brand colour','Switch between forest green and midnight navy from your name',async()=>{await go('home');await wait(100);document.querySelector('.rail .me').click()},1],
 ['Save what you typed as a prompt','Shows up in the box once you have typed a few words',async()=>{await go('home');const t=document.getElementById('ta');t.value='Summarise the indemnity clauses and flag any uncapped liability.';t.dispatchEvent(new Event('input'));t.focus()},1],
 ['Dictation','A soft ring pulses around the mic while it listens',async()=>{await go('home');document.getElementById('mic').click()},1]]],
['Home and chat',[
 ['Ask Clavia','Start a matter from the home composer',async()=>{await go('home');const t=$('#ta');t&&t.focus();ring(t&&t.closest('.composer,form,div'))}],
 ['Chat with citations','Answers that point to the exact clause',()=>go('chat')]]],
['Playbooks',[
 ['Playbook library','Search, filter and group your playbooks',async()=>{await go('playbooks');show('.view:not([hidden]) [data-gb="st"]')}],
 ['Playbook editor','Positions, fallbacks and activity for one playbook',()=>go('playbook-saas')]]],
['Templates',[
 ['Template library','Grouping by status, type and owner',()=>go('templates')],
 ['Template detail','Clauses, details and activity',()=>go('template/0')]]],
['Intake',[
 ['Request queue','Incoming requests with owner and status filters',()=>go('intake')],
 ['Request detail','Draft, AI summary and documents for one request',()=>go('intake/RQ-1051')]]],
['Vault',[
 ['Vaults','Folders synced from your document systems',()=>go('vault')],
 ['Vault detail','Files and the review tables built on them',()=>go('vault/nw')]]]

];
const btn=$('#fgBtn'),pn=$('#fgP'),L=$('#fgL'),Q=$('#fgQ');
$('#fgN').textContent=F.reduce((a,g)=>a+g[1].length,0);
const draw=()=>{const q=Q.value.trim().toLowerCase();let h='',n=0;F.forEach((g,gi)=>{const it=g[1].map((x,i)=>[x,i]).filter(([x])=>!q||(x[0]+' '+x[1]+' '+g[0]).toLowerCase().includes(q));if(!it.length)return;h+=`<div class="fg-g">${g[0]}</div>`+it.map(([x,i])=>{n++;return `<button class="fg-i${x[3]?' new':''}" data-g="${gi}" data-i="${i}"><b>${x[0]}</b><small>${x[1]}</small></button>`}).join('')});L.innerHTML=h||'<div class="fg-e">No feature matches that.</div>'};
const open=v=>{pn.hidden=!v;btn.setAttribute('aria-expanded',v);if(v){Q.value='';draw();L.scrollTop=0;setTimeout(()=>Q.focus(),30)}};
let drag=null,moved=false;
const place=()=>{if(!btn.classList.contains('mv'))return;const r=btn.getBoundingClientRect(),W=innerWidth,H=innerHeight,pw=360;
 pn.style.right='auto';pn.style.bottom='auto';
 pn.style.left=Math.max(12,Math.min(W-pw-12,r.right-pw))+'px';
 const ph=Math.min(pn.scrollHeight||560,H-160);const above=r.top-ph-10>12;
 pn.style.top=(above?r.top-ph-10:Math.min(H-ph-12,r.bottom+10))+'px'};
const setPos=(x,y)=>{const W=innerWidth,H=innerHeight,w=btn.offsetWidth,h=btn.offsetHeight;x=Math.max(8,Math.min(W-w-8,x));y=Math.max(8,Math.min(H-h-8,y));btn.classList.add('mv');btn.style.left=x+'px';btn.style.top=y+'px';btn.style.right='auto';btn.style.bottom='auto';return [x/W,y/H]};
try{const sv=JSON.parse(localStorage.getItem('clavia-fg')||'null');if(sv)setPos(sv[0]*innerWidth,sv[1]*innerHeight)}catch(e){}
btn.addEventListener('pointerdown',e=>{if(e.button)return;const r=btn.getBoundingClientRect();drag={dx:e.clientX-r.left,dy:e.clientY-r.top,sx:e.clientX,sy:e.clientY};moved=false;btn.setPointerCapture(e.pointerId)});
btn.addEventListener('pointermove',e=>{if(!drag)return;if(!moved&&Math.hypot(e.clientX-drag.sx,e.clientY-drag.sy)<4)return;if(!moved){moved=true;btn.classList.add('drag');open(false)}setPos(e.clientX-drag.dx,e.clientY-drag.dy)});
btn.addEventListener('pointerup',e=>{if(!drag)return;drag=null;btn.classList.remove('drag');if(moved){const r=btn.getBoundingClientRect();try{localStorage.setItem('clavia-fg',JSON.stringify([r.left/innerWidth,r.top/innerHeight]))}catch(_){}}});
addEventListener('resize',()=>{if(btn.classList.contains('mv')){const r=btn.getBoundingClientRect();setPos(r.left,r.top)}});
btn.addEventListener('click',e=>{e.stopPropagation();if(moved){moved=false;return}open(pn.hidden);place()});
Q.addEventListener('input',draw);
Q.addEventListener('keydown',e=>{if(e.key==='Enter'){const b=L.querySelector('.fg-i');b&&b.click()}});
L.addEventListener('click',e=>{const b=e.target.closest('.fg-i');if(!b)return;e.stopPropagation();open(false);F[+b.dataset.g][1][+b.dataset.i][2]()});
document.addEventListener('click',e=>{if(!pn.hidden&&!e.target.closest('#fgP'))open(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!pn.hidden)open(false)});
}
