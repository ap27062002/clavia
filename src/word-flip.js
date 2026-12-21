/* ==================================================================
   Clavia for Word · "Read as the other side".

   The agreement read by someone looking for room to use it against us.
   Clavia asks which side we are, then answers with each opening it
   finds: what the other side could do with it, and a fix as a change
   card; what has no safe wording is left for a person. Hand-written
   rules for a provider–customer services agreement, not a model.
   Loaded after word-ripple.js.
   ================================================================== */

/* them: who could use it. A rule with no `them` cuts both ways.
   at: the paragraph. fix: [words there now, words that close it]. done: already closed */
const OS_RULES = [
  { at: /overrides a specific section of this Agreement/i, sev: 'High', done: /signed by both/i,
    use: them => `${them} could slip wording into a SOW that quietly overrides your protections on termination, confidentiality or law.`,
    fix: ['overrides a specific section of this Agreement', 'overrides a specific section of this Agreement and is signed by both parties, and no SOW may override Sections 3 to 5'] },
  { at: /generally recognised industry standards/i, them: 'Provider', sev: 'High', done: /re-perform/i,
    use: them => `${them} can fall short and offer nothing: no duty to redo the work or refund it is written down.`,
    fix: ['industry standards.', 'industry standards. Provider shall re-perform at no charge any Services that do not meet this standard.'] },
  { at: /correct and undisputed invoice/i, them: 'Customer', sev: 'High', done: /good faith/i,
    use: them => `${them} can dispute any invoice, with no reason or deadline, and the time to pay never starts.`,
    fix: ['correct and undisputed invoice', 'correct invoice, other than amounts disputed in good faith in writing within fifteen (15) days'] },
  { at: /lesser of 3% or CPI/i, them: 'Provider', sev: 'Medium', done: /published/i,
    use: them => `“CPI” is not defined, so ${them} can choose whichever index and period gives the higher figure.`,
    fix: ['3% or CPI', '3% or the change in the consumer price index published for the twelve months before the notice'] },
  { at: /renews automatically/i, them: 'Provider', sev: 'Medium', done: /remind/i,
    use: them => `${them} can stay silent until the notice date has passed and hold you for another year.`,
    fix: ['end of the then-current term.', 'end of the then-current term. Provider shall remind Customer of that date in writing at least thirty (30) days before it.'] },
  { at: /terminate this Agreement or any SOW for convenience/i, them: 'Provider', sev: 'Medium', done: /refund/i,
    use: them => `If you leave early, ${them} can keep fees paid in advance for work it will never do.`,
    fix: ['effective date of termination.', 'effective date of termination. Provider shall refund fees paid in advance for any period after that date.'] },
  { at: /terminate this Agreement or any SOW for convenience/i, them: 'Customer', sev: 'High', done: /non-cancellable/i,
    use: them => `${them} can walk away at any time and leave you with costs already committed for the rest of the work.`,
    fix: ['effective date of termination.', 'effective date of termination and non-cancellable costs reasonably incurred.'] },
  { at: /fails to cure the breach within/i, sev: 'Medium', done: /same obligation/i,
    use: them => `${them} can break the same duty again and again, cure it each time, and never give you a way out.`,
    fix: ['days.', 'days. A third breach of the same obligation within twelve (12) months need not be given a further cure period.'] },
  { at: /confidential information in confidence/i, sev: 'High', done: /\b(years?|months?)\b/i,
    use: them => `No period is stated, so ${them} can argue the duty ended with the Agreement and use your information freely.`,
    fix: ['in confidence and', 'in confidence for five (5) years after termination and'] },
  { at: /exclusive jurisdiction of its courts/i, sev: 'Medium', done: /urgent/i,
    use: them => `If ${them} is misusing your information somewhere else, you may be unable to ask a local court to stop it quickly.`,
    fix: ['jurisdiction of its courts.', 'jurisdiction of its courts, except that either party may seek urgent interim relief in any court.'] },
];
/* openings left by a clause that is not there at all */
const OS_GAPS = [
  { title: 'Limitation of Liability', missing: /liabilit/i, sev: 'High',
    use: them => `Nothing caps liability, so ${them} can claim any amount against you.`,
    text: 'Neither party’s aggregate liability under this Agreement shall exceed the fees paid or payable in the twelve (12) months preceding the claim.' },
  { title: 'Ownership of Work Product', missing: /intellectual property|ownership|work product/i, them: 'Provider', sev: 'High',
    use: them => `Nothing says who owns what is made for you, so ${them} can keep it and licence it to others.`,
    text: 'All work product created for Customer under this Agreement or any SOW is owned by Customer upon payment, and Provider assigns to Customer all rights in it.' },
  { title: 'Data Protection', missing: /personal data|data protection/i, them: 'Provider', sev: 'High',
    use: them => `Nothing governs personal data, so ${them} has no written duty to protect it or to tell you of a breach.`,
    ways: [{ label: 'Add a short clause, with the deadline left blank', gap: 'Data Protection', text: 'Provider shall protect personal data it processes for Customer and shall tell Customer of any breach affecting it within [number] hours.' }] },
];

function osFind(doc, them) {
  const fits = r => !r.them || r.them === them, out = [];
  OS_RULES.filter(fits).forEach(r => {
    const p = doc.find(r.at); if (!p || r.done.test(p.text) || !p.text.includes(r.fix[0])) return;
    out.push({ p, sev: r.sev, why: r.use(them), fix: r.fix });
  });
  const all = doc.d.text;
  OS_GAPS.filter(fits).filter(g => !g.missing.test(all)).forEach(g => out.push({ gap: g.title, text: g.text, choices: g.ways, sev: g.sev, why: g.use(them) }));
  const rank = x => x.sev === 'High' ? 0 : 1;
  return out.sort((a, b) => rank(a) - rank(b));
}

function osResult(S, bridge, found, them) {
  const fixes = found.filter(x => x.fix || x.text), checks = found.filter(x => !x.fix && !x.text);
  const label = x => x.gap ? x.gap : `${x.p.no} ${x.p.name}`;
  fixes.forEach(x => { x.before = x.gap ? '' : x.p.text; x.after = x.gap ? x.text : x.p.text.replace(...x.fix); });
  const put = x => ptPut(bridge, x);
  const parts = [];
  if (fixes.length) {
    const set = wcSet(fixes, {
      name: label, why: x => x.why,
      view: x => ({ before: x.before, after: x.after, tag: () => h('span', { class: 'wc-tag' }, x.sev) }),
      state: x => x.done ? 'ok' : x.no ? 'no' : null,
      accept: x => { x.done = put(x); }, reject: x => { x.no = true; },
      canRevert: x => !!x.no || !!(x.done && bridge.canUndoReplace),
      revert: x => { if (x.no) x.no = false; else { bridge.undo(x.done); x.done = null; } },
      goTo: x => { if (!x.gap) bridge.goTo(x.p.head); },
    });
    parts.push(h('div', { class: 'wr-sub' }, 'Openings, with a fix'), set.card());
    S.rc = { fixes, redraw: set.draw, put }; S.foot = set.foot;
  } else { S.rc = null; S.foot = null; }
  if (checks.length) parts.push(h('div', { class: 'wr-sub' }, 'For you to decide'),
    ...checks.map(x => ptCard(bridge, { ...x, label: label(x), head: x.p ? x.p.head : bridge.blocks().filter(b => b.t === 'h1').pop()?.v, note: x.gap ? 'Not in the document' : '' })));
  return h('div', { class: 'wr-stack' }, ...parts);
}

WT_UI.u_os = (t, c) => {
  c.close(); let w;
  const run = (us, them, name) => {
    const doc = rcDoc(c.bridge), found = osFind(doc, them), fixes = found.filter(x => x.fix || x.text).length, high = found.filter(x => x.sev === 'High').length;
    if (!found.length) return w.bot(`Reading as ${them}, I found none of the openings I check for. That does not mean there are none.`);
    w.bot(`Reading as ${name}, I found ${found.length} opening${found.length === 1 ? '' : 's'} to use against you as ${us}, ${high} of them serious. ${fixes} ${fixes === 1 ? 'has a fix' : 'have fixes'} you can accept. The wording is a starting point, and these checks do not find every loophole.`,
      () => osResult(w.S, c.bridge, found, them),
      [{ source: 'agreement', query: 'Read the whole agreement', count: `${doc.paras.length} paragraphs`, rows: doc.d.secs.map(s => ({ title: s.raw })) },
        { source: 'think', query: `Read it as ${them}, looking for room to use it`, count: `${found.filter(x => !x.gap).length} in the wording`, rows: found.filter(x => !x.gap).map(x => ({ title: `${x.p.no} ${x.p.name}`, meta: x.sev })) },
        { source: 'think', query: 'Looked for clauses that are not there', count: `${found.filter(x => x.gap).length} missing`, rows: found.filter(x => x.gap).map(x => ({ title: x.gap, meta: x.sev })) },
        { source: 'edit', query: 'Drafted fixes', count: `${fixes}`, ms: 900 }]);
  };
  const begin = () => {
    const text = w.doc().text;
    if (!/\bProvider\b/.test(text) || !/\bCustomer\b/.test(text)) return w.bot('My checks are written for an agreement between a Provider and a Customer, and I do not find both here.');
    /* the company named just before each role */
    const who = role => (new RegExp(`([A-Z][\\w&.,’' -]*?(?:Inc\\.|Ltd\\.?|LLC|plc|GmbH))[^()]*\\(“${role}”\\)`).exec(text) || [])[1]?.replace(/^(?:and|between) /i, '').trim();
    const side = (us, them) => ({ name: `We are the ${us}`, d: [who(us), `read as the ${them}`].filter(Boolean).join(' · '), run: () => run(us, them, who(them) || `the ${them}`) });
    w.ask('Which side are we on? I will read the agreement as the other one.', [side('Customer', 'Provider'), side('Provider', 'Customer')]);
  };
  w = waSession(c.bridge, c.chat, 'Read this agreement as the other side', begin); w.start();
  w.follow = text => rcTyped(w, text);
};
