/* ==================================================================
   Word on the web, as a stage for the add-in (temporary nav item).

   Word's own chrome around a redlined MSA, with the Clavia task pane
   ("Legal Brain") docked on the right and opened from its pane button.
   The pane is the real one (waTabs in word-addin.js); only the bridge
   differs, writing into this page instead of into Word.
   Remove the nav line in app.js and this file to take it away.
   ================================================================== */

const WM_DOC = `
<h1>MASTER SERVICES AGREEMENT</h1>
<p class="sub">DRAFT v3 — Customer comments 28 Oct 2026; Vendor responses 30 Oct 2026</p>
<p data-c="1">This Master Services Agreement (the “<b>Agreement</b>”) is entered into as of <del>October 1, 2026</del><ins>November 15, 2026</ins> (the “<b>Effective Date</b>”) by and between <b>Northwind Cloud Services, Inc.</b>, a Delaware corporation (“<b>Provider</b>”), and <b>Acme Retail Holdings Ltd.</b>, a company incorporated in England and Wales (“<b>Customer</b>”).</p>
<h2>1. Services</h2>
<p>1.1 Provider shall perform the services described in one or more statements of work executed by the parties (each, an “<b>SOW</b>”). Each SOW is incorporated into this Agreement. In the event of a conflict, <del>the SOW</del><ins>this Agreement</ins> shall control <ins>unless the SOW expressly states that it overrides a specific section of this Agreement</ins>.</p>
<p>1.2 Provider shall perform the Services in a <del>commercially reasonable</del><ins>professional and workmanlike</ins> manner, consistent with generally recognised industry standards.</p>
<h2>2. Fees and Payment</h2>
<p>2.1 Customer shall pay the fees set out in each SOW. Provider shall invoice Customer monthly in arrears. Invoices are due within <del>thirty (30)</del><ins>sixty (60)</ins> days of receipt <ins>of a correct and undisputed invoice</ins>.</p>
<p>2.2 Late payments shall bear interest at <del>1.5% per month</del><ins>1.0% per month</ins> or the maximum rate permitted by law, whichever is lower.</p>
<p>2.3 Provider may increase fees <del>at any time upon thirty (30) days’ notice</del><ins>no more than once per contract year, by no more than the lesser of 3% or CPI, upon ninety (90) days’ written notice</ins>.</p>
<h2>3. Term and Termination</h2>
<p class="sel">3.1 This Agreement commences on the Effective Date and continues for <del>three (3)</del><ins>two (2)</ins> years, and thereafter renews automatically for successive one-year terms unless either party gives notice of non-renewal at least <del>thirty (30)</del><ins>ninety (90)</ins> days before the end of the then-current term.</p>
<p><ins>3.2 Customer may terminate this Agreement or any SOW for convenience on sixty (60) days’ written notice, subject to payment for Services performed up to the effective date of termination.</ins></p>
<p>3.3 Either party may terminate this Agreement upon written notice if the other party materially breaches this Agreement and fails to cure the breach within thirty (30) days.</p>
<h2>4. Confidentiality</h2>
<p>4.1 Each party shall hold the other party’s Confidential Information in confidence and use it only to perform or receive the Services.</p>
<h2>5. Governing Law</h2>
<p>5.1 This Agreement is governed by the laws of England and Wales, and the parties submit to the exclusive jurisdiction of its courts.</p>`;

/* strike every live mention of `find` in a paragraph and write `to` after it. A mention may run across bold or inserted spans */
function wmSwap(p, find, to) {
  const live = () => { const w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT), out = []; let n; while ((n = w.nextNode())) if (!n.parentElement.closest('del, ins[data-r]')) out.push(n); return out; };
  for (let guard = 0; guard < 50; guard++) {
    const nodes = live(), text = nodes.map(n => n.data).join(''), at = wfAt(text, find); if (at < 0) return;
    const end = at + find.length; let pos = 0; const hit = [];
    for (const n of nodes) { const a = pos, b = pos + n.length; pos = b; if (b > at && a < end) hit.push({ n, from: Math.max(0, at - a), to: Math.min(n.length, end - a) }); }
    let last = null;
    for (const x of hit) {
      let n = x.n; if (x.to < n.length) n.splitText(x.to); if (x.from) n = n.splitText(x.from);
      const d = document.createElement('del'); n.replaceWith(d); d.append(n); last = d;
    }
    const ins = document.createElement('ins'); ins.dataset.r = ''; ins.textContent = to; last.after(ins);
  }
}

/* sample: the version "we sent" before the other side's markup. It is this document with its
   tracked changes set aside, plus four things that differ and are not tracked */
function wmSent() {
  const d = document.createElement('div'); d.innerHTML = WM_DOC; d.querySelectorAll('ins').forEach(x => x.remove());
  const lines = [...d.children].filter(e => !e.matches('h1, .sub')).map(e => e.textContent.replace(/\s+/g, ' ').trim()).filter(Boolean);
  const text = lines.slice(lines.findIndex(x => /^1\. /.test(x))).join('\n')
    .replace('fails to cure the breach within thirty (30) days', 'fails to cure the breach within sixty (60) days')
    .replace('in confidence and use it', 'in confidence for five (5) years after termination and use it')
    .replace('submit to the exclusive jurisdiction', 'submit to the non-exclusive jurisdiction');
  return text + '\n6. Limitation of Liability\n6.1 Neither party’s aggregate liability under this Agreement shall exceed the fees paid or payable in the twelve (12) months preceding the claim.';
}

function wordMock() {
  const ic = (d, n = 18, sw = 1.5) => `<svg viewBox="0 0 24 24" width="${n}" height="${n}" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const esc = t => String(t).replace(/[<>&]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c]));
  const page = h('div', { class: 'wm-page', contenteditable: 'true', spellcheck: 'false', html: WM_DOC });

  /* the text of a paragraph as it reads now: what was deleted is not there */
  const now = e => { const c = e.cloneNode(true); c.querySelectorAll('del').forEach(d => d.remove()); return c.textContent.replace(/\s+/g, ' ').trim(); };
  const diff = (a, b) => {
    const A = a.split(/(\s+)/).filter(Boolean), B = b.split(/(\s+)/).filter(Boolean), n = A.length, m = B.length;
    const t = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) t[i][j] = A[i] === B[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
    const out = []; let i = 0, j = 0, d = '', ins = '';
    const flush = () => { if (d) out.push(`<del>${esc(d)}</del>`); if (ins) out.push(`<ins>${esc(ins)}</ins>`); d = ins = ''; };
    while (i < n && j < m) { if (A[i] === B[j]) { flush(); out.push(esc(A[i])); i++; j++; } else if (t[i + 1][j] >= t[i][j + 1]) d += A[i++]; else ins += B[j++]; }
    while (i < n) d += A[i++]; while (j < m) ins += B[j++]; flush(); return out.join('');
  };

  /* redaction as it is chosen: bars laid over the words on the page. The text underneath is
     untouched, so nothing else that reads the document sees a difference */
  const redact = list => {
    page.querySelectorAll('.wm-redact').forEach(x => { const p = x.parentNode; x.replaceWith(...x.childNodes); p.normalize(); });
    for (const { find, label, anyCase } of [...list].sort((a, b) => b.find.length - a.find.length)) {
      for (const p of page.querySelectorAll('p, h1, h2')) {
        for (let guard = 0, from = 0; guard < 60; guard++) {
          const w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT), nodes = []; let n; while ((n = w.nextNode())) if (!n.parentElement.closest('del, .wm-redact')) nodes.push(n);
          const text = nodes.map(x => x.data).join(''), at = anyCase ? text.toLowerCase().indexOf(find.toLowerCase(), from) : wfAt(text, find, from); if (at < 0) break;
          const end = at + find.length; let pos = 0, first = true; const hit = [];
          for (const x of nodes) { const a = pos, b = pos + x.length; pos = b; if (b > at && a < end) hit.push({ n: x, from: Math.max(0, at - a), to: Math.min(x.length, end - a) }); }
          for (const x of hit) {
            let node = x.n; if (x.to < node.length) node.splitText(x.to); if (x.from) node = node.splitText(x.from);
            const s = document.createElement('span'); s.className = 'wm-redact'; if (first) s.dataset.l = label; first = false; node.replaceWith(s); s.append(node);
          }
          from = at;   /* what is now barred has left the walk, so look again from here */
        }
      }
    }
  };

  /* the bridge: what Office.js is to the real add-in */
  let sel = null, seq = 0; const done = {};
  document.addEventListener('selectionchange', () => {
    const s = getSelection(); if (!s.rangeCount || s.isCollapsed || !page.contains(s.anchorNode)) return;
    const t = s.toString().replace(/\s+/g, ' ').trim(); if (!t) return;
    let n = s.anchorNode; n = n.nodeType === 3 ? n.parentNode : n; while (n && n.parentNode !== page) n = n.parentNode;
    let hd = n; while (hd && hd.tagName !== 'H2') hd = hd.previousElementSibling;
    sel = { text: t, clause: hd ? hd.textContent : null };
  });
  const clean = x => String(x).toLowerCase().replace(/^\s*\d+[.)]?\s*/, '');
  const headEl = head => [...page.querySelectorAll('h2')].find(x => clean(x.textContent).includes(clean(head)) || clean(head).includes(clean(x.textContent)));
  const bodyOf = head => { const e = headEl(head); return e && e.nextElementSibling; };
  const bridge = {
    only: p => /mutual nda/i.test(p.name),
    blocks: () => [...page.children].map(e => ({ t: e.tagName === 'H2' || e.tagName === 'H1' ? 'h1' : 'p', v: now(e) })),
    selection: () => sel,
    goTo: head => { const e = headEl(head); if (!e) return; e.scrollIntoView({ block: 'center', behavior: 'smooth' }); e.classList.add('wm-flash'); setTimeout(() => e.classList.remove('wm-flash'), 1400); },
    apply: (head, text, gap, mode) => {
      const id = 'wm' + (++seq);
      if (gap || !bodyOf(head)) {                       /* a clause the document lacks: added at the end */
        const hd = h('h2', {}, h('ins', {}, head)), pp = h('p', {}); pp.innerHTML = `<ins>${esc(text)}</ins>`; page.append(hd, pp);
        done[id] = { added: [hd, pp] }; pp.scrollIntoView({ block: 'center', behavior: 'smooth' }); return id;
      }
      const p = bodyOf(head); done[id] = { p, before: p.innerHTML };
      p.innerHTML = mode === 'plain' ? esc(text) : diff(now(p), text);
      if (mode === 'comment') { p.dataset.note = 'Clavia applied the playbook wording here.'; p.classList.add('wm-noted'); }
      p.scrollIntoView({ block: 'center', behavior: 'smooth' }); return id;
    },
    undo: id => { const d = done[id]; if (!d) return; if (d.changed) d.changed.forEach(x => { x.p.innerHTML = x.before; }); else if (d.added) d.added.forEach(x => x.remove()); else { d.p.innerHTML = d.before; d.p.classList.remove('wm-noted'); } },
    canUndoReplace: true,
    redact,
    /* redaction made for good: the words leave the page, struck-through earlier wording included */
    redactApply: list => {
      redact([]); const id = 'wm' + (++seq); done[id] = { p: page, before: page.innerHTML };
      redact(list);
      page.querySelectorAll('.wm-redact').forEach(x => { if (!x.dataset.l) return x.remove(); x.className = 'wm-redacted'; x.textContent = x.dataset.l; delete x.dataset.l; });
      for (const d of page.querySelectorAll('del')) { const w = document.createTreeWalker(d, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) for (const { find, label } of list) n.data = n.data.split(find).join(label); }
      return id;
    },
    /* every live mention of each [find, with] pair, as a tracked change */
    replace: pairs => {
      const id = 'wm' + (++seq), changed = [];
      for (const p of page.querySelectorAll('h1, h2, p')) {
        const before = p.innerHTML;
        for (const [find, to] of pairs) wmSwap(p, find, to);
        if (p.innerHTML !== before) changed.push({ p, before });
      }
      done[id] = { changed }; return id;
    },
    changes: () => [...page.querySelectorAll('p')].filter(p => p.querySelector('ins, del')).map(p => {
      let hd = p; while (hd && hd.tagName !== 'H2') hd = hd.previousElementSibling;
      const join = q => [...p.querySelectorAll(q)].map(x => x.textContent.trim()).filter(Boolean).join(' … ');
      const was = p.cloneNode(true); was.querySelectorAll('ins').forEach(x => x.remove());
      return { head: hd ? hd.textContent : 'Preamble', ins: join('ins'), del: join('del'), was: was.textContent.replace(/\s+/g, ' ').trim(), now: now(p) };
    }),
    edit: (old, next) => {
      const id = 'wm' + (++seq), p = [...page.querySelectorAll('p')].find(x => now(x) === old.replace(/\s+/g, ' ').trim());
      if (p) { done[id] = { p, before: p.innerHTML }; p.innerHTML = diff(now(p), next); p.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
      return id;
    },
    /* words swapped inside one paragraph, leaving the tracked changes already in it */
    swap: (para, find, to) => {
      const id = 'wm' + (++seq), p = [...page.querySelectorAll('p')].find(x => now(x) === para);
      if (!p) return null;
      done[id] = { changed: [{ p, before: p.innerHTML }] }; wmSwap(p, find, to); p.scrollIntoView({ block: 'center', behavior: 'smooth' }); return id;
    },
    insertAfter: (para, text) => {
      const id = 'wm' + (++seq), p = [...page.querySelectorAll('p')].find(x => now(x) === para);
      if (!p) return null;
      const next = h('p', { html: `<ins>${esc(text)}</ins>` }); p.after(next); done[id] = { added: [next] }; next.scrollIntoView({ block: 'center', behavior: 'smooth' }); return id;
    },
    repoFiles: () => [{ name: 'Dummy MSA v2 as sent.docx', meta: 'Acme Retail Holdings Ltd. · MSA · sample', text: wmSent }],
    comment: (head, text) => { const e = bodyOf(head) || headEl(head); if (!e) return; e.dataset.note = text || 'Clavia: check this clause against the playbook.'; e.classList.add('wm-noted'); },
    commentOn: (para, text) => { const e = [...page.querySelectorAll('p')].find(x => now(x) === para); if (!e) return; e.dataset.note = e.dataset.note ? `${e.dataset.note}  ·  ${text}` : text; e.classList.add('wm-noted'); e.scrollIntoView({ block: 'center', behavior: 'smooth' }); },
  };

  const tp = waTabs({ id: 'WORD-MOCK', title: 'Dummy_MSA_Redlined', playbook: null }, bridge);
  tp.show('playbooks');
  const pane = h('aside', { class: 'wm-pane' },
    h('div', { class: 'wm-ph' }, h('b', {}, 'Legal Brain'), h('span', { class: 'wm-grow' }),
      h('button', { type: 'button', 'aria-label': 'More options', html: ic('<circle cx="5" cy="12" r="1.200" fill="currentColor"/><circle cx="12" cy="12" r="1.200" fill="currentColor"/><circle cx="19" cy="12" r="1.200" fill="currentColor"/>', 18, 1) }),
      h('button', { type: 'button', 'aria-label': 'Close', onclick: () => win.classList.remove('wm-open'), html: ic('<path d="M6 6l12 12M18 6 6 18"/>', 18, 1.400) })),
    tp.el);

  const chev = ic('<path d="m7 10 5 5 5-5"/>', 12, 1.800);
  const ib = (d, label, extra = '') => h('button', { class: 'wm-i ' + extra, type: 'button', 'aria-label': label, html: ic(d, 18, 1.400) });
  const sel2 = (t, w) => h('span', { class: 'wm-sel', style: w ? `width:${w}px` : '' }, h('span', {}, t), h('span', { html: chev }));
  const menu = ['File', 'Home', 'Insert', 'Layout', 'References', 'Review', 'View', 'Help'];
  const pill = (d, t, cls = '') => h('button', { class: 'wm-pill ' + cls, type: 'button', html: (d ? ic(d, 15, 1.500) : '') + `<span>${t}</span>` });
  const quillBtn = h('button', { class: 'wm-i wm-lbbtn', type: 'button', 'aria-label': 'Legal Brain', 'data-tip': 'Legal Brain', onclick: () => win.classList.toggle('wm-open') },
    typeof quillEl === 'function' ? quillEl('static', { cls: 'wm-q' }) : h('span'));

  const win = h('div', { class: 'wm wm-open' },
    h('div', { class: 'wm-top' },
      h('span', { class: 'wm-waffle', html: ic('<g fill="currentColor" stroke="none">' + [5, 12, 19].flatMap(y => [5, 12, 19].map(x => `<circle cx="${x}" cy="${y}" r="1.400"/>`)).join('') + '</g>', 20) }),
      h('span', { class: 'wm-logo' }, 'W'), h('span', { class: 'wm-doc' }, 'Dummy_MSA_Redlined (1)'),
      h('span', { class: 'wm-rm', html: ic('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13 7 4 4"/>', 14, 1.400) + '<span>Review Mode</span>' }),
      h('span', { class: 'wm-search', html: ic('<circle cx="11" cy="11" r="6"/><path d="m20 20-4.500-4.500"/>', 16, 1.500) + '<span>Search for tools, help, and more (Option + Q)</span>' }),
      h('span', { class: 'wm-grow' }), h('span', { class: 'wm-gear', html: ic('<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.100 2.100M16.300 16.300l2.100 2.100M18.400 5.600l-2.100 2.100M7.700 16.300l-2.100 2.100"/>', 18, 1.300) }), h('span', { class: 'wm-av' }, 'AA')),
    h('div', { class: 'wm-menu' }, ...menu.map(t => h('button', { type: 'button', class: t === 'Home' ? 'on' : '' }, t)), h('span', { class: 'wm-grow' }),
      pill('<path d="M5 6h14v10H10l-4 3.500V16H5z"/>', 'Comments'), pill('<path d="M4 12h5l2-5 3 10 2-5h4"/>', 'Catch up'),
      pill('<path d="M4 20h4L19 9l-4-4L4 16z"/>', 'Reviewing ⌄', 'blue'), pill('<circle cx="9" cy="9" r="3"/><path d="M3 19c0-3 3-5 6-5s6 2 6 5"/><path d="M16 6a3 3 0 0 1 0 6"/>', 'Share ⌄', 'blue')),
    h('div', { class: 'wm-ribbon' },
      ib('<path d="M9 7 4.500 11.500 9 16"/><path d="M5 11.500h9a5 5 0 0 1 0 5"/>', 'Undo'), ib('<rect x="6" y="4.500" width="12" height="16" rx="2"/><path d="M9 4.500h6v3H9z"/>', 'Paste'), ib('<path d="M5 5h10v5H5z"/><path d="M15 7.500h4v6h-7v3"/>', 'Format painter'),
      sel2('Calibri', 118), sel2('11', 40), ib('<path d="M4 18 9 6l5 12M6 14h6"/>', 'Increase'), ib('<path d="M4 18 9 6l5 12M6 14h6"/>', 'Decrease'),
      h('button', { class: 'wm-i', html: '<b>B</b>' }), h('button', { class: 'wm-i', html: '<i>I</i>' }), h('button', { class: 'wm-i', html: '<u>U</u>' }),
      ib('<path d="M5 19h14"/><path d="m8 15 8-8 3 3-8 8H8z"/>', 'Highlight'), ib('<path d="M6 17 12 5l6 12M8 13h8"/><path d="M5 20h14" stroke="#C0392B"/>', 'Font colour'), ib('<circle cx="5" cy="12" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/><circle cx="19" cy="12" r="1" fill="currentColor"/>', 'More'),
      ib('<path d="M9 7h11M9 12h11M9 17h11"/><circle cx="4.500" cy="7" r="1"/><circle cx="4.500" cy="12" r="1"/><circle cx="4.500" cy="17" r="1"/>', 'Bullets'), ib('<path d="M10 7h10M10 12h10M10 17h10M4 6h2v4M4 14h3l-3 4h3"/>', 'Numbering'),
      ib('<path d="M4 7h16M4 12h10M4 17h16"/>', 'Align'), ib('<rect x="5" y="5" width="14" height="14"/><path d="M5 12h14M12 5v14"/>', 'Borders'), ib('<path d="m5 13 7-8 7 8-7 6z"/>', 'Shading'),
      h('span', { class: 'wm-style' }, h('span', {}, 'Normal'), h('span', { html: chev })),
      h('button', { class: 'wm-b', type: 'button', html: ic('<circle cx="11" cy="11" r="6"/><path d="m20 20-4.500-4.500"/>', 17, 1.500) + '<span>Find</span>' }),
      h('button', { class: 'wm-b', type: 'button', html: ic('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', 17, 1.400) + '<span>Dictate</span>' }),
      h('button', { class: 'wm-b', type: 'button', html: ic('<path d="M4 20h4L19 9l-4-4L4 16z"/>', 17, 1.500) + '<span>Editor</span>' }),
      quillBtn),
    h('div', { class: 'wm-main' }, h('div', { class: 'wm-canvas' }, h('span', { class: 'wm-nav', html: ic('<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M10 5v14"/>', 18, 1.400) }), h('div', { class: 'wm-sheet' }, page,
      h('div', { class: 'wm-cm' }, h('span', { class: 'wm-av wm-av-l' }, 'AA'), h('div', {}, h('b', {}, 'Apoorva Ankit'), h('small', {}, 'December 3, 2026 at 3:13 AM')), h('p', {}, 'nb')))), pane),
    h('div', { class: 'wm-status' }, h('span', {}, 'Page 1 of 3'), h('span', {}, '41 of 695 words'), h('span', {}, 'English (U.S.)'), h('span', {}, 'Text Predictions: Off'), h('span', {}, 'Editor Suggestions: Showing'), h('span', { class: 'wm-grow' }),
      h('span', { class: 'wm-zoom' }, '−', h('i'), '+'), h('span', {}, '100%'), h('span', {}, 'Fit'), h('span', {}, 'Give Feedback to Microsoft')));
  return h('div', { class: 'wm-host' }, win);
}
register('word', wordMock);
