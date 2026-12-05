(()=>{
const MAP={'#0D1F16':'#0E1628','#0d1f16':'#0E1628','#16231c':'#141d33','#1d3628':'#24304d','#17351f':'#1d2944','#12201a':'#101a2e','#0E5B45':'#24457A','#093D2F':'#16305A','#2c4a39':'#2a3a58','#2f5d43':'#24457A','#9fc3aa':'#a9bde0','#9fc3ab':'#a9bde0'};
const re=new RegExp(Object.keys(MAP).join('|'),'g');
const orig=new WeakMap();
let cur='green';
function apply(t){if(t===cur)return;cur=t;
 document.querySelectorAll('style').forEach(st=>{if(!orig.has(st))orig.set(st,st.textContent);st.textContent=t==='navy'?orig.get(st).replace(re,m=>MAP[m]):orig.get(st)});
 document.querySelectorAll('svg [fill],svg [stroke]').forEach(el=>{['fill','stroke'].forEach(a=>{const v=el.getAttribute(a);if(!v)return;const k=el.dataset['o'+a]||v;if(MAP[k]||el.dataset['o'+a]){el.dataset['o'+a]=k;el.setAttribute(a,t==='navy'&&MAP[k]?MAP[k]:k)}})});
 document.body.classList.toggle('th-navy',t==='navy');try{localStorage.setItem('clavia-theme',t)}catch(_){}
 draw()}
window.claviaTheme=apply;
const me=document.querySelector('.rail .me')||document.querySelector('.me');
me.setAttribute('role','button');me.tabIndex=0;me.setAttribute('aria-haspopup','menu');
me.insertAdjacentHTML('beforeend','<svg class="mech" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m8 9 4-4 4 4M8 15l4 4 4-4"/></svg>');
const m=document.createElement('div');m.className='menu thm';m.setAttribute('role','menu');m.hidden=true;document.body.appendChild(m);
const OPTS=[['green','Forest green','#1f4a33'],['navy','Midnight navy','#24457A']];
function draw(){m.innerHTML='<div class="thh">Brand colour</div>'+OPTS.map(o=>`<button class="row${cur===o[0]?' cur':''}" role="menuitemradio" aria-checked="${cur===o[0]}" data-t="${o[0]}"><span class="sw" style="background:${o[2]}"></span><span class="t">${o[1]}</span><svg class="tk" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></button>`).join('')}
function open(){draw();m.hidden=false;const r=me.getBoundingClientRect();m.style.left=(r.left+8)+'px';m.style.top=(r.top-m.offsetHeight-6)+'px';me.setAttribute('aria-expanded','true')}
function close(){m.hidden=true;me.setAttribute('aria-expanded','false')}
me.addEventListener('click',e=>{e.stopPropagation();m.hidden?open():close()});
me.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();m.hidden?open():close()}});
m.addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(!b)return;apply(b.dataset.t);close()});
document.addEventListener('click',e=>{if(!m.hidden&&!e.target.closest('.thm'))close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!m.hidden)close()});
let saved='green';try{saved=localStorage.getItem('clavia-theme')||'green'}catch(_){}
if(saved==='navy')setTimeout(()=>apply('navy'),0);
})();
