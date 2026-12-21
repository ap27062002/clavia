/* ==================================================================
   Clavia for Word · "Redline against a document", end to end.

   Pressing the action does not open another form: the pane moves to
   Ask Clavia and the work happens as a conversation. Clavia asks which
   kind of redline, what to measure against and how far to go, shows its
   steps, answers with the differences as a card that marks up the open
   document, and takes follow-ups typed or tapped. Comparison is by
   rules over the text; the signed agreements are samples.
   Loaded after word-umbrella.js.
   ================================================================== */

const WR_VARIANTS = [
  { id: 'signed', short: 'Signed', name: 'Against an agreement we signed', d: 'The signed one is our position, clause by clause' },
  { id: 'std', short: 'Standard', name: 'Against our standard or a template', d: 'Where this draft leaves our own paper' },
  { id: 'versions', short: 'Versions', name: 'Between two versions', d: 'What moved. Nothing is marked up unless you ask' },
  { id: 'batch', short: 'Several drafts', name: 'Several drafts against one agreement', d: 'One yardstick, the furthest draft first' },
];

/* ── sample paper to measure against ─────────────────────────────── */
const wrS = (head, ...paras) => ({ head, paras });
const WR_ACME = [
  wrS('1. Services', '1.1 Provider shall perform the services described in one or more statements of work executed by the parties (each, an “SOW”). Each SOW is incorporated into this Agreement. In the event of a conflict, this Agreement shall control.', '1.2 Provider shall perform the Services in a professional and workmanlike manner, consistent with generally recognised industry standards.'),
  wrS('2. Fees and Payment', '2.1 Customer shall pay the fees set out in each SOW. Provider shall invoice Customer monthly in arrears. Invoices are due within forty-five (45) days of receipt of a correct and undisputed invoice.', '2.2 Late payments shall bear interest at 1.0% per month or the maximum rate permitted by law, whichever is lower.', '2.3 Provider may increase fees no more than once per contract year, by no more than the lesser of 3% or CPI, upon ninety (90) days’ written notice.'),
  wrS('3. Term and Termination', '3.1 This Agreement commences on the Effective Date and continues for two (2) years, and thereafter renews automatically for successive one-year terms unless either party gives notice of non-renewal at least sixty (60) days before the end of the then-current term.', '3.2 Customer may terminate this Agreement or any SOW for convenience on thirty (30) days’ written notice, subject to payment for Services performed up to the effective date of termination.', '3.3 Either party may terminate this Agreement upon written notice if the other party materially breaches this Agreement and fails to cure the breach within thirty (30) days.'),
  wrS('4. Confidentiality', '4.1 Each party shall hold the other party’s Confidential Information in confidence for five (5) years after termination and use it only to perform or receive the Services.'),
  wrS('5. Governing Law', '5.1 This Agreement is governed by the laws of England and Wales, and the parties submit to the non-exclusive jurisdiction of its courts.'),
  wrS('6. Limitation of Liability', '6.1 Neither party’s aggregate liability under this Agreement shall exceed the fees paid or payable in the twelve (12) months preceding the claim.'),
];
const wrVary = (base, pairs) => base.map(s => ({ head: s.head, paras: s.paras.map(p => pairs.reduce((x, [a, b]) => x.replace(a, b), p)) }));
const WR_SIGNED = [
  { id: 'acme', name: 'Acme Corporation MSA (signed 2024)', where: 'Repository', secs: WR_ACME },
  { id: 'nw', name: 'Northwind MSA (signed 2023)', where: 'SharePoint sample', secs: wrVary(WR_ACME, [['forty-five (45) days', 'thirty (30) days'], ['1.0% per month', '1.5% per month'], ['England and Wales', 'the State of New York'], ['five (5) years', 'three (3) years']]) },
];
const WR_DRAFTS = [
  { id: 'nwd', name: 'Northwind Master Services Agreement.docx', secs: wrVary(WR_ACME, [['forty-five (45) days', 'ninety (90) days'], ['1.0% per month', '0.5% per month'], ['non-exclusive jurisdiction', 'exclusive jurisdiction'], ['twelve (12) months', 'three (3) months']]) },
  { id: 'orion', name: 'Orion Logistics Master Services Agreement', secs: wrVary(WR_ACME, [['sixty (60) days before', 'ninety (90) days before']]) },
];

/* ── comparing ───────────────────────────────────────────────────── */
const wrNorm = s => String(s).replace(/\s+/g, ' ').trim();
const wrNo = p => (/^(\d+\.\d+)\s/.exec(p) || [])[1];
const wrBag = s => new Set(String(s).toLowerCase().match(/[a-z]{4,}/g) || []);
const wrLike = (a, b) => { const A = wrBag(a), B = wrBag(b); let n = 0; A.forEach(w => B.has(w) && n++); return n / (A.size + B.size - n || 1); };
const wrFigures = s => (String(s).replace(/^\d+\.\d+\s/, '').match(/\d+(?:\.\d+)?%?/g) || []);
function wrWeigh(row) {
  const a = wrFigures(row.mine || ''), b = wrFigures(row.theirs || '');
  const gone = a.filter(x => !b.includes(x)), came = b.filter(x => !a.includes(x));
  const heavy = /liabil|indemn|terminat|governing|jurisdiction|renew|interest|payment/i.test(row.head);
  row.material = row.kind !== 'Changed' || gone.length + came.length > 0 || heavy;
  row.why = row.kind === 'Missing' ? 'This draft has nothing like it.' : row.kind === 'Extra' ? 'Only this draft says it.'
    : gone.length || came.length ? `The figure moves: ${came.join(', ') || 'none'} there, ${gone.join(', ') || 'none'} here.` : 'The wording differs.';
  return row;
}
/* mine: this draft. theirs: what it is measured against */
function wrCompare(mine, theirs) {
  const rows = [], used = new Set();
  for (const y of theirs) {
    const s = mine.find(x => wrNorm(x.head).replace(/^[\d.]+\s*/, '').toLowerCase() === wrNorm(y.head).replace(/^[\d.]+\s*/, '').toLowerCase()) || mine.find(x => wuSame(x.head, y.head));
    if (!s) { rows.push({ head: y.head, kind: 'Missing', theirs: y.paras.join(' ') }); continue; }
    for (const p of y.paras) {
      const free = s.paras.filter(x => !used.has(x));
      let hit = free.find(x => wrNo(p) && wrNo(x) === wrNo(p));
      if (!hit) { const best = free.map(x => [wrLike(x, p), x]).sort((a, b) => b[0] - a[0])[0]; if (best && best[0] > .3) hit = best[1]; }
      if (!hit) { rows.push({ head: s.raw || s.head, kind: 'Missing', theirs: p }); continue; }
      used.add(hit);
      if (wrNorm(hit) !== wrNorm(p)) rows.push({ head: s.raw || s.head, kind: 'Changed', mine: hit, theirs: p });
    }
    s.paras.filter(x => !used.has(x)).forEach(x => { used.add(x); rows.push({ head: s.raw || s.head, kind: 'Extra', mine: x }); });
  }
  return rows.map(wrWeigh).sort((a, b) => b.material - a.material);
}

/* this document with what moved since the earlier one marked in it: removed words struck
   through, new words underlined */
function wrMarked(blocks, rows, unmarked = () => false) {
  const del = x => x ? `<del style="color:#b0503c;text-decoration:line-through">${wtEsc(x)}</del>` : '';
  const ins = x => x ? `<ins style="color:#2f6b47;text-decoration:underline">${wtEsc(x)}</ins>` : '';
  const diff = (was, now) => {
    const a = was.split(/\s+/).filter(Boolean), b = now.split(/\s+/).filter(Boolean);
    let i = 0; while (i < a.length && i < b.length && a[i] === b[i]) i++;
    let j = 0; while (j < a.length - i && j < b.length - i && a[a.length - 1 - j] === b[b.length - 1 - j]) j++;
    return [wtEsc(b.slice(0, i).join(' ')), del(a.slice(i, a.length - j).join(' ')), ins(b.slice(i, b.length - j).join(' ')), wtEsc(b.slice(b.length - j).join(' '))].filter(Boolean).join(' ');
  };
  const left = new Set(rows), out = []; let head = null;
  const take = test => { const r = [...left].find(test); if (r) left.delete(r); return r; };
  /* what was removed from a clause goes back in at the end of it, struck through */
  const flag = r => unmarked(r) ? ' <i style="color:#8a8a86">[made without tracking]</i>' : '';
  const close = () => { let r; while (head && (r = take(x => x.kind === 'Missing' && x.head === head))) out.push(`<p>${del(r.theirs)}${flag(r)}</p>`); };
  blocks.forEach(b => {
    if (!b.v) return;
    if (b.t === 'h1') { close(); head = b.v; return out.push(`<h2>${wtEsc(b.v)}</h2>`); }
    const r = take(x => x.mine === b.v);
    out.push(`<p>${!r ? wtEsc(b.v) : (r.kind === 'Extra' ? ins(b.v) : diff(r.theirs, b.v)) + flag(r)}</p>`);
  });
  close();
  /* clauses this document no longer has at all */
  left.forEach(r => { if (r.kind === 'Missing') out.push(`<h2>${del(r.head)}</h2><p>${del(r.theirs)}${flag(r)}</p>`); });
  return out.join('');
}

/* ── the conversation ────────────────────────────────────────────── */
function wrSession(bridge, chat) {
  /* chat() is the Ask Clavia pane as it is now: tabs rebuild it, the thread stays */
  const live = () => chat(false);
  const S = chat(true).S;
  const paint = () => { const p = live(); p && p.paint(); };
  const toNewest = () => { const th = document.querySelector('.lb-thread'), last = th && [...th.querySelectorAll('.lb-bot')].pop(); if (last) th.scrollTop += last.getBoundingClientRect().top - th.getBoundingClientRect().top - 8; };
  const me = text => S.thread.push({ who: 'me', text });
  /* the working is the main chat's trace: each step spins, ticks, shows what came back,
     and the whole of it folds behind one line once the answer lands */
  const asStep = x => typeof x !== 'string' ? { ...x } : { source: /^(read|open|fetch)/i.test(x) ? 'agreement' : /^(wr|draft)/i.test(x) ? 'doc' : /^(applied|marked)/i.test(x) ? 'edit' : 'think', query: x };
  const bot = (text, card, steps = [], after) => {
    const plan = steps.map(asStep);
    const m = { who: 'bot', flow: true, steps: [], trace: [], text, pending: plan.length > 0 };
    if (card) { let el; m.card = () => el || (el = card(m)); }
    S.thread.push(m); paint();
    let i = 0;
    const done = () => { m.pending = false; if (!m.touched) m.traceOpen = false; paint(); toNewest(); after && after(m); };
    if (!plan.length) { toNewest(); return m; }
    const tick = () => {
      if (!S.thread.includes(m)) return;
      const last = m.trace[m.trace.length - 1]; if (last) last.running = false;
      if (i < plan.length) { const st = plan[i++]; st.running = true; m.trace.push(st); paint(); return setTimeout(tick, st.ms || 700); }
      done();
    };
    tick(); return m;
  };
  /* a question is the main chat's clarifying card: numbered rows, docked above the box.
     Answered, it leaves the dock and one line stays in the thread */
  const ask = (text, options, extra, free) => {
    const cut = text.indexOf('?') + 1, title = cut ? text.slice(0, cut) : text; let body = text.slice(title.length).trim();
    const run = /^(\d+ of \d+)\.\s*/.exec(body); if (run) body = body.slice(run[0].length);
    const m = { who: 'bot', flow: true, steps: [], text: '', pending: false };
    let el;
    const close = () => removeEventListener('keydown', onKey, true);
    const pick = (label, fn) => { if (m.answered || m.stopped) return; m.answered = label; close(); fn(); paint(); };
    const choose = i => pick(options[i].label || options[i].name, options[i].run);
    const stop = () => { m.stopped = true; close(); paint(); };
    /* 1-9 answers and Escape leaves, while the card is on screen and nothing is being typed */
    const onKey = e => {
      if (!el || !el.offsetParent || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target; if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      const n = Number(e.key);
      if (n >= 1 && n <= options.length) { e.preventDefault(); e.stopPropagation(); choose(n - 1); }
      else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); stop(); }
    };
    m.q = () => el || (el = h('div', { class: 'agb-q rd-card rd-ask wr-ask', role: 'group', 'aria-label': title },
      h('div', { class: 'agb-q-top' }, h('b', {}, title), run ? h('span', { class: 'rd-ask-n' }, run[1]) : null, h('button', { class: 'rd-ask-x', type: 'button', 'aria-label': 'Stop', onclick: stop }, '✕')),
      body ? h('p', { class: 'rd-card-b' }, body) : null,
      h('div', { class: 'rd-rows' }, ...options.map((o, i) => h('button', { class: 'rd-row', type: 'button', onclick: () => choose(i) },
        h('span', { class: 'rd-row-h' }, h('kbd', { class: 'rd-row-k', 'aria-hidden': 'true' }, String(i + 1)), h('span', { class: 'rd-row-l' }, o.name)),
        o.d ? h('span', { class: 'rd-row-n' }, o.d) : null))),
      extra ? extra(pick) : null));
    m.card = () => h('div', { class: 'wr-ans' }, h('span', { class: 'wr-ans-q' }, title), h('span', { class: 'wr-ans-a' }, m.answered || 'Not answered'));
    /* typing the number or the name answers it too */
    m.typed = text => { const t = text.trim().toLowerCase(), i = !free && /^[1-9]$/.test(t) ? Number(t) - 1 : options.findIndex(o => o.name.toLowerCase() === t);   /* where an answer may be typed, a number is that answer */ if (options[i]) { choose(i); return true; } if (!free || !text.trim()) return false; pick(text.trim(), () => free(text.trim())); return true; };
    addEventListener('keydown', onKey, true);
    S.thread.push(m); paint();
    return m;
  };
  const upload = (label, onRead, many) => pick => {
    const note = h('p', { class: 'wr-note' });
    const input = h('input', { type: 'file', accept: '.docx,.txt,.md', multiple: !!many, onchange: async () => {
      const got = [];
      for (const f of input.files) {
        let text = null; try { text = /\.docx$/i.test(f.name) ? await tpDocxText(f) : await f.text(); } catch (e) { console.warn(e); }
        const secs = wuSections(text || '').filter(s => s.paras.length);
        if (secs.length) got.push({ id: f.name, name: f.name, where: 'Your computer', secs }); else note.textContent = `I could not find numbered clauses in ${f.name}.`;
      }
      if (got.length) pick(got.map(g => g.name).join(', '), () => onRead(many ? got : got[0]));
    } });
    return h('div', {}, h('label', { class: 'wr-up' }, h('span', {}, label), input), note);
  };

  const start = () => {
    S.flow = follow; S.foot = null; S.variant = null;
    ask('Which kind of redline is it?', WR_VARIANTS.map(v => ({ name: v.name, d: v.d, run: () => variant(v.id) })));
  };
  const variant = id => {
    S.variant = id; S.wr = null;
    const asOption = (y, then) => ({ name: y.name, d: y.where, run: () => then(y) });
    if (id === 'signed') return ask('Which signed agreement is the yardstick? Its wording is treated as our position.', WR_SIGNED.map(y => asOption(y, redline)), upload('Or upload the signed one (Word or text)', redline));
    if (id === 'std') {
      const std = { name: 'Clavia standard MSA v4', where: 'Our standard', secs: Object.entries(WT_STD).map(([k, v]) => ({ head: k, paras: v.split(/(?<=\.)\s+(?=\d+\.\d+ )/) })) };
      const tpls = tpTemplates().filter(t => t.status === 'live' && /agreement|nda/i.test(t.name)).slice(0, 3).map(t => {
        const secs = []; let cur = null;
        for (const b of t.body) { if (b.h !== undefined) { cur = { head: b.h, paras: [] }; secs.push(cur); } else if (cur) cur.paras.push(b.p.replace(/\{\{([a-z0-9_]+)\}\}/gi, (_, k) => `[${t.fields.find(f => f.key === k)?.label || k}]`)); }
        return { name: t.name, where: 'Template', secs: secs.filter(s => s.paras.length) };
      });
      return ask('Measure it against what?', [std, ...tpls].map(y => asOption(y, redline)));
    }
    if (id === 'versions') {
      const ch = bridge.changes ? bridge.changes().filter(x => x.was !== undefined) : [];
      const opts = [];
      if (ch.length) opts.push({ name: 'This document, before its tracked changes', d: `${ch.length} paragraphs carry changes`, run: () => versions({ name: 'the text before the tracked changes' }, ch.map(x => wrWeigh({ head: x.head, kind: 'Changed', mine: x.now, theirs: x.was }))) });
      const v2 = { name: 'v2, the version we sent', where: 'Repository sample', secs: WR_ACME };
      opts.push({ name: v2.name, d: v2.where, run: () => versions(v2) });
      return ask('Which earlier version should I set beside this one?', opts, upload('Or upload the earlier version', versions));
    }
    return ask('Which signed agreement should all the drafts be measured against?', WR_SIGNED.map(y => asOption(y, drafts)), upload('Or upload the signed one', drafts));
  };
  /* the same flow as drafting: each difference is asked about, one at a time, and only what
     the person chose comes back as changes */
  const walk = (rows, yard) => {
    const picks = [];
    const done = () => {
      if (!picks.length) return bot('You kept this draft as it reads, so there is nothing to change.');
      bot(`Here ${picks.length === 1 ? 'is your change' : `are your ${picks.length} changes`}. Accept to redline ${picks.length === 1 ? 'it' : 'them'} into the document as tracked changes.`,
        m => results(m, picks, yard, true), [{ source: 'edit', query: 'Drafted your choices', count: `${picks.length} change${picks.length === 1 ? '' : 's'}`, ms: 900, rows: picks.map(r => ({ title: r.head, meta: r.kind })) }]);
    };
    const next = i => {
      const r = rows[i]; if (!r) return done();
      const p = wcParts(r.mine || '', r.theirs || ''), quote = x => x ? `“${wtClip(x, 110)}”` : 'nothing';
      const go = take => { if (take) picks.push(take); next(i + 1); };
      const them = yard.name.replace(/\s*\(.*\)$/, '');
      const say = r.kind === 'Missing' ? `${them} has a clause this draft does not: ${quote(r.theirs)}.`
        : r.kind === 'Extra' ? `Only this draft has: ${quote(r.mine)}.`
        : `This draft says ${quote(p.del)}; ${them} says ${quote(p.ins)}.`;
      const options = r.kind === 'Missing' ? [{ name: 'Leave it out', d: 'This draft stays as it is', run: () => go() }, { name: 'Add the clause', d: wtClip(r.theirs, 90), run: () => go(r) }]
        : r.kind === 'Extra' ? [{ name: 'Keep it', d: 'This draft stays as it is', run: () => go() }, { name: 'Strike it out', run: () => go(r) }]
        : [{ name: 'Keep this draft', d: wtClip(p.del || r.mine, 90), run: () => go() }, { name: 'Take the standard wording', d: wtClip(p.ins || r.theirs, 90), run: () => go(r) }];
      if (rows.length - i > 1) options.push({ name: 'Keep the rest and draft', d: picks.length ? `${picks.length} change${picks.length === 1 ? '' : 's'} so far` : 'No changes so far', run: done });
      /* an answer of the person's own goes where the two part ways */
      const own = text => go({ ...r, theirs: r.kind === 'Missing' ? text : p.del ? r.mine.replace(p.del, text) : (r.theirs || '').replace(p.ins, text), kind: r.kind === 'Extra' ? 'Changed' : r.kind });
      ask(`${r.head.replace(/^[\d.]+\s*/, '')}? ${i + 1} of ${rows.length}. ${say} Pick one or type your own below.`, options, null, own);
    };
    next(0);
  };
  const redline = (yard, note = '', unread = []) => {
    const d = wtDoc(bridge), all = wrCompare(d.secs, yard.secs);
    /* a note naming clauses narrows what is asked about to those */
    const wanted = note ? all.filter(r => wuWords(r.head).some(x => note.toLowerCase().includes(x.slice(0, 5)))) : [], rows = wanted.length ? wanted : all;
    const aside = `${wanted.length ? ` Because of your note, I will ask only about ${[...new Set(wanted.map(r => r.head.replace(/^[\d.]+\s*/, '')))].join(', ')}.` : note && all.length ? ' Your note names no clause that differs, so I will ask about all of them.' : ''}${unread.length ? ` I could not read ${unread.join(', ')}.` : ''}`;
    if (rows.length && yard.secs.length && !yard.secs.some(x => d.secs.some(y => wuSame(x.head, y.head)))) return bot(`${yard.name} has no clause headings in common with this document, so nothing is compared.`);
    rows.forEach(r => { r.on = false; });
    S.wr = { yard, rows };
    const heavy = rows.filter(r => r.material).length;
    bot(rows.length ? `${rows.length} difference${rows.length === 1 ? '' : 's'} between this draft and ${yard.name}; ${heavy} of them matter. I will ask about each, then draft your choices.${aside}` : `This draft already matches ${yard.name}.${aside}`,
      null,
      [{ source: 'agreement', query: `Opened ${yard.name}`, count: `${yard.secs.length} clauses`, rows: yard.secs.map(s => ({ title: s.head })) },
       { source: 'agreement', query: 'Read this document clause by clause', count: `${d.secs.length} clauses`, rows: d.secs.map(s => ({ title: s.raw })) },
       { source: 'think', query: 'Matched clause to clause', count: `${rows.length} differ`, rows: rows.map(r => ({ title: r.head, meta: r.kind })) },
       { source: 'think', query: 'Weighed figures, liability, term, payment and law', count: `${heavy} matter`, rows: rows.filter(r => r.material).map(r => ({ title: r.head, meta: r.why })) }],
      rows.length ? () => walk(rows, yard) : null);
  };
  /* a comparison: what moved from the earlier version to this document, returned as a Word
     file. Whatever moved without being tracked is picked out under it, to accept or reject */
  const versions = (earlier, ready, unread = []) => {
    const d = wtDoc(bridge), rows = ready || wrCompare(d.secs, earlier.secs);
    if (rows.length && earlier.secs && !earlier.secs.some(x => d.secs.some(y => wuSame(x.head, y.head)))) return bot(`${earlier.name} has no clause headings in common with this document, so nothing is compared.`);
    rows.forEach(r => { r.on = false; });
    S.wr = { yard: earlier, rows, compare: true }; S.ws = null;
    const found = rows.length ? wsSilent(bridge, earlier) : null, quiet = found ? found.rows : [], q = quiet.length;
    const hidden = !found ? (bridge.changes ? '' : ' I cannot read tracked changes here, so I cannot tell which were made without tracking.')
      : q ? ` ${q} ${q === 1 ? 'edit was' : 'edits were'} made without tracking: ${q === 1 ? 'it is' : 'they are'} marked in the file, and below you can accept or reject ${q === 1 ? 'it' : 'each'}.`
      : ' In the numbered clauses, nothing was changed without tracking.';
    const n = kind => rows.filter(r => r.kind === kind).length, aside = unread.length ? ` I could not read ${unread.join(', ')}.` : '';
    const stem = earlier.name.replace(/\.(docx|txt|md)$/i, ''), title = `Comparison with ${stem}`, name = title.replace(/[\\/:*?"<>|]+/g, ' ') + '.doc';
    const body = rows.length ? `<p><i>${wtEsc(title)}. Struck through: in the earlier version only. Underlined: new in this document.</i></p>${wrMarked(d.paras, rows, r => wsUnmarked(found, r))}` : '';
    bot(rows.length ? `Here is the comparison document. ${rows.length} change${rows.length === 1 ? '' : 's'} from ${earlier.name} to this document: ${n('Changed')} reworded, ${n('Extra')} added, ${n('Missing')} removed.${hidden} Your open document is unchanged${q ? ' unless you reject one' : ''}.${aside}` : `Nothing moved since ${earlier.name}, so there is no file.${aside}`,
      rows.length ? () => { const file = waFile(name, `Word · ${rows.length} change${rows.length === 1 ? '' : 's'} marked`, () => wfDoc(name, title, body));
        return q ? h('div', { class: 'wr-stack' }, file, h('div', { class: 'wr-sub' }, 'Made without tracking'), wsCards(S, bridge, quiet)) : file; } : null,
      [{ source: 'agreement', query: `Opened ${earlier.name}`, count: earlier.secs ? `${earlier.secs.length} clauses` : '' },
       { source: 'agreement', query: 'Read this document clause by clause', count: `${d.secs.length} clauses`, rows: d.secs.map(x => ({ title: x.raw })) },
       { source: 'think', query: 'Lined the two up and listed what moved', count: `${rows.length} moved`, rows: rows.map(r => ({ title: r.head, meta: { Changed: 'reworded', Extra: 'added', Missing: 'removed' }[r.kind] })) },
       ...(found ? [{ source: 'think', query: 'Set the tracked changes aside to find edits nobody marked', count: q ? `${q} unmarked` : 'none', rows: quiet.map(r => ({ title: r.head, meta: wsKind(r) })) }] : []),
       ...(rows.length ? [{ source: 'doc', query: 'Marked the changes into a Word file', count: name, ms: 900 }] : [])]);
  };
  const drafts = yard => {
    const pool = [{ id: 'doc', name: 'This document', secs: null }, ...WR_DRAFTS];
    bot(`Which drafts should I measure against ${yard.name}?`, m => {
      const picks = pool.map(p => wfCheck(p.name, true)), added = [], notes = h('div', {});
      const input = h('input', { type: 'file', accept: '.docx,.txt,.md', multiple: true, onchange: async () => {
        for (const f of input.files) {
          let text = null; try { text = /\.docx$/i.test(f.name) ? await tpDocxText(f) : await f.text(); } catch (e) { console.warn(e); }
          const secs = wuSections(text || '').filter(x => x.paras.length);
          if (secs.length) added.push({ name: f.name, secs });
          notes.append(h('p', { class: 'wr-note' }, secs.length ? 'Added ' + f.name : 'No numbered clauses in ' + f.name));
        }
      } });
      const box = h('div', { class: 'wr-card' }, ...picks, h('label', { class: 'wr-up' }, h('span', {}, 'Add drafts from this computer'), input), notes,
        h('button', { type: 'button', class: 'wt-btn', onclick: () => {
          const on = [...pool.filter((p, i) => picks[i].box.checked), ...added]; if (!on.length || m.answered) return;
          m.answered = true; box.hidden = true;
          me(`Compare ${on.length} draft${on.length === 1 ? '' : 's'}`); batch(yard, on);
        } }, 'Compare these'));
      return box;
    });
  };
  const batch = (yard, list) => {
    const found = list.map(x => { const rows = wrCompare(x.secs || wtDoc(bridge).secs, yard.secs); return { ...x, rows, heavy: rows.filter(r => r.material).length }; }).sort((a, b) => b.heavy - a.heavy);
    bot(`${found[0].name} is furthest from ${yard.name}. Pick a draft to see its differences.`, () => h('div', { class: 'wr-card' }, ...found.map(f => h('button', { type: 'button', class: 'wr-opt', onclick: () => {
      me(`Show ${f.name}`); f.rows.forEach(r => { r.on = !f.secs && r.material; }); S.wr = { yard, rows: f.rows };
      bot(f.secs ? `${f.name} is not open in Word, so this is read-only. Open it there to mark it up.` : 'This is the open document, so you can mark it up.', m => results(m, f.rows, yard, !f.secs, !!f.secs), ['Opened its differences']);
    } }, h('b', {}, f.name), h('span', {}, `${f.rows.length} differences · ${f.heavy} that matter`)))),
    list.map(x => `Compared ${x.name}`));
  };

  /* the differences, as the editor's change cards */
  const writeRow = r => { if (!r.done) r.done = r.kind === 'Missing' ? bridge.apply(r.head.replace(/^[\d.]+\s*/, ''), r.theirs, true, 'track') : bridge.edit(r.mine, r.kind === 'Extra' ? '' : r.theirs); };
  const results = (m, rows, yard, forward, readOnly) => {
    const set = wcSet(rows, {
      readOnly,
      view: r => ({ before: r.mine || '', after: r.theirs || '', tag: r.material ? () => h('span', { class: 'wc-tag' }, 'Matters') : null }),
      state: r => r.done ? 'ok' : r.no ? 'no' : null,
      accept: r => writeRow(r), reject: r => { r.no = true; },
      canRevert: r => !!r.no || !!(r.done && bridge.canUndoReplace),
      revert: r => { if (r.no) r.no = false; else { bridge.undo(r.done); r.done = null; } },
      goTo: r => { if (!readOnly && r.kind !== 'Missing') bridge.goTo(r.head); },
    });
    const el = set.card(); m.redraw = set.draw; if (S.wr) S.wr.redraw = set.draw; S.foot = set.foot; return el;
  };
  const apply = (rows, redraw) => {
    const todo = rows.filter(r => r.on && !r.done); if (!todo.length) return 0;
    todo.forEach(r => { r.no = false; writeRow(r); r.on = false; });
    redraw && redraw();
    bot(`Done: ${todo.length} tracked change${todo.length === 1 ? '' : 's'} in the document.`);
    return todo.length;
  };

  const next = () => h('div', { class: 'wr-chips' }, ...[['Issues list', issues], ['Email to send it with', email], ['Explain the biggest difference', () => explain('')]]
    .map(([n, f]) => h('button', { type: 'button', onclick: () => { me(n); f(); } }, n)));
  const none = () => bot('There is nothing compared yet. Let us pick what to compare against.', null, [], start);
  const issues = () => {
    if (!S.wr?.rows.length) return none();
    const rows = [['Clause', 'This draft', S.wr.yard.name, 'Priority'], ...S.wr.rows.map(r => [r.head, wtClip(r.mine || '—', 90), wtClip(r.theirs || '—', 90), r.material ? 'High' : 'Low'])];
    bot('The issues list, most important first.', () => h('div', { class: 'wr-card' }, wuTable(rows, r => bridge.goTo(r[0])),
      h('div', { class: 'wt-acts' }, wfBtn('Download Word file', () => wfDoc('issues-list.doc', 'Issues list', `<table border="1" cellpadding="6" style="border-collapse:collapse">${rows.map(r => `<tr>${r.map(x => `<td>${wtEsc(x)}</td>`).join('')}</tr>`).join('')}</table>`))), next()), ['Collected the differences']);
  };
  const email = () => {
    if (!S.wr?.rows.length) return none();
    const done = S.wr.rows.filter(r => r.done), use = done.length ? done : S.wr.rows.filter(r => r.material);
    const text = `Hi [name],\n\n${done.length ? 'Our changes are marked in the attached draft.' : 'We have a few points on the attached draft.'} In short:\n${[...new Set(use.map(r => r.head.replace(/^[\d.]+\s*/, '')))].slice(0, 6).map(x => '• ' + x).join('\n')}\n\nPlease let us know if these are agreed.\n\nKind regards`;
    bot('A draft to send it with. It names the clauses only, not what we measured against. Nothing is sent from here.', () => { const t = h('textarea', { class: 'wt-ta wf-draft', rows: '11' }); t.value = text; return h('div', { class: 'wr-card' }, t, h('div', { class: 'wt-acts' }, wfBtn('Copy', b => wfCopy(t.value, b))), next()); }, ['Wrote the note']);
  };
  const explain = q => {
    if (!S.wr?.rows.length) return none();
    const r = S.wr.rows.find(x => wuWords(x.head).some(w => q.toLowerCase().includes(w))) || S.wr.rows[0];
    bot(`${r.head}: ${r.why} ${r.mine ? `This draft says “${wtClip(r.mine, 200)}”` : ''} ${r.theirs ? `${S.wr.yard.name} says “${wtClip(r.theirs, 200)}”` : ''}`.replace(/\s+/g, ' '), () => next(), ['Looked at ' + r.head]);
  };
  /* typed follow-ups. false hands the words back to the ordinary Ask Clavia */
  function follow(text) {
    const t = text.toLowerCase(), say = fn => { me(text); fn(); return true; };
    if (/compare|start (again|over)|something else|another (doc|agreement|version)/.test(t)) return say(() => bot('Open Actions and choose Redline against a document to add another one.'));
    if (!S.wr) return false;
    if (S.wr.compare && S.ws && /\b(accept|reject|restore|keep)\b.*\b(all|everything|ours|theirs)\b/.test(t)) return say(() => bot(wsTyped(S, t)));
    if (S.wr.compare && /\b(apply|redline|mark ?up|accept)\b/.test(t)) return say(() => bot('This is a version comparison, so your open document is not marked up. Run Redline against a document again and choose a standard position to redline it.'));
    if (/issues? ?list|table/.test(t)) return say(issues);
    if (/e-?mail|cover note/.test(t)) return say(email);
    if (/explain|why|what.*(differ|change)|biggest/.test(t)) return say(() => explain(t));
    if (/\b(apply|redline|mark ?up|accept)\b/.test(t)) return say(() => {
      const named = S.wr.rows.filter(r => wuWords(r.head).some(w => t.includes(w)));
      if (named.length) S.wr.rows.forEach(r => { r.on = named.includes(r); }); else if (/all|everything/.test(t)) S.wr.rows.forEach(r => { r.on = true; });
      if (!apply(S.wr.rows, S.wr.redraw)) bot('Say which clause, or “accept all”.');
    });
    return false;
  }
  /* a pressed action is a new chat; what was there goes to History */
  const fresh = () => {
    if (S.thread.length) S.hist.unshift({ title: (S.thread.find(x => x.who === 'me') || S.thread[0]).text, thread: S.thread });
    S.cleanup?.(); S.cleanup = null; S.thread = []; S.flow = null; S.foot = null; S.wr = null; S.ws = null; S.rc = null; S.chipOff = false;
  };
  const open = (said, then) => { fresh(); S.flow = follow; me(said); then(); };
  return { S, me, bot, ask, fresh, open, redline, versions, pane: () => chat(false) || chat(true), start: () => { fresh(); me('Redline this document against another'); start(); } };
}

/* ── redline against a playbook ──────────────────────────────────── */
const WP_DOT = { bad: ['Unacceptable', 'bad'], warn: ['Fallback', 'warn'], gap: ['Missing', 'bad'], good: ['Meets', 'ok'] };
function wpSession(bridge, chat) {
  const k = wrSession(bridge, chat), { S, me, bot, ask } = k;
  const books = () => (typeof pbList === 'function' ? pbList() : []).filter(p => p.status !== 'archived' && (p.clauses || []).length);
  /* the document without its title, which is not a clause */
  const body = () => bridge.blocks().filter((b, i) => !(i === 0 && b.t === 'h1'));
  /* each playbook read against this document, the one that finds most of its clauses first */
  const ranked = () => { return books().map(pb => { const rd = read(pb); return { pb, rd, found: rd.marks.filter(m => m.dot !== 'gap').length }; })
    .sort((a, b) => b.found / b.rd.marks.length - a.found / a.rd.marks.length || b.found - a.found); };

  const question = () => {
    const list = ranked();
    if (!list.length) return bot('There is no playbook to run yet. Make one under Playbooks and ask again.');
    ask('Which playbook do you want to run this document against?', list.map((x, i) => ({ name: x.pb.name, label: x.pb.name, d: `${x.found} of its ${x.rd.marks.length} clauses are in this document${i === 0 && x.found ? ' · closest fit' : ''}`, run: () => run(x.pb) })));
  };

  /* a heading that shares only a catch-all word with a position is not that clause:
     "Services" is not "Service levels", and rewriting it as one would delete the scope */
  const weak = new Set(['servic', 'agreem', 'genera', 'provis', 'obliga']);
  const strict = m => {
    if (m.dot === 'gap') return m;
    const topic = wuWords(m.c.topic), head = wuWords(m.head), shared = topic.filter(w => head.some(x => x.startsWith(w.slice(0, 5))));
    return shared.length === topic.length || shared.some(w => !weak.has(w)) ? m : { ...m, dot: 'gap', head: m.c.topic, body: '' };
  };
  const read = pb => { const rd = k.pane().read(pb, body()); return { ...rd, marks: rd.marks.map(strict) }; };
  const run = pb => {
    const lb = k.pane(), rd = read(pb), d = wtDoc(bridge);
    const items = rd.marks.filter(m => m.dot !== 'good').map(m => {
      const words = lb.wordings(m.c); if (!words.length) return null;
      /* the paragraph of the clause that the wording would replace */
      const sec = d.secs.find(s => s.head.toLowerCase() === String(m.head).toLowerCase());
      const old = m.dot === 'gap' || !sec ? '' : [...sec.paras].sort((a, b) => wrLike(b, words[0].t) - wrLike(a, words[0].t))[0] || '';
      return { m, words, pos: 0, old, why: lb.why(m), id: null, skipped: false };
    }).filter(Boolean).sort((a, b) => ({ bad: 0, gap: 1, warn: 2 })[a.m.dot] - ({ bad: 0, gap: 1, warn: 2 })[b.m.dot]);
    const good = rd.marks.filter(m => m.dot === 'good');
    S.wp = { pb, items };
    const n = c => items.filter(x => x.m.dot === c).length;
    bot(items.length ? `I ran ${pb.name}. ${items.length} clause${items.length === 1 ? ' needs' : 's need'} a change: ${n('bad')} unacceptable, ${n('gap')} missing, ${n('warn')} at fallback. ${good.length} already meet${good.length === 1 ? 's' : ''} it.`
      : `Every clause of ${pb.name} that I can check is already met.`,
      items.length ? () => cards(S.wp) : null,
      [{ source: 'agreement', query: 'Read this document clause by clause', count: `${d.secs.length} clauses`, rows: d.secs.map(s => ({ title: s.raw, meta: `${s.paras.length} paragraph${s.paras.length === 1 ? '' : 's'}` })) },
       { source: 'playbook', query: `Checked each position in ${pb.name}`, count: `${rd.marks.length} positions`, rows: rd.marks.map(x => ({ title: x.c.topic, meta: WP_DOT[x.dot][0] })) },
       { source: 'think', query: 'Worked out which clauses need a change', count: `${items.length} to change · ${rd.marks.length - items.length} not` },
       { source: 'doc', query: 'Drafted the changes from our positions', count: `${items.length} drafted`, rows: items.map(x => ({ title: x.m.head, meta: x.old ? 'rewrite' : 'new clause' })) }]);
  };

  const nextText = it => (wrNo(it.old) ? wrNo(it.old) + ' ' : '') + it.words[it.pos].t;
  const applyOne = it => {
    if (it.id || it.skipped) return false;
    it.id = it.old ? bridge.edit(it.old, nextText(it)) : bridge.apply(it.m.head, it.words[it.pos].t, true, 'track');
    return !!it.id;
  };
  const undoOne = it => { if (it.id && bridge.canUndoReplace) { bridge.undo(it.id); it.id = null; } };
  const pending = w => w.items.filter(x => !x.id && !x.skipped);
  const applyAll = w => {
    const todo = pending(w); if (!todo.length) return 0;
    todo.forEach(applyOne); w.redraw && w.redraw(); return todo.length;
  };

  const WP_CHEV = '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m7 10 5 5 5-5"/></svg>';
  /* the findings, as the editor's change cards; the wording to put in can be switched on each */
  const cards = w => {
    const set = wcSet(w.items, {
      view: it => { const wd = it.words[it.pos]; return { before: it.old, after: nextText(it), 
        tag: it.words.length < 2 || it.id ? null : draw => { const tag = h('button', { class: 'lb-tag-b', type: 'button', 'aria-haspopup': 'menu' }, k.pane().mark(wd.dot), wd.tag, h('span', { html: WP_CHEV }));
          tag.onclick = e => { e.stopPropagation(); k.pane().menuAt(tag, it.words.map((x, i) => ({ label: `${x.tag} · ${x.k}`, dot: x.dot, on: i === it.pos, run: () => { it.pos = i; draw(); } }))); };
          return tag; } }; },
      state: it => it.id ? 'ok' : it.skipped ? 'no' : null,
      accept: it => applyOne(it), reject: it => { it.skipped = true; },
      canRevert: it => it.skipped || !!bridge.canUndoReplace,
      revert: it => { if (it.skipped) it.skipped = false; else undoOne(it); },
      goTo: it => { if (it.old) bridge.goTo(it.m.head); },
    });
    const el = set.card(); w.redraw = set.draw; S.foot = set.foot; return el;
  };

  const none = () => { bot('No playbook has been run in this chat yet.'); question(); };
  const issues = () => {
    const w = S.wp; if (!w) return none();
    const rows = [['Clause', 'Finding', 'Our position', 'Status'], ...w.items.map(x => [x.m.head, WP_DOT[x.m.dot][0], wtClip(x.words[x.pos].t, 110), x.id ? 'Applied' : x.skipped ? 'Skipped' : 'Open'])];
    bot(`Issues list from ${w.pb.name}. It shows our positions, so it is for your side only.`, () => h('div', { class: 'wr-card' }, wuTable(rows, r => bridge.goTo(r[0])),
      h('div', { class: 'wt-acts' }, wfBtn('Download Word file', () => wfDoc('issues-list.doc', 'Issues list', `<table border="1" cellpadding="6" style="border-collapse:collapse">${rows.map(r => `<tr>${r.map(x => `<td>${wtEsc(x)}</td>`).join('')}</tr>`).join('')}</table>`)))), ['Collected the findings']);
  };
  const email = () => {
    const w = S.wp; if (!w) return none();
    const done = w.items.filter(x => x.id), use = done.length ? done : pending(w);
    const text = `Hi [name],\n\n${done.length ? 'Our changes are marked in the attached draft.' : 'We have a few points on the attached draft.'} In short:\n${use.map(x => '• ' + x.m.head).join('\n')}\n\nPlease let us know if these are agreed.\n\nKind regards`;
    bot('A draft to send it with. It leaves our positions out. Nothing is sent from here.', () => { const t = h('textarea', { class: 'wt-ta wf-draft', rows: '11' }); t.value = text; return h('div', { class: 'wr-card' }, t, h('div', { class: 'wt-acts' }, wfBtn('Copy', b => wfCopy(t.value, b)))); }, ['Wrote the note']);
  };
  function follow(text) {
    const t = text.toLowerCase(), say = fn => { me(text); fn(); return true; };
    const other = books().find(p => t.includes(p.name.toLowerCase()));
    if (other && /run|against|use|switch|try/.test(t)) return say(() => run(other));
    if (/(another|different|change|switch).*playbook|playbook.*(another|different)/.test(t)) return say(question);
    const w = S.wp; if (!w) return false;
    if (/issues? ?list|table/.test(t)) return say(issues);
    if (/e-?mail|cover note/.test(t)) return say(email);
    const named = w.items.filter(x => wuWords(x.m.head).some(s => t.includes(s)));
    if (/\bapply\b|accept/.test(t)) return say(() => {
      if (/\ball\b|everything/.test(t)) { if (!applyAll(w)) bot('Nothing is left to apply.'); return; }
      if (!named.length) return bot('Say which clause, or “apply all”.');
      const n = named.filter(applyOne).length; w.redraw && w.redraw(); bot(n ? `Applied on ${named.map(x => x.m.head).join(', ')}.` : 'That one is already dealt with.');
    });
    if (/skip|leave/.test(t) && named.length) return say(() => { named.forEach(x => { if (!x.id) x.skipped = true; }); w.redraw && w.redraw(); bot(`Left ${named.map(x => x.m.head).join(', ')} as it is.`); });
    if (/explain|why/.test(t)) return say(() => { const it = named[0] || w.items[0]; if (!it) return bot('Nothing is outside the playbook.'); bot(`${it.m.head}: ${it.why}`, null, ['Looked at ' + it.m.head]); });
    return false;
  }
  return { start: () => { k.fresh(); S.flow = follow; S.foot = null; S.wp = null; me('Redline this document against a playbook'); question(); } };
}

WT_UI.u_pb = (t, c) => { c.close(); wpSession(c.bridge, c.chat).start(); };


/* ── outputs from a redline ──────────────────────────────────────── */
/* straight into the chat: which shape is the clarifying card, the output is the answer */
function woSession(bridge, chat) {
  const k = wrSession(bridge, chat), { S, me, bot, ask } = k;
  /* every output is an artifact: a Word file handed back in the chat */
  const artifact = (say, title, meta, body, steps) => bot(say, () => waFile(title.replace(/[\\/:*?"<>|]+/g, ' ') + '.doc', 'Word · ' + meta, () => wfDoc(title.replace(/\W+/g, '-').toLowerCase() + '.doc', title, body)),
    [...steps, 'Wrote the Word file']);
  const table = (title, rows, col, steps) => artifact(`Here is the ${title.split(':')[0].toLowerCase()}. It is for your side only.`, title.split(':')[0], `${rows.length - 1} rows`,
    `<h2>${wtEsc(title)}</h2><table border="1" cellpadding="6" style="border-collapse:collapse">${rows.map(r => `<tr>${r.map(x => `<td>${wtEsc(x)}</td>`).join('')}</tr>`).join('')}</table>`, steps);
  const draft = (say, title, text, steps) => artifact(say, title, `${text.split(/\n+/).filter(Boolean).length} paragraphs`, wfHtml(text), steps);
  const reading = ['Reading the agreement', 'Pulling key terms and open issues', 'Writing it up'];

  const issues = () => { const x = wfMemoData(wtDoc(bridge), 'issues'); table(`Issues list: ${x.table.length - 1} open issues`, x.table, 1, reading); };
  const memo = () => ask('Who is the memo for?', ['Business team', 'Legal team', 'Leadership'].map(n => ({ name: n, run: () => { const x = wfMemoData(wtDoc(bridge), 'advice', n); draft(`Here is the advice note for the ${n.toLowerCase()}.`, x.title, x.text, reading); } })));
  const summary = () => { const x = wfMemoData(wtDoc(bridge), 'exec', 'Business team'); draft('Here is the agreement on one page.', x.title, x.text, reading); };
  const email = () => ask('What tone should the email take?', [['warm', 'Warm', 'Thanks them and offers a call'], ['direct', 'Direct', 'Asks them to confirm'], ['firm', 'Firm', 'Changes are needed before signature']]
    .map(([v, name, d]) => ({ name, d, run: () => { const doc = wtDoc(bridge), { ch, pts } = wfMailPoints(bridge, doc);
      draft('Here is the draft email, with none of our playbook in it. Nothing is sent from here.', 'Cover email', wfMailText(doc, pts, v), [ch.length ? `Reading ${ch.length} changed paragraphs` : 'Reading the document', 'Picking the points that matter', 'Writing the email']); } })));
  const map = () => { const rows = WT_RUN.risk(wtDoc(bridge)).rows;
    table('Negotiation map', [['Clause', 'Stance', 'Why', 'Can trade for'], ...rows.map(r => [r.title, r.sev === 'bad' ? 'Hold' : r.sev === 'warn' ? 'Negotiate' : 'Concede', r.text, r.sev === 'ok' ? (rows[0]?.title || '—') : (rows[rows.length - 1]?.title || '—')])], 0, ['Reading the clauses', 'Deciding what to hold']); };
  const deck = () => { const d = wtDoc(bridge), risk = WT_RUN.risk(d).rows.filter(r => r.sev !== 'ok'), miss = WT_RUN.missing(d).rows, [a, b] = wfParties(d);
    draft('Here is the deck outline, one block per slide.', 'Deck outline', [`Slide 1: ${a} and ${b}: where we are`, `Slide 2: Key terms: ${WT_RUN.keyterms(d).rows.slice(0, 5).map(r => r.title.toLowerCase() + ' ' + r.text).join('; ')}`, `Slide 3: Clauses to discuss: ${risk.map(r => r.title).join('; ') || 'none'}`, `Slide 4: Missing protections: ${miss.map(r => r.title).join(', ') || 'none'}`, 'Slide 5: Decisions we need'].join('\n\n'), ['Picking what matters', 'Outlining the slides']); };

  const kinds = [
    ['Issues list', 'The table a deal lead reads instead of the contract', issues, /issues? ?list|table/],
    ['Memo', 'For whoever has to approve something', memo, /memo|advice/],
    ['Executive summary', 'The agreement on one page', summary, /summary/],
    ['Email to send the redline with', 'None of our playbook in it', email, /e-?mail|cover note/],
    ['Negotiation map', 'What to hold, what to trade', map, /negotiat|map/],
    ['Deck outline', 'For the call where nobody opens the contract', deck, /deck|slides/],
  ];
  const question = () => ask('What should I create?', kinds.map(([name, d, run]) => ({ name, d, run })));
  function follow(text) {
    const t = text.toLowerCase(), say = fn => { me(text); fn(); return true; };
    const hit = kinds.find(x => x[3].test(t)); if (hit) return say(hit[2]);
    if (/another|something else|different|output|artifact|create/.test(t)) return say(question);
    return false;
  }
  return { start: () => { k.fresh(); S.flow = follow; me('Create artifacts'); question(); } };
}

WT_UI.u_out = (t, c) => { c.close(); woSession(c.bridge, c.chat).start(); };
