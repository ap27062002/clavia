/* The rest of the Actions, all in the chat. The list is the only screen of its own: pressing a
   row starts a chat, what has to be decided is a clarifying card, what has to be checked is the
   mapping card, and the result is a reply. Rule-based, on sample data. */

function waSession(bridge, chat, said, begin) {
  const k = wrSession(bridge, chat), { S, me, bot } = k;
  let again = null;
  const ask = (text, options, extra, free) => k.ask(text, options, extra, free);
  const acts = (...x) => h('div', { class: 'wt-acts' }, ...x);
  const doc = () => wtDoc(bridge);
  /* a piece of writing: editable, and nothing leaves the chat until a button says so */
  const draft = (say, title, text, steps, extra = () => []) => bot(say, () => {
    const t = h('textarea', { class: 'wt-ta wf-draft', rows: '14', 'aria-label': title }); t.value = text;
    return h('div', { class: 'wr-card' }, t, acts(...extra(t), wfBtn('Download Word file', () => wfDoc(title.replace(/\W+/g, '-').toLowerCase().slice(0, 40) + '.doc', title, wfHtml(t.value)), true), wfBtn('Copy', b => wfCopy(t.value, b), true)));
  }, steps);
  function follow(text) {
    if (/\b(again|another|start over|something else|change)\b/i.test(text) && again) { me(text); again(); return true; }
    return false;
  }
  return { k, S, me, bot, ask, acts, bridge, doc, draft,
    start: () => { k.fresh(); S.flow = follow; me(said); again = () => begin(); begin(); },
    set follow(fn) { const base = follow; S.flow = t => fn(t) || base(t); } };
}
/* values going into the open document: change cards, each written in when it is accepted */
/* how a value goes into the open document when it is accepted, and comes out again */
function waHow(c, paras, picks) {
  const where = new Map();   /* paragraph -> how it reads now, and the edit that made it so */
  const once = value => paras.reduce((n, b) => n + (b.v || '').split(value).length - 1, 0) === 1;
  const write = at => {
    const p = where.get(at) || { now: paras[at].v, id: null }; where.set(at, p);
    if (p.id && c.bridge.canUndoReplace) { c.bridge.undo(p.id); p.id = null; p.now = paras[at].v; }
    const list = picks.filter(x => x.v.at === at && x.state === 'ok');
    if (!list.length) return;
    let next = paras[at].v;
    [...list].sort((a, b) => b.v.start - a.v.start).forEach(x => { next = next.slice(0, x.v.start) + x.to + next.slice(x.v.start + x.v.value.length); });
    /* a value found in only one place is swapped where it stands, which keeps the marks around it */
    p.id = c.bridge.replace && list.every(x => once(x.v.value)) ? c.bridge.replace(list.map(x => [x.v.value, x.to])) : c.bridge.edit(p.now, next);
    p.now = next;
  };
  return {
    view: x => { const k = x.v.quote.indexOf(x.v.value), pre = x.v.pre ?? x.v.quote.slice(0, Math.max(0, k)); return { before: pre + x.v.value, after: pre + x.to, tag: x.cat ? () => h('span', { class: 'wc-tag' }, x.cat) : null }; },
    state: x => x.state || null,
    accept: x => { x.state = 'ok'; write(x.v.at); }, reject: x => { x.state = 'no'; },
    canRevert: x => x.state === 'no' || !!c.bridge.canUndoReplace,
    revert: x => { const was = x.state; x.state = null; if (was === 'ok') write(x.v.at); },
    goTo: x => c.bridge.goTo(x.v.sec),
  };
}
function waCards(w, c, paras, picks, say, steps) {
  const set = wcSet(picks, waHow(c, paras, picks));
  w.bot(say, () => { const el = set.card(); w.S.foot = set.foot; return el; }, steps);
}

/* ── draft from a template: the document that is open ────────────── */
/* its variables are asked one at a time, and what the person chose is drafted into it */
const WA_WORDS = { 1: 'one', 2: 'two', 3: 'three', 5: 'five', 6: 'six', 12: 'twelve', 15: 'fifteen', 24: 'twenty-four', 30: 'thirty', 45: 'forty-five', 60: 'sixty', 90: 'ninety' };
const waPeriod = (n, unit) => { const u = unit.replace(/s$/, '') + (Number(n) === 1 ? '' : 's'); return WA_WORDS[n] ? `${WA_WORDS[n]} (${n}) ${u}` : `${n} ${u}`; };
const waNear = (list, n) => list.filter(x => x !== n).sort((a, b) => Math.abs(a - n) - Math.abs(b - n)).slice(0, 2).sort((a, b) => a - b);
function waVariables(d) {
  const out = []; let sec = 'the opening';
  d.paras.forEach((b, at) => {
    if (b.t === 'h1') { if (at) sec = b.v; return; }
    const p = b.v || ''; if (!p || /^DRAFT/.test(p)) return;
    for (const c of WF_PII.filter(x => ['party', 'date', 'money', 'period', 'place'].includes(x.id))) {
      if (c.id === 'place' && !/govern|law/i.test(sec)) continue;
      for (const m of p.matchAll(c.re)) {
        const value = m[0].replace(/^(?:And|Between) /, ''), start = m.index + m[0].length - value.length;
        const before = p.slice(Math.max(0, start - 90), start).toLowerCase(), after = p.slice(start + value.length, start + value.length + 90);
        let label, alts = [], shape = x => x;
        if (c.id === 'party') { const role = (/^[^“]{0,90}?\(“([A-Z]\w+)”\)/.exec(after) || [])[1]; label = role ? `${role} name` : 'Company name'; }
        else if (c.id === 'date') { label = /effective date/i.test(after.slice(0, 40)) ? 'Effective date' : 'Date'; alts = ['January 1, 2027', new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })]; }
        else if (c.id === 'place') { if (!/England|New York|Delaware|California/.test(value)) continue; label = 'Governing law'; alts = ['England and Wales', 'the State of New York', 'the State of Delaware'].filter(x => !x.endsWith(value)).slice(0, 2); }
        else if (c.id === 'money') {
          if (!value.endsWith('%')) { label = 'Amount'; }
          else { label = /late|interest/.test(before) ? 'Late payment interest' : /increase|cpi|lesser/.test(before) ? 'Fee increase cap' : 'Percentage'; alts = waNear([0.5, 1, 1.5, 2, 3, 5], parseFloat(value)).map(n => n + '%'); shape = x => /^\d+(\.\d+)?$/.test(x) ? x + '%' : x; }
        } else {
          const n = Number((/\((\d+)\)/.exec(value) || /\d+/.exec(value) || [])[1] || (/\d+/.exec(value) || [0])[0]), unit = (/(day|month|year)s?/i.exec(value) || ['', 'day'])[1].toLowerCase() + 's';
          label = /due|invoice/.test(before) ? 'Payment due' : /cure/.test(before + after.slice(0, 30).toLowerCase()) ? 'Time to cure a breach' : /increase|cpi/.test(before) ? 'Notice of a fee increase' : /confidential/.test(before) ? 'Confidentiality period' : /term|continue|period of|remain/.test(before) && unit !== 'days' ? 'Term' : /notice|terminat/.test(before + after.toLowerCase()) ? 'Notice period' : `Period in ${sec.replace(/^[\d.]+\s*/, '')}`;
          alts = waNear(unit === 'days' ? [15, 30, 45, 60, 90] : unit === 'months' ? [6, 12, 24] : [1, 2, 3, 5], n).map(x => waPeriod(x, unit));
          shape = x => { const q = /^(\d+)\s*(days?|months?|years?)?$/i.exec(x); return q ? waPeriod(q[1], q[2] || unit) : x; };
        }
        const sentence = p.split(/(?<=[.;])\s+/).find(x => x.includes(value)) || p, k = sentence.indexOf(value);
        out.push({ at, start, sec, value, label, alts, shape, quote: (k > 60 ? '…' : '') + sentence.slice(Math.max(0, k - 60), k + value.length + 40).trim() + (sentence.length > k + value.length + 40 ? '…' : '') });
      }
    }
  });
  out.sort((x, y) => x.at - y.at || x.start - y.start);
  const seen = {}; out.forEach(v => { seen[v.label] = (seen[v.label] || 0) + 1; if (seen[v.label] > 1) v.label += ` (${seen[v.label]})`; });
  return out;
}
WT_UI.u_tpl = (t, c) => {
  c.close(); let w;
  const apply = (paras, picks) => picks.length
    ? waCards(w, c, paras, picks, `Here ${picks.length === 1 ? 'is your change' : `are your ${picks.length} changes`}. Accept to draft ${picks.length === 1 ? 'it' : 'them'} into the document as tracked changes.`,
      [{ source: 'edit', query: 'Drafted your choices', count: `${picks.length} change${picks.length === 1 ? '' : 's'}`, ms: 1100, rows: picks.map(x => ({ title: x.v.label, meta: x.to })) }])
    : w.bot('You kept everything as it reads, so there is nothing to change.');
  const begin = () => {
    const d = w.doc(), vars = waVariables(d), picks = [];
    if (!vars.length) return w.bot('I found no names, dates, periods, rates or governing law to ask about in this document.');
    const next = i => {
      const v = vars[i]; if (!v) return apply(d.paras, picks);
      const take = to => { if (to && to !== v.value) picks.push({ v, to }); next(i + 1); };
      w.ask(`${v.label}? ${i + 1} of ${vars.length}. “${v.quote}” Pick one or type your own below.`, [
        { name: `Keep ${v.value}`, d: 'As it reads now', run: () => next(i + 1) },
        ...v.alts.map(x => ({ name: x, run: () => take(x) })),
        ...(vars.length - i > 1 ? [{ name: 'Keep the rest and draft', d: picks.length ? `${picks.length} change${picks.length === 1 ? '' : 's'} so far` : 'No changes so far', run: () => apply(d.paras, picks) }] : []),
      ], null, text => take(v.shape(text)));
    };
    w.bot(`I read the open document and found ${vars.length} things to settle. I will ask about each, then draft your choices into it.`, null,
      [{ source: 'agreement', query: 'Read the open document', count: `${d.secs.length} sections`, rows: d.secs.map(x => ({ title: x.raw })) },
        { source: 'think', query: 'Picked out what changes from deal to deal', count: `${vars.length} found`, rows: vars.map(v => ({ title: v.label, meta: v.value })) }], () => next(0));
  };
  w = waSession(c.bridge, c.chat, 'Draft a template', begin); w.start();
};

/* a file handed back in the chat */
const waFile = (name, meta, save) => h('div', { class: 'wr-card' }, h('button', { type: 'button', class: 'wr-file', 'aria-label': 'Download ' + name, onclick: e => { save(); e.currentTarget.querySelector('.wr-file-a').textContent = 'Downloaded ✓'; } },
  h('span', { class: 'wr-file-i', 'aria-hidden': 'true' }, 'W'), h('span', { class: 'wr-file-t' }, h('b', {}, name), h('small', {}, meta)), h('span', { class: 'wr-file-a' }, 'Download')));

/* ── translate ───────────────────────────────────────────────────── */
/* one question, the language, then the whole document as a Word file. Nothing is laid out in the pane
   and the open document is not touched */
const waNumbers = s => (String(s).match(/\d+(?:[.,]\d+)*/g) || []).map(x => x.replace(/,/g, '.')).sort().join(' ');
WT_UI.u_tr = (t, c) => {
  c.close(); let w;
  const run = code => {
    const d = w.doc(), lang = WF_LANG.find(l => l[0] === code)[1];
    const src = d.paras.filter(b => b.v && !/^DRAFT/.test(b.v));
    const rows = src.map(b => ({ ...b, tr: wfTranslate(b.v, code) })), done = rows.filter(r => r.tr).length, left = rows.length - done;
    if (!done) return w.bot(`I could not translate this document into ${lang}, so there is no file. This demo only knows the sample wording.`);
    const base = (d.paras[0]?.v || 'Document').toLowerCase().replace(/\b\w/g, m => m.toUpperCase());
    const name = `${base} (${lang}).doc`;
    const cell = r => wtEsc(r.tr || r.v + ' [not translated]');
    const body = rows.map(r => r.t === 'h1' ? `<h2>${cell(r)}</h2>` : `<p>${cell(r)}</p>`).join('');
    /* the working, from the document itself: nothing in it is claimed that was not looked at */
    const terms = [...new Set([...src.map(b => b.v).join(' ').matchAll(/\((?:the )?[“"]([^”"]{2,40})[”"]\)/g)].map(x => x[1]))];
    const parties = wfParties(d).filter(Boolean);
    const figured = rows.filter(r => r.tr && waNumbers(r.v)), off = figured.filter(r => waNumbers(r.v) !== waNumbers(r.tr));
    w.bot(`Here is the ${lang} translation of the whole document. Company names stay as written.${left ? ` ${left} of ${rows.length} paragraphs could not be translated; they are left in English and marked in the file.` : ''}${off.length ? ` Check the figures in ${off.length} paragraph${off.length === 1 ? '' : 's'} before relying on it.` : ''}`,
      () => waFile(name, `Word · ${done} of ${rows.length} paragraphs translated`, () => wfDoc(name, base, body)),
      [{ source: 'agreement', query: 'Read the whole document', count: `${rows.length} paragraphs`, rows: d.secs.map(x => ({ title: x.raw, meta: `${x.paras.length} paragraph${x.paras.length === 1 ? '' : 's'}` })) },
        { source: 'think', query: 'Noted the defined terms, to keep each one consistent', count: `${terms.length} terms`, rows: terms.map(title => ({ title })) },
        { source: 'think', query: 'Set company names to stay as written', count: `${parties.length} names`, rows: parties.map(title => ({ title })) },
        { source: 'edit', query: `Translated into ${lang}`, count: `${done} of ${rows.length}`, ms: 1300, rows: rows.filter(r => !r.tr).map(r => ({ title: wtClip(r.v, 70), meta: 'left in English' })) },
        { source: 'think', query: 'Checked numbers and dates against the original', count: off.length ? `${off.length} to check` : `${figured.length} paragraphs agree`, rows: off.map(r => ({ title: wtClip(r.tr, 70), meta: 'figures differ' })) },
        { source: 'doc', query: 'Wrote the Word file' }]);
  };
  const begin = () => w.ask('Which language should it go into?', WF_LANG.map(([code, name]) => ({ name, run: () => run(code) })));
  w = waSession(c.bridge, c.chat, 'Translate this document', begin); w.start();
  w.follow = text => { const hit = WF_LANG.find(l => new RegExp(l[1], 'i').test(text)); if (!hit) return false; w.me(text); run(hit[0]); return true; };
};

/* ── redact ──────────────────────────────────────────────────────── */
/* what was found is the mapping card; what is ticked is barred on the page as it is chosen,
   and pressing Redact redacts the open document itself. No file is made */
WT_UI.u_red = (t, c) => {
  c.close(); let w;
  const begin = () => {
    const paras = w.doc().paras.filter(b => b.v), text = paras.map(b => b.v).join('\n'), seq = {};
    const found = WF_PII.flatMap(p => wfFind(text, [p], []).map(x => ({ ...x, on: p.on, kind: p.name })));
    if (!found.length) return w.bot('I found no names, contacts, figures, dates or places to redact in this document.');
    const rows = found.map((x, i) => { seq[x.tag] = (seq[x.tag] || 0) + 1; const label = `${x.tag} ${seq[x.tag]}`; return { key: 'r' + i, label, ph: label, value: x.v, n: x.n, on: x.on }; });
    const s = { head: ['In the document', 'Replaced with'], map: { done: false, groups: [{ id: 'r', name: 'This document', seed: { fields: [], body: paras.map(b => ({ p: b.v })) }, rows, more: false, adding: null }] },
      sum: n => `Redacted ${mxPlural(n, 'item')}`, button: n => n ? `Redact ${n} Item${n === 1 ? '' : 's'}` : 'Nothing ticked',
      go: () => {
        const g = s.map.groups[0]; if (s.map.done) return; if (g.adding) tpnMapAdd(g, true); g.adding = null;
        const on = g.rows.filter(r => r.on).sort((a, b) => b.value.length - a.value.length); if (!on.length) return;
        s.map.done = true; w.S.cleanup = null;
        const list = on.map(r => ({ find: r.value, label: `[${r.ph}]`, anyCase: !!r.custom })), kept = g.rows.length - on.length;
        /* the document itself is redacted. Where the host cannot strike words out for good, it goes in as tracked changes */
        const hard = !!c.bridge.redactApply; if (hard) c.bridge.redactApply(list); else c.bridge.replace(list.map(x => [x.find, x.label]));
        const now = w.doc().text, left = on.filter(r => wfAt(now, r.value) >= 0);
        w.me(`Redact ${mxPlural(on.length, 'item')}${kept ? `, keep ${kept}` : ''}`);
        w.bot(`Redacted ${mxPlural(on.length, 'item')} in the document.${hard ? '' : ' They are tracked changes, so the original words stay in the file until you accept them.'} Matching by pattern can miss names, and headers, footers and comments are not scanned.${left.length ? ` Still visible in places: ${left.map(r => r.value).join(', ')}.` : ''}`,
          null,
          [{ source: 'edit', query: 'Replaced each ticked item everywhere it appears', count: `${on.length} items`, ms: 1100, rows: on.map(r => ({ title: r.value, meta: `[${r.ph}]` })) },
            { source: 'think', query: 'Searched the document again for anything ticked', count: left.length ? `${left.length} still there` : 'none left', rows: left.map(r => ({ title: r.value })) }]);
      } };
    /* what is ticked is barred on the page as it is chosen */
    s.onChange = () => !s.map.done && c.bridge.redact?.(s.map.groups[0].rows.filter(r => r.on).map(r => ({ find: r.value, label: `[${r.ph || r.label}]`, anyCase: !!r.custom })));
    w.S.cleanup = () => c.bridge.redact?.([]);
    const by = WF_PII.map(p => ({ title: p.name, meta: String(found.filter(x => x.kind === p.name).length) })).filter(x => x.meta !== '0');
    const m = w.bot(`Here is what I found to redact. Untick anything that should stay, rename a replacement, or add something I missed.${found.some(x => !x.on) ? ' Durations and places start unticked.' : ''}`, () => null,
      [{ source: 'agreement', query: 'Read the whole document', count: `${paras.length} paragraphs` },
        { source: 'think', query: 'Looked for names, contacts, money, dates, durations and places', count: `${found.length} found`, rows: by }],
      () => { const th = document.querySelector('.lb-thread'); if (th) th.scrollTop = th.scrollHeight; });   /* the whole card, button and all */
    m.card = () => h('div', { class: 'wr-card wa-map' }, tpnMapCard(s));
  };
  w = waSession(c.bridge, c.chat, 'Redact this document', begin); w.start();
};

/* ── fill a template: a page of its own for the references, then the changes ─── */
const WA_KEYS = [[/^(customer|company) name/i, 'counterparty'], [/^effective date/i, 'effective_date'], [/^payment due/i, 'payment_days'], [/^term$/i, 'term'], [/^governing law/i, 'governing_law']];
const WA_UP = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 16V4M7.500 8.500 12 4l4.500 4.500"/><path d="M4 15v3.500A1.500 1.500 0 0 0 5.500 20h13a1.500 1.500 0 0 0 1.500-1.500V15"/></svg>';
/* ── from the repository: a full page of the files the company keeps ── */
const WA_REPO_IC = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.500" y="4" width="17" height="5" rx="1.500"/><path d="M5 9v9.500A1.500 1.500 0 0 0 6.500 20h11a1.500 1.500 0 0 0 1.500-1.500V9M10 13h4"/></svg>';
/* each file with a way to read it. extra: files the host knows belong with the open document */
function waRepoFiles(extra) {
  const kept = typeof rpDocs !== 'function' ? [] : rpDocs().map(d => ({ name: `${d.name}.${d.ext || 'pdf'}`, meta: [d.counterparty, d.type].filter(Boolean).join(' · '),
    text: () => rpBody(d).filter(e => e.tagName !== 'H1').map(e => (e.tagName === 'H2' ? '## ' : '') + e.textContent).join('\n') }));
  return [...extra, ...kept];
}
function waRepoPage(c, extra, have, add) {
  const all = waRepoFiles(extra), on = new Set();
  const list = h('div', { class: 'wa-rlist', role: 'group', 'aria-label': 'Files' });
  const find = h('input', { class: 'wa-rfind', type: 'search', placeholder: 'Search files', 'aria-label': 'Search files', oninput: () => paint() });
  const go = h('button', { class: 'wa-go', type: 'button', disabled: true }, 'Add');
  const count = () => { go.disabled = !on.size; go.textContent = on.size > 1 ? `Add ${on.size} files` : on.size ? 'Add 1 file' : 'Add'; };
  const paint = () => {
    const q = find.value.trim().toLowerCase(), hits = all.filter(f => `${f.name} ${f.meta}`.toLowerCase().includes(q));
    list.replaceChildren(...(hits.length ? hits.map(f => {
      const added = have.includes(f.name);
      const box = h('input', { type: 'checkbox', checked: added || on.has(f), disabled: added, onchange: () => { box.checked ? on.add(f) : on.delete(f); count(); } });
      return h('label', { class: 'wa-rrow' }, h('span', { class: 'wa-fi', 'aria-hidden': 'true' }, h('i', {}, /\.docx$/i.test(f.name) ? 'W' : 'P')),
        h('span', { class: 'wa-ft' }, h('b', { title: f.name }, f.name.replace(/\.[a-z]+$/i, '')), h('small', {}, added ? 'Already added' : f.meta)), box);
    }) : [h('div', { class: 'wt-empty' }, 'No file matches.')]));
  };
  /* the upload page is set aside and put back as it was, with what was ticked added to it */
  const was = [...c.sheet.childNodes], back = () => c.sheet.replaceChildren(...was);
  go.onclick = () => {
    /* read now, and handed on as the document of that name */
    for (const f of all.filter(x => on.has(x))) { window.ATT_FILES?.delete(f.name); TP_SAMPLE_DOCS[f.name] = f.text(); add(f.name); }
    back();
  };
  paint();
  c.sheet.replaceChildren(c.top('Add from repo', back), h('div', { class: 'wt-body wa-page wa-rpage' }, find, list, go));
  setTimeout(() => find.focus(), 40);
}

/* the second page of an action that reads documents: attach them, say anything else, press the button */
function waUploadPage(t, c, button, run, opts = {}) {
  const files = [];
  const list = h('div', { class: 'wa-files' });
  const input = h('input', { type: 'file', multiple: true, accept: '.docx,.txt,.md,.csv,.eml', hidden: true, onchange: () => { take([...input.files]); input.value = ''; } });
  const up = h('button', { type: 'button', class: 'wa-upb', 'aria-label': 'Upload supporting files', title: 'Upload supporting files', html: WA_UP, onclick: () => input.click() });
  const repo = () => waRepoPage(c, c.bridge.repoFiles?.() || [], files, name => add(name));
  const stored = opts.repo ? h('button', { type: 'button', class: 'wa-upb', 'aria-label': 'Add from repo', title: 'Add from repo', html: WA_REPO_IC, onclick: repo }) : null;
  const note = h('textarea', { class: 'wa-note', rows: '4', placeholder: 'Write a description...', 'aria-label': 'Additional context' });
  const go = h('button', { type: 'button', class: 'wa-go', disabled: true, onclick: () => { go.disabled = true; go.querySelector('.wa-go-t').textContent = 'Reading…'; run(files, note.value.trim()); } }, h('span', { 'aria-hidden': 'true', html: '<svg viewBox="0 0 16 16" width="12" height="12"><path d="M4 2.500v11l9.500-5.500z" fill="currentColor"/></svg>' }), h('span', { class: 'wa-go-t' }, button));
  /* with nothing attached the page is the upload component: one button in the middle of it */
  const empty = h('div', { class: 'wa-empty' }, h('button', { type: 'button', class: 'wa-add', onclick: () => input.click() }, h('span', { 'aria-hidden': 'true', html: WA_UP }), h('span', {}, 'Add document')),
    h('small', {}, 'or drop files here'),
    opts.repo ? h('button', { type: 'button', class: 'wa-repo', onclick: repo }, 'Add from repo') : '');
  const paint = () => {
    up.hidden = !files.length; if (stored) stored.hidden = !files.length;
    list.classList.toggle('none', !files.length);
    list.replaceChildren(...(!files.length ? [empty] : files.map((n, i) => h('div', { class: 'wa-file' }, h('span', { class: 'wa-fi', 'aria-hidden': 'true' }, h('i', {}, /\.docx$/i.test(n) ? 'W' : (n.split('.').pop() || '?').slice(0, 1).toUpperCase())),
      h('span', { class: 'wa-ft' }, h('b', { title: n }, n), h('small', {}, `${(n.includes('.') ? n.split('.').pop() : 'file').toUpperCase()} Document`)),
      h('button', { type: 'button', class: 'wa-x', 'aria-label': 'Remove ' + n, onclick: () => { files.splice(i, 1); paint(); } }, '✕')))));
    go.disabled = !files.length;
  };
  const add = name => { if (!files.includes(name)) files.push(name); paint(); };
  const take = got => got.forEach(f => { (window.ATT_FILES ||= new Map()).set(f.name, f); add(f.name); });
  const page = h('div', { class: 'wt-body wa-page' },
    h('div', { class: 'wa-hd' }, h('b', {}, 'Supporting files'), h('span', { class: 'wa-hdb' }, stored || '', up)), input, list,
    h('label', { class: 'wa-ctx' }, h('span', {}, h('b', {}, 'Additional context'), ' (optional)'), note), go);
  /* the whole page takes a drop */
  ['dragenter', 'dragover'].forEach(n => page.addEventListener(n, e => { e.preventDefault(); page.classList.add('over'); }));
  ['dragleave', 'drop'].forEach(n => page.addEventListener(n, e => { e.preventDefault(); page.classList.remove('over'); }));
  page.addEventListener('drop', e => take([...(e.dataTransfer?.files || [])]));
  paint();
  c.sheet.replaceChildren(c.top(t.name, c.home), page);
}

WT_UI.u_val = (t, c) => waUploadPage(t, c, 'Fill in template', async (files, said) => {
    /* what the person wrote is read first, so it wins where it states a value */
    const extra = said ? 'your note.txt' : null;
    if (extra) (window.ATT_FILES ||= new Map()).set(extra, new File([said], extra, { type: 'text/plain' }));
    const d = wtDoc(c.bridge), vars = waVariables(d).filter(v => !/^provider name/i.test(v.label));
    const fields = vars.map((v, i) => { const hit = WA_KEYS.find(k => k[0].test(v.label)); return { key: hit ? hit[1] : 'v' + i, label: v.label.replace(/ \(\d+\)$/, '') }; });
    const got = await tpReadSources([...(extra ? [extra] : []), ...files], { name: 'This document', fields });
    const picks = [], same = [], missing = [];
    vars.forEach((v, i) => {
      const p = got.pairs.find(x => x.f === fields[i] || x.f.key === fields[i].key);
      if (!p) return missing.push(v.label);
      const to = v.shape(String(p.value).trim());
      if (to === v.value) return same.push(v.label);
      picks.push({ v, to, guess: !!p.hedged, from: p.file || p.from || (!extra && files.length === 1 ? files[0] : '') });
    });
    c.close();
    const w = waSession(c.bridge, c.chat, `Fill this template from ${files.join(', ')}`, () => {
      const unread = got.unread || [];
      const steps = [{ source: 'agreement', query: 'Read the open template', count: `${vars.length} fields`, rows: vars.map(v => ({ title: v.label, meta: v.value })) },
        { source: 'agreement', query: `Read ${files.length === 1 ? 'the reference document' : `${files.length} reference documents`}`, count: unread.length ? `${unread.length} unreadable` : `${files.length} read`, rows: files.map(n => ({ title: n, meta: unread.includes(n) ? 'not read' : '' })) },
        ...(said ? [{ source: 'think', query: 'Took your additional context into account', count: 'read first' }] : []),
        { source: 'think', query: 'Matched what they say to the fields', count: `${picks.length + same.length} of ${vars.length} answered`, rows: picks.map(x => ({ title: x.v.label, meta: x.to })) }];
      const rest = `${missing.length ? ` Not found, so left as it reads: ${[...new Set(missing)].join(', ')}.` : ''}${unread.length ? ` I could not read ${unread.join(', ')}.` : ''}`;
      if (!picks.length) return w.bot(`Nothing in the references changes this document.${rest}`, null, steps);
      waCards(w, c, d.paras, picks, `The references change ${picks.length} field${picks.length === 1 ? '' : 's'}. Accept to fill ${picks.length === 1 ? 'it' : 'them'} in as tracked changes.${rest}`, steps);
    });
    w.start();
});

/* ── redline against a document: the same second page, then which kind of redline ── */
WT_UI.u_doc = (t, c) => waUploadPage(t, c, 'Redline document', async (files, said) => {
  const got = [], bad = [];
  for (const name of files) {
    const text = await tpDocText(name) || '';
    const secs = wuSections(text || '').filter(x => x.paras.length);
    secs.length ? got.push({ name, where: 'Your upload', secs }) : bad.push(name);
  }
  c.close();
  const k = wrSession(c.bridge, c.chat), asked = `Redline this document against ${files.join(', ')}`;
  if (!got.length) return k.open(asked, () => k.bot(`I could not find numbered clauses in ${bad.join(', ')}, so there is nothing to compare. Word or text files with numbered headings are read.`));
  /* two different jobs: hold this draft to a standard, or just see what changed */
  const kind = y => k.ask('Which kind of redline is this?', [
    { name: 'Against a standard position', d: `Treat ${y.name} as our position and ask about each departure`, run: () => k.redline(y, said, bad) },
    { name: 'Version comparison', d: `Treat ${y.name} as an earlier version: what changed, including anything not tracked`, run: () => k.versions(y, null, bad) },
  ]);
  if (got.length === 1) return k.open(asked, () => kind(got[0]));
  k.open(asked, () => k.ask('Which file should I use?', got.map(y => ({ name: y.name, d: `${y.secs.length} clauses`, run: () => kind(y) }))));
}, { repo: true });

