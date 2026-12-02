
/* ---------- Board 4 + shareable: Review Tables list page, rebuilt from clavia-ten.vercel.app/#tables ----------
   Rail item, list (status + owner filters, search, sortable columns, row menu: Open, Edit with Chat, Duplicate, Delete with Undo),
   New Review Table (Start in chat, Start from a template, Review a Vault) and the Create page. Opening a row opens our own table;
   the sample rows open a renamed copy of it. Styles are vercel's, scoped under .vl. */
var VL = { rows: null, q: '', st: 'all', own: {}, sort: { k: 'when', dir: -1 }, pop: null, menu: null, dlg: null, src: null, newRow: null, home: null };
var VL_ICON = {
  rail: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2.5" width="12" height="11" rx="1.6"/><path d="M2 6h12M2 9.5h12M6 6v7.5"/></svg>',
  plus: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M8 3.5v9M3.5 8h9"/></svg>',
  chev: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 6.5 8 10l3.5-3.5"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-5.2-5.2"/></svg>',
  sort: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5 10.5 8 6 12.5"/></svg>',
  active: '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.5" fill="currentColor"/><path d="M5.4 8.2l1.8 1.8 3.5-3.7" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  archived: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="3" width="11" height="3" rx="1"/><path d="M3.5 6v6a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1V6M6.5 8.5h3"/></svg>',
  more: '<svg viewBox="0 0 16 16" fill="currentColor"><circle cx="3.5" cy="8" r="1.2"/><circle cx="8" cy="8" r="1.2"/><circle cx="12.5" cy="8" r="1.2"/></svg>',
  tick: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m4 8.3 2.6 2.6L12 5.4"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m12 2 10 5-10 5L2 7l10-5z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/></svg>',
  lines: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M4 12h16M4 18h10"/></svg>',
  vault: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="6.5" width="13" height="14" rx="2"/><path d="M8 3.5h10.5a2 2 0 0 1 2 2V17"/></svg>',
  open: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M9.5 4.5v15"/></svg>',
  chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 12a7.5 7.5 0 0 1-10.9 6.7L4.5 20l1.3-5.1A7.5 7.5 0 1 1 20.5 12z"/></svg>',
  dup: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="8.5" y="8.5" width="12" height="12" rx="2"/><path d="M15.5 5.5H5.5A2 2 0 0 0 3.5 7.5v10"/></svg>',
  del: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 6.5h15"/><path d="M9.5 6.5V5a1.5 1.5 0 0 1 1.5-1.5h2A1.5 1.5 0 0 1 14.5 5v1.5"/><path d="M6.5 6.5v12a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2v-12"/></svg>',
  back: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5 10.5 8 6 12.5"/></svg>',
  send: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 12.5v-9M4.5 7 8 3.5 11.5 7"/></svg>'
};
var VL_TPLS = [
  ['M&A diligence: change of control', 'What happens to each contract if the company is bought: consent, termination rights, assignment, exclusivity.', 'Counterparty · Agreement type · Change of control · Assignment · Expiry · Liability cap · Governing law · Exclusivity', 8, 'Corporate'],
  ['Commercial contracts: key terms', 'Term, renewal, notice, liability and governing law across signed customer and supplier paper.', 'Counterparty · Expiry · Renewal · Notice to end · Liability cap · Governing law', 6, 'Commercial'],
  ['DPA review against our playbook', 'Breach notice, audits, sub-processor changes and transfers, each checked against the DPA playbook.', 'Counterparty · Breach notice · Audit rights · Sub-processor changes · Against DPA playbook', 5, 'Privacy'],
  ['Lease review', 'Expiry, breaks, rent and rent reviews across the property portfolio.', 'Landlord · Expiry · Break option · Rent · Next rent review', 5, 'Real estate'],
  ['NDA review', 'Who is bound, for how long, and what else the NDA restricts.', 'Counterparty · Mutual · Confidentiality period · Non-solicit · Governing law', 5, 'Commercial'],
  ['Supplier renewals', 'Which supplier contracts renew, when to give notice, and where prices can change.', 'Supplier · Renewal · Notice to stop · Price changes · Liability cap', 5, 'Procurement']
];
var VL_VAULTS = [['Acme Corp — MSA negotiation', 8], ['Supplier agreements 2026', 9], ['Northwind acquisition — data room', 7], ['Customer DPAs', 5], ['Employment and HR policies', 4]];

function vlInit() {
  if (VL.rows) return;
  if (VL.booting) { VL.rows = VL_BOOT_ROWS(); return; }
  var T = curT() || TABLES[0];
  VL.home = { chat: S.chatId, table: T && T.id, name: T && T.name, title: (getC(S.chatId) || {}).title };
  VL.rows = [
    { id: 'northwind', n: 'Northwind acquisition: material contracts', st: 'active', docs: 10, own: 'roger', when: '2026-11-18', fresh: 3 },
    { id: 'customer-dpas', n: 'Customer DPAs: breach notice and audits', st: 'archived', docs: 4, own: 'roger', when: '2026-11-12' },
    { id: 'ours', n: T ? T.name : 'Supplier agreements: renewal season review', st: 'active', docs: T ? liveDocs(T).length : 59, own: (T && T.owner) || 'matt', when: '2026-11-29T09:40', ours: true },
    { id: 'supplier-renewals', n: 'Supplier renewals: next two quarters', st: 'active', docs: 4, own: 'matt', when: '2026-11-06' },
    { id: 'ndas-fy26', n: 'Signed NDAs: FY26', st: 'active', docs: 5, own: 'grace', when: '2026-10-28' },
    { id: 'leases', n: 'Office leases: breaks and renewals', st: 'archived', docs: 4, own: 'matt', when: '2026-10-21' },
    { id: 'acme-turns', n: 'Acme MSA: what each turn changed', st: 'archived', docs: 3, own: 'grace', when: '2026-10-01' }
  ];
}
function VL_BOOT_ROWS() { return [
    { id: 'northwind', n: 'Northwind acquisition: material contracts', st: 'active', docs: 10, own: 'roger', when: '2026-11-18', fresh: 3 },
    { id: 'customer-dpas', n: 'Customer DPAs: breach notice and audits', st: 'archived', docs: 4, own: 'roger', when: '2026-11-12' },
    { id: 'ours', n: 'Supplier agreements: renewal season review', st: 'active', docs: 59, own: 'matt', when: '2026-11-29T09:40', ours: true },
    { id: 'supplier-renewals', n: 'Supplier renewals: next two quarters', st: 'active', docs: 4, own: 'matt', when: '2026-11-06' },
    { id: 'ndas-fy26', n: 'Signed NDAs: FY26', st: 'active', docs: 5, own: 'grace', when: '2026-10-28' },
    { id: 'leases', n: 'Office leases: breaks and renewals', st: 'archived', docs: 4, own: 'matt', when: '2026-10-21' },
    { id: 'acme-turns', n: 'Acme MSA: what each turn changed', st: 'archived', docs: 3, own: 'grace', when: '2026-10-01' }
  ]; }
var VL_MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'];
function vlWhen(w) { var d = new Date(w), t = /T/.test(w); if (t && w.slice(0, 10) === '2026-11-29') return 'Today, ' + w.slice(11, 16); return d.getDate() + ' ' + VL_MON[d.getMonth()]; }
function vlName(id) { return PEOPLE[id] ? PEOPLE[id].name : id; }
function vlList() {
  var q = VL.q.trim().toLowerCase(), ow = Object.keys(VL.own).filter(function (k) { return VL.own[k]; });
  var L = VL.rows.filter(function (r) { return (VL.st === 'all' || r.st === VL.st) && (!ow.length || ow.indexOf(r.own) >= 0) && (!q || r.n.toLowerCase().indexOf(q) >= 0); });
  var k = VL.sort.k, d = VL.sort.dir, val = function (r) { return k === 'n' ? r.n.toLowerCase() : k === 'st' ? r.st : k === 'docs' ? r.docs : k === 'own' ? vlName(r.own) : r.when; };
  return L.sort(function (a, b) { var x = val(a), y = val(b); return (x < y ? -1 : x > y ? 1 : 0) * d; });
}
function vlSt(st, only) { return '<span class="vl-st" data-st="' + st + '"><span class="vl-st-ic">' + VL_ICON[st] + '</span>' + (only ? '' : (st === 'active' ? 'Active' : 'Archived')) + '</span>'; }
function vlPage() {
  vlInit();
  var L = vlList(), ow = Object.keys(VL.own).filter(function (k) { return VL.own[k]; });
  var ownLbl = ow.length ? 'Owner: ' + vlName(ow[0]) + (ow.length > 1 ? ' +' + (ow.length - 1) : '') : 'Owner';
  var th = function (k, label, num) { var on = VL.sort.k === k; return '<button class="vl-th' + (on ? ' is-on' : '') + (num ? ' vl-th-num' : '') + '" role="columnheader" aria-sort="' + (on ? (VL.sort.dir > 0 ? 'ascending' : 'descending') : 'none') + '" data-act="vlSort" data-arg="' + k + '">' + label + '<span class="vl-th-ar" data-dir="' + (on ? VL.sort.dir : 0) + '">' + VL_ICON.sort + '</span></button>'; };
  var h = '<div class="vl"><div class="vl-pb"><header class="vl-head"><h1 class="vl-title">Review Tables</h1><button class="vl-btn vl-btn-p vl-new" data-act="vlNew" aria-haspopup="menu" aria-expanded="' + (VL.menu === 'new') + '">' + VL_ICON.plus + 'New Review Table</button></header>'
    + '<div class="vl-bar"><div class="vl-drops"><button class="vl-dd is-view" data-act="vlPop" data-arg="st" aria-haspopup="menu" aria-expanded="' + (VL.pop === 'st') + '">' + (VL.st === 'all' ? 'All Status' : VL.st === 'active' ? 'Active' : 'Archived') + '<span class="vl-dd-c">' + VL_ICON.chev + '</span></button>'
    + '<button class="vl-dd' + (ow.length ? ' is-on' : '') + '" data-act="vlPop" data-arg="own" aria-haspopup="true" aria-expanded="' + (VL.pop === 'own') + '">' + esc(ownLbl) + '<span class="vl-dd-c">' + VL_ICON.chev + '</span></button></div>'
    + '<label class="vl-find"><span class="vl-find-ic">' + VL_ICON.search + '</span><input type="search" id="vl-q" placeholder="Search review tables" aria-label="Search review tables" value="' + esc(VL.q) + '" data-in="vlQ" autocomplete="off"></label></div>'
    + '<div class="vl-table" role="table" aria-label="Review Tables"><div class="vl-tr vl-thead" role="row">' + th('n', 'Name') + th('st', 'Status') + th('docs', 'Documents', true) + th('own', 'Owner') + th('when', 'Last updated') + '<span class="vl-th vl-th-act" role="columnheader" aria-label="Actions"></span></div><div class="vl-tbody" role="rowgroup">';
  L.forEach(function (r) {
    h += '<div class="vl-tr vl-row' + (VL.newRow === r.id ? ' is-new' : '') + '" role="row" tabindex="0" data-act="vlOpen" data-arg="' + r.id + '"><span class="vl-td vl-td-name" role="cell"><span class="vl-tile" aria-hidden="true"></span><span class="vl-row-name">' + esc(r.n) + '</span>' + (r.fresh ? '<span class="vl-fresh" data-tip="New documents in the vault since the last sync">' + r.fresh + ' new</span>' : '') + '</span>'
      + '<span class="vl-td" role="cell">' + vlSt(r.st) + '</span><span class="vl-td vl-td-num" role="cell">' + r.docs + '</span>'
      + '<span class="vl-td" role="cell">' + av(r.own, 'vl-av') + '<span class="vl-owner-n">' + esc(vlName(r.own)) + '</span></span><span class="vl-td vl-td-when" role="cell">' + esc(vlWhen(r.when)) + '</span>'
      + '<span class="vl-td vl-td-act" role="cell"><button class="vl-row-more" data-act="vlMore" data-arg="' + r.id + '" aria-label="More actions" data-tip="More Actions" aria-expanded="' + (VL.menu === r.id) + '" data-stop>' + VL_ICON.more + '</button></span></div>';
  });
  h += '</div>';
  if (!L.length) h += '<div class="vl-empty">' + (VL.q.trim() ? 'Nothing matches “' + esc(VL.q.trim()) + '”.' : VL.st !== 'all' ? 'Nothing under ' + (VL.st === 'active' ? 'Active' : 'Archived') + '.' : 'No review tables yet.') + '</div>';
  h += '</div></div>' + vlPopHtml() + vlMenuHtml() + vlDlgHtml() + '</div>';
  return h;
}
function vlPopHtml() {
  if (!VL.pop) return '';
  if (VL.pop === 'st') return '<div class="vl-fpop is-one" role="dialog" aria-label="View" data-stop><div class="vl-fpop-secs">' + [['all', 'All Status'], ['active', 'Active'], ['archived', 'Archived']].map(function (o) { var on = VL.st === o[0]; return '<button class="vl-fpop-opt' + (on ? ' is-on' : '') + '" role="menuitemradio" aria-checked="' + on + '" data-act="vlSt" data-arg="' + o[0] + '"><span class="vl-fpop-box">' + VL_ICON.tick + '</span>' + (o[0] !== 'all' ? '<span class="vl-fpop-st">' + vlSt(o[0], true) + '</span>' : '') + '<span class="vl-fpop-t">' + o[1] + '</span></button>'; }).join('') + '</div></div>';
  var people = []; VL.rows.forEach(function (r) { if (people.indexOf(r.own) < 0) people.push(r.own); });
  people.sort(function (a, b) { return a === S.viewer ? -1 : b === S.viewer ? 1 : 0; });
  var n = Object.keys(VL.own).filter(function (k) { return VL.own[k]; }).length;
  return '<div class="vl-fpop is-one is-own" role="dialog" aria-label="Owner" data-stop><div class="vl-fpop-secs">' + people.map(function (p) { var on = !!VL.own[p]; return '<button class="vl-fpop-opt' + (on ? ' is-on' : '') + '" role="menuitemcheckbox" aria-checked="' + on + '" data-act="vlOwn" data-arg="' + p + '"><span class="vl-fpop-box">' + VL_ICON.tick + '</span>' + av(p, 'vl-fpop-av') + '<span class="vl-fpop-t">' + esc(vlName(p)) + (p === S.viewer ? ' (You)' : '') + '</span></button>'; }).join('') + '</div>'
    + (n ? '<div class="vl-fpop-foot"><span class="vl-fpop-on">' + n + ' selected</span><button class="vl-fclear" data-act="vlOwnClear">Clear</button></div>' : '') + '</div>';
}
function vlMenuHtml() {
  if (!VL.menu) return '';
  if (VL.menu === 'new') return '<div class="vl-menu vl-ways" role="menu" data-stop>'
    + '<button class="vl-way" role="menuitem" data-act="vlWay" data-arg="chat"><span class="vl-way-ic"><svg class="vl-quill" viewBox="0 0 48 48" aria-hidden="true"><use href="#q-paper"/></svg></span><span class="vl-way-t"><span class="vl-way-n">Start in chat</span><span class="vl-way-d">Add documents and say what you need. AI sets up the columns.</span></span></button>'
    + '<button class="vl-way" role="menuitem" data-act="vlWay" data-arg="template"><span class="vl-way-ic">' + VL_ICON.layers + '</span><span class="vl-way-t"><span class="vl-way-n">Start from a template</span><span class="vl-way-d">Use columns your team has already refined.</span></span></button>'
    + '<button class="vl-way" role="menuitem" data-act="vlWay" data-arg="vault"><span class="vl-way-ic">' + VL_ICON.vault + '</span><span class="vl-way-t"><span class="vl-way-n">Review a Vault</span><span class="vl-way-d">Ask the same questions of every document in a vault.</span></span></button></div>';
  var id = VL.menu;
  return '<div class="vl-menu vl-rowmenu" role="menu" data-for="' + id + '" data-stop>'
    + '<button class="vl-mi" role="menuitem" data-act="vlOpen" data-arg="' + id + '">' + VL_ICON.open + '<span class="vl-ml">Open</span></button>'
    + '<button class="vl-mi" role="menuitem" data-act="vlChat" data-arg="' + id + '">' + VL_ICON.chat + '<span class="vl-ml">Edit with Chat</span></button>'
    + '<button class="vl-mi" role="menuitem" data-act="vlDup" data-arg="' + id + '">' + VL_ICON.dup + '<span class="vl-ml">Duplicate</span></button><div class="vl-mrule"></div>'
    + '<button class="vl-mi danger" role="menuitem" data-act="vlDel" data-arg="' + id + '">' + VL_ICON.del + '<span class="vl-ml">Delete</span></button></div>';
}
function vlDlgHtml() {
  if (VL.dlg === 'tpl') return '<div class="vl-dim" data-act="vlDlgClose"><div class="vl-dlg" role="dialog" aria-modal="true" aria-label="Review table templates" data-stop><header class="vl-dlg-head"><h2 class="vl-dlg-t">Review table templates</h2><button class="vl-icon-btn" data-act="vlDlgClose" aria-label="Close" data-tip="Close">' + VL_ICON.close + '</button></header><div class="vl-tpls">'
    + VL_TPLS.map(function (t, i) { return '<button class="vl-tpl" data-act="vlTpl" data-arg="' + i + '"><span class="vl-tpl-ic">' + VL_ICON.layers + '</span><span class="vl-tpl-t"><span class="vl-tpl-n">' + esc(t[0]) + '</span><span class="vl-tpl-cols">' + esc(t[2]) + '</span></span><span class="vl-tpl-ct">' + t[3] + ' columns</span></button>'; }).join('') + '</div></div></div>';
  if (VL.dlg === 'vault') return '<div class="vl-dim" data-act="vlDlgClose"><div class="vl-dlg vl-src" role="dialog" aria-modal="true" aria-label="Choose a Vault" data-stop><header class="vl-dlg-head"><div><h2 class="vl-dlg-t vl-src-t">Choose a Vault</h2><span class="vl-src-where">Every agreement in it becomes a row.</span></div><button class="vl-icon-btn" data-act="vlDlgClose" aria-label="Close" data-tip="Close">' + VL_ICON.close + '</button></header><div class="vl-src-list">'
    + VL_VAULTS.map(function (v, i) { var on = VL.src === i; return '<button class="vl-src-f" role="radio" aria-checked="' + on + '" data-act="vlVaultPick" data-arg="' + i + '"><span class="vl-src-box">' + VL_ICON.tick + '</span><span class="vl-src-n">' + esc(v[0]) + '</span><span class="vl-pick-sub">' + v[1] + ' files</span></button>'; }).join('')
    + '</div><footer class="vl-src-foot"><button class="vl-btn vl-btn-q" data-act="vlDlgClose">Cancel</button><button class="vl-btn vl-btn-p" data-act="vlVaultGo"' + (VL.src == null ? ' disabled' : '') + '>Choose</button></footer></div></div>';
  return '';
}
function vlCreate() {
  var c = VL.create || {};
  return '<div class="vl vl-create"><button class="vl-back" data-act="vlBack"><span class="vl-back-ar">' + VL_ICON.back + '</span>Review Tables</button>'
    + '<div class="vl-home-head"><svg class="vl-glyph" viewBox="0 0 48 48" aria-hidden="true"><use href="#q-paper"/></svg><h1 class="vl-display">Create New Review Table</h1></div>'
    + '<div class="vl-askwrap"><div class="vl-ask' + (c.chip ? ' hasmode' : '') + '">' + (c.chip ? '<div class="vl-modebar"><span class="vl-modechip" data-act="vlChipOff" title="Remove ' + esc(c.chip.n) + '">' + (c.chip.k === 'vault' ? VL_ICON.vault : VL_ICON.layers) + esc(c.chip.n) + '</span></div>' : '')
    + '<label class="sr" for="vl-ask">Create New Review Table</label><textarea id="vl-ask" rows="2" placeholder="Add the documents, and say what you need to know from them" data-in="vlAsk" data-enter="vlGo">' + esc(c.t || '') + '</textarea>'
    + '<div class="vl-askbar"><button class="vl-iconbtn" data-act="vlWay" data-arg="vault" aria-label="Add" data-tip="Add documents">' + VL_ICON.plus + '</button><button class="vl-send" data-act="vlGo" aria-label="Send"' + ((c.t || '').trim() || c.chip ? '' : ' disabled') + '>' + VL_ICON.send + '</button></div></div></div></div>';
}

/* the page itself */
var VL_MAIN = renderMain;
renderMain = function () { if (RT4() && (VL.booting || S.page === 'tables')) return vlPage(); if (RT4() && S.page === 'tablesNew') return vlCreate(); return VL_MAIN(); };
var VL_RAIL = renderRail;
renderRail = function () {
  var h = VL_RAIL(); if (!RT4()) return h;
  var on = S.page === 'tables' || S.page === 'tablesNew' || (S.page === 'chat' && S.tableOpen && VL.rows);
  var item = '<button class="rail-item" data-act="vlNav"' + (on ? ' aria-current="page"' : '') + '>' + VL_ICON.rail + '<span class="lbl">Review Tables</span></button>';
  return h.replace(/(<button class="rail-item" data-act="nav" data-arg="vault\|Vault"[^>]*>[\s\S]*?<\/button>)/, '$1' + item);
};
function vlShut() { VL.pop = null; VL.menu = null; }
function vlPlace() {
  var anchor = VL.pop ? document.querySelector('[data-act=vlPop][data-arg="' + VL.pop + '"]') : VL.menu === 'new' ? document.querySelector('.vl-new') : VL.menu ? document.querySelector('[data-act=vlMore][data-arg="' + VL.menu + '"]') : null;
  var box = document.querySelector(VL.pop ? '.vl-fpop' : '.vl-menu'); if (!anchor || !box) return;
  var r = anchor.getBoundingClientRect(), w = box.offsetWidth;
  var left = VL.menu && VL.menu !== 'new' || VL.menu === 'new' ? r.right - w : r.left;
  box.style.top = (r.bottom + 6) + 'px'; box.style.left = Math.max(8, Math.min(innerWidth - w - 8, left)) + 'px';
}
(function () { var r0 = render; render = function () { r0.apply(this, arguments); if (RT4() && (VL.pop || VL.menu)) vlPlace(); }; })();
document.addEventListener('click', function (e) { if (!RT4() || !(VL.pop || VL.menu)) return; if (e.target.closest('.vl-fpop, .vl-menu, [data-act=vlPop], [data-act=vlMore], .vl-new')) return; vlShut(); render(); }, true);
document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && RT4() && (VL.pop || VL.menu || VL.dlg)) { vlShut(); VL.dlg = null; render(); } });
INPUT.vlQ = function (el) { VL.q = el.value; var p = el.selectionStart; render(); var i = $('#vl-q'); if (i) { i.focus(); i.setSelectionRange(p, p); } };
INPUT.vlAsk = function (el) { VL.create = VL.create || {}; VL.create.t = el.value; var b = document.querySelector('.vl-send'); if (b) b.disabled = !(el.value.trim() || VL.create.chip); };

function vlRestoreName() { var T = VL.home && getT(VL.home.table), C = VL.home && getC(VL.home.chat); if (T && VL.home.name) T.name = VL.home.name; if (C && VL.home.title) C.title = VL.home.title; }
function vlOpenRow(id, withChat) {
  if (VL.booting) return;
  var r = VL.rows.find(function (x) { return x.id === id; }); if (!r) return;
  var T = getT(VL.home.table); if (!T) return;
  vlRestoreName(); var C = getC(VL.home.chat); if (!r.ours) { T.name = r.n; if (C) C.title = r.n; } else { r.n = T.name; }
  S.page = 'chat'; S.chatId = VL.home.chat; S.tableId = T.id; S.tableOpen = true; S.panel = false; S.pop = false; S.doc = null; vlShut();
  var v = V(T); v.chatMin = !withChat; render();
}
ACTS({
  vlNav: function () { vlInit(); vlRestoreName(); S.page = 'tables'; S.tableOpen = false; S.panel = false; S.pop = false; S.doc = null; vlShut(); VL.dlg = null; render(); },
  vlSort: function (el) { var k = el.dataset.arg; if (VL.sort.k === k) VL.sort.dir = -VL.sort.dir; else VL.sort = { k: k, dir: k === 'when' ? -1 : 1 }; render(); },
  vlPop: function (el) { var k = el.dataset.arg; VL.menu = null; VL.pop = VL.pop === k ? null : k; render(); },
  vlSt: function (el) { VL.st = el.dataset.arg; VL.pop = null; render(); },
  vlOwn: function (el) { var k = el.dataset.arg; VL.own[k] = !VL.own[k]; render(); },
  vlOwnClear: function () { VL.own = {}; render(); },
  vlNew: function () { VL.pop = null; VL.menu = VL.menu === 'new' ? null : 'new'; render(); },
  vlMore: function (el) { var id = el.dataset.arg; VL.pop = null; VL.menu = VL.menu === id ? null : id; render(); },
  vlOpen: function (el) { vlOpenRow(el.dataset.arg, false); },
  vlChat: function (el) { vlOpenRow(el.dataset.arg, true); },
  vlDup: function (el) {
    var r = VL.rows.find(function (x) { return x.id === el.dataset.arg; }); if (!r) return;
    var copy = { id: 'copy-' + (uidN++), n: r.n + ' copy', st: 'active', docs: r.docs, own: S.viewer, when: '2026-11-29T' + new Date().toTimeString().slice(0, 5) };
    VL.rows.unshift(copy); VL.newRow = copy.id; vlShut(); render(); setTimeout(function () { VL.newRow = null; }, 1700);
  },
  vlDel: function (el) {
    var i = VL.rows.findIndex(function (x) { return x.id === el.dataset.arg; }); if (i < 0) return;
    var r = VL.rows.splice(i, 1)[0]; vlShut(); render();
    toast('Deleted “' + r.n + '”', function () { VL.rows.splice(i, 0, r); render(); });
  },
  vlWay: function (el) {
    var w = el.dataset.arg; vlShut();
    if (w === 'chat') { VL.create = {}; S.page = 'tablesNew'; render(); var t = $('#vl-ask'); if (t) t.focus(); return; }
    if (w === 'template') { VL.dlg = 'tpl'; render(); return; }
    VL.src = null; VL.dlg = 'vault'; render();
  },
  vlDlgClose: function (el, e) { VL.dlg = null; render(); },
  vlTpl: function (el) { var t = VL_TPLS[+el.dataset.arg]; VL.dlg = null; VL.create = { chip: { k: 'tpl', n: t[0] } }; S.page = 'tablesNew'; render(); var a = $('#vl-ask'); if (a) a.focus(); },
  vlVaultPick: function (el) { VL.src = +el.dataset.arg; render(); },
  vlVaultGo: function () { var v = VL_VAULTS[VL.src]; if (!v) return; VL.dlg = null; var keep = (VL.create && VL.create.t) || ''; VL.create = { chip: { k: 'vault', n: v[0] }, t: keep }; S.page = 'tablesNew'; render(); var a = $('#vl-ask'); if (a) a.focus(); },
  vlChipOff: function () { if (VL.create) VL.create.chip = null; render(); },
  vlBack: function () { ACT.vlNav(); },
  vlGo: function () {
    var c = VL.create || {}, t = (c.t || '').trim(); if (!t && !c.chip) return;
    var q = t || ('Set up a review table' + (c.chip ? (c.chip.k === 'vault' ? ' for every document in ' + c.chip.n : ' from the ' + c.chip.n + ' template') : '') + '.');
    VL.create = null; vlRestoreName(); ask(q);
  }
});
/* a click on the dim backdrop closes the dialog; clicks inside it do not */
var VL_DLGC = ACT.vlDlgClose; ACT.vlDlgClose = function (el) { if (el && el.classList && el.classList.contains('vl-dim') && window.event && window.event.target !== el) return; VL_DLGC(el); };
/* the rail keeps vercel's items only: New Chat, Playbooks, Templates, Intake, Vault, Review Tables */
var VL_RAIL2 = renderRail;
renderRail = function () { var h = VL_RAIL2(); if (!RT4()) return h; return h.replace(/<button class="rail-item" data-act="nav" data-arg="stub\|(Agents|Contracts|Projects)"[^>]*>[\s\S]*?<\/button>/g, ''); };

/* board 4 opens straight on the Review Tables list: the list shows from the first paint while the demo table
   is still being built behind it, then the list is re-read from the finished table (no jump, no flash of the table) */
(function () {
  if (!window.PRESET_DEMO) return;
  VL.booting = true; S.page = 'tables'; render();
  var n = 0, t = setInterval(function () {
    var T = typeof curT === 'function' && curT();
    if (++n > 3000) { clearInterval(t); VL.booting = false; return; }
    if (T && T.cols.length >= 7 && !T.colRun && !T.run.active) { clearInterval(t); VL.booting = false; VL.rows = null; ACT.vlNav(); }
  }, 20);
})();
