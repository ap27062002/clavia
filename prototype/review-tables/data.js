/* ================================================================
   Sample data: "Renewals Jan–Jun 2027". Fictional throughout.
   96 contracts (54 supplier, 42 customer relationships;
   our side Buyer 50 · Seller 40 · 6 NDAs, which take the side of their relationship), 7 columns, 672 cells.
   Phases: fresh (just run) → mid (28 Oct, 512 verified) → done (548).
 ================================================================ */
var US = 'Ostrander Systems Ltd';
var MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sept','Oct','Nov','Dec'];
function D(y, m, d) { return new Date(Date.UTC(y, m - 1, d)); }
function fmt(dt) { return dt.getUTCDate() + ' ' + MONTHS[dt.getUTCMonth()] + ' ' + dt.getUTCFullYear(); }
function fmtShort(dt) { return dt.getUTCDate() + ' ' + MONTHS[dt.getUTCMonth()]; }
function addDays(dt, n) { return new Date(dt.getTime() + n * 86400000); }
function addMonths(dt, n) { var x = new Date(dt.getTime()); x.setUTCMonth(x.getUTCMonth() + n); return x; }
var TODAY = D(2026, 10, 28);

var PEOPLE = {
  matt:  { id: 'matt',  name: 'Matt Rivera',   role: 'Commercial counsel', ini: 'MR', photo: 'matt' },
  grace: { id: 'grace', name: 'Grace Coleman', role: 'Senior counsel',     ini: 'GC', photo: 'grace' },
  roger: { id: 'roger', name: 'Roger Bennett', role: 'Head of legal',      ini: 'RB', photo: 'roger' },
  sofia: { id: 'sofia', name: 'Sofia Marin',   role: 'Legal ops',          ini: 'SM' },
  priya: { id: 'priya', name: 'Priya Shah',    role: 'Procurement',        ini: 'PS' }
};

var COLS = [
  { key: 'side',  name: 'Our side',        type: 'Pick list',  q: 'Which side of this contract are we on: Buyer or Seller?', reads: 'Parties, Recitals' },
  { key: 'ren',   name: 'Renewal date',    type: 'Date',       q: 'On what date does the current term end or renew?', reads: 'Term, Renewal clauses' },
  { key: 'auto',  name: 'Auto-renews?',    type: 'Pick list', options: ['Yes', 'No'],     q: 'Does the contract renew automatically unless someone gives notice?', reads: 'Renewal, Term clauses' },
  { key: 'notice',name: 'Notice period',   type: 'Number',     q: 'How much notice must be given to stop the renewal?', reads: 'Renewal, Termination clauses' },
  { key: 'dead',  name: 'Notice deadline', type: 'Date', q: 'Renewal date minus notice period.', reads: 'Renewal date and Notice period columns', calc: true },
  { key: 'cap',   name: 'Liability cap',   type: 'Money',      q: 'What is the cap on our supplier’s or our total liability?', reads: 'Limitation of liability clause', always: true },
  { key: 'pb',    name: 'Playbook check',  type: 'Pick list',  q: 'Is this contract Within, at a Fallback or Outside the playbook for its type and our side?', reads: 'The playbook for this contract’s type and our side', playbook: true }
];

var PLAYBOOKS = {
  Buyer:  { name: 'Supplier agreement', ver: 'v3', status: 'Published' },
  Seller: { name: 'SaaS subscription agreement', ver: 'v4', status: 'Published' },
  Mutual: { name: 'Mutual NDA', ver: 'v2', status: 'Published' },
  DPA:    { name: 'Data processing addendum', ver: 'v3', status: 'Draft' }
};

/* ---------- rows ----------
   n: name, cp: counterparty, t: type, s: our side,
   r: renewal date, tm: term months, a: auto-renews, nd: notice days (0 = none in contract),
   cap: cap key, pb: Within|Fallback|Outside|None, why: what is outside or at fallback,
   C: clause count, N: pages, T: term clause no, L: liability clause no                       */
var CAPS = {
  m12: { short: '12 months of fees', text: 'the fees paid or payable in the 12 months before the claim' },
  m6:  { short: '6 months of fees',  text: 'the fees paid in the 6 months before the claim' },
  x2:  { short: '2× annual fees',    text: 'twice the annual fees payable under this Agreement' },
  usd1:{ short: '$1,000,000',        text: 'one million US dollars ($1,000,000)' },
  usd25:{ short: '$2,500,000',       text: 'two and a half million US dollars ($2,500,000)' },
  usd500:{ short: '$500,000',        text: 'five hundred thousand US dollars ($500,000)' },
  m24: { short: '24 months of fees', text: 'the fees paid or payable in the 24 months before the claim' },
  m18: { short: '18 months of fees', text: 'the fees paid or payable in the 18 months before the claim' },
  m36: { short: '36 months of fees', text: 'the fees paid or payable in the 36 months before the claim' },
  unc: { short: 'Uncapped for data breach', text: 'the fees paid in the 12 months before the claim, except that liability for a breach of clause 9 (Data protection) is not limited' },
  conf:{ short: 'Unlimited for breach of confidence', text: 'nothing, for breach of confidence: nothing in this Agreement limits either party’s liability for a breach of clause 3' }
};

var NAMED = [
  { n: 'Brightline Hosting – Master Agreement', cp: 'Brightline Hosting', t: 'Master agreement', s: 'Buyer', r: D(2027,3,1), tm: 24, a: true, nd: 90, cap: 'm12', pb: 'Fallback', why: 'Liability cap: 12 months of fees', C: 19, N: 31, T: 14, L: 11 },
  { n: 'Kestrel Freight – Supplier Agreement', cp: 'Kestrel Freight', t: 'Supplier agreement', s: 'Buyer', r: D(2027,1,31), tm: 24, a: true, nd: 60, cap: 'm6', pb: 'Outside', why: 'Liability cap: 6 months of fees', C: 12, N: 16, T: 12, L: 11, capPage: 14 },
  { n: 'Harbor Retail – Customer MSA', cp: 'Harbor Retail', t: 'Customer MSA', s: 'Seller', r: D(2027,3,31), tm: 12, a: true, nd: 60, cap: 'm12', pb: 'Within', C: 18, N: 24, T: 13, L: 10 },
  { n: 'Trellis – Order Form (120 seats)', cp: 'Trellis', t: 'Order form', s: 'Seller', r: D(2027,4,15), tm: 12, a: true, nd: 30, cap: 'm12', pb: 'Within', C: 8, N: 3, T: 4, L: 6 },
  { n: 'Halden Packaging – Supply Agreement', cp: 'Halden Packaging', t: 'Supply agreement', s: 'Buyer', r: D(2027,6,30), tm: 36, a: false, nd: 0, cap: 'x2', pb: 'Within', C: 16, N: 21, T: 15, L: 12 },
  { n: 'Ashby Print – Services Agreement', cp: 'Ashby Print', t: 'Services agreement', s: 'Buyer', r: D(2027,2,16), tm: 12, a: true, nd: 60, cap: 'm12', pb: 'Outside', why: 'No service levels', C: 15, N: 12, T: 13, L: 10 },
  { n: 'Quarry Analytics – Customer MSA', cp: 'Quarry Analytics', t: 'Customer MSA', s: 'Seller', r: D(2027,3,10), tm: 24, a: true, nd: 60, cap: 'unc', pb: 'Outside', why: 'Uncapped data breach liability', C: 18, N: 26, T: 13, L: 10 },
  { n: 'Fenwick Couriers – Supplier Agreement', cp: 'Fenwick Couriers', t: 'Supplier agreement', s: 'Buyer', r: D(2027,4,22), tm: 36, a: true, nd: 90, cap: 'm12', pb: 'Outside', why: 'Auto-renews for 3 years', C: 14, N: 14, T: 12, L: 10 },
  { n: 'Lumen Retail – Customer MSA', cp: 'Lumen Retail', t: 'Customer MSA', s: 'Seller', r: D(2027,5,5), tm: 24, a: true, nd: 90, cap: 'm12', pb: 'Outside', why: 'Price locked for renewals', C: 18, N: 22, T: 13, L: 10 },
  { n: 'Ironclad Logistics – Supplier Agreement', cp: 'Ironclad Logistics', t: 'Supplier agreement', s: 'Buyer', r: D(2027,1,15), tm: 24, a: true, nd: 30, cap: 'x2', pb: 'Within', C: 14, N: 18, T: 12, L: 10 },
  { n: 'Acme Corp – Customer MSA', cp: 'Acme Corp', t: 'Customer MSA', s: 'Seller', r: D(2027,2,28), tm: 36, a: true, nd: 90, cap: 'm24', pb: 'Fallback', why: 'Liability cap: 24 months of fees', C: 18, N: 28, T: 13, L: 10 },
  { n: 'Vantage – Customer MSA', cp: 'Vantage', t: 'Customer MSA', s: 'Seller', r: D(2027,2,1), tm: 12, a: true, nd: 60, cap: 'm12', pb: 'Within', C: 18, N: 24, T: 13, L: 10 },
  { n: 'Birch Labs – Mutual NDA', cp: 'Birch Labs', t: 'NDA', s: 'Mutual', r: D(2027,1,12), tm: 24, a: true, nd: 30, cap: 'conf', pb: 'Within', C: 9, N: 5, T: 7, L: 6 },
  { n: 'Meridian Cloud – Data Processing Addendum', cp: 'Meridian Cloud', t: 'DPA', s: 'Buyer', r: D(2027,4,1), tm: 24, a: true, nd: 90, cap: 'm12', pb: 'None', C: 12, N: 9, T: 11, L: 9 },
  { n: 'Harbor Retail – Data Processing Addendum', cp: 'Harbor Retail', t: 'DPA', s: 'Seller', r: D(2027,3,31), tm: 12, a: true, nd: 60, cap: 'm12', pb: 'None', C: 12, N: 8, T: 11, L: 9 },
  { n: 'Orbit Telecom – Customer MSA', cp: 'Orbit Telecom', t: 'Customer MSA', s: 'Seller', r: D(2027,4,1), tm: 24, a: true, nd: 60, cap: 'm12', pb: 'Within', C: 18, N: 25, T: 13, L: 10, two: { alt: D(2027,5,1), altCl: 'Schedule 1, item 2', altPage: 24, altText: 'Initial Term: 25 months from the Effective Date, ending on 30 April 2027.' } },
  { n: 'Thornfield IT – Master Agreement', cp: 'Thornfield IT', t: 'Master agreement', s: 'Buyer', r: D(2027,1,31), tm: 36, a: true, nd: 60, cap: 'usd1', pb: 'Within', C: 17, N: 23, T: 14, L: 11, two: { alt: D(2027,3,31), altCl: 'Order Form 3, Term', altPage: 22, altText: 'This Order Form runs until 31 March 2027 and the Master Agreement continues while any Order Form is in force.' } },
  { n: 'Copperleaf Catering – Services Agreement', cp: 'Copperleaf Catering', t: 'Services agreement', s: 'Buyer', r: D(2027,2,1), tm: 12, a: true, nd: 0, cap: 'usd500', pb: 'Fallback', why: 'Notice period not stated', C: 13, N: 10, T: 11, L: 9, rolling: true },
  { n: 'Marlow Cleaning – Services Agreement', cp: 'Marlow Cleaning', t: 'Services agreement', s: 'Buyer', r: D(2027,3,1), tm: 12, a: true, nd: 0, cap: 'usd500', pb: 'Fallback', why: 'Notice period not stated', C: 13, N: 10, T: 11, L: 9, rolling: true },
  { n: 'Northgate Telecom – Master Agreement', cp: 'Northgate Telecom', t: 'Master agreement', s: 'Buyer', r: D(2027,1,1), tm: 36, a: true, nd: 90, cap: 'x2', pb: 'Within', C: 17, N: 23, T: 14, L: 11 }
];

var SUPPLIERS = [
  ['Oakline Facilities','Services agreement'],['Pinecrest Software','Licence agreement'],['Corvid Security','Services agreement'],['Tamsin Office Supplies','Supply agreement'],
  ['Silverline Payroll','Services agreement'],['Arden Translation','Services agreement'],['Blackwater Data Centres','Colocation agreement'],['Highmoor Recruitment','Supplier agreement'],
  ['Juniper Analytics','Licence agreement'],['Lattice Print','Supply agreement'],['Orchid Travel','Supplier agreement'],['Quayside Storage','Supply agreement'],
  ['Redbrook Insurance Brokers','Services agreement'],['Saltmarsh Media','Services agreement'],['Upland Fleet','Lease agreement'],['Wren Courier Group','Supplier agreement'],
  ['Calder Waste Services','Services agreement'],['Dunmore Electrical','Services agreement'],['Elmstead Furniture','Supply agreement'],['Garnet Cloud','Master agreement'],
  ['Hollis Legal Print','Supplier agreement'],['Ingram Telephony','Master agreement'],['Kerrow Payments','Services agreement'],['Linden Water','Supply agreement'],
  ['Moorgate Couriers','Supplier agreement'],['Nettle Design','Services agreement'],['Parkes Security','Services agreement'],['Rowan Consulting','Services agreement'],
  ['Stanway Hardware','Supply agreement'],['Tolland Software','Licence agreement'],['Vesper Events','Services agreement'],['Westbrook Energy','Supply agreement'],
  ['Yardley Uniforms','Supply agreement'],['Ashcombe Analytics','Licence agreement'],['Fairholt Engineering','Services agreement'],['Gilmore Stationery','Supply agreement'],['Hartwell Logistics','Supplier agreement'],['Kinross Facilities','Services agreement'],['Lowther IT Services','Master agreement'],['Mercer Fleet Hire','Lease agreement'],['Penrose Telecoms','Master agreement'],['Thistle Cleaning','Services agreement']
];
var CUSTOMERS = [
  ['Fieldstone','Customer MSA'],['Brightpath','Subscription agreement'],['Redwood','Order form'],['Gulf Trading Co','Reseller agreement'],['Alder Health','Customer MSA'],
  ['Beacon Insurance','Subscription agreement'],['Cobalt Logistics','Customer MSA'],['Delta Pharma','Customer MSA'],['Evergreen Foods','Subscription agreement'],['Foxglove Retail','Order form'],
  ['Granite Bank','Customer MSA'],['Heron Media','Subscription agreement'],['Isla Hotels','Order form'],['Jasper Energy','Customer MSA'],['Keel Marine','Subscription agreement'],
  ['Larch Education','Order form'],['Mosaic Games','Subscription agreement'],['Nimbus Airlines','Customer MSA'],['Parkway Clinics','Order form'],['Ridge Utilities','Customer MSA'],
  ['Sable Retail','Subscription agreement'],['Tidewater Ports','Customer MSA'],['Umber Fashion','Order form'],['Willow Care','Subscription agreement'],['Yarrow Labs','Customer MSA'],
  ['Granite Bank DPA','DPA'],['Corrin Hotels','Customer MSA'],['Danby Studios','Order form'],['Ellery Freight','Subscription agreement'],['Ostler Retail','Customer MSA'],['Prentice Media','Subscription agreement'],['Quorum Health','Customer MSA'],['Ravel Studios','Order form'],['Selby Foods','Subscription agreement']
];
var NDAS = [['Pinecrest Software','NDA','sup'],['Juniper Analytics','NDA','sup'],['Garnet Cloud','NDA','sup'],['Gulf Trading Co','NDA','cus'],['Tolland Software','NDA','sup']];

function titleCase(t) { return t.replace(/\b\w/g, function (c) { return c.toUpperCase(); }).replace('Msa', 'MSA'); }
function rng(seed) { var x = seed; return function () { x = (x * 1103515245 + 12345) % 2147483648; return x / 2147483648; }; }
var R = rng(20261026);
function pick(a) { return a[Math.floor(R() * a.length)]; }

function buildRows() {
  var rows = NAMED.map(function (x) { return Object.assign({}, x); });
  var sCount = { Buyer: 0, Seller: 0, Mutual: 0 };
  rows.forEach(function (r) { sCount[r.s]++; });
  /* fill to Buyer 50, Seller 40, Mutual 6 */
  var noticeChoices = [30, 60, 90, 90, 60, 30, 180];
  var capB = ['m12','x2','usd1','m12','usd25','x2','m12','usd500'];
  var capS = ['m12','m12','usd1','m12','usd25','m12','x2'];
  var si = 0, ci = 0, ni = 0;
  function renewal(i) { var day = 1 + Math.floor(R() * 181); return addDays(D(2027,1,1), Math.min(day, 180)); }
  while (sCount.Buyer < 50) {
    var sp = SUPPLIERS[si++];
    var dpa = (sCount.Buyer === 46); /* one more Buyer DPA */
    rows.push({ n: dpa ? 'Garnet Cloud – Data Processing Addendum' : sp[0] + ' – ' + titleCase(sp[1]), cp: dpa ? 'Garnet Cloud' : sp[0], t: dpa ? 'DPA' : sp[1], s: 'Buyer',
      r: renewal(), tm: pick([12,24,36]), a: R() > .15, nd: pick(noticeChoices), cap: pick(capB), pb: dpa ? 'None' : 'Within', C: 12 + Math.floor(R()*6), N: 8 + Math.floor(R()*22) });
    if (dpa) si--;
    sCount.Buyer++;
  }
  while (sCount.Seller < 40) {
    var cu = CUSTOMERS[ci++];
    var isDpa = cu[1] === 'DPA';
    rows.push({ n: isDpa ? 'Granite Bank – Data Processing Addendum' : cu[0] + ' – ' + titleCase(cu[1]), cp: isDpa ? 'Granite Bank' : cu[0], t: cu[1], s: 'Seller',
      r: renewal(), tm: pick([12,24,36]), a: R() > .1, nd: pick(noticeChoices), cap: pick(capS), pb: isDpa ? 'None' : 'Within', C: 12 + Math.floor(R()*7), N: 6 + Math.floor(R()*24) });
    sCount.Seller++;
  }
  while (sCount.Mutual < 6) {
    var nd = NDAS[ni++];
    rows.push({ n: nd[0] + ' – Mutual NDA', cp: nd[0], t: 'NDA', s: 'Mutual', rel: nd[2], r: renewal(), tm: 24, a: true, nd: 30, cap: 'conf', pb: 'Within', C: 9, N: 4 + Math.floor(R()*3) });
    sCount.Mutual++;
  }
  rows.forEach(function (r, i) {
    r.id = i;
    if (!r.T) { r.T = r.C - 3; r.L = r.C - 6; }
    if (r.s === 'Mutual' && !r.rel) r.rel = 'cus';
    r.rel = r.rel || (r.s === 'Buyer' ? 'sup' : 'cus');
    /* NDAs take the side of the relationship they sit under: a supplier NDA makes us the Buyer */
    if (r.s === 'Mutual') r.s = r.rel === 'sup' ? 'Buyer' : 'Seller';
    r.dead = r.nd && r.a ? addDays(r.r, -r.nd) : null; /* a contract that simply expires has no notice to give, so no deadline */
    r.start = addMonths(r.r, -r.tm);
    r.file = r.n + (r.t === 'Customer MSA' || r.t === 'Order form' ? '.docx' : '.pdf');
  });
  return rows;
}
var ROWS = buildRows();

/* ---------- tune: exactly 12 Outside, 17 Fallback, 4 None, 63 Within;
   exactly 14 notice deadlines on or before 27 Dec 2026 (60 days from 28 Oct) ---------- */
(function tune() {
  var extraOutside = [
    ['Calder Waste Services', 'Notice period over 120 days'], ['Corrin Hotels', 'Unlimited service credits'], ['Silverline Payroll', 'Sub-processing without consent'],
    ['Delta Pharma', 'Liability cap: 36 months of fees'], ['Westbrook Energy', 'Price rises with no cap'], ['Kerrow Payments', 'Auto-renews for 2 years'],
    ['Nimbus Airlines', 'Termination for convenience by customer only']
  ];
  extraOutside.forEach(function (e) { var r = ROWS.find(function (x) { return x.cp === e[0] && x.t !== 'DPA' && x.t !== 'NDA'; }); if (r) { r.pb = 'Outside'; r.why = e[1]; } });
  var fallbacks = ['Oakline Facilities','Corvid Security','Highmoor Recruitment','Orchid Travel','Saltmarsh Media','Dunmore Electrical','Nettle Design','Rowan Consulting','Brightpath','Alder Health','Cobalt Logistics','Heron Media','Ridge Utilities','Sable Retail'];
  var fbWhy = ['Liability cap: 12 months of fees','Payment terms 60 days','Governing law: New York','Liability cap: 12 months of fees','Notice period 120 days','Liability cap: $1,000,000','Audit rights limited to once a year','Liability cap: 12 months of fees','Price rise up to 7% a year','Liability cap: 18 months of fees','Service credits capped at 10%','Price rise up to 5% a year','Data stored outside the UK','Liability cap: 18 months of fees'];
  fallbacks.forEach(function (cp, i) { var r = ROWS.find(function (x) { return x.cp === cp && x.t !== 'DPA' && x.t !== 'NDA'; }); if (r && r.pb === 'Within') { r.pb = 'Fallback'; r.why = fbWhy[i]; } });
  /* deadlines: count and adjust generated rows (id >= NAMED.length) */
  var cut = D(2026,12,27);
  function inWindow(r) { return r.dead && r.dead <= cut; }
  var gen = ROWS.filter(function (r) { return r.id >= NAMED.length; }).sort(function (a, b) { return a.r - b.r; });
  var count = ROWS.filter(inWindow).length;
  var gi = 0;
  while (count > 14 && gi < gen.length) { var g = gen[gi++]; if (inWindow(g)) { g.nd = 30; g.dead = addDays(g.r, -30); if (!inWindow(g)) count--; else { g.r = addDays(g.r, 40); g.start = addMonths(g.r, -g.tm); g.dead = addDays(g.r, -30); if (!inWindow(g)) count--; } } }
  gi = 0;
  while (count < 14 && gi < gen.length) { var h = gen[gi++]; if (!inWindow(h) && h.r <= D(2027,3,20)) { h.nd = 90; h.dead = addDays(h.r, -90); if (inWindow(h)) count++; } }
})();


/* final hand-tuning: no notice deadline already passed; exactly 14 fall by 27 Dec 2026 */
(function patch() {
  function set(cp, t, f) { var r = ROWS.find(function (x) { return x.cp === cp && x.t === t; }); f(r); r.start = addMonths(r.r, -r.tm); r.dead = r.nd ? addDays(r.r, -r.nd) : null; r._doc = null; }
  set('Northgate Telecom', 'Master agreement', function (r) { r.r = D(2027,2,15); r.nd = 60; });
  set('Calder Waste Services', 'Services agreement', function (r) { r.r = D(2027,3,20); r.nd = 120; });
  set('Kinross Facilities', 'Services agreement', function (r) { r.nd = 60; });
  set('Tidewater Ports', 'Customer MSA', function (r) { r.r = D(2027,1,26); r.nd = 30; });
})();

/* caps agree with each row's playbook result */
(function capsAgree() {
  ROWS.forEach(function (r) {
    if (r.t === 'DPA' || r.t === 'NDA' || NAMED.some(function (n) { return n.n === r.n; })) return;
    var w = r.why || '';
    if (/Liability cap: 12 months/.test(w)) r.cap = 'm12';
    else if (/Liability cap: 18 months/.test(w)) r.cap = 'm18';
    else if (/Liability cap: 36 months/.test(w)) r.cap = 'm36';
    else if (/Liability cap: \$1,000,000/.test(w)) r.cap = 'usd1';
    else if (r.s === 'Buyer' && ['m12', 'm6', 'usd500'].indexOf(r.cap) >= 0) r.cap = 'x2';
    else if (r.s === 'Seller' && r.cap !== 'm12' && r.cap !== 'unc') r.cap = 'm12';
  });
  ROWS.forEach(function (r) { if (r.cp === 'Copperleaf Catering' || r.cp === 'Marlow Cleaning') r.cap = 'x2'; });
})();

/* ---------- state sets (row ids) ----------
   Renewal: To check a,b (two answers, stay), c,d (low confidence → verified in review); Not yet verified: Brightline, f, x
   Notice: Not in contract c,d,Halden; To check a,b,f,x; Not yet verified 9 others
   Deadline: calculated from both inputs
   Auto-renews: 4 To check, 4 not yet verified
   Liability cap: always check; 25 To check at the start of the review; 1 Not in contract (an NDA)
   Playbook check: 10 verified, 1 To check, rest not yet verified                                   */
function idOf(cp, t) { return ROWS.find(function (r) { return r.cp === cp && (!t || r.t === t); }).id; }
var SET = {};
(function sets() {
  var a = idOf('Orbit Telecom'), b = idOf('Thornfield IT'), c = idOf('Copperleaf Catering'), d = idOf('Marlow Cleaning');
  var bl = idOf('Brightline Hosting'), hal = idOf('Halden Packaging');
  var gen = ROWS.filter(function (r) { return r.id >= NAMED.length && r.t !== 'NDA'; });
  var f = gen[3].id, x = gen[7].id;
  SET.renTC = [a, b, c, d]; SET.renTwo = [a, b]; SET.renNYV = [bl, f, x];
  SET.notNIC = [c, d, hal]; SET.notTC = [a, b, f, x];
  var used = {}; [a,b,c,d,bl,hal,f,x].forEach(function (i) { used[i] = 1; });
  var pool = ROWS.filter(function (r) { return !used[r.id] && r.t !== 'NDA' && r.id !== idOf('Kestrel Freight'); }).map(function (r) { return r.id; });
  SET.notNYV = pool.filter(function (_, i) { return i % 9 === 4; }).slice(0, 9);
  SET.autoTC = pool.filter(function (_, i) { return i % 11 === 2; }).slice(0, 4);
  SET.autoNYV = pool.filter(function (_, i) { return i % 11 === 7; }).slice(0, 4);
  var ndaNIC = ROWS.filter(function (r) { return r.t === 'NDA'; })[2].id;
  SET.capNIC = [ndaNIC];
  /* liability To check at the review: 25; prefer rows with early deadlines so the queue starts urgent */
  var capPool = ROWS.filter(function (r) { return r.id !== ndaNIC && r.id !== idOf('Kestrel Freight') && r.id !== bl; })
    .sort(function (p, q) { return (p.dead || p.r) - (q.dead || q.r); }).map(function (r) { return r.id; });
  SET.capTC = capPool.filter(function (_, i) { return i % 3 === 0; }).slice(0, 25);
  var outs = ROWS.filter(function (r) { return r.pb === 'Outside'; }).map(function (r) { return r.id; });
  SET.pbV = outs.slice(0, 7).concat([idOf('Harbor Retail', 'Customer MSA'), idOf('Vantage'), idOf('Ironclad Logistics')]);
  SET.pbTC = [idOf('Acme Corp')];
})();
function inSet(k, id) { return SET[k].indexOf(id) >= 0; }

/* ---------- clause text ---------- */
function noticeText(r) { return r.nd + ' days’'; }
function capOf(r) { return CAPS[r.cap]; }
function pageOfClause(r, k) {
  if (r.n.indexOf('Brightline') === 0 && k === 14) return 22;
  if (r.n.indexOf('Kestrel') === 0 && k === 11) return 14;
  return Math.max(2, Math.min(r.N, Math.round(1 + (k - 1) * (r.N - 1) / r.C)));
}
function termParas(r) {
  var T = r.T, p = [];
  p.push({ id: T + '.1', h: 'Term', t: 'This Agreement starts on ' + fmt(r.start) + ' and continues for an initial term of ' + r.tm + ' months' + (r.rolling ? ', and then from month to month.' : '.') });
  if (r.a && r.nd) p.push({ id: T + '.2', h: 'Renewal', t: 'This Agreement renews automatically for further periods of ' + (r.pb === 'Outside' && /3 years/.test(r.why || '') ? '36' : '12') + ' months unless either party gives at least ' + noticeText(r) + ' written notice before the end of the current term.' });
  else if (r.a && !r.nd) p.push({ id: T + '.2', h: 'Renewal', t: 'After the initial term this Agreement continues until either party ends it by giving notice.' });
  else p.push({ id: T + '.2', h: 'Expiry', t: 'This Agreement expires at the end of the initial term unless the parties agree in writing to extend it.' });
  p.push({ id: T + '.3', h: 'Termination for breach', t: 'Either party may end this Agreement at once by written notice if the other commits a material breach and does not remedy it within 30 days of being asked to.' });
  if (r.tfc === 'one') p.push({ id: T + '.4', h: 'Termination for convenience', t: 'The ' + (r.s === 'Seller' ? 'Customer' : 'Customer') + ' may end this Agreement at any time by giving at least ' + (r.tfcDays || 90) + ' days’ written notice. The ' + (r.s === 'Seller' ? 'Provider' : 'Supplier') + ' has no matching right.' });
  else if (r.tfc === 'both') p.push({ id: T + '.4', h: 'Termination for convenience', t: 'Either party may end this Agreement at any time by giving at least ' + (r.tfcDays || 90) + ' days’ written notice.' });
  return p;
}
function capParas(r) {
  var L = r.L;
  return [
    { id: L + '.1', h: 'Unlimited liability', t: 'Nothing in this Agreement limits liability for death or personal injury caused by negligence, or for fraud.' },
    { id: L + '.2', h: 'Indirect loss', t: 'Neither party is liable for loss of profit, loss of revenue or any indirect or consequential loss.' },
    { id: L + '.3', h: 'Cap', t: 'Subject to clauses ' + L + '.1 and ' + L + '.2, each party’s total liability under or in connection with this Agreement is limited to ' + capOf(r).text + '.' }
  ];
}
var FILLER = [
  ['Definitions', 'In this Agreement, “Services” means the services described in Schedule 1, and “Business Day” means a day other than a weekend or public holiday in England.'],
  ['Services', 'The Supplier will provide the Services with reasonable skill and care and in line with good industry practice.'],
  ['Fees and payment', function (r) { return (r.value ? 'The annual fees are ' + money(r.value) + ', invoiced annually in advance. ' : '') + 'The Customer will pay each undisputed invoice within ' + (r.payDays || 30) + ' days of receiving it. Late amounts carry interest at 4% a year above the Bank of England base rate.'; }],
  ['Service levels', function (r) { return r.sla === false ? null : 'The Supplier will meet the service levels in Schedule 2. Service credits are the Customer’s sole remedy for a missed service level.'; }, 'Reporting', 'Each party will send the other a short written report on the Services each quarter.'],
  ['Governing law', function (r) { return 'This Agreement and any dispute arising from it are governed by the law of ' + (r.law === 'New York' ? 'the State of New York' : r.law || 'England and Wales') + '.'; }],
  ['Confidentiality', 'Each party will keep the other’s confidential information secret and use it only to perform this Agreement.'],
  ['Data protection', 'Each party will comply with the Data Protection Legislation. Where the Supplier processes personal data for the Customer, the Data Processing Addendum applies.'],
  ['Assignment', 'Neither party may assign this Agreement without the other’s written consent, which may not be unreasonably withheld.'],
  ['Change of control', function (r) { return r.coc === 'consent' ? 'The Supplier must get the Customer’s written consent before any change of control of the Supplier. Without consent, the Customer may end this Agreement on 30 days’ notice.' : 'The Supplier will tell the Customer within 10 Business Days of any change of control of the Supplier.'; }],
  ['Insurance', function (r) { return 'The Supplier will hold professional indemnity insurance of at least ' + (r.ins || '$2,000,000') + ' for each claim.'; }],
  ['Audit', 'The Customer may audit the Supplier’s compliance with this Agreement once in any 12-month period, on 10 Business Days’ notice.'],
  ['Warranties', 'Each party warrants that it has full power and authority to enter into this Agreement.'],
  ['Intellectual property', 'Each party keeps its own intellectual property. Nothing in this Agreement transfers ownership of any intellectual property.'],
  ['Force majeure', 'Neither party is liable for delay caused by events beyond its reasonable control, provided it tells the other party promptly.'],
  ['Notices', 'Notices must be in writing and sent by email to the addresses in clause 1, with a copy by post.'],
  ['Dispute resolution', 'The parties will try to resolve any dispute through their senior managers before starting proceedings.'],
  ['Entire agreement', 'This Agreement is the entire agreement between the parties and replaces any earlier arrangement about its subject.'],
  ['Counterparts', 'This Agreement may be signed in any number of counterparts, each of which is an original.'],
  ['General', 'No failure or delay by a party in exercising any right is a waiver of that right.']
];
var DPA_FILLER = [
  ['Definitions', 'Words defined in the Data Protection Legislation have the same meaning in this Addendum.'],
  ['Processing', 'The Processor will process Personal Data only on the Controller’s documented instructions.'],
  ['Sub-processors', function (r) { return 'The Processor may use sub-processors if it tells the Controller at least ' + (r.subDays || 30) + ' days in advance. The Controller may object on reasonable grounds within that time.'; }],
  ['Security', 'The Processor will keep appropriate technical and organisational measures in place, as described in Annex 2.'],
  ['Personal data breach', function (r) { return 'The Processor will tell the Controller without undue delay, and in any case within ' + (r.breachHrs || 48) + ' hours, after becoming aware of a Personal Data Breach.'; }],
  ['International transfers', function (r) { return r.loc === 'UK only' ? 'The Processor will not transfer Personal Data outside the United Kingdom.' : 'Transfers outside the United Kingdom and the EEA are made under the UK International Data Transfer Addendum.'; }],
  ['Audit', 'The Controller may audit the Processor once in any 12-month period, on 30 days’ notice.'],
  ['Deletion and return', function (r) { return 'At the end of the Services the Processor will delete or return all Personal Data within ' + (r.delDays || 30) + ' days.'; }],
  ['Data location', function (r) { return 'Personal Data is hosted in ' + (r.loc || 'the UK and the EU') + '.'; }],
  ['Governing law', 'This Addendum is governed by the law of England and Wales.'],
  ['General', 'If this Addendum and the Agreement conflict, this Addendum prevails.']
];
function money(n) { return '$' + Math.round(n).toLocaleString('en-US'); }
function partiesText(r) {
  var them = r.cp + (/Ltd|Co$|Bank|Group/.test(r.cp) ? '' : ' Ltd');
  if (r.t === 'NDA') return { us: US, them: them + ' (each a “Party”, and together the “Parties”)' };
  if (r.s === 'Buyer') return { us: US + ' (the “Customer”)', them: them + ' (the “Supplier”)' };
  if (r.s === 'Seller') return { us: US + ' (the “Provider”)', them: them + ' (the “Customer”)' };
  return { us: US, them: them + ' (each a “Party”, and together the “Parties”)' };
}
/* ================================================================
   Sample contracts as full pages. Every clause keeps its number and
   its cited paragraphs on the same page as before (pageOfClause), so
   citations still land. Each clause then gets its own sub-clauses and
   lists, and pages between clauses carry the clause that runs onto
   them, so a page reads like a page of a real agreement.
   Item kinds: title, meta, h, para (cited by id), li (a list item),
   sig (signature block).
 ================================================================ */
var PAGE_BUDGET = 2850;
function itemCost(it) { if (it.kind === 'h') return 190; if (it.kind === 'title') return 300; if (it.kind === 'sig') return 900; var n = (it.t || '').length + (it.kind === 'li' ? 8 : 6); return Math.ceil(n / 76) * 76 + (it.kind === 'li' ? 18 : 30); }

/* sub-clauses by heading: strings, or functions of the row; a string starting
   with "• " is a list item under the paragraph before it */
var CLAUSE_MORE = {
  'Definitions': [
    'In this Agreement the following words have the following meanings, unless the context requires otherwise:',
    '• “Affiliate” means, for a party, any entity that controls, is controlled by or is under common control with that party, where “control” means owning more than 50% of the voting shares or having the right to direct its management;',
    '• “Applicable Law” means any law, regulation, binding code of practice or order of a regulator that applies to a party or to the Services from time to time;',
    '• “Charges” means the fees for the Services set out in Schedule 3, as varied under this Agreement;',
    '• “Commencement Date” means the date on which this Agreement starts, as stated in clause 1 of the Order;',
    '• “Confidential Information” means all information of a confidential nature disclosed by one party to the other, in any form, including information about a party’s business, customers, pricing, products and know-how;',
    '• “Data Protection Legislation” means the UK GDPR, the Data Protection Act 2018 and any other law relating to the processing of personal data that applies to a party;',
    '• “Deliverables” means all documents, reports, software and other materials the Supplier provides to the Customer as part of the Services;',
    '• “Good Industry Practice” means the skill, care, diligence and foresight that would reasonably be expected from a skilled and experienced supplier of services similar to the Services;',
    '• “Intellectual Property Rights” means patents, copyright, database rights, trade marks, design rights, rights in confidential information and all similar rights anywhere in the world, whether registered or not;',
    '• “Order” means an order for Services signed by both parties that refers to this Agreement;',
    '• “Service Levels” means the performance standards set out in Schedule 2; and',
    '• “Term” means the Initial Term together with any renewal period under clause {T}.',
    'Clause, schedule and paragraph headings do not affect the interpretation of this Agreement. The schedules form part of this Agreement and a reference to this Agreement includes the schedules.',
    'Words in the singular include the plural and the other way round. A reference to “including” or “in particular” is illustrative and does not limit the words before it.',
    'A reference to a law is to that law as amended, extended or re-enacted from time to time, and includes any subordinate legislation made under it.'
  ],
  'Services': [
    'The Supplier will provide the Services from the Commencement Date in accordance with this Agreement, each Order, the Service Levels and all Applicable Law.',
    'In providing the Services the Supplier will:',
    '• co-operate with the Customer in all matters relating to the Services and comply with the Customer’s reasonable instructions;',
    '• use suitably skilled, experienced and qualified personnel, and replace any individual the Customer reasonably objects to;',
    '• comply with the Customer’s site rules, security policies and IT policies notified to the Supplier in writing;',
    '• obtain and keep in force all licences, consents and permissions needed to provide the Services; and',
    '• not do or omit to do anything that may cause the Customer to lose any licence, authority or permission on which it relies for its business.',
    'The Supplier will appoint a service manager who has authority to bind the Supplier on day-to-day matters relating to the Services. The service manager will meet the Customer’s contract manager at least monthly to review performance.',
    'The Customer may request changes to the Services by written notice. The Supplier will, within 10 Business Days, give the Customer a written estimate of the effect of the change on the Charges and the timetable. No change takes effect until both parties sign a change note.',
    'Time is not of the essence for the performance of the Services, except where an Order says that a date is a key milestone.'
  ],
  'Fees and payment': [
    'The Charges are exclusive of value added tax, which the Customer will pay at the applicable rate on receipt of a valid VAT invoice.',
    'Each invoice must quote the relevant Order number and purchase order reference, and must include enough detail for the Customer to check the Charges against the Services performed in the invoice period.',
    'If the Customer disputes any part of an invoice in good faith, it will tell the Supplier within 15 Business Days, giving its reasons, and will pay the undisputed part on time. The parties will try to resolve the dispute under clause {DR}.',
    'The Supplier may increase the Charges once in each contract year, on the anniversary of the Commencement Date, by giving at least 60 days’ written notice. Any increase may not exceed the percentage rise in the Consumer Prices Index over the previous 12 months.',
    'The Customer may set off any amount the Supplier owes it against any amount it owes the Supplier under this Agreement.',
    'The Supplier will keep complete and accurate records of the time spent and materials used in providing the Services, and will allow the Customer to inspect them on reasonable notice.'
  ],
  'Service levels': [
    'The Supplier will measure its performance against each Service Level every month and will send the Customer a written report within five Business Days after the end of each month.',
    'If the Supplier fails to meet a Service Level, it will:',
    '• tell the Customer promptly, giving the reasons for the failure;',
    '• prepare and carry out a remedial plan approved by the Customer; and',
    '• credit the Customer with the service credits calculated under Schedule 2.',
    'Service credits are a price adjustment reflecting the reduced value of the Services, and are not an estimate of the Customer’s loss. The total service credits in any month will not exceed 15% of the monthly Charges.',
    'If the Supplier fails to meet the same Service Level in three consecutive months, or in any five months in a rolling 12-month period, the Customer may end this Agreement by written notice under clause {T}.'
  ],
  'Reporting': [
    'Each quarterly report will cover performance against the Service Levels, open incidents and their status, planned changes, risks and any matters needing the Customer’s decision.',
    'The parties’ contract managers will meet within 10 Business Days of each report to review it. The Supplier will keep minutes of each meeting and circulate them within five Business Days.',
    'The Supplier will give the Customer any further information about the Services the Customer reasonably asks for, within 10 Business Days of the request.'
  ],
  'Governing law': [
    'Each party irrevocably agrees that the courts of England have exclusive jurisdiction to settle any dispute or claim arising out of or in connection with this Agreement or its subject matter or formation, including non-contractual disputes or claims.',
    'Nothing in this clause prevents either party from seeking an injunction or other interim relief in any court of competent jurisdiction.',
    'Each party irrevocably consents to any process in any proceedings being served on it by being delivered to the address set out at the start of this Agreement. Nothing in this Agreement affects the right to serve process in any other way permitted by law.'
  ],
  'Confidentiality': [
    'Each party may disclose the other party’s Confidential Information:',
    '• to its employees, officers, representatives, subcontractors and advisers who need to know it to carry out the party’s obligations under this Agreement, provided they are bound by obligations of confidence no less strict than this clause; and',
    '• as required by law, a court of competent jurisdiction or any governmental or regulatory authority, provided that, where lawful, it gives the other party as much notice as possible.',
    'This clause does not apply to information that is or becomes generally available to the public other than through a breach of this Agreement, was lawfully in the receiving party’s possession before disclosure, or is independently developed by the receiving party.',
    'On termination of this Agreement, each party will, at the other’s request, promptly return or destroy all of the other’s Confidential Information in its possession, and confirm in writing that it has done so.',
    'The obligations in this clause continue for five years after termination or expiry of this Agreement.'
  ],
  'Data protection': [
    'Each party will comply with all applicable requirements of the Data Protection Legislation. This clause is in addition to, and does not relieve or replace, a party’s obligations under the Data Protection Legislation.',
    'The parties acknowledge that, for the purposes of the Data Protection Legislation, the Customer is the controller and the Supplier is the processor of the personal data processed in providing the Services.',
    'Without prejudice to the general obligation above, the Supplier will:',
    '• process personal data only on the documented written instructions of the Customer, unless required to do otherwise by Applicable Law;',
    '• ensure that it has appropriate technical and organisational measures in place to protect against unauthorised or unlawful processing and against accidental loss, destruction or damage;',
    '• ensure that all personnel who have access to personal data are obliged to keep it confidential; and',
    '• notify the Customer without undue delay on becoming aware of a personal data breach.',
    'The Supplier will maintain complete and accurate records to demonstrate its compliance with this clause, and will allow audits by the Customer or its designated auditor.'
  ],
  'Assignment': [
    'The Supplier may not subcontract any of its obligations under this Agreement without the Customer’s prior written consent. The Supplier remains responsible for all acts and omissions of its subcontractors as if they were its own.',
    'The Customer may assign or transfer this Agreement to any of its Affiliates, or to any purchaser of all or substantially all of its business, by giving written notice to the Supplier.',
    'Any purported assignment in breach of this clause is void.'
  ],
  'Change of control': [
    'For the purposes of this clause, a “change of control” occurs when a person who does not control the Supplier on the date of this Agreement obtains control of it, within the meaning of section 1124 of the Corporation Tax Act 2010.',
    'The Supplier will give the Customer any information the Customer reasonably requests about the new controller, including its identity, financial standing and any changes it proposes to the way the Services are provided.',
    'Nothing in this clause limits the Customer’s other rights to end this Agreement.'
  ],
  'Insurance': [
    'During the Term and for six years afterwards, the Supplier will also maintain public liability insurance of at least £5,000,000 for each claim and employer’s liability insurance as required by law.',
    'The Supplier will, on request, give the Customer copies of its insurance certificates and evidence that the premiums have been paid.',
    'The Supplier will not do anything that would make any of its insurance policies void or voidable, and will tell the Customer promptly if any policy is cancelled or materially changed.'
  ],
  'Audit': [
    'The Supplier will give the Customer and its auditors access to its premises, personnel, systems and records relating to the Services, for the purposes of:',
    '• verifying the accuracy of the Charges and any other amounts payable;',
    '• checking the Supplier’s compliance with this Agreement and Applicable Law; and',
    '• responding to a request from a regulator with authority over the Customer.',
    'Each party will bear its own costs of an audit, unless the audit shows that the Supplier has overcharged by more than 5%, in which case the Supplier will repay the overcharge and the reasonable cost of the audit.',
    'The Customer will use reasonable efforts to minimise disruption to the Supplier’s business during any audit.'
  ],
  'Warranties': [
    'The Supplier warrants and represents that:',
    '• the Services will be performed with reasonable skill and care, in accordance with Good Industry Practice;',
    '• the Deliverables will conform in all material respects with their description in the relevant Order;',
    '• the receipt and use of the Services and Deliverables will not infringe the Intellectual Property Rights of any third party; and',
    '• it has not been convicted of any offence involving bribery, corruption, fraud or dishonesty.',
    'If the Supplier breaches any of these warranties, it will, at its own cost and at the Customer’s option, promptly re-perform the affected Services or refund the Charges paid for them.',
    'Except as set out in this Agreement, all warranties, conditions and other terms implied by statute or common law are excluded to the fullest extent permitted by law.'
  ],
  'Intellectual property': [
    'The Supplier grants the Customer a non-exclusive, royalty-free, worldwide licence, for the Term, to use the Supplier’s pre-existing materials to the extent needed to receive and use the Services and the Deliverables.',
    'All Intellectual Property Rights in the Deliverables created specifically for the Customer belong to the Customer on creation. The Supplier assigns to the Customer, with full title guarantee, all such rights, and will sign any document the Customer reasonably requests to give effect to this.',
    'The Supplier will defend the Customer against any claim that the Services or Deliverables infringe a third party’s Intellectual Property Rights, and will indemnify the Customer against all losses, damages and costs arising from such a claim.'
  ],
  'Force majeure': [
    'A party affected by a force majeure event will promptly notify the other party in writing of the nature and extent of the event, and will use all reasonable efforts to mitigate its effect.',
    'The time for performance of the affected obligations is extended for a period equal to the period of delay. If the event continues for more than 60 days, either party may end this Agreement by giving 30 days’ written notice.',
    'Industrial action by the affected party’s own workforce, and failures of its subcontractors, are not force majeure events unless they are themselves caused by a force majeure event.'
  ],
  'Notices': [
    'Notices to the Customer must be marked for the attention of the General Counsel. Notices to the Supplier must be marked for the attention of the Managing Director.',
    'A notice is deemed received:',
    '• if delivered by hand, when left at the proper address;',
    '• if sent by pre-paid first class post, at 9.00 am on the second Business Day after posting; and',
    '• if sent by email, at the time of transmission, or, if that is outside business hours, when business hours resume.',
    'This clause does not apply to the service of any proceedings or other documents in any legal action.'
  ],
  'Dispute resolution': [
    'If a dispute is not resolved within 20 Business Days of one party notifying the other of it, either party may refer it to the parties’ chief executives, who will meet within 10 Business Days to try to resolve it.',
    'If the chief executives do not resolve the dispute within 20 Business Days of the referral, the parties will try to settle it by mediation under the Model Mediation Procedure of the Centre for Effective Dispute Resolution.',
    'Neither party may start court proceedings until the mediation has ended, except to seek urgent interim relief. The Supplier will continue to provide the Services during any dispute.'
  ],
  'Entire agreement': [
    'Each party acknowledges that in entering into this Agreement it does not rely on any statement, representation, assurance or warranty that is not set out in this Agreement.',
    'Nothing in this clause limits or excludes any liability for fraud.'
  ],
  'Counterparts': [
    'Transmission of an executed counterpart of this Agreement by email in PDF form, or execution by electronic signature, takes effect as delivery of an original executed counterpart.',
    'No counterpart is effective until each party has executed and delivered at least one counterpart.'
  ],
  'General': [
    'If any provision of this Agreement is found to be invalid or unenforceable, it will be modified to the minimum extent needed to make it valid, and the rest of this Agreement is not affected.',
    'No variation of this Agreement is effective unless it is in writing and signed by both parties or their authorised representatives.',
    'Nothing in this Agreement creates a partnership or joint venture between the parties, or makes either party the agent of the other.',
    'A person who is not a party to this Agreement has no right under the Contracts (Rights of Third Parties) Act 1999 to enforce any of its terms.',
    'Each party will, at the other’s request, sign any document and do anything reasonably needed to give full effect to this Agreement.'
  ],
  /* DPA */
  'Processing': [
    'The subject matter, duration, nature and purpose of the processing, the types of Personal Data and the categories of Data Subjects are set out in Annex 1.',
    'The Processor will immediately inform the Controller if, in its opinion, an instruction infringes the Data Protection Legislation.',
    'The Processor will ensure that persons authorised to process the Personal Data have committed themselves to confidentiality or are under an appropriate statutory obligation of confidentiality.'
  ],
  'Sub-processors': [
    'The Processor will impose on each sub-processor, by written contract, data protection obligations no less protective than those in this Addendum.',
    'The Processor remains fully liable to the Controller for the performance of each sub-processor’s obligations.',
    'The current list of approved sub-processors is set out in Annex 3. The Processor will keep that list up to date and make it available to the Controller on request.'
  ],
  'Security': [
    'Taking into account the state of the art, the costs of implementation and the nature, scope, context and purposes of processing, the measures will include, as appropriate:',
    '• the pseudonymisation and encryption of Personal Data;',
    '• the ability to ensure the ongoing confidentiality, integrity, availability and resilience of processing systems;',
    '• the ability to restore the availability of and access to Personal Data in a timely manner after an incident; and',
    '• a process for regularly testing and evaluating the effectiveness of the measures.',
    'The Processor will keep its certification to ISO/IEC 27001 throughout the term of this Addendum and will tell the Controller promptly if it lapses.'
  ],
  'Personal data breach': [
    'The notice will describe the nature of the breach, the categories and approximate number of Data Subjects and records concerned, the likely consequences, and the measures taken or proposed to address it.',
    'The Processor will co-operate with the Controller and take the reasonable steps the Controller directs to investigate, mitigate and remedy the breach.',
    'The Processor will not inform any third party of a breach without the Controller’s prior written consent, unless required to do so by law.'
  ],
  'International transfers': [
    'Where a transfer requires an appropriate safeguard, the Processor will put that safeguard in place before the transfer and will provide a copy to the Controller on request.',
    'The Processor will carry out and document a transfer risk assessment for each restricted transfer, and will update it if the law of the destination country changes.'
  ],
  'Deletion and return': [
    'The Processor will certify in writing to the Controller that it has deleted or returned the Personal Data within 10 days of doing so.',
    'The Processor may keep Personal Data only to the extent required by Applicable Law, and only for as long as that law requires, keeping it confidential throughout.'
  ],
  'Data location': [
    'The Processor will not change the location in which Personal Data is hosted without the Controller’s prior written consent.',
    'Remote access to Personal Data from any other location is permitted only where it complies with clause 6 of this Addendum.'
  ]
};
/* extra paragraphs for the term and liability clauses, after the cited ones */
function termMore(r) {
  return [
    'On termination or expiry of this Agreement for any reason:',
    '• the Customer will pay all undisputed invoices for Services performed up to the date of termination;',
    '• each party will return the other’s Confidential Information and property; and',
    '• the Supplier will provide the exit assistance described in Schedule 4 for up to six months, at the rates in Schedule 3.',
    'Either party may also end this Agreement by written notice with immediate effect if the other party suspends payment of its debts, enters administration or liquidation, or has a receiver appointed over any of its assets.',
    'Termination or expiry does not affect any rights, remedies or obligations of the parties that have accrued up to that date, including the right to claim damages for any earlier breach.',
    'Clauses that by their nature are intended to survive termination, including those on confidentiality, liability, intellectual property and governing law, continue in force after termination or expiry.'
  ];
}
function capMore(r) {
  return [
    'For the purposes of this clause, each party’s total liability includes liability in contract, tort (including negligence), breach of statutory duty, misrepresentation, restitution or otherwise.',
    'The limits in this clause do not apply to the Customer’s obligation to pay the Charges, or to either party’s liability under the indemnities in this Agreement.',
    'Each party will take reasonable steps to mitigate any loss it suffers or incurs as a result of the other party’s breach of this Agreement.',
    'No claim may be brought under this Agreement more than six years after the claimant became aware, or ought reasonably to have become aware, of the facts giving rise to it.'
  ];
}
/* continuation paragraphs for long clauses, varied by clause number */
var CONT = [
  function (h, k) { return 'Each party will bear its own costs in complying with these provisions, unless this Agreement expressly says otherwise.'; },
  function (h, k) { return 'Where a party’s consent or approval is needed under these provisions, it must not be unreasonably withheld, conditioned or delayed.'; },
  function (h, k) { return 'The Supplier will keep written records showing how it has complied with these obligations for at least ' + (3 + k % 4) + ' years, and will produce them within ' + (5 + k % 6) + ' Business Days of a request.'; },
  function (h, k) { return 'If either party becomes aware of anything likely to affect its ability to meet these obligations, it will tell the other in writing as soon as reasonably practicable, with the steps it proposes to take.'; },
  function (h, k) { return 'The contract managers will review how these arrangements are working at each quarterly meeting and record any agreed changes in a change note.'; },
  function (h, k) { return 'Any failure by the Supplier to meet its obligations under clause ' + k + ' is a material breach for the purposes of clause {T}.'; },
  function (h, k) { return 'These rights and remedies are in addition to, and not instead of, any rights or remedies provided by law.'; },
  function (h, k) { return 'Each party will act reasonably and in good faith in applying these provisions, and will not use them to frustrate the purpose of this Agreement.'; },
  function (h, k) { return 'The Supplier will ensure that its subcontractors and personnel meet these obligations as if they were a party to this Agreement.'; },
  function (h, k) { return 'Any amount that becomes payable under clause ' + k + ' will be paid within ' + (20 + (k % 3) * 5) + ' days of a valid invoice.'; },
  function (h, k) { return 'Nothing in these provisions requires either party to disclose information that is legally privileged or that it is prohibited by law from disclosing.'; },
  function (h, k) { return 'If these provisions conflict with an Order, these provisions prevail unless the Order expressly says that it is intended to override them.'; }
];

/* distinct run-on sub-clauses, each used at most once per contract before any repeats */
var POOL = [
  ['Each party will nominate a named individual with responsibility for the matters in this clause {k}, and will tell the other party in writing within 10 Business Days of the Commencement Date who that individual is. A party may replace its nominee by giving written notice.'],
  ['The Supplier will prepare, maintain and keep up to date a written procedure describing how it complies with this clause {k}. The procedure must:', '• set out the roles and responsibilities of the Supplier’s personnel;', '• describe the controls the Supplier operates and how often they are tested;', '• explain how exceptions are recorded, escalated and closed; and', '• be reviewed and approved by a director of the Supplier at least once a year.'],
  ['The Supplier will give the Customer a copy of the procedure on request, and will make any reasonable changes to it the Customer asks for within 20 Business Days, at no additional charge.'],
  ['Where the Customer reasonably believes that the Supplier is not complying with this clause {k}, it may give the Supplier a notice describing the suspected failure. The Supplier will respond in writing within 10 Business Days, either showing that it is complying or setting out a plan to remedy the failure.'],
  ['A remedial plan under this clause {k} must identify the root cause of the failure, the actions the Supplier will take, the people responsible for each action and the date by which each action will be completed. The Customer may reject a plan that does not meet these requirements, in which case the Supplier will submit a revised plan within five Business Days.'],
  ['If the Supplier fails to submit an acceptable remedial plan, or fails to carry out an agreed plan by the dates in it, the Customer may treat the failure as a material breach of this Agreement.'],
  ['The Customer will provide the Supplier with the information and access the Supplier reasonably needs to perform its obligations under this clause {k}, provided the Supplier asks for it in writing and in good time.'],
  ['The Supplier is not liable for any failure to perform its obligations under this clause {k} to the extent the failure is caused by the Customer’s breach of this Agreement, provided the Supplier tells the Customer promptly and uses reasonable efforts to perform despite the breach.'],
  ['The Supplier will ensure that all personnel engaged in the matters covered by this clause {k}:', '• are properly trained and supervised;', '• have passed the pre-employment checks described in the Customer’s security policy;', '• are made aware of the Supplier’s obligations under this Agreement; and', '• are removed from the provision of the Services if the Customer reasonably asks.'],
  ['The Supplier will keep a register of all incidents relating to this clause {k}, recording the date, a description, the people involved, the impact on the Services and the action taken. The Supplier will send the Customer an extract of the register with each monthly report.'],
  ['The parties acknowledge that the Customer is subject to regulatory requirements in relation to the outsourcing of material functions. The Supplier will co-operate with the Customer to enable it to meet those requirements, including by responding to reasonable requests for information from the Customer’s regulators.'],
  ['The Supplier will notify the Customer at least 30 days in advance of any proposed change to the way it performs its obligations under this clause {k} that could reasonably be expected to have an adverse effect on the Services or the Customer.'],
  ['The Customer may, acting reasonably, object to a proposed change under this clause {k} within 15 Business Days of receiving notice of it. If the Customer objects, the Supplier will not make the change until the parties have agreed how to address the Customer’s concerns.'],
  ['Each party will ensure that any information it provides to the other under this clause {k} is accurate and complete in all material respects at the time it is provided, and will correct any inaccuracy promptly once it becomes aware of it.'],
  ['Any document or report the Supplier is required to provide under this clause {k} must be in English, in a format reasonably acceptable to the Customer, and must be signed off by a suitably senior representative of the Supplier.'],
  ['The Supplier will carry out a self-assessment of its compliance with this clause {k} at least once in each contract year, using the template the Customer provides, and will send the completed assessment to the Customer within 20 Business Days of the anniversary of the Commencement Date.'],
  ['Where the self-assessment identifies any area of non-compliance, the Supplier will include with it a plan to remedy that non-compliance, which will be treated as a remedial plan under this Agreement.'],
  ['Nothing in this clause {k} requires the Supplier to act in a way that would breach Applicable Law. If the Supplier believes that complying with an instruction from the Customer would do so, it will tell the Customer immediately, explaining why.'],
  ['The obligations in this clause {k} apply to the Supplier’s Affiliates as if they were the Supplier, and the Supplier will procure that each of its Affiliates complies with them.'],
  ['The Customer’s approval of any document, plan or procedure under this clause {k} does not relieve the Supplier of any of its obligations, or make the Customer responsible for the content of that document, plan or procedure.'],
  ['The Supplier will provide the Customer with reasonable assistance, at the Supplier’s cost, in responding to any complaint, query or request from a third party relating to the matters covered by this clause {k}.'],
  ['If a third party makes a claim against the Customer that arises from the Supplier’s breach of this clause {k}, the Customer will:', '• notify the Supplier in writing as soon as reasonably practicable;', '• not make any admission of liability without the Supplier’s prior written consent;', '• allow the Supplier to conduct the defence of the claim, at the Supplier’s cost; and', '• give the Supplier reasonable assistance, at the Supplier’s cost.'],
  ['The Supplier will not settle any claim under this clause {k} in a way that requires the Customer to admit liability, pay any sum or take or refrain from taking any action, without the Customer’s prior written consent.'],
  ['For the avoidance of doubt, the Supplier’s obligations under this clause {k} apply in respect of all locations from which the Services are provided, including any location used for disaster recovery or business continuity.'],
  ['The Supplier will maintain a business continuity plan covering the matters in this clause {k}, and will test that plan at least once a year. The Supplier will share a summary of the test results with the Customer within 10 Business Days of each test.'],
  ['If the business continuity plan is invoked, the Supplier will keep the Customer informed of progress at least daily, and will restore the Services in line with the recovery time objectives set out in Schedule 2.'],
  ['Each party will comply with all applicable anti-bribery and anti-corruption laws, including the Bribery Act 2010, and will not do anything that would cause the other party to breach those laws.'],
  ['Each party will comply with the Modern Slavery Act 2015 and will take reasonable steps to ensure that there is no slavery or human trafficking in its supply chains.'],
  ['The Supplier will comply with the Customer’s supplier code of conduct, as updated from time to time and notified to the Supplier in writing, in performing its obligations under this clause {k}.'],
  ['The Supplier will not, without the Customer’s prior written consent, make any public announcement or statement about this Agreement or the Customer, including using the Customer’s name or logo in any marketing material.'],
  ['The Supplier will treat as Confidential Information all information about the Customer’s business it obtains in performing its obligations under this clause {k}, whether or not that information is marked as confidential.'],
  ['On the Customer’s request, the Supplier will provide a written certificate, signed by a director, confirming that it has complied with this clause {k} during the period stated in the request.'],
  ['Any dispute about whether the Supplier has complied with this clause {k} will be resolved under the dispute resolution procedure in this Agreement. Pending resolution, the Supplier will continue to comply with the Customer’s reasonable instructions.'],
  ['The Supplier will promptly inform the Customer of any actual or threatened litigation, investigation or regulatory action against the Supplier that relates to, or could reasonably be expected to affect, the matters covered by this clause {k}.'],
  ['The Supplier acknowledges that the Customer is relying on the Supplier’s skill and expertise in relation to the matters in this clause {k}, and that the Customer has entered into this Agreement on that basis.'],
  ['The Supplier will use reasonable efforts to identify opportunities to improve the efficiency and quality of the matters covered by this clause {k}, and will present any such opportunities to the Customer at the next quarterly review meeting.'],
  ['Where an improvement proposed under this clause {k} would reduce the Supplier’s costs, the parties will share the resulting savings equally, unless they agree otherwise in a change note.'],
  ['The Supplier will not make any change to the personnel in key roles relating to this clause {k}, as listed in Schedule 5, without the Customer’s prior written consent, except where an individual leaves the Supplier’s employment or is on long-term leave.'],
  ['Where a key individual is replaced, the Supplier will ensure that the replacement has equivalent skills and experience, and will provide a handover period of at least 10 Business Days at no additional charge.'],
  ['The Customer may, at any time and for any reason, request a meeting with the Supplier’s senior management to discuss the matters in this clause {k}. The Supplier will make suitable representatives available within 10 Business Days of the request.'],
  ['The provisions of this clause {k} are subject to the limitations and exclusions of liability in this Agreement, except where this Agreement expressly states otherwise.'],
  ['The Supplier will indemnify the Customer against all losses, liabilities, damages, costs and expenses, including reasonable legal fees, arising from any breach by the Supplier of this clause {k}.']
];
POOL = POOL.concat([
  ['The parties will hold a formal review of this Agreement at the end of each contract year. The review will consider the performance of the Services, the Charges, any changes in the Customer’s requirements and any proposals for improvement made by either party.'],
  ['Following each annual review, the Supplier will prepare a written summary of the conclusions reached and the actions agreed, and will send it to the Customer within 15 Business Days. Agreed actions will be tracked at the quarterly review meetings until closed.'],
  ['The Supplier will ensure that the Services are compatible with the Customer’s systems listed in Schedule 1, as those systems are updated from time to time, and will tell the Customer in good time of any incompatibility it becomes aware of.'],
  ['Where the Supplier provides any software as part of the Services, it will:', '• supply it free from viruses, malware and other harmful code;', '• provide updates and patches for known vulnerabilities within the timescales in Schedule 2;', '• maintain it so that it remains supported by its manufacturer; and', '• give the Customer at least six months’ notice before withdrawing support for any version in use.'],
  ['The Supplier will not introduce into the Customer’s systems any software or code that would allow it to disable, suspend or interfere with those systems, whether automatically or remotely.'],
  ['The Supplier will comply with the security requirements in Schedule 6 and will carry out an independent penetration test of the systems used to provide the Services at least once a year, sharing a summary of the findings with the Customer.'],
  ['If a penetration test or audit identifies a critical or high-risk vulnerability, the Supplier will remedy it within 10 Business Days, or within any shorter period required by the Customer’s security policy, and will confirm in writing when it has done so.'],
  ['The Customer may suspend the Supplier’s access to its systems or premises immediately if it reasonably believes that the Supplier has breached the security requirements, and will restore access once the breach has been remedied to its reasonable satisfaction.'],
  ['The Supplier will ensure that all Customer data held in its systems is backed up at least daily to a secure location separate from the primary systems, and that backups are tested at least every three months to confirm that data can be restored.'],
  ['The Supplier will provide the Customer with a copy of all Customer data in its possession, in a commonly used and machine-readable format, within 10 Business Days of a request and in any event on termination of this Agreement.'],
  ['The Supplier will not charge the Customer for any work needed to remedy a defect in the Services or Deliverables, or to bring them into line with this Agreement.'],
  ['Acceptance of any Deliverable by the Customer does not waive any of the Customer’s rights or remedies in respect of defects that were not reasonably apparent at the time of acceptance.'],
  ['The Customer will test each Deliverable within 10 Business Days of delivery against the acceptance criteria in the relevant Order, and will either accept it or give the Supplier written reasons for rejecting it.', '• If the Customer rejects a Deliverable, the Supplier will correct it and redeliver it within 10 Business Days.', '• If a Deliverable fails its acceptance tests twice, the Customer may reject it outright and recover the Charges paid for it.'],
  ['The Supplier will keep the Customer informed of any developments in its industry, including changes in technology or regulation, that could reasonably be expected to affect the Services or provide an opportunity to improve them.'],
  ['The Supplier will provide reasonable training to the Customer’s personnel in the use of the Services and Deliverables, as described in the relevant Order, at no additional charge.'],
  ['All training materials provided by the Supplier may be copied and used by the Customer and its Affiliates for their internal business purposes during and after the Term.'],
  ['The Supplier will make a help desk available to the Customer’s users during the hours stated in Schedule 2, by telephone, email and an online portal, and will log, categorise and respond to each request within the times set out there.'],
  ['The Supplier will classify each incident by priority in line with the definitions in Schedule 2. The Customer may reclassify an incident, acting reasonably, and the Supplier will then treat it in line with the new priority.'],
  ['For each priority 1 incident, the Supplier will provide the Customer with a written root cause analysis within five Business Days of resolution, setting out the cause, the impact and the measures taken to prevent recurrence.'],
  ['The Supplier will maintain a register of all assets it uses to provide the Services, including hardware, software licences and third-party contracts, and will provide a copy to the Customer on request and at least once a year.'],
  ['Where the Supplier uses any third-party contract to provide the Services, it will ensure that the contract can be assigned or novated to the Customer or a replacement supplier on termination, on terms no less favourable than those available to the Supplier.'],
  ['On termination, the Supplier will co-operate fully with the Customer and any replacement supplier to ensure an orderly transfer of the Services, with minimal disruption to the Customer’s business.'],
  ['The Supplier will prepare a detailed exit plan within three months of the Commencement Date, keep it up to date, and review it with the Customer at least once a year. The exit plan will set out the steps, timetable and responsibilities for the transfer of the Services.'],
  ['During any exit period, the Supplier will continue to provide the Services to the standards required by this Agreement, and will not reduce the number or quality of personnel engaged in providing them.'],
  ['Neither party will, during the Term and for 12 months afterwards, solicit or entice away any employee of the other party who has been involved in the Services, without the other party’s prior written consent. This does not prevent either party from employing anyone who responds to a general advertisement.'],
  ['The Supplier will comply with all applicable health and safety laws when its personnel are on the Customer’s premises, and with any site safety rules the Customer gives it.'],
  ['The Supplier will take reasonable steps to reduce the environmental impact of the Services, including energy use and waste, and will report annually on its progress against the targets agreed with the Customer.'],
  ['The Supplier will comply with the Equality Act 2010 and will not unlawfully discriminate in connection with the provision of the Services.'],
  ['The Supplier will maintain adequate financial resources to perform its obligations under this Agreement, and will give the Customer a copy of its audited annual accounts within 30 days of their publication.'],
  ['If the Supplier experiences a financial distress event, including a material deterioration in its credit rating or a failure to pay its debts as they fall due, it will tell the Customer immediately and will meet the Customer within five Business Days to discuss the steps needed to protect the Services.']
]);
function fillIn(t, r, heads) { return String(t).replace('{T}', r.T).replace('{DR}', heads['Dispute resolution'] || r.C); }
function clauseParts(r, k, heads) {
  var req, extra = [], head;
  if (k === r.T) { head = 'Term and renewal'; req = termParas(r).map(function (x) { return { kind: 'para', id: x.id, h: x.h, t: x.t }; }); extra = termMore(r); }
  else if (k === r.L) { head = 'Limitation of liability'; req = capParas(r).map(function (x) { return { kind: 'para', id: x.id, h: x.h, t: x.t }; }); extra = capMore(r); }
  else {
    var list = r.t === 'DPA' ? DPA_FILLER : FILLER, f = list[r._fi++ % list.length]; head = f[0]; var tx = typeof f[1] === 'function' ? f[1](r) : f[1];
    if (tx === null) { head = f[2]; tx = f[3]; }
    heads[head] = k;
    req = [{ kind: 'para', id: k + '.1', t: tx }];
    extra = (CLAUSE_MORE[head] || []).slice();
  }
  return { k: k, head: head, req: req, extra: extra };
}
/* turn extra strings into numbered paragraphs and list items */
function numberExtra(r, part, from, heads) {
  var n = from, out = [], li = 0;
  part.extra.forEach(function (s) {
    var t = typeof s === 'function' ? s(r) : s;
    if (t.indexOf('• ') === 0) out.push({ kind: 'li', n: '(' + 'abcdefghijklmnop'[li++] + ')', t: fillIn(t.slice(2), r, heads) });
    else { li = 0; out.push({ kind: 'para', id: part.k + '.' + (n++), t: fillIn(t, r, heads) }); }
  });
  part.next = n; part.ci = part.k % CONT.length;
  return out;
}
/* the next run-on block for an open clause: a fresh POOL entry while any are left in this contract, then the short CONT lines */
function contItems(r, part) {
  if (r._pool < POOL.length) {
    var e = POOL[(r._pool++ + r.id * 7) % POOL.length], li = 0, k = part.k;
    return e.map(function (s) { var t = s.replace(/\{k\}/g, k).replace('{T}', r.T); return s.indexOf('• ') === 0 ? { kind: 'li', n: '(' + 'abcdefgh'[li++] + ')', t: t.slice(2) } : { kind: 'para', id: k + '.' + (part.next++), t: t }; });
  }
  var t2 = CONT[part.ci++ % CONT.length](part.head, part.k).replace('{T}', r.T); return [{ kind: 'para', id: part.k + '.' + (part.next++), t: t2 }];
}
function contPara(r, part) { if (!part.q || !part.q.length) part.q = contItems(r, part); return part.q.shift(); }

function docOf(r) {
  if (r._doc) return r._doc;
  var pages = [], heads = {}, used = [];
  for (var p = 1; p <= r.N; p++) { pages.push({ n: p, items: [] }); used.push(0); }
  var add = function (pi, it) { pages[pi].items.push(it); used[pi] += itemCost(it); };
  var pt = partiesText(r), dpa = r.t === 'DPA';
  add(0, { kind: 'title', t: r.n.split(' – ')[1] || r.t });
  add(0, { kind: 'meta', t: 'THIS ' + (dpa ? 'ADDENDUM' : 'AGREEMENT') + ' is dated ' + fmt(r.start) + '.' });
  add(0, { kind: 'para', id: 'parties', t: 'This Agreement is made between (1) ' + pt.us + ', and (2) ' + pt.them + '.' });
  add(0, { kind: 'h', t: 'Background' });
  [dpa ? 'The parties have entered into an agreement for the provision of services, under which the Processor will process Personal Data on behalf of the Controller.' : 'The ' + (r.s === 'Seller' ? 'Provider' : 'Supplier') + ' carries on the business of providing ' + (/(Freight|Couriers|Logistics)/.test(r.cp) ? 'freight, courier and logistics services' : /(Print|Packaging)/.test(r.cp) ? 'print, packaging and fulfilment services' : 'technology and business services') + '.',
   dpa ? 'This Addendum sets out the terms on which that processing takes place, as required by Article 28 of the UK GDPR.' : 'The ' + (r.s === 'Seller' ? 'Customer' : 'Customer') + ' wishes to obtain those services, and the parties have agreed to enter into this Agreement on the terms set out below.',
   'The parties intend this ' + (dpa ? 'Addendum' : 'Agreement') + ' to be legally binding, and agree as follows.'
  ].forEach(function (t, i) { add(0, { kind: 'li', n: '(' + 'ABC'[i] + ')', t: t }); });

  /* clause parts, grouped by the page each clause starts on (unchanged from before) */
  r._fi = 0; r._pool = 0;
  var parts = [], start = {};
  for (var k = 1; k <= r.C; k++) {
    var pi = k === 1 ? 0 : (pageOfClause(r, k) - 1);
    if (pi >= r.N) pi = r.N - 1;
    var part = clauseParts(r, k, heads); part.page = pi; parts.push(part);
    (start[pi] = start[pi] || []).push(part);
  }
  parts.forEach(function (part) { part.extraItems = numberExtra(r, part, part.req.length + 1, heads); });
  /* lay out page by page */
  var carry = null;
  for (var pi2 = 0; pi2 < r.N; pi2++) {
    var here = start[pi2] || [];
    if (!here.length && carry) {
      /* a page between clauses: the open clause runs on */
      while (used[pi2] < PAGE_BUDGET - (pi2 === r.N - 1 ? 1500 : 0)) { var nx = carry.extraItems.length ? carry.extraItems.shift() : contPara(r, carry); add(pi2, nx); }
      continue;
    }
    var reserve = here.reduce(function (s, pt2) { return s + 160 + pt2.req.reduce(function (a, x) { return a + itemCost(x); }, 0); }, 0);
    here.forEach(function (part, i) {
      add(pi2, { kind: 'h', t: part.k + '. ' + part.head });
      part.req.forEach(function (x) { add(pi2, x); reserve -= itemCost(x); });
      reserve -= 160;
      var last = i === here.length - 1, runsOn = last && pi2 + 1 < r.N && !start[pi2 + 1];
      var cap = last ? PAGE_BUDGET - 200 - (pi2 === r.N - 1 ? 1500 : 0) : PAGE_BUDGET - reserve;
      /* fill the page. If the clause runs on to the next page, item by item; if not, whole
         paragraphs with their lists only, so nothing stops half-way */
      var src = function () { if (part.extraItems.length) return part.extraItems; if (!last) return null; if (!part.q || !part.q.length) part.q = contItems(r, part); return part.q; };
      var guard = 0;
      while (guard++ < 80) {
        var L = src(); if (!L || !L.length) break;
        if (runsOn) { if (used[pi2] + itemCost(L[0]) > cap + 120) break; add(pi2, L.shift()); continue; }
        var n = 1; while (n < L.length && L[n].kind === 'li') n++;
        var c = 0; for (var j = 0; j < n; j++) c += itemCost(L[j]);
        if (used[pi2] + c > cap + 120) {
          /* a long list that will not fit: keep the lead-in and as many items as fit, and close the list there */
          if (n > 4 && used[pi2] + itemCost(L[0]) + itemCost(L[1]) + itemCost(L[2]) <= cap + 120) {
            var kept = [L.shift()]; add(pi2, kept[0]); n--;
            while (n && L[0].kind === 'li' && used[pi2] + itemCost(L[0]) <= cap + 120) { kept.push(L[0]); add(pi2, L.shift()); n--; }
            L.splice(0, n);
            var e1 = kept[kept.length - 1], e2 = kept[kept.length - 2];
            e1.t = e1.t.replace(/;( and)?$/, '.'); if (e2 && e2.kind === 'li') e2.t = e2.t.replace(/;$/, '; and');
          }
          break;
        }
        for (var j2 = 0; j2 < n; j2++) add(pi2, L.shift());
      }
      carry = part;
    });

  }
  if (r.two) { var ap = Math.min(Math.max(r.two.altPage, 1), r.N) - 1; add(ap, { kind: 'h', t: r.two.altCl.split(',')[0] }); add(ap, { kind: 'para', id: 'alt', t: r.two.altText }); }
  var lastPg = r.N - 1;
  add(lastPg, { kind: 'meta', t: 'This ' + (dpa ? 'Addendum' : 'Agreement') + ' has been entered into on the date stated at the beginning of it.' });
  add(lastPg, { kind: 'para', id: 'sig', t: 'Signed for ' + US + ' by ' + (r.s === 'Buyer' ? 'Matt Rivera' : 'Roger Bennett') + ', and for ' + r.cp + ' by its authorised signatory, on ' + fmt(r.start) + '.' });
  add(lastPg, { kind: 'sig', a: [US, r.s === 'Buyer' ? 'Matt Rivera' : 'Roger Bennett', r.s === 'Buyer' ? 'Commercial counsel' : 'Head of legal'], b: [r.cp + (/Ltd|Co$|Bank|Group/.test(r.cp) ? '' : ' Ltd'), 'Authorised signatory', 'Director'], on: fmt(r.start) });
  r._doc = pages; r._heads = heads;
  return pages;
}
/* one page's items as HTML, shared by the document view and the check queue */
function paperItems(items, pid) {
  return items.map(function (it) {
    if (it.kind === 'title') return '<h2>' + esc(it.t) + '</h2>';
    if (it.kind === 'meta') return '<p class="meta">' + esc(it.t) + '</p>';
    if (it.kind === 'h') return '<h3>' + esc(it.t) + '</h3>';
    if (it.kind === 'li') return '<p class="li"><span class="n">' + esc(it.n) + '</span> ' + esc(it.t) + '</p>';
    if (it.kind === 'sig') return '<div class="sigb">' + [it.a, it.b].map(function (s) { return '<div><span class="k">Signed for and on behalf of</span><b>' + esc(s[0]) + '</b><span class="ln"></span><span>' + esc(s[1]) + '</span><span class="k">' + esc(s[2]) + ' · ' + esc(it.on) + '</span></div>'; }).join('') + '</div>';
    var hl = it.id === pid;
    return '<p' + (hl ? ' class="hl" id="hl"' : '') + '><span class="n">' + (/^\d/.test(it.id) ? esc(it.id) : '') + '</span>' + (/^\d/.test(it.id) ? ' ' : '') + (it.h ? '<b style="font-weight:500">' + esc(it.h) + '.</b> ' : '') + esc(it.t) + '</p>';
  }).join('');
}

/* ---------- cells ---------- */
function srcFor(r, col) {
  var T = r.T, L = r.L;
  if (col === 'side') return { cl: 'Parties', head: 'Parties', page: 1, para: 1, pid: 'parties', quote: docOf(r)[0].items.filter(function (x) { return x.id === 'parties'; })[0].t };
  if (col === 'ren' || col === 'auto' || col === 'notice') {
    var id = col === 'ren' && r.rolling ? T + '.1' : T + '.2';
    var para = termParas(r).find(function (x) { return x.id === id; });
    return { cl: 'Clause ' + id, head: para.h, page: pageOfClause(r, T), para: +id.split('.')[1], pid: id, quote: id + ' ' + para.t };
  }
  if (col === 'cap') { var c = capParas(r)[2]; return { cl: 'Clause ' + c.id, head: 'Limitation of liability', page: r.capPage || pageOfClause(r, L), para: 3, pid: c.id, quote: c.id + ' ' + c.t }; }
  return null;
}
function answerFor(r, col) {
  switch (col) {
    case 'side': return r.s;
    case 'ren': return fmt(r.r);
    case 'auto': return r.a ? 'Yes' : 'No';
    case 'notice': return r.nd && r.a ? r.nd + ' days' : null;
    case 'dead': return r.dead ? fmt(r.dead) : null;
    case 'cap': return r.cap === 'conf' && r.id === SET.capNIC[0] ? null : capOf(r).short;
    case 'pb': return r.pb === 'None' ? 'No published playbook' : r.pb;
  }
}
function whyFor(r, col) {
  switch (col) {
    case 'side': return r.t === 'NDA' ? (r.s === 'Buyer' ? 'This NDA covers talks with a supplier, so we are on the buyer side.' : 'This NDA covers talks with a customer, so we are on the seller side.') : (r.s === 'Buyer' ? 'We are named as the Customer, receiving the services.' : 'We are named as the Provider, supplying the services.');
    case 'ren': return 'The current term started on ' + fmt(r.start) + ' for ' + r.tm + ' months, so it ' + (r.a ? 'renews' : 'ends') + ' on ' + fmt(r.r) + ' (clause ' + r.T + (r.rolling ? '.1' : '.2') + ') [1].';
    case 'auto': return r.a ? 'The contract renews by itself unless notice is given [1].' : 'The contract ends at the end of the term; nothing renews it by itself [1].';
    case 'notice': return !r.a ? 'The contract expires at the end of its term, so no notice is needed to stop it renewing [1].' : r.nd ? 'Either party must give ' + noticeText(r) + ' written notice before the term ends [1].' : 'The renewal clause does not say how much notice is needed [1].';
    case 'dead': return r.dead ? 'Renewal date ' + fmt(r.r) + ' minus ' + (r.nd) + ' days.' : !r.a ? 'The contract expires on ' + fmt(r.r) + ' without renewing, so there is no notice deadline.' : 'There is no notice period, so there is no deadline to calculate.';
    case 'cap': return 'Total liability is limited to ' + capOf(r).text + ' [1].';
    case 'pb': return r.pb === 'None' ? 'The Data processing addendum playbook is still a draft, so this row is not checked.' : (r.why ? r.why + '.' : 'Every checked term matches our standard position.');
  }
}
function confFor(r, col, state) {
  if (col === 'dead' || col === 'side') return 'High';
  if (state === 'tc') { if (inSet('renTwo', r.id) && col === 'ren') return 'Medium'; return (r.id + col.length) % 3 === 0 ? 'Low' : 'Medium'; }
  return (r.id * 7 + col.length) % 13 === 0 ? 'Medium' : 'High';
}

var CELLS = [];
var VERIFIER_DAYS = ['27 Oct', '27 Oct', '28 Oct'];
function initialState(r, col, phase) {
  /* returns state at the given phase: 'fresh' | 'mid' */
  var id = r.id;
  if (col === 'side') return phase === 'fresh' ? 'nyv' : 'v';
  if (col === 'ren') { if (inSet('renTC', id)) return 'tc'; if (inSet('renNYV', id)) return 'nyv'; return phase === 'fresh' ? 'nyv' : 'v'; }
  if (col === 'notice') { if (inSet('notNIC', id)) return 'nic'; if (inSet('notTC', id)) return 'tc'; if (inSet('notNYV', id)) return 'nyv'; return phase === 'fresh' ? 'nyv' : 'v'; }
  if (col === 'auto') { if (inSet('autoTC', id)) return 'tc'; if (inSet('autoNYV', id)) return 'nyv'; return phase === 'fresh' ? 'nyv' : 'v'; }
  if (col === 'cap') { if (inSet('capNIC', id)) return 'nic'; if (phase === 'fresh') return 'tc'; return inSet('capTC', id) ? 'tc' : 'v'; }
  if (col === 'pb') { if (inSet('pbTC', id)) return 'tc'; if (phase === 'fresh') return 'nyv'; return inSet('pbV', id) ? 'v' : 'nyv'; }
  return 'nyv';
}
function tcReason(r, col) {
  if (col === 'cap') return 'Always checked: Liability cap needs a person every time.';
  if (col === 'ren' && inSet('renTwo', r.id)) return 'Clavia found two different answers.';
  return 'Confidence is below High.';
}
function makeCells(phase) {
  CELLS = ROWS.map(function (r) {
    var row = {};
    COLS.forEach(function (c) {
      var st = c.key === 'dead' ? null : initialState(r, c.key, phase);
      var cell = { r: r.id, c: c.key, state: st, ans: answerFor(r, c.key), orig: answerFor(r, c.key), src: srcFor(r, c.key), why: whyFor(r, c.key), comments: [], hist: [], by: null, on: null };
      if (c.key === 'ren' && r.two) cell.two = [{ ans: fmt(r.r), src: srcFor(r, 'ren') }, { ans: fmt(r.two.alt), src: { cl: r.two.altCl, head: r.two.altCl, page: r.two.altPage, para: 1, pid: 'alt', quote: r.two.altText } }];
      cell.conf = confFor(r, c.key, st);
      cell.hist.push({ who: 'Clavia', what: cell.ans ? 'found the answer' : 'found no answer in the contract', when: '26 Oct, 14:08' });
      if (st === 'tc') cell.hist.push({ who: 'Clavia', what: 'sent it to To check: ' + tcReason(r, c.key).replace(/\.$/, '').toLowerCase(), when: '26 Oct, 14:08' });
      if (st === 'v') { var who = (r.id % 5 === 0) ? 'matt' : 'grace'; cell.by = who; cell.on = VERIFIER_DAYS[(r.id + c.key.length) % 3]; cell.hist.push({ who: PEOPLE[who].name, what: 'verified it', when: cell.on + ', ' + (9 + (r.id % 8)) + ':' + (10 + (r.id * 7) % 49) }); }
      if (st === 'nic') cell.hist.push({ who: 'Clavia', what: 'marked it Not in contract', when: '26 Oct, 14:08' });
      row[c.key] = cell;
    });
    if (phase !== 'fresh') { row.ren.hist.splice(1, 0, { who: 'Matt Rivera', what: 'assigned the row to Grace Coleman', when: '26 Oct, 14:20' }); }
    CELLS.push && 0;
    return row;
  });
  CELLS.forEach(function (row) { recalcDead(row); });
}
function recalcDead(row) {
  var d = row.dead, ren = row.ren, no = row.notice;
  var prev = d.state;
  if (no.state === 'nic') { d.state = 'nic'; d.ans = null; }
  else if (ren.state === 'v' && no.state === 'v') { d.state = 'v'; d.by = ren.on >= no.on ? ren.by : no.by; d.on = ren.on > no.on ? ren.on : no.on; }
  else d.state = 'nyv';
  return prev !== d.state && d.state === 'v';
}
/* review done: Grace verifies 36 of the 38 To check cells; the two with two answers stay */
function applyReviewDone() {
  CELLS.forEach(function (row) {
    COLS.forEach(function (c) {
      var cell = row[c.key];
      if (cell.state === 'tc' && !(c.key === 'ren' && cell.two)) { cell.state = 'v'; cell.by = 'grace'; cell.on = '28 Oct'; cell.hist.push({ who: 'Grace Coleman', what: 'verified it', when: '28 Oct, 10:4' + (row.ren.r % 10) }); }
    });
    recalcDead(row);
  });
}
function counts() {
  var k = { v: 0, tc: 0, nic: 0, nyv: 0, ur: 0, total: 0, out: 0 };
  CELLS.forEach(function (row, i) {
    COLS.forEach(function (c) { var s = row[c.key].state; k[s]++; k.total++; });
    if (ROWS[i].pb === 'Outside') k.out++;
  });
  return k;
}
if (typeof module !== 'undefined') module.exports = { ROWS: ROWS, COLS: COLS, CELLS: function () { return CELLS; }, makeCells: makeCells, counts: counts, applyReviewDone: applyReviewDone, SET: SET, fmt: fmt, docOf: docOf };
