/* ===== Composer features: marks, @, improve, dictation, sources, prompt library ===== */
(()=>{
const $=s=>document.querySelector(s);
const ta=$('#ta'),ask=$('#ask'),wrap=ask.parentNode,bar=ask.querySelector('.bar'),plusBtn=$('#plus'),plusMenu=$('#plusmenu'),mdlBtn=$('#mdl'),mdlMenu=$('#mdlmenu'),sendBtn=$('#send');
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const S=(d,w=1.7)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const G={
 plus:S('<path d="M12 4.5v15M4.5 12h15"/>'),
 at:S('<circle cx="12" cy="12" r="3.1"/><path d="M15.1 9.2v3.6a2.3 2.3 0 0 0 4.6 0V12a7.7 7.7 0 1 0-3.2 6.25"/>',1.6),
 pen:S('<path d="M15.8 4.9a1.9 1.9 0 0 1 2.7 0l.6.6a1.9 1.9 0 0 1 0 2.7L8.6 18.7l-4.1 1.1 1.1-4.1Z"/><path d="m14.3 6.4 3.3 3.3"/>'),
 mic:S('<rect x="8.75" y="3" width="6.5" height="11.5" rx="3.25"/><path d="M5.25 10.75a6.75 6.75 0 0 0 13.5 0M12 17.5V21"/>',1.6),
 cv:S('<path d="m7 10 5 5 5-5"/>',1.6),
 x:S('<path d="M18 6 6 18M6 6l12 12"/>'),
 back:S('<path d="M15 6l-6 6 6 6"/>'),
 search:S('<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>'),
 up:S('<path d="M12 19V5M6 11l6-6 6 6"/>',1.8),
 tick:S('<path d="M20 6 9 17l-5-5"/>',2),
 upload:S('<path d="M12 15V4M8 8l4-4 4 4"/><path d="M5 13v5.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V13"/>'),
 folderup:S('<path d="M3.5 7.5V17a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2V9.5a2 2 0 0 0-2-2h-6.3L10.4 5H5.5a2 2 0 0 0-2 2.5Z"/><path d="M12 16v-5M9.5 13.5 12 11l2.5 2.5"/>'),
 repo:S('<rect x="3.5" y="4.5" width="17" height="5" rx="1.5"/><path d="M5 9.5v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8M10 13.5h4"/>'),
 site:S('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M4 9.5h16M9 9.5V20"/>'),
 cloud:S('<path d="M7.5 18.5h9.5a3.8 3.8 0 0 0 .6-7.6 5.6 5.6 0 0 0-10.8 1.4 3.1 3.1 0 0 0 .7 6.2Z"/>'),
 box:S('<path d="m12 3.5 8 4.5v8L12 20.5 4 16V8Z"/><path d="m4 8 8 4.5L20 8M12 12.5v8"/>'),
 drive:S('<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="M3.5 13.5h17"/><circle cx="16.5" cy="16" r=".6" fill="currentColor"/>'),
 doc:S('<path d="M14 3.5H8A2.5 2.5 0 0 0 5.5 6v12A2.5 2.5 0 0 0 8 20.5h8a2.5 2.5 0 0 0 2.5-2.5V8Z"/><path d="M14 3.5V8h4.5"/>',1.5),
 lines:S('<path d="M14 3.5H8A2.5 2.5 0 0 0 5.5 6v12A2.5 2.5 0 0 0 8 20.5h8a2.5 2.5 0 0 0 2.5-2.5V8Z"/><path d="M14 3.5V8h4.5M9 12.5h6M9 16h4"/>',1.5),
 pres:S('<rect x="3.5" y="4.5" width="17" height="11" rx="1.5"/><path d="M12 15.5V20M8.5 20h7"/>',1.5),
 sheet:S('<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 9.5h16M4 14.5h16M10 9.5V20"/>',1.5),
 app:S('<rect x="4" y="4" width="7" height="7" rx="1.6"/><rect x="13" y="4" width="7" height="7" rx="1.6"/><rect x="4" y="13" width="7" height="7" rx="1.6"/><rect x="13" y="13" width="7" height="7" rx="1.6"/>',1.5),
 book:S('<path d="M5 5.5A1.5 1.5 0 0 1 6.5 4H19v14H6.5A1.5 1.5 0 0 0 5 19.5Zm0 14A1.5 1.5 0 0 0 6.5 21H19"/>',1.5),
 tpl:S('<path d="M14 3.5H8A2.5 2.5 0 0 0 5.5 6v12A2.5 2.5 0 0 0 8 20.5h8a2.5 2.5 0 0 0 2.5-2.5V8Z"/><path d="M14 3.5V8h4.5M9 13h6M9 16.5h3"/>',1.5),
 table:S('<path d="M4 9h16M4 14h16M10 9v11M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"/>',1.5),
 globe:S('<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.5 3.4 5.3 3.4 8.5s-1 6-3.4 8.5c-2.4-2.5-3.4-5.3-3.4-8.5s1-6 3.4-8.5Z"/>',1.5),
 deep:S('<circle cx="10.5" cy="10.5" r="6"/><path d="m20 20-5.2-5.2M10.5 7.5v6M7.5 10.5h6"/>',1.5),
 proj:S('<path d="M3.5 7.5V17a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2V9.5a2 2 0 0 0-2-2h-6.3L10.4 5H5.5a2 2 0 0 0-2 2.5Z"/>',1.5),
 edit:S('<path d="M15.8 4.9a1.9 1.9 0 0 1 2.7 0l.6.6a1.9 1.9 0 0 1 0 2.7L8.6 18.7l-4.1 1.1 1.1-4.1Z"/>',1.5),
 bin:S('<path d="M5 7h14M10 7V5h4v2M7 7l.8 12a1.5 1.5 0 0 0 1.5 1.4h5.4a1.5 1.5 0 0 0 1.5-1.4L17 7"/>',1.5),
 pin:S('<path d="M9 4h6l-1 6 3 3H7l3-3ZM12 13v7"/>',1.5),
 lock:S('<rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',1.5),
 two:S('<circle cx="9" cy="9" r="3"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><circle cx="16.5" cy="9.5" r="2.5"/><path d="M15.5 14.2A4.8 4.8 0 0 1 21 19"/>',1.5),
 bldg:S('<path d="M5 20.5V5.5A1.5 1.5 0 0 1 6.5 4h7A1.5 1.5 0 0 1 15 5.5v15M15 10h3.5a1.5 1.5 0 0 1 1.5 1.5v9M3.5 20.5h17M8.5 8h3M8.5 11.5h3M8.5 15h3"/>',1.5),
 chevr:S('<path d="m9 6 6 6-6 6"/>',1.6),
 star:S('<path d="M12 4v16M4 12h16"/>',1.5),
 improve:S('<path d="M4 6.5h11M4 11h6M4 15.5h4"/><path d="M16.8 10.2c.4 2.9 1.5 4 4.4 4.4-2.9.4-4 1.5-4.4 4.4-.4-2.9-1.5-4-4.4-4.4 2.9-.4 4-1.5 4.4-4.4Z" stroke-linejoin="round"/>',1.6),
 edit2:S('<path d="M13.5 6.5l4 4M4.5 19.5l1-4.2L15.8 5a1.8 1.8 0 0 1 2.5 0l.7.7a1.8 1.8 0 0 1 0 2.5L8.7 18.5Z"/>',1.6),
 bin2:S('<path d="M4.5 6.5h15M9 6.5V5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5v1.5M6.5 6.5l.8 12.1a1.6 1.6 0 0 0 1.6 1.4h6.2a1.6 1.6 0 0 0 1.6-1.4l.8-12.1"/>',1.6),
 pin2:S('<path d="M12 15.5V20.5"/><path d="M8.5 4.2h7M9.6 4.2v5L7.3 12a.8.8 0 0 0-.2.5v1.4c0 .4.3.7.7.7h8.4c.4 0 .7-.3.7-.7v-1.4a.8.8 0 0 0-.2-.5l-2.3-2.8v-5"/>',1.5),
 savep:S('<path d="M7 4.5h10a1 1 0 0 1 1 1v14.2l-6-3.8-6 3.8V5.5a1 1 0 0 1 1-1Z"/><path d="M12 8.2v5M9.5 10.7h5"/>',1.5),

 lsp:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9.3" cy="7.1" r="4.6" fill="#036C70"/><circle cx="15.1" cy="12.1" r="4.9" fill="#1A9BA1"/><circle cx="10.2" cy="17.6" r="3.9" fill="#37C6D0"/><path d="M4.2 8.4h7.2v9.9H4.2z" fill="#000" opacity=".12"/><rect x="1.6" y="7.4" width="9.6" height="9.6" rx="1.2" fill="#03787C"/><path d="M8.6 10.3a2.4 2.4 0 0 0-3.4.3c-.5.9.2 1.6 1.1 1.9 1 .4 1.9.9 1.6 1.9-.3.9-1.7 1.2-2.9.5" fill="none" stroke="#fff" stroke-width="1.05" stroke-linecap="round"/></svg>',
 lgd:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.6 2.8h6.8l6.4 11.1h-6.8z" fill="#FFCF63"/><path d="M2.2 13.9L5.6 8l6.8 11.8H5.6z" fill="#11A861"/><path d="M8.6 2.8L2.2 13.9h6.8L12.4 8z" fill="#4688F1"/><path d="M5.6 19.8h12.4l3.4-5.9H9z" fill="#3C7DE0"/></svg>',
 lod:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.9 8.4a4.6 4.6 0 0 1 8.4-1.3 3.7 3.7 0 0 1 4.3 2.6 3.3 3.3 0 0 1-.9 6.5H7.2A4.2 4.2 0 0 1 7.9 8.4z" fill="#0364B8"/><path d="M7.2 16.2h11.5a3.3 3.3 0 0 0 2.6-5.3 10 10 0 0 0-6.6 1.1 9 9 0 0 0-5.4-1.4 4.2 4.2 0 0 0-2.1 5.6z" fill="#28A8EA"/></svg>',
 ldb:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3.4L1.6 6.9l5 3.5 5.4-3.5zM17.4 3.4l5 3.5-5 3.5L12 6.9zM1.6 13.9l5-3.5 5.4 3.5-5.4 3.5zM22.4 13.9l-5-3.5-5.4 3.5 5.4 3.5z" fill="#0061FE"/><path d="M6.8 18.6l5.2-3.4 5.2 3.4-5.2 2.9z" fill="#0061FE" opacity=".85"/></svg>',
};

const SKD='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="skP" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#f1f1ef"/></linearGradient><linearGradient id="skF" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f4f2"/><stop offset="1" stop-color="#dcdcd8"/></linearGradient><linearGradient id="skB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7c8a9e"/><stop offset="1" stop-color="#5d6b80"/></linearGradient><linearGradient id="skFo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eceae4"/><stop offset="1" stop-color="#d9d6ce"/></linearGradient><linearGradient id="skFo2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7f5f0"/><stop offset="1" stop-color="#e7e4dc"/></linearGradient><linearGradient id="skPr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3a15c"/><stop offset="1" stop-color="#c9843f"/></linearGradient><linearGradient id="skSh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fa77a"/><stop offset="1" stop-color="#3f8a5c"/></linearGradient><linearGradient id="skDc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6f93c9"/><stop offset="1" stop-color="#4f73ab"/></linearGradient><linearGradient id="skAp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7d7f98"/><stop offset="1" stop-color="#5c5e78"/></linearGradient></defs></svg>';
document.body.insertAdjacentHTML('beforeend',SKD);
const PAPER='<path d="M6 2.5h8.2l4.3 4.3v13.7a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-17a1 1 0 0 1 1-1Z" fill="url(#skP)" stroke="rgba(24,24,24,.3)" stroke-width=".8"/><path d="M14.2 2.6v3.4c0 .5.4.8.8.8h3.4" fill="url(#skF)" stroke="rgba(24,24,24,.24)" stroke-width=".8" stroke-linejoin="round"/>';
const SKS={
 doc:PAPER+'<path d="M7.8 11.2h8.4M7.8 14h8.4M7.8 16.8h5.2" stroke="#c2c2c2" stroke-width="1.1" stroke-linecap="round"/><path d="M7.8 8.4h4" stroke="#8c8c8c" stroke-width="1.3" stroke-linecap="round"/>',
 tpl:PAPER+'<path d="M7.8 8.2h4.6" stroke="#8c8c8c" stroke-width="1.3" stroke-linecap="round"/><rect x="7.6" y="10.9" width="8.8" height="2.9" rx=".8" fill="#fbf7ee" stroke="#c9a463" stroke-width=".75" stroke-dasharray="1.3 .9"/><rect x="7.6" y="15.6" width="5.6" height="2.9" rx=".8" fill="#fbf7ee" stroke="#c9a463" stroke-width=".75" stroke-dasharray="1.3 .9"/>',
 prm:'<rect x="3.4" y="3.2" width="17.2" height="17.6" rx="2.6" fill="url(#skP)" stroke="rgba(24,24,24,.32)" stroke-width=".8"/><g transform="translate(-3.6 -3.4) scale(1.55)"><path d="M7.2 11.6c-.9 0-1.5-.6-1.5-1.5 0-1.5 1-2.7 2.5-3.1l.3.7c-.8.3-1.2.8-1.3 1.4.9 0 1.5.6 1.5 1.3 0 .7-.6 1.2-1.5 1.2Zm4 0c-.9 0-1.5-.6-1.5-1.5 0-1.5 1-2.7 2.5-3.1l.3.7c-.8.3-1.2.8-1.3 1.4.9 0 1.5.6 1.5 1.3 0 .7-.6 1.2-1.5 1.2Z" fill="#5d6b80"/></g><path d="M6.4 16.6h11.2" stroke="#bdbdbd" stroke-width="1.3" stroke-linecap="round"/>',
 rt:PAPER+'<rect x="7.4" y="10" width="9.2" height="8.6" rx=".8" fill="#fff" stroke="#b9b9b9" stroke-width=".8"/><path d="M7.4 12.9h9.2M7.4 15.8h9.2M10.6 10v8.6" stroke="#b9b9b9" stroke-width=".8"/><path d="M7.8 7.8h4" stroke="#8c8c8c" stroke-width="1.3" stroke-linecap="round"/>',
 pb:'<path d="M6.6 4.2h12.6a1 1 0 0 1 1 1v15.3a1 1 0 0 1-1 1H6.6Z" fill="#f6f5f1" stroke="rgba(24,24,24,.3)" stroke-width=".8"/><path d="M19 6v13.8M17.9 6v13.8" stroke="#dcdad4" stroke-width=".6"/><rect x="3.8" y="2.6" width="14.4" height="17.6" rx="1.4" fill="url(#skB)" stroke="rgba(24,24,24,.38)" stroke-width=".8"/><path d="M6.4 2.9v17" stroke="rgba(0,0,0,.18)" stroke-width="1"/><path d="M7 2.9v17" stroke="rgba(255,255,255,.18)" stroke-width=".6"/><rect x="9" y="6.6" width="6.6" height="3" rx=".6" fill="#fff" opacity=".93"/><path d="M14 20v2.6l1-.8 1 .8V20" fill="#c9a463" stroke="rgba(24,24,24,.25)" stroke-width=".4"/>',
 pj:'<path d="M2.8 6.6a1.5 1.5 0 0 1 1.5-1.5h4.9l1.8 1.8h8.7a1.5 1.5 0 0 1 1.5 1.5v9.9a1.5 1.5 0 0 1-1.5 1.5H4.3a1.5 1.5 0 0 1-1.5-1.5Z" fill="url(#skFo)" stroke="rgba(24,24,24,.3)" stroke-width=".8"/><path d="M2.8 9.6a1.2 1.2 0 0 1 1.2-1.2h16a1.2 1.2 0 0 1 1.2 1.2v8.7a1.5 1.5 0 0 1-1.5 1.5H4.3a1.5 1.5 0 0 1-1.5-1.5Z" fill="url(#skFo2)" stroke="rgba(24,24,24,.26)" stroke-width=".8"/>',
 adoc:PAPER+'<path d="M5.4 2.9h8.8v4h-9.2V3.5c0-.3.1-.6.4-.6Z" fill="url(#skDc)" opacity=".0"/><rect x="7.4" y="7.4" width="6.2" height="2.2" rx=".6" fill="url(#skDc)"/><path d="M7.8 12.2h8.4M7.8 15h8.4M7.8 17.8h5.2" stroke="#b9c6da" stroke-width="1.1" stroke-linecap="round"/>',
 apres:'<rect x="2.5" y="5" width="19" height="13.5" rx="1.6" fill="url(#skPr)" stroke="rgba(24,24,24,.3)" stroke-width=".8"/><rect x="4.6" y="7" width="14.8" height="9.5" rx=".8" fill="url(#skP)"/><path d="M7 13.8V12M9.6 13.8v-3.4M12.2 13.8V11M14.8 13.8V9.6" stroke="#d08a45" stroke-width="1.3" stroke-linecap="round"/><path d="M12 18.5v2" stroke="rgba(24,24,24,.35)" stroke-width="1"/>',
 asheet:PAPER+'<rect x="7.2" y="9.4" width="9.6" height="9.2" rx=".9" fill="url(#skSh)"/><path d="M7.2 12.5h9.6M7.2 15.6h9.6M10.5 9.4v9.2M13.7 9.4v9.2" stroke="rgba(255,255,255,.75)" stroke-width=".7"/><path d="M7.8 7.4h4" stroke="#8c8c8c" stroke-width="1.2" stroke-linecap="round"/>',
 aapp:'<rect x="3" y="3" width="18" height="18" rx="4.2" fill="url(#skAp)" stroke="rgba(24,24,24,.3)" stroke-width=".8"/><rect x="6.4" y="6.4" width="4.8" height="4.8" rx="1.2" fill="#fff" opacity=".95"/><rect x="12.8" y="6.4" width="4.8" height="4.8" rx="1.2" fill="#fff" opacity=".7"/><rect x="6.4" y="12.8" width="4.8" height="4.8" rx="1.2" fill="#fff" opacity=".7"/><rect x="12.8" y="12.8" width="4.8" height="4.8" rx="1.2" fill="#fff" opacity=".95"/><path d="M4 7a3 3 0 0 1 3-3h10" stroke="rgba(255,255,255,.25)" stroke-width=".8" fill="none"/>'
};
const sk=k=>`<span class="ski"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true">${SKS[k]}</svg></span>`;
const icOf=(s,x)=>s==='web'?G[x[0]]:s==='pb'?sk('pb'):s==='tp'?sk('tpl'):s==='rt'?sk('rt'):s==='pj'?sk('pj'):s==='ar'?FT({doc:'edoc',pres:'pres',sheet:'sheet',app:'app'}[x[0]]||'edoc',18):G[x[0]];
/* ---------- toast ---------- */
const tEl=document.createElement('div');tEl.className='cmp-toast';tEl.setAttribute('role','status');document.body.appendChild(tEl);
function toast(m){tEl.textContent=m;tEl.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>tEl.classList.remove('on'),2200)}
function nudge(el){el.classList.remove('nudge');void el.offsetWidth;el.classList.add('nudge');setTimeout(()=>el.classList.remove('nudge'),400)}
/* ---------- marks ---------- */
plusBtn.innerHTML=G.plus;plusBtn.dataset.tip='Add files';plusBtn.setAttribute('aria-label','Add files');
plusBtn.insertAdjacentHTML('afterend',`<button class="b ic" id="atb" aria-label="Add context" data-tip="Add context">${G.at}</button><button class="b ic" id="pen" aria-label="Improve prompt" data-tip="Improve prompt">${G.pen}</button><button class="b ic svp" id="svp" tabindex="-1" aria-hidden="true" aria-label="Save as prompt" data-tip="Save as prompt">${G.savep}</button>`);
sendBtn.insertAdjacentHTML('beforebegin',`<button class="b ic" id="mic" aria-label="Dictate" aria-pressed="false" data-tip="Dictate">${G.mic}</button>`);
const atb=$('#atb'),pen=$('#pen'),mic=$('#mic');
const setQuill=b=>{b.innerHTML=G.improve};setQuill(pen);
ask.insertAdjacentHTML('beforeend','<span class="ink" aria-hidden="true"><i></i></span>');
ask.insertAdjacentHTML('afterend',`<div class="cmpu"><span class="dk"><button class="ic" id="plus2" aria-label="Add" data-tip="Add">${G.plus}</button><button class="ic" id="pen2" aria-label="Improve prompt" data-tip="Improve prompt">${G.pen}</button></span><button id="plib" aria-haspopup="menu" aria-expanded="false">Prompts<span class="cv">${G.cv}</span></button><span class="sp"></span><span class="dk"><button id="mdl2" aria-haspopup="menu"><span id="mdl2n">Auto</span><span class="cv">${G.cv}</span></button></span></div>`);
const plib=$('#plib');setQuill($('#pen2'));
const svp=$('#svp');const SVMIN=20;
let svpShown=false,svpT=0;
const svpSync=()=>{const v=ta.value.trim();const on=v.length>=SVMIN&&!PR.some(p=>p.b===v)&&!document.querySelector('.main.chat, .chdock #ta');const was=svp.classList.contains('on');svp.classList.toggle('on',on);svp.tabIndex=on?0:-1;svp.setAttribute('aria-hidden',!on);
 if(on&&!was&&!svpShown){svpShown=true;clearTimeout(svpT);svpT=setTimeout(()=>{svp.classList.add('tipon');svpT=setTimeout(()=>svp.classList.remove('tipon'),2000)},250)}
 if(!on){clearTimeout(svpT);svp.classList.remove('tipon')}if(!v)svpShown=false};
ta.addEventListener('input',svpSync);
ask.addEventListener('pointerover',e=>{const b=e.target.closest('button');if(b&&b!==svp){clearTimeout(svpT);svp.classList.remove('tipon')}});
const sdSync=()=>{const on=!!ta.value.trim();sendBtn.setAttribute('aria-disabled',!on)};ta.addEventListener('input',sdSync);sdSync();
svp.addEventListener('click',e=>{e.stopPropagation();clearTimeout(svpT);svp.classList.remove('tipon');const v=ta.value.trim();if(!v)return;openEditor(null,v)});
window.addEventListener('hashchange',()=>setTimeout(svpSync,0));
/* dictation */
mic.addEventListener('click',()=>{const on=!mic.classList.contains('on');mic.classList.toggle('on',on);mic.setAttribute('aria-pressed',on);mic.dataset.tip=on?'Stop dictation':'Dictate';mic.setAttribute('aria-label',on?'Stop dictation':'Dictate');ta.focus()});
/* backspace at 0 removes last pill */
ta.addEventListener('keydown',e=>{if(e.key==='Backspace'&&ta.selectionStart===0&&ta.selectionEnd===0&&window.CMPX&&CMPX.count()){e.preventDefault();CMPX.pop()}});
/* ---------- placement: menus open downward, pinned to fit ---------- */
function place(m,anchor,align='left',pt){if(m.parentNode!==document.body&&(m===plusMenu||m===mdlMenu)){m.dataset.home='1';document.body.appendChild(m)}
 m.style.position='fixed';m.style.bottom='auto';m.style.right='auto';m.style.margin='0';m.style.transform='none';m.style.maxHeight='';
 const r=pt||anchor.getBoundingClientRect();const W=innerWidth,H=innerHeight;
 const mh=Math.min(m.scrollHeight,H-24);let top=(r.bottom||r.top)+6;if(top+mh>H-12)top=Math.max(12,H-12-mh);
 m.style.top=top+'px';m.style.maxHeight=(H-12-top)+'px';m.style.overflow='auto';
 const w=m.offsetWidth;let left=align==='right'?r.right-w:r.left;left=Math.max(12,Math.min(W-w-12,left));m.style.left=left+'px'}
plusBtn.addEventListener('click',()=>{if(!plusMenu.hidden)place(plusMenu,plusBtn)});
mdlBtn.addEventListener('click',()=>{if(!mdlMenu.hidden)place(mdlMenu,mdlBtn,'right')});
$('#plus2').addEventListener('click',e=>{e.stopPropagation();plusBtn.click();if(!plusMenu.hidden){place(plusMenu,$('#plus2'));$('#plus2').classList.add('open')}});
$('#mdl2').addEventListener('click',e=>{e.stopPropagation();mdlBtn.click();const on=!mdlMenu.hidden;$('#mdl2').classList.toggle('open',on);if(on)place(mdlMenu,$('#mdl2'),'right')});document.addEventListener('click',()=>{if(mdlMenu.hidden)$('#mdl2').classList.remove('open')});addEventListener('hashchange',()=>{CMPX.close();$('#mdl2').classList.remove('open');$('#plus2').classList.remove('open')});
new MutationObserver(()=>{$('#mdl2n').textContent=$('#mdlname').textContent}).observe($('#mdlname'),{childList:true,characterData:true,subtree:true});
document.addEventListener('click',()=>{$('#plus2').classList.remove('open')});
/* ---------- + menu: seven ways in, then Create ---------- */
const PLUS=[['upload','Upload files','f'],['folderup','Upload folder','d'],['repo','Add from Repository','repo'],0,['globe','Web search','web:Web search'],['deep','Deep research','web:Deep research'],0,['lsp','SharePoint','svc:sp'],['lgd','Google Drive','svc:gd'],['lod','OneDrive','svc:od'],['ldb','Dropbox','svc:db'],0,'Create',['ft:edoc','Document','new:Document'],['ft:pres','Presentation','new:Presentation'],['ft:sheet','Sheet','new:Sheet'],['ft:app','App','new:App']];
const SVCRECENT={sp:['Brightwell redline v4.docx','Northwind data room index.pdf','Supplier renewals 2026.xlsx','Q4 board pack.pdf'],gd:['Calder partnership deck.pptx','Harbor Retail pricing schedule.pdf','Vantage termination notice.docx'],od:['Signed NDAs 2025.zip','Q4 board pack.pdf','Brightwell redline v4.docx'],db:['Vantage termination notice.docx','Harbor Retail pricing schedule.pdf','Calder partnership deck.pptx']};
const svcSub=(id,nm)=>`<div class="menu sub svcsub" role="menu"><div class="pm-h">Recent in ${nm}</div>${SVCRECENT[id].map(f=>`<button class="row pr" role="menuitem" data-cx="file:${esc(f)}">${window.FTname?FTname(f,16):G.doc}<span class="t1">${esc(f)}</span></button>`).join('')}<div class="sep"></div><button class="row pr" role="menuitem" data-cx="open:${nm}">${G.search}<span class="t1">Browse ${nm}</span></button></div>`;
{const ci=PLUS.indexOf('Create');const head=PLUS.slice(0,ci),cr=PLUS.slice(ci+1);plusMenu.innerHTML=head.map(x=>x===0?'<div class="sep"></div>':typeof x==='string'?`<div class="pm-h">${x}</div>`:x[2].startsWith('svc:')?`<div class="has"><button class="row pr" role="menuitem" aria-haspopup="menu">${G[x[0]]}<span class="t1">${x[1]}</span><span class="cr">${G.chevr}</span></button>${svcSub(x[2].slice(4),x[1])}</div>`:`<button class="row pr" role="menuitem" data-cx="${x[2]}">${x[0].startsWith('ft:')?FT(x[0].slice(3),18):G[x[0]]}<span class="t1">${x[1]}</span></button>`).join('')+`<div class="sep"></div><div class="pm-h">Create</div>${cr.map(x=>`<button class="row pr" role="menuitem" data-cx="${x[2]}">${FT(x[0].slice(3),18)}<span class="t1">${x[1]}</span></button>`).join('')}`;}
plusMenu.insertAdjacentHTML('afterend','<input type="file" id="cmpf" multiple hidden><input type="file" id="cmpd" webkitdirectory hidden>');
plusMenu.addEventListener('click',e=>{const r=e.target.closest('[data-cx]');if(!r)return;const k=r.dataset.cx;CMPX.close();
 if(k==='f')$('#cmpf').click();else if(k==='d')$('#cmpd').click();else if(k==='repo')openRepo();else if(k.startsWith('svc:'))openSvc(k.slice(4));else if(k.startsWith('file:')){CMPX.add('doc',k.slice(5));ta.focus()}else if(k.startsWith('open:')){toast(`Opens the ${k.slice(5)} file picker in a new window.`)}else if(k.startsWith('web:')){const n=k.slice(4);CMPX.add(n==='Web search'?'globe':'deep',n,G[n==='Web search'?'globe':'deep']);ta.focus()}else if(k.startsWith('new:')){const fi=r.querySelector('.fti');CMPX.add('doc','New '+k.slice(4).toLowerCase(),fi?fi.outerHTML.replace(/--fs:\d+px/,'--fs:14px'):G.doc);ta.focus()}});
$('#cmpf').addEventListener('change',e=>{const fs=[...e.target.files];fs.forEach(f=>CMPX.add('doc',f.name,G.doc));if(fs.length>1)toast(fs.length+' files attached');e.target.value='';ta.focus()});
$('#cmpd').addEventListener('change',e=>{const fs=[...e.target.files];if(!fs.length)return;const nm=(fs[0].webkitRelativePath||fs[0].name).split('/')[0];CMPX.add('proj',nm,G.proj);if(fs.length>1)toast(fs.length+' files attached');e.target.value='';ta.focus()});
/* ---------- windows ---------- */
const stack=[];
function win(html,{cls='',onKey,onClose}={}){const bg=document.createElement('div');bg.className='cw-bg';bg.innerHTML=`<div class="cw ${cls}" role="dialog" aria-modal="true">${html}</div>`;document.body.appendChild(bg);
 const w={bg,el:bg.firstChild,onKey,onClose,close(){bg.remove();const i=stack.indexOf(w);if(i>-1)stack.splice(i,1);onClose&&onClose();ta.focus()}};
 bg.addEventListener('mousedown',e=>{if(e.target===bg)w.close()});stack.push(w);return w}
document.addEventListener('keydown',e=>{const w=stack[stack.length-1];if(!w)return;if(w.onKey&&w.onKey(e)===true)return;if(e.key==='Escape'){e.preventDefault();e.stopPropagation();w.close()}},true);
/* ---------- Repository ---------- */
const CPS=['Brightwell Systems','Northwind Logistics','Vantage GmbH','Harbor Retail','Calder Analytics','Ostrava Bank','Sentinel Health','Corvid Maps'];
const REPO=[
 ['Brightwell MSA (v4)','Brightwell Systems','MSA','DOC'],['Brightwell DPA','Brightwell Systems','DPA','PDF'],['Brightwell SOW 3','Brightwell Systems','SOW','DOC'],['Brightwell order form 2026','Brightwell Systems','Order form','PDF'],['Brightwell mutual NDA','Brightwell Systems','NDA','PDF'],
 ['Northwind share purchase agreement','Northwind Logistics','SPA','DOC'],['Northwind disclosure letter','Northwind Logistics','Letter','PDF'],['Northwind breach notice','Northwind Logistics','Letter','PDF'],['Northwind mutual NDA','Northwind Logistics','NDA','PDF'],
 ['Vantage customer MSA','Vantage GmbH','MSA','PDF'],['Vantage DPA','Vantage GmbH','DPA','PDF'],['Vantage SOW 1','Vantage GmbH','SOW','DOC'],
 ['Harbor Retail MSA','Harbor Retail','MSA','PDF'],['Harbor Retail side letter','Harbor Retail','Letter','PDF'],
 ['Calder Analytics partnership agreement','Calder Analytics','Partnership','DOC'],['Calder Analytics NDA','Calder Analytics','NDA','PDF'],
 ['Ostrava Bank order form','Ostrava Bank','Order form','PDF'],['Sentinel Health MSA','Sentinel Health','MSA','PDF'],['Sentinel Health DPA','Sentinel Health','DPA','DOC'],
 ['Corvid Maps software licence','Corvid Maps','Licence','PDF'],['Corvid Maps NDA','Corvid Maps','NDA','PDF']].map((d,i)=>({id:'r'+i,n:d[0],cp:d[1],t:d[2],k:d[3]}));
function groupsBy(key,list){const m=new Map();list.forEach(d=>{if(!m.has(d[key]))m.set(d[key],[]);m.get(d[key]).push(d)});return [...m.entries()].sort((a,b)=>b[1].length-a[1].length||a[0].localeCompare(b[0]))}
function openRepo(){
 let q='',sel=new Set(),k=0,F={cp:new Set(),t:new Set(),k:new Set(),own:new Set(),m:'any'},menu=null;
 const OWN=['Roger Bennett','Matt Rivera','Grace Coleman'],MON=['Nov','Oct','Sep','Aug','Jul','Jun','May','Apr'];
 REPO.forEach((d,i)=>{if(d.days==null){d.days=[2,5,9,14,21,33,40,58,75,96,120,150,190,230,260,300,330,365,410,450,520][i%21];d.own=OWN[i%3];const dt=new Date(2026,10,30-d.days);d.md=dt.getDate()+' '+['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][dt.getMonth()]+(dt.getFullYear()<2026?' '+dt.getFullYear():'')}});
 const MOD=[['any','Any time'],['7','Last 7 days'],['30','Last 30 days'],['365','Last 12 months']];
 const FL=[['cp','Counterparty'],['t','Type'],['k','Format'],['own','Owner'],['m','Modified']];
 const w=win(`<div class="cw-h"><b>Add from Repository</b><button class="x" aria-label="Close">${G.x}</button></div><label class="cw-s">${G.search}<input placeholder="Search by name, counterparty or type, or paste a link" aria-label="Search the repository"></label><div class="rp-f"></div><div class="rp-c"></div><div class="cw-b" role="listbox" aria-multiselectable="true"></div><div class="cw-f"><span class="sum"></span><button class="cbtn" data-c="cancel">Cancel</button><button class="cbtn pri" data-c="add" disabled>Add to chat</button></div>`,{cls:'rp',onKey:e=>{
  if(menu&&e.key==='Escape'){closeMenu();return true}
  const items=[...w.el.querySelectorAll('.cw-b [data-k]')];if(!items.length)return;
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();k=Math.max(0,Math.min(items.length-1,k+(e.key==='ArrowDown'?1:-1)));hl();return true}
  if(e.key==='Enter'){e.preventDefault();items[k]&&items[k].click();return true}}});
 const el=w.el,inp=el.querySelector('input'),body=el.querySelector('.cw-b'),fb=el.querySelector('.rp-f'),cnt=el.querySelector('.rp-c'),addB=el.querySelector('[data-c="add"]'),sum=el.querySelector('.sum');
 const match=(d,skip)=>{const ql=q.trim().toLowerCase();if(ql&&!(d.n+' '+d.cp+' '+d.t+' '+d.k).toLowerCase().includes(ql))return false;
  for(const f of ['cp','t','k','own'])if(f!==skip&&F[f].size&&!F[f].has(d[f]))return false;
  if(skip!=='m'&&F.m!=='any'&&d.days>+F.m)return false;return true};
 const active=f=>f==='m'?F.m!=='any':F[f].size>0;
 const label=f=>{const n=FL.find(x=>x[0]===f)[1];if(!active(f))return n;if(f==='m')return MOD.find(x=>x[0]===F.m)[1];const v=[...F[f]];return v.length===1?v[0]:`${n} · ${v.length}`};
 const chev='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m7 10 5 5 5-5"/></svg>';
 const fi={doc:'<span class="fic">DOC</span>',pdf:'<span class="fic pdf">PDF</span>'};
 function drawF(){fb.innerHTML=FL.map(([f])=>`<button class="rpf${active(f)?' on':''}${menu===f?' open':''}" data-f="${f}" aria-haspopup="menu" aria-expanded="${menu===f}">${esc(label(f))}${active(f)?`<span class="xx" data-clr="${f}" aria-label="Clear">${G.x}</span>`:chev}</button>`).join('')+(FL.some(([f])=>active(f))?`<button class="rpclr" data-clrall>Clear filters</button>`:'')+(menu?menuH(menu):'');const mm=fb.querySelector('.rpm'),bt=menu&&fb.querySelector(`[data-f="${menu}"]`);if(mm&&bt)mm.style.left=Math.min(bt.offsetLeft,fb.clientWidth-mm.offsetWidth-8)+'px'}
 function menuH(f){if(f==='m')return `<div class="rpm" data-for="m">${MOD.map(o=>`<button class="row${F.m===o[0]?' cur':''}" data-mv="${o[0]}"><span class="t">${o[1]}</span><span class="tk">${G.tick}</span></button>`).join('')}</div>`;
  const vals=[...new Set(REPO.map(d=>d[f]))].map(v=>[v,REPO.filter(d=>d[f]===v&&match(d,f)).length]).sort((a,b)=>b[1]-a[1]||String(a[0]).localeCompare(b[0]));
  return `<div class="rpm" data-for="${f}">${vals.map(([v,n])=>`<button class="row${F[f].has(v)?' cur':''}${n?'':' dim'}" data-fv="${esc(v)}"><span class="cbx4${F[f].has(v)?' on':''}">${G.tick}</span><span class="t">${esc(v)}</span><span class="n">${n}</span></button>`).join('')}</div>`}
 function closeMenu(){menu=null;drawF()}
 function draw(){drawF();const res=REPO.filter(d=>match(d)).sort((a,b)=>a.days-b.days);
  cnt.textContent=`${res.length} document${res.length===1?'':'s'}`+(q.trim()||FL.some(([f])=>active(f))?'':' · most recent first');
  body.innerHTML=res.length?res.map(d=>`<button class="dr rpr" role="option" aria-selected="${sel.has(d.id)}" data-k data-id="${d.id}"><span class="dbx${sel.has(d.id)?' on':''}">${G.tick}</span>${FT(d.k==='PDF'?'pdf':'doc',20)}<span class="n">${esc(d.n)}<small>${esc(d.cp)} · ${esc(d.t)} · ${esc(d.own.split(' ')[0])} · ${esc(d.md)}</small></span></button>`).join(''):`<div class="em">Nothing matches${q.trim()?` “${esc(q.trim())}”`:''} with these filters.<button class="lnk4" data-clrall>Clear filters</button></div>`;
  const n=sel.size;addB.disabled=!n;addB.textContent=n>1?`Add ${n} to chat`:'Add to chat';sum.textContent=n?`${n} selected`:'';hl(false)}
 function hl(scroll=true){const items=[...body.querySelectorAll('[data-k]')];k=Math.max(0,Math.min(k,items.length-1));items.forEach((x,i)=>x.classList.toggle('k',i===k));if(scroll&&items[k])items[k].scrollIntoView({block:'nearest'})}
 fb.addEventListener('click',e=>{const c=e.target.closest('[data-clr]');if(c){e.stopPropagation();const f=c.dataset.clr;f==='m'?F.m='any':F[f].clear();menu=null;k=0;draw();return}
  if(e.target.closest('[data-clrall]')){F.cp.clear();F.t.clear();F.k.clear();F.own.clear();F.m='any';menu=null;draw();return}
  const v=e.target.closest('[data-fv]');if(v){const f=menu;const x=v.dataset.fv;F[f].has(x)?F[f].delete(x):F[f].add(x);k=0;draw();return}
  const mv=e.target.closest('[data-mv]');if(mv){F.m=mv.dataset.mv;menu=null;k=0;draw();return}
  const b=e.target.closest('[data-f]');if(b){menu=menu===b.dataset.f?null:b.dataset.f;drawF()}});
 el.addEventListener('mousedown',e=>{if(menu&&!e.target.closest('.rpm,[data-f]'))closeMenu()});
 body.addEventListener('click',e=>{if(e.target.closest('[data-clrall]')){F.cp.clear();F.t.clear();F.k.clear();F.own.clear();F.m='any';q='';inp.value='';draw();return}
  const r=e.target.closest('[data-id]');if(r){const id=r.dataset.id;sel.has(id)?sel.delete(id):sel.add(id);draw()}});
 body.addEventListener('mousemove',e=>{const it=e.target.closest('[data-k]');if(!it)return;const items=[...body.querySelectorAll('[data-k]')];const i=items.indexOf(it);if(i!==k){k=i;hl(false)}});
 inp.addEventListener('input',()=>{q=inp.value;k=0;draw()});
 el.querySelector('.x').onclick=()=>w.close();el.querySelector('[data-c="cancel"]').onclick=()=>w.close();
 addB.onclick=()=>{REPO.filter(d=>sel.has(d.id)).forEach(d=>CMPX.add('doc',d.n,G.doc));if(sel.size>1)toast(sel.size+' files attached');w.close()};
 draw();inp.focus()}
/* ---------- cloud services (skinned windows) ---------- */
const SVC={sp:['SharePoint','#2f6b6b','lsp','roger.bennett@northwind-legal.com',['Documents','Shared with me','Recent','Legal team site']],
 gd:['Google Drive','#4b6a8f','lgd','roger.bennett@gmail.com',['My Drive','Shared with me','Recent','Starred']],
 od:['OneDrive','#3d6f9e','lod','Roger Bennett · Northwind Legal',['My files','Shared','Recent']],
 db:['Dropbox','#3f5f8f','ldb','roger@bennett-legal.co.uk',['All files','Shared','Recent']]};
const SVCF=['Q4 board pack.pdf','Supplier renewals 2026.xlsx','Brightwell redline v4.docx','Northwind data room index.pdf','Vantage termination notice.docx','Harbor Retail pricing schedule.pdf','Calder partnership deck.pptx','Signed NDAs 2025.zip'];
function openSvc(id){const s=SVC[id];let sel=new Set(),cur=0;
 const w=win(`<div class="cw-h"><span class="svc-mk">${G[s[2]]}</span><b>${s[0]}<span class="acct">${esc(s[3])}</span></b><button class="x" aria-label="Close">${G.x}</button></div><div class="svc" style="margin-top:14px;border-top:.5px solid var(--line)"><nav class="svc-r"></nav><div class="cw-b" role="listbox"></div></div><div class="cw-f"><span class="sum"></span><button class="cbtn" data-c="cancel">Cancel</button><button class="cbtn pri" data-c="add" disabled>Add to chat</button></div>`);
 const el=w.el,rail=el.querySelector('.svc-r'),body=el.querySelector('.cw-b'),sum=el.querySelector('.sum'),addB=el.querySelector('[data-c="add"]');
 const files=i=>SVCF.slice(i%3,(i%3)+6);
 function draw(){rail.innerHTML=s[4].map((n,i)=>`<button class="${i===cur?'on':''}" data-i="${i}">${G.proj}${esc(n)}</button>`).join('');
  body.innerHTML=files(cur).map(f=>`<button class="dr" data-f="${esc(f)}"><span class="dbx${sel.has(f)?' on':''}">${G.tick}</span>${FTname(f,18)}<span class="n">${esc(f)}</span></button>`).join('');
  sum.textContent=sel.size?`${sel.size} selected`:`${files(cur).length} items`;addB.disabled=!sel.size;addB.textContent=sel.size>1?`Add ${sel.size} to chat`:'Add to chat'}
 rail.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b){cur=+b.dataset.i;draw()}});
 body.addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(!b)return;const f=b.dataset.f;sel.has(f)?sel.delete(f):sel.add(f);draw()});
 el.querySelector('.x').onclick=()=>w.close();el.querySelector('[data-c="cancel"]').onclick=()=>w.close();
 addB.onclick=()=>{[...sel].forEach(f=>CMPX.add('doc',f,G.doc));if(sel.size>1)toast(sel.size+' files attached');w.close()};draw()}
/* ---------- shelves for @ and the source window ---------- */
const SH={
 web:[['globe','Web search'],['deep','Deep research']],
 pb:['SaaS subscription agreement','Data processing addendum','Mutual NDA','Professional services / SOW','Supplier agreement'].map(n=>['book',n]),
 tp:['Mutual NDA (UK)','Customer MSA','Data processing addendum','Statement of work','Breach notice letter'].map(n=>['tpl',n]),
 rt:['Northwind acquisition: material contracts','Supplier renewals','NDAs renewing in the next 90 days'].map(n=>['table',n]),
 ar:[['doc','Brightwell negotiation brief'],['pres','Northwind board update'],['sheet','Renewals tracker 2026'],['app','Clause comparison tool'],['doc','Breach notice — draft reply']],
 pj:[['proj','Brightwell renewal'],['proj','Northwind acquisition'],['proj','Supplier renewals']]};
window.__mentIc=n=>{for(const k of ['pb','tp','rt','ar','pj']){const x=SH[k].find(y=>y[1]===n);if(x)return icOf(k,x).replace('class="ski"','class="ski mpi"').replace('class="fti"','class="fti mpi"')}const pp=(typeof PEOPLE!=='undefined'?PEOPLE:[]).find(p=>p[1]===n);if(pp)return `<span class="mpa">${pp[0]}</span>`;return ''};
const SHN={web:'Web',pb:'Playbooks',tp:'Templates',rt:'Review tables',ar:'Artifacts',pj:'Projects'};
const PEOPLE=[['MR','Matt Rivera','matt.rivera@unifyapps.com'],['GC','Grace Coleman','grace.coleman@unifyapps.com'],['PS','Priya Shah','priya.shah@unifyapps.com'],['DO','Daniel Okafor','daniel.okafor@unifyapps.com'],['HL','Hannah Lee','hannah.lee@unifyapps.com'],['AK','Aisha Khan','aisha.khan@unifyapps.com'],['OH','Omar Haddad','omar.haddad@unifyapps.com'],['SM','Sofia Marin','sofia.marin@unifyapps.com'],['LW','Lucas Weber','lucas.weber@unifyapps.com'],['NP','Nina Patel','nina.patel@unifyapps.com'],['EB','Ethan Brooks','ethan.brooks@unifyapps.com'],['MT','Mei Tanaka','mei.tanaka@unifyapps.com'],['RI','Ravi Iyer','ravi.iyer@unifyapps.com']];
function openSources(pre){let tab='all',q='',sel=new Set(pre||[]);
 const T=['all','pb','tp','rt','ar','pj'];const cnt=t=>t==='all'?['pb','tp','rt','ar','pj'].reduce((a,k)=>a+SH[k].length,0):SH[t].length;
 const w=win(`<div class="sv-h"><label class="sv-s">${G.search}<input placeholder="Search your playbooks, templates and documents" aria-label="Search sources"></label><button class="x" aria-label="Close">${G.x}</button></div><div class="cw-tabs sv-tabs"></div><div class="cw-b src sv-b"></div><div class="cw-f"><span class="sum"></span><button class="cbtn" data-c="cancel">Cancel</button><button class="cbtn pri" data-c="use" disabled>Add to chat</button></div>`,{cls:'sv',onKey:e=>{const items=[...w.el.querySelectorAll('.cw-b .dr')];if(!items.length)return;let k=items.findIndex(x=>x.classList.contains('k'));if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();k=Math.max(0,Math.min(items.length-1,k+(e.key==='ArrowDown'?1:-1)));items.forEach((x,i)=>x.classList.toggle('k',i===k));items[k].scrollIntoView({block:'nearest'});return true}if(e.key==='Enter'&&k>-1){e.preventDefault();items[k].click();return true}}});
 const el=w.el,body=el.querySelector('.cw-b'),tabs=el.querySelector('.cw-tabs'),useB=el.querySelector('[data-c="use"]'),inp=el.querySelector('input'),sum=el.querySelector('.sum');
 const key=(s,x)=>s+':'+x[1];
 const row=(s,x,kind)=>`<button class="dr" data-s="${esc(key(s,x))}"><span class="dbx${sel.has(key(s,x))?' on':''}">${G.tick}</span>${icOf(s,x)}<span class="n">${esc(x[1])}</span>${kind?`<span class="c">${kind}</span>`:''}</button>`;
 function draw(){tabs.innerHTML=T.map(t=>`<button class="${tab===t?'on':''}" data-t="${t}">${t==='all'?'All':SHN[t]}<em>${cnt(t)}</em></button>`).join('');
  const ql=q.trim().toLowerCase();let h='';const ks=tab==='all'?['pb','tp','rt','ar','pj']:[tab];
  if(ql){const res=[];ks.forEach(s=>SH[s].forEach(x=>{if(x[1].toLowerCase().includes(ql))res.push(row(s,x,SHN[s].replace(/s$/,'')))}));h=res.length?res.join(''):`<div class="em">Nothing matches “${esc(q.trim())}”.</div>`}
  else if(tab==='all')h=ks.map(s=>`<div class="gh">${SHN[s]}</div>`+SH[s].map(x=>row(s,x)).join('')).join('');
  else h=SH[tab].map(x=>row(tab,x)).join('');
  const st=body.scrollTop;body.innerHTML=h;body.scrollTop=st;const n=sel.size;useB.disabled=!n;useB.textContent=n>1?`Add ${n} to chat`:'Add to chat';sum.textContent=n?`${n} selected`:''}
 tabs.addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(b){tab=b.dataset.t;body.scrollTop=0;draw()}});
 body.addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(!b)return;const k=b.dataset.s;sel.has(k)?sel.delete(k):sel.add(k);draw()});
 inp.addEventListener('input',()=>{q=inp.value;body.scrollTop=0;draw()});
 el.querySelector('.x').onclick=()=>w.close();el.querySelector('[data-c="cancel"]').onclick=()=>w.close();
 useB.onclick=()=>{const c=ta.selectionStart,v=ta.value;let ins=(c>0&&!/\s/.test(v[c-1])?' ':'');[...sel].forEach(k=>{const nm=k.split(':').slice(1).join(':');MENT.add(nm);ins+='@'+nm+' '});ta.value=v.slice(0,c)+ins+v.slice(c);w.close();ta.focus();ta.setSelectionRange(c+ins.length,c+ins.length);ta.dispatchEvent(new Event('input'))};
 draw();inp.focus()}
/* ---------- @ inline ---------- */
const MENT=window.__MENT;
const reEsc=t=>t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
function mentRe(){const ns=[...MENT].sort((a,b)=>b.length-a.length).map(reEsc);return ns.length?new RegExp('@('+ns.join('|')+')','g'):null}
function syncHL(){}
ta.addEventListener('keydown',e=>{if(e.key!=='Backspace'||ta.selectionStart!==ta.selectionEnd)return;const c=ta.selectionStart,before=ta.value.slice(0,c);
 for(const n of MENT){const t1='@'+n,t2='@'+n+' ';const hit=before.endsWith(t2)?t2:before.endsWith(t1)?t1:null;if(hit){e.preventDefault();e.stopImmediatePropagation();ta.value=before.slice(0,-hit.length)+ta.value.slice(c);ta.setSelectionRange(c-hit.length,c-hit.length);ta.dispatchEvent(new Event('input'));return}}},true);
window.CMP_syncHL=syncHL;
const atM=document.createElement('div');atM.className='cmenu';atM.id='atmenu';atM.hidden=true;atM.setAttribute('role','listbox');document.body.appendChild(atM);
let atQ=null,atK=0;
function caretXY(){const sl=getSelection();if(sl.rangeCount&&ta.contains(sl.anchorNode)){const r=sl.getRangeAt(0).cloneRange();r.collapse(true);let rc=r.getClientRects()[0];if(!rc&&r.startContainer.nodeType===1){const n=r.startContainer.childNodes[r.startOffset-1]||r.startContainer.childNodes[r.startOffset];if(n&&n.getBoundingClientRect){const b=n.getBoundingClientRect();rc={left:b.right,top:b.top,bottom:b.bottom}}}if(rc)return {left:rc.left,top:rc.top,bottom:rc.bottom,right:rc.left}}const b=ta.getBoundingClientRect();return {left:b.left+10,top:b.top,bottom:b.top+22,right:b.left+10}}
const atM2=document.createElement('div');atM2.className='cmenu';atM2.id='atmenu2';atM2.hidden=true;atM2.setAttribute('role','listbox');document.body.appendChild(atM2);
const CATS=[['ppl','People','two'],['pb','Playbooks','book'],['tp','Templates','tpl'],['rt','Review tables','table'],['ar','Artifacts','doc'],['pj','Projects','proj']];
let atCat=null,atK2=0,atLvl=1;
const catItems=k=>k==='ppl'?PEOPLE.map(p=>['p',p]):SH[k].map(x=>['s',k,x]);
const itemH=(it,n,kind)=>it[0]==='p'?`<button class="ci" data-n="${n}" data-p="${esc(it[1][1])}"><span class="av">${it[1][0]}</span><span class="t1">${esc(it[1][1])}</span>${kind?'<em>Person</em>':''}</button>`:`<button class="ci" data-n="${n}" data-s="${it[1]}:${esc(it[2][1])}">${icOf(it[1],it[2])}<span class="t1">${esc(it[2][1])}</span>${kind?`<em>${SHN[it[1]].replace(/s$/,'')}</em>`:''}</button>`;
function hiK(menu,k){const cis=[...menu.querySelectorAll('.ci[data-n]')];cis.forEach((c,i)=>c.classList.toggle('k',i===k));cis[k]&&cis[k].scrollIntoView({block:'nearest'});return cis}
function atDraw(){const ql=(atQ||'').trim().toLowerCase();const out=[];
 const add=(k,label,its)=>{if(its.length)out.push(`<div class="gh">${label}</div>`+its.map(it=>itemH(it,out.n=(out.n||0)+1)).join(''))};
 const P2=PEOPLE.filter(p=>!ql||p[1].toLowerCase().includes(ql)).map(p=>['p',p]);add('ppl','People',P2);
 [['pb','Playbooks'],['tp','Templates'],['rt','Review tables'],['ar','Artifacts'],['pj','Projects']].forEach(([k,l])=>add(k,l,SH[k].filter(x=>!ql||x[1].toLowerCase().includes(ql)).map(x=>['s',k,x])));
 atM.innerHTML=`<div class="atl">${out.length?out.join(''):`<div class="none">Nothing matches “${esc((atQ||'').trim())}”</div>`}</div><div class="foot"><button class="ci va" data-all>View all</button></div>`;
 [...atM.querySelectorAll('.ci[data-n]')].forEach((c,i)=>c.dataset.n=i);
 const cis=[...atM.querySelectorAll('.ci[data-n]')];atK=Math.min(atK,Math.max(0,cis.length-1));cis.forEach((c,i)=>c.classList.toggle('k',i===atK));
 const k=atM.querySelector('.ci.k');if(k){const l=atM.querySelector('.atl');const top=k.offsetTop-l.offsetTop;if(top<l.scrollTop+28)l.scrollTop=Math.max(0,top-28);else if(top+k.offsetHeight>l.scrollTop+l.clientHeight)l.scrollTop=top+k.offsetHeight-l.clientHeight}
 if(atM.hidden){const xy=caretXY();atM.hidden=false;place(atM,null,'left',{left:xy.left-8,bottom:xy.bottom,top:xy.top,right:xy.left})}}
function openCat(k,focus=true){atCat=k;const row=atM.querySelector(`[data-cat="${k}"]`);atM.querySelectorAll('.cat').forEach(r=>r.classList.toggle('open',r===row));
 const its=catItems(k);atM2.innerHTML=its.map((it,n)=>itemH(it,n)).join('');atM2.hidden=false;
 const mr=atM.getBoundingClientRect(),rr=row.getBoundingClientRect();atM2.style.maxHeight='';const w=atM2.offsetWidth,h=Math.min(atM2.scrollHeight,innerHeight-24);
 let left=mr.right+6;if(left+w>innerWidth-12)left=mr.left-w-6;let top=mr.top;if(top+h>innerHeight-12)top=Math.max(12,innerHeight-12-h);
 Object.assign(atM2.style,{position:'fixed',left:left+'px',top:top+'px',maxHeight:(innerHeight-12-top)+'px',overflow:'auto'});
 if(focus){atLvl=2;atK2=0}hiK(atM2,atLvl===2?atK2:-1)}
function closeCat(){atM2.hidden=true;atLvl=1;atCat=null;atM.querySelectorAll('.cat').forEach(r=>r.classList.remove('open'))}
function atClose(){atM.hidden=true;closeCat();atQ=null}
function atScan(){const v=ta.value.slice(0,ta.selectionStart);const m=v.match(/(^|\s)@([^\s@]{0,30}(?: [^\s@]{0,20})?)$/);if(m){if(atQ!==m[2]){atQ=m[2];atK=0;closeCat()}atDraw()}else if(atQ!==null)atClose()}
function atPick(el){const v=ta.value,c=ta.selectionStart,start=v.slice(0,c).lastIndexOf('@');
 const nm=el.dataset.p||el.dataset.s.split(':').slice(1).join(':');MENT.add(nm);
 const after=v.slice(c).replace(/^\s*/,'');const pre=start>0&&!/\s/.test(v[start-1])?' ':'';const tok=pre+'@'+nm+' ';ta.value=v.slice(0,start)+tok+after;const pos=start+tok.length;ta.focus();ta.setSelectionRange(pos,pos);
 atClose();ta.dispatchEvent(new Event('input'))}
function viewAll(){const v=ta.value,c=ta.selectionStart,start=v.slice(0,c).lastIndexOf('@');if(start>-1){ta.value=v.slice(0,start)+v.slice(c);ta.setSelectionRange(start,start)}atClose();openSources()}
ta.addEventListener('input',atScan);ta.addEventListener('click',atScan);
ta.addEventListener('keydown',e=>{if(atM.hidden)return;const cis=[...atM.querySelectorAll('.ci[data-n]')];
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();atK=Math.max(0,Math.min(cis.length-1,atK+(e.key==='ArrowDown'?1:-1)));atDraw()}
 else if(e.key==='Enter'||e.key==='Tab'){const r=cis[atK];if(!r)return;e.preventDefault();e.stopImmediatePropagation();atPick(r)}
 else if(e.key==='Escape'){e.preventDefault();e.stopPropagation();atClose()}},true);
[atM,atM2].forEach(m=>m.addEventListener('mousedown',e=>e.preventDefault()));
atM.addEventListener('mousemove',e=>{const r=e.target.closest('.ci[data-n]');if(!r)return;const n=+r.dataset.n;if(n!==atK){atK=n;atM.querySelectorAll('.ci[data-n]').forEach((c,i)=>c.classList.toggle('k',i===n))}});
atM.addEventListener('click',e=>{if(e.target.closest('[data-all]')){viewAll();return}const r=e.target.closest('.cat');if(r){openCat(r.dataset.cat);return}const it=e.target.closest('.ci[data-n]');if(it)atPick(it)});
atM2.addEventListener('mousemove',e=>{const it=e.target.closest('.ci[data-n]');if(!it)return;atLvl=2;atK2=+it.dataset.n;hiK(atM2,atK2)});
atM2.addEventListener('click',e=>{const it=e.target.closest('.ci[data-n]');if(it)atPick(it)});
document.addEventListener('click',e=>{if(!atM.hidden&&!e.target.closest('#atmenu,#atmenu2')&&e.target!==ta&&!ta.contains(e.target)&&!e.target.closest('#atb'))atClose()});
atb.addEventListener('click',e=>{e.stopPropagation();atClose();openSources()});
/* ---------- Improve prompt ---------- */
let lastOut=null,undo=null,running=false;
function rewrite(t){const s=t.trim().replace(/\s+/g,' ');if(/^I am (working on|reviewing)/.test(s))return s;
 const lo=s.toLowerCase();const who=['Brightwell','Northwind','Vantage','Harbor Retail','Calder','Ostrava','Sentinel','Corvid'].find(n=>lo.includes(n.toLowerCase()));
 const doc=/nda/.test(lo)?'NDA':/dpa|data processing/.test(lo)?'data processing addendum':/sow|statement of work/.test(lo)?'statement of work':/msa|master/.test(lo)?'MSA':'contract';
 const ctx=who?`I am working on the ${who} ${doc} for our side of the deal.`:`I am working on a ${doc} for our side of the deal.`;
 let task=s.replace(/^(please|can you|could you|pls|hey|hi)[,\s]+/i,'').replace(/[?.!]+$/,'');task=task.charAt(0).toUpperCase()+task.slice(1);task=task.replace(/\b(msa|nda|dpa|sow|spa)\b/gi,m=>m.toUpperCase()).replace(/\b(brightwell|northwind|vantage|calder|ostrava|sentinel|corvid|harbor retail)\b/gi,m=>m.replace(/\b\w/g,c=>c.toUpperCase()));
 const aud=/business|sales|commercial|exec|ceo|board|client|non-lawyer/.test(lo)?'The answer is for the commercial team, who are not lawyers, so keep the legal terms to a minimum.':'The answer is for a lawyer on our team.';
 const ins='Quote the clause numbers you rely on, flag anything that falls outside our playbook positions, and say plainly if something is missing or unclear rather than guessing.';
 const out=/table|compare|versus|vs\b/.test(lo)?'Give the answer as a short table, then a two-line recommendation.':/email|draft|note|reply|letter/.test(lo)?'Give me a draft I can send as it is, in under 150 words.':'Start with a two-line answer, then the detail as short bullets.';
 return `${ctx} ${task}. ${aud} ${ins} ${out}`}
function runImprove(btn){btn=btn||pen;if(running)return;const v=ta.value;
 if(!v.trim()){nudge(btn);toast('Write the question first — then I will tidy it.');ta.focus();return}
 if(v===lastOut){nudge(btn);toast('That prompt is already as clear as Clavia can make it.');ta.focus();return}
 const nv=rewrite(v);if(nv===v.trim()){nudge(btn);ta.focus();return}
 running=true;ta.readOnly=true;if(!RM)ta.classList.add('shim');const ink=ask.querySelector('.ink');
 const marks=[pen,$('#pen2')];marks.forEach(m=>m.classList.add('busy'));
 if(!RM)ink.classList.add('on');
 const land=()=>{ta.classList.remove('shim');undo={before:v,after:nv};lastOut=nv;ta.value=nv;ta.dispatchEvent(new Event('input'));ta.readOnly=false;ta.focus();ta.setSelectionRange(0,0);ta.scrollTop=0;ink.classList.remove('on');
  marks.forEach(m=>m.classList.remove('busy'));running=false};
 if(RM){setTimeout(land,300);return}
 setTimeout(()=>{ta.classList.add('fx');ta.style.transition='opacity .24s ease';ta.style.opacity='0';setTimeout(()=>{land();ta.classList.remove('wash');void ta.offsetWidth;ta.classList.add('wash');ta.style.transition='opacity .6s ease';ta.style.opacity='1';setTimeout(()=>{ta.style.transition='';ta.classList.remove('fx','wash')},1300)},240)},1700)}
pen.addEventListener('click',e=>{e.stopPropagation();runImprove(pen)});$('#pen2').addEventListener('click',e=>{e.stopPropagation();runImprove($('#pen2'))});
ta.addEventListener('keydown',e=>{const mod=e.metaKey||e.ctrlKey;
 if(mod&&(e.key==='j'||e.key==='J')){e.preventDefault();runImprove();return}
 if(mod&&!e.shiftKey&&(e.key==='z'||e.key==='Z')&&undo&&ta.value===undo.after){e.preventDefault();ta.value=undo.before;lastOut=null;undo=null;ta.dispatchEvent(new Event('input'));return}});
ta.addEventListener('input',()=>{if(undo&&ta.value!==undo.after)undo=null});
/* ---------- Prompt library ---------- */
let PR=[
 {id:'p1',n:'Review an inbound NDA',b:'Review the attached NDA from [counterparty] against our mutual NDA playbook. List every clause that falls outside our positions, say why it matters, and suggest the wording we would accept.',house:1,pin:1},
 {id:'p2',n:'Summarise a contract for the business',b:'Summarise [contract] for [team] in plain English: what we are committing to, what it costs, how long it runs, and the three terms they should know before signing.',house:1,pin:1},
 {id:'p3',n:'Draft a reply to a redline',b:'Read the redline from [counterparty] on [contract]. For each change, say whether to accept, reject or counter, and draft a short reply email I can send.',house:1},
 {id:'p4',n:'Compare two versions',b:'Compare [version A] with [version B] and list every change that moves risk to us, in a table with clause, change and impact.',house:1},
 {id:'p5',n:'Check a clause against the playbook',b:'Check clause [number] of [contract] against our [playbook] playbook. Say whether it matches the starting position, a fallback, or neither.',house:1},
 {id:'p6',n:'Prepare a negotiation brief',b:'Prepare a one-page brief for the call with [counterparty] on [contract]: open points, our position on each, what we can give, and what we cannot.',house:1},
 {id:'p7',n:'Explain a clause in plain English',b:'Explain clause [number] of [contract] in plain English for someone outside Legal, and say what it means for us in practice.',house:1}].map(p=>Object.assign({scope:'me',people:[]},p));
try{const pins=JSON.parse(localStorage.getItem('clavia-pins')||'null');if(pins)PR.forEach(p=>p.pin=pins.includes(p.id)?1:0)}catch(_){}
const savePins=()=>{try{localStorage.setItem('clavia-pins',JSON.stringify(PR.filter(p=>p.pin).map(p=>p.id)))}catch(_){}};
const plM=document.createElement('div');plM.className='cmenu';plM.id='plmenu';plM.hidden=true;document.body.appendChild(plM);
let plQ='',plK=0;
function plDraw(){const ql=plQ.trim().toLowerCase();const list=PR.filter(p=>!ql||(p.n+' '+p.b).toLowerCase().includes(ql));const pin=list.filter(p=>p.pin),rest=list.filter(p=>!p.pin);
 const row=p=>`<div class="ci pr" role="option" data-id="${p.id}" tabindex="-1">${sk('prm')}<span class="t1">${esc(p.n)}</span><span class="acts"><button data-a="edit" aria-label="Edit ${esc(p.n)}" title="Edit">${G.edit2}</button><button data-a="del" aria-label="Delete ${esc(p.n)}" title="Delete">${G.bin2}</button><button data-a="pin" class="${p.pin?'pinned':''}" aria-label="${p.pin?'Unpin':'Pin'} ${esc(p.n)}" title="${p.pin?'Unpin':'Pin'}">${G.pin2}</button></span></div>`;
 const listH=!list.length?`<div class="none">No prompt matches “${esc(plQ.trim())}”.</div>`:pin.map(row).join('')+(pin.length&&rest.length?'<div class="rule"></div>':'')+rest.map(row).join('');
 if(!plM.querySelector('.q')){plM.innerHTML=`<label class="q">${G.search}<input placeholder="Search prompts" aria-label="Search prompts"></label><button class="ci savep" data-a="savetyped" hidden>${G.savep}<span class="t1">Save what you typed as a prompt</span></button><div class="plist"></div><button class="newp" data-a="new">New prompt</button>`;const i=plM.querySelector('input');i.addEventListener('input',()=>{plQ=i.value;plK=0;plDraw()});i.addEventListener('keydown',plKey)}
 const typed=ta.value.trim();const sv=plM.querySelector('.savep');sv.hidden=true;plM.querySelector('.plist').innerHTML=listH;const rows=[...plM.querySelectorAll('.pr')];plK=Math.min(plK,rows.length-1);rows.forEach((r,i)=>r.classList.toggle('k',i===plK))}
function plKey(e){const rows=[...plM.querySelectorAll('.pr')];if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();plK=Math.max(0,Math.min(rows.length-1,plK+(e.key==='ArrowDown'?1:-1)));rows.forEach((r,i)=>r.classList.toggle('k',i===plK));rows[plK]&&rows[plK].scrollIntoView({block:'nearest'})}else if(e.key==='Enter'){e.preventDefault();rows[plK]&&plPick(rows[plK].dataset.id)}else if(e.key==='Escape'){e.preventDefault();e.stopPropagation();plClose();ta.focus()}}
function plOpen(){plQ='';plK=0;plM.innerHTML='';plDraw();plM.hidden=false;plib.classList.add('open');plib.setAttribute('aria-expanded','true');place(plM,plib);setTimeout(()=>plM.querySelector('input').focus(),0)}
function plClose(){plM.hidden=true;plib.classList.remove('open');plib.setAttribute('aria-expanded','false')}
function plPick(id){const p=PR.find(x=>x.id===id);plClose();ta.value=p.b;ta.dispatchEvent(new Event('input'));ta.focus();const a=p.b.indexOf('['),b=p.b.indexOf(']',a);if(a>-1&&b>a)ta.setSelectionRange(a,b+1);else ta.setSelectionRange(p.b.length,p.b.length)}
plib.addEventListener('click',e=>{e.stopPropagation();plM.hidden?plOpen():plClose()});
plM.addEventListener('click',e=>{e.stopPropagation();const a=e.target.closest('[data-a]');const r=e.target.closest('.pr');
 if(a){const k=a.dataset.a;if(k==='new'){plClose();openEditor(null);return}if(k==='savetyped'){plClose();openEditor(null,ta.value.trim());return}const p=PR.find(x=>x.id===r.dataset.id);
  if(k==='pin'){p.pin=p.pin?0:1;savePins();toast(p.pin?'Pinned to the top.':'Unpinned.');plDraw();return}
  if(k==='edit'){plClose();openEditor(p);return}
  if(k==='del'){plClose();confirmDelete(p);return}}
 if(r)plPick(r.dataset.id)});
plM.addEventListener('mousemove',e=>{const r=e.target.closest('.pr');if(!r)return;const rows=[...plM.querySelectorAll('.pr')];const i=rows.indexOf(r);if(i!==plK){plK=i;rows.forEach((x,j)=>x.classList.toggle('k',j===i))}});
document.addEventListener('click',e=>{if(!plM.hidden&&!e.target.closest('#plmenu'))plClose()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!plM.hidden){plClose()}});
/* delete */
function confirmDelete(p){const w=win(`<b>Delete “${esc(p.n)}”?</b><p>${p.house?'It goes off your shelf. It stays with everyone else.':'It goes off your shelf for good. This cannot be undone.'}</p><div class="r"><button class="cbtn" data-c="cancel">Cancel</button><button class="cbtn red" data-c="del">Delete prompt</button></div>`,{cls:'dc',onKey:e=>{if(e.key==='Enter'){e.preventDefault();return true}}});
 const c=w.el.querySelector('[data-c="cancel"]');c.onclick=()=>w.close();c.focus();
 w.el.querySelector('[data-c="del"]').onclick=()=>{PR=PR.filter(x=>x!==p);savePins();w.close();toast(`“${p.n}” removed from your prompts.`)}}
/* ---------- editor: new / edit + sharing ---------- */
const scopeIc={me:'lock',restricted:'two',all:'bldg'},scopeName={me:'Only me',restricted:'Restricted',all:'Everyone at UnifyApps'};
const first=n=>n.split(' ')[0];
function summary(st){if(st.scope==='me')return 'Nobody else can see it';if(st.scope==='all')return 'Anyone signed in to your workspace';if(!st.people.length)return 'Nobody yet — choose who';return peopleLine(st.people)}
function peopleLine(ps){const n=ps.map(p=>first(p[1]));if(!n.length)return 'Only you';if(n.length===1)return 'You and '+n[0];if(n.length<=3)return 'You, '+n.slice(0,-1).join(', ')+' and '+n[n.length-1];return 'You, '+n.slice(0,2).join(', ')+' and '+(n.length-2)+' more'}
function buildPrompt(desc){const d=desc.trim().replace(/[.]+$/,'');const lo=d.toLowerCase();
 const aud=/business|sales|commercial|exec|board|client/.test(lo)?'the commercial team, who are not lawyers':'a lawyer on our team';
 return `I am working on [contract] with [counterparty] for our side of the deal. ${d.charAt(0).toUpperCase()+d.slice(1)}. Write for ${aud}. Quote the clause numbers you rely on, flag anything outside our playbook positions, and say plainly if something is missing. Start with a two-line answer, then the detail as short bullets.`}
function editBody(b,ask){const lo=ask.toLowerCase();let o=b;
 if(/short|concise|tighter|brief/.test(lo)){const ss=b.match(/[^.]+\./g)||[b];o=ss.slice(0,Math.max(2,Math.ceil(ss.length/2))).join('').trim()}
 else if(/table/.test(lo))o=b.replace(/\s*(Start with|Give the answer|Give me)[^.]*\.?\s*$/,'')+' Give the answer as a table with clause, finding and what to do.';
 else if(/bullet/.test(lo))o=b.replace(/\s*(Start with|Give the answer|Give me)[^.]*\.?\s*$/,'')+' Give the answer as short bullets.';
 else if(/plain|simple|non-lawyer|business/.test(lo))o=b+' Use plain English and avoid legal terms where you can.';
 else if(/formal/.test(lo))o=b.replace(/\bI am\b/g,'We are')+' Keep the tone formal.';
 else if(/cite|clause number|source/.test(lo))o=b+' Quote the clause number for every point.';
 return o===b?null:o.replace(/\s+/g,' ').trim()}
function openEditor(p,body){const isNew=!p;const st={scope:p?p.scope:'me',people:p?[...p.people]:[]};let screen='main';
 const w=win(`<div class="cw-h"><button class="bk" hidden aria-label="Back">${G.back}</button><b class="ttl"></b><button class="x" aria-label="Close">${G.x}</button></div>
 <div class="cw-b scr" data-s="main"><input class="nm" placeholder="Name" aria-label="Name" value="${p?esc(p.n):''}"><div class="bd"><textarea aria-label="Prompt" placeholder="Write the prompt. Use [square brackets] for the parts that change each time.">${p?esc(p.b):esc(body||'')}</textarea><div class="ai"></div></div></div>
 <div class="cw-b scr" data-s="who" hidden></div><div class="cw-b scr ppl" data-s="ppl" hidden></div>
 <div class="cw-f"><button class="shr"></button><span class="sum"></span><button class="cbtn" data-c="cancel">Cancel</button><button class="cbtn pri" data-c="save">${isNew?'Create':'Save'}</button></div>`,{cls:'pe',onKey:e=>{
  if(e.key==='Escape'){e.preventDefault();e.stopPropagation();if(screen==='ppl'){go('who');return true}if(screen==='who'){go('main');return true}if(pillOpen){drawAI(false);return true}return false}
  if((e.metaKey||e.ctrlKey)&&e.key==='Enter'&&screen==='main'){e.preventDefault();save();return true}}});
 const el=w.el,nm=el.querySelector('.nm'),tb=el.querySelector('.bd textarea'),ai=el.querySelector('.ai'),shr=el.querySelector('.shr'),ttl=el.querySelector('.ttl'),bk=el.querySelector('.bk'),sum=el.querySelector('.sum'),cancel=el.querySelector('[data-c="cancel"]'),saveB=el.querySelector('[data-c="save"]');
 let pillOpen=false;
 function drawAI(open){pillOpen=open;const has=!!tb.value.trim();
  ai.innerHTML=open?`<div class="pill"><input placeholder="${has?'What should change?':'What should this prompt do?'}" aria-label="${has?'What should change?':'What should this prompt do?'}"><button class="go" aria-label="Run">${G.up}</button></div>`:`<button data-ai>${G.improve}${has?'Edit with AI':'Write with AI'}</button>`;
  if(open){const i=ai.querySelector('input');i.focus();i.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();runAI(i.value)}});ai.querySelector('.go').onclick=()=>runAI(i.value)}}
 function runAI(v){if(!v.trim()){nudge(ai.querySelector('.pill'));return}const has=!!tb.value.trim();const out=has?editBody(tb.value,v):buildPrompt(v);
  if(!out){const pl=ai.querySelector('.pill');pl.classList.remove('shake');void pl.offsetWidth;pl.classList.add('shake');return}
  ai.innerHTML=`<span class="run"><span class="qs busy">${G.improve}</span>Rewriting</span>`;
  setTimeout(()=>{tb.value=out;tb.classList.remove('flash');void tb.offsetWidth;tb.classList.add('flash');setTimeout(()=>tb.classList.remove('flash'),1200);if(!nm.value.trim()&&!has){const d=v.trim().replace(/[.]+$/,'');nm.placeholder=d.charAt(0).toUpperCase()+d.slice(1)}toast(has?'Prompt updated':'Prompt written');drawAI(false)},RM?200:1100)}
 ai.addEventListener('click',e=>{if(e.target.closest('[data-ai]'))drawAI(true)});
 tb.addEventListener('input',()=>{if(!pillOpen)drawAI(false)});
 function drawShr(){shr.title=summary(st);shr.innerHTML=`${G[scopeIc[st.scope]]}<span>${scopeName[st.scope]}${st.scope==='restricted'&&st.people.length?` · ${st.people.length}`:''}</span>${G.cv}`}
 function drawWho(){const o=(k,t,d,door)=>`<button class="opt${st.scope===k?' on':''}" data-o="${k}">${G[scopeIc[k]]}<span class="t"><b>${t}</b><small>${d}</small></span>${door?`${st.people.length?`<span class="cnt">${st.people.length}</span>`:''}<span class="cr">${G.chevr}</span>`:'<span class="rd"></span>'}</button>`;
  el.querySelector('[data-s="who"]').innerHTML=o('me','Only me','Nobody else can see it')+o('restricted','Restricted',st.people.length?peopleLine(st.people):'Only the people you choose',1)+o('all','Everyone at UnifyApps','Anyone signed in to your workspace')}
 function drawPpl(q){const s=el.querySelector('[data-s="ppl"]');let inp=s.querySelector('.add input');
  if(!inp){s.innerHTML=`<div class="addw"><label class="add">${G.search}<input placeholder="Add people by name or email" aria-label="Add people" role="combobox" aria-expanded="false" aria-autocomplete="list"></label><div class="dd" role="listbox" hidden></div></div><div class="gh">Who has access</div><div class="acc"></div>`;
   inp=s.querySelector('.add input');const dd=s.querySelector('.dd');
   inp.addEventListener('input',()=>{ppK=0;ddDraw(true)});inp.addEventListener('focus',()=>ddDraw(true));inp.addEventListener('click',()=>{if(dd.hidden)ddDraw(true)});
   inp.addEventListener('blur',()=>setTimeout(()=>{dd.hidden=true;inp.setAttribute('aria-expanded','false')},120));
   dd.addEventListener('mousedown',e=>e.preventDefault());
   dd.addEventListener('mousemove',e=>{const b=e.target.closest('[data-add]');if(b){ppK=+b.dataset.k;dd.querySelectorAll('[data-add]').forEach((x,i)=>x.classList.toggle('k',i===ppK))}});
   inp.addEventListener('keydown',e=>{const its=[...dd.querySelectorAll('[data-add]')];
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(dd.hidden){ddDraw(true);return}ppK=Math.max(0,Math.min(its.length-1,ppK+(e.key==='ArrowDown'?1:-1)));its.forEach((x,i)=>x.classList.toggle('k',i===ppK));its[ppK]&&its[ppK].scrollIntoView({block:'nearest'})}
    else if(e.key==='Enter'){if(!dd.hidden&&its[ppK]){e.preventDefault();e.stopPropagation();its[ppK].click()}}
    else if(e.key==='Escape'&&!dd.hidden){e.preventDefault();e.stopPropagation();dd.hidden=true;inp.setAttribute('aria-expanded','false')}});
   setTimeout(()=>inp.focus(),0)}
  ddDraw(false);
  s.querySelector('.acc').innerHTML=`<div class="pr2"><span class="av">RB</span><span class="n"><b>Roger Bennett (you)</b><small>roger.bennett@unifyapps.com</small></span><em>Owner</em></div>`+st.people.map(x=>`<div class="pr2"><span class="av">${x[0]}</span><span class="n"><b>${esc(x[1])}</b><small>${esc(x[2])}</small></span><button class="rm" data-rm="${esc(x[1])}" aria-label="Remove ${esc(x[1])}" title="Remove">${G.x}</button></div>`).join('')+(st.people.length?'':`<p class="only">Only you can use this prompt for now. Add the people who should have it.</p>`);
  sum.textContent=''}
 let ppK=0;const s0dd=()=>{const d=el.querySelector('[data-s="ppl"] .dd');if(d)d.hidden=true;const i=el.querySelector('[data-s="ppl"] .add input');if(i)i.setAttribute('aria-expanded','false')};
 function ddDraw(show){const s=el.querySelector('[data-s="ppl"]');const inp=s.querySelector('.add input'),dd=s.querySelector('.dd');const ql=inp.value.trim().toLowerCase();
  const sug=PEOPLE.filter(x=>!st.people.some(y=>y[1]===x[1])&&(!ql||(x[1]+' '+x[2]).toLowerCase().includes(ql)));
  if(document.activeElement!==inp&&!show){dd.hidden=true;return}
  if(!sug.length&&!ql){dd.hidden=true;inp.setAttribute('aria-expanded','false');return}
  ppK=Math.min(ppK,Math.max(0,sug.length-1));
  dd.innerHTML=sug.length?sug.map((x,i)=>`<button class="pr2${i===ppK?' k':''}" role="option" data-k="${i}" data-add="${esc(x[1])}"><span class="av">${x[0]}</span><span class="n"><b>${esc(x[1])}</b><small>${esc(x[2])}</small></span></button>`).join(''):`<p class="none3">No one matches “${esc(inp.value.trim())}”</p>`;
  dd.hidden=false;inp.setAttribute('aria-expanded','true')}
 el.querySelector('[data-s="ppl"]').addEventListener('click',e=>{const a=e.target.closest('[data-add]');if(a){st.people.push(PEOPLE.find(x=>x[1]===a.dataset.add));st.scope='restricted';const i=el.querySelector('[data-s="ppl"] .add input');i.value='';ppK=0;drawPpl();i.focus();setTimeout(()=>{s0dd()},0);return}
  const r=e.target.closest('[data-rm]');if(r){st.people=st.people.filter(x=>x[1]!==r.dataset.rm);drawPpl()}});
 el.querySelector('[data-s="who"]').addEventListener('click',e=>{const o=e.target.closest('[data-o]');if(!o)return;const k=o.dataset.o;if(k==='restricted'){st.scope='restricted';go('ppl');return}st.scope=k;drawWho()});
 function go(s){screen=s;el.querySelectorAll('.scr').forEach(x=>x.hidden=x.dataset.s!==s);bk.hidden=s==='main';
  ttl.textContent=s==='main'?(isNew?'New prompt':'Edit prompt'):s==='who'?'Who can use this prompt?':'Restricted';
  cancel.hidden=s!=='main';shr.hidden=s!=='main';sum.hidden=s==='main';saveB.textContent=s==='main'?(isNew?'Create':'Save'):'Done';sum.textContent='';
  el.classList.toggle('tall',s==='ppl');
  if(s==='main'){drawShr();setTimeout(()=>tb.focus(),0)}if(s==='who')drawWho();if(s==='ppl')drawPpl()}
 bk.onclick=()=>go(screen==='ppl'?'who':'main');shr.onclick=()=>go('who');
 const autoName=t=>{const f=(t.trim().split(/(?<=[.?!])\s/)[0]||'').replace(/[.?!]$/,'');return f.length>48?f.slice(0,46)+'…':f||'Untitled prompt'};
 function save(){if(screen!=='main'){go(screen==='ppl'?'who':'main');return}const b=tb.value.trim();if(!b){nudge(el.querySelector('.bd'));tb.focus();return}
  const n=nm.value.trim()||(nm.placeholder!=='Name'?nm.placeholder:autoName(b));
  if(isNew){PR.unshift({id:'u'+Date.now(),n,b,scope:st.scope,people:st.people,pin:0});toast('Prompt created.')}
  else{Object.assign(p,{n,b,scope:st.scope,people:st.people});if(p.house){p.house=0}toast('Prompt saved.')}
  w.close()}
 saveB.onclick=save;cancel.onclick=()=>w.close();el.querySelector('.x').onclick=()=>w.close();
 el.style.height='';go('main');drawAI(false);setTimeout(()=>(isNew&&!body?nm:tb).focus(),0)}
/* ---------- keep as a prompt: after send, once ---------- */
let offered=false;try{offered=localStorage.getItem('clavia-keep-offer')==='done'}catch(_){}
const retire=()=>{offered=true;try{localStorage.setItem('clavia-keep-offer','done')}catch(_){}};
window.CMP_resetOffer=()=>{offered=false;try{localStorage.removeItem('clavia-keep-offer')}catch(_){}};
const origSend=window.chatSend;
window.chatSend=(text,files)=>{origSend(text,files);if(offered)return;const words=text.trim().split(/\s+/).length;if(text.trim().length<22||words<4||PR.some(p=>p.b===text.trim()))return;
 setTimeout(()=>{const us=document.querySelectorAll('#feed .msg.u');const u=us[us.length-1];if(!u||u.querySelector('.keepp'))return;
  const d=document.createElement('div');d.className='keepp';d.innerHTML=`<button class="k">Keep this as a prompt</button><button class="x" aria-label="Dismiss">${G.x}</button>`;
  const mact=u.querySelector('.mact');mact?u.insertBefore(d,mact):u.appendChild(d);retire();
  d.querySelector('.k').onclick=()=>{d.remove();openEditor(null,text)};d.querySelector('.x').onclick=()=>d.remove()},60)};
window.CMP={openRepo,openSvc,openSources,openEditor:p=>openEditor(p?PR.find(x=>x.id===p):null),plOpen,runImprove,share:()=>{const p=PR[0];openEditor(p);setTimeout(()=>document.querySelector('.pe .shr').click(),50)},del:()=>confirmDelete(PR[PR.length-1])};
})();
