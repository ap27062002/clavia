/* editors: documents keep their width; the canvas scrolls sideways when panels take room */
(()=>{const SEL='.rq-wrap>.rq-pg,.fl-paper';
 const wire=g=>{if(g.__hs)return;g.__hs=1;const w=g.parentElement;if(getComputedStyle(w).position==='static')w.style.position='relative';
  const bar=document.createElement('div');bar.className='rq-hsb';bar.innerHTML='<i></i>';w.appendChild(bar);const th=bar.firstChild;
  const tbOf=()=>g.querySelector(':scope>.xe-tb');
  const pin=()=>{const tb=tbOf();if(!tb)return;tb.style.transform='';const max=Math.max(0,g.scrollWidth-g.clientWidth);if(g.scrollLeft>max)g.scrollLeft=max;tb.style.transform=g.scrollLeft?`translateX(${g.scrollLeft}px)`:''};
  const sync=()=>{const sw=g.scrollWidth,cw=g.clientWidth,on=sw>cw+1&&g.offsetParent!==null;bar.classList.toggle('on',on);if(!on)return;const gr=g.getBoundingClientRect(),wr=w.getBoundingClientRect();bar.style.left=(gr.left-wr.left+6)+'px';bar.style.top=(gr.bottom-wr.top-14)+'px';bar.style.bottom='auto';const bw=cw-12;bar.style.width=bw+'px';const tw=Math.max(32,bw*cw/sw),mx=bw-tw;th.style.width=tw+'px';th.style.transform=`translateX(${mx*(g.scrollLeft/(sw-cw))}px)`};
  th.addEventListener('pointerdown',ev=>{ev.preventDefault();th.setPointerCapture(ev.pointerId);bar.classList.add('drag');const x0=ev.clientX,s0=g.scrollLeft,k=(g.scrollWidth-g.clientWidth)/(bar.offsetWidth-th.offsetWidth);const mv=e=>{g.scrollLeft=s0+(e.clientX-x0)*k};const up=()=>{bar.classList.remove('drag');th.removeEventListener('pointermove',mv);th.removeEventListener('pointerup',up)};th.addEventListener('pointermove',mv);th.addEventListener('pointerup',up)});
  bar.addEventListener('pointerdown',ev=>{if(ev.target!==bar)return;const r=bar.getBoundingClientRect();g.scrollTo({left:((ev.clientX-r.left)/r.width)*(g.scrollWidth-g.clientWidth),behavior:'smooth'})});
  const both=()=>{pin();sync()};new ResizeObserver(both).observe(g);new ResizeObserver(both).observe(w);
  new MutationObserver(sync).observe(w,{attributes:true,attributeFilter:['class','style']});
  g.addEventListener('scroll',()=>{const tb=tbOf();if(tb)tb.style.transform=g.scrollLeft?`translateX(${g.scrollLeft}px)`:'';sync()},{passive:true});both()};
 const scan=()=>document.querySelectorAll(SEL).forEach(wire);
 new MutationObserver(scan).observe(document.body,{childList:true,subtree:true});scan()})();
