/* ==================================================================
   The editor's toolbar, over a template.

   A template keeps each paragraph as plain words with {{blanks}}, which
   drafting, export and the agent all read. So the words stay as they
   are, and how they look is kept beside them: b.look is the paragraph's
   markup, used only while its words still match, and b.align / b.list
   are the paragraph's own settings. A rewrite by the agent changes the
   words, and the old look simply stops applying.
   ================================================================== */

const TB_TAGS = 'b,strong,i,em,u,s,strike,span,font,a';

/* put the kept look on a freshly filled paragraph, if it still says the same thing */
function tplLook(el, b, text, chip, read) {
  if (b.align) el.style.textAlign = b.align;
  if (b.list) el.dataset.list = b.list;
  if (!b.look) return;
  const box = document.createElement(el.tagName); box.innerHTML = b.look;
  box.querySelectorAll('*').forEach(n => {
    if (!n.matches(TB_TAGS)) return n.replaceWith(...n.childNodes);
    for (const a of [...n.attributes]) if (!(a.name === 'style' || a.name === 'color' || (a.name === 'href' && /^(https?:|mailto:)/i.test(a.value)))) n.removeAttribute(a.name);
  });
  const walk = document.createTreeWalker(box, NodeFilter.SHOW_TEXT), nodes = [];
  while (walk.nextNode()) nodes.push(walk.currentNode);
  for (const n of nodes) {
    if (!/\{\{[a-z0-9_]+\}\}/i.test(n.data)) continue;
    n.replaceWith(...n.data.split(/(\{\{[a-z0-9_]+\}\})/i).filter(Boolean).map(p => { const m = /^\{\{([a-z0-9_]+)\}\}$/i.exec(p); return m ? chip(m[1]) : document.createTextNode(p); }));
  }
  if (read(box) === text) el.replaceChildren(...box.childNodes);
}

function tplKeepLook(el, b) {
  const box = el.cloneNode(true);
  box.querySelectorAll('.mx-chip').forEach(c => c.replaceWith(`{{${c.dataset.key}}}`));
  if (box.querySelector(TB_TAGS)) b.look = box.innerHTML; else delete b.look;
}

function tplBar({ t, sheet, docBody, block, keep, store, chip, paint }) {
  const SV = d => `<svg class="ed-x" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const I = {
    undo: '<path d="M9.5 6.5 5.5 10.5l4 4"/><path d="M5.5 10.5h9a4.5 4.5 0 0 1 0 9H12"/>', redo: '<path d="m14.5 6.5 4 4-4 4"/><path d="M18.5 10.5h-9a4.5 4.5 0 0 0 0 9H12"/>',
    bold: '<path stroke-width="1.9" d="M7.5 5h5.25a3.25 3.25 0 0 1 0 6.5H7.5zM7.5 11.5h6a3.5 3.5 0 0 1 0 7h-6z"/>', italic: '<path d="M10.5 5h7M6.5 19h7M14 5l-4 14"/>',
    underline: '<path d="M7.5 5v6.25a4.5 4.5 0 0 0 9 0V5M6 19.5h12"/>', strike: '<path d="M16 7.5C15.500 6 14 5 12 5c-2.500 0-4 1.300-4 3 0 1 .500 1.800 1.500 2.300M4.500 12h15M8 16c.500 1.800 2 3 4.400 3 2.600 0 4.300-1.300 4.300-3.200 0-.600-.100-1.100-.400-1.500"/>',
    tcol: '<path d="M7 16 12 4.500 17 16M8.800 12h6.400"/><path class="ed-cur" d="M5 20h14"/>', mark: '<path d="m9 14 7.500-8.500 3 2.700L12 16.500H9zM9 14l-1.500 2.500H12"/><path class="ed-cur" d="M5 20h14"/>',
    bullets: '<path d="M10 7h9.500M10 12h9.500M10 17h9.500M5.700 7h.100M5.700 12h.100M5.700 17h.100"/>', numbers: '<path d="M10.500 7h9M10.500 12h9M10.500 17h9"/><path stroke-width="1.300" d="M4.750 5.750 6 5v4.250M5 9.250h2M4.750 14.500c.500-1.400 2.600-1 2.600.100 0 1-2.600 2.200-2.600 3.900H7.500"/>',
    align: '<path d="M4.500 6.500h15M4.500 10.500h15M4.500 14.500h15M4.500 18.500h9"/>', link: '<path d="M10.5 13.5a3.5 3.5 0 0 0 5 0l3-3a3.54 3.54 0 0 0-5-5l-.75.75"/><path d="M13.5 10.5a3.5 3.5 0 0 0-5 0l-3 3a3.54 3.54 0 0 0 5 5l.75-.75"/>',
    comment: '<path d="M4.5 7a2.5 2.5 0 0 1 2.5-2.5h10A2.5 2.5 0 0 1 19.5 7v6.5A2.5 2.5 0 0 1 17 16h-5.5l-4 3.5V16H7a2.5 2.5 0 0 1-2.5-2.5z"/>', plus: '<path d="M12 5.5v13M5.5 12h13"/>',
    layout: '<rect x="4.5" y="4" width="15" height="16" rx="2.5"/><path d="M4.5 9.5h15M10 9.5V20"/>', chev: '<path d="m8 10 4 4 4-4"/>', right: '<path d="m10 8 4 4-4 4"/>', tick: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  };
  const bar = h('div', { class: 'tpl-bar', role: 'toolbar', 'aria-label': 'Formatting' });
  let saved = null, menu = null;
  const blockOf = n => (n && (n.nodeType === 1 ? n : n.parentElement))?.closest('[data-block]');
  const track = () => { if (!bar.isConnected) return; const s = getSelection(); if (s.rangeCount && docBody.contains(s.anchorNode)) saved = s.getRangeAt(0).cloneRange(); };
  document.addEventListener('selectionchange', track);
  const target = () => blockOf(saved?.startContainer) || docBody.querySelector('[data-block]');
  const restore = () => { const el = target(); if (!el) return null; el.focus({ preventScroll: true }); if (saved && docBody.contains(saved.startContainer)) { const s = getSelection(); s.removeAllRanges(); s.addRange(saved); } return el; };
  const keepAll = el => { if (el?.__b) { store(el, el.__b); keep(); } };
  const cmd = (name, val, css) => { const el = restore(); if (!el) return; if (css) document.execCommand('styleWithCSS', false, true); document.execCommand(name, false, val); if (css) document.execCommand('styleWithCSS', false, false); keepAll(el); };
  const setBlock = fn => { const el = restore(); if (!el?.__b) return; fn(el.__b, el); keep(); };
  const redraw = (b, el) => { const ne = block(b); el.replaceWith(ne); paint(); saved = null; ne.focus({ preventScroll: true }); };
  const addBlock = nb => { const el = target(), at = el?.__b ? t.body.indexOf(el.__b) : t.body.length - 1; t.body.splice(at + 1, 0, nb); const ne = block(nb); el ? el.after(ne) : docBody.append(ne); keep(); paint(); ne.focus(); ne.scrollIntoView({ block: 'center' }); };

  const shut = () => { menu?.node.remove(); menu = null; };
  const away = e => { if (menu && !menu.node.contains(e.target) && !menu.anchor.contains(e.target)) shut(); if (!bar.isConnected) { document.removeEventListener('pointerdown', away, true); document.removeEventListener('selectionchange', track); } };
  document.addEventListener('pointerdown', away, true);
  /* the menu lives on the body: leaving the page or pressing Escape takes it down */
  window.addEventListener('hashchange', shut);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu) { e.stopPropagation(); shut(); } }, true);
  const open = (anchor, node) => {
    const same = menu?.anchor === anchor; shut(); if (same) return;
    node.classList.add('ed-menu'); node.addEventListener('mousedown', e => e.preventDefault()); document.body.append(node);
    const a = anchor.getBoundingClientRect(); node.style.position = 'fixed'; node.style.zIndex = 'var(--z-menu)';
    node.style.top = (a.bottom + 4) + 'px'; node.style.left = Math.max(8, Math.min(a.left, innerWidth - node.offsetWidth - 8)) + 'px';
    menu = { node, anchor };
  };
  const row = r => {
    const b = h('button', { class: 'ed-mi ed-fr', type: 'button', html: `<span>${r.t}${r.s ? `<small>${r.s}</small>` : ''}</span>${r.on ? SV(I.tick) : ''}${r.sub ? SV(I.right) : ''}` });
    return b;
  };
  /* rows, with a second panel opening beside the row that has one */
  const list = rows => {
    const m = h('div', { class: 'ed-fly' }); let sub = null;
    for (const r of rows) {
      if (!r) { m.append(h('div', { class: 'ed-md' })); continue; }
      const b = row(r);
      const show = () => { sub?.remove(); sub = null; if (!r.sub) return; sub = list(r.sub()); sub.classList.add('ed-menu', 'ed-sub'); m.append(sub); const mr = m.getBoundingClientRect(), br = b.getBoundingClientRect(); sub.style.top = (br.top - mr.top - 6) + 'px'; if (mr.right + 8 + sub.offsetWidth > innerWidth - 8) sub.style.right = 'calc(100% + 8px)'; else sub.style.left = 'calc(100% + 8px)'; };
      b.addEventListener('mouseenter', show);
      b.addEventListener('click', e => { e.stopPropagation(); if (r.sub) return show(); shut(); r.run(); });
      m.append(b);
    }
    return m;
  };
  const btn = (icon, label, fn, text) => { const b = h('button', { class: 'tpl-b', type: 'button', 'aria-label': label, 'data-tip': label, html: (icon ? SV(I[icon]) : '') + (text ? `<span>${text}</span>` : ''), onclick: () => fn(b) }); b.addEventListener('mousedown', e => e.preventDefault()); return b; };
  const drop = (icon, label, build, text) => { const b = btn(icon, label, x => open(x, build()), text); b.insertAdjacentHTML('beforeend', SV(I.chev).replace('ed-x', 'tpl-chv')); return b; };
  const sep = () => h('span', { class: 'tpl-sep' });

  const swatches = (anchor, hl) => {
    const m = h('div', { class: 'ed-swm' }), g = h('div', { class: 'ed-swg' });
    const items = hl ? ED_HI.map(([n, v]) => [n, v, v === 'transparent' ? '' : v]) : ED_COLOURS.map(([n, v]) => [n, v, `var(${v})`]);
    for (const [n, v, show] of items) g.append(h('button', { class: 'ed-swb' + (show ? '' : ' none'), type: 'button', title: n, 'aria-label': n, style: show ? `background:${show}` : '', onclick: () => {
      const c = hl ? v : getComputedStyle(document.documentElement).getPropertyValue(v).trim(); shut(); cmd(hl ? 'hiliteColor' : 'foreColor', c, true); anchor.style.setProperty('--ed-cur', c); } }));
    m.append(h('div', { class: 'ed-mh' }, hl ? 'Highlight' : 'Text colour'), g); return m;
  };

  const L = () => (t.layout ||= {});
  const dress = () => { const l = t.layout || {}; sheet.style.setProperty('--tpl-mx', ({ Narrow: '36px', Wide: '120px' }[l.margins]) || ''); sheet.style.setProperty('--tpl-lh', l.line || ''); sheet.style.setProperty('--tpl-cols', l.cols === 'Two' ? 2 : l.cols === 'Three' ? 3 : 1); sheet.classList.toggle('tpl-lh', !!l.line); sheet.classList.toggle('tpl-mg', !!l.margins && l.margins !== 'Normal'); sheet.classList.toggle('tpl-cl', !!l.cols && l.cols !== 'One'); };
  const pick = (key, now, opts) => () => opts.map(o => ({ t: o, on: o === now, run: () => { L()[key] = o; dress(); keep(); } }));

  let zoom = 1;
  const zm = drop(null, 'Zoom', () => list([75, 90, 100, 110, 125].map(z => ({ t: z + '%', on: zoom * 100 === z, run: () => { zoom = z / 100; sheet.style.zoom = zoom; zm.querySelector('span').textContent = z + '%'; } }))), '100%');
  const st = drop(null, 'Style', () => list([['Heading', true], ['Normal', false]].map(([n, isH]) => ({ t: n, run: () => setBlock((b, el) => { if ((b.h !== undefined) === isH) return; const text = b.h ?? b.p; delete b.h; delete b.p; b[isH ? 'h' : 'p'] = text; redraw(b, el); }) }))), 'Normal');
  const sz = drop(null, 'Font size', () => list([9, 10, 11, 12, 14, 16, 18].map(n => ({ t: String(n), run: () => { const el = restore(); if (!el) return; document.execCommand('styleWithCSS', false, false); document.execCommand('fontSize', false, '7'); el.querySelectorAll('font[size="7"]').forEach(f => { const s = h('span', { style: `font-size:${n}pt` }); s.append(...f.childNodes); f.replaceWith(s); }); keepAll(el); sz.querySelector('span').textContent = n; } }))), '11');
  const tc = btn('tcol', 'Text colour', b => open(b, swatches(b, false))); tc.classList.add('ed-colb2'); tc.style.setProperty('--ed-cur', 'var(--text)');
  const hl = btn('mark', 'Highlight', b => open(b, swatches(b, true))); hl.classList.add('ed-colb2'); hl.style.setProperty('--ed-cur', ED_HI[0][1]);
  const listAs = kind => setBlock((b, el) => { if (b.list === kind) { delete b.list; delete el.dataset.list; } else { b.list = kind; el.dataset.list = kind; } });
  const al = drop('align', 'Align', () => list([['left', 'Left'], ['center', 'Centre'], ['right', 'Right'], ['justify', 'Justify']].map(([v, n]) => ({ t: n, run: () => setBlock((b, el) => { b.align = v; el.style.textAlign = v; }) }))));
  const link = btn('link', 'Link', () => { if (!saved || saved.collapsed) return pbToast('Select the words to link first'); const k = saved.cloneRange(), u = window.prompt('Link to'); if (u && /^(https?:|mailto:)/i.test(u.trim())) { saved = k; cmd('createLink', u.trim()); } else if (u) pbToast('Links start with https:// or mailto:'); });
  const com = btn('comment', 'Comment', () => { const b = [...document.querySelectorAll('#artifactPanel button')].find(x => !bar.contains(x) && /comment/i.test((x.getAttribute('aria-label') || '') + (x.dataset.tip || '') + x.className)); b ? b.click() : pbToast('Open the template from the list to comment on it'); });
  const putField = key => { const el = restore(); if (!el?.__b) return; const s = getSelection(); const r = s.rangeCount && el.contains(s.anchorNode) ? s.getRangeAt(0) : null; const c = chip(key); if (r) { r.deleteContents(); r.insertNode(c); } else el.append(c); keepAll(el); paint(); };
  const ins = drop('plus', 'Insert', () => list([
    { t: 'Field', sub: () => t.fields.length ? t.fields.map(f => ({ t: f.label, run: () => putField(f.key) })) : [{ t: 'Type [Field name] in the template', run: () => {} }] },
    { t: 'Clause library', sub: () => (typeof edSaved === 'function' && edSaved().length ? edSaved().slice(0, 8).map(c => ({ t: c.name, run: () => addBlock({ p: c.text.replace(/\s*\n\s*/g, ' ') }) })) : [{ t: 'No saved clauses yet', run: () => {} }]) },
    null,
    { t: 'Heading', run: () => addBlock({ h: 'New heading' }) },
    { t: 'Paragraph', run: () => addBlock({ p: '' }) },
  ]));
  const lay = drop('layout', 'Layout', () => { const l = t.layout || {}; return list([
    { t: 'Margins', s: l.margins || 'Normal', sub: pick('margins', l.margins || 'Normal', ['Normal', 'Narrow', 'Wide']) },
    { t: 'Columns', s: l.cols || 'One', sub: pick('cols', l.cols || 'One', ['One', 'Two', 'Three']) },
    { t: 'Line spacing', s: l.line || '1.5', sub: pick('line', l.line || '1.5', ['1.0', '1.15', '1.5', '2.0']) },
  ]); });

  bar.append(
    btn('undo', 'Undo', () => { const el = restore(); document.execCommand('undo'); keepAll(el); }), btn('redo', 'Redo', () => { const el = restore(); document.execCommand('redo'); keepAll(el); }), sep(), zm, sep(), st, sz, sep(),
    btn('bold', 'Bold', () => cmd('bold')), btn('italic', 'Italic', () => cmd('italic')), btn('underline', 'Underline', () => cmd('underline')), btn('strike', 'Strikethrough', () => cmd('strikeThrough')), tc, hl, sep(),
    btn('bullets', 'Bulleted list', () => listAs('bullet')), btn('numbers', 'Numbered list', () => listAs('number')), al, sep(), link, com, ins, lay);
  dress();
  return bar;
}
