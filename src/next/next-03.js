/* #ta is a contenteditable box that behaves like a textarea (value, selection, placeholder, readOnly) so mentions can be real inline pills */
(()=>{const el=document.getElementById('ta');const MENT=window.__MENT=new Set();
const reEsc=t=>t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
function ser(n){let s='';n.childNodes.forEach(c=>{if(c.nodeType===3)s+=c.data;else if(c.dataset&&c.dataset.m)s+='@'+c.dataset.m;else if(c.nodeName==='BR')s+='\n';else{if((c.nodeName==='DIV'||c.nodeName==='P')&&s&&!s.endsWith('\n'))s+='\n';s+=ser(c)}});return s.replace(/​/g,'')}
const pill=n=>{const s=document.createElement('span');s.className='mp';s.contentEditable='false';s.dataset.m=n;const ic=window.__mentIc?window.__mentIc(n):'';if(ic){s.innerHTML=ic;const t=document.createElement('span');t.className='mpt';t.textContent=n;s.appendChild(t)}else s.textContent=n;return s};
function render(v){[...MENT].forEach(n=>{if(!v.includes('@'+n))MENT.delete(n)});el.textContent='';if(!v)return;
 const ns=[...MENT].sort((a,b)=>b.length-a.length);if(!ns.length){el.appendChild(document.createTextNode(v));return}
 const re=new RegExp('@('+ns.map(reEsc).join('|')+')','g');let last=0,m;
 while((m=re.exec(v))){if(m.index>last)el.appendChild(document.createTextNode(v.slice(last,m.index)));el.appendChild(pill(m[1]));last=m.index+m[0].length}
 if(last<v.length)el.appendChild(document.createTextNode(v.slice(last)))}
function posOf(node,off){const r=document.createRange();r.setStart(el,0);try{r.setEnd(node,off)}catch(_){return ser(el).length}const f=document.createElement('div');f.appendChild(r.cloneContents());return ser(f).length}
function sel(){const s=getSelection();const n=ser(el).length;if(!s.rangeCount||!el.contains(s.anchorNode))return [n,n];const a=posOf(s.anchorNode,s.anchorOffset),b=posOf(s.focusNode,s.focusOffset);return [Math.min(a,b),Math.max(a,b)]}
function point(o){let rem=o;const kids=[...el.childNodes];for(let i=0;i<kids.length;i++){const c=kids[i];
  if(c.nodeType===3){if(rem<=c.data.length)return [c,rem];rem-=c.data.length}
  else{const L=c.dataset&&c.dataset.m?c.dataset.m.length+1:(c.nodeName==='BR'?1:(c.textContent||'').length);if(rem===0)return [el,i];if(rem<L)return [el,i+1];rem-=L}}
 return [el,kids.length]}
Object.defineProperty(el,'value',{get:()=>ser(el),set:v=>render(String(v==null?'':v))});
Object.defineProperty(el,'selectionStart',{get:()=>sel()[0]});
Object.defineProperty(el,'selectionEnd',{get:()=>sel()[1]});
el.setSelectionRange=(a,b)=>{const s=getSelection();const r=document.createRange();const [n1,o1]=point(a),[n2,o2]=point(b==null?a:b);r.setStart(n1,o1);r.setEnd(n2,o2);s.removeAllRanges();s.addRange(r)};
Object.defineProperty(el,'placeholder',{get:()=>el.dataset.ph||'',set:v=>{el.dataset.ph=v;el.setAttribute('aria-placeholder',v)}});
Object.defineProperty(el,'readOnly',{get:()=>el.contentEditable==='false',set:v=>{el.contentEditable=v?'false':'true'}});
el.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.shiftKey){e.preventDefault();document.execCommand('insertText',false,'\n')}});
el.addEventListener('paste',e=>{e.preventDefault();const t=(e.clipboardData||window.clipboardData).getData('text/plain');document.execCommand('insertText',false,t)});
el.addEventListener('drop',e=>e.preventDefault());
el.addEventListener('input',()=>{if(!el.querySelector('.mp')&&!el.textContent.replace(/​/g,''))el.innerHTML=''});
})();
