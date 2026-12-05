/* owner filter with search + checkboxes, and the 'all' status glyph */
window.OM={
 ALL:'<svg viewBox="0 0 16 16" width="14" height="14"><circle cx="8" cy="8" r="6.2" fill="none" stroke="#a9a9a9" stroke-width="1.4" stroke-dasharray="2.4 2.1"/></svg>',
 ini:n=>n.split(' ').map(x=>x[0]).join('').slice(0,2),
 label(sel){return !sel.size?'Owner':sel.size===1?[...sel][0]:sel.size+' owners'},
 build(menu,owners,sel,onChange){
  const me='Roger Bennett';owners=[...new Set(owners)].sort((a,b)=>(a===me?-1:b===me?1:a.localeCompare(b)));
  menu.classList.add('om');
  menu.innerHTML=`<label class="om-s"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round"><path d="m17 17-3.4-3.4M15.4 9.2a6.2 6.2 0 1 1-12.4 0 6.2 6.2 0 0 1 12.4 0"/></svg><input placeholder="Search" aria-label="Search people" autocomplete="off"></label><div class="om-l">${owners.map(o=>`<button class="om-r${sel.has(o)?' on':''}" data-ow="${o.replace(/"/g,'&quot;')}" role="menuitemcheckbox" aria-checked="${sel.has(o)}"><span class="cbx"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></span><span class="ini">${OM.ini(o)}</span><span class="t">${o}${o===me?' <em>(You)</em>':''}</span></button>`).join('')}<p class="om-none" hidden>No one found</p></div>`;
  const inp=menu.querySelector('input');
  inp.addEventListener('input',()=>{const v=inp.value.trim().toLowerCase();let n=0;menu.querySelectorAll('.om-r').forEach(r=>{const show=!v||r.dataset.ow.toLowerCase().includes(v);r.hidden=!show;if(show)n++});menu.querySelector('.om-none').hidden=n>0});
  inp.addEventListener('keydown',e=>{if(e.key==='Enter'){const r=[...menu.querySelectorAll('.om-r')].find(x=>!x.hidden);r&&r.click()}});
  menu.onclick=e=>{e.stopPropagation();const r=e.target.closest('[data-ow]');if(!r)return;const o=r.dataset.ow;sel.has(o)?sel.delete(o):sel.add(o);r.classList.toggle('on',sel.has(o));r.setAttribute('aria-checked',sel.has(o));onChange()};
  setTimeout(()=>inp.focus({preventScroll:true}),0)},
 unbuild(menu){menu.classList.remove('om');menu.onclick=null}
};
/* "Add filter": extra filters as removable chips */
window.AF={
 X:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M7 7l10 10M17 7 7 17"/></svg>',
 CH:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m7 10 5 5 5-5"/></svg>',
 TK:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
 pass(st,defs,row){return defs.every(d=>st[d.k]==null||d.test(row,st[d.k]))},
 ui(tools,defs,st,onChange){
  const add=tools.querySelector('.flt.add');const m=document.createElement('div');m.className='menu af-m';m.hidden=true;tools.appendChild(m);
  const wrap=document.createElement('span');wrap.className='af-w';add.before(wrap);
  const optLbl=(d,v)=>(d.opts.find(o=>o[0]===v)||[,''])[1];
  const paint=()=>{wrap.innerHTML=defs.filter(d=>d.k in st).map(d=>`<span class="flt set af-c" data-afk="${d.k}"><span class="l">${d.label}${st[d.k]!=null?`<i>${optLbl(d,st[d.k])}</i>`:''}</span>${AF.CH}<button class="x" data-afx="${d.k}" aria-label="Remove ${d.label} filter">${AF.X}</button></span>`).join('');add.hidden=defs.every(d=>d.k in st)};
  const open=(el,html)=>{m.innerHTML=html;m.style.left=el.offsetLeft+'px';m.hidden=false};
  const optsMenu=k=>{const d=defs.find(x=>x.k===k);return `<div class="mh">${d.label}</div>`+d.opts.map(o=>`<button class="row${st[k]===o[0]?' cur':''}" data-afo="${o[0]}" data-afk="${k}"><span class="t">${o[1]}</span><span class="tick">${AF.TK}</span></button>`).join('')};
  add.addEventListener('click',e=>{e.stopPropagation();if(!m.hidden&&m.dataset.mode==='add'){m.hidden=true;return}m.dataset.mode='add';open(add,`<div class="mh">Filter by</div>`+defs.filter(d=>!(d.k in st)).map(d=>`<button class="row" data-afn="${d.k}"><span class="t">${d.label}</span></button>`).join(''))});
  wrap.addEventListener('click',e=>{e.stopPropagation();const x=e.target.closest('[data-afx]');if(x){delete st[x.dataset.afx];m.hidden=true;paint();onChange();return}
   const c=e.target.closest('.af-c');if(c){m.dataset.mode='opt';open(c,optsMenu(c.dataset.afk))}});
  m.addEventListener('click',e=>{e.stopPropagation();const n=e.target.closest('[data-afn]');if(n){st[n.dataset.afn]=null;paint();const c=wrap.querySelector(`[data-afk="${n.dataset.afn}"]`);m.dataset.mode='opt';open(c,optsMenu(n.dataset.afn));return}
   const o=e.target.closest('[data-afo]');if(o){const d=defs.find(x=>x.k===o.dataset.afk);const v=d.opts.find(q=>String(q[0])===o.dataset.afo)[0];st[d.k]=v;m.hidden=true;paint();onChange()}});
  document.addEventListener('click',e=>{if(!m.contains(e.target)){m.hidden=true;Object.keys(st).forEach(k=>{if(st[k]==null){delete st[k]}});paint()}});
  paint()}
};
const AFDAY=d=>Math.round((new Date('2026-11-27T00:00')-new Date(d+'T00:00'))/864e5);
const AFUPD={k:'upd',label:'Last updated',opts:[['7','In the last 7 days'],['30','In the last 30 days'],['90','In the last 90 days'],['old','More than 90 days ago']],test:(r,v)=>v==='old'?AFDAY(r.d)>90:AFDAY(r.d)<=+v};
/* shared "Group by" for list pages */
window.GB={
 CH:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>',
 ICON:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M4 12h10M4 18h6"/></svg>',
 split(rows,key,order){const m=new Map();rows.forEach(r=>{const k=key(r);if(!m.has(k))m.set(k,[]);m.get(k).push(r)});let g=[...m.entries()];if(order)g.sort((a,b)=>order.indexOf(a[0])-order.indexOf(b[0]));return g},
 head(label,n,shut,cls,icon){return `<div class="grp-h${shut?' shut':''}${cls?' '+cls:''}" data-gk="${label.replace(/"/g,'&quot;')}"><span class="tw">${GB.CH}</span>${icon?`<span class="gi">${icon}</span>`:''}<b>${label}</b><em>${n}</em></div>`},
 ui(tools,opts,get,set){
  const sp=tools.querySelector(':scope>.sp');const b=document.createElement('button');b.className='flt gb-b';b.setAttribute('aria-haspopup','menu');
  const m=document.createElement('div');m.className='menu gb-m';m.hidden=true;tools.appendChild(m);sp.before(b);
  const paint=()=>{const k=get(),o=opts.find(x=>x[0]===k);b.classList.toggle('set',k!=='none');b.innerHTML=`${GB.ICON}<span>${k==='none'?'Group':'Group by '+o[1].toLowerCase()}</span>`;m.innerHTML=`<div class="mh">Group by</div>`+opts.map(x=>`<button class="row${x[0]===k?' cur':''}" data-gb="${x[0]}"><span class="t">${x[1]}</span><span class="tick"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></span></button>`).join('')};
  paint();
  b.addEventListener('click',e=>{e.stopPropagation();const was=!m.hidden;document.querySelectorAll('.gb-m').forEach(x=>x.hidden=true);if(!was){m.style.left=b.offsetLeft+'px';m.hidden=false}});
  m.addEventListener('click',e=>{const r=e.target.closest('[data-gb]');if(!r)return;m.hidden=true;set(r.dataset.gb);paint()});
  document.addEventListener('click',e=>{if(!m.contains(e.target)&&e.target!==b)m.hidden=true});
  return paint}
};
