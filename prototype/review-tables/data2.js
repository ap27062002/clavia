/* ================================================================
   Vault, column library, column sets, playbooks, rules.
 ================================================================ */
var R2 = rng(77231);
function pick2(a) { return a[Math.floor(R2() * a.length)]; }
function hash(s) { var h = 0; s = String(s); for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); }

/* extra facts on every contract, so more columns have something to read */
function enrich(r) {
  var h = hash(r.n);
  r.law = /Governing law: New York/.test(r.why || '') ? 'New York' : (h % 50 === 3 ? 'Scotland' : h % 13 === 1 ? 'New York' : 'England and Wales');
  r.payDays = /Payment terms 60/.test(r.why || '') ? 60 : [30, 30, 30, 45, 30, 60][h % 6];
  r.sla = /No service levels/.test(r.why || '') ? false : /Services|Master|Colocation|Customer MSA|Subscription|Hosting/i.test(r.t + r.n);
  r.tfc = /Termination for convenience/.test(r.why || '') ? 'one' : r.t === 'NDA' || r.t === 'DPA' ? null : ['one', null, 'both', null, null][h % 5];
  r.tfcDays = [90, 60, 30][h % 3];
  r.coc = h % 4 === 0 ? 'consent' : 'notice';
  r.ins = ['$2,000,000', '$5,000,000', '$1,000,000'][h % 3];
  r.value = r.t === 'NDA' || r.t === 'DPA' ? 0 : r.s === 'Seller' ? 60000 + (h % 40) * 52000 : 18000 + (h % 30) * 29000;
  r.subDays = [30, 14, 30][h % 3]; r.breachHrs = [48, 72, 24][h % 3]; r.loc = ['the UK and the EU', 'UK only', 'the UK, the EU and the US'][h % 3]; r.delDays = [30, 90, 30][h % 3];
  r.status = r.status || 'Executed';
  r.vault = r.vault || (r.t === 'DPA' ? 'dpas' : r.t === 'NDA' ? 'ndas' : r.s === 'Buyer' ? 'sup' : 'cus');
}
ROWS.forEach(enrich);
/* seven customer contracts worth more than $1M a year */
['Acme Corp', 'Quarry Analytics', 'Granite Bank', 'Nimbus Airlines', 'Delta Pharma', 'Tidewater Ports', 'Jasper Energy'].forEach(function (cp, i) {
  var r = ROWS.find(function (x) { return x.cp === cp && x.t !== 'DPA'; }); if (r) r.value = [1450000, 1220000, 2380000, 1100000, 1640000, 1060000, 1310000][i];
});
ROWS.forEach(function (r) { if (r.s === 'Seller' && r.value > 1000000 && ['Acme Corp', 'Quarry Analytics', 'Granite Bank', 'Nimbus Airlines', 'Delta Pharma', 'Tidewater Ports', 'Jasper Energy'].indexOf(r.cp) < 0) r.value = 940000 - (r.id % 9) * 61000; });

var VAULTS = [
  { id: 'sup', name: 'Supplier agreements', src: 'iManage' },
  { id: 'cus', name: 'Customer contracts', src: 'SharePoint' },
  { id: 'dpas', name: 'Customer DPAs', src: 'Box' },
  { id: 'ndas', name: 'NDAs', src: 'Google Drive' },
  { id: 'legacy', name: 'Legacy shared drive', src: 'Google Drive' }
];

/* document status, as Vault keeps it */
var STATUSES = ['Draft', 'Out for signature', 'Executed', 'Expired', 'Terminated'];
function docStatus(rr) { var z = R2(); if (rr < TODAY) return z < .18 ? 'Terminated' : 'Expired'; return z < .07 ? 'Draft' : z < .13 ? 'Out for signature' : 'Executed'; }
/* the rest of Vault: 1,190 more contracts outside the Jan–Jun 2027 window */
var DOCS = ROWS.slice();
(function more() {
  var cps = SUPPLIERS.map(function (x) { return [x[0], 'Buyer']; }).concat(CUSTOMERS.filter(function (x) { return x[1] !== 'DPA'; }).map(function (x) { return [x[0], 'Seller']; }))
    .concat([['Alder Media', 'Seller'], ['Bramble Foods', 'Seller'], ['Cinder Labs', 'Seller'], ['Dovetail Hotels', 'Seller'], ['Ember Health', 'Seller'], ['Fable Travel', 'Seller'], ['Gale Insurance', 'Seller'], ['Hearth Homes', 'Seller'],
      ['Ivory Print', 'Buyer'], ['Jetty Freight', 'Buyer'], ['Kiln Software', 'Buyer'], ['Loom Analytics', 'Buyer'], ['Mason Facilities', 'Buyer'], ['Nook Office', 'Buyer'], ['Otter Couriers', 'Buyer'], ['Pylon Energy', 'Buyer']]);
  var typesB = ['Supplier Agreement', 'Services Agreement', 'Order Form', 'Statement of Work', 'Amendment', 'Licence Agreement', 'Master Agreement', 'Supply Agreement'];
  var typesS = ['Customer MSA', 'Order Form', 'Subscription Agreement', 'Statement of Work', 'Amendment', 'Renewal Order'];
  var seen = {}; ROWS.forEach(function (r) { seen[r.n] = 1; });
  var id = ROWS.length, guard = 0;
  /* the rest of the Brightline family, outside the Jan–Jun 2027 window */
  [['Brightline Hosting – Order #4 (capacity)', 'Order form', D(2027, 9, 1), 'm12'], ['Brightline Hosting – Data Processing Addendum', 'DPA', D(2028, 3, 1), 'm12']].forEach(function (x) {
    var doc = { id: id++, n: x[0], cp: 'Brightline Hosting', t: x[1], s: 'Buyer', r: x[2], tm: 12, a: true, nd: 60, cap: x[3], pb: x[1] === 'DPA' ? 'None' : 'Within', why: null, C: 12, N: x[1] === 'DPA' ? 8 : 3, status: 'Executed', rel: 'sup' };
    doc.T = doc.C - 3; doc.L = doc.C - 6; doc.start = addMonths(doc.r, -doc.tm); doc.dead = addDays(doc.r, -doc.nd); doc.file = doc.n + '.pdf'; seen[doc.n] = 1; enrich(doc); DOCS.push(doc);
  });
  while (DOCS.length < 1286 && guard++ < 20000) {
    var cp = pick2(cps), side = cp[1];
    var roll = R2();
    var t = roll < .06 ? 'NDA' : roll < .1 ? 'DPA' : pick2(side === 'Buyer' ? typesB : typesS);
    var nth = 1 + Math.floor(R2() * 6);
    var n = cp[0] + ' – ' + (t === 'NDA' ? 'Mutual NDA' : t === 'DPA' ? 'Data Processing Addendum' : t) + (nth > 1 && t !== 'NDA' && t !== 'DPA' ? ' ' + nth : '');
    if (seen[n]) continue; seen[n] = 1;
    var s = side;
    /* renewal outside 1 Jan – 30 Jun 2027 */
    var rr, z = R2();
    if (z < .1) rr = addDays(D(2025, 6, 1), Math.floor(R2() * 480));          /* already ended */
    else if (z < .3) rr = addDays(D(2026, 11, 1), Math.floor(R2() * 60));      /* Nov–Dec 2026 */
    else rr = addDays(D(2027, 7, 1), Math.floor(R2() * 540));                  /* Jul 2027 – Dec 2028 */
    var tm = pick2([12, 24, 36]), nd = pick2([30, 60, 90, 90, 60]);
    var pbRoll = R2();
    var pb = t === 'DPA' ? 'None' : pbRoll < .1 ? 'Outside' : pbRoll < .28 ? 'Fallback' : 'Within';
    var doc = { id: id++, n: n, cp: cp[0], t: t === 'NDA' ? 'NDA' : t === 'DPA' ? 'DPA' : t.charAt(0) + t.slice(1).toLowerCase().replace('msa', 'MSA'), s: s, r: rr, tm: tm, a: R2() > .15, nd: nd,
      cap: t === 'NDA' ? 'conf' : pb === 'Outside' ? (s === 'Buyer' ? 'm6' : 'unc') : pb === 'Fallback' ? (s === 'Buyer' ? 'm12' : 'm24') : (s === 'Buyer' ? 'x2' : 'm12'),
      pb: pb, why: pb === 'Outside' ? (s === 'Buyer' ? 'Liability cap: 6 months of fees' : 'Uncapped data breach liability') : pb === 'Fallback' ? (s === 'Buyer' ? 'Liability cap: 12 months of fees' : 'Liability cap: 24 months of fees') : null,
      C: 11 + Math.floor(R2() * 8), N: 6 + Math.floor(R2() * 24), status: docStatus(rr) };
    doc.T = doc.C - 3; doc.L = doc.C - 6; doc.rel = side === 'Buyer' ? 'sup' : 'cus';
    doc.start = addMonths(doc.r, -doc.tm); doc.dead = doc.nd && doc.a ? addDays(doc.r, -doc.nd) : null;
    doc.file = doc.n + (R2() > .7 ? '.docx' : '.pdf');
    if (R2() < .18) doc.vault = 'legacy';
    enrich(doc);
    DOCS.push(doc);
  }
})();
/* demo (10 Nov): “Which NDAs renew in the next 90 days?” finds 27 signed NDAs, enough to show as one Vault card.
   Signed NDAs outside the 96 renewals are moved into the window, spread across it; nothing else changes. */
(function ndaWindow() {
  var t0 = +TODAY, end = t0 + 85 * 864e5, inW = function (d) { return d.t === 'NDA' && d.status === 'Executed' && +d.r >= t0 && +d.r <= end; };
  var need = 27 - DOCS.filter(inW).length, pool = DOCS.filter(function (d) { return d.id >= ROWS.length && d.t === 'NDA' && d.status === 'Executed' && !inW(d) && +d.r > end; });
  for (var i = 0; i < need && i < pool.length; i++) {
    var d = pool[i]; d.r = addDays(TODAY, 4 + Math.round(i * 80 / Math.max(1, need - 1)));
    d.start = addMonths(d.r, -d.tm); d.dead = d.nd && d.a ? addDays(d.r, -d.nd) : null;
  }
})();

/* ---------- the column library ---------- */
function para(r, pid) { var pages = docOf(r); for (var i = 0; i < pages.length; i++) for (var j = 0; j < pages[i].items.length; j++) { var it = pages[i].items[j]; if (it.id === pid) return { page: pages[i].n, it: it }; } return null; }
function fromHead(r, head, ans, why) {
  docOf(r); var k = r._heads[head];
  if (!k) return { nf: true, why: 'This contract has no ' + head.toLowerCase() + ' clause.' };
  var p = para(r, k + '.1');
  return { ans: ans(r, p.it.t), src: { cl: 'Clause ' + k + '.1', head: head, page: p.page, para: 1, pid: k + '.1', quote: k + '.1 ' + p.it.t }, why: why(r) + ' [1]' };
}
function fromPid(r, pid, head, ans, why) {
  var p = para(r, pid); if (!p) return { nf: true, why: why(r, true) };
  return { ans: ans(r), src: { cl: /^\d/.test(pid) ? 'Clause ' + pid : head, head: head, page: p.page, para: +String(pid).split('.')[1] || 1, pid: pid, quote: (/^\d/.test(pid) ? pid + ' ' : '') + p.it.t }, why: why(r) + ' [1]' };
}
var COLDEF = {
  side:   { name: 'Our side', type: 'Pick list', q: 'Which side of this contract are we on: Buyer or Seller?', reads: 'Parties, Recitals' },
  ren:    { name: 'Renewal date', type: 'Date', q: 'On what date does the current term end or renew?', reads: 'Renewal, Term clauses' },
  auto:   { name: 'Auto-renews?', type: 'Pick list', options: ['Yes', 'No'], q: 'Does the contract renew automatically unless someone gives notice?', reads: 'Renewal, Term clauses' },
  notice: { name: 'Notice period', type: 'Number', q: 'How much notice must be given to stop the renewal?', reads: 'Renewal, Termination clauses' },
  dead:   { name: 'Notice deadline', type: 'Date', q: 'Renewal date minus notice period.', reads: 'Renewal date and Notice period columns', calc: true, from: ['ren', 'notice'] },
  cap:    { name: 'Liability cap', type: 'Money', q: 'What is the cap on total liability under this contract?', reads: 'Limitation of liability clause', always: true },
  pb:     { name: 'Playbook check', type: 'Pick list', q: 'Is this contract Within, at a Fallback or Outside the playbook for its type and our side?', reads: 'The playbook for this contract’s type and our side', playbook: true },
  law:    { name: 'Governing law', type: 'Pick list', q: 'Which law governs this contract?', reads: 'Governing law clause', gen: function (r) { return fromHead(r, 'Governing law', function (r) { return r.t === 'DPA' ? 'England and Wales' : r.law; }, function () { return 'The governing law clause names it.'; }); } },
  pay:    { name: 'Payment terms', type: 'Number', q: 'How many days does the paying party have to pay an invoice?', reads: 'Fees and payment clause', gen: function (r) { return fromHead(r, 'Fees and payment', function (r) { return r.payDays + ' days'; }, function (r) { return 'Undisputed invoices are due within ' + r.payDays + ' days.'; }); } },
  value:  { name: 'Annual value', type: 'Money', q: 'What are the annual fees under this contract?', reads: 'Fees and payment clause, Order Form', gen: function (r) { if (!r.value) return { nf: true, why: 'There are no fees in this contract.' }; return fromHead(r, 'Fees and payment', function (r) { return money(r.value); }, function (r) { return 'The fees clause sets annual fees of ' + money(r.value) + '.'; }); } },
  sla:    { name: 'Service levels', type: 'Pick list', options: ['Yes', 'No'], q: 'Does the supplier commit to service levels with credits?', reads: 'Service levels clause, Schedule 2', gen: function (r) { return fromHead(r, 'Service levels', function () { return 'Yes, with credits'; }, function () { return 'Schedule 2 sets the service levels; credits are the sole remedy.'; }); } },
  ins:    { name: 'Insurance', type: 'Money', q: 'How much professional indemnity insurance must the supplier hold?', reads: 'Insurance clause', gen: function (r) { return fromHead(r, 'Insurance', function (r) { return r.ins; }, function (r) { return 'Professional indemnity cover of at least ' + r.ins + ' a claim.'; }); } },
  assign: { name: 'Assignment', type: 'Free text', q: 'Can either party assign the contract without consent?', reads: 'Assignment clause', gen: function (r) { return fromHead(r, 'Assignment', function () { return 'Needs written consent'; }, function () { return 'Neither party may assign without the other’s written consent.'; }); } },
  coc:    { name: 'Change of control', type: 'Free text', q: 'What happens if the supplier has a change of control?', reads: 'Change of control, Assignment clauses', always: true, gen: function (r) { return fromHead(r, 'Change of control', function (r) { return r.coc === 'consent' ? 'Our consent needed; we can end it' : 'Notice within 10 business days'; }, function (r) { return r.coc === 'consent' ? 'The supplier needs our written consent, or we may end the contract on 30 days’ notice.' : 'The supplier only has to tell us.'; }); } },
  consent:{ name: 'Consent needed on change of control?', type: 'Pick list', options: ['Yes', 'No'], q: 'Does a change of control need the other party’s consent?', reads: 'Change of control clause', gen: function (r) { return fromHead(r, 'Change of control', function (r) { return r.coc === 'consent' ? 'Yes' : 'No'; }, function (r) { return r.coc === 'consent' ? 'Written consent is needed before the change.' : 'Notice is enough; no consent is needed.'; }); } },
  tfc:    { name: 'Unilateral termination?', type: 'Pick list', options: ['Yes', 'No'], q: 'Can only one party end the contract early without cause?', reads: 'Term, Termination clauses', gen: function (r) { if (!r.tfc) return { nf: true, why: 'There is no right to end the contract early without cause.' }; return fromPid(r, r.T + '.4', 'Termination for convenience', function (r) { return r.tfc === 'one' ? (r.s === 'Seller' ? 'Yes, the customer can, on ' : 'Yes, we can, on ') + r.tfcDays + ' days’ notice' : 'No, either party can, on ' + r.tfcDays + ' days’ notice'; }, function (r) { return r.tfc === 'one' ? 'Only the customer may end the contract early without cause.' : 'Both parties have the same right to end early.'; }); } },
  audit:  { name: 'Audit rights', type: 'Free text', q: 'What audit rights does the customer or controller have?', reads: 'Audit clause', gen: function (r) { return fromHead(r, 'Audit', function (r) { return r.t === 'DPA' ? 'Once a year, 30 days’ notice' : 'Once a year, 10 business days’ notice'; }, function () { return 'One audit in any 12-month period, on notice.'; }); } },
  cpty:   { name: 'Counterparty', type: 'Free text', q: 'Who is the other party to this contract?', reads: 'Parties', gen: function (r) { return fromPid(r, 'parties', 'Parties', function (r) { return r.cp; }, function () { return 'Named as the other party on the first page.'; }); } },
  parties:{ name: 'Parties', type: 'Free text', q: 'Who are the parties?', reads: 'Parties', gen: function (r) { return fromPid(r, 'parties', 'Parties', function (r) { return US + ' and ' + r.cp; }, function () { return 'Named on the first page.'; }); } },
  eff:    { name: 'Start of current term', type: 'Date', q: 'When did the current term start?', reads: 'Term clause', gen: function (r) { return fromPid(r, r.T + '.1', 'Term', function (r) { return fmt(r.start); }, function (r) { return 'The term clause gives the start date.'; }); } },
  term:   { name: 'Initial term', type: 'Number', q: 'How long is the initial term?', reads: 'Term clause', gen: function (r) { return fromPid(r, r.T + '.1', 'Term', function (r) { return r.tm + ' months'; }, function (r) { return 'The initial term is ' + r.tm + ' months.'; }); } },
  signed: { name: 'Signed by both?', type: 'Pick list', options: ['Yes', 'No'], q: 'Has the contract been signed by both parties?', reads: 'Signature page', gen: function (r) { return fromPid(r, 'sig', 'Signature page', function () { return 'Yes'; }, function () { return 'Both signature blocks are completed and dated.'; }); } },
  subproc:{ name: 'Sub-processors', type: 'Free text', q: 'How are new sub-processors approved?', reads: 'Sub-processors clause', gen: function (r) { return fromHead(r, 'Sub-processors', function (r) { return r.subDays + ' days’ notice; we can object'; }, function (r) { return 'The processor must give ' + r.subDays + ' days’ notice and we can object.'; }); } },
  breach: { name: 'Breach notice', type: 'Number', q: 'How quickly must a personal data breach be reported?', reads: 'Personal data breach clause', gen: function (r) { return fromHead(r, 'Personal data breach', function (r) { return 'Within ' + r.breachHrs + ' hours'; }, function (r) { return 'Notice without undue delay and within ' + r.breachHrs + ' hours.'; }); } },
  xfer:   { name: 'International transfers', type: 'Free text', q: 'How are transfers outside the UK handled?', reads: 'International transfers clause', gen: function (r) { return fromHead(r, 'International transfers', function (r) { return r.loc === 'UK only' ? 'None allowed' : 'Under the UK IDTA'; }, function () { return 'The transfers clause sets the mechanism.'; }); } },
  loc:    { name: 'Data location', type: 'Pick list', q: 'Where is personal data hosted?', reads: 'Data location clause', gen: function (r) { return fromHead(r, 'Data location', function (r) { return r.loc.replace(/^the /, '').replace(/^./, function (c) { return c.toUpperCase(); }); }, function () { return 'The hosting location is named.'; }); } },
  del:    { name: 'Deletion on exit', type: 'Number', q: 'How quickly must personal data be deleted or returned at the end?', reads: 'Deletion and return clause', gen: function (r) { return fromHead(r, 'Deletion and return', function (r) { return 'Within ' + r.delDays + ' days'; }, function () { return 'Deletion or return at the end of the services.'; }); } },
  decision:{ name: 'Decision', type: 'Pick list', q: 'What do we want to do at renewal? Filled in by a person.', reads: 'Nothing: a person chooses', manual: true, options: ['Renew', 'Renegotiate', 'End'] }
};
var COLSETS = [
  { id: 'ren', name: 'Renewal basics', cols: ['side', 'ren', 'auto', 'notice', 'dead', 'cap'], status: 'Approved', owner: 'sofia', updated: '14 Oct', used: 6 },
  { id: 'sup', name: 'Supplier basics', cols: ['side', 'law', 'pay', 'sla', 'ins', 'assign', 'cap', 'tfc'], status: 'Approved', owner: 'sofia', updated: '9 Oct', used: 4 },
  { id: 'coc', name: 'Change of control', cols: ['coc', 'consent', 'assign', 'tfc', 'law'], status: 'Approved', owner: 'sofia', updated: '2 Oct', used: 2 },
  { id: 'dpa', name: 'DPA check', cols: ['subproc', 'breach', 'xfer', 'loc', 'del', 'audit', 'cap'], status: 'Draft', owner: 'sofia', updated: '21 Oct', used: 0 },
  { id: 'basic', name: 'Contract basics', cols: ['parties', 'eff', 'term', 'ren', 'value', 'law', 'pay', 'signed'], status: 'Approved', owner: 'sofia', updated: '30 Sept', used: 9 }
];
/* what Clavia drafts from a description */
function draftColumns(text) {
  var t = (text || '').toLowerCase(), out = [];
  function add(k) { if (out.indexOf(k) < 0) out.push(k); }
  if (/renew|\bterm\b|notice|expir/.test(t)) { add('ren'); add('auto'); add('notice'); add('dead'); }
  if (/decid|decision|action/.test(t)) add('decision');
  if (/liab|cap|risk/.test(t)) add('cap');
  if (/law|jurisdic/.test(t)) add('law');
  if (/pay|invoice/.test(t)) add('pay');
  if (/value|fee|spend|cost|price/.test(t)) add('value');
  if (/terminat|exit|end early|convenience/.test(t)) add('tfc');
  if (/control|acqui|merger/.test(t)) { add('coc'); add('consent'); }
  if (/assign/.test(t)) add('assign');
  if (/data|privacy|gdpr|dpa|personal/.test(t)) { add('subproc'); add('breach'); add('xfer'); add('loc'); }
  if (/insur/.test(t)) add('ins');
  if (/service level|sla|uptime/.test(t)) add('sla');
  if (/audit/.test(t)) add('audit');
  /* nothing recognisable gives nothing: no confident-looking columns made up from noise */
  return out.slice(0, 6);
}
function readsFor(q) {
  var t = (q || '').toLowerCase(), r = [];
  if (/renew|term|notice|expir/.test(t)) r.push('Renewal', 'Term');
  if (/terminat|end early|exit/.test(t)) r.push('Termination');
  if (/liab|cap/.test(t)) r.push('Limitation of liability');
  if (/law/.test(t)) r.push('Governing law');
  if (/pay|fee|value|invoice|price/.test(t)) r.push('Fees and payment');
  if (/data|privacy|personal/.test(t)) r.push('Data protection');
  if (/assign/.test(t)) r.push('Assignment');
  if (/control/.test(t)) r.push('Change of control');
  if (/insur/.test(t)) r.push('Insurance');
  if (/audit/.test(t)) r.push('Audit');
  if (/service level|sla/.test(t)) r.push('Service levels');
  r = r.filter(function (x, i) { return r.indexOf(x) === i; });
  return r.length ? r.join(', ') + ' clause' + (r.length > 1 ? 's' : '') : 'The whole contract';
}
function genFor(key, q) {
  if (COLDEF[key] && COLDEF[key].gen) return COLDEF[key].gen;
  var t = (q || '').toLowerCase();
  var map = [[/terminat|end early|convenience/, 'tfc'], [/value|fee|spend/, 'value'], [/law/, 'law'], [/pay|invoice/, 'pay'], [/control/, 'coc'], [/assign/, 'assign'], [/insur/, 'ins'], [/audit/, 'audit'], [/service level|sla/, 'sla'], [/breach/, 'breach'], [/sub-?processor/, 'subproc']];
  for (var i = 0; i < map.length; i++) if (map[i][0].test(t)) return COLDEF[map[i][1]].gen;
  for (var j = 0; j < TOPIC_GEN.length; j++) if (TOPIC_GEN[j][0].test(t)) return topicGen(TOPIC_GEN[j]);
  return function (r) { return { nf: true, why: 'Clavia could not find this in the contract.' }; };
}
/* common clauses with no library column (non-compete, force majeure, indemnity…): answered from the contract's own text.
   The first sentence that speaks to the topic is the answer, cited to its clause, so the card opens the document there;
   a contract without such a sentence says Not in contract. [what was asked, what the text must say, the topic in words] */
var TOPIC_GEN = [
  [/non-?compet/, /\b(?:compete|competing|competitors?)\b/i, 'a restriction on competing'],
  [/non-?solicit|poach|hire (their|our) staff/, /\bsolicit/i, 'a restriction on soliciting staff or customers'],
  [/exclusiv/, /\bexclusiv(?:e|ity)\b(?! (?:jurisdiction|of)\b)/i, 'exclusivity'],
  [/indemn/, /\bindemnif/i, 'an indemnity'],
  [/force majeure|act of god|beyond (its|their) control/, /beyond (?:its|their) reasonable control|force majeure/i, 'force majeure', /force majeure/i],
  [/intellectual property|\bip\b|ownership|owns? (the )?deliverables/, /./, 'intellectual property', /intellectual property/i],
  [/warrant/, /\bwarrant/i, 'warranties', /warrant/i],
  [/price|pricing|increase|uplift|indexation|cpi/, /increase the charges|consumer prices index|prices? (?:may|will) (?:rise|increase)|price increase/i, 'price changes', /fees and payment|charges|price/i],
  [/confidential/, /./, 'confidentiality', /confidential/i],
  [/step-?in/, /\bstep[- ]in\b/i, 'step-in rights'],
  [/dispute|arbitrat|escalat|jurisdiction/, /./, 'how disputes are resolved', /dispute resolution/i]
];
/* every numbered paragraph of the contract, with the heading of its clause */
function docParas(r) {
  var out = [], head = ''; docOf(r).forEach(function (pg) { pg.items.forEach(function (it) { if (it.kind === 'h') head = String(it.t).replace(/^\d+\.\s*/, ''); else if (it.kind === 'para' && /^\d+\.\d+$/.test(it.id || '')) out.push({ pid: it.id, page: pg.n, head: head, t: it.t }); }); });
  return out;
}
function topicGen(tg) {
  return function (r) {
    if (r.unreadable) return { nf: true, why: 'The file could not be read.' };
    var ps = docParas(r), hit = null, sent = null;
    /* a topic with a clause of its own is read from that clause only, never from a passing mention elsewhere */
    if (tg[3]) ps = ps.filter(function (x) { return tg[3].test(x.head); });
    for (var i = 0; i < ps.length && !hit; i++) {
      var ss = ps[i].t.split(/(?<=\.)\s+/);
      for (var j = 0; j < ss.length; j++) if (tg[1].test(ss[j])) { hit = ps[i]; sent = ss[j]; break; }
    }
    if (!hit) return { nf: true, why: 'This contract has no clause on ' + tg[2] + '.' };
    var ans = sent.length > 220 ? sent.slice(0, 217).replace(/\s+\S*$/, '') + '…' : sent;
    return { ans: ans, src: { cl: 'Clause ' + hit.pid, head: hit.head, page: hit.page, para: +hit.pid.split('.')[1], pid: hit.pid, quote: hit.pid + ' ' + hit.t }, why: 'Clause ' + hit.pid + ' (' + hit.head + ') speaks to ' + tg[2] + ' [1].' };
  };
}

/* ---------- playbooks (only published ones are used) ---------- */
var PBLIST = [
  { id: 'dpa', name: 'Data processing addendum', status: 'Draft', clauses: 25, ver: 'v3', owner: 'matt', updated: '24 Sept' },
  { id: 'saas', name: 'SaaS subscription agreement', status: 'Published', clauses: 10, ver: 'v4', owner: 'roger', updated: '22 Sept', side: 'Seller' },
  { id: 'supp3', name: 'Supplier agreement', status: 'Published', clauses: 12, ver: 'v3', owner: 'roger', updated: '20 Oct', side: 'Buyer' },
  { id: 'nda', name: 'Mutual NDA', status: 'Published', clauses: 8, ver: 'v2', owner: 'grace', updated: '18 Sept' },
  { id: 'sow', name: 'Professional services / SOW', status: 'Published', clauses: 7, ver: 'v3', owner: 'grace', updated: '30 Aug' },
  { id: 'supp2', name: 'Supplier agreement', status: 'Archived', clauses: 8, ver: 'v2', owner: 'matt', updated: '14 Jul' }
];
var PBRULES = {
  supp3: [
    { no: '1.1', name: 'Supplier liability cap', sp: 'At least 2× annual fees.', na: 'Less than 12 months of fees, or a cap that excludes data breaches.', fb: '12 months of fees, with Head of Legal approval.' },
    { no: '1.2', name: 'Renewal', sp: 'No automatic renewal, or 12-month renewals with at least 60 days’ notice.', na: 'Automatic renewal for more than 12 months.', fb: '12-month renewals with 30 days’ notice.' },
    { no: '1.3', name: 'Service levels', sp: 'Service levels with service credits for every hosted service.', na: 'No service levels for a hosted or business-critical service.', fb: 'Service levels without credits, reviewed every year.' },
    { no: '2.1', name: 'Payment terms', sp: '45 days from invoice.', na: 'Less than 30 days.', fb: '30 days from invoice.' },
    { no: '2.2', name: 'Governing law', sp: 'England and Wales.', na: 'Any law other than England and Wales, Scotland or New York.', fb: 'New York or Scotland.' },
    { no: '3.1', name: 'Price changes', sp: 'Fixed for the term.', na: 'Price rises with no cap.', fb: 'Rises capped at CPI + 2% a year.' }
  ],
  saas: [
    { no: '1.1', name: 'Limitation of liability', sp: 'Mutual cap equal to the fees paid in the 12 months before the claim. Indirect, consequential and lost-profit damages excluded for both parties.', na: 'Unlimited liability for the Provider for any claim other than fraud or wilful misconduct, a cap above 24 months of fees, or removal of the exclusion of indirect damages.', fb: 'Mutual cap of up to 24 months of fees, or a separate higher cap (a super-cap) of up to 2× annual fees for data protection breaches. Indirect damages still excluded.' },
    { no: '1.2', name: 'Termination', sp: 'Either party may end only for material breach.', na: 'Customer may end for convenience and the Provider may not.', fb: 'Customer may end for convenience after the first 12 months, with 90 days’ notice.' },
    { no: '2.1', name: 'Price on renewal', sp: 'Prices may rise by up to 7% a year.', na: 'Prices locked for renewal terms.', fb: 'Rises capped at 5% a year.' },
    { no: '2.2', name: 'Service credits', sp: 'Credits capped at 10% of monthly fees.', na: 'Unlimited service credits.', fb: 'Credits capped at 15% of monthly fees.' },
    { no: '3.1', name: 'Data location', sp: 'UK and EU hosting.', na: 'Hosting commitments we cannot meet.', fb: 'UK, EU and US hosting with transfer terms.' },
    { no: '3.2', name: 'Sub-processing', sp: 'General authorisation with 30 days’ notice of changes.', na: 'Specific consent for every sub-processor.', fb: '14 days’ notice of changes.' }
  ],
  sow: [
    { no: '1.1', name: 'Liability cap', sp: '12 months of fees under the SOW.', na: 'Uncapped liability for the supplier or for us.', fb: '24 months of fees, with Head of Legal approval.' },
    { no: '1.2', name: 'Acceptance', sp: 'Written acceptance within 10 business days.', na: 'Deemed acceptance on delivery.', fb: 'Deemed acceptance after 20 business days.' },
    { no: '1.3', name: 'Ownership of deliverables', sp: 'Deliverables belong to us on payment.', na: 'Supplier keeps ownership with no licence.', fb: 'Supplier keeps ownership; we get a perpetual licence.' }
  ],
  nda: [
    { no: '1.1', name: 'Term', sp: 'Two years, renewing yearly.', na: 'Obligations with no end date for ordinary information.', fb: 'Three years.' },
    { no: '1.2', name: 'Liability', sp: 'Unlimited for breach of confidence.', na: 'A cap on breach of confidence.', fb: 'A cap of at least $1,000,000.' }
  ]
};
function pbFor(r) { if (r.t === 'DPA') return null; var id = r.t === 'NDA' ? 'nda' : r.s === 'Buyer' ? 'supp3' : 'saas'; return PBLIST.find(function (p) { return p.id === id; }); }
function ruleFor(r, pid, why) {
  var pb = pid ? PBLIST.find(function (p) { return p.id === pid; }) : pbFor(r); if (!pb) return null; var rules = PBRULES[pb.id], w = (why === undefined ? r.why : why) || '';
  var pickR = function (re) { return rules.find(function (x) { return re.test(x.name); }) || rules[0]; };
  if (/price/i.test(w)) return { rule: pickR(/Price/), src: null };
  if (/credit/i.test(w)) return { rule: pickR(/credit/), src: null };
  if (/convenience/i.test(w)) return { rule: pickR(/Termination/), src: COLDEF.tfc.gen(r).src };
  if (/payment/i.test(w)) return { rule: pickR(/Payment/), src: COLDEF.pay.gen(r).src };
  if (/law/i.test(w)) return { rule: pickR(/law/), src: COLDEF.law.gen(r).src };
  if (/service level/i.test(w)) return { rule: pickR(/Service/), src: null };
  if (/renew|notice period|auto-renews/i.test(w)) return { rule: pickR(/Renewal|Term/), src: srcFor(r, 'notice') };
  if (/data|sub-processing|audit/i.test(w)) return { rule: pickR(/Data|Sub/), src: null };
  return { rule: rules[0], src: srcFor(r, 'cap') };
}

/* ---------- review table rules (legal ops) ---------- */
var RULES = { legal: true, ops: true, biz: false, low: true, two: true, always: ['cap', 'coc'], toFields: 'Never', excel: true, share: 'verified', rerun: true, changed: true, keep: '7 years', log: [] };

/* ---------- people you can share with ---------- */
var DIRECTORY = [
  { id: 'priya', name: 'Priya Shah', sub: 'Procurement', kind: 'person', biz: true },
  { id: 'proc', name: 'Procurement team', sub: '8 people', kind: 'group', biz: true },
  { id: 'fin', name: 'Finance team', sub: '12 people', kind: 'group', biz: true },
  { id: 'roger', name: 'Roger Bennett', sub: 'Head of legal', kind: 'person' },
  { id: 'sofia', name: 'Sofia Marin', sub: 'Legal ops', kind: 'person' },
  { id: 'grace', name: 'Grace Coleman', sub: 'Senior counsel', kind: 'person' },
  { id: 'matt', name: 'Matt Rivera', sub: 'Commercial counsel', kind: 'person' }
];

/* ---------- sample files for Upload ---------- */
var SAMPLE_UPLOADS = [
  { name: 'Northwind – Supply Agreement.pdf', kind: 'new' },
  { name: 'Kestrel Freight – Supplier Agreement.pdf', kind: 'dup', of: 1 },
  { name: 'Halden Packaging – Amendment 3 (scan).tif', kind: 'bad' }
];
