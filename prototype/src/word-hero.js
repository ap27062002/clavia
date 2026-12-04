/* ==================================================================
   Clavia in Word, as one screen.

   The agent is the product, so the add-in is one screen, not two tabs:
   the agent in the middle, and under it a short list of widgets, each a
   plain line item (playbook check, what needs attention, the current
   selection, suggested questions). Which widgets show, and in what
   order, is the user's: Customise switches them on and off and moves
   them, a cross on a line removes it, and the choice is remembered.

   A conversation and a playbook reading are places you go from here and
   come back from, not tabs. Both are the existing panes, driven through
   pane.lb (see rqLegalBrain), so nothing about the readings changed.
   ================================================================== */

const WH_KEY = 'clavia-wa-layout-v5';
const WH_DEFAULT = [{ id: 'playbook' }, { id: 'workflow' }];

function waHero(r, bridge) {
  const IC = (d, n = 16, sw = 1.5) => `<svg viewBox="0 0 24 24" width="${n}" height="${n}" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const clip = (t, n) => { t = String(t || '').replace(/\s+/g, ' ').trim(); return t.length > n ? t.slice(0, n - 1).replace(/[\s,;.]+\S*$/, '') + '…' : t; };
  const dotIc = d => (typeof adMark === 'function' ? adMark(d) : '');
  const dotCls = { bad: 'jv-unacceptable', warn: 'jv-fallback', good: 'jv-preferred', gap: 'jv-missing' };

  let layout; try { layout = JSON.parse(localStorage.getItem(WH_KEY)); } catch {}
  if (!Array.isArray(layout) || !layout.length) layout = WH_DEFAULT.map(w => ({ ...w }));
  const save = () => { try { localStorage.setItem(WH_KEY, JSON.stringify(layout)); } catch {} };
  let view = 'home';

  const back = () => { view = 'home'; show(); };
  const ask = rqLegalBrain(r, back, 'ask', bridge), pbp = rqLegalBrain(r, back, 'playbooks', bridge);
  const lb = ask.lb, S = lb.S;
  /* what the agent says to a general question, from this document and its latest reading */
  bridge.answer = text => {
    const bl = bridge.blocks ? bridge.blocks() : []; const secs = []; let c = null;
    for (const b of bl) { if (b.t === 'h1' && bl.indexOf(b) > 1) { c = { head: b.v.replace(/^\s*\d+[.)]?\s*/, ''), body: '' }; secs.push(c); } else if (c && b.t === 'p') c.body += ' ' + b.v; }
    const first = t => (String(t).replace(/^\s*\d+(\.\d+)*\s*/, '').trim().match(/^.*?[.;](\s|$)/) || [t])[0].trim();
    const wf = /^run workflow:\s*(.+)$/i.exec(text);
    if (wf) return `Started \u201c${wf[1]}\u201d. I will read the document, work through each step and show you what I did; nothing is sent or changed without your say-so.`;
    const mk = marks().filter(m => m.dot === 'bad' || m.dot === 'warn');
    if (/risk|concern|worry|issue|differ|fallback/i.test(text)) return mk.length
      ? `The clauses furthest from our position are ${mk.slice(0, 4).map(m => m.head).join(', ')}. Ask me to redraft any of them, or use Fix on the Needs attention list.`
      : 'Run the playbook first and I will say where this agreement misses our positions.';
    if (/summar|key|terms|overview/i.test(text)) return secs.length
      ? `This agreement has ${secs.length} sections. ${secs.slice(0, 5).map(x => `${x.head}: ${clip(first(x.body), 120)}`).join(' ')}`
      : 'I could not find any sections in the document yet.';
    return `I am reading ${secs.length} sections${secs.length ? ' (' + secs.map(x => x.head).slice(0, 4).join(', ') + (secs.length > 4 ? '\u2026' : '') + ')' : ''}. Ask about a clause, select text for me to work on, or run a playbook.`;
  };
  const cur = () => { const pb = lb.pbs().find(p => p.id === S.cur) || lb.pbs()[0]; return { pb, run: pb && S.runs[pb.id] }; };
  const marks = () => { const { run } = cur(); return run && run.done ? run.marks : []; };
  const toAgent = text => { lb.send(text); view = 'chat'; show(); };
  const openPlaybook = () => { view = 'playbook'; show(); };
  const runIt = () => { const { pb } = cur(); if (!pb) return; lb.run(pb.id); openPlaybook(); };

  /* ── the widgets: each one a line item in a single column ──────── */
  const row = (m, onclick) => h('button', { class: 'wh-r', type: 'button', onclick }, h('span', { class: 'jv-ic ' + dotCls[m.dot], html: dotIc(m.dot) }), h('span', { class: 'wh-rt' }, m.head));
  const WIDGETS = {
    playbook: {
      name: 'Run a playbook', icon: '<path d="M4 6c0-.6.4-1 1-1h6v13H5c-.6 0-1-.4-1-1zM20 6c0-.6-.4-1-1-1h-6v13h6c.6 0 1-.4 1-1z"/>', desc: 'Read this document against a playbook and see where it stands.',
      render() {
        const { pb, run } = cur(); const done = run && run.done;
        const ic = h('span', { class: 'wh-pi', html: IC(WIDGETS.playbook.icon, 18, 1.500) });
        const line = (title, sub, btn) => h('div', { class: 'wh-one' }, ic, h('span', { class: 'wh-name' }, title, sub ? h('small', {}, sub) : null), btn);
        if (!pb) return { bare: true, body: line('Run a playbook', 'No playbooks yet') };
        if (run && !done) return { bare: true, body: line('Run a playbook', `Reading ${run.shown} of ${run.marks.length}`) };
        if (done) {
          const c = lb.counts(run.marks), dot = (k, n) => h('span', { class: 'wh-d ' + k }, h('i'), String(n));
          const doc = h('span', { class: 'wh-doc', html: IC('<rect x="4.500" y="2.500" width="15" height="19" rx="2.500"/><path d="M8.500 9h7M8.500 12.500h7M8.500 16h7"/>', 24, 1.100) });
          return { bare: true, body: h('div', { class: 'wh-one wh-done', onclick: openPlaybook }, doc,
            h('span', { class: 'wh-name' }, h('span', { class: 'wh-nm' }, clip(pb.name, 26), h('em', { class: 'wh-cur' }, 'Current')), h('span', { class: 'wh-dots' }, dot('bad', c.bad), dot('warn', c.warn), dot('good', c.good))),
            h('button', { class: 'wh-btn ghost', type: 'button', onclick: (e) => { e.stopPropagation(); lb.run(pb.id); openPlaybook(); }, html: IC('<path d="M20 12a8 8 0 1 1-2.600-5.900"/><path d="M20 4v5h-5"/>', 14, 1.600) + ' Re-run' })) };
        }
        return { bare: true, body: line('Run a playbook', '', h('button', { class: 'wh-btn', type: 'button', onclick: () => { lb.run(pb.id); openPlaybook(); } }, 'Run')) };
      },
    },
    workflow: {
      name: 'Run a workflow', icon: '<circle cx="6" cy="6" r="2"/><circle cx="18" cy="12" r="2"/><circle cx="6" cy="18" r="2"/><path d="M8 6h4a4 4 0 0 1 4 4v0M8 18h4a4 4 0 0 0 4-4v0"/>', desc: 'Hand a multi-step piece of work to the agent, such as triage, redline and brief.',
      render() {
        const ic = h('span', { class: 'wh-pi', html: IC(WIDGETS.workflow.icon, 18, 1.500) });
        return { bare: true, body: h('div', { class: 'wh-one' }, ic, h('span', { class: 'wh-name' }, 'Run a workflow'), h('button', { class: 'wh-btn', type: 'button', onclick: pickWorkflow }, 'Run')) };
      },
    },
    issues: {
      name: 'Needs attention', icon: '<path d="M12 4 3 20h18z"/><path d="M12 10v4.500M12 17.200v.1"/>', desc: 'The clauses that miss your position, with a one-tap fix by the agent.',
      render() {
        const ms = marks().filter(m => m.dot === 'bad' || m.dot === 'warn' || m.dot === 'gap').sort((a, b) => ({ bad: 0, warn: 1, gap: 2 }[a.dot] - { bad: 0, warn: 1, gap: 2 }[b.dot]));
        if (!ms.length) return { meta: '', body: h('div', { class: 'wh-sub' }, marks().length ? 'Everything reads on position.' : 'Run the playbook and what needs attention appears here.') };
        return { meta: String(ms.length), body: h('div', {}, ...ms.slice(0, 2).map(m => h('div', { class: 'wh-fix' }, row(m, () => bridge.goTo && bridge.goTo(m.head)), h('button', { class: 'wh-chip', type: 'button', onclick: () => toAgent(`Redraft ${m.head} to our starting position`) }, 'Fix')))) };
      },
    },
    selection: {
      name: 'Selection', icon: '<path d="M5 6h14M5 11h14M5 16h8"/>', desc: 'What you have highlighted, and what the agent can do with it.',
      render() {
        const sel = bridge.selection && bridge.selection();
        if (!sel) return { meta: '', body: h('div', { class: 'wh-sub' }, 'Select text in the document to work on it.') };
        return { meta: '', body: h('div', {}, h('div', { class: 'wh-q' }, '\u201c' + clip(sel.text, 120) + '\u201d'),
          h('div', { class: 'wh-acts' }, h('button', { class: 'wh-chip', type: 'button', onclick: () => toAgent('Explain this clause') }, 'Explain'), h('button', { class: 'wh-chip', type: 'button', onclick: () => toAgent('Redraft this to be more favourable to us') }, 'Redraft'))) };
      },
    },
    document: {
      name: 'Document', icon: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6"/>', desc: 'Size and shape of the agreement the agent is reading.',
      render() {
        const bl = bridge.blocks ? bridge.blocks() : [], words = bl.reduce((n, b) => n + String(b.v).split(/\s+/).filter(Boolean).length, 0), heads = bl.filter(b => b.t === 'h1').length;
        return { meta: '', body: h('div', { class: 'wh-sub' }, `${heads} sections \u00b7 ${words.toLocaleString()} words`) };
      },
    },
    prompts: {
      name: 'Suggested questions', icon: '<path d="M12 4v4M12 16v4M4 12h4M16 12h4"/>', desc: 'Things worth asking, one tap away.',
      render() {
        const P = ['Summarise the key commercial terms', 'What are the biggest risks for us?', 'Redraft the term clause', 'Which clauses differ from our fallback positions?'];
        return { meta: '', body: h('div', {}, ...P.slice(0, 2).map(t => h('button', { class: 'wh-p', type: 'button', onclick: () => toAgent(t) }, t))) };
      },
    },
  };

  /* ── every chat flow, in buckets ─────────────────────────────────
     The 58 flows the app already knows (flows.js), grouped by what the
     person is trying to do. The list is read from there, so a flow
     added to the app turns up here under its bucket. */
  const BUCKETS = [
    { k: 'pb', n: 'Redline against a playbook', d: 'Mark a document up against one or more playbooks' },
    { k: 'doc', n: 'Redline against a document', d: 'Compare drafts with the agreement we signed, or with each other' },
    { k: 'shared', n: 'Pick up a shared draft', d: 'A draft that arrived in Slack, Teams or a direct message' },
    { k: 'tpl', n: 'Draft from a template', d: 'Start from one of ours, an upload, SharePoint or an email' },
    { k: 'val', n: 'Draft from values', d: 'Fill a template from a spreadsheet or the details someone sent' },
    { k: 'mk', n: 'Make a template', d: 'From signed agreements or from a playbook' },
    { k: 'tr', n: 'Translate a template', d: 'One of ours, or one somebody sent' },
    { k: 'out', n: 'Outputs from a redline', d: 'Turn the analysis into a memo, a deck, an email or a table' },
    { k: 'tone', n: 'Notes in my voice', d: 'Write and redraft the way you do, with what the agent remembers' },
    { k: 'req', n: 'Work from a request', d: 'Status, updates, what to do today, and negotiating a point' },
  ];
  const flowsAll = () => {
    const L = typeof RD_FLOWS !== 'undefined' ? RD_FLOWS : [], T = typeof TP_FLOWS !== 'undefined' ? TP_FLOWS : [], M = typeof RD_MORE_FLOWS !== 'undefined' ? RD_MORE_FLOWS : [],
      E = typeof EM_FLOWS !== 'undefined' ? EM_FLOWS : [], W = typeof WK_FLOWS !== 'undefined' ? WK_FLOWS : [];
    const clean = n => String(n).replace(/^\d+[a-z]? \u00b7 /, '');
    const out = [];
    for (const f of L) out.push({ ...f, b: (f.pb || f.pbs || f.pbFile) ? 'pb' : /draft (somebody|another)/i.test(f.n) ? 'shared' : 'doc' });
    for (const f of T) out.push({ ...f, b: /^Make/i.test(f.n) ? 'mk' : /^Translate/i.test(f.n) ? 'tr' : /values|details/i.test(f.n) ? 'val' : 'tpl' });
    for (const f of M) out.push({ ...f, b: 'out' });
    for (const f of E) out.push({ ...f, b: 'tone' });
    for (const f of W) out.push({ ...f, b: 'req' });
    return out.map(f => ({ ...f, title: clean(f.n) }));
  };
  function pickWorkflow() {
    const all = flowsAll(); let q = '', only = null;
    const panel = h('div', { class: 'wh-panel' });
    const shut = () => { panel.classList.remove('open'); setTimeout(() => panel.remove(), 260); };
    const search = h('input', { type: 'search', placeholder: 'Search ' + all.length + ' flows', 'aria-label': 'Search workflows' });
    const chips = h('div', { class: 'wh-chips' });
    const list = h('div', { class: 'wh-fl' });
    const run = f => { shut(); toAgent('Run workflow: ' + f.title); };
    const paint = () => {
      const k = q.trim().toLowerCase();
      const hit = f => (!only || f.b === only) && (!k || (f.title + ' ' + (f.note || '')).toLowerCase().includes(k));
      chips.replaceChildren(h('button', { type: 'button', class: 'wh-fc' + (!only ? ' on' : ''), onclick: () => { only = null; paint(); } }, 'All ', h('i', {}, String(all.length))),
        ...BUCKETS.map(bk => h('button', { type: 'button', class: 'wh-fc' + (only === bk.k ? ' on' : ''), onclick: () => { only = only === bk.k ? null : bk.k; paint(); } }, bk.n, ' ', h('i', {}, String(all.filter(f => f.b === bk.k).length)))));
      list.replaceChildren();
      let n = 0;
      for (const bk of BUCKETS) {
        const fs = all.filter(f => f.b === bk.k && hit(f)); if (!fs.length) continue; n += fs.length;
        list.append(h('section', { class: 'wh-fb' }, h('header', {}, h('b', {}, bk.n), h('span', {}, String(fs.length)), h('small', {}, bk.d)),
          ...fs.map(f => h('button', { class: 'wh-fr', type: 'button', onclick: () => run(f) }, h('span', { class: 'wh-ft' }, f.title, f.note ? h('small', {}, f.note) : null), h('span', { class: 'wh-fgo', html: IC('<path d="m9 6 6 6-6 6"/>', 14, 1.600) })))));
      }
      if (!n) list.append(h('p', { class: 'wh-fe' }, all.length ? 'No flow matches that.' : 'The flow list is not loaded.'));
    };
    search.addEventListener('input', () => { q = search.value; paint(); });
    search.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Escape') shut(); });
    panel.append(h('div', { class: 'wh-ph' }, h('button', { type: 'button', 'aria-label': 'Back', onclick: shut, html: IC('<path d="m15 6-6 6 6 6"/>', 18, 1.600) }), h('b', {}, 'Run a workflow'), h('span', { class: 'wh-pc' }, String(all.length))),
      h('label', { class: 'wh-fs' }, h('span', { html: IC('<circle cx="11" cy="11" r="6.500"/><path d="m16 16 4.500 4.500"/>', 16, 1.700) }), search), chips, list);
    paint(); root.append(panel); requestAnimationFrame(() => panel.classList.add('open'));
  }

  /* ── the board ──────────────────────────────────────────────── */
  const grid = h('div', { class: 'wh-list' });
  let gridSig = '';
  const paintGrid = (force) => {
    const { run } = cur(); const sel = bridge.selection && bridge.selection();
    const sig = JSON.stringify([layout, run && [run.shown, run.done], sel && sel.text, bridge.blocks ? bridge.blocks().length : 0]);
    if (!force && sig === gridSig) return; gridSig = sig;
    grid.replaceChildren();
    layout.forEach((w, i) => {
      const def = WIDGETS[w.id]; if (!def) return;
      const out = def.render();
      const hide = h('button', { class: 'wh-hide', type: 'button', 'aria-label': 'Remove ' + def.name, 'data-tip': 'Remove', onclick: () => { layout.splice(i, 1); save(); paintGrid(true); }, html: IC('<path d="M6 6l12 12M18 6 6 18"/>', 13, 1.600) });
      if (out.bare) { grid.append(h('section', { class: 'wh-s bare', 'data-id': w.id }, out.body, hide)); return; }
      grid.append(h('section', { class: 'wh-s', 'data-id': w.id },
        h('header', {}, h('span', { class: 'wh-si', html: IC(def.icon, 15, 1.500) }), h('span', { class: 'wh-st' }, def.name), out.meta ? h('span', { class: 'wh-meta' }, out.meta) : null, h('span', { class: 'wh-grow' }),
          h('button', { class: 'wh-hide', type: 'button', 'aria-label': 'Remove ' + def.name, 'data-tip': 'Remove', onclick: () => { layout.splice(i, 1); save(); paintGrid(true); }, html: IC('<path d="M6 6l12 12M18 6 6 18"/>', 13, 1.600) })),
        out.body));
    });
  };

  const customise = () => {
    const dim = h('div', { class: 'wh-sheet-dim' }), shut = () => dim.remove();
    dim.addEventListener('mousedown', e => { if (e.target === dim) shut(); });
    const body = h('div', { class: 'wh-gal' });
    const paint = () => {
      const ids = [...layout.map(w => w.id), ...Object.keys(WIDGETS).filter(id => !layout.some(w => w.id === id))];
      body.replaceChildren(...ids.map(id => {
        const d = WIDGETS[id], i = layout.findIndex(w => w.id === id), on = i >= 0;
        const mv = (dir, svg) => h('button', { class: 'wh-mv', type: 'button', 'aria-label': dir < 0 ? 'Move up' : 'Move down', disabled: !on || i + dir < 0 || i + dir >= layout.length ? 'true' : null,
          onclick: () => { [layout[i], layout[i + dir]] = [layout[i + dir], layout[i]]; save(); paintGrid(true); paint(); }, html: IC(svg, 14, 1.600) });
        const sw = h('button', { class: 'wh-sw' + (on ? ' on' : ''), type: 'button', role: 'switch', 'aria-checked': String(on), 'aria-label': d.name,
          onclick: () => { if (on) layout.splice(i, 1); else layout.push({ id }); save(); paintGrid(true); paint(); } }, h('i'));
        return h('div', { class: 'wh-gi' + (on ? '' : ' off') }, h('div', { class: 'wh-gt' }, h('b', {}, d.name), h('span', {}, d.desc)), mv(-1, '<path d="m6 15 6-6 6 6"/>'), mv(1, '<path d="m6 9 6 6 6-6"/>'), sw);
      }));
    };
    paint();
    dim.append(h('div', { class: 'wh-sheet' }, h('div', { class: 'wh-sheet-h' }, h('b', {}, 'Widgets'), h('button', { class: 'wh-ico', type: 'button', 'aria-label': 'Close', onclick: shut, html: IC('<path d="M6 6l12 12M18 6 6 18"/>', 16) })),
      h('p', { class: 'wh-sheet-p' }, 'Choose what sits under the agent, and in what order.'), body));
    root.append(dim);
  };

  /* the agent, in the middle */
  const ta = h('textarea', { rows: '2', placeholder: 'Ask anything, or hand over a piece of work\u2026', 'aria-label': 'Ask Clavia' });
  const go = h('button', { class: 'wh-go', type: 'button', 'aria-label': 'Send', html: IC('<path d="M12 19V5M5 12l7-7 7 7"/>', 18, 1.400) });
  const sync = () => { go.classList.toggle('ready', !!ta.value.trim()); };
  const send = () => { const t = ta.value.trim(); if (!t) return; ta.value = ''; sync(); toAgent(t); };
  ta.addEventListener('input', () => { sync(); ta.style.height = 'auto'; ta.style.height = Math.min(Math.max(ta.scrollHeight, 48), 140) + 'px'; });
  ta.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } });
  go.onclick = send;
  const PROMPTS = ['Summarise the key commercial terms', 'What are the biggest risks for us?', 'Redraft the term clause', 'Which clauses differ from our fallback positions?'];
  const promptsBtn = h('button', { class: 'wh-tool', type: 'button', 'aria-label': 'Prompts', 'data-tip': 'Prompts', html: IC('<path d="M4 6h10M4 12h6M4 18h6"/><path d="m15 13 1.200 2.800L19 17l-2.800 1.200L15 21l-1.200-2.800L11 17l2.800-1.200z"/>', 18, 1.400) });
  /* a short list under whatever opened it */
  const menuAt = (anchor, items, pick, cur) => {
    document.querySelector('.wh-menu')?.remove();
    const m = h('div', { class: 'wh-menu' }, ...items.map(t => h('button', { type: 'button', class: t === cur ? 'on' : '', onclick: () => { m.remove(); pick(t); } }, t)));
    root.append(m);
    const rc = anchor.getBoundingClientRect(), rr = root.getBoundingClientRect();
    m.style.left = Math.max(8, Math.min(rc.left - rr.left, rr.width - m.offsetWidth - 8)) + 'px'; m.style.top = (rc.bottom - rr.top + 6) + 'px';
    setTimeout(() => addEventListener('click', () => m.remove(), { once: true }), 0);
  };
  const pickPrompt = t => { ta.value = t; sync(); ta.focus(); };
  promptsBtn.onclick = (e) => { e.stopPropagation(); waPromptMenu(promptsBtn, ta, pickPrompt); };
  const pill = h('div', { class: 'wh-pill' }, ta,
    h('div', { class: 'wh-tools' }, h('button', { class: 'wh-tool', type: 'button', 'aria-label': 'Add files', 'data-tip': 'Add files', html: IC('<path d="M12 5v14M5 12h14"/>', 20, 1.300) }), promptsBtn, h('span', { class: 'wh-grow' }),
      h('button', { class: 'wh-tool', type: 'button', 'aria-label': 'Dictate', 'data-tip': 'Dictate', html: IC('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', 18, 1.300) }), go));
  const chev = IC('<path d="m7 10 5 5 5-5"/>', 14, 1.600);
  const MODES = ['Auto', 'Quick', 'Thorough'];
  let mode = 'Auto';
  const promptsLbl = h('button', { class: 'wh-sel', type: 'button', html: 'Prompts ' + chev, onclick: (e) => { e.stopPropagation(); waPromptMenu(promptsLbl, ta, pickPrompt); } });
  const modeLbl = h('button', { class: 'wh-sel', type: 'button', html: mode + ' ' + chev, onclick: (e) => { e.stopPropagation(); menuAt(modeLbl, MODES, t => { mode = t; modeLbl.innerHTML = mode + ' ' + chev; }, mode); } });
  const belowRow = h('div', { class: 'wh-below' }, promptsLbl, h('span', { class: 'wh-grow' }), modeLbl);
  const hour = new Date().getHours(), hi = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  const hero = h('div', { class: 'wh-hero' },
    typeof quillEl === 'function' ? quillEl('greet', { cls: 'wh-quill', then: 'idle' }) : h('span'),
    h('h2', {}, 'How can I help you today?'), pill, belowRow);
  const editBtn = h('button', { class: 'wh-edit', type: 'button', 'aria-label': 'Customise widgets', 'data-tip': 'Customise', onclick: () => customise(), html: IC('<circle cx="15.500" cy="8" r="2.300"/><path d="M5 8h8.200M17.800 8H19"/><circle cx="8.500" cy="16" r="2.300"/><path d="M5 16h1.200M10.800 16H19"/>', 20, 1.300) });
  const home = h('div', { class: 'wh-home' }, h('div', { class: 'wh-top' }, h('span', { class: 'wh-brand' }, 'Clavia'), h('span', { class: 'wh-grow' }), editBtn), hero, grid);

  /* the places you go from here */
  const sub = (title, el) => h('div', { class: 'wh-view' }, h('div', { class: 'wh-bk' }, h('button', { type: 'button', onclick: back, html: IC('<path d="m15 6-6 6 6 6"/>', 16, 1.600) + ' Clavia' }), h('b', {}, title)), el);
  const root = h('div', { class: 'wh' });
  const views = { home, chat: sub('Conversation', ask), playbook: sub('Playbook', pbp) };
  function show() {
    for (const [k, el] of Object.entries(views)) { el.hidden = k !== view; if (!root.contains(el)) root.append(el); }
    if (view === 'home') { gridSig = ''; paintGrid(true); }
  }
  show();
  /* a reading in progress, or a new selection, shows up on the board without being asked */
  const tick = setInterval(() => { if (!root.isConnected) return clearInterval(tick); if (view === 'home') paintGrid(); }, 700);
  return { el: root, show: () => {}, refresh: () => view === 'home' && paintGrid() };
}

/* The Prompts menu, as the main Clavia composer draws it: the same shelf
   (promptLib), the same pins, edit and delete, the same New prompt, and
   the same classes, so it looks and behaves like the one on the home page. */
function waPromptMenu(anchor, ta, onPick) {
  document.querySelectorAll('.promptmenu.wa-pm').forEach(m => m.remove());
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const RIC = d => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>';
  const PIN_IC = RIC('<path d="M9.2 3.8h5.6l-.7 5.1 3.1 3.1H6.8l3.1-3.1z"/><path d="M12 12v7.5"/>');
  const PROMPT_IC = '<svg class="pl-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 3.6h7.3l4.2 4.2v12.6H6.5z"/><path d="M13.6 3.6v4.4h4.4"/><path d="M9.2 12.4h5.6M9.2 16h3.4"/></svg>';
  const EDIT_IC = RIC('<path d="M4.6 19.4l3.1-.8 9.6-9.6a1.9 1.9 0 0 0-2.7-2.7l-9.6 9.6z"/><path d="M13.4 7.4l3.2 3.2"/>');
  const DEL_IC = RIC('<path d="M4.8 6.6h14.4"/><path d="M9.4 6.6V4.9h5.2v1.7"/><path d="M6.6 6.6l.9 12.1a1.4 1.4 0 0 0 1.4 1.3h6.2a1.4 1.4 0 0 0 1.4-1.3l.9-12.1"/>');
  const pinned = n => { try { return (state.pinnedPrompts || []).includes(n); } catch { return false; } };
  const pin = n => { try { const on = state.pinnedPrompts || []; state.pinnedPrompts = on.includes(n) ? on.filter(x => x !== n) : [...on, n]; if (typeof save === 'function') save(); if (typeof toast === 'function') toast(on.includes(n) ? 'Unpinned.' : 'Pinned to the top.'); } catch {} };
  const menu = h('div', { class: 'plusmenu promptmenu afloat wa-pm' });
  menu.innerHTML = '<div class="pl-find"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg><input type="search" class="pl-q" placeholder="Search prompts" aria-label="Search prompts"></div><div class="pl-list"></div><div class="pl-foot"><button type="button" class="pl-fa pl-new">New prompt</button></div>';
  document.body.append(menu);
  const shut = () => { menu.remove(); document.removeEventListener('click', away); };
  const away = e => { if (!menu.contains(e.target)) shut(); };
  setTimeout(() => document.addEventListener('click', away), 0);
  menu.addEventListener('click', e => e.stopPropagation());
  const listEl = menu.querySelector('.pl-list'), qEl = menu.querySelector('.pl-q');
  const paint = q => {
    const LIB = typeof promptLib === 'function' ? promptLib() : PROMPT_LIB;
    const hits = LIB.map((p, i) => [p, i]).filter(([p]) => !q || (p.n + ' ' + p.d).toLowerCase().includes(q.toLowerCase()));
    const on = hits.filter(([p]) => pinned(p.n)), off = hits.filter(([p]) => !pinned(p.n));
    const rows = list => list.map(([p, i]) => '<span class="pl-row' + (pinned(p.n) ? ' pinned' : '') + '"><button type="button" class="pl-pick" data-lib="' + i + '">' + PROMPT_IC + '<span class="lbl"><span class="nmm">' + esc(p.n) + '</span></span></button><span class="pl-acts">'
      + '<button type="button" class="pl-act" data-edit="' + i + '" aria-label="Edit ' + esc(p.n) + '" data-tip="Edit">' + EDIT_IC + '</button>'
      + '<button type="button" class="pl-act" data-del="' + i + '" aria-label="Delete ' + esc(p.n) + '" data-tip="Delete">' + DEL_IC + '</button>'
      + '<button type="button" class="pl-act pl-pin" data-pin="' + i + '" aria-label="' + (pinned(p.n) ? 'Unpin' : 'Pin') + ' ' + esc(p.n) + '" data-tip="' + (pinned(p.n) ? 'Unpin' : 'Pin') + '">' + PIN_IC + '</button></span></span>').join('');
    listEl.innerHTML = hits.length ? (on.length ? '<p class="pl-sec">Pinned</p>' + rows(on) + (off.length ? '<hr class="pl-rule">' : '') : '') + rows(off) : '<p class="pl-empty">Nothing in the library matches that.</p>';
    listEl.querySelectorAll('.pl-row').forEach(r => r.addEventListener('click', e => {
      e.stopPropagation();
      const pn = e.target.closest('[data-pin]'); if (pn) { pin(LIB[+pn.dataset.pin].n); paint(qEl.value.trim()); return; }
      const del = e.target.closest('[data-del]');
      if (del) { const p = LIB[+del.dataset.del]; shut(); openConfirm({ title: 'Delete “' + p.n + '”?', body: p.mine ? 'It goes off your shelf for good. This cannot be undone.' : 'This one ships with Clavia. Deleting it takes it off your shelf; it stays with everyone else.', confirm: 'Delete prompt', onYes: () => { promptDelete(p.n); if (typeof toast === 'function') toast('“' + p.n + '” removed from your prompts.'); } }); return; }
      const ed = e.target.closest('[data-edit]');
      if (ed) { const p = LIB[+ed.dataset.edit]; shut(); openPromptEditor(p, next => { promptUpdate(p.n, next); if (typeof toast === 'function') toast('Saved to your prompts.'); }); return; }
      const hit = r.querySelector('[data-lib]'); if (!hit) return;
      shut(); const p = LIB[+hit.dataset.lib]; onPick(p.t);
      const at = p.t.indexOf('['); if (at >= 0) ta.setSelectionRange(at, p.t.indexOf(']', at) + 1);
    }));
  };
  paint('');
  menu.querySelector('.pl-new').addEventListener('click', e => { e.stopPropagation(); shut(); openPromptEditor({ n: '', t: '', mine: true }, p => { promptUpdate(p.n, p); if (typeof toast === 'function') toast('“' + p.n + '” is on your shelf.'); }, { create: true }); });
  qEl.addEventListener('input', () => paint(qEl.value.trim()));
  qEl.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Escape') shut(); });
  const rc = anchor.getBoundingClientRect(), w = 300;
  menu.style.width = w + 'px'; menu.style.left = Math.max(8, Math.min(rc.left, innerWidth - w - 8)) + 'px';
  const room = innerHeight - rc.bottom - 20; menu.style.maxHeight = Math.max(240, room) + 'px'; menu.style.top = Math.round(rc.bottom + 8) + 'px';
  qEl.focus({ preventScroll: true });
}
