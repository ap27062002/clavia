/* Proofread: the last read before a document goes to the other side. What can be put right,
   a leftover drafting note and a missing definition included, comes back as change cards to
   apply; what only the person can settle (blanks, tracked changes) is listed. Rules, not a model. */

/* wording offered where a term is leaned on but never defined; the person accepts it or not */
const PF_DEFINE = {
  Services: { find: /\bthe services\b/, to: m => `${m} (the “Services”)` },
  CPI: { find: /\bCPI\b/, to: () => 'the consumer price index (“CPI”)' },
  'Confidential Information': { find: /\S+\.\s*$/, inUse: true, to: m => `${m.trim()} “Confidential Information” means all information a party discloses that is marked confidential or that a reasonable person would understand to be confidential.` },
};
const PF_SPELL = { recieve: 'receive', recieved: 'received', seperate: 'separate', occured: 'occurred', occurence: 'occurrence', agreemnt: 'agreement', agreemet: 'agreement', liabilty: 'liability', indemnifiy: 'indemnify', indemnifcation: 'indemnification', confidental: 'confidential', confidentialty: 'confidentiality', terminaton: 'termination', obligaton: 'obligation', paymnet: 'payment', adress: 'address', enviroment: 'environment', neccessary: 'necessary', accomodate: 'accommodate', definately: 'definitely', untill: 'until', wich: 'which', teh: 'the', shal: 'shall', reasonabe: 'reasonable', wirtten: 'written', notwithstading: 'notwithstanding', forseeable: 'foreseeable', priviledge: 'privilege', enforcable: 'enforceable', guarentee: 'guarantee', warrenty: 'warranty', govening: 'governing', juridiction: 'jurisdiction', provison: 'provision', reciept: 'receipt', compliace: 'compliance', responsibilty: 'responsibility', sucessor: 'successor', assigment: 'assignment' };
const PF_ABBR = /(?:\b(?:e\.g|i\.e|etc|vs?|no|inc|ltd|co|corp|mr|mrs|ms|dr|st|approx)|\b[A-Z])\.$/i;
/* capitalised words a contract is expected to define before leaning on them */
const PF_TERMS = ['Agreement', 'Services', 'Confidential Information', 'Effective Date', 'SOW', 'Deliverables', 'Fees', 'Term', 'Software', 'Order Form', 'CPI', 'Personal Data', 'Intellectual Property Rights', 'Affiliate', 'Business Day'];

function pfRead(d) {
  const fixes = [], open = [];
  let sec = 'the opening';
  const body = [];
  d.paras.forEach((b, at) => {
    if (b.t === 'h1') { if (at) sec = b.v; return; }
    const p = b.v || ''; if (!p.trim()) return;
    const draft = /^\s*DRAFT\b/.test(p);
    if (!draft) body.push({ at, p, sec });
    const taken = [];
    const fix = (cat, start, value, to) => {
      if (value === to || taken.some(([a, z]) => start < z && start + value.length > a)) return;
      taken.push([start, start + value.length]);
      const pre = p.slice(Math.max(0, start - 45), start).replace(/^\S*\s/, '');
      fixes.push({ cat, to, v: { at, start, value, sec, pre, quote: pre + value, label: cat } });
    };
    const flag = (kind, title, detail) => open.push({ kind, title, detail, sec });
    if (draft) { fixes.push({ cat: 'Draft note', to: '', v: { at, start: 0, value: p, sec, pre: '', quote: p, label: 'Draft note' } }); return; }
    let m;
    const each = (re, fn) => { re.lastIndex = 0; while ((m = re.exec(p))) fn(m); };
    each(/[A-Za-z]+/g, x => { const good = PF_SPELL[x[0].toLowerCase()]; if (good) fix('Spelling', x.index, x[0], x[0][0] === x[0][0].toUpperCase() ? good[0].toUpperCase() + good.slice(1) : good); });
    each(/\b([A-Za-z]+)\s+\1\b/gi, x => { if (!/^(had|that)$/i.test(x[1])) fix('Grammar', x.index, x[0], x[1]); });
    each(/\b([Aa]n?) ([a-z]+)\b/g, x => {
      const word = x[2], art = x[1].toLowerCase();
      const vowel = /^(?:[aeio]|u(?!ni|se|su|ti)|hour|honest|honour|honor)/.test(word) && !/^(?:one\b|once\b|eu)/.test(word);
      const want = vowel ? 'an' : 'a';
      if (want !== art) fix('Grammar', x.index, x[0], (x[1][0] === 'A' ? want[0].toUpperCase() + want.slice(1) : want) + ' ' + word);
    });
    each(/\b(shall|will|may|must) (not )?(be )?(is|are|to)\b/gi, x => fix('Grammar', x.index, x[0], `${x[1]} ${x[2] || ''}${x[3] || ''}`.trim()));
    each(/(\S+)[ \t]+([,;:.])(?=\s|$)/g, x => fix('Punctuation', x.index, x[0], x[1] + x[2]));
    /* ".," is left alone: it is how "Inc.," and "etc.," are written */
    each(/\S*(?:,,|;;|::|(?<!\.)\.\.(?!\.)|,\.)\S*/g, x => fix('Punctuation', x.index, x[0], x[0].replace(/,,/g, ',').replace(/;;/g, ';').replace(/::/g, ':').replace(/\.\./g, '.').replace(/,\./g, '.')));
    each(/\b[A-Za-z]{2,}[,;](?=[A-Za-z])\S*/g, x => fix('Punctuation', x.index, x[0], x[0].replace(/([,;])(?=[A-Za-z])/, '$1 ')));
    each(/\S+ {2,}\S+/g, x => fix('Punctuation', x.index, x[0], x[0].replace(/ {2,}/, ' ')));
    each(/(\S+\.) ([a-z]\S*)/g, x => { if (!PF_ABBR.test(x[1])) fix('Grammar', x.index, x[0], `${x[1]} ${x[2][0].toUpperCase()}${x[2].slice(1)}`); });
    if (/^\d+(\.\d+)*\s/.test(p) && !/[.;:!?”")\]]\s*$/.test(p) && !/(?:\band|\bor)\s*$/.test(p)) { const x = /\S+\s*$/.exec(p); fix('Punctuation', x.index, x[0], x[0].trim() + '.'); }
    each(/\[[^\]]{0,60}\]|_{3,}|\bTBD\b|\bTBC\b|\bX{3,}\b|●+/g, x => flag('Incomplete', `Blank left to fill: ${x[0]}`, p));
    each(/\b([a-z]+(?:-[a-z]+)?) \((\d+)\)/gi, x => { const said = WA_WORDS[x[2]]; if (said && said !== x[1].toLowerCase()) flag('Incomplete', `Words and figure disagree: ${x[0]}`, p); });
    if ((p.match(/\(/g) || []).length !== (p.match(/\)/g) || []).length) flag('Punctuation', 'A bracket is not closed', p);
    if ((p.match(/“/g) || []).length !== (p.match(/”/g) || []).length || (p.match(/"/g) || []).length % 2) flag('Punctuation', 'A quotation mark is not closed', p);
    if (/\b(?:and|or|the|of|to|by|with)\s*$/i.test(p)) flag('Incomplete', 'Sentence appears to stop part way', p);
  });
  /* the document as a whole: terms and cross-references */
  const all = body.map(x => x.p).join('\n');
  const defined = t => new RegExp(`[“"]${t}[”"]`).test(all);
  for (const t of PF_TERMS) {
    if (defined(t)) continue;
    const re = new RegExp(`(?<=[a-z,’'] )${t}\\b`), uses = body.filter(x => re.test(x.p));
    if (!uses.length) continue;
    const how = PF_DEFINE[t], where = how && (how.inUse ? uses : body).find(x => how.find.test(x.p)), hit = where && how.find.exec(where.p);
    if (hit && !fixes.some(f => f.v.at === where.at && hit.index < f.v.start + f.v.value.length && f.v.start < hit.index + hit[0].length)) {
      const value = hit[0].trimEnd(), pre = where.p.slice(Math.max(0, hit.index - 45), hit.index).replace(/^\S*\s/, '');
      fixes.push({ cat: 'Definition', term: t, to: how.to(value), v: { at: where.at, start: hit.index, value, sec: where.sec, pre, quote: pre + value, label: 'Definition' } });
    } else open.push({ kind: 'Incomplete', title: `“${t}” is used but never defined`, detail: uses[0].p, sec: uses[0].sec });
  }
  for (const x of all.matchAll(/[“"]([A-Z][A-Za-z ]{1,40})[”"]\)/g)) if ((all.match(new RegExp(`\\b${x[1]}s?\\b`, 'g')) || []).length < 2) { const hit = body.find(y => y.p.includes(x[0])); open.push({ kind: 'Incomplete', title: `“${x[1]}” is defined but not used`, detail: hit.p, sec: hit.sec }); }
  const have = new Set(body.map(x => (/^(\d+(\.\d+)*)/.exec(x.p) || [])[1]).filter(Boolean));
  d.secs.forEach(s => s.num && have.add(s.num));
  for (const y of body) for (const x of y.p.matchAll(/\b(?:clause|section) (\d+(?:\.\d+)*)/gi)) if (have.size && !have.has(x[1])) open.push({ kind: 'Incomplete', title: `Points to ${x[0]}, which is not in the document`, detail: y.p, sec: y.sec });
  return { fixes, open, read: body.length };
}

/* the results: search and a filter by kind of issue over the same change cards as everywhere
   else; what only the person can settle is a card with nothing to accept */
const PF_KINDS = ['Spelling', 'Punctuation', 'Grammar', 'Definition', 'Draft note', 'Incomplete', 'Before sending'];
const PF_I = (d, n = 14) => `<svg viewBox="0 0 24 24" width="${n}" height="${n}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
function pfView(t, c, d, fixes, open) {
  const how = waHow(c, d.paras, fixes);
  const items = [...fixes.map(x => ({ cat: x.cat, text: `${x.v.value} ${x.to}`, sec: x.v.sec, fix: x })), ...open.map(x => ({ cat: x.kind, text: `${x.title} ${x.detail}`, title: x.title, sec: x.sec }))];
  let q = '', fil = 'all';
  const list = h('div', { class: 'wp-list' }), foot = h('div', { class: 'wp-dock' });
  const find = h('input', { type: 'search', placeholder: 'Search', 'aria-label': 'Search issues', oninput: () => { q = find.value.trim().toLowerCase(); draw(); } });
  const search = h('label', { class: 'jv-search2' }); search.innerHTML = PF_I('<circle cx="11" cy="11" r="6.500"/><path d="m20 20-4-4"/>'); search.append(find);
  const name = h('span', { class: 'jv-fv' }), fpop = h('div', { class: 'jv-fpop', role: 'listbox', hidden: true });
  const fbtn = h('button', { class: 'jv-fbtn', type: 'button', 'aria-haspopup': 'listbox', 'aria-expanded': 'false' }, h('span', { class: 'jv-ic jv-all', html: PF_I('<path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4" cy="6" r=".8" fill="currentColor"/><circle cx="4" cy="12" r=".8" fill="currentColor"/><circle cx="4" cy="18" r=".8" fill="currentColor"/>') }), name, h('span', { class: 'jv-fc', html: PF_I('<path d="m7 10 5 5 5-5"/>', 12) }));
  const shut = () => { fpop.hidden = true; fbtn.setAttribute('aria-expanded', 'false'); removeEventListener('click', shut); };
  fbtn.onclick = e => { e.stopPropagation(); if (!fpop.hidden) return shut(); fpop.hidden = false; fbtn.setAttribute('aria-expanded', 'true'); addEventListener('click', shut); };
  const note = it => h('div', { class: 'ed-ch wc', tabindex: '0', onclick: () => it.sec && c.bridge.goTo(it.sec) },
    h('div', { class: 'wc-h' }, wcMark('To resolve'), h('b', {}, 'To resolve'), h('span', { class: 'jv-grow' }), h('span', { class: 'wc-tag' }, it.cat)),
    h('div', { class: 'wc-x' }, it.title));
  function draw() {
    const kinds = [['all', 'All issues'], ...PF_KINDS.map(k => [k, k])], count = v => v === 'all' ? items.length : items.filter(i => i.cat === v).length;
    name.textContent = kinds.find(k => k[0] === fil)[1];
    fpop.replaceChildren(...kinds.map(([v, label]) => h('button', { class: 'jv-fitem' + (v === fil ? ' jv-sel' : ''), type: 'button', role: 'option', disabled: !count(v) && v !== 'all', onclick: () => { fil = v; shut(); draw(); } },
      h('span', { class: 'jv-fl' }, label), h('span', { class: 'jv-fn' }, String(count(v))), h('span', { class: 'jv-fck', html: v === fil ? PF_I('<path d="m5 12.500 4.500 4.500L19 7.500"/>', 13) : '' }))));
    const vis = items.filter(it => (fil === 'all' || it.cat === fil) && (!q || `${it.cat} ${it.text}`.toLowerCase().includes(q)));
    const mine = vis.filter(i => i.fix).map(i => i.fix), rest = vis.filter(i => !i.fix);
    /* accept all and reject all act on what is showing */
    const set = mine.length ? wcSet(mine, how) : null;
    list.replaceChildren(...[set && set.card(), rest.length ? h('div', { class: 'wr-card wr-chg ed-pnl' }, ...rest.map(note)) : null,
      vis.length ? null : h('div', { class: 'wt-empty' }, items.length ? 'No issue matches.' : 'Nothing to fix. It reads ready to send.')].filter(Boolean));
    foot.replaceChildren(...[set && set.foot()].filter(Boolean));
  }
  draw();
  c.sheet.replaceChildren(c.top(t.name, c.home), h('div', { class: 'wp-page' }, h('div', { class: 'wp-head' }, h('div', { class: 'jv-tools2' }, search, h('div', { class: 'jv-fmenu' }, fbtn, fpop))), list, foot));
}
WT_UI.u_proof = (t, c) => {
  const lines = ['Reading the whole document', 'Checking spelling, punctuation and grammar', 'Looking for blanks, undefined terms and broken references', 'Checking it is fit to send'];
  const box = h('div', { class: 'wt-body wp-run' }), page = c.top(t.name, c.home);
  c.sheet.replaceChildren(page, box);
  let i = 0;
  const tick = () => {
    if (!box.isConnected) return;   /* left while it ran */
    if (i === lines.length) {
      const d = wtDoc(c.bridge), { fixes, open } = pfRead(d), changed = c.bridge.changes ? c.bridge.changes().length : 0;
      if (changed) open.push({ kind: 'Before sending', title: `${changed} paragraph${changed === 1 ? ' has' : 's have'} tracked changes`, detail: 'The other side will see them unless that is intended.', sec: '' });
      return pfView(t, c, d, fixes, open);
    }
    box.querySelectorAll('.wp-line').forEach(x => { x.classList.remove('now'); });
    box.append(h('div', { class: 'wp-line now' }, lines[i++])); setTimeout(tick, 420);
  };
  tick();
};
