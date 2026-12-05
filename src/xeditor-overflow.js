/* ------------------------------------------------------------------
   The toolbar when the pane is too narrow to hold it.

   The editor's toolbar is built at one width and the panes it goes
   into are not: the artifact panel beside a chat is about 310px, and
   the toolbar is wider than that, so without this the right-hand end
   of it — the mode button included — is simply cut off.

   This is the prototype's own answer, kept word for word: buttons
   that do not fit move into a floating toolbar behind a ⋮, and the
   panel's tabs scroll sideways with a fade at whichever edge still
   has something past it.

   Only the first half of the prototype's file is here. The second
   half inserts drag handles (.rz-h) into .fl-pane, .rq-side and
   .rv-side so its panes can be resized against each other. That is
   its window chrome, not the editor's, and since the attach file puts
   .fl-pane on this app's panes it would have dropped a resize handle
   into the artifact panel. This app resizes that panel with #split,
   which it already has.
   ------------------------------------------------------------------ */



/* panel tabs: swipe sideways with edge fades; toolbar: overflow into a floating toolbar behind ⋮ */
(()=>{const upd=t=>{const m=t.scrollWidth-t.clientWidth;t.classList.toggle('ovl',t.scrollLeft>2);t.classList.toggle('ovr',m>2&&t.scrollLeft<m-2)};
 const wireTabs=t=>{if(t.__sw)return;t.__sw=1;upd(t);t.addEventListener('scroll',()=>upd(t),{passive:true});new MutationObserver(()=>upd(t)).observe(t,{childList:true});t.addEventListener('wheel',e=>{if(t.scrollWidth<=t.clientWidth||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;e.preventDefault();t.scrollLeft+=e.deltaY},{passive:false});new ResizeObserver(()=>upd(t)).observe(t)};
 const DOTS='<svg class="xe-i" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="6.5" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="12" cy="17.5" r="1.5"/></svg>';
 const place=(tb)=>{const x=tb.__x,b=tb.__more;if(!x.classList.contains('on'))return;const r=b.getBoundingClientRect();const w=x.offsetWidth;x.style.top=(r.bottom+8)+'px';x.style.left=Math.max(8,Math.min(innerWidth-w-8,r.right-w))+'px'};
 const close=tb=>{tb.__x.classList.remove('on');tb.__more.classList.remove('open');tb.__more.setAttribute('aria-expanded','false')};
 const layout=tb=>{const x=tb.__x,more=tb.__more;if(!x)return;
  [...x.children].forEach(c=>tb.insertBefore(c,more));[...tb.children].filter(c=>c!==more).sort((a,b)=>a.__ti-b.__ti).forEach(c=>tb.insertBefore(c,more));
  tb.querySelectorAll('.xe-edge').forEach(c=>c.classList.remove('xe-edge'));more.hidden=true;
  if(tb.scrollWidth<=tb.clientWidth+1){close(tb);return}
  more.hidden=false;let guard=60;
  while(tb.scrollWidth>tb.clientWidth+1&&guard--){const items=[...tb.children].filter(c=>c!==more&&!c.classList.contains('xe-sp')&&getComputedStyle(c).display!=='none');const last=items[items.length-1];if(!last)break;x.insertBefore(last,x.firstChild)}
  const vis=[...tb.children].filter(c=>c!==more&&!c.classList.contains('xe-sp')&&getComputedStyle(c).display!=='none');const tail=vis[vis.length-1];if(tail&&tail.classList.contains('xe-s'))tail.classList.add('xe-edge');
  if(!x.children.length){more.hidden=true;close(tb)}else place(tb)};
 const wireTb=tb=>{if(tb.__ov)return;tb.__ov=1;[...tb.children].forEach((c,i)=>c.__ti=i);
  const more=document.createElement('button');more.type='button';more.className='xe-b xe-more';more.hidden=true;more.setAttribute('aria-label','More tools');more.setAttribute('aria-haspopup','true');more.setAttribute('aria-expanded','false');more.dataset.tip='More';more.innerHTML=DOTS;tb.appendChild(more);
  const x=document.createElement('div');x.className='xe-tbx';x.setAttribute('role','toolbar');x.setAttribute('aria-label','More tools');tb.after(x);tb.__x=x;tb.__more=more;
  x.addEventListener('mousedown',e=>{if(e.target.closest('.xe-b'))e.preventDefault()});
  more.addEventListener('mousedown',e=>e.preventDefault());
  more.addEventListener('click',e=>{e.stopPropagation();const on=!x.classList.contains('on');x.classList.toggle('on',on);more.classList.toggle('open',on);more.setAttribute('aria-expanded',String(on));place(tb)});
  document.addEventListener('mousedown',e=>{if(!x.classList.contains('on'))return;if(x.contains(e.target)||more.contains(e.target)||(e.target.closest&&e.target.closest('#xe-menu')))return;close(tb)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&x.classList.contains('on'))close(tb)});
  document.addEventListener('scroll',()=>place(tb),true);
  let raf=0;new ResizeObserver(()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>layout(tb))}).observe(tb);requestAnimationFrame(()=>layout(tb))};
 const scan=()=>{document.querySelectorAll('.xe-side .xe-tabs').forEach(wireTabs);document.querySelectorAll('.xe-tb').forEach(wireTb)};
 new MutationObserver(scan).observe(document.body,{childList:true,subtree:true});scan()})();
