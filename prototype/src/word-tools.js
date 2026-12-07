/* ==================================================================
   Clavia for Word · Actions.
   One sheet over the pane with the everyday jobs a legal AI add-in
   does on an open agreement: review, extract, check and draft. Every
   tool reads the document through the bridge (blocks, goTo, comment,
   apply) so it runs the same in Word and in the mock. Findings are
   rows: click one to jump to the clause, or comment them all at once.
   ================================================================== */

const WT_LIB = [
  { name: 'Limitation of Liability', text: 'Neither party’s aggregate liability under this Agreement shall exceed the fees paid or payable in the twelve (12) months preceding the claim. Neither party is liable for indirect or consequential loss. Nothing limits liability for fraud, death or personal injury caused by negligence, or any liability that cannot be limited by law.' },
  { name: 'Force Majeure', text: 'Neither party is liable for delay or failure caused by events beyond its reasonable control, provided it notifies the other promptly and uses reasonable efforts to resume performance. If the event continues for more than sixty (60) days either party may terminate on written notice.' },
  { name: 'Assignment', text: 'Neither party may assign or transfer this Agreement without the other party’s prior written consent, not to be unreasonably withheld, except to an affiliate or a successor to all or substantially all of its business.' },
  { name: 'Notices', text: 'Notices must be in writing and delivered by hand, courier or email to the address in the Order, and are deemed received on delivery or, for email, on the next business day.' },
  { name: 'Entire Agreement', text: 'This Agreement is the entire agreement between the parties on its subject matter and replaces all earlier discussions and agreements. Changes must be in writing and signed by both parties.' },
  { name: 'Data Protection', text: 'Each party shall comply with applicable data protection law. Where Provider processes personal data for Customer it does so only on Customer’s documented instructions, applies appropriate security measures, and notifies Customer of a breach without undue delay and within seventy-two (72) hours.' },
  { name: 'Indemnification', text: 'Each party shall indemnify the other against third-party claims arising from its breach of confidentiality, its gross negligence or wilful misconduct, or its infringement of third-party intellectual property rights, subject to prompt notice and reasonable cooperation.' },
  { name: 'Severability', text: 'If any provision of this Agreement is held unenforceable, it shall be limited to the minimum extent necessary and the remaining provisions continue in full force.' },
];

/* a fuller prompt: the person's words first, then how to work and what to give back.
   Rules, not a model */
function wtEnhance(text) {
  const said = String(text).trim().replace(/\s+/g, ' ').replace(/^\w/, c => c.toUpperCase()).replace(/([^.!?])$/, '$1.');
  const out = /redline|amend|rewrite|change|tighten|mark ?up/i.test(said) ? 'suggested changes to the clauses, for me to accept or reject'
    : /draft|write|letter|e-?mail|memo|notice/i.test(said) ? 'a draft I can edit, with anything unknown left as a [blank]'
    : /list|every|all|obligation|risk|date|deadline|compare/i.test(said) ? 'a table with the clause number, what it says and what to do about it, most important first'
    : 'a short answer in plain language, with the clause numbers it rests on';
  return `${said}\n\nHow to work:\n- Read the whole open document first.\n- Give the clause number for every point.\n- If something is missing or unclear, say so. Do not guess.\n- Do not change the document unless I accept the change.\n\nGive me: ${out}.`;
}

/* the list the sheet shows: filled by word-umbrella.js */
const WT_CATS = [];
const WT_TOOLS = [];
/* one icon per action, by what it does */
const WT_ICON = {
  page: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M9 9h6M9 13h6"/>',
  u_pb: '<path d="M12 6.5C10 5 7 4.5 3.5 5v13.5c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5zM12 6.5V20"/>',
  u_doc: '<rect x="3" y="4" width="7" height="16" rx="1.5"/><rect x="14" y="4" width="7" height="16" rx="1.5"/><path d="M5.5 9h2M5.5 12.5h2M16.5 9h2M16.5 12.5h2"/>',
  u_rip: '<circle cx="12" cy="12" r="1.6"/><path d="M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.5 5.5a9.2 9.2 0 0 0 0 13M18.5 5.5a9.2 9.2 0 0 1 0 13"/>',
  u_os: '<path d="M4 8h13M13.5 4.5 17 8l-3.5 3.5M20 16H7M10.5 12.500 7 16l3.500 3.500"/>',
  u_tpl: '<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4zM13.5 6.5l4 4"/>',
  u_val: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M7.5 9v6M6 9h3M6 15h3M12.5 12h5"/>',
  u_proof: '<path d="M4 6h13M4 11h9M4 16h5M13 16.5l2.5 2.5 5-5.5"/>',
  u_red: '<path d="M4 6h16M4 18h10"/><rect x="4" y="10" width="16" height="4" rx="1" fill="currentColor"/>',
  u_tr: '<path d="M3.5 5.5h9M8 3.5v2M10.5 5.5c-1 4-3.5 7-7 8.5M5.5 9c1.5 2.5 3.5 4 6 5M12 20.5l4.25-10 4.25 10M13.7 17h5.1"/>',
  u_out: '<path d="M12 3.5l8.5 4.5-8.5 4.5L3.500 8 12 3.5zM3.5 12.5L12 17l8.5-4.5M3.5 16.500L12 21l8.5-4.5"/>',
};

/* the document as sections: heading, body, and the whole text */
function wtDoc(bridge) {
  const bl = (bridge.blocks ? bridge.blocks() : []) || [], secs = []; let c = null;
  bl.forEach((b, i) => {
    if (b.t === 'h1' && i > 0) { c = { head: b.v.replace(/^\s*\d+(\.\d+)*[.)]?\s*/, ''), num: (b.v.match(/^\s*(\d+(?:\.\d+)*)/) || [])[1] || '', raw: b.v, paras: [] }; secs.push(c); }
    else if (c && b.t === 'p') c.paras.push(b.v);
    else if (b.t === 'h1' && i === 0) c = null;
  });
  secs.forEach(s => { s.body = s.paras.join(' '); });
  return { secs, text: bl.map(b => b.v).join('\n'), paras: bl };
}
const wtSent = t => String(t).split(/(?<=[.;])\s+/).map(x => x.trim()).filter(Boolean);
const wtClip = (t, n = 150) => { t = String(t).replace(/\s+/g, ' ').trim(); return t.length > n ? t.slice(0, n - 1).replace(/[\s,;.]+\S*$/, '') + '…' : t; };
const wtSecOf = (d, re) => { const s = d.secs.find(x => re.test(x.body) || re.test(x.head)); return s ? s.raw : null; };

const WT_RUN = {
  missing(d) {
    const need = [['Confidentiality', /confiden/i], ['Term and termination', /terminat/i], ['Governing law', /governing law|governed by/i], ['Limitation of liability', /limitation of liability|aggregate liability|shall not exceed/i], ['Indemnification', /indemnif/i], ['Assignment', /assign/i], ['Force majeure', /force majeure|beyond .{0,20}control/i], ['Notices', /\bnotices?\b/i], ['Entire agreement', /entire agreement/i], ['Data protection', /personal data|data protection/i], ['Severability', /severab|unenforceable/i], ['Payment', /payment|invoice|fees/i]];
    const miss = need.filter(([, re]) => !re.test(d.text));
    return { sum: miss.length ? `${miss.length} of ${need.length} standard clauses are not in this agreement.` : 'All standard clauses are present.', rows: miss.map(([n]) => ({ sev: 'bad', title: n, text: 'Not found. Add it from the Clause library.', lib: n })), ok: need.length - miss.length };
  },
  risk(d) {
    const sig = [[/unlimited|uncapped/i, 3], [/sole discretion|absolute discretion/i, 3], [/at any time|without (?:cause|notice)/i, 2], [/automatically renew|auto-?renew/i, 2], [/perpetual|irrevocabl/i, 2], [/exclusive/i, 2], [/indemnif/i, 2], [/waive/i, 2], [/liquidated damages|penalt/i, 2], [/non-?compete|non-?solicit/i, 2], [/unilateral/i, 3], [/consequential/i, 1]];
    const rows = d.secs.map(s => { const hits = sig.filter(([re]) => re.test(s.body)); const sc = hits.reduce((a, [, w]) => a + w, 0); return { sev: sc >= 5 ? 'bad' : sc >= 2 ? 'warn' : 'ok', title: s.raw, score: sc, text: hits.length ? 'Watch: ' + hits.map(([re]) => (s.body.match(re) || [''])[0].toLowerCase()).join(', ') : 'Nothing unusual.' }; }).sort((a, b) => b.score - a.score);
    return { sum: `${rows.filter(r => r.sev === 'bad').length} high, ${rows.filter(r => r.sev === 'warn').length} medium across ${rows.length} sections.`, rows, bars: true };
  },
  keyterms(d) {
    const rows = [], seen = new Set(), add = (k, v, head) => { const key = k + v; if (!seen.has(key)) { seen.add(key); rows.push({ sev: 'info', title: k, text: v, head }); } };
    for (const s of d.secs.concat([{ raw: null, body: d.text }])) {
      const t = s.body, head = s.raw;
      (t.match(/\b(?:\d{1,2}\s+)?(?:January|February|March|April|May|June|July|August|September|October|November|December)\s+(?:\d{1,2},?\s+)?\d{4}\b/g) || []).forEach(x => add('Date', x, head));
      (t.match(/[$£€]\s?[\d,]+(?:\.\d+)?(?:\s?(?:million|k|m))?|\b\d+(?:\.\d+)?%/g) || []).forEach(x => add('Amount', x, head));
      (t.match(/\b(?:\w+\s+\(\d+\)|\d+)\s+(?:business\s+|calendar\s+)?(?:days?|months?|years?)\b/gi) || []).forEach(x => add('Period', x, head));
      (t.match(/laws? of ([A-Z][\w ]+?)(?:[,.;])/) || []).slice(1, 2).forEach(x => add('Governing law', x.trim(), head));
    }
    const btw = /between\s+(.{3,70}?)\s+and\s+(.{3,70}?)[(,.]/i.exec(d.text); if (btw) { add('Party', btw[1], null); add('Party', btw[2], null); }
    return { sum: `${rows.length} key terms found.`, rows: rows.slice(0, 40) };
  },
  obligations(d) {
    const rows = [];
    for (const s of d.secs) for (const p of s.paras) for (const x of wtSent(p)) if (/\b(shall|must|will|agrees to)\b/i.test(x)) {
      const due = (x.match(/within\s+[^,;.]{2,40}|no later than\s+[^,;.]{2,40}|by\s+(?:\d{1,2}\s+)?(?:January|February|March|April|May|June|July|August|September|October|November|December)[^,;.]{0,20}|upon\s+[^,;.]{2,30}notice/i) || [''])[0];
      const who = (x.match(/^(?:\d+(?:\.\d+)*\s+)?(Each party|Either party|Neither party|Customer|Provider|Supplier|Vendor|Company|Client|The \w+)/i) || [])[1];
      rows.push({ sev: due ? 'warn' : 'info', title: (who || 'Party') + (due ? ' · ' + due : ''), text: wtClip(x.replace(/^\d+(\.\d+)*\s+/, ''), 170), head: s.raw });
    }
    return { sum: `${rows.length} obligations, ${rows.filter(r => r.sev === 'warn').length} with a deadline.`, rows: rows.slice(0, 40) };
  },
  defined(d) {
    const defs = new Map();
    for (const m of d.text.matchAll(/[“"]([A-Z][A-Za-z]*(?: [A-Z][A-Za-z]*){0,3})[”"]/g)) defs.set(m[1], m.index);
    const rows = [], count = t => (d.text.match(new RegExp('\\b' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'g')) || []).length;
    for (const t of defs.keys()) if (count(t) < 2) rows.push({ sev: 'warn', title: t, text: 'Defined but never used.', head: wtSecOf(d, new RegExp(t)) });
    const stop = new Set(['Agreement', 'Party', 'Parties', 'Section', 'Schedule', 'Exhibit', 'Annex', 'Appendix', 'Services', 'Service', 'State', 'Date', 'Customer', 'Provider', 'Company', 'Client', 'Supplier', 'Vendor', 'England', 'Wales', 'New York', 'Each', 'Either', 'Neither', 'Any', 'This', 'Notwithstanding', 'Subject', 'Upon', 'DRAFT', 'Master Services Agreement', 'Order', 'Term', 'Effective Date']);
    const cand = new Map();
    for (const m of d.text.matchAll(/(?<![.\n:]\s)(?<!^)\b([A-Z][a-z]+(?: [A-Z][a-z]+){1,2})\b/gm)) { const t = m[1]; if (!defs.has(t) && !stop.has(t) && ![...defs.keys()].some(k => k.includes(t)) && !/^(The|This|Each|Either|Neither|Customer|Provider|Late|Governing|Limitation)\b/.test(t)) cand.set(t, (cand.get(t) || 0) + 1); }
    for (const [t, n] of cand) if (n >= 2) rows.push({ sev: 'bad', title: t, text: `Capitalised ${n} times but not defined.`, head: wtSecOf(d, new RegExp(t)) });
    return { sum: `${defs.size} defined terms; ${rows.length} issue${rows.length === 1 ? '' : 's'}.`, rows };
  },
  xref(d) {
    const have = new Set(); d.paras.forEach(b => { const n = (b.v.match(/^\s*(\d+(?:\.\d+)*)/) || [])[1]; if (n) { have.add(n); have.add(n.replace(/\.0+$/, '')); } });
    const rows = [], seen = new Set();
    for (const s of d.secs) for (const p of s.paras) for (const m of p.matchAll(/\b(?:Section|Clause|Article|Paragraph)s?\s+(\d+(?:\.\d+)*)/g)) {
      const n = m[1]; if (!have.has(n) && !seen.has(s.raw + n)) { seen.add(s.raw + n); rows.push({ sev: 'bad', title: `${m[0]} not found`, text: wtClip(p, 150), head: s.raw }); }
    }
    return { sum: rows.length ? `${rows.length} broken reference${rows.length === 1 ? '' : 's'}.` : 'Every reference points at a section that exists.', rows };
  },
  proof(d) {
    const rows = []; const modal = { shall: 0, will: 0, must: 0 };
    for (const s of d.secs) for (const p of s.paras) {
      for (const m of p.matchAll(/\b(\w+)\s+\1\b/gi)) if (!/^\d+$/.test(m[1])) rows.push({ sev: 'bad', title: `Repeated word “${m[1]}”`, text: wtClip(p, 140), head: s.raw });
      if (/\S {2,}\S/.test(p)) rows.push({ sev: 'warn', title: 'Double space', text: wtClip(p, 120), head: s.raw });
      if (/[a-z]\.[A-Z][a-z]/.test(p)) rows.push({ sev: 'warn', title: 'Missing space after full stop', text: wtClip(p, 120), head: s.raw });
      if (/\band\/or\b/i.test(p)) rows.push({ sev: 'info', title: '“and/or” is ambiguous', text: wtClip(p, 120), head: s.raw });
      for (const k of Object.keys(modal)) modal[k] += (p.match(new RegExp('\\b' + k + '\\b', 'gi')) || []).length;
    }
    const used = Object.entries(modal).filter(([, n]) => n > 0);
    if (used.length > 1) rows.unshift({ sev: 'warn', title: 'Mixed obligation words', text: used.map(([k, n]) => `${k} ×${n}`).join(', ') + '. Pick one (shall or must) for duties.' });
    return { sum: rows.length ? `${rows.length} thing${rows.length === 1 ? '' : 's'} to tidy.` : 'Nothing to tidy.', rows };
  },
  blanks(d) {
    const rows = [];
    for (const s of d.secs) for (const p of s.paras) for (const m of p.matchAll(/\[[^\]]{0,60}\]|_{3,}|\bTBD\b|\bTBC\b|\bXX+\b|\[\s*\]/g)) rows.push({ sev: 'warn', title: m[0].length > 24 ? m[0].slice(0, 22) + '…' : m[0], text: wtClip(p, 150), head: s.raw });
    return { sum: rows.length ? `${rows.length} placeholder${rows.length === 1 ? '' : 's'} still to fill.` : 'No placeholders left.', rows };
  },
};

function waToolkit(r, bridge, onAsk, playbooks, chat) {
  const sev = { bad: 'High', warn: 'Check', ok: 'Fine', info: '' };
  const BACK = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>';
  const sheet = h('div', { class: 'wt', role: 'dialog', 'aria-label': 'Actions' });
  const close = () => sheet.classList.remove('open');
  const top = (title, back) => h('div', { class: 'wt-top' },
    back ? h('button', { type: 'button', class: 'wt-ib', 'aria-label': 'Back', html: BACK, onclick: back }) : h('span', { class: 'wt-ib wt-sp' }),
    h('b', {}, title), h('span', { class: 'wt-ib wt-sp' }));

  let cat = 'all';
  const home = () => {
    const groups = WT_TOOLS.map(g => h('section', {}, WT_TOOLS.length > 1 ? h('h4', {}, g.g) : '', ...g.items.map(t =>
      /* the same row as the Playbook tab: page icon, name, one line, Run */
      h('div', { class: 'lb-prow wt-row', 'data-c': t.c || '', onclick: () => open(t) },
        h('span', { class: 'lb-docsq', html: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${WT_ICON[t.id] || WT_ICON.page}</svg>` }),
        h('span', { class: 'lb-rt' }, h('b', {}, t.name), h('small', { title: t.d }, t.d)),
        h('button', { type: 'button', class: 'lb-rb', 'aria-label': `Run ${t.name}`, html: '<svg viewBox="0 0 24 24" width="11" height="11" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg> Run' })))));
    const empty = h('div', { class: 'wt-empty', hidden: true }, 'No action matches.');
    const find = h('input', { type: 'search', placeholder: 'Search', 'aria-label': 'Find an action', oninput: () => show() });
    const show = () => {
      const q = find.value.trim().toLowerCase();
      groups.forEach(s => { const rows = [...s.querySelectorAll('.wt-row')]; rows.forEach(b => { b.hidden = !b.textContent.toLowerCase().includes(q) || (cat !== 'all' && b.dataset.c !== cat); }); s.hidden = rows.every(b => b.hidden); });
      empty.hidden = !groups.every(s => s.hidden);
    };
    /* the same search and filter row as the Playbook tab */
    const search = h('label', { class: 'jv-search2' });
    search.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4-4"/></svg>';
    search.append(find);
    const line = (d, n) => `<svg viewBox="0 0 24 24" width="${n}" height="${n}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
    const all = WT_TOOLS.flatMap(g => g.items), list = [['all', 'All actions'], ...WT_CATS];
    const name = h('span', { class: 'jv-fv' });
    const fbtn = h('button', { class: 'jv-fbtn', type: 'button', 'aria-haspopup': 'listbox', 'aria-expanded': 'false' },
      h('span', { class: 'jv-ic jv-all', html: line('<path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4" cy="6" r=".8" fill="currentColor"/><circle cx="4" cy="12" r=".8" fill="currentColor"/><circle cx="4" cy="18" r=".8" fill="currentColor"/>', 14) }),
      name, h('span', { class: 'jv-fc', html: line('<path d="m7 10 5 5 5-5"/>', 12) }));
    const fpop = h('div', { class: 'jv-fpop', role: 'listbox', hidden: true });
    const shut = () => { fpop.hidden = true; fbtn.setAttribute('aria-expanded', 'false'); removeEventListener('click', shut); };
    const pickCat = v => { cat = v; draw(); show(); };
    const draw = () => {
      name.textContent = list.find(x => x[0] === cat)[1];
      fpop.replaceChildren(...list.map(([v, t]) => h('button', { class: 'jv-fitem' + (v === cat ? ' jv-sel' : ''), type: 'button', role: 'option', 'aria-selected': String(v === cat), onclick: () => pickCat(v) },
        h('span', { class: 'jv-fl' }, t), h('span', { class: 'jv-fn' }, String(v === 'all' ? all.length : all.filter(x => x.c === v).length)), h('span', { class: 'jv-fck', html: v === cat ? line('<path d="m5 12.5 4.5 4.5L19 7.5"/>', 13) : '' }))),
        /* the menu's footer */
        h('div', { class: 'wt-fft' }, h('button', { class: 'wt-fnew', type: 'button', onclick: () => { shut(); create(); } }, h('span', { class: 'jv-ic', html: line('<path d="M12 5v14M5 12h14"/>', 14) }), 'Create action')));
    };
    fbtn.onclick = e => { e.stopPropagation(); if (!fpop.hidden) return shut(); fpop.hidden = false; fbtn.setAttribute('aria-expanded', 'true'); addEventListener('click', shut); };
    draw(); show();
    sheet.replaceChildren(top('Actions'), h('div', { class: 'wt-body' },
      h('div', { class: 'jv-tools2 wt-tools' }, search, h('div', { class: 'jv-fmenu' }, fbtn, fpop)), ...groups, empty));
  };

  /* the app's create dialog: what it is called, what it should do, where it sits */
  const create = () => {
    const name = h('input', { class: 'ac-mk-name wt-new-in', type: 'text', placeholder: 'Name your action', 'aria-label': 'Name your action', maxlength: '48' });
    const what = h('textarea', { class: 'wt-new-in wt-new-ta', rows: '4', placeholder: 'Describe what it should do', 'aria-label': 'What the action should do' });
    let group = WT_CATS[0]?.[0] || '';
    const line = (d, n) => `<svg viewBox="0 0 24 24" width="${n}" height="${n}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
    /* typed into freely: matching groups are offered, and anything new is offered as
       “Create …” above them */
    const nameOf = v => WT_CATS.find(x => x[0] === v)?.[1] || v;
    const input = h('input', { class: 'wt-new-in wt-dd', type: 'text', role: 'combobox', 'aria-expanded': 'false', 'aria-label': 'Group', placeholder: 'Choose or type a group', maxlength: '32', autocomplete: 'off' });
    const gpop = h('div', { class: 'wt-dd-pop', role: 'listbox', hidden: true });
    let rows = [], typed = false;
    const gshut = () => { gpop.hidden = true; input.setAttribute('aria-expanded', 'false'); input.value = nameOf(group); input.placeholder = 'Choose or type a group'; typed = false; };
    const take = v => { group = v; gshut(); };
    const paint = () => {
      const q = typed ? input.value.trim() : '', low = q.toLowerCase();
      const known = [...WT_CATS, ...(WT_CATS.some(x => x[0] === group) ? [] : [[group, group]])];
      const hits = known.filter(([, t]) => t.toLowerCase().includes(low));
      rows = [...(q && !known.some(([, t]) => t.toLowerCase() === low) ? [[q, `Create “${q}”`, true]] : []), ...hits];
      gpop.replaceChildren(...rows.map(([v, t, isNew]) => h('button', { type: 'button', role: 'option', 'aria-selected': String(v === group), class: isNew ? 'wt-dd-new' : '', onmousedown: e => e.preventDefault(), onclick: () => take(v) },
        h('span', {}, t), h('span', { class: 'jv-ic', html: v === group && !isNew ? line('<path d="m5 12.5 4.5 4.5L19 7.5"/>', 13) : '' }))));
      gpop.hidden = false; input.setAttribute('aria-expanded', 'true');
    };
    /* open, the field empties for typing and keeps the current group as its hint: no selected text */
    const gopen = () => { if (gpop.hidden) { paint(); input.placeholder = nameOf(group); input.value = ''; } };
    input.onfocus = input.onclick = gopen;
    input.oninput = () => { typed = true; paint(); };
    input.onblur = gshut;
    input.onkeydown = e => {
      if (e.key === 'Enter') { e.preventDefault(); if (!gpop.hidden && rows.length) take(typed && input.value.trim() ? rows[0][0] : group); }
      else if (e.key === 'Escape' && !gpop.hidden) { e.preventDefault(); e.stopPropagation(); gshut(); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); gopen(); }
    };
    input.value = nameOf(group);
    const chev = h('span', { class: 'wt-dd-ch', 'aria-hidden': 'true', html: line('<path d="m7 10 5 5 5-5"/>', 14) });
    const go = h('button', { class: 'btn btn--primary', type: 'button', disabled: true }, 'Create');
    /* Edit with AI, move for move as in the prompt editor: a quiet button that opens into a
       pill to write in, “Rewriting” while it works, and a shake for what it cannot do */
    let before = null, busy = false, draft = '';
    const ai = h('div', { class: 'pe-ai' });
    const undo = h('button', { class: 'wt-enh', type: 'button', hidden: true }, 'Undo');
    const mark = st => typeof quillEl === 'function' ? quillEl(st, { cls: 'pe-ai-mark' }) : h('span', { class: 'pe-ai-mark' });
    const sync = () => { go.disabled = busy || !(name.value.trim() && what.value.trim()); undo.hidden = before === null || busy; };
    const rest = () => ai.replaceChildren(h('button', { class: 'pe-aibtn', type: 'button', onclick: e => { e.stopPropagation(); ask(); } }, mark('static'), h('span', {}, 'Edit with AI')));
    const ask = miss => {
      const inp = h('input', { type: 'text', value: draft, placeholder: what.value.trim() ? 'What should change?' : 'What should this action do?', 'aria-label': 'Edit with AI' });
      const send = h('button', { class: 'pe-aisend', type: 'button', 'aria-label': 'Send', disabled: !draft.trim(), html: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/></svg>', onclick: e => { e.stopPropagation(); run(inp.value.trim()); } });
      inp.oninput = () => { draft = inp.value; send.disabled = !draft.trim(); };
      inp.onkeydown = e => {
        e.stopPropagation();
        if (e.key === 'Enter') { e.preventDefault(); run(inp.value.trim()); }
        if (e.key === 'Escape') { draft = ''; rest(); what.focus(); }
      };
      ai.replaceChildren(h('div', { class: 'pe-aipill' + (miss === true ? ' miss' : '') }, mark('static'), inp, send));
      requestAnimationFrame(() => inp.focus({ preventScroll: true }));
    };
    const run = said => {
      if (!said) return;
      const old = what.value.trim(), fuller = /improve|enhance|better|detail|structure|expand|clearer/i.test(said);
      const next = !old ? wtEnhance(said) : fuller ? (old.includes('How to work:') ? old : wtEnhance(old)) : typeof promptAsk === 'function' ? promptAsk(old, said) : old;
      busy = true; what.readOnly = true; sync();
      ai.replaceChildren(h('div', { class: 'pe-aipill busy' }, mark('work'), h('span', { class: 'pe-aiw' }, 'Rewriting')));
      setTimeout(() => {
        busy = false; what.readOnly = false;
        if (!next || next === old) { ask(true); return sync(); }
        before = what.value; what.value = next; what.rows = 9; what.scrollTop = 0; draft = ''; rest(); sync();
      }, 1100);
    };
    name.oninput = sync;
    /* once the words are edited by hand, there is nothing left to undo */
    what.oninput = () => { before = null; sync(); };
    undo.onclick = () => { what.value = before; before = null; what.rows = 4; sync(); what.focus(); };
    rest(); sync();
    /* who else gets it: the same line and screens as saving a prompt */
    const share = { scope: 'me', people: [] };
    const done = h('button', { class: 'btn btn--primary pk-add pe-done', type: 'button', hidden: true }, 'Done');
    go.classList.add('pk-add');
    const shutIt = acDialog('ac-gp wt-new', 'New action', h('div', {}, h('div', { class: 'ac-dlg-b pe-body' }, name, h('div', { class: 'wt-new-box' }, what, h('div', { class: 'wt-new-bar' }, ai, undo)), h('div', { class: 'ac-mk-k' }, 'Group'), h('div', { class: 'wt-dd-w' }, input, chev, gpop)), h('div', { class: 'ac-dlg-b pe-body pe-sh-screen', hidden: true })),
      shut => h('footer', { class: 'ac-dlg-f pk-acts' }, h('div', { class: 'pe-share' }), h('span', { class: 'pe-foot-note ac-dlg-n' }), h('button', { class: 'btn btn-quiet pk-cancel', type: 'button', onclick: () => shut() }, 'Cancel'), go, done));
    const dlg = name.closest('.ac-dlg'), head = dlg.querySelector('.ac-dlg-t');
    /* a full-height bottom sheet inside the add-in's pane. In Word the pane is the whole
       window already; the mock has a document beside it */
    const pane = sheet.closest('.wm-pane');
    dlg.parentElement.classList.add('wt-sheet');
    if (pane) pane.append(dlg.parentElement);
    dlg.dataset.noun = 'action'; head.classList.add('pe-title');
    head.before(h('button', { class: 'pe-back', type: 'button', 'aria-label': 'Back', hidden: true, html: line('<path d="M15 5l-7 7 7 7"/>', 16) }));
    const sharing = peShare(dlg, share);
    /* Escape steps back a screen before it closes the dialog */
    dlg.addEventListener('keydown', e => { if (e.key === 'Escape' && sharing.back()) e.stopPropagation(); });
    go.onclick = () => { wtAddAction({ name: name.value.trim(), d: what.value.trim(), c: group, share }); shutIt(); cat = 'all'; home(); };
    setTimeout(() => name.focus(), 40);
  };

  const open = t => {
    if (t.id === 'library') return library();
    if (t.ui) return WT_UI[t.ui](t, { sheet, top, home, bridge, close, onAsk, playbooks, chat });
    const res = WT_RUN[t.id](wtDoc(bridge));
    const rows = res.rows.map(x => {
      const head = x.head || x.title;
      const kids = [h('div', { class: 'wt-rt' }, x.sev && sev[x.sev] ? h('span', { class: 'wt-sv ' + x.sev }, sev[x.sev]) : null, h('b', {}, x.title)), x.text ? h('p', {}, x.text) : null];
      if (res.bars && typeof x.score === 'number') kids.splice(1, 0, h('div', { class: 'wt-bar' }, h('i', { class: x.sev, style: 'width:' + Math.min(100, 12 + x.score * 12) + '%' })));
      if (x.lib) kids.push(h('div', { class: 'wt-acts' }, h('button', { type: 'button', class: 'wt-btn', onclick: e => { e.stopPropagation(); library(x.lib); } }, 'Insert from library')));
      return h('div', { class: 'wt-find' + (x.head || (!x.lib && bridge.goTo) ? ' go' : ''), onclick: () => { if (x.head || (!x.lib && !res.keepHead)) bridge.goTo && bridge.goTo(head); } }, ...kids.filter(Boolean));
    });
    const flagged = res.rows.filter(x => x.sev === 'bad' || x.sev === 'warn');
    const acts = [];
    if (flagged.length && bridge.comment) acts.push(h('button', { type: 'button', class: 'wt-btn', onclick: e => { flagged.forEach(x => bridge.comment(x.head || x.title)); e.currentTarget.textContent = 'Commented ✓'; e.currentTarget.disabled = true; } }, `Comment ${flagged.length} in the document`));
    acts.push(h('button', { type: 'button', class: 'wt-btn ghost', onclick: () => { close(); onAsk && onAsk(`${t.name}: ${res.sum}`); } }, 'Discuss in chat'));
    sheet.replaceChildren(top(t.name, home), h('div', { class: 'wt-body' },
      h('div', { class: 'wt-sum' }, res.sum), h('div', { class: 'wt-acts' }, ...acts),
      rows.length ? h('div', { class: 'wt-list' }, ...rows) : h('div', { class: 'wt-empty' }, 'Nothing to show.')));
  };

  const library = pick => {
    const d = wtDoc(bridge); let cur = WT_LIB.find(c => c.name === pick) || WT_LIB[0];
    const prev = h('p', { class: 'wt-prev' }, cur.text), state = h('div', { class: 'wt-note' });
    const sel = h('select', { class: 'wt-sel', onchange: () => { cur = WT_LIB[sel.selectedIndex]; prev.textContent = cur.text; state.textContent = ''; } }, ...WT_LIB.map(c => h('option', { value: c.name }, c.name + (new RegExp(c.name.split(' ')[0], 'i').test(d.text) ? ' (already covered)' : ''))));
    sel.value = cur.name;
    let last = null;
    const ins = h('button', { type: 'button', class: 'wt-btn', onclick: () => { last = bridge.apply(cur.name, cur.text, true, 'track'); state.textContent = 'Added as a tracked change at the end of the document.'; undo.hidden = false; } }, 'Insert as tracked change');
    const undo = h('button', { type: 'button', class: 'wt-btn ghost', hidden: true, onclick: () => { bridge.undo && last && bridge.undo(last); state.textContent = 'Undone.'; undo.hidden = true; } }, 'Undo');
    sheet.replaceChildren(top('Clause library', home), h('div', { class: 'wt-body' }, h('label', { class: 'wt-lbl' }, 'Clause'), sel, prev, h('div', { class: 'wt-acts' }, ins, undo), state));
  };

  home();
  return { el: sheet, open: () => { home(); sheet.classList.add('open'); }, close };
}


/* ---- the agent tools: shaped like a language model's work, with a small rule set standing in for it ---- */
const wtEsc = t => String(t).replace(/[<>&]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c]));
function wtDiff(a, b) {
  const A = a.split(/(\s+)/).filter(Boolean), B = b.split(/(\s+)/).filter(Boolean), n = A.length, m = B.length;
  const t = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) t[i][j] = A[i] === B[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
  const out = []; let i = 0, j = 0, d = '', ins = '';
  const f = () => { if (d) out.push(`<del>${wtEsc(d)}</del>`); if (ins) out.push(`<ins>${wtEsc(ins)}</ins>`); d = ins = ''; };
  while (i < n && j < m) { if (A[i] === B[j]) { f(); out.push(wtEsc(A[i])); i++; j++; } else if (t[i + 1][j] >= t[i][j + 1]) d += A[i++]; else ins += B[j++]; }
  while (i < n) d += A[i++]; while (j < m) ins += B[j++]; f(); return out.join('');
}
const WT_PLAIN = [[/\bshall\b/g, 'must'], [/\bcommences?\b/g, 'starts'], [/\bterminate\b/g, 'end'], [/\bterminated\b/g, 'ended'], [/\bupon\b/g, 'on'], [/\bprior to\b/g, 'before'], [/\bpursuant to\b/g, 'under'], [/\bin the event that\b/g, 'if'], [/\bnotwithstanding\b/gi, 'despite'], [/\bthereafter\b/g, 'after that'], [/\bwithin thirty \(30\) days\b/g, 'within 30 days'], [/\bprovided that\b/g, 'as long as'], [/\bsubsequent\b/g, 'later'], [/\bcommence\b/g, 'start'], [/\bsubmit to the exclusive jurisdiction of its courts\b/g, 'agree that only its courts can hear disputes']];
const WT_TONE = {
  plain: { n: 'Plain English', f: t => WT_PLAIN.reduce((x, [re, v]) => x.replace(re, v), t) },
  firm: { n: 'Firmer, for us', f: t => t.replace(/\bshall\b/g, 'must').replace(/\bmay\b/g, 'may, at its option,').replace(/\bnot to be unreasonably withheld\b/g, 'in its sole discretion').replace(/\breasonable\b/g, 'prompt') },
  balanced: { n: 'More balanced', f: t => t.replace(/\bsole discretion\b/g, 'reasonable discretion').replace(/\bat any time\b/g, 'on reasonable notice').replace(/\bimmediately\b/g, 'promptly').replace(/\bexclusive\b/g, 'non-exclusive') },
};
const WT_STD = { 'Payment': '2.1 Customer shall pay undisputed invoices within thirty (30) days of receipt. 2.2 Late payments bear interest at 1.0% per month or the maximum rate permitted by law, whichever is lower.', 'Term': '3.1 This Agreement continues for two (2) years and renews for successive one-year terms unless either party gives sixty (60) days’ notice. 3.2 Customer may terminate for convenience on sixty (60) days’ written notice.', 'Confidentiality': '4.1 Each party shall hold the other party’s Confidential Information in confidence for five (5) years after termination and use it only to perform or receive the Services.', 'Governing Law': '5.1 This Agreement is governed by the laws of England and Wales, and the parties submit to the non-exclusive jurisdiction of its courts.' };

const WT_UI = {
  research(t, c) {
    const d = wtDoc(c.bridge), out = h('div', { class: 'wt-ans' });
    const ta = h('textarea', { class: 'wt-ta', rows: '2', placeholder: 'e.g. Can the customer terminate early? What happens to late payments?' });
    const ask = () => {
      const q = ta.value.trim(); if (!q) return;
      const words = q.toLowerCase().match(/[a-z]{4,}/g) || [];
      const scored = d.secs.flatMap(s => s.paras.map(p => ({ s, p, sc: words.filter(w => (p + ' ' + s.head).toLowerCase().includes(w.slice(0, 5))).length }))).filter(x => x.sc).sort((a, b) => b.sc - a.sc).slice(0, 3);
      if (!scored.length) { out.replaceChildren(h('p', {}, 'I could not find anything in this document that answers that. Try different words, or ask me to search the Vault.')); return; }
      const lines = scored.map((x, i) => h('p', { class: 'wt-cite' }, wtClip(x.p.replace(/^\d+(\.\d+)*\s+/, ''), 190) + ' ', h('button', { type: 'button', class: 'wt-chip', onclick: () => c.bridge.goTo(x.s.raw) }, `[${i + 1}] ${x.s.raw}`)));
      out.replaceChildren(h('div', { class: 'wt-sum' }, 'Here is what the document says'), ...lines, h('p', { class: 'wt-note' }, `Read ${d.secs.length} sections; ${scored.length} support this answer. Click a citation to jump to the clause.`));
    };
    c.sheet.replaceChildren(c.top(t.name, c.home), h('div', { class: 'wt-body' }, ta, h('div', { class: 'wt-acts' }, h('button', { type: 'button', class: 'wt-btn', onclick: ask }, 'Ask')), out));
  },
  rewrite(t, c) {
    const d = wtDoc(c.bridge), items = d.secs.filter(s => s.paras.length);
    let si = 0, tone = 'plain'; const body = h('div', {}), state = h('div', { class: 'wt-note' }); let last = null;
    const draw = () => {
      const s = items[si], p = s.paras[0], nw = WT_TONE[tone].f(p), same = nw === p;
      body.replaceChildren(h('p', { class: 'wt-prev', html: same ? wtEsc(p) : wtDiff(p, nw) }), same ? h('p', { class: 'wt-note' }, 'Nothing to change in this tone.') : null,
        h('div', { class: 'wt-acts' }, h('button', { type: 'button', class: 'wt-btn', disabled: same, onclick: () => { last = c.bridge.apply(s.raw, nw, false, 'track'); state.textContent = 'Applied as a tracked change.'; } }, 'Apply as tracked change'),
          h('button', { type: 'button', class: 'wt-btn ghost', onclick: () => { c.bridge.undo && last && c.bridge.undo(last); state.textContent = 'Undone.'; } }, 'Undo')), state);
    };
    const sel = h('select', { class: 'wt-sel', onchange: () => { si = sel.selectedIndex; state.textContent = ''; draw(); } }, ...items.map(s => h('option', {}, s.raw)));
    const tones = h('div', { class: 'wt-seg' }, ...Object.entries(WT_TONE).map(([k, v]) => h('button', { type: 'button', 'aria-pressed': String(k === tone), onclick: e => { tone = k; [...tones.children].forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget))); state.textContent = ''; draw(); } }, v.n)));
    c.sheet.replaceChildren(c.top(t.name, c.home), h('div', { class: 'wt-body' }, h('label', { class: 'wt-lbl' }, 'Clause'), sel, h('label', { class: 'wt-lbl' }, 'Tone'), tones, body));
    draw();
  },
  compare(t, c) {
    const d = wtDoc(c.bridge), rows = Object.entries(WT_STD).map(([k, std]) => { const s = d.secs.find(x => new RegExp(k.split(' ')[0], 'i').test(x.head)); const mine = s ? s.paras.join(' ') : ''; const same = mine.replace(/\s+/g, ' ') === std; return { k, s, mine, std, same }; });
    const diffs = rows.filter(r => !r.same).length;
    c.sheet.replaceChildren(c.top(t.name, c.home), h('div', { class: 'wt-body' }, h('div', { class: 'wt-sum' }, `Against “Clavia standard MSA v4”: ${diffs} of ${rows.length} clauses differ.`), h('p', { class: 'wt-note' }, 'Deleted words are in the standard but not here; inserted words are here but not in the standard.'),
      ...rows.map(r => h('div', { class: 'wt-find go', onclick: () => r.s && c.bridge.goTo(r.s.raw) }, h('div', { class: 'wt-rt' }, h('span', { class: 'wt-sv ' + (r.same ? 'ok' : r.s ? 'warn' : 'bad') }, r.same ? 'Same' : r.s ? 'Changed' : 'Missing'), h('b', {}, r.k)), r.same ? null : h('p', { class: 'wt-df', html: wtDiff(r.std, r.mine) })))));
  },
  table(t, c) {
    const d = wtDoc(c.bridge), g = re => (d.text.match(re) || [])[1];
    const mine = { Parties: g(/between\s+(.{3,40}?)\s+and\s+(.{3,40}?)[(,.]/i) ? (d.text.match(/between\s+(.{3,40}?)\s+and\s+(.{3,40}?)[(,.]/i) || []).slice(1, 3).join(' / ') : '—', Term: g(/continues for ([^.,;]+)/i) || g(/for ([^.,;]*years?)/i) || '—', 'Auto-renews': /renews automatically|automatically renew/i.test(d.text) ? 'Yes' : 'No', 'Termination for convenience': /for convenience/i.test(d.text) ? 'Customer, 60 days' : 'None', 'Governing law': g(/laws? of ([A-Z][\w ]+?)[,.;]/) || '—', 'Liability cap': /aggregate liability|shall not exceed/i.test(d.text) ? 'Capped' : 'Not stated', 'Late interest': g(/(\d+(?:\.\d+)?% per month)/) || '—' };
    const cols = [['This document', mine], ['Northwind NDA', { Parties: 'Northwind / Acme', Term: '3 years', 'Auto-renews': 'No', 'Termination for convenience': 'None', 'Governing law': 'New York', 'Liability cap': 'Not stated', 'Late interest': '—' }], ['Helios SaaS Order', { Parties: 'Helios / Acme', Term: '1 year', 'Auto-renews': 'Yes', 'Termination for convenience': 'Customer, 30 days', 'Governing law': 'Delaware', 'Liability cap': '12 months fees', 'Late interest': '1.5% per month' }]];
    const fields = Object.keys(mine), flag = (f, v) => (f === 'Liability cap' && v === 'Not stated') || (f === 'Auto-renews' && v === 'Yes') ? 'warn' : '';
    c.sheet.replaceChildren(c.top(t.name, c.home), h('div', { class: 'wt-body' }, h('p', { class: 'wt-lead' }, 'The same questions asked of every agreement. In the product this runs across a whole folder; here it is this document plus two samples.'),
      h('div', { class: 'wt-tw' }, h('table', { class: 'wt-tbl' }, h('thead', {}, h('tr', {}, h('th', {}, ''), ...cols.map(([n]) => h('th', {}, n)))),
        h('tbody', {}, ...fields.map(f => h('tr', {}, h('th', {}, f), ...cols.map(([n, v], i) => h('td', { class: flag(f, v[f]), onclick: () => i === 0 && c.bridge.goTo(f === 'Governing law' ? 'Governing Law' : f === 'Term' ? 'Term' : f) }, v[f]))))))),
      h('div', { class: 'wt-acts' }, h('button', { type: 'button', class: 'wt-btn ghost', onclick: () => { const csv = [['Field', ...cols.map(x => x[0])], ...fields.map(f => [f, ...cols.map(([, v]) => v[f])])].map(r => r.map(x => '"' + String(x).replace(/"/g, '""') + '"').join(',')).join('\n'); const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = 'tabular-review.csv'; a.click(); } }, 'Export CSV'))));
  },
};
