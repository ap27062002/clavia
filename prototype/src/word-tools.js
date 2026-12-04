/* ==================================================================
   Clavia for Word · the Toolkit.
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

const WT_TOOLS = [
  { g: 'Review', items: [
    { id: 'missing', name: 'Missing clauses', d: 'Standard protections this agreement does not contain' },
    { id: 'risk', name: 'Risk heatmap', d: 'Every section scored for one-sided or open-ended language' },
    { id: 'keyterms', name: 'Key terms', d: 'Parties, dates, amounts, durations and governing law' },
    { id: 'obligations', name: 'Obligations & deadlines', d: 'Who must do what, and by when' },
  ] },
  { g: 'Check', items: [
    { id: 'defined', name: 'Defined terms', d: 'Terms defined but never used, or used but never defined' },
    { id: 'xref', name: 'Cross-references', d: 'References to sections that do not exist' },
    { id: 'proof', name: 'Proofread', d: 'Repeated words, spacing, shall / will / must, and/or' },
    { id: 'blanks', name: 'Blanks & placeholders', d: 'Brackets, underscores and TBDs still to fill in' },
  ] },
  { g: 'Work with the agent', items: [
    { id: 'research', ui: 'research', name: 'Research with citations', d: 'Ask a question; every answer cites the clauses it came from' },
    { id: 'rewrite', ui: 'rewrite', name: 'Rewrite a clause', d: 'Plain English, firmer or balanced, applied as a tracked change' },
    { id: 'translate', ui: 'translate', name: 'Translate', d: 'A clause in French, German or Spanish, side by side' },
    { id: 'compare', ui: 'compare', name: 'Compare with another version', d: 'Our standard MSA against this document, clause by clause' },
    { id: 'table', ui: 'table', name: 'Tabular review', d: 'Key terms of this and other agreements in one grid' },
  ] },
  { g: 'Draft', items: [
    { id: 'library', name: 'Clause library', d: 'Insert a standard clause as a tracked change' },
  ] },
];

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

function waToolkit(r, bridge, onAsk) {
  const sev = { bad: 'High', warn: 'Check', ok: 'Fine', info: '' };
  const X = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  const BACK = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>';
  const sheet = h('div', { class: 'wt', role: 'dialog', 'aria-label': 'Toolkit' });
  const close = () => sheet.classList.remove('open');
  const top = (title, back) => h('div', { class: 'wt-top' },
    back ? h('button', { type: 'button', class: 'wt-ib', 'aria-label': 'Back', html: BACK, onclick: back }) : h('span', { class: 'wt-ib wt-sp' }),
    h('b', {}, title), h('button', { type: 'button', class: 'wt-ib', 'aria-label': 'Close', html: X, onclick: close }));

  const home = () => {
    sheet.replaceChildren(top('Toolkit'), h('div', { class: 'wt-body' },
      h('p', { class: 'wt-lead' }, 'Jobs Clavia runs on this document. Each one reads it fresh and shows you what it found.'),
      ...WT_TOOLS.map(g => h('section', {}, h('h4', {}, g.g), ...g.items.map(t =>
        h('button', { type: 'button', class: 'wt-row', onclick: () => open(t) }, h('span', { class: 'wt-nm' }, t.name), h('span', { class: 'wt-ds' }, t.d)))))));
  };

  const open = t => {
    if (t.id === 'library') return library();
    if (t.ui) return WT_UI[t.ui](t, { sheet, top, home, bridge, close, onAsk });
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
const WT_FR = { Confidentiality: { fr: 'Chaque partie conserve de manière confidentielle les Informations confidentielles de l’autre partie et ne les utilise que pour exécuter ou recevoir les Services.', de: 'Jede Partei hält die vertraulichen Informationen der anderen Partei geheim und nutzt sie ausschließlich zur Erbringung oder zum Empfang der Leistungen.', es: 'Cada parte mantendrá la confidencialidad de la Información Confidencial de la otra parte y la usará únicamente para prestar o recibir los Servicios.' }, 'Governing Law': { fr: 'Le présent Contrat est régi par le droit anglais, et les parties se soumettent à la compétence exclusive de ses tribunaux.', de: 'Dieser Vertrag unterliegt englischem Recht; die Parteien unterwerfen sich der ausschließlichen Zuständigkeit seiner Gerichte.', es: 'El presente Contrato se rige por el derecho inglés y las partes se someten a la jurisdicción exclusiva de sus tribunales.' } };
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
  translate(t, c) {
    const d = wtDoc(c.bridge); let lang = 'fr';
    const out = h('div', {}), sel = h('select', { class: 'wt-sel', onchange: draw }, ...d.secs.filter(s => s.paras.length).map(s => h('option', {}, s.raw)));
    const seg = h('div', { class: 'wt-seg' }, ...[['fr', 'French'], ['de', 'German'], ['es', 'Spanish']].map(([k, n]) => h('button', { type: 'button', 'aria-pressed': String(k === lang), onclick: e => { lang = k; [...seg.children].forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget))); draw(); } }, n)));
    function draw() {
      const s = d.secs.find(x => x.raw === sel.value), key = Object.keys(WT_FR).find(k => new RegExp(k, 'i').test(s.head)), tr = key && WT_FR[key][lang];
      out.replaceChildren(h('label', { class: 'wt-lbl' }, 'Original'), h('p', { class: 'wt-prev' }, wtClip(s.paras[0], 400)), h('label', { class: 'wt-lbl wt-gap' }, 'Translation'),
        tr ? h('p', { class: 'wt-prev' }, tr) : h('p', { class: 'wt-note' }, 'This demo translates the Confidentiality and Governing Law clauses. The live agent translates any clause and keeps defined terms in step with the original.'),
        tr ? h('div', { class: 'wt-acts' }, h('button', { type: 'button', class: 'wt-btn', onclick: e => { c.bridge.apply(s.head + ' (' + lang.toUpperCase() + ')', tr, true, 'track'); e.currentTarget.textContent = 'Inserted ✓'; e.currentTarget.disabled = true; } }, 'Insert below as tracked change')) : null);
    }
    c.sheet.replaceChildren(c.top(t.name, c.home), h('div', { class: 'wt-body' }, h('label', { class: 'wt-lbl' }, 'Clause'), sel, h('label', { class: 'wt-lbl' }, 'Language'), seg, out)); draw();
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
