/* ==================================================================
   Intake · "The deal", on a request's Overview.

   What a sales rep asks of a contract that is with legal, answered on
   Clavia's own request page, so the rep (in Salesforce) and the lawyer
   look at the same thing: whose move it is and for how long, whether the
   close date holds, and what the other side changed, grouped by who has to
   decide it, with where the playbook stands and what has been decided.
   Read from the request's own rounds (mxRounds); nothing is kept apart.
   Loaded after modules-work.js; drawn by the request page's summary().
   ================================================================== */

const MXD_OWNERS = [
  ['security', 'Security and privacy', /data|privacy|dpa|security|residen|breach|subprocess|audit/i],
  ['finance', 'Finance and deal desk', /pay|price|fee|discount|invoice|ramp|charge/i],
  ['commercial', 'Commercial', /renew|minimum|scope|volume|auto-?renew/i],
  ['legal', 'Legal', /./],
];
const mxdOwner = (p) => (MXD_OWNERS.find(([, , re]) => re.test(p.term + ' ' + p.clause)) || MXD_OWNERS[MXD_OWNERS.length - 1])[0];
const MXD_PB = { accept: ['Acceptable', 'is-ok'], counter: ['Counter available', 'is-ask'], keep: ['Hold our wording', 'is-ask'], signoff: ['Must escalate', 'is-no'] };
const MXD_DECIDED = { accept: 'Accepted', counter: 'Countered', keep: 'Held', signoff: 'With sign-off' };

/* every point of the latest unanswered round of every document */
function mxdPoints(r) {
  const out = [];
  for (const d of mxDocuments(r)) { const rd = mxRoundOf(r, d.id); if (rd && rd.points) rd.points.forEach(p => out.push({ ...p, _doc: d.title, _answered: !!rd.answered })); }
  return out;
}

function mxDealCard(r) {
  if (!r.counterparty) return null;
  const pts = mxdPoints(r), move = mxWhoseMove(r);
  const open = pts.filter(p => !p._answered && (!p.decision || p.decision.d === 'signoff'));
  const since = (r.activity || []).length ? Math.max(0, Math.round((Date.now() - new Date(r.activity[r.activity.length - 1].when)) / 864e5)) : 0;
  const days = Math.max(0, Math.ceil((new Date(r.due) - Date.now()) / 864e5));
  const need = open.length * 1.2 + 1.5;
  const risk = days < 0 || need > days ? [`At risk: ${open.length} open ${open.length === 1 ? 'point' : 'points'}, ${days} ${days === 1 ? 'day' : 'days'} left`, 'is-no'] : need > days * .7 ? [`Tight: ${open.length} open, ${days} days left`, 'is-ask'] : [`On track: ${days} days left`, 'is-ok'];
  const who = move === 'Requester' ? `${r.submitter.split(' ')[0]} (${r.team || 'Sales'})` : move === 'Counterparty' ? r.counterparty : (r.attorney || 'Legal');
  const chip = (t, c) => h('span', { class: 'mxd-chip ' + c }, t);
  const groups = MXD_OWNERS.map(([k, label]) => [k, label, pts.filter(p => !p._answered && mxdOwner(p) === k)]).filter(([, , l]) => l.length);
  return h('section', { class: 'mxd' },
    h('div', { class: 'mxd-h' }, h('h2', {}, 'The deal'), h('span', { class: 'jv-grow' }), chip(risk[0], risk[1])),
    h('div', { class: 'mxd-move' }, h('small', {}, 'Whose move'), h('b', {}, who), h('span', {}, since ? ` · ${since} ${since === 1 ? 'day' : 'days'}` : ' · today'),
      move === 'Legal' && since >= 2 ? chip('Nothing touched for ' + since + ' days', 'is-ask') : null),
    pts.filter(p => !p._answered).length ? h('div', { class: 'mxd-sum' }, h('small', {}, 'What they changed, in plain words'),
      pts.filter(p => !p._answered).map(p => `${p.term.toLowerCase()}: ${p.brief.toLowerCase()}`).join('; ') + '.') : null,
    ...groups.map(([k, label, list]) => h('div', { class: 'mxd-g' }, h('div', { class: 'mxd-gh' }, h('b', {}, label), h('small', {}, `${list.length} ${list.length === 1 ? 'point' : 'points'}`)),
      ...list.map(p => { const s = MXD_PB[p.suggest?.d] || MXD_PB.keep, dec = p.decision?.d;
        return h('div', { class: 'mxd-p' }, h('span', { class: 'mxd-pt' }, p.term, p.flag ? h('small', {}, p.flag) : null),
          chip(s[0], s[1]), chip(dec ? MXD_DECIDED[dec] : 'To decide', dec && dec !== 'signoff' ? 'is-ok' : 'is-send')); }))),
    h('div', { class: 'mxd-sf' }, h('small', {}, 'Shown on the Salesforce opportunity'), `Contract status: ${(MX_ST.req[r.status] || {}).label || r.status} · Whose move: ${who} · ${open.length} open ${open.length === 1 ? 'point' : 'points'}`));
}


/* Clavia opened inside Salesforce for a sales rep (?embed=1&as=Name): the list is the requests that person raised, and no one else's */
(function () {
  const m = /[?&]as=([^&]+)/.exec(location.search);
  if (m && /[?&]embed=1/.test(location.search) && typeof MX !== 'undefined' && MX.intake?.list) MX.intake.list.filters = { submitter: [decodeURIComponent(m[1])] };
  /* in Salesforce the person at the keyboard is the rep: what they write, upload and tag is theirs, not a lawyer's */
  if (m && /[?&]embed=1/.test(location.search) && typeof USER !== 'undefined') { const n = decodeURIComponent(m[1]); Object.assign(USER, { name: n, greeting: n.split(' ')[0], email: n.toLowerCase().replace(/\s+/g, '.') + '@unifyapps.com' }); }
})();


/* ==================================================================
   What a rep sees in a deal's Activity, inside Salesforce.

   Not every note and read Clavia makes. Only: a change of status, the
   deal team changed, a document added or deleted, an email sent, legal
   writing to the requester (and what they answered), and a message that
   tags the rep or that the rep wrote. Never the lawyers' own talk.
   Outside Salesforce the whole history is shown, as before.
   ================================================================== */
const MXD_EMBED = /[?&]embed=1/.test(location.search);
function mxDealKeep(r, a, force) {
  if (!MXD_EMBED && !force) return true;
  const what = a.what || '', first = (r.submitter || '').split(' ')[0];
  /* what the rep sees of the request's history: the basics, and what is said to them.
     Not the lawyers' own conversation, and not Clavia's reading of a document. */
  if (a.ev === 'submit' || /^submitted the request/i.test(what)) return true;
  if (a.ev === 'status') return true;                                      // a change of status
  if (a.ev === 'assign' || /(?:added|removed) .+ (?:to|from) the deal team/i.test(what)) return true;   // the deal team changed
  if (a.ev === 'version') return /uploaded|added|removed|deleted/i.test(what) && !/compared/i.test(what);   // a document added or deleted
  if (a.ev === 'email') return /sent|emailed/i.test(what);                 // an email sent
  if (a.ev === 'message') return true;                                      // a message the rep wrote to someone off Clavia, and what came back
  if (a.kind === 'reply') return a.to === first || a.who === r.submitter;  // legal writing to the requester, and the answer
  if (a.kind === 'note') return a.who === r.submitter || (!!first && new RegExp('@' + first, 'i').test(what));   // the rep's own comment, and a message that tags them
  return false;                                                            // Clavia's own reading, and the lawyers' own talk
}


/* ==================================================================
   Dummy history for a request started from a Salesforce opportunity, so its Activity has something to read:
   the lawyer picking it up, its status moving, the deal team growing, a question to the rep and their answer,
   a document, an email sent. Sample data, never a rule.
   ================================================================== */
function mxSeedSalesActivity(r) {
  const lawyer = r.attorney || 'Matt Rivera', first = (r.submitter || '').split(' ')[0] || 'there';
  /* the request was made a few hours ago, and these followed it */
  const base = Date.now() - 4 * 36e5, at = (mins) => new Date(base + mins * 6e4).toISOString();
  r.created = at(0); (r.activity || []).forEach(x => { if (x.ev === 'submit' || /^submitted the request/.test(x.what || '')) x.when = at(0); });
  if (!r.attorney) r.attorney = lawyer;
  const team = (typeof mxPeople === 'function' ? mxPeople(r) : null);
  const other = ['Aisha Rahman', 'Sarah Lin'].map(n => (typeof MX_STAFF !== 'undefined' ? MX_STAFF : []).concat(typeof MX_LEGAL !== 'undefined' ? MX_LEGAL : []).find(p => p.name === n)).filter(Boolean);
  if (team) other.forEach(p => { if (!team.some(x => x.name === p.name)) team.push({ name: p.name, role: p.role, side: typeof MX_LEGAL !== 'undefined' && MX_LEGAL.some(x => x.name === p.name) ? 'legal' : 'business', email: typeof mxEmail === 'function' ? mxEmail(p.name) : '' }); });
  const cp = r.counterparty || 'the counterparty';
  r.status = 'progress';
  const list = r.activity ||= [];
  list.push(
    { who: 'Roger Bennett', ev: 'assign', what: `assigned this to ${lawyer}`, when: at(8) },
    { who: lawyer, ev: 'status', what: 'moved this to Drafting', when: at(15) },
    { who: lawyer, kind: 'reply', to: first, what: `Hi ${first}, I have picked this up. Can you confirm who signs for ${cp} and the address for notices?`, when: at(22) },
    { who: r.submitter, kind: 'reply', what: `Their General Counsel signs. Notices go to the registered office, I will send the address today.`, when: at(41) },
    ...other.map((p, i) => ({ who: lawyer, ev: 'assign', what: `added ${p.name} to the deal team`, when: at(48 + i) })),
    { who: lawyer, kind: 'note', what: `Internal: the cap sits above our usual range. @${other[0]?.name || 'Aisha Rahman'} can you check the data terms before this goes out?`, when: at(55) },
    { who: lawyer, ev: 'version', what: `uploaded v2 of ${r.title}`, when: at(90) },
    { who: lawyer, ev: 'email', what: `emailed v2 to ${cp}`, when: at(120) },
    { who: lawyer, kind: 'note', what: `@${first} the draft has gone to ${cp}. I will tell you as soon as they reply.`, when: at(122) },
  );
  r.updated = new Date().toISOString();
}


/* ==================================================================
   What a rep may offer without legal, and what the playbook says about the rest.
   Sample positions, never a rule. A choice outside the list never blocks the rep: it becomes a request to legal.
   ================================================================== */
const MXD_POL = {
  pay:   { label: 'Payment terms',  ok: ['30 days', '45 days'], fallback: ['60 days'],
    ask: 'We pay-term at 30 days from invoice; 45 is pre-approved.' },
  law:   { label: 'Governing law',  ok: ['England and Wales', 'Ireland'], fallback: ['New York', 'Delaware'] },
  renew: { label: 'Renewal',        ok: ['Auto-renews', 'Fixed term'], fallback: [] },
};
const mxdMoney = (v) => {
  const m = /([\d][\d,.]*)\s*(m|k)?/i.exec(String(v || '').replace(/[£$€]/g, '')); if (!m) return 0;
  let n = parseFloat(m[1].replace(/,/g, '')); if (/^m$/i.test(m[2] || '')) n *= 1e6; else if (/^k$/i.test(m[2] || '')) n *= 1e3; return n || 0;
};
/* accepted: ours · fallback: allowed, with the approved wording · outside: legal has to look */
function mxTermStatus(k, v) {
  const p = MXD_POL[k]; if (!p || !v) return null;
  return p.ok.includes(v) ? 'accepted' : p.fallback.includes(v) ? 'fallback' : 'outside';
}
function mxDealRules(r) {
  const T = r.termVals || {}, issues = [], terms = [];
  const di = r.dealInfo || {}, val = mxdMoney(di.value && di.value !== '—' ? di.value : T.value);
  if (val > 1e6) issues.push({ k: 'value', who: 'Finance', text: 'Over £1m needs Finance sign-off', reason: 'it is over £1m and needs Finance sign-off' });
  if (/\b(council|nhs|ministry|government|borough|county|authority|police|department|university)\b/i.test(r.counterparty || ''))
    issues.push({ k: 'public', who: 'Legal', text: 'Public sector buyer needs legal review', reason: 'the buyer is public sector' });
  for (const k of Object.keys(MXD_POL)) {
    const v = T[k], s = mxTermStatus(k, v); if (!s) continue;
    terms.push({ k, label: MXD_POL[k].label, value: v, status: s });
    if (s === 'outside') issues.push({ k, who: 'Legal', text: `${MXD_POL[k].label}: ${v} is outside the approved list`,
      reason: k === 'pay' ? `you picked net-${parseInt(v, 10) || v}` : `you picked ${v}` });
  }
  return { issues, terms, fallbacks: terms.filter(t => t.status === 'fallback'), accepted: terms.filter(t => t.status === 'accepted') };
}

/* Ask Clavia about the template, answered from the playbook: the position, the approved fallback, and wording to paste into an email */
function mxSalesAnswer(r, text) {
  const q = String(text || '').toLowerCase(), cp = (r.counterparty || 'them').split(/\s+/)[0];
  const net = /net[\s-]?(\d{2,3})|(\d{2,3})\s*days?/.exec(q), n = net ? +(net[1] || net[2]) : null;
  if (/net|payment|pay\b|invoice|days/.test(q) && (n || /payment|net/.test(q))) {
    if (n === 90 || (n && n > 60)) return `Net-${n} is outside the playbook, so I cannot offer it without legal. Our standard is 30 days and 45 is pre-approved; 60 is the fallback. Tell ${cp} we can do up to 60 days, and press Get legal if they hold out for ${n}.\n\nPaste: “We can offer payment within 60 days of invoice. Beyond that we would need to take it to our legal team, and I can come back to you on that.”`;
    if (n === 60) return `Yes, but net-60 is the fallback, not the standard. You may offer it once they have pushed on 45, and ideally in return for annual billing in advance.\n\nPaste: “We can extend payment to 60 days from invoice, on the basis that the annual fee is invoiced in advance.”`;
    return `Our position is 30 days from invoice, and 45 days is pre-approved, so you can say yes to either. Net-60 is the fallback; anything longer needs legal.\n\nPaste: “Our standard terms are payment within 30 days of invoice. I can agree 45 days if that helps.”`;
  }
  if (/scot|scotland/.test(q)) return `Scots law is not pre-approved, so it would need legal. Our position is England and Wales; Ireland is also pre-approved, and New York and Delaware are fallbacks. If ${cp} insists on Scots law, the fallback is England and Wales law with Scottish courts as non-exclusive.\n\nPaste: “Our agreements are governed by the laws of England and Wales. We are able to agree that the Scottish courts have non-exclusive jurisdiction, if that would help.”`;
  if (/govern|jurisdiction|law\b/.test(q)) return `England and Wales first; Ireland is pre-approved too, and New York or Delaware are fallbacks. Anything else needs legal.\n\nPaste: “This Agreement is governed by the laws of England and Wales.”`;
  if (/liab|cap/.test(q)) return `We open at 12 months of fees as the cap. The fallback is up to 150% of annual fees, with a £3m super-cap for data breach. Above that needs legal.\n\nPaste: “Each party’s total liability is limited to the fees paid in the 12 months before the claim. For a data breach we can agree a separate cap of £3m.”`;
  if (/renew|auto/.test(q)) return `Automatic renewal for 12 months, with 60 days’ notice to stop it. The fallback is 90 days’ notice. A longer renewal term needs legal.\n\nPaste: “The agreement renews for periods of twelve months unless either party gives 60 days’ notice before the end of the term.”`;
  if (/terminat/.test(q)) return `Either side can end it for a material breach not cured in 30 days. Ending for convenience is outside the playbook for customers, and needs legal.\n\nPaste: “Either party may terminate for the other’s material breach that is not cured within 30 days of notice.”`;
  if (/data|breach|dpa|privacy/.test(q)) return `A data processing addendum goes with every deal that handles personal data. We give 48 hours’ notice of a security incident; 24 hours is outside the playbook.\n\nPaste: “We will tell you of any security incident affecting your data without undue delay and within 48 hours.”`;
  return 'I answer from the playbook, with the approved fallback wording to paste into your email. Try: “Can I offer net-60?”, “What do I say if they want Scots law?” or “What is our liability cap?”';
}
