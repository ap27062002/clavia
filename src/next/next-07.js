{
const P=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const I={x:P('<path d="M6 6l12 12M18 6 6 18"/>'),max:P('<path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/>'),up:P('<path d="M12 19V5M6 11l6-6 6 6"/>'),bk:P('<path d="M15 6l-6 6 6 6"/>'),tb:P('<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M4 10h16M10 10v9"/>')};
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const main=document.querySelector('.main');let el=null,feed=null,started=false;
const cite=(rid,ck,t)=>`<button class="sx-c" data-doc="${rid}:${ck}">${t}</button>`;
const SUG=['Which contracts need consent on a change of control?','Sync the 3 new documents','Add a column for termination for convenience','What still needs review?'];
function build(){el=document.createElement('aside');el.className='sx';el.setAttribute('aria-label','Chat');
 el.innerHTML=`<div class="sx-h"><b>Northwind acquisition: material contracts</b><button data-x="max" aria-label="Full-width table" data-tip="Close chat">${I.x}</button></div><div class="sx-f"></div><div class="sx-d"><form class="ask sx-ask"><textarea rows="1" placeholder="Ask about the table, or tell Clavia what to change…" aria-label="Message"></textarea><div class="bar"><button class="b ic" type="button" aria-label="Add">${P('<path d="M12 5v14M5 12h14"/>')}</button><span class="sp"></span><button class="b tx" type="button">Auto${P('<path d="m7 10 5 5 5-5"/>')}</button><button class="send" type="submit" aria-label="Send">${I.up}</button></div></form></div>`;
 main.insertBefore(el,main.firstChild);feed=el.querySelector('.sx-f');
 const ta=el.querySelector('textarea'),sb=el.querySelector('form .send');
 ta.addEventListener('input',()=>{sb.classList.toggle('ready',!!ta.value.trim());sb.classList.toggle('on',!!ta.value.trim());ta.style.height='26px';ta.style.height=Math.min(160,ta.scrollHeight)+'px'});
 ta.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();el.querySelector('form').requestSubmit()}});
 el.querySelector('form').addEventListener('submit',e=>{e.preventDefault();const v=ta.value.trim();if(!v)return;ta.value='';ta.dispatchEvent(new Event('input'));ask(v)});
 el.addEventListener('click',e=>{const x=e.target.closest('[data-x]');if(x){location.hash='review/'+(location.hash.split('/')[1]||'0');return}
  const g=e.target.closest('[data-sg]');if(g){ask(g.dataset.sg);return}
  const d=e.target.closest('[data-doc]');if(d){openDoc(...d.dataset.doc.split(':'));return}
  const a=e.target.closest('[data-do]');if(a&&a.dataset.do==='review')RVAPI.review()});}
function scroll(){feed.scrollTo({top:feed.scrollHeight,behavior:'smooth'})}
function sugH(list){return `<div class="sx-sg"><small>Suggestions</small>${list.map(t=>`<button data-sg="${esc(t)}"><span>↳</span>${esc(t)}</button>`).join('')}</div>`}
function intro(){const st=RVAPI.stats();
 feed.innerHTML=`<div class="sx-u">Let’s work on the Northwind acquisition review table.</div><div class="sx-a"><div class="sx-st">${I.tb}Read the review table</div><p>The table is open beside this chat: ${RVAPI.rows()} documents and ${RVAPI.cols()} columns. ${st.ok} ${st.ok===1?'answer is':'answers are'} verified, ${st.nr} need review and ${st.fl} ${st.fl===1?'is':'are'} flagged.</p>${RVAPI.newd()?`<p>${RVAPI.newd()} new documents arrived in the data room since the last sync. Syncing reads only those, and keeps every verified answer as it is.</p>`:''}<p>Ask about what the table shows, or tell me to add, change or remove a column. Each change is saved as a new version.</p>${sugH(SUG.slice(0,3))}</div>`;}
function answer(q){const t=q.toLowerCase();
 if(/sync/.test(t)){const n=RVAPI.newd();if(n)setTimeout(()=>RVAPI.sync(),300);return {st:'Synced the data room',h:n?`<p>Syncing ${n} new documents now. They appear at the bottom of the table and every column runs on them. Verified answers on the other rows stay as they are.</p>`:`<p>The table is already up to date with the data room.</p>`,sg:['Which contracts need consent on a change of control?']}}
 if(/column|add/.test(t)){const nm=/convenience/.test(t)||!/for (.+)/.test(t)?'Termination for convenience':q.match(/for (.+)/i)[1].replace(/\?$/,'');const l=nm.charAt(0).toUpperCase()+nm.slice(1);
  setTimeout(()=>RVAPI.addCol(l,'Can either party end the agreement without cause, and on what notice?'),300);
  return {st:'Added a column',h:`<p>Added <b style="font-weight:500">${esc(l)}</b>, asking: “Can either party end the agreement without cause, and on what notice?”</p><p>It is filling in row by row on the right. Check two or three answers before you rely on the column.</p>`,sg:['What still needs review?']}}
 if(/review|check|unsure|sure/.test(t)){const st=RVAPI.stats();return {st:'Read the review table',h:`<p>${st.nr} answers need review. The one that matters most for the deal is Garnet Cloud: ${cite('n4','coc','clause 22.4 says notice only')}, but ${cite('n4','coc','Schedule 2 reads differently')}.</p><p>Three are assigned to you, so they come first.</p><button class="sx-act" data-do="review">Start review</button>`,sg:[]}}
 if(/end|walk|terminat|acquir|buy|control|consent/.test(t))return {st:'Read 59 documents',h:`<p>14 agreements need the customer’s consent before a change of control, including ${cite('n6','coc','Silverline Payroll')}, ${cite('n9','coc','Dunmore Electrical')} and ${cite('n38','coc','Blackwater Data Centres')}. The other 45 need notice only.</p><p>Garnet Cloud is not settled yet. ${cite('n4','coc','Clause 22.4')} asks only for notice, but Schedule 2 reads differently. A lawyer still needs to choose between the two readings.</p>`,sg:['What still needs review?','Add a column for termination for convenience']};
 return {st:'Read the review table',h:`<p>I looked across all ${RVAPI.rows()} rows. Most agreements can’t be ended without cause. Only 9 let either party walk away, such as ${cite('n8','exit','Fairholt Engineering')} and ${cite('n31','exit','Westbrook Energy')}.</p><p>Ask me to add a column if you want this tracked in the table.</p>`,sg:['Which contracts need consent on a change of control?']}}
function ask(q){feed.querySelectorAll('.sx-sg').forEach(s=>s.remove());
 feed.insertAdjacentHTML('beforeend',`<div class="sx-u">${esc(q)}</div><div class="sx-a sx-w"><div class="sx-st run"><i></i>Reading the table…</div></div>`);scroll();
 const r=answer(q);setTimeout(()=>{const w=feed.querySelector('.sx-w');w.classList.remove('sx-w');w.innerHTML=`<div class="sx-st">${I.tb}${r.st}</div>${r.h}${r.sg&&r.sg.length?sugH(r.sg):''}`;scroll()},900)}
function openDoc(rid,ck){const d=RVAPI.doc(rid,ck);if(!d)return;const rv=document.getElementById('rv');closeDoc();
 const w=document.createElement('div');w.className='sx-doc';w.innerHTML=`<div class="sx-dh"><button class="bk" data-dx>${I.bk}Table</button><b>${esc(d.name)}</b><small>${esc(d.col)} · ${esc(d.src)}</small></div><div class="rvm-doc"><article class="rq-paper">${d.html}</article></div>`;
 rv.appendChild(w);rv.scrollTop=0;w.querySelector('[data-dx]').addEventListener('click',closeDoc);
 requestAnimationFrame(()=>{const sc=w.querySelector('.rvm-doc'),h=w.querySelector('.hlx');if(sc&&h)sc.scrollTop=Math.max(0,h.offsetTop-sc.offsetTop-140)})}
function closeDoc(){document.querySelectorAll('#rv .sx-doc').forEach(x=>x.remove())}
window.sxRoute=on=>{if(!on){closeDoc();return}if(!el)build();if(!started){started=true;intro()}setTimeout(()=>el.querySelector('textarea').focus({preventScroll:true}),200)};
if(/^review\/\d+\/chat$/.test(location.hash.slice(1))){main.classList.add('sxs');sxRoute(true)}
}
