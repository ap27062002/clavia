/* ==================================================================
   Clavia for Word · the real task pane.

   Served at word-addin.html and named by word-addin/manifest.xml, this
   is the same Playbooks and Ask Clavia panes the editor uses, bound to
   the open Word document through Office.js instead of to our editor:

     blocks     the document's paragraphs, headings first-class
     goTo       selects the clause in Word
     apply      writes the suggestion with Track Changes on
     undo       puts back what the suggestion replaced
     comment    adds a Word comment on the clause
     selection  what is highlighted, for the "Ask about this" chip

   Outside Word (no Office.js) it falls back to a small sample so the
   page can be opened and judged in any browser. Loaded last.
   ================================================================== */

function wordAddinBoot() {
  const inWord = typeof Office !== 'undefined' && typeof Word !== 'undefined';
  const root = document.getElementById('app');
  root.replaceChildren();
  document.body.classList.add('wa');

  const SAMPLE = [
    { t: 'h1', v: '1. Confidentiality' }, { t: 'p', v: 'Each party shall keep the other party’s Confidential Information secret and use it only for the Purpose.' },
    { t: 'h1', v: '2. Term' }, { t: 'p', v: 'This Agreement continues for five years from the Effective Date.' },
    { t: 'h1', v: '3. Governing Law' }, { t: 'p', v: 'This Agreement is governed by the laws of the State of New York.' },
  ];
  let blocks = inWord ? [] : SAMPLE;
  let sel = null;
  const done = {};   // id -> {head, before}
  let seq = 0;

  const run = fn => Word.run(fn).catch(e => { console.warn('Word', e); (typeof pbToast === 'function') && pbToast('Word could not do that: ' + (e.message || e)); });

  /* paragraphs -> blocks (a heading style, or a short numbered line, is a heading) */
  const read = () => !inWord ? Promise.resolve() : run(async ctx => {
    const ps = ctx.document.body.paragraphs; ps.load('items/text,items/styleBuiltIn,items/isListItem');
    await ctx.sync();
    blocks = ps.items.filter(p => p.text.trim()).map(p => {
      const t = p.text.trim(), head = /^Heading/i.test(String(p.styleBuiltIn)) || /^\d+[.)]\s+\S.{0,70}$/.test(t) && !/[.;]$/.test(t);
      return { t: head ? 'h1' : 'p', v: t };
    });
  });

  const find = async (ctx, text) => {
    const r = ctx.document.body.search(String(text).slice(0, 250), { matchCase: true });
    r.load('items'); await ctx.sync(); return r.items[0] || null;
  };
  const para = async (ctx, head) => {
    const h1 = await find(ctx, head); if (!h1) return null;
    const p = h1.paragraphs.getFirst(), nx = p.getNextOrNullObject(); nx.load('isNullObject,text'); await ctx.sync();
    return nx.isNullObject ? p : nx;     // the clause's body is the paragraph under its heading
  };

  const bridge = {
    blocks: () => blocks,
    selection: () => sel,
    goTo: head => inWord && run(async ctx => { const r = await find(ctx, head); if (r) { r.select(); await ctx.sync(); } }),
    only: p => /mutual nda/i.test(p.name),
    apply: (head, text, gap, mode) => {
      const id = 'wa' + (++seq); done[id] = { head };
      inWord && run(async ctx => {
        ctx.document.changeTrackingMode = mode === 'plain' ? Word.ChangeTrackingMode.off : Word.ChangeTrackingMode.trackAll;
        if (gap) { const hd = ctx.document.body.insertParagraph(head, 'End'), bd = ctx.document.body.insertParagraph(text, 'End'); done[id].added = [hd, bd]; await ctx.sync(); await read(); return; }
        const p = await para(ctx, head); if (!p) return;
        p.load('text'); await ctx.sync(); done[id].before = p.text;
        p.insertText(text, 'Replace'); p.select(); if (mode === 'comment') p.getRange().insertComment('Clavia: applied from the playbook.'); await ctx.sync(); await read();
      });
      return id;
    },
    undo: id => { const d = done[id]; inWord && d && d.added && run(async ctx => { d.added.forEach(x => x.delete()); await ctx.sync(); await read(); }); inWord && d && d.before != null && run(async ctx => {
      const p = await para(ctx, d.head); if (!p) return;
      p.insertText(d.before, 'Replace'); await ctx.sync(); await read(); }); },
    replace: pairs => {
      inWord && run(async ctx => {
        ctx.document.changeTrackingMode = Word.ChangeTrackingMode.trackAll;
        for (const [what, to] of pairs) {
          const hits = ctx.document.body.search(String(what).slice(0, 250), { matchCase: true }); hits.load('items'); await ctx.sync();
          hits.items.forEach(x => x.insertText(to, 'Replace')); await ctx.sync();
        }
        await read();
      });
      if (!inWord) pairs.forEach(([what, to]) => blocks.forEach((b, i) => { blocks[i] = { ...b, v: wfSwapText(b.v, what, to) }; }));
      return 'wa' + (++seq);
    },
    /* one paragraph rewritten, found by its present text */
    edit: (old, next) => {
      inWord && run(async ctx => {
        ctx.document.changeTrackingMode = Word.ChangeTrackingMode.trackAll;
        const ps = ctx.document.body.paragraphs; ps.load('items/text'); await ctx.sync();
        const p = ps.items.find(x => x.text.trim() === old.trim()); if (p) { p.insertText(next, 'Replace'); await ctx.sync(); await read(); }
      });
      if (!inWord) blocks = blocks.map(b => b.v === old ? { ...b, v: next } : b);
      return 'wa' + (++seq);
    },
    comment: (head, text) => inWord && run(async ctx => {
      const r = await find(ctx, head); if (!r) return;
      r.insertComment(text || 'Clavia: check this clause against the playbook.'); await ctx.sync(); }),
  };

  /* the request the panes expect: one per document, so the pane remembers its runs */
  const r = { id: 'WORD-DOC', title: 'This document', playbook: null };

  const tp = waTabs(r, bridge);
  const show = () => tp.show('playbooks');

  const shell = () => { root.replaceChildren(tp.el); read().then(() => show()); };

  if (inWord) Office.context.document.addHandlerAsync(Office.EventType.DocumentSelectionChanged, () => run(async ctx => {
    const s = ctx.document.getSelection(); s.load('text'); await ctx.sync();
    const t = s.text.replace(/\s+/g, ' ').trim(); sel = t ? { text: t, clause: null } : null;
  }));

  if (typeof wordSignedIn === 'function' && !wordSignedIn()) root.append(wordSigninPane(shell)); else shell();
}

/* the pane itself: two tabs over the Playbooks and Ask Clavia panes, bound to a bridge */
/* what the agent says to a general question, from this document and its latest reading */
function waAnswerText(bridge, r, text) {
  const clip = (t, n) => { t = String(t || '').replace(/\s+/g, ' ').trim(); return t.length > n ? t.slice(0, n - 1).replace(/[\s,;.]+\S*$/, '') + '\u2026' : t; };
  const S = (typeof RQ_LB !== 'undefined' && RQ_LB[r.id]) || { runs: {} }, run = S.cur && S.runs[S.cur];
  const marks = run && run.done ? run.marks : [];
  const bl = bridge.blocks ? bridge.blocks() : []; const secs = []; let c = null;
  for (const b of bl) { if (b.t === 'h1' && bl.indexOf(b) > 1) { c = { head: b.v.replace(/^\s*\d+[.)]?\s*/, ''), body: '' }; secs.push(c); } else if (c && b.t === 'p') c.body += ' ' + b.v; }
  const first = t => (String(t).replace(/^\s*\d+(\.\d+)*\s*/, '').trim().match(/^.*?[.;](\s|$)/) || [t])[0].trim();
  const wf = /^run workflow:\s*(.+)$/i.exec(text);
  if (wf) return `Started \u201c${wf[1]}\u201d. I will read the document, work through each step and show you what I did; nothing is sent or changed without your say-so.`;
  const mk = marks.filter(m => m.dot === 'bad' || m.dot === 'warn');
  if (/risk|concern|worry|issue|differ|fallback/i.test(text)) return mk.length
    ? `The clauses furthest from our position are ${mk.slice(0, 4).map(m => m.head).join(', ')}. Ask me to redraft any of them.`
    : 'Run the playbook first and I will say where this agreement misses our positions.';
  if (/summar|key|terms|overview/i.test(text)) return secs.length
    ? `This agreement has ${secs.length} sections. ${secs.slice(0, 5).map(x => `${x.head}: ${clip(first(x.body), 120)}`).join(' ')}`
    : 'I could not find any sections in the document yet.';
  return `I am reading ${secs.length} sections${secs.length ? ' (' + secs.map(x => x.head).slice(0, 4).join(', ') + (secs.length > 4 ? '\u2026' : '') + ')' : ''}. Ask about a clause, select text for me to work on, or run a playbook.`;
}

function waTabs(r, bridge, opts = {}) {
  /* plain: inside the app (intake), with the app's own answers and no Actions */
  if (!opts.plain) bridge.answer = text => waAnswerText(bridge, r, text);
  const body = h('div', { class: 'wa-body' }), tabs = h('div', { class: 'wa-tabs', role: 'tablist' });
  const BOOK = '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M3 6c0-.8.6-1.500 1.500-1.500H11v14H4.500C3.600 18.500 3 17.800 3 17z"/><path d="M21 6c0-.8-.6-1.500-1.500-1.500H13v14h6.500c.9 0 1.500-.7 1.500-1.500z"/></svg>';
  const mark = which => { for (const b of tabs.children) b.setAttribute('aria-selected', String(b.dataset.k === which)); };
  const show = which => {
    mark(which); tk && tk.close();
    body.replaceChildren(rqLegalBrain(r, opts.close || (() => {}), which, bridge));
  };
  for (const [k, label] of [['playbooks', 'Playbook'], ['ask', 'Ask Clavia']]) {
    const ic = h('span', { class: 'wa-ti' }); if (k === 'ask' && typeof quillEl === 'function') ic.append(quillEl('static', { cls: 'wa-tq' })); else ic.innerHTML = BOOK;
    tabs.append(h('button', { type: 'button', role: 'tab', 'data-k': k, onclick: () => show(k) }, ic, h('span', {}, label)));
  }
  const tk = !opts.plain && typeof waToolkit === 'function' ? waToolkit(r, bridge, text => { show('ask'); const q = body.querySelector('textarea'); if (q) { q.value = text; q.dispatchEvent(new Event('input', { bubbles: true })); q.focus(); } }, () => show('playbooks'), go => {
    /* a flow carries on in the chat: switch to it (once), and hand back the pane as it is now */
    if (go) { show('ask'); body.firstElementChild.classList.add('wr-in'); }
    const el = body.firstElementChild; return el && el.lb && tabs.querySelector('[data-k=ask]').getAttribute('aria-selected') === 'true' ? el.lb : null;
  }) : null;
  if (tk) tabs.append(h('button', { type: 'button', role: 'tab', 'data-k': 'actions', 'aria-selected': 'false', onclick: () => { tk.open(); mark('actions'); },
    html: '<span class="wa-ti"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="6.500" height="6.500" rx="1.500"/><rect x="13.500" y="4" width="6.500" height="6.500" rx="1.500"/><rect x="4" y="13.500" width="6.500" height="6.500" rx="1.500"/><path d="M16.800 13.500v6.500M13.500 16.800H20"/></svg></span><span>Actions</span>' }));
  /* Actions covers the pane above the tabs, so the tabs stay in reach */
  return { body, tabs, show, el: h('div', { class: 'wa-shell' }, tk ? h('div', { class: 'wa-stage' }, body, tk.el) : body, tabs) };
}
