(function(){
const st=document.createElement('style');st.textContent='[data-tip]::after{display:none!important}.gtip{position:fixed;z-index:9999;pointer-events:none;padding:5px 9px;border-radius:7px;background:#1c1c1c;color:#fff;font:12px/16px var(--font,system-ui);max-width:280px;width:max-content;white-space:normal;opacity:0;transform:translateY(2px);transition:opacity .12s,transform .12s;box-shadow:0 4px 14px -4px rgba(0,0,0,.3)}.gtip.on{opacity:1;transform:none}';document.head.appendChild(st);
const tip=document.createElement('div');tip.className='gtip';tip.setAttribute('role','tooltip');document.body.appendChild(tip);
let cur=null,t=null;
const skip=el=>(el.matches('#rv .rv-bar .rv-tb,#rv .rv-bar .rv-af')&&!el.closest('.main.sxs'))||el.matches('.b.open,.cmpu .open');
const hide=()=>{clearTimeout(t);cur=null;tip.classList.remove('on')};
const show=el=>{const txt=el.getAttribute('data-tip');if(!txt||!el.isConnected){hide();return}tip.textContent=txt;tip.style.left='0px';tip.style.top='0px';const r=(el.matches('.rpt')&&el.querySelector('.xe-i')||el).getBoundingClientRect(),w=tip.offsetWidth,h=tip.offsetHeight;let top=r.top-h-8;if(top<6)top=r.bottom+8;let left=r.left+r.width/2-w/2;left=Math.max(6,Math.min(left,innerWidth-w-6));tip.style.left=left+'px';tip.style.top=top+'px';tip.classList.add('on')};
document.addEventListener('mouseover',e=>{const el=e.target.closest&&e.target.closest('[data-tip]');if(el===cur)return;hide();if(!el||skip(el))return;cur=el;t=setTimeout(()=>show(el),350)},true);
document.addEventListener('mouseout',e=>{if(cur&&!cur.contains(e.relatedTarget))hide()},true);
['mousedown','scroll','keydown'].forEach(ev=>document.addEventListener(ev,hide,true));
document.addEventListener('focusin',e=>{const el=e.target.closest&&e.target.closest('[data-tip]');if(el&&el.matches(':focus-visible')&&!skip(el)){cur=el;show(el)}});
document.addEventListener('focusout',hide);
})();
