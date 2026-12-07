/* ==================================================================
   The add-in beside a document in a request: Playbooks and Ask Clavia.

   These are the two screens of the UnifyApps Legal Word plugin, drawn in
   the editor's right rail. Playbooks lists the playbooks and runs one
   (clauses gathered a few at a time, the bar filling red / amber / green),
   then each clause opens to why it falls short and a redline card: pick
   the wording (Starting Position or a Fallback), see it against the
   document, edit it with AI, and Apply it as a tracked change. Ask Clavia
   takes a question or "redraft this" about the selected words and shows its
   work (the skill and tools it used), then a Thoughts card to apply.
   No model is called: the readings come from the playbook's own words.
   ================================================================== */
const RQ_LB = {};      // per request: runs, applied changes, chats

function rqLegalBrain(r, close, which, ctx = {}) {
  const S = RQ_LB[r.id] ||= { runs: {}, view: null, cur: r.playbook || null, thread: [], hist: [], applied: {}, chipOff: false, sg: {} };
  const IC = (d, n = 15, sw = 1.7) => `<svg viewBox="0 0 24 24" width="${n}" height="${n}" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const clip = (s, n) => { s = String(s || '').replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1).replace(/[\s,;.]+\S*$/, '') + '…' : s; };
  const pane = h('aside', { class: 'lb' });
  const X = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9"/></svg>';
  const xBtn = () => h('button', { class: 'pbv-icon ad-fold', type: 'button', 'aria-label': 'Close the panel', 'data-tip': 'Close', onclick: close, html: X });
  const toast = (m, a) => (typeof pbToast === 'function' ? pbToast(m, a) : null);
  const CHEV = IC('<path d="m9 6 6 6-6 6"/>', 14);
  const CHEVD = IC('<path d="m7 10 5 5 5-5"/>', 12);
  const dotIc = (d) => (typeof adMark === 'function' ? adMark(d) : '');
  const dotCls = { bad: 'jv-unacceptable', warn: 'jv-fallback', good: 'jv-preferred', gap: 'jv-missing', off: 'jv-none' };
  const quill = (st, cls) => (typeof quillEl === 'function' ? quillEl(st, { cls }) : h('span'));
  let q = '', fil = 'all', openRow = null;

  /* ── small things used by both panes ─────────────────────────────── */
  /* a list under a button */
  const menuAt = (anchor, rows) => {
    document.querySelector('.lb-menu')?.remove();
    const el = h('div', { class: 'lb-menu jv-fpop' }, ...rows.map((rw) => h('button', { class: 'jv-fitem' + (rw.on ? ' jv-sel' : ''), type: 'button', onclick: () => { el.remove(); rw.run(); } },
      rw.dot ? h('span', { class: 'jv-ic ' + dotCls[rw.dot], html: dotIc(rw.dot) }) : null, h('span', { class: 'jv-fl' }, rw.label),
      h('span', { class: 'jv-fck', html: rw.on ? IC('<path d="m5 12.5 4.5 4.5L19 7.5"/>', 13) : '' }))));
    document.body.append(el);
    const rc = anchor.getBoundingClientRect(); el.style.position = 'fixed'; el.style.top = (rc.bottom + 6) + 'px';
    el.style.left = Math.max(12, Math.min(rc.left, innerWidth - el.offsetWidth - 12)) + 'px'; el.style.zIndex = 'calc(var(--z-dialog) + 6)'; el.hidden = false;
    setTimeout(() => addEventListener('click', () => el.remove(), { once: true }), 0);
  };
  /* a sheet that rises from the foot of the pane */
  const sheet = (title, body, onGone) => {
    pane.querySelector('.lb-sheet-dim')?.remove();
    const dim = h('div', { class: 'lb-sheet-dim' });
    const shut = () => { dim.remove(); onGone && onGone(); };
    dim.addEventListener('mousedown', (e) => { if (e.target === dim) shut(); });
    dim.append(h('div', { class: 'lb-sheet' }, h('div', { class: 'lb-sheet-h' }, h('b', {}, title), h('button', { class: 'lb-sheet-x', type: 'button', 'aria-label': 'Close', onclick: shut, html: X })), h('div', { class: 'lb-sheet-b' }, body)));
    pane.append(dim); return { shut };
  };
  /* the same words, as a redline against what the document says */
  const diff = (a, b) => {
    const A = String(a || '').trim().split(/\s+/).filter(Boolean), B = String(b || '').trim().split(/\s+/).filter(Boolean);
    const n = A.length, m = B.length, t = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) t[i][j] = A[i] === B[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
    const out = []; let i = 0, j = 0;
    while (i < n && j < m) { if (A[i] === B[j]) { out.push(esc(A[i])); i++; j++; } else if (t[i + 1][j] >= t[i][j + 1]) out.push(`<del class="lb-d">${esc(A[i++])}</del>`); else out.push(`<ins class="lb-i">${esc(B[j++])}</ins>`); }
    while (i < n) out.push(`<del class="lb-d">${esc(A[i++])}</del>`); while (j < m) out.push(`<ins class="lb-i">${esc(B[j++])}</ins>`);
    return out.join(' ');
  };

  /* ── reading a playbook against the document ─────────────────────── */
  const words = (t) => new Set(String(t || '').toLowerCase().replace(/<[^>]+>/g, ' ').split(/[^a-z0-9]+/).filter(w => w.length > 3));
  const plain = (html) => String(html || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const reading = (pb, given) => {
    const bl = given || (ctx.blocks ? ctx.blocks() : []) || [];
    const secs = []; let cur = null;
    for (const b of bl) {
      if (b.t === 'h1' || b.t === 'h2') { cur = { head: plain(b.v).replace(/^\s*\d+[.)]?\s*/, ''), body: '' }; secs.push(cur); }
      else if (cur && b.t === 'p') cur.body += ' ' + plain(b.v);
    }
    const used = new Set();
    const marks = (pb.clauses || []).map(c => {
      const tw = words(c.topic);
      const hit = secs.find(s => !used.has(s) && tw.size && [...tw].every(w => s.head.toLowerCase().includes(w)))
        || secs.find(s => !used.has(s) && tw.size && [...tw].some(w => s.head.toLowerCase().includes(w)));
      if (!hit) return { c, dot: 'gap', head: c.topic, body: '' };
      used.add(hit);
      const want = words(c.preferred_language || c.preferred), have = words(hit.body);
      const cover = want.size ? [...want].filter(w => have.has(w)).length / want.size : 0;
      return { c, dot: cover >= .55 ? 'good' : cover >= .3 ? 'warn' : 'bad', head: hit.head, body: hit.body.trim() };
    });
    return { marks, spare: secs.filter(s => !used.has(s)) };
  };
  /* the wordings on offer for a clause: Starting Position, then each Fallback */
  const wordings = (c) => [
    c.preferred_language || c.preferred ? { k: 'Starting Position', tag: 'Strong', dot: 'good', t: c.preferred_language || c.preferred } : null,
    c.fallback_language ? { k: 'Fallback 1', tag: 'Moderate', dot: 'warn', t: c.fallback_language } : null,
  ].filter(Boolean);
  const whyText = (m) => {
    const c = m.c;
    if (m.dot === 'good') return 'This clause meets the starting position.';
    if (m.dot === 'gap') return `The document has no ${String(c.topic).toLowerCase()} clause. Our starting position is: ${clip(c.preferred_language || c.preferred, 220)}`;
    const lead = m.dot === 'bad' ? 'The clause falls outside our walk-away position.' : 'The clause does not reach our starting position.';
    return `${lead} Starting position: ${clip(c.preferred_language || c.preferred, 200)}${m.dot === 'bad' && c.walkaway ? ' Walk-away: ' + clip(c.walkaway, 200) : c.fallback_language ? ' Fallback: ' + clip(c.fallback_language, 200) : ''}`;
  };
  const applyTo = (m, text, pbName, k, mode) => {
    const id = ctx.apply ? ctx.apply(m.head, text, m.dot === 'gap', mode) : null;
    if (id) { mxLog(r, { ev: 'event', what: `applied ${k.toLowerCase()} on ${m.head} from the ${pbName}` }); }
    else toast('Nothing to change here');
    return id;
  };

  /* the redline card: wording on offer, against the document, edit it, apply it */
  const sgCard = (m, pb, repaint) => {
    const st = (S.sg[m.c.id + '|' + pb.id] ||= { pos: 0, text: null, ai: false, applied: null });
    const ws = wordings(m.c); if (!ws.length) return null;
    const w = ws[Math.min(st.pos, ws.length - 1)], text = st.text != null ? st.text : w.t;
    if (st.applied) {
      return h('div', { class: 'lb-sg is-applied' }, h('div', { class: 'lb-sg-k' }, st.applied.k),
        h('div', { class: 'lb-sg-ap' }, h('span', { class: 'lb-ap-ok', html: IC('<path d="m5 12.5 4.5 4.5L19 7.5"/>', 13, 2.2) + ' Applied' }), h('span', { class: 'jv-grow' }),
          h('button', { class: 'lb-lk', type: 'button', onclick: () => { ctx.comment && ctx.comment(m.head); }, html: IC('<path d="M5 6h14v9H10l-4 3.500V15H5z"/>', 13) + ' Add comment' }),
          h('button', { class: 'lb-lk', type: 'button', onclick: () => { if (ctx.undo) ctx.undo(st.applied.id); st.applied = null; repaint(); }, html: IC('<path d="M9 7 4.500 11.500 9 16"/><path d="M5 11.500h9a5 5 0 0 1 0 10"/>', 13).replace('0 10', '0 5') + ' Undo' })));
    }
    const pos = h('button', { class: 'lb-pos', type: 'button', 'aria-haspopup': 'menu' }, h('span', { class: 'jv-ic ' + dotCls[w.dot], html: dotIc(w.dot) }), h('span', {}, w.k), h('span', { html: CHEVD }));
    pos.onclick = (e) => { e.stopPropagation(); menuAt(pos, ws.map((x, i) => ({ label: x.k, dot: x.dot, on: i === st.pos, run: () => { st.pos = i; st.text = null; repaint(); } }))); };
    const body = h('div', { class: 'lb-df', html: diff(m.body, text) });
    const foot = h('div', { class: 'lb-sg-f' });
    if (st.ai) {
      const inp = h('input', { type: 'text', placeholder: 'What should change?', 'aria-label': 'What should change' });
      const send = h('button', { class: 'lb-aisend', type: 'button', 'aria-label': 'Send', html: IC('<path d="M12 19V5M5.500 11.500 12 5l6.500 6.500"/>', 13, 2.2) });
      const go = () => { const ask = inp.value.trim(); if (!ask) return; const next = typeof promptAsk === 'function' ? promptAsk(text, ask) : null; if (next) { st.text = next; st.ai = false; repaint(); } else { pill.classList.remove('miss'); void pill.offsetWidth; pill.classList.add('miss'); } };
      inp.addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Enter') { e.preventDefault(); go(); } if (e.key === 'Escape') { st.ai = false; repaint(); } });
      send.onclick = go;
      var pill = h('div', { class: 'lb-aipill' }, quill('static', 'lb-aiq'), inp, send);
      foot.append(pill); setTimeout(() => inp.focus(), 0);
    } else foot.append(h('button', { class: 'lb-lk', type: 'button', onclick: () => { st.ai = true; repaint(); }, html: '' }, quill('static', 'lb-aiq'), h('span', {}, 'Edit with AI')));
    const doApply = (mode) => { const id = applyTo(m, text, pb.name, w.k, mode); if (id) { st.applied = { id, k: w.k }; toast(`Applied ${w.k.toLowerCase()} on ${m.head}`, { label: 'Undo', run: () => { ctx.undo && ctx.undo(id); st.applied = null; repaint(); } }); repaint(); } };
    const ap = h('div', { class: 'lb-apply' }, h('button', { class: 'lb-apply-b', type: 'button', onclick: () => doApply('track') }, 'Apply'),
      h('button', { class: 'lb-apply-c', type: 'button', 'aria-label': 'More', html: CHEVD, onclick: (e) => { e.stopPropagation(); menuAt(e.currentTarget, [
        { label: 'Apply as tracked change', run: () => doApply('track') }, { label: 'Apply without tracking', run: () => doApply('plain') }, { label: 'Apply with comment', run: () => doApply('comment') }]); } }));
    foot.append(h('span', { class: 'jv-grow' }), ap);
    const view = h('button', { class: 'lb-lk lb-view', type: 'button', onclick: () => clauseSheet(m) }, 'View playbook clause');
    return h('div', { class: 'lb-sg' }, h('div', { class: 'lb-sg-t' }, pos, h('span', { class: 'jv-grow' }), view), body, foot);
  };
  const clauseSheet = (m) => {
    const c = m.c, row = (dot, label, t) => t ? h('div', { class: 'lb-cs' }, h('div', { class: 'lb-cs-k' }, h('span', { class: 'jv-ic ' + dotCls[dot], html: dotIc(dot) }), label), h('p', {}, t)) : null;
    sheet(c.topic, h('div', {}, ...[row('good', 'Starting position', c.preferred_language || c.preferred), row('bad', 'Not acceptable', c.walkaway), row('warn', 'Fallback 1', c.fallback_language)].filter(Boolean)));
  };

  /* ── Playbooks ───────────────────────────────────────────────────── */
  const allPb = () => (typeof pbList === 'function' ? pbList() : []).filter(p => p.status !== 'archived' && (!ctx.only || ctx.only(p)));
  const counts = (marks) => ({ bad: marks.filter(m => m.dot === 'bad').length, warn: marks.filter(m => m.dot === 'warn').length, good: marks.filter(m => m.dot === 'good').length });
  let timer = null;
  const startRun = (pb) => {
    clearInterval(timer);
    const rd = reading(pb);
    S.cur = pb.id; S.view = 'run'; r.playbook = pb.id;
    S.runs[pb.id] = { ...rd, shown: 0, done: false };
    Object.keys(S.sg).filter(k => k.endsWith('|' + pb.id)).forEach(k => delete S.sg[k]);
    mxLog(r, { ev: 'event', what: `read this request against the ${pb.name} playbook` });
    paint();
    const run = S.runs[pb.id];
    timer = setInterval(() => {
      if (!pane.isConnected) return clearInterval(timer);
      run.shown++; if (run.shown >= run.marks.length) { run.done = true; S.view = null; clearInterval(timer); toast(`Read against ${pb.name}`); }
      paint();
    }, 360);
  };
  const runSheet = () => {
    const q2 = h('input', { type: 'search', placeholder: 'Search', 'aria-label': 'Search playbooks' });
    const list = h('div', { class: 'lb-rl' });
    const paintList = () => {
      const k = q2.value.trim().toLowerCase(); list.replaceChildren();
      for (const p of allPb().filter(p => !k || p.name.toLowerCase().includes(k))) {
        const run = S.runs[p.id], cur = S.cur === p.id, c = run && run.done ? counts(run.marks) : null;
        const btn = cur ? h('button', { class: 'lb-rb', type: 'button', html: IC('<path d="M20 12a8 8 0 1 1-2.600-5.900"/><path d="M20 4v5h-5"/>', 13) + ' Re-run', onclick: () => { s.shut(); startRun(p); } })
          : run && run.done ? h('button', { class: 'lb-rb', type: 'button', html: IC('<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="2.800"/>', 14) + ' View', onclick: () => { s.shut(); S.cur = p.id; r.playbook = p.id; S.view = null; paint(); } })
          : h('button', { class: 'lb-rb', type: 'button', html: IC('<path d="M8 5.500v13l11-6.500z" fill="currentColor"/>', 11) + ' Run', onclick: () => { s.shut(); startRun(p); } });
        list.append(h('div', { class: 'lb-rrow' }, h('span', { class: 'lb-docsq', html: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" aria-hidden="true"><rect x="4.500" y="2.500" width="15" height="19" rx="2.500"/><path d="M8.500 9h7M8.500 12.500h7M8.500 16h7"/></svg>' }),
          h('span', { class: 'lb-rt' }, h('b', {}, p.name, cur ? h('span', { class: 'lb-cur' }, 'Current') : null),
            c ? h('small', { class: 'lb-cts' }, h('i', { class: 'r' }), String(c.bad), h('i', { class: 'a' }), String(c.warn), h('i', { class: 'g' }), String(c.good)) : h('small', {}, clip(p.description || `${(p.clauses || []).length} positions, red lines and fallbacks`, 60))), btn));
      }
    };
    q2.addEventListener('input', paintList);
    const s = sheet('Run a playbook', h('div', {}, h('label', { class: 'jv-search2' }, q2), list)); paintList();
  };
  const listView = () => {
    const head = h('div', { class: 'jv-phead lb-head' }, h('div', { class: 'jv-phead-top' }, h('span', { class: 'jv-pbswitch' }, h('span', { class: 'jv-t' }, 'Playbooks'), h('span', { class: 'lb-n' }, String(allPb().length))), h('span', { class: 'jv-grow' }), xBtn()));
    const search = h('label', { class: 'jv-search2' });
    search.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4-4"/></svg>';
    search.append(h('input', { type: 'search', placeholder: 'Search', value: q, oninput: (e) => { q = e.currentTarget.value; paint(); const i = pane.querySelector('.jv-search2 input'); i.focus(); i.setSelectionRange(q.length, q.length); } }));
    head.append(h('div', { class: 'jv-tools2' }, search));
    const list = h('div', { class: 'jv-plist lb-pl' });
    for (const p of allPb().filter(p => !q || p.name.toLowerCase().includes(q.toLowerCase()))) {
      const run = S.runs[p.id];
      list.append(h('div', { class: 'lb-prow' }, h('span', { class: 'lb-docsq', html: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" aria-hidden="true"><rect x="4.500" y="2.500" width="15" height="19" rx="2.500"/><path d="M8.500 9h7M8.500 12.500h7M8.500 16h7"/></svg>' }),
        h('span', { class: 'lb-rt' }, h('b', {}, p.name, S.cur === p.id ? h('span', { class: 'lb-dot' }) : null), h('small', {}, clip(p.description || `${(p.clauses || []).length} positions, red lines and ordered fallbacks`, 70))),
        run && run.done ? h('button', { class: 'lb-rb', type: 'button', html: IC('<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="2.800"/>', 14) + ' View', onclick: () => { S.cur = p.id; r.playbook = p.id; S.view = null; paint(); } })
          : h('button', { class: 'lb-rb', type: 'button', html: IC('<path d="M8 5.500v13l11-6.500z" fill="currentColor"/>', 11) + ' Run', onclick: () => startRun(p) })));
    }
    pane.replaceChildren(head, list);
  };
  const playbooks = () => {
    const pb = allPb().find(p => p.id === S.cur), run = pb && S.runs[pb.id];
    if (!pb) return listView();
    /* a playbook set on the request before anything was run here reads at once */
    const rd = run || (S.runs[pb.id] = { ...reading(pb), shown: 1e9, done: true });
    const running = !rd.done, n0 = rd.marks.length, shown = Math.min(rd.shown, n0);
    const marks = rd.marks.map((m, i) => ({ ...m, ready: !running || i < shown }));
    const vis = marks.filter(m => m.ready), c = counts(vis);
    const head = h('div', { class: 'jv-phead' });
    const sw = h('button', { class: 'jv-pbswitch', type: 'button', title: 'Run a different playbook', onclick: runSheet }, h('span', { class: 'jv-t' }, pb.name), h('span', { class: 'jv-chev', html: IC('<path d="m7 10 5 5 5-5"/>', 12) }));
    const again = h('button', { class: 'jv-prerun', type: 'button', 'data-tip': 'Re-run', 'aria-label': 'Re-run', html: IC('<path d="M20 12a8 8 0 1 1-2.600-5.900"/><path d="M20 4v5h-5"/>', 15), onclick: () => startRun(pb) });
    head.append(h('div', { class: 'jv-phead-top' }, sw, h('span', { class: 'jv-grow' }), again, xBtn()));
    const stack = h('div', { class: 'jv-stack' });
    for (const [cls, k] of [['jv-seg-u', 'bad'], ['jv-seg-f', 'warn'], ['jv-seg-p', 'good']]) stack.append(h('div', { class: cls, style: `flex-grow:${Math.max(c[k], .6)}`, title: String(c[k]) }, String(c[k])));
    head.append(stack);
    const search = h('label', { class: 'jv-search2' });
    search.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4-4"/></svg>';
    search.append(h('input', { type: 'search', placeholder: 'Search', value: q, oninput: (e) => { q = e.currentTarget.value; paint(); const i = pane.querySelector('.jv-search2 input'); i.focus(); i.setSelectionRange(q.length, q.length); } }));
    const FL = [['all', 'All clauses'], ['bad', 'Unacceptable'], ['warn', 'Fallback'], ['good', 'Preferred'], ['gap', 'Missing']];
    const cnt = (v) => v === 'all' ? vis.length : vis.filter(m => m.dot === v).length;
    const fbtn = h('button', { class: 'jv-fbtn' + (fil !== 'all' ? ' jv-on' : ''), type: 'button', 'aria-haspopup': 'listbox', 'aria-expanded': 'false' },
      h('span', { class: 'jv-ic jv-all', html: IC('<path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4" cy="6" r=".8" fill="currentColor"/><circle cx="4" cy="12" r=".8" fill="currentColor"/><circle cx="4" cy="18" r=".8" fill="currentColor"/>', 14) }),
      h('span', { class: 'jv-fv' }, FL.find(x => x[0] === fil)[1]), h('span', { class: 'jv-fc', html: CHEVD }));
    const fpop = h('div', { class: 'jv-fpop', role: 'listbox', hidden: true }, ...FL.map(([v, t]) => h('button', { class: 'jv-fitem' + (v === fil ? ' jv-sel' : ''), type: 'button', role: 'option', disabled: !cnt(v) && v !== 'all' && v !== fil, onclick: () => { fil = v; paint(); } },
      h('span', { class: 'jv-ic ' + (dotCls[v] || 'jv-all'), html: v === 'all' ? '' : dotIc(v) }), h('span', { class: 'jv-fl' }, t), h('span', { class: 'jv-fn' }, String(cnt(v))), h('span', { class: 'jv-fck', html: v === fil ? IC('<path d="m5 12.5 4.5 4.5L19 7.5"/>', 13) : '' }))));
    fbtn.onclick = (e) => { e.stopPropagation(); fpop.hidden = !fpop.hidden; fbtn.setAttribute('aria-expanded', String(!fpop.hidden)); if (!fpop.hidden) setTimeout(() => addEventListener('click', () => { fpop.hidden = true; }, { once: true }), 0); };
    head.append(h('div', { class: 'jv-tools2' }, search, h('div', { class: 'jv-fmenu' }, fbtn, fpop)));
    const list = h('div', { class: 'jv-plist' });
    const hit = (s) => !q || String(s).toLowerCase().includes(q.toLowerCase());
    for (const m of marks.filter(m => (fil === 'all' || (m.ready && m.dot === fil)) && hit(m.head + ' ' + m.c.topic))) {
      if (!m.ready) { list.append(h('div', { class: 'jv-pi lb-wait' }, h('div', { class: 'jv-row2' }, h('span', { class: 'lb-spin' }), h('span', { class: 'jv-h' }, m.c.topic)))); continue; }
      const open = openRow === m.c.id;
      const detail = open ? h('div', { class: 'lb-det' }, h('p', { class: 'lb-why' }, whyText(m)), m.dot === 'good' ? null : sgCard(m, pb, paint)) : null;
      list.append(h('div', { class: 'jv-pi' + (open ? ' jv-open' : '') },
        h('button', { class: 'jv-row2', type: 'button', onclick: () => { openRow = open ? null : m.c.id; if (!open && m.dot !== 'gap' && ctx.goTo) ctx.goTo(m.head); paint(); } },
          h('span', { class: 'jv-ic ' + dotCls[m.dot], html: dotIc(m.dot) }), h('span', { class: 'jv-h' }, m.head), h('span', { class: 'jv-chev', html: CHEV })), detail));
    }
    const sp = running ? [] : rd.spare.filter(s => fil === 'all' && hit(s.head));
    if (sp.length) {
      list.append(h('div', { class: 'jv-group' }, 'Not covered by this playbook'));
      for (const s of sp) list.append(h('div', { class: 'jv-pi' }, h('button', { class: 'jv-row2', type: 'button', onclick: () => ctx.goTo && ctx.goTo(s.head) },
        h('span', { class: 'jv-ic jv-none', html: dotIc('off') }), h('span', { class: 'jv-h' }, s.head), h('span', { class: 'jv-chev', html: CHEV }))));
    }
    const kids = [head, list];
    if (running) kids.push(h('div', { class: 'lb-gather' }, h('span', {}, 'Gathering edits'), h('span', { class: 'lb-dots' }), h('span', { class: 'jv-grow' }), h('span', { class: 'lb-gn' }, `${shown} of ${n0}`)));
    const keepTop = pane.querySelector('.jv-plist')?.scrollTop || 0;
    const keepSheet = pane.querySelector('.lb-sheet-dim');
    pane.replaceChildren(...kids); if (keepSheet) pane.append(keepSheet);
    const nl = pane.querySelector('.jv-plist'); if (nl) nl.scrollTop = keepTop;
  };

  /* ── Ask Clavia ──────────────────────────────────────────────────── */
  let draft = '';
  const steps = (m) => h('div', { class: 'lb-steps' }, ...m.steps.map((s, i) => h('div', { class: 'lb-step' + (m.pending && i === m.steps.length - 1 ? ' is-now' : '') },
    i === 0 ? quill('static', 'lb-sq') : h('span', { class: 'lb-sq-sp' }), h('span', {}, s), h('span', { class: 'lb-sc', html: m.pending && i === m.steps.length - 1 ? '' : CHEV }))));
  const thoughtCard = (m, repaint) => {
    const t = m.thought, ws = wordings(t.mk.c); if (!ws.length) return null;
    const w = ws[Math.min(t.pos, ws.length - 1)], text = w.t;
    if (t.applied) return h('div', { class: 'lb-th-done' }, h('span', { class: 'lb-ap-ok', html: IC('<path d="m5 12.5 4.5 4.5L19 7.5"/>', 13, 2.2) }), h('b', {}, clip(t.mk.c.topic + ' — ' + clip(w.t, 24), 30)), h('span', { class: 'lb-sg-ap-t' }, 'Applied'),
      h('button', { class: 'lb-lk', type: 'button', 'aria-label': 'Undo', title: 'Undo', onclick: () => { ctx.undo && ctx.undo(t.applied); t.applied = null; repaint(); }, html: IC('<path d="M9 7 4.500 11.500 9 16"/><path d="M5 11.500h9a5 5 0 0 1 0 5"/>', 14) }));
    const tag = h('button', { class: 'lb-tag-b', type: 'button' }, h('span', { class: 'jv-ic ' + dotCls[w.dot], html: dotIc(w.dot) }), w.tag, h('span', { html: CHEVD }));
    tag.onclick = (e) => { e.stopPropagation(); menuAt(tag, ws.map((x, i) => ({ label: x.tag, dot: x.dot, on: i === t.pos, run: () => { t.pos = i; repaint(); } }))); };
    return h('div', { class: 'lb-th' }, h('div', { class: 'lb-th-h' }, h('b', {}, clip(t.mk.c.topic + ' — ' + clip(w.k, 30), 34)), tag),
      h('div', { class: 'lb-df', html: diff(t.quote || t.mk.body, text) }),
      t.why ? h('div', { class: 'lb-why-b' }, t.why) : null,
      h('div', { class: 'lb-th-f' }, h('button', { class: 'lb-lk', type: 'button', onclick: () => { t.why = t.why ? '' : whyText(t.mk); repaint(); } }, t.why ? 'Reasoning ⌃' : 'Reasoning ›'), h('span', { class: 'jv-grow' }),
        h('button', { class: 'lb-lk', type: 'button', onclick: () => { t.dismissed = true; repaint(); } }, 'Dismiss'),
        h('div', { class: 'lb-apply' }, h('button', { class: 'lb-apply-b', type: 'button', onclick: () => { const id = ctx.apply && ctx.apply(t.mk.head, text, t.mk.dot === 'gap'); if (id) { t.applied = id; mxLog(r, { ev: 'event', what: `applied ${w.k.toLowerCase()} on ${t.mk.head} from Ask Clavia` }); repaint(); } } }, 'Apply'),
          h('button', { class: 'lb-apply-c', type: 'button', 'aria-label': 'More', html: CHEVD }))));
  };
  /* the clarifying question still waiting for an answer, if there is one */
  const openQ = () => { const m = [...S.thread].reverse().find(x => x.q); return m && !m.answered && !m.stopped ? m : null; };
  const respond = (text, sel) => {
    const open = S.flow && openQ();
    if (open && open.typed(text)) return;
    if (S.flow && S.flow(text)) return;     /* a piece of work in this chat takes its own follow-ups */
    const redraft = !!sel || /redraft|re-?write|fix|change|flag|improve|suggest|propose|fallback|replace|counter|tighten/i.test(text);
    const pb = allPb().find(p => p.id === S.cur) || allPb().find(p => p.id === r.playbook) || allPb()[0];
    const m = { who: 'bot', pending: true, steps: ['Reading the clause-guidance skill'], text: '' };
    S.thread.push({ who: 'me', text, quote: sel && sel.text || '' }, m);
    paint();
    const plan = redraft ? [sel ? 'Executing Get Doc Selection to help you out' : 'Executing Get Doc Overview', 'Executed Get doc overview', pb ? `Executing tool Get ${pb.name}` : null].filter(Boolean) : ['Executing Get Doc Overview', 'Executed Get doc overview'];
    let i = 0;
    const tick = setInterval(() => {
      if (!pane.isConnected) return clearInterval(tick);
      if (i < plan.length) { m.steps.push(plan[i++]); paint(); return; }
      clearInterval(tick); m.pending = false;
      if (redraft && pb) {
        const { marks } = reading(pb);
        const ofSel = sel && sel.clause && marks.find(x => x.head.toLowerCase().includes(String(sel.clause).toLowerCase().replace(/^\s*\d+[.)]?\s*/, '')) || String(sel.clause).toLowerCase().includes(x.head.toLowerCase()));
        const mk = ofSel || marks.find(x => x.dot === 'bad') || marks.find(x => x.dot === 'warn') || marks[0];
        m.thought = { mk, pos: 0, quote: sel && sel.text, applied: null, why: '', dismissed: false };
        const tp = mk.c.topic;
        m.text = `Lead with Strong — it restores our starting position on ${String(tp).toLowerCase()}${mk.dot === 'bad' ? ', which the current wording falls outside of' : mk.dot === 'warn' ? ', which the current wording does not reach' : ''}. Switch to Moderate if you need to give a little: it keeps the fallback you have already agreed.`;
      } else {
        const s = !ctx.answer && typeof mxSummary === 'function' ? mxSummary(r) : null;
        m.text = ctx.answer ? ctx.answer(text) : s ? s.para : 'I have read the request and its documents.';
      }
      mxLog(r, { ev: 'event', what: `asked Clavia: ${text}` });
      paint(); const th = pane.querySelector('.lb-thread'); if (th) th.scrollTop = th.scrollHeight;
    }, 850);
  };
  const ask = () => {
    const sel = ctx.selection && ctx.selection();
    const wrap = h('div', { class: 'jv-askview lb-ask' });
    const bar = h('div', { class: 'lb-ah' }, h('span', { class: 'jv-grow' }),
      h('button', { class: 'lb-ib', type: 'button', 'aria-label': 'Earlier chats', 'data-tip': 'History', html: IC('<path d="M3.500 12a8.500 8.500 0 1 0 2.600-6.100"/><path d="M3.500 4.500v4h4"/><path d="M12 8v4.300l2.800 1.700"/>', 15),
        onclick: (e) => { const b = e.currentTarget; menuAt(b, S.hist.length ? S.hist.map((hh, i) => ({ label: clip(hh.title, 40), run: () => { S.thread = hh.thread; paint(); } })) : [{ label: 'No earlier chats', run: () => {} }]); } }),
      h('button', { class: 'lb-ib', type: 'button', 'aria-label': 'New chat', 'data-tip': 'New Chat', html: IC('<path d="M5 6h14v10H11l-4 3.500V16H5z"/><path d="M12 8.500v4M10 10.500h4"/>', 15),
        onclick: () => { if (S.thread.length) S.hist.unshift({ title: S.thread.find(x => x.who === 'me').text, thread: S.thread }); S.thread = []; S.chipOff = false; S.flow = null; S.wr = null; S.foot = null; S.cleanup?.(); S.cleanup = null; paint(); } }), xBtn());
    wrap.append(bar);
    const th = h('div', { class: 'jv-askthread lb-thread' });
    if (!S.thread.length) th.append(h('div', { class: 'jv-askhero' }, (typeof quillEl === 'function' ? quillEl('greet', { cls: 'jv-askquill', then: 'idle' }) : h('span')), h('h2', {}, 'Ask Clavia'), h('p', {}, 'Ask about this contract, or have it flagged and redrafted against the playbook.')));
    const waiting = S.flow && openQ();
    for (const m of S.thread) {
      if (m.q && !m.answered && !m.stopped) continue;     /* it is docked above the box */
      if (m.who === 'me') th.append(h('div', { class: 'jv-amsg jv-you' }, m.quote ? h('div', { class: 'jv-actx' }, `“${clip(m.quote, 90)}”`) : null, h('div', { class: 'jv-abubble' }, m.text)));
      else {
        const box = h('div', { class: 'jv-amsg jv-jev lb-bot' }, steps(m));
        if (m.trace?.length) box.append(h('div', { class: 'lb-trace' }, traceEl(m.trace, { open: m.traceOpen ?? true, busy: !!m.pending, onToggle: o => { m.traceOpen = o; m.touched = true; } })));
        if (!m.pending && m.thought && !m.thought.dismissed) { box.append(h('div', { class: 'lb-thoughts' }, quill('static', 'lb-sq'), h('span', {}, 'Thoughts'))); const c = thoughtCard(m, paint); if (c) box.append(c); }
        if (!m.pending && m.flow) { if (m.text) box.append(h('p', { class: 'jv-atext' }, m.text)); if (m.card) box.append(m.card()); }
        else if (!m.pending) {
          box.append(h('p', { class: 'jv-atext' }, m.text),
            h('div', { class: 'lb-react' }, ...[['M8 8h10v11H8zM6 16V5h10', 'Copy'], ['M7 11v8M7 11l3-6c1.500 0 2 1 2 2l-.5 3H18a2 2 0 0 1 2 2.300l-1 5A2 2 0 0 1 17 19H7', 'Good answer'], ['M7 13V5M7 13l3 6c1.500 0 2-1 2-2l-.5-3H18a2 2 0 0 0 2-2.300l-1-5A2 2 0 0 0 17 5H7', 'Not helpful']].map(([d, t]) => h('button', { class: 'lb-ib', type: 'button', title: t, 'aria-label': t, html: IC(`<path d="${d}"/>`, 14), onclick: (e) => { if (t === 'Copy') { navigator.clipboard?.writeText(m.text); toast('Copied'); } else e.currentTarget.classList.toggle('on'); } }))));
        }
        th.append(box);
      }
    }
    wrap.append(th);
    const ta = h('textarea', { rows: '1', placeholder: 'Ask anything, or hand over a piece of work\u2026', 'aria-label': `Ask about ${r.id}` }); ta.value = draft;
    const go = h('button', { class: 'jv-send lb-go', type: 'button', 'aria-label': 'Send', html: IC('<path d="M12 19V5M5 12l7-7 7 7"/>', 15) });
    const sync = () => { go.classList.toggle('ready', !!ta.value.trim()); go.disabled = !ta.value.trim(); };
    const send = () => { const t = ta.value.trim(); if (!t) return; draft = ''; respond(t, S.chipOff ? null : ctx.selection && ctx.selection()); };
    ta.addEventListener('input', () => { draft = ta.value; sync(); ta.style.height = 'auto'; ta.style.height = Math.min(ta.scrollHeight, 140) + 'px'; });
    ta.addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } });
    go.addEventListener('click', send); sync();
    const plus = h('button', { class: 'jv-askplus', type: 'button', 'data-tip': 'Add Files', 'aria-label': 'Add files', html: IC('<path d="M12 5v14M5 12h14"/>', 16) });
    const chip = sel && !S.chipOff ? h('div', { class: 'lb-chip' }, h('span', { html: IC('<path d="M5 6h14v9H10l-4 3.500V15H5z"/>', 12) }), h('span', { class: 'lb-chip-t' }, clip(sel.text, 60)), h('button', { type: 'button', 'aria-label': 'Ask about the whole document', onclick: () => { S.chipOff = true; paint(); }, html: X })) : null;
    if (waiting) wrap.append(h('div', { class: 'wr-tray' }, waiting.q()));
    const foot = !waiting && S.flow && S.foot && S.foot();
    if (foot) wrap.append(foot);     /* a piece of work keeps its actions in reach */
    wrap.append(h('div', { class: 'jv-askbox lb-askbox' }, chip, h('div', { class: 'jv-askrow lb-row' }, ta, h('div', { class: 'lb-tools' }, plus, h('span', { class: 'jv-grow' }), h('button', { class: 'lb-mic', type: 'button', 'aria-label': 'Dictate', html: IC('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', 17, 1.300) }), go))));
    pane.replaceChildren(wrap);
    th.scrollTop = th.scrollHeight;
  };

  const paint = () => (which === 'ask' ? ask() : playbooks());
  /* the chip follows the selection: look again whenever the pane is shown */
  new MutationObserver(() => { if (!pane.hidden && which === 'ask' && !pane.contains(document.activeElement)) paint(); }).observe(pane, { attributes: true, attributeFilter: ['hidden'] });
  paint();
  /* what a host screen can drive: put a question to the agent, start a playbook read */
  pane.lb = { S, paint, menuAt, diff, mark: (d) => h('span', { class: 'jv-ic ' + dotCls[d], html: dotIc(d) }), read: reading, wordings, why: whyText, send: (t) => respond(t, S.chipOff ? null : ctx.selection && ctx.selection()), pbs: allPb, run: (id) => { const pb = allPb().find(p => p.id === id); if (pb) startRun(pb); }, counts };
  return pane;
}
