/* ================================================================
   Dialogs: Choose contracts, Columns, Export, Share, Exception,
   Assign, Check against playbook, Save as column set.
   One dialog at a time; Esc closes it.
 ================================================================ */
var TYPES = ['Master agreement', 'Supplier agreement', 'Services agreement', 'Supply agreement', 'Licence agreement', 'Order form', 'Customer MSA', 'Subscription agreement', 'Statement of work', 'Amendment', 'NDA', 'DPA', 'Other'];
function typeGroup(t) { var low = t.toLowerCase(); var hit = TYPES.find(function (x) { return x.toLowerCase() === low; }); return hit || (/order/.test(low) ? 'Order form' : /amend|renewal/.test(low) ? 'Amendment' : 'Other'); }
var MONTH_OPTS = (function () { var o = []; for (var y = 2025; y <= 2028; y++) for (var m = 1; m <= 12; m++) o.push(y + '-' + String(m).padStart(2, '0')); return o; })();
function monthLabel(v) { var p = v.split('-'); return MONTHS[+p[1] - 1] + ' ' + p[0]; }

/* ---------- Choose contracts ---------- */
function openPicker(o) {
  var f = { q: '', types: [], cps: [], sides: [], status: [], created: '', from: '', to: '', vaults: [] };
  var pre = null;
  if (o.mode === 'proposal') {
    var P = getC(o.chatId).msgs[o.i]; pre = P.cfg;
    if (pre.filter) Object.assign(f, JSON.parse(JSON.stringify(pre.filter)));
  }
  if (!f.cps) f.cps = []; if (f.created == null) f.created = '';
  S.pick = { o: o, f: f, excluded: {}, extra: {}, page: 1, tab: 'vault', uploads: null, openF: null, cpq: '' };
  if (pre && pre.docs.length) pre.docs.forEach(function (id) { S.pick.extra[id] = true; });
  modal('picker', null, 'wide');
}
function pickMatches() {
  var f = S.pick.f, q = f.q.toLowerCase(), T = S.pick.o.mode === 'add' || (S.pick.o.mode === 'attach' && S.pick.o.tableId) ? getT(S.pick.o.tableId) : null;
  return DOCS.filter(function (d) {
    if (d.uploaded) return false;
    if (T && T.docs.indexOf(d.id) >= 0 && !T.removed[d.id]) return false;
    if (q && d.n.toLowerCase().indexOf(q) < 0 && String(d.cp || '').toLowerCase().indexOf(q) < 0) return false;
    if (f.types.length && f.types.indexOf(typeGroup(d.t)) < 0) return false;
    if (f.sides.length && f.sides.indexOf(d.s) < 0) return false;
    if (f.cps.length && f.cps.indexOf(d.cp) < 0) return false;
    if (f.created && !createdIn(d, f.created)) return false;
    if (f.status.length && f.status.indexOf(d.status) < 0) return false;
    if (f.vaults.length && f.vaults.indexOf(d.vault) < 0) return false;
    if (f.from) { var a = f.from.split('-'); if (d.r < D(+a[0], +a[1], 1)) return false; }
    if (f.to) { var b = f.to.split('-'); if (d.r > addDays(addMonths(D(+b[0], +b[1], 1), 1), -1)) return false; }
    return true;
  });
}
function pickSelected() { var p = S.pick; return Object.keys(p.extra).filter(function (id) { return p.extra[id]; }).map(Number); }
function facet(label, key, opts) {
  var f = S.pick.f;
  return '<fieldset class="facet"><legend>' + label + '</legend>' + opts.map(function (o) { var v = o[0], on = f[key].indexOf(v) >= 0; return '<label class="fc"><input type="checkbox" data-change="facet" data-k="' + key + '" value="' + esc(v) + '"' + (on ? ' checked' : '') + '><span>' + esc(o[1]) + '</span>' + (o[2] != null ? '<span class="n tnum">' + o[2] + '</span>' : '') + '</label>'; }).join('') + '</fieldset>';
}
var CREATED_OPTS = [['', 'Any time'], ['30', 'Last 30 days'], ['90', 'Last 90 days'], ['365', 'Last 12 months'], ['old', 'More than a year ago']];
function createdAt(d) { if (!d._cr) d._cr = addDays(TODAY, -(((d.id || 1) * 37) % 540) - 1); return d._cr; }
function createdIn(d, k) { var c = createdAt(d); return k === 'old' ? c < addDays(TODAY, -365) : c >= addDays(TODAY, -(+k)); }
function pkOpts(key) {
  var src = DOCS.filter(function (d) { return !d.uploaded; }), cnt = {};
  if (key === 'types') { src.forEach(function (d) { var g = typeGroup(d.t); cnt[g] = (cnt[g] || 0) + 1; }); return TYPES.filter(function (t) { return cnt[t]; }).map(function (t) { return [t, t, cnt[t]]; }); }
  if (key === 'cps') { src.forEach(function (d) { if (d.cp) cnt[d.cp] = (cnt[d.cp] || 0) + 1; }); return Object.keys(cnt).sort().map(function (c) { return [c, c, cnt[c]]; }); }
  if (key === 'sides') return [['Buyer', 'Buyer'], ['Seller', 'Seller']];
  if (key === 'status') { src.forEach(function (d) { cnt[d.status] = (cnt[d.status] || 0) + 1; }); return STATUSES.map(function (st) { return [st, st, cnt[st] || 0]; }); }
  return [];
}
function pkFilterBtn(key, label) {
  var p = S.pick, f = p.f, open = p.openF === key, val = '', on = false;
  if (key === 'created') { on = !!f.created; if (on) val = CREATED_OPTS.find(function (o) { return o[0] === f.created; })[1]; }
  else { var a = f[key]; on = a.length > 0; if (on) { var o = pkOpts(key), first = (o.find(function (x) { return x[0] === a[0]; }) || [a[0], a[0]])[1]; val = a.length === 1 ? first : first + ' +' + (a.length - 1); } }
  var h = '<span class="pkfw"><button class="pkfb' + (on ? ' on' : '') + '" data-act="pkF" data-arg="' + key + '" aria-haspopup="true" aria-expanded="' + open + '">' + label + (on ? ': <b>' + esc(val) + '</b>' : '') + I('chevD', 'ico-12') + '</button>';
  if (open) {
    h += '<div class="pk-pop" role="dialog" aria-label="' + label + '">';
    if (key === 'created') {
      h += CREATED_OPTS.map(function (o) { return '<label class="fc"><input type="radio" name="pkcr" data-change="pkcreated" value="' + o[0] + '"' + (f.created === o[0] ? ' checked' : '') + '><span>' + o[1] + '</span></label>'; }).join('');
    } else {
      var opts = pkOpts(key);
      if (key === 'cps') {
        h += '<div class="pb-find pk-pq">' + I('search', 'ico-14') + '<input id="pk-cpq" placeholder="Find a counterparty" value="' + esc(p.cpq) + '" data-in="pkcpq"></div>';
        var q = p.cpq.toLowerCase(); if (q) opts = opts.filter(function (o) { return o[1].toLowerCase().indexOf(q) >= 0; });
      }
      h += '<div class="pk-pl">' + (opts.length ? opts.map(function (o) { var v = o[0], c = f[key].indexOf(v) >= 0; return '<label class="fc"><input type="checkbox" data-change="facet" data-k="' + key + '" value="' + esc(v) + '"' + (c ? ' checked' : '') + '><span>' + esc(o[1]) + '</span>' + (o[2] != null ? '<span class="n tnum">' + o[2] + '</span>' : '') + '</label>'; }).join('') : '<div class="s" style="padding:6px 2px">No matches</div>') + '</div>';
      if (f[key].length) h += '<button class="link pk-pc" data-act="pkFClear" data-arg="' + key + '">Clear</button>';
    }
    h += '</div>';
  }
  return h + '</span>';
}
function cpIni(n) { var w = n.replace(/[^A-Za-z ]/g, '').split(' ').filter(Boolean); return ((w[0] || '')[0] + ((w[1] || '')[0] || '')).toUpperCase(); }
function cpTint(n) { var h = 0; for (var i = 0; i < n.length; i++) h = (h * 31 + n.charCodeAt(i)) % 997; return h % 6; }
var PK_ST = {
  'Draft': ['#9A968E', '<circle cx="8" cy="8" r="5.9" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="2.2 2"/>'],
  'Out for signature': ['#C28A1E', '<circle cx="8" cy="8" r="5.9" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 4.6a3.4 3.4 0 0 1 0 6.8z" fill="currentColor"/>'],
  'Executed': ['#3A8457', '<circle cx="8" cy="8" r="6.6" fill="currentColor"/><path d="M5.4 8.2l1.8 1.8 3.4-3.6" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>'],
  'Expired': ['#B5B0A7', '<circle cx="8" cy="8" r="5.9" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M5.6 8h4.8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>'],
  'Terminated': ['#B5B0A7', '<circle cx="8" cy="8" r="5.9" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M4 12L12 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>']
};
function pkSt(st) { var x = PK_ST[st] || PK_ST.Expired; return '<span class="pk-st' + (st === 'Expired' || st === 'Terminated' ? ' old' : '') + '"><svg viewBox="0 0 16 16" style="color:' + x[0] + '" aria-hidden="true">' + x[1] + '</svg>' + esc(st) + '</span>'; }
var PK_COLS = [['n', 'Document'], ['t', 'Type'], ['cp', 'Counterparty'], ['status', 'Status'], ['cr', 'Created at']];
function pkHeads() {
  var so = S.pick.sort;
  return PK_COLS.map(function (c) { var on = so && so.k === c[0]; return '<span role="columnheader" aria-sort="' + (on ? (so.dir > 0 ? 'ascending' : 'descending') : 'none') + '"><button class="pk-sb' + (on ? ' on' : '') + '" data-act="pkSort" data-arg="' + c[0] + '">' + c[1] + (on ? I(so.dir > 0 ? 'chevU' : 'chevD', 'ico-12') : '') + '</button></span>'; }).join('');
}
function pkSorted(a) {
  var so = S.pick.sort; if (!so) return a;
  var key = function (d) { return so.k === 'cr' ? +createdAt(d) : so.k === 'status' ? STATUSES.indexOf(d.status) : String(d[so.k] || '').toLowerCase(); };
  return a.slice().sort(function (x, y) { var p = key(x), q = key(y); return (p < q ? -1 : p > q ? 1 : 0) * so.dir; });
}
ACT.pkSort = function (el) { var p = S.pick, k = el.dataset.arg, s0 = p.sort; p.sort = !s0 || s0.k !== k ? { k: k, dir: 1 } : s0.dir > 0 ? { k: k, dir: -1 } : null; p.page = 1; render(); };
MODALS.picker = function () {
  var p = S.pick, f = p.f, add = p.o.mode === 'add', T = add ? getT(p.o.tableId) : null;
  var rail = p.o.mode !== 'proposal' && p.o.mode !== 'attach', attach = p.o.mode === 'attach';
  var h = '<div class="dlg-h"><div><h3 id="dlg-t">' + (attach ? 'Add from Vault' : rail || add ? 'Add files' : 'Choose contracts') + '</h3><p>' + (attach && p.o.tableId ? 'Tick the documents to add. Each one becomes a row, read for every column.' : attach ? 'Tick the documents to attach. Filter by type, counterparty or status.' : add ? 'New rows are read straight away for every column in the table.' : rail ? 'Each document becomes a row in your review table.' : 'Pick the contracts to review. Each one becomes a row in the table.') + '</p></div><button class="ib" data-act="closeModal" aria-label="Close">' + I('x') + '</button></div>';
  var vh = '';
  var all = pkSorted(pickMatches()), sel = pickSelected(), n = sel.length, base = add ? liveDocs(T).length : 0, total = base + n, over = total > MAX_DOCS;
  var cnt = {}; DOCS.forEach(function (d) { if (!d.uploaded) { var g = typeGroup(d.t); cnt[g] = (cnt[g] || 0) + 1; } });
  var anyF = f.q || f.types.length || f.cps.length || f.sides.length || f.created || f.from || f.to || (f.status.length && !(f.status.length === 1 && f.status[0] === 'Executed' && !add));
  vh += '<div class="pk"><div class="pk-tb" role="toolbar" aria-label="Filters">' + pkFilterBtn('types', 'Type') + pkFilterBtn('cps', 'Counterparty') + pkFilterBtn('status', 'Status') + pkFilterBtn('created', 'Created at')
    + (f.from || f.to ? '<button class="pkfb on" data-act="pkRenewClear" title="Remove this filter">Renews: <b>' + (f.from ? monthLabel(f.from) : 'any time') + ' – ' + (f.to ? monthLabel(f.to) : 'any time') + '</b>' + I('x', 'ico-12') + '</button>' : '')
    + (anyF ? '<button class="link pk-clr" data-act="pkClear">Clear</button>' : '') + '<label class="sr" for="pk-q">Search contracts</label><div class="pb-find pk-s">' + I('search', 'ico-14') + '<input id="pk-q" placeholder="Search contracts" value="' + esc(S.pick.f.q) + '" data-in="pkq"></div></div><div class="pk-l">';
  if (!all.length) vh += '<div class="g-empty">' + (add && !f.q && !f.types.length && !f.sides.length && !f.cps.length && !f.created && !f.from && !f.to && !f.vaults.length ? 'Search or filter to find contracts to add.' : 'No contracts match these filters. Clear a filter to see more.') + '</div>';
  else {
    /* every match is listed, and the header box selects every match (10 Nov: no "on screen" line, no paging) */
    var shown = all;
    var allOn = shown.length && shown.every(function (d) { return p.extra[d.id]; }), someOn = !allOn && shown.some(function (d) { return p.extra[d.id]; });
    vh += '<div class="pk-t" data-keep="pk"><div class="pkg" role="table" aria-label="Contracts"><div class="pkg-tr pkg-th" role="row"><span role="columnheader"><button class="chk" role="checkbox" aria-checked="' + (allOn ? 'true' : someOn ? 'mixed' : 'false') + '" data-act="pkAll" aria-label="Select all ' + nf(shown.length) + ' matches">' + (allOn ? I('check', 'ico-12') : someOn ? I('minus', 'ico-12') : '') + '</button></span>' + pkHeads() + '</div><div class="pkg-tb">';
    shown.forEach(function (d) {
      var on = !!p.extra[d.id];
      vh += '<div class="pkg-tr pkg-row' + (on ? ' on' : '') + '" role="row" data-act="pkRow" data-arg="' + d.id + '"><span role="cell"><button class="chk" role="checkbox" aria-checked="' + on + '" data-act="pkRow" data-arg="' + d.id + '" aria-label="Include ' + esc(d.n) + '">' + (on ? I('check', 'ico-12') : '') + '</button></span><span role="cell" class="pk-n" title="' + esc(d.n) + '">' + esc(d.n) + '</span><span role="cell" title="' + esc(d.t) + '">' + esc(d.t) + '</span><span role="cell" class="pk-cp" title="' + esc(d.cp || '') + '">' + (d.cp ? '<span class="cp-av" data-tint="' + cpTint(d.cp) + '" aria-hidden="true">' + esc(cpIni(d.cp)) + '</span><span class="el">' + esc(d.cp) + '</span>' : '—') + '</span><span role="cell">' + pkSt(d.status) + '</span><span role="cell" class="tnum">' + fmt(createdAt(d)) + '</span></div>';
    });
    vh += '</div></div></div>';
  }
  vh += '</div></div>';
  var up = (p.uploads || []).filter(function (x) { return !(x.kind === 'dup' && x.skip !== false); }).length, nAll = n + up;
  if (!rail) { h += vh + '<div class="f"><span class="grow"></span><button class="btn" data-act="closeModal">Cancel</button><button class="btn btn-p" data-act="pkUse"' + (n && !over ? '' : ' disabled') + '>' + (attach && p.o.tableId ? (n ? 'Add ' + pl(n, 'row') : 'Add rows') : attach ? (n ? 'Attach ' + n.toLocaleString('en-GB') + ' document' + (n === 1 ? '' : 's') : 'Attach documents') : 'Use ' + n.toLocaleString('en-GB') + ' contract' + (n === 1 ? '' : 's')) + '</button></div>'; return h; }
  var SRC = [['vault', 'Vault', 'grid'], ['upload', 'Upload', 'upload'], ['sp', 'SharePoint', 'file'], ['gd', 'Google Drive', 'file']];
  h += '<div class="pkr"><nav class="pk-src" aria-label="Where the documents are">' + SRC.map(function (x) { return '<button class="pks' + (p.tab === x[0] ? ' on' : '') + '" data-act="pickTab" data-arg="' + x[0] + '"' + (p.tab === x[0] ? ' aria-current="true"' : '') + '>' + I(x[2], 'ico-14') + '<span>' + x[1] + '</span></button>'; }).join('') + '</nav><div class="pk-main">' + (p.tab === 'upload' ? uploadPane(true) : p.tab === 'sp' || p.tab === 'gd' ? cloudPane(p.tab) : vh) + '</div></div>';
  h += '<div class="f"><span class="pk-n">' + (nAll ? nAll.toLocaleString('en-GB') + ' selected' : 'Nothing selected yet') + '</span><span class="grow"></span><button class="btn" data-act="closeModal">Cancel</button><button class="btn btn-p" data-act="pkUse"' + (nAll && !over ? '' : ' disabled') + '>' + (nAll ? 'Add ' + nAll.toLocaleString('en-GB') + ' file' + (nAll === 1 ? '' : 's') : 'Add files') + '</button></div>';
  return h;
};
/* SharePoint and Google Drive: connect once, then pick folders */
var CONN = { sp: false, gd: false };
function cloudFolders(src) {
  var by = function (fn, n) { return DOCS.filter(function (d) { return !d.uploaded && fn(d); }).slice(0, n || 9999).map(function (d) { return d.id; }); };
  if (src === 'sp') return [
    { n: 'Legal › Contracts › Suppliers', ids: by(function (d) { return d.s === 'Buyer' && d.t !== 'NDA' && d.t !== 'DPA' && d.status === 'Executed'; }, 140) },
    { n: 'Legal › Contracts › Customers', ids: by(function (d) { return d.s === 'Seller' && d.t !== 'NDA' && d.t !== 'DPA' && d.status === 'Executed'; }, 110) },
    { n: 'Legal › NDAs', ids: by(function (d) { return d.t === 'NDA'; }) },
    { n: 'Legal › Data protection', ids: by(function (d) { return d.t === 'DPA'; }) }];
  return [
    { n: 'Shared drives › Commercial › Renewals 2027', ids: renewalCfg().docs.slice() },
    { n: 'Shared drives › Procurement › New suppliers', ids: by(function (d) { return d.s === 'Buyer' && d.status !== 'Executed'; }, 24) },
    { n: 'My Drive › Imports', ids: by(function (d) { return d.t === 'Order form'; }, 12) }];
}
function cloudPane(src) {
  var name = src === 'sp' ? 'SharePoint' : 'Google Drive', p = S.pick;
  if (!CONN[src]) return '<div class="cl-c"><span class="cl-ic">' + I('file', 'ico-20') + '</span><b>Connect ' + name + '</b><span>Sign in once to pick folders and files. Clavia reads copies; the originals stay in ' + name + '.</span><button class="btn btn-p btn-sm" data-act="cloudConnect" data-arg="' + src + '">Connect ' + name + '</button></div>';
  return '<div class="cl"><div class="cl-h">' + name + ' · folders</div>' + cloudFolders(src).map(function (f, i) {
    var on = f.ids.length && f.ids.every(function (id) { return p.extra[id]; }), some = !on && f.ids.some(function (id) { return p.extra[id]; });
    return '<div class="cl-r' + (on ? ' on' : '') + '" data-act="cloudPick" data-arg="' + src + '|' + i + '"><button class="chk" role="checkbox" aria-checked="' + (on ? 'true' : some ? 'mixed' : 'false') + '" data-act="cloudPick" data-arg="' + src + '|' + i + '" aria-label="Include ' + esc(f.n) + '">' + (on ? I('check', 'ico-12') : some ? I('minus', 'ico-12') : '') + '</button><span class="cl-fi">' + I('grid', 'ico-14') + '</span><span class="cl-n">' + esc(f.n) + '</span><span class="cl-k">' + f.ids.length + ' files</span></div>';
  }).join('') + '<p class="cl-note">Copies are read. The originals stay in ' + name + '.</p></div>';
}
function uploadPane(bare) {
  var p = S.pick, u = p.uploads;
  var h = '<div class="up">';
  if (!u) {
    h += '<label class="drop" for="up-in">' + I('upload', 'ico-20') + '<b>Drop files here, or choose files</b><span>PDF and Word files. Scanned images without text cannot be read.</span><input id="up-in" type="file" multiple accept=".pdf,.doc,.docx,.tif,.tiff,.png,.jpg" data-change="upFiles" class="sr"></label>'
      + '<div class="up-or">No files to hand? <button class="link" data-act="upSample">Use three sample files</button></div>';
  } else {
    var T = p.o.mode === 'add' ? getT(p.o.tableId) : null;
    h += '<div class="up-list" role="list">' + u.map(function (x, i) {
      var tag = x.kind === 'dup' ? '<span class="st st-tc">' + STATE.tc.svg + 'Already in ' + (T ? 'this table' : 'Vault') + '</span>' : x.kind === 'bad' ? '<span class="st st-ur">' + STATE.ur.svg + 'Cannot be read: scanned image, no text</span>' : '<span class="st st-v">' + STATE.v.svg + 'Ready to read</span>';
      var choice = x.kind === 'dup' ? '<select class="dv-sel" data-change="upDup" data-i="' + i + '" aria-label="What to do with this duplicate"><option value="skip"' + (x.skip !== false ? ' selected' : '') + '>Skip it</option><option value="add"' + (x.skip === false ? ' selected' : '') + '>Add anyway</option></select>' : x.kind === 'bad' ? '<button class="btn btn-sm" data-act="upBetter" data-arg="' + i + '">Upload a better copy</button>' : '';
      return '<div class="up-r" role="listitem"><span class="tile"><b>' + esc(x.name.split('.').pop().toUpperCase().slice(0, 4)) + '</b></span><div class="grow"><div class="pk-n">' + esc(x.name) + '</div>' + tag + '</div>' + choice + '</div>';
    }).join('') + '</div>';
    var dups = u.filter(function (x) { return x.kind === 'dup'; }).length, bad = u.filter(function (x) { return x.kind === 'bad'; }).length;
    if (dups || bad) h += '<p class="up-sum">' + (dups ? dups + ' duplicate found. ' : '') + (bad ? bad + ' file can’t be read; it joins the table marked Unreadable until you upload a better copy.' : '') + '</p>';
  }
  var n = u ? u.filter(function (x) { return !(x.kind === 'dup' && x.skip !== false); }).length : 0;
  if (bare) return h + '</div>';
  return h + '</div><div class="f"><button class="btn btn-g" data-act="pickTab" data-arg="vault">Choose from Vault instead</button><span class="grow"></span><button class="btn" data-act="closeModal">Cancel</button><button class="btn btn-p" data-act="upUse"' + (n ? '' : ' disabled') + '>Add ' + n + ' file' + (n === 1 ? '' : 's') + '</button></div>';
}
INPUT.pkq = function (el) { S.pick.f.q = el.value; S.pick.page = 1; var pos = el.selectionStart; render(); var i = $('#pk-q'); if (i) { i.focus(); i.setSelectionRange(pos, pos); } };
CHANGE.pkcreated = function (el) { S.pick.f.created = el.value; S.pick.page = 1; S.pick.openF = null; render(); };
INPUT.pkcpq = function (el) { S.pick.cpq = el.value; var pos = el.selectionStart; render(); var i = $('#pk-cpq'); if (i) { i.focus(); i.setSelectionRange(pos, pos); } };
CHANGE.pkfrom = function (el) { S.pick.f.from = el.value; render(); };
CHANGE.pkto = function (el) { S.pick.f.to = el.value; render(); };
CHANGE.facet = function (el) { var a = S.pick.f[el.dataset.k], i = a.indexOf(el.value); if (el.checked && i < 0) a.push(el.value); if (!el.checked && i >= 0) a.splice(i, 1); S.pick.page = 1; render(); };
CHANGE.upDup = function (el) { S.pick.uploads[+el.dataset.i].skip = el.value === 'skip'; render(); };
CHANGE.upFiles = function (el) {
  var files = Array.prototype.slice.call(el.files || []);
  S.pick.uploads = files.map(function (f) {
    var low = f.name.toLowerCase(), dup = DOCS.find(function (d) { return d.file.toLowerCase() === low || d.n.toLowerCase() + '.pdf' === low; });
    return { name: f.name, kind: /\.(tif|tiff|png|jpg|jpeg)$/.test(low) ? 'bad' : dup ? 'dup' : 'new', of: dup ? dup.id : null };
  });
  render();
};
function makeUploadDoc(name, bad) {
  var pool = DOCS.filter(function (d) { return d.status === 'Executed' && !d.uploaded && d.t !== 'NDA' && d.t !== 'DPA'; }), base = pool[hash(name) % pool.length];
  var cp = name.split(' – ')[0].replace(/\.[a-z]+$/i, '').slice(0, 40), id = DOCS.length;
  var d = Object.assign({}, base, { id: id, n: name.replace(/\.[a-z]+$/i, ''), cp: cp, file: name, uploaded: true, unreadable: !!bad, vault: 'sup', status: 'Executed', _doc: null, _heads: null, two: null });
  d.start = addMonths(d.r, -d.tm); d.dead = d.a && d.nd ? addDays(d.r, -d.nd) : null;
  DOCS.push(d); return d;
}
ACTS({
  pickTab: function (el) { S.pick.tab = el.dataset.arg; render(); },
  cloudConnect: function (el) { CONN[el.dataset.arg] = true; render(); toast((el.dataset.arg === 'sp' ? 'SharePoint' : 'Google Drive') + ' connected.'); },
  cloudPick: function (el) { var a = el.dataset.arg.split('|'), f = cloudFolders(a[0])[+a[1]], p = S.pick, on = f.ids.every(function (id) { return p.extra[id]; }); f.ids.forEach(function (id) { if (on) delete p.extra[id]; else p.extra[id] = true; }); render(); },
  pkF: function (el) { var p = S.pick, k = el.dataset.arg; p.openF = p.openF === k ? null : k; p.cpq = ''; render(); var i = $('#pk-cpq'); if (i) i.focus(); },
  pkFClear: function (el) { S.pick.f[el.dataset.arg] = []; S.pick.page = 1; render(); },
  pkRenewClear: function () { S.pick.f.from = ''; S.pick.f.to = ''; S.pick.page = 1; render(); },
  pkClear: function () { var f = S.pick.f; f.q = ''; f.types = []; f.cps = []; f.created = ''; S.pick.openF = null; f.sides = []; f.status = []; f.from = ''; f.to = ''; f.vaults = []; S.pick.excluded = {}; render(); },
  pkAll: function () { var p = S.pick, shown = pickMatches(), allOn = shown.length && shown.every(function (d) { return p.extra[d.id]; }); shown.forEach(function (d) { if (allOn) delete p.extra[d.id]; else p.extra[d.id] = true; }); render(); },
  pkAllMatches: function () { var p = S.pick; pickMatches().forEach(function (d) { p.extra[d.id] = true; }); render(); },
  pkRow: function (el) { var p = S.pick, id = +el.dataset.arg; if (p.extra[id]) delete p.extra[id]; else p.extra[id] = true; render(); },
  pkMore: function () { S.pick.page++; render(); },
  pkQuick: function (el) { var f = S.pick.f, a = el.dataset.arg; if (a === '2027') { f.from = '2027-01'; f.to = '2027-12'; } else f.sides = [a]; render(); },
  pkUse: function () {
    var p = S.pick, ids = pickSelected();
    if (p.o.mode === 'attach') { S.modal = null; p.o.cb(ids, 'vault'); render(); return; }
    if (p.o.mode === 'add' || p.o.mode === 'new') {
      (p.uploads || []).filter(function (x) { return !(x.kind === 'dup' && x.skip !== false); }).forEach(function (x) { var id = x.kind === 'dup' ? x.of : makeUploadDoc(x.name, x.kind === 'bad').id; if (ids.indexOf(id) < 0) ids.push(id); });
    }
    if (p.o.mode === 'add') { var T = getT(p.o.tableId); addRows(T, ids); closeModal(); return; }
    if (p.o.mode === 'new') {
      /* from the + menu there may be no chat yet: it starts with the documents */
      var Cn = p.o.chatId ? getC(p.o.chatId) : newChat(S.viewer, 'New review table'), mn = p.o.i >= 0 ? Cn.msgs[p.o.i] : {};
      S.modal = null; var Tn = createFromPicker(Cn, mn, ids); if (Cn.title === 'New review table') Cn.title = Tn.name; render(); return;
    }
    var C = getC(p.o.chatId), P = C.msgs[p.o.i], f = p.f, desc = [];
    if (f.from || f.to) desc.push('renews ' + (f.from ? monthLabel(f.from) : 'any time') + ' – ' + (f.to ? monthLabel(f.to) : 'any time'));
    if (f.sides.length) desc.push('our side ' + f.sides.join(' or '));
    if (f.types.length) desc.push(f.types.join(', '));
    if (f.cps.length) desc.push(f.cps.length > 2 ? f.cps.length + ' counterparties' : f.cps.join(', '));
    if (f.created) desc.push('created ' + CREATED_OPTS.find(function (o) { return o[0] === f.created; })[1].toLowerCase());
    if (f.vaults.length) desc.push(f.vaults.map(function (v) { return VAULTS.find(function (x) { return x.id === v; }).name; }).join(', '));
    if (f.q) desc.push('“' + f.q + '”');
    P.cfg.docs = ids; P.cfg.filter = JSON.parse(JSON.stringify(f)); P.cfg.filterDesc = 'Contracts' + (desc.length ? ' · ' + desc.join(' · ') : ' · everything');
    if (P.cfg.name === 'New review table' && ids.length) P.cfg.name = f.from && f.to ? 'Renewals ' + monthLabel(f.from).split(' ')[0] + '–' + monthLabel(f.to) : f.sides.length === 1 ? (f.sides[0] === 'Buyer' ? 'Supplier' : 'Customer') + ' contracts' : 'Contracts review';
    closeModal();
  },
  upSample: function () { S.pick.uploads = SAMPLE_UPLOADS.map(function (x) { return Object.assign({}, x); }); render(); },
  upBetter: function (el) { var x = S.pick.uploads[+el.dataset.arg]; x.name = x.name.replace(' (scan).tif', '.pdf').replace(/\.(tif|tiff|png|jpg)$/i, '.pdf'); x.kind = 'new'; render(); toast('Better copy added: ' + x.name); },
  upUse: function () {
    var p = S.pick, keep = p.uploads.filter(function (x) { return !(x.kind === 'dup' && x.skip !== false); });
    var ids = keep.map(function (x) { return x.kind === 'dup' ? x.of : makeUploadDoc(x.name, x.kind === 'bad').id; });
    if (p.o.mode === 'add') { addRows(getT(p.o.tableId), ids); closeModal(); return; }
    var P = getC(p.o.chatId).msgs[p.o.i]; P.cfg.docs = ids; P.cfg.filter = null; P.cfg.filterDesc = 'Uploaded · ' + ids.length + ' files'; if (P.cfg.name === 'New review table') P.cfg.name = 'Uploaded contracts';
    closeModal(); toast(ids.length + ' files added.');
  }
});
function addRows(T, ids) {
  ids = ids.filter(function (id) { return T.docs.indexOf(id) < 0 || T.removed[id]; });
  if (liveDocs(T).length + ids.length > MAX_DOCS) { toast('That would take the table over ' + MAX_DOCS.toLocaleString('en-GB') + ' contracts.'); return; }
  if (!ids.length) { toast('Those documents are already in the table.'); return; }
  ids.forEach(function (id) { if (T.removed[id]) delete T.removed[id]; else T.docs.push(id); if (!T.cells[id]) T.cells[id] = {}; });
  var done = function () { toast(pl(ids.length, 'row') + ' added and read.'); };
  if (!readUnread(getC(T.chatId), T, T.cols.filter(function (k) { return k !== 'pb'; }), done)) done();
  render();
}

/* ---------- Columns: left, what the table asks; right, what you can add ---------- */
if (COLDEF.side && !COLDEF.side.options) COLDEF.side.options = ['Buyer', 'Seller'];
var TYPE_GLYPH = { 'Free text': 'Aa', 'Date': 'cal', 'Number': '#', 'Money': '$', 'Pick list': 'list', 'Clause text': '§', 'Calculated': 'ƒ' };
var TYPE_HINT = { 'Free text': 'A short answer in words', 'Date': 'A date that sorts properly', 'Number': 'A number, such as days', 'Money': 'An amount that adds up', 'Pick list': 'One of a few set answers', 'Clause text': 'The clause wording itself', 'Calculated': 'Worked out from other columns' };
function ctype(t) { var g = TYPE_GLYPH[t] || 'Aa'; return '<span class="ctype" title="' + esc(t) + '" aria-hidden="true">' + (g === 'cal' ? I('calendar', 'ico-12') : g === 'list' ? I('rows', 'ico-12') : esc(g)) + '</span>'; }
function blankDraft() { return { name: '', q: '', type: 'Free text', nf: 'nic', always: false }; }
function openCols(o) {
  var work = [], custom = {}, pb = false, base = [];
  if (o.mode === 'proposal') { var P = getC(o.chatId).msgs[o.i]; work = P.cfg.cols.slice(); custom = Object.assign({}, P.cfg.custom || {}); pb = !!P.cfg.pb; }
  else if (o.tableId) { var T = getT(o.tableId); work = T.cols.filter(function (k) { return k !== 'pb'; }); custom = Object.assign({}, T.custom); }
  if (o.mode === 'edit') { var Te = getT(o.tableId), d = colDef(Te, o.key); S.cols = { o: o, draft: { name: d.name, q: d.q, type: d.type, options: (d.options || []).slice(), nf: 'nic', always: !!d.always, pb: pbOn(Te, o.key) }, more: false }; modal('editCol', null, 'mid colf'); return; }
  S.cols = { o: o, work: work, base: base, custom: custom, pb: pb, q: '', drafts: null, form: false, view: 'build', orig: work.slice(), origDef: {}, rows: work.length ? [] : [blankDraft()], draft: blankDraft(), more: false, preview: false, setName: null, added: {} };
  work.forEach(function (k) { var d = (custom[k] || COLDEF[k]); S.cols.origDef[k] = { q: d.q, type: d.type, options: (d.options || []).join('|') }; });
  if (o.mode === 'proposal' && P.cfg.set) { var ps = COLSETS.find(function (x) { return x.name === P.cfg.set; }); if (ps) S.cols.added[ps.id] = true; }
  modal('cols', null, 'cols2');
}
function setUsable(s) { return s.status === 'Approved' || s.owner === S.viewer; }
function cdef(k) { return S.cols.custom[k] || COLDEF[k]; }
function isOff(k) { var c = S.cols; return !!(c.off && c.off[k]); }
function workOn() { return S.cols.work.filter(function (k) { return !isOff(k); }); }
function inTable(k) { var c = S.cols; return (c.work.indexOf(k) >= 0 && !isOff(k)) || c.base.indexOf(k) >= 0; }
function colCard(k) {
  var d = cdef(k), on = inTable(k);
  return '<div class="ccard' + (on ? ' on' : '') + '">' + ctype(d.type) + '<div class="cc-b"><div class="cc-n">' + esc(d.name) + '</div><div class="cc-q">' + esc(d.q) + '</div></div>'
    + (on ? '<span class="cc-added">' + I('check', 'ico-12') + 'Added</span>' : '<button class="btn btn-sm cc-add" data-act="colAddLib" data-arg="' + k + '" aria-label="Add ' + esc(d.name) + '">' + I('plus', 'ico-12') + 'Add</button>') + '</div>';
}
MODALS.cols = function () {
  var c = S.cols, o = c.o, prop = o.mode === 'proposal';
  var h = '<div class="dlg-h"><div><h3 id="dlg-t">Column manager</h3><p>Each column is a question Clavia asks of every contract.</p></div><button class="ib" data-act="closeModal" aria-label="Close">' + I('x') + '</button></div>';
  /* one section: the builder lists every column; drag a row by its handle to reorder */
  h += '<div class="c2 one">';
  h += '<section class="c2-r" data-keep="c2r">' + (c.view === 'sets' ? setsView() : builderView()) + '</section></div>';
  var n = (prop ? workOn() : workOn().filter(function (k) { return c.orig.indexOf(k) < 0; })).length + c.rows.filter(rowReady).length, can = prop || n > 0;
  h += '<div class="f"><span class="grow"></span><button class="btn" data-act="closeModal">Cancel</button><button class="btn btn-p" id="cf-done" data-act="cfDone"' + (can ? '' : ' disabled') + '>' + cfLabel(n, prop) + '</button></div>';
  return h;
};
function leftInner() {
  var c = S.cols, prop = c.o.mode === 'proposal';
  var list = c.base.map(function (k) { return { k: k, old: true }; }).concat(workOn().map(function (k) { return { k: k }; }));
  c.rows.forEach(function (d, i) { if (rowReady(d)) list.push({ r: i }); });
  var h = '<div class="c2-lh"><span>In this table</span><span class="n tnum">' + list.length + '</span></div><div class="c2-list">';
  if (!list.length) h += '<div class="c2-empty">' + I('colAdd', 'ico-20') + '<b>No columns yet</b></div>';
  list.forEach(function (x) {
    if (x.r != null) {
      var p = c.rows[x.r];
      h += '<div class="c2-row new pend" data-r="' + x.r + '"><span class="c2-grip" aria-hidden="true"></span><button class="c2-hit" data-act="rowFocus" data-arg="' + x.r + '" aria-label="Edit ' + esc(rowName(p)) + '">' + ctype(p.type) + '<span class="cc-b"><span class="cc-n"><span class="nm-t' + (p.name.trim() ? '' : ' auto') + '">' + esc(rowName(p)) + '</span>' + (prop ? '' : ' <span class="newtag">New</span>') + '</span></span></button>'
        + '<button class="ib" data-act="cbTick" data-arg="' + x.r + '" aria-label="Remove ' + esc(p.name) + '" data-tip="Remove">' + I('x', 'ico-14') + '</button></div>';
      return;
    }
    var d = cdef(x.k);
    h += '<div class="c2-row' + (x.old ? ' old' : ' new') + '" data-k="' + x.k + '"' + '' + '>' + (x.old ? ctype(d.type) + '<div class="cc-b"><div class="cc-n">' + esc(d.name) + '</div></div>'
      : '<span class="c2-grip" aria-hidden="true"></span><button class="c2-hit" data-act="colFocus" data-arg="' + x.k + '" aria-label="Edit ' + esc(d.name) + '">' + ctype(d.type) + '<span class="cc-b"><span class="cc-n"><span class="nm-t">' + esc(d.name) + '</span>' + (prop || c.orig.indexOf(x.k) >= 0 ? '' : ' <span class="newtag">New</span>') + '</span></span></button>'
        + '<button class="ib" data-act="workTick" data-arg="' + x.k + '" aria-label="Remove ' + esc(d.name) + '" data-tip="Remove">' + I('x', 'ico-14') + '</button>') + '</div>';
  });
  return h + '</div>';
}
function refreshLeft() { var l = $('.c2-l'); if (l) morph(l, leftInner()); }
function typeSel(id, val, attrs) { return '<select class="dv-sel" id="' + id + '" ' + attrs + '>' + Object.keys(TYPE_GLYPH).filter(function (t) { return t !== 'Calculated'; }).map(function (t) { return '<option value="' + t + '"' + (val === t ? ' selected' : '') + '>' + t + '</option>'; }).join('') + '</select>'; }
function optChips(d, tag) {
  var o = d.options || [];
  return '<div class="cb-ob" role="group" aria-label="Answer options">' + o.map(function (x, j) { return '<span class="cb-o">' + esc(x) + '<button class="cb-ox" data-act="optDel" data-arg="' + tag + '" data-j="' + j + '" aria-label="Remove option ' + esc(x) + '">' + I('x', 'ico-12') + '</button></span>'; }).join('')
    + '<input class="cb-oi" placeholder="' + (o.length ? 'Add option' : 'Type an option, then Enter') + '" aria-label="Add an answer option" data-enter="optAdd" data-arg="' + tag + '" autocomplete="off"></div>';
}
INPUT.optText = function (el) { var x = optTarget(el.dataset.arg); if (!x) return; var o = el.value.split(',').map(function (v) { return v.trim(); }).filter(function (v, i, a) { return v && a.indexOf(v) === i; }); if (x.k) setCol(x.k, { options: o }); else x.d.options = o; };
/* playbook check per column: a manual on/off flag toggle */
function cbPbOn(k) { var d = cdef(k); if (d.pb != null) return !!d.pb; var T = S.cols.o.tableId && getT(S.cols.o.tableId); return T ? pbOn(T, k) : false; }
function pbToggle(on, act, attrs, name) { return ''; /* no playbook switch per column */ return '<span class="cb-pb"><button class="pbt' + (on ? ' on' : '') + '" role="switch" aria-checked="' + on + '" data-act="' + act + '" ' + attrs + ' aria-label="Check ' + esc(name) + ' against playbook" data-tip="' + (on ? 'Checked against playbook' : 'Not checked against playbook') + '">' + FLAG + '</button></span>'; }
function builderView() {
  var c = S.cols;
  if (!c.rows.length && !c.work.some(function (k) { return c.orig.indexOf(k) < 0; })) c.rows = [blankDraft()];
  var pend = c.rows.length + c.work.filter(function (k) { return c.orig.indexOf(k) < 0; }).length, freshW = c.work.filter(function (k) { return c.orig.indexOf(k) < 0; }), allOn = pend && c.rows.every(function (d) { return d.on !== false; }) && freshW.every(function (k) { return !isOff(k); }), someOn = c.rows.some(function (d) { return d.on !== false; }) || freshW.some(function (k) { return !isOff(k); });
  var h = '<div class="cb"><div class="cb-ph">' + I('sparkle', 'ico-14') + 'Ask Clavia for column suggestions based on a prompt</div><div class="cb-p"><label class="sr" for="cb-desc">Describe the columns you need</label><textarea id="cb-desc" rows="2" data-enter="cbGen" placeholder="Renewal terms and liability caps" data-in="cbDesc">' + esc(c.cbDesc || '') + '</textarea>'
    + '<div class="cb-pf"><button class="cb-go" data-act="cbGen" aria-label="Suggest columns" data-tip="Suggest columns">' + I('sparkle', 'ico-14') + '</button></div></div>'
    + '<div class="cb-t' + (c.rows.some(function (d) { return d.sug; }) || c.work.some(function (k) { return c.orig.indexOf(k) < 0; }) ? ' pick' : '') + '" role="table" aria-label="Columns"><div class="cb-r cb-hd" role="row"><span aria-hidden="true"></span><span role="columnheader">' + (pend ? '<button class="chk" role="checkbox" aria-checked="' + (allOn ? 'true' : someOn ? 'mixed' : 'false') + '" data-act="cbAll" aria-label="Select all new columns">' + (allOn ? I('check', 'ico-12') : someOn ? I('minus', 'ico-12') : '') + '</button>' : '') + '</span><span role="columnheader">Label</span><span role="columnheader">Prompt</span><span role="columnheader">Answer type</span><span></span></div>';
  c.work.forEach(function (k) {
    if (c.orig.indexOf(k) >= 0) return; /* the manager is for new columns; existing ones are edited from their column menu */
    var d = cdef(k);
    var wo = !isOff(k);
    h += '<div class="cb-r in' + (wo ? '' : ' off') + (c.focus === k ? ' hot' : '') + '" role="row" data-k="' + k + '" data-dropk="' + k + '"><span class="cb-grip off" aria-hidden="true"></span>' + (c.orig.indexOf(k) >= 0 ? '<span></span>' : ('<span><button class="chk" role="checkbox" aria-checked="' + wo + '" data-act="workTick" data-arg="' + k + '" aria-label="Include ' + esc(d.name) + '">' + (wo ? I('check', 'ico-12') : '') + '</button></span>')) + '<input class="inp" id="bw-n-' + k + '" aria-label="' + esc(d.name) + ' label" value="' + esc(d.name) + '" data-in="bwName" data-k="' + k + '" autocomplete="off">'
      + '<div class="cb-qc"><textarea class="inp" id="bw-q-' + k + '" rows="1" aria-label="' + esc(d.name) + ' question" data-in="bwQ" data-k="' + k + '">' + esc(d.q) + '</textarea>' + (d.type === 'Pick list' ? optChips(d, 'w:' + k) : '') + '</div>'
      + typeSel('bw-t-' + k, d.type, 'aria-label="' + esc(d.name) + ' answer type" data-change="bwType" data-k="' + k + '"')
      + pbToggle(cbPbOn(k), 'bwPb', 'data-k="' + k + '"', d.name)
      + '<span class="cb-act"><button class="ib" data-act="colRemoveWork" data-arg="' + k + '" aria-label="Remove ' + esc(d.name) + '" data-tip="Remove">' + I('trash', 'ico-14') + '</button></span></div>';
  });
  c.rows.forEach(function (d, i) {
    var on = d.on !== false;
    h += '<div class="cb-r' + (d.sug ? ' cb-sug' : ' blank') + (on ? '' : ' off') + '" role="row"><span class="cb-grip off" aria-hidden="true"></span><span><button class="chk" role="checkbox" aria-checked="' + on + '" data-act="cbTick" data-arg="' + i + '" aria-label="Include this column">' + (on ? I('check', 'ico-12') : '') + '</button></span>'
      + '<input class="inp" id="cb-n' + i + '" aria-label="New column ' + (i + 1) + ' label" placeholder="' + esc(d.q.trim() ? autoName(d.q) : 'e.g. Notice period') + '" autocomplete="off" value="' + esc(d.name) + '" data-in="cbName" data-i="' + i + '">'
      + '<div class="cb-qc"><textarea class="inp" rows="1" aria-label="New column ' + (i + 1) + ' prompt" placeholder="What should Clavia find in each document?" data-in="cbQ" data-i="' + i + '">' + esc(d.q) + '</textarea>' + (d.type === 'Pick list' ? optChips(d, 'r:' + i) : '') + '</div>'
      + typeSel('cb-t' + i, d.type, 'aria-label="New column ' + (i + 1) + ' answer type" data-change="cbType" data-i="' + i + '"')
      + pbToggle(!!d.pb, 'cbPb', 'data-i="' + i + '"', d.name || 'this column')
      + '<span class="cb-act"><button class="ib" data-act="cbDel" data-arg="' + i + '" aria-label="Delete this row" data-tip="Delete">' + I('trash', 'ico-14') + '</button></span></div>';
  });
  h += '</div><div class="cb-links"><button class="link cb-add" data-act="cbAddRow">' + I('plus', 'ico-12') + ' Add column</button></div></div>';
  return h;
}
function setsView() {
  var h = '<div class="c2-sets"><button class="link c2-back" data-act="colSetsBack">' + I('arrowL', 'ico-12') + ' Column manager</button><div class="cb-h"><h4>Column sets</h4><span class="s">Approved groups of columns. Columns already in the table are skipped.</span></div><div class="cs-list">';
  COLSETS.filter(function (s) { return s.status === 'Approved'; }).forEach(function (s) {
    var left = s.cols.filter(function (k) { return !inTable(k); }).length;
    h += '<div class="cs-r"><div class="cs-b"><span class="cs-n">' + esc(s.name) + '</span><span class="cs-c">' + s.cols.map(function (k) { return esc(cdef(k).name); }).join(' · ') + '</span></div>'
      + '<button class="btn btn-sm" data-act="colSetAdd" data-arg="' + s.id + '">' + I('plus', 'ico-12') + 'Add set</button></div>';
  });
  return h + '</div></div>';
}
function setCol(k, patch) { var c = S.cols; c.custom[k] = Object.assign({}, cdef(k), patch); if (c.setName) c.setName = null; }
function commitRow(d) {
  if (!d.name.trim()) d.name = autoName(d.q);
  var c = S.cols; c.draft = d; var x = draftToDef();
  if (x.def) { x.def.pb = !!d.pb; x.def.options = d.options || null; if (d.type === 'Yes/No' && !x.def.options) x.def.options = null; c.custom[x.key] = x.def; }
  else if (COLDEF[x.key] && (d.q.trim() !== COLDEF[x.key].q || d.type !== COLDEF[x.key].type || d.name.trim() !== COLDEF[x.key].name || (d.options && d.type === 'Pick list'))) c.custom[x.key] = Object.assign({}, COLDEF[x.key], { name: d.name.trim(), q: d.q.trim(), type: d.type, options: d.options || COLDEF[x.key].options, reads: readsFor(d.q), gen: genFor(x.key, d.q + ' ' + d.name) });
  if (!x.def && d.pb != null) c.custom[x.key] = Object.assign({}, c.custom[x.key] || COLDEF[x.key], { pb: !!d.pb });
  c.draft = blankDraft(); return addWork(x.key) ? x.key : null;
}
INPUT.bwName = function (el) { var k = el.dataset.k; setCol(k, { name: el.value }); var t = $('.c2-row[data-k="' + k + '"] .nm-t'); if (t) t.textContent = el.value; };
INPUT.bwQ = function (el) { var k = el.dataset.k, d = cdef(k); setCol(k, { q: el.value, reads: readsFor(el.value), gen: genFor(k, el.value + ' ' + d.name) }); if (el.tagName === 'TEXTAREA') { el.style.height = 'auto'; el.style.height = el.scrollHeight + 'px'; } var t = $('.c2-row[data-k="' + k + '"] .cc-q'); if (t) t.textContent = el.value; };
CHANGE.bwType = function (el) { var k = el.dataset.k, d = cdef(k); setCol(k, { type: el.value, options: el.value === 'Pick list' ? (d.options && d.options.length ? d.options : ['Yes', 'No']) : d.options }); render(); };
function rowOk(d) { return !!d.q.trim() && !dupMsg(d); }
function dupMsg(d) {
  var c = S.cols, T = c && c.o && c.o.tableId && getT(c.o.tableId), nm = (d.name.trim() || (d.q.trim() ? autoName(d.q) : '')).toLowerCase(); if (!nm) return '';
  var taken = (T ? T.cols.map(function (k) { return colName(T, k); }) : []).concat(c ? workOn().map(function (k) { return cdef(k).name; }) : []).concat(c ? c.rows.filter(function (x) { return x !== d; }).map(function (x) { return x.name.trim(); }) : []);
  var hit = taken.find(function (x) { return x && x.toLowerCase() === nm; });
  return hit ? hit + ' is already ' + (T && T.cols.some(function (k) { return colName(T, k) === hit; }) ? 'a column in this table' : 'in this list') + '. Give this one another name.' : '';
}
var AUTO_SKIP = ['what', 'which', 'who', 'when', 'where', 'how', 'does', 'do', 'did', 'is', 'are', 'was', 'can', 'could', 'will', 'has', 'have', 'the', 'a', 'an', 'of', 'this', 'that', 'in', 'under', 'for', 'to', 'there', 'any', 'contract', 'agreement', 'document', 'much', 'many', 'must', 'be', 'by', 'it', 'its', 'we', 'our', 'party', 'parties', 'ones', 'one', 'contracts', 'documents', 'agreements', 'share', 'them', 'they', 'their', 'these', 'those', 'all', 'us', 'me', 'my', 'had', 'with', 'about', 'would', 'should', 'clause', 'clauses', 'include', 'includes', 'mention', 'mentions', 'say', 'says', 'some', 'tell', 'show', 'list', 'find', 'give', 'get'];
function autoName(q) {
  var w = String(q || '').replace(/^\s*(please |can you |could you )?(add|create|insert|include|make)( me)?( a| an| the| new| another)*\s+/i, '').replace(/\bcolumns?\b/ig, ' ').replace(/[^A-Za-z0-9’' -]/g, ' ').split(/\s+/).filter(Boolean), out = w.filter(function (x) { return AUTO_SKIP.indexOf(x.toLowerCase()) < 0; }).slice(0, 3);
  if (!out.length) out = w.slice(0, 3);
  if (!out.length) return 'Untitled column';
  var s = out.join(' ').toLowerCase(); return s.charAt(0).toUpperCase() + s.slice(1);
}
function rowName(d) { return d.name.trim() || autoName(d.q); }
function rowReady(d) { return rowOk(d) && d.on !== false; }
function cbLabel(n) { return n > 1 ? 'Add ' + n + ' to table' : 'Add to table'; }
function cfLabel(n, prop) { return prop ? (n ? 'Use ' + n + ' column' + (n === 1 ? '' : 's') : 'Continue without columns') : (n ? 'Add ' + n + ' column' + (n === 1 ? '' : 's') : 'Add columns'); }
function cbSync() { var c = S.cols, prop = c.o.mode === 'proposal', n = (prop ? workOn() : workOn().filter(function (k) { return c.orig.indexOf(k) < 0; })).length + c.rows.filter(rowReady).length, b = $('#cf-done'); if (b) { b.textContent = cfLabel(n, prop); b.disabled = !(prop || n > 0); } }
function cbCommit() { var c = S.cols; c.rows.forEach(function (d) { if (rowReady(d)) commitRow(d); }); c.rows = []; }
INPUT.cbName = function (el) { var i = +el.dataset.i; S.cols.rows[i].name = el.value; cbSync(); refreshLeft(); var dm = $('#cb-dup' + i); if (dm) dm.textContent = dupMsg(S.cols.rows[i]); var b = $('#cb-ok' + i); if (b) b.disabled = !rowOk(S.cols.rows[i]); };
INPUT.cbQ = function (el) { var i = +el.dataset.i; S.cols.rows[i].q = el.value; var ln = $('#cb-n' + i); if (ln) ln.placeholder = el.value.trim() ? autoName(el.value) : 'Label'; if (el.tagName === 'TEXTAREA') { el.style.height = 'auto'; el.style.height = el.scrollHeight + 'px'; } cbSync(); refreshLeft(); var b = $('#cb-ok' + i); if (b) b.disabled = !rowOk(S.cols.rows[i]); };
CHANGE.cbType = function (el) { var d = S.cols.rows[+el.dataset.i]; d.type = el.value; if (d.type === 'Pick list' && !(d.options && d.options.length)) d.options = ['Yes', 'No']; render(); };
function optTarget(tag) { var c = S.cols, t = (tag || '').split(':'); if (t[0] === 'e') return { d: c.draft }; if (t[0] === 'r') return c.rows[+t[1]] ? { d: c.rows[+t[1]] } : null; var k = t[1]; return k && cdef(k) ? { k: k, d: cdef(k) } : null; }
INPUT.cbDesc = function (el) { S.cols.cbDesc = el.value; el.style.overflowY = el.scrollHeight > 46 ? 'auto' : 'hidden'; };

function previewBlock() {
  var c = S.cols, o = c.o, keys = c.work.slice(0, 4);
  var ids = o.mode === 'proposal' ? getC(o.chatId).msgs[o.i].cfg.docs.slice(0, 3) : liveDocs(getT(o.tableId)).slice(0, 3);
  if (!ids.length) ids = [0, 1, 2];
  return '<div class="prev"><div class="c2-sh"><span>Tried on 3 contracts</span><button class="link" data-act="cfPreview">Hide</button></div><div class="xl"><table><thead><tr><th>Contract</th>' + keys.map(function (k) { return '<th>' + esc(cdef(k).name) + '</th>'; }).join('') + '</tr></thead><tbody>'
    + ids.map(function (id) { return '<tr><td>' + esc(DOCS[id].n) + '</td>' + keys.map(function (k) { var x = previewCell(DOCS[id], k); return '<td>' + (x.ans ? esc(x.ans) : '<span class="st st-nic">' + STATE.nic.svg + 'Not in contract</span>') + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div></div>';
}
function previewCell(doc, k) {
  if (BASE.indexOf(k) >= 0) return { ans: k === 'pb' ? doc.pb : answerFor(doc, k) };
  var d = cdef(k); if (d.manual) return { ans: 'Chosen by a person' };
  var g = (d.gen || genFor(k, d.q))(doc); return g.nf ? {} : g;
}
function editNeedsRerun(T, k, d) { var o = colDef(T, k); return d.q.trim() !== (o.q || '').trim() || d.type !== o.type || (d.type === 'Pick list' && (d.options || []).join('|') !== (o.options || []).join('|')); }
MODALS.editCol = function () {
  var d = S.cols.draft, T = getT(S.cols.o.tableId), k = S.cols.o.key, nv = liveDocs(T).filter(function (id) { return T.cells[id] && T.cells[id][k] && T.cells[id][k].state === 'v'; }).length;
  var cov = pbCovered(k), rerun = editNeedsRerun(T, k, d);
  return '<h3 id="dlg-t">Edit column</h3><p>Change the label, prompt or answer type. A new prompt or type re-runs the column.</p>'
    + '<label class="fl" for="cf-name">Label</label><input class="inp" id="cf-name" value="' + esc(d.name) + '" data-in="cfName">'
    + '<label class="fl" for="cf-q">Prompt</label><textarea class="inp" id="cf-q" rows="3" data-in="cfQ" autofocus>' + esc(d.q) + '</textarea>'
    + '<label class="fl" for="cf-type">Answer type</label>' + typeSel('cf-type', d.type, 'data-change="cfType"' + (d.type === 'Calculated' ? ' disabled' : ''))
    + (d.type === 'Pick list' ? '<label class="fl">Options</label>' + optChips(d, 'e') : '')
    + (depOf(T, k) ? '<p class="dep-note">' + esc(colName(T, depOf(T, k))) + ' is worked out from this column. It will be worked out again after the change.</p>' : '')
    + (nv && rerun ? '<label class="ovr"><input type="checkbox" data-change="cfOverride"' + (d.override ? ' checked' : '') + '><span><b>Override verified answers</b><span class="s">' + (d.override ? 'All ' + nv + ' verified answers are re-read and go back to To check.' : nv + ' verified answer' + (nv === 1 ? ' is' : 's are') + ' kept. If one comes back different, it goes to To check.') + '</span></span></label>' : '')
    + '<div class="f"><button class="btn" data-act="closeModal">Cancel</button><button class="btn btn-p" data-act="cfSaveEdit">' + (rerun ? 'Save and re-run' : 'Save') + '</button></div>';
};
/* Add column from the header: one prompt, the same fields as Edit prompt */
MODALS.newCol = function () {
  var d = S.cols.draft, ok = !!d.q.trim();
  return '<h3 id="dlg-t">Add column</h3><p>Ask one prompt of every contract. Clavia reads each one and fills in the column.</p>'
    + '<label class="fl" for="cf-name">Label</label><input class="inp" id="cf-name" value="' + esc(d.name) + '" placeholder="Named from the prompt if you leave it blank" data-in="cfName">'
    + '<label class="fl" for="cf-q">Prompt</label><textarea class="inp" id="cf-q" rows="3" data-in="cfQ" placeholder="For example: Can either party end the contract early without cause?" autofocus>' + esc(d.q) + '</textarea>'
    + '<label class="fl" for="cf-type">Answer type</label>' + typeSel('cf-type', d.type, 'data-change="cfType"')
    + (d.type === 'Pick list' ? '<label class="fl">Options</label>' + optChips(d, 'e') : '')
    + '<div class="f"><button class="btn" data-act="closeModal">Cancel</button><button class="btn btn-p" data-act="cfAddQuick"' + (ok ? '' : ' disabled') + '>Add and run</button></div>';
};
function syncForm() { var c = S.cols, d = c.draft; var r = $('#cf-reads'); if (r) r.innerHTML = I('file', 'ico-12') + 'Clavia will read: ' + esc(readsFor(d.q || d.name)); var b = $('[data-act=cfAddToWork]'); if (b) b.disabled = !(d.name.trim() && d.q.trim()); var bq = $('[data-act=cfAddQuick]'); if (bq) bq.disabled = !d.q.trim(); }
INPUT.cfName = function (el) { S.cols.draft.name = el.value; syncForm(); };
INPUT.cfQ = function (el) { var was = S.modal && S.modal.kind === 'editCol' && editNeedsRerun(getT(S.cols.o.tableId), S.cols.o.key, S.cols.draft); S.cols.draft.q = el.value; syncForm(); if (S.modal && S.modal.kind === 'editCol' && was !== editNeedsRerun(getT(S.cols.o.tableId), S.cols.o.key, S.cols.draft)) { var pos = el.selectionStart; render(); var t = $('#cf-q'); if (t) { t.focus(); t.setSelectionRange(pos, pos); } } };
INPUT.c2q = function (el) { S.cols.q = el.value; var pos = el.selectionStart; render(); var i = $('#c2q'); if (i) { i.focus(); i.setSelectionRange(pos, pos); } };
CHANGE.cfType = function (el) { S.cols.draft.type = el.value; render(); };
CHANGE.cfNf = function (el) { S.cols.draft.nf = el.value; };
CHANGE.cfAlways = function (el) { S.cols.draft.always = el.checked; };
CHANGE.cfPb = function (el) { S.cols.draft.pb = el.checked; render(); };
CHANGE.cfOverride = function (el) { S.cols.draft.override = el.checked; render(); };
CHANGE.colPb = function (el) { S.cols.pb = el.checked; render(); };
function draftToDef() {
  var d = S.cols.draft, known = Object.keys(COLDEF).find(function (k) { return COLDEF[k].name.toLowerCase() === d.name.trim().toLowerCase(); });
  if (known) return { key: known };
  var key = 'x' + (uidN++);
  return { key: key, def: { name: d.name.trim(), q: d.q.trim(), type: d.type, reads: readsFor(d.q), always: d.always, nfCheck: d.nf === 'tc', gen: genFor(key, d.q + ' ' + d.name), calc: d.type === 'Calculated' } };
}
function addWork(k) { var c = S.cols; if (c.work.indexOf(k) >= 0) { if (isOff(k)) { delete c.off[k]; return true; } return false; } if (inTable(k)) return false; if (c.base.length + c.work.length >= 25) { toast('A table can have up to 25 columns.'); return false; } c.work.push(k); return true; }
ACTS({
  colFocus: function (el) { var c = S.cols, k = el.dataset.arg; c.view = 'build'; c.focus = k; render(); var q = $('#bw-q-' + k); if (q) { q.scrollIntoView({ block: 'center' }); q.focus(); } setTimeout(function () { if (S.cols && S.cols.focus === k) { S.cols.focus = null; var r = $('.cb-r.hot'); if (r) r.classList.remove('hot'); } }, 1600); },
  rowFocus: function (el) { var n = $('#cb-n' + el.dataset.arg); if (n) { n.scrollIntoView({ block: 'center' }); n.focus(); } },
  cbTick: function (el) { var d = S.cols.rows[+el.dataset.arg]; d.on = d.on === false; render(); },
  cbAll: function () { var c = S.cols, r = c.rows, fresh = c.work.filter(function (k) { return c.orig.indexOf(k) < 0; }), all = r.every(function (d) { return d.on !== false; }) && fresh.every(function (k) { return !isOff(k); }); r.forEach(function (d) { d.on = !all; }); c.off = c.off || {}; fresh.forEach(function (k) { if (all) c.off[k] = true; else delete c.off[k]; }); if (c.setName) c.setName = null; render(); },
  workTick: function (el) { var c = S.cols, k = el.dataset.arg; c.off = c.off || {}; if (c.off[k]) delete c.off[k]; else c.off[k] = true; if (c.setName) c.setName = null; render(); },
  optDel: function (el) { var x = optTarget(el.dataset.arg); if (!x) return; var o = (x.d.options || []).slice(); o.splice(+el.dataset.j, 1); if (x.k) setCol(x.k, { options: o }); else x.d.options = o; render(); },
  optAdd: function (el, e) { var v = el.value.replace(/,+$/, '').trim(); if (!v) return; var x = optTarget(el.dataset.arg); if (!x) return; el.value = ''; var o = (x.d.options || []).slice(); if (o.indexOf(v) < 0) o.push(v); if (x.k) setCol(x.k, { options: o }); else x.d.options = o; render(); var i = $('.cb-oi[data-arg="' + el.dataset.arg + '"]'); if (i) { i.parentNode.scrollLeft = 1e6; if (!e || e.type !== 'focusout') i.focus(); } },
  cbAddSug: function () { var c = S.cols, n = 0; c.rows = c.rows.filter(function (d) { if (d.sug && rowOk(d)) { if (commitRow(d)) n++; return false; } return true; }); render(); toast(n + ' column' + (n === 1 ? '' : 's') + ' added.'); },
  colSetsOpen: function () { S.cols.view = 'sets'; render(); },
  colSetsBack: function () { S.cols.view = 'build'; render(); },
  cbAddOne: function (el) { var c = S.cols, i = +el.dataset.arg, d = c.rows[i]; if (!d || !rowOk(d)) return; var k = commitRow(d); c.rows.splice(i, 1); render(); if (k) toast(cdef(k).name + ' added.'); },
  colEdit: function (el) {
    var c = S.cols, k = el.dataset.arg, d = cdef(k), set = el.dataset.set || setOfWork(k);
    if (c.edit && c.edit.k === k && !el.dataset.set) { c.edit = null; render(); return; }
    c.form = false; c.edit = { k: k, at: set ? 'set' : 'top', set: set, name: d.name, q: d.q, type: d.type };
    render(); var n = $('#ce-q'); if (n) { n.scrollIntoView({ block: 'center' }); n.focus(); }
  },
  colEditCancel: function () { S.cols.edit = null; render(); },
  colEditSave: function () {
    var c = S.cols, e = c.edit, d = cdef(e.k); if (!e.name.trim() || !e.q.trim()) return;
    var qChanged = e.q.trim() !== d.q;
    c.custom[e.k] = Object.assign({}, d, { name: e.name.trim(), q: e.q.trim(), type: e.type, reads: qChanged ? readsFor(e.q) : d.reads, gen: qChanged ? genFor(e.k, e.q + ' ' + e.name) : d.gen });
    c.edit = null; if (c.setName) c.setName = null; render(); toast(e.name.trim() + ' updated for this table.');
  },
  colSetToggle: function (el) { var c = S.cols; c.closed = c.closed || {}; c.closed[el.dataset.arg] = !c.closed[el.dataset.arg]; if (c.edit && c.edit.set === el.dataset.arg) c.edit = null; render(); },
  colAddLib: function (el) { addWork(el.dataset.arg); render(); },
  colRemoveWork: function (el) { var w = S.cols.work, i = w.indexOf(el.dataset.arg); if (i >= 0) w.splice(i, 1); if (S.cols.edit && S.cols.edit.k === el.dataset.arg) S.cols.edit = null; render(); },
  colSetRemove: function (el) { var s = COLSETS.find(function (x) { return x.id === el.dataset.arg; }), w = S.cols.work; s.cols.forEach(function (k) { var i = w.indexOf(k); if (i >= 0) w.splice(i, 1); }); if (S.cols.setName === s.name) S.cols.setName = null; render(); },
  colSetAdd: function (el) { var s = COLSETS.find(function (x) { return x.id === el.dataset.arg; }); S.cols.added = S.cols.added || {}; S.cols.added[s.id] = true; S.cols.view = 'build'; S.cols.rows = S.cols.rows.filter(function (d) { if (rowReady(d)) { commitRow(d); return false; } return d.name.trim() || d.q.trim(); }); var n = 0, dup = 0, names = S.cols.base.concat(workOn()).map(function (k) { return cdef(k).name.trim().toLowerCase(); }); s.cols.forEach(function (k) { if (inTable(k) || names.indexOf(cdef(k).name.trim().toLowerCase()) >= 0) { dup++; return; } if (addWork(k)) n++; }); if (!S.cols.base.length && S.cols.work.join() === s.cols.join()) S.cols.setName = s.name; render(); toast(n ? n + ' column' + (n === 1 ? '' : 's') + ' from ' + s.name + ' added' + (dup ? '; ' + dup + ' already in the table were skipped.' : '.') : 'Every column in ' + s.name + ' is already in the table.'); },
  colSuggest: function () { var c = S.cols; if (c.q.trim().length < 3) return; c.drafts = draftColumns(c.q); c.draftsFor = c.q.trim(); c.q = ''; render(); },
  colAddDrafts: function () { S.cols.drafts.forEach(addWork); render(); },
  colFormOpen: function () { var c = S.cols; if (!c.form) { c.form = true; c.rows = [blankDraft()]; if (c.q.trim()) c.rows[0].q = c.q.trim(); } render(); var n = $('#cb-n0'); if (n) n.focus(); },
  cbGen: function () {
    var c = S.cols, t = (c.cbDesc || '').trim(); if (t.length < 3) { var x = $('#cb-desc'); if (x) x.focus(); return; }
    var found = draftColumns(t), keys = found.filter(function (k) { return COLDEF[k] && !COLDEF[k].playbook && !inTable(k); });
    if (!found.length) { toast('I couldn’t find anything to look for in that. Name what to find in the contracts, such as notice period or governing law.'); return; }
    if (!keys.length) { toast('Those columns are already in the table.'); return; }
    var have = c.rows.filter(rowOk).map(function (d) { return d.name.trim().toLowerCase(); });
    var add = keys.filter(function (k) { return have.indexOf(cdef(k).name.toLowerCase()) < 0; }).map(function (k) { var d = cdef(k); return { name: d.name, q: d.q, type: d.type, nf: 'nic', always: false, options: d.type === 'Pick list' ? (d.options || (k === 'law' ? ['England and Wales', 'New York', 'Delaware', 'California'] : ['Yes', 'No'])).slice() : null }; });
    var n = 0; add.forEach(function (d) { if (commitRow(d)) n++; });
    c.rows = c.rows.filter(function (d) { return d.name.trim() || d.q.trim(); }); c.cbDesc = '';
    render(); toast(n ? pl(n, 'column') + ' suggested and added. Remove any you don’t want.' : 'Those columns are already in the list.');
  },
  cbAddRow: function () { var r = S.cols.rows; r.push(blankDraft()); render(); var n = $('#cb-n' + (r.length - 1)); if (n) n.focus(); },
  cbDel: function (el) { var r = S.cols.rows; r.splice(+el.dataset.arg, 1); render(); },
  colFormBack: function () { S.cols.form = false; render(); },
  cfMore: function () { S.cols.more = !S.cols.more; render(); },
  cfPreview: function () { S.cols.preview = !S.cols.preview; render(); },
  cfAddToWork: function () { var c = S.cols, n = 0, keep = []; c.rows.forEach(function (d) { if (!rowOk(d)) return; c.draft = d; var x = draftToDef(); if (x.def) c.custom[x.key] = x.def; if (addWork(x.key)) n++; }); c.draft = blankDraft(); if (n) toast(n + ' column' + (n === 1 ? '' : 's') + ' added.'); c.form = false; c.rows = [blankDraft()]; render(); },
  cfSaveSet: function () { var c = S.cols; S.saveSet = { cols: workOn(), custom: c.custom, back: true }; modal('saveSet'); },
  bwPb: function (el) { var k = el.dataset.k; setCol(k, { pb: !cbPbOn(k) }); render(); },
  cbPb: function (el) { var d = S.cols.rows[+el.dataset.i]; d.pb = !d.pb; render(); },
  cfDone: function () {
    if (S.cols) S.cols.discarding = true;
    cbCommit();
    var c = S.cols, o = c.o; c.work = workOn(); c.off = {};
    if (o.mode === 'proposal') { var P = getC(o.chatId).msgs[o.i]; P.cfg.cols = c.work.slice(); P.cfg.custom = c.custom; P.cfg.pb = c.pb; P.cfg.set = c.setName && sameSet(c.setName, c.work) ? c.setName : (P.cfg.set && sameSet(P.cfg.set, c.work) ? P.cfg.set : null); closeModal(); return; }
    var T = getT(o.tableId), after = c.work.slice(), before = c.orig || [];
    var removed = before.filter(function (k) { return after.indexOf(k) < 0; }), added = after.filter(function (k) { return before.indexOf(k) < 0; });
    var edited = after.filter(function (k) { if (before.indexOf(k) < 0 || !c.custom[k]) return false; var d = c.custom[k], o0 = c.origDef[k] || {}; return d.q !== o0.q || d.type !== o0.type || (d.options || []).join('|') !== o0.options; });
    var apply = function () {
      after.forEach(function (k) { if (c.custom[k]) T.custom[k] = c.custom[k]; });
      T.cols = T.cols.filter(function (k) { return k === 'pb' || after.indexOf(k) >= 0; });
      if (S.sel && T.cols.indexOf(S.sel.c) < 0) { S.sel = null; S.panel = false; S.pop = false; }
      if (edited.length) { liveDocs(T).forEach(function (id) { if (!T.cells[id]) return; edited.forEach(function (k) { if (T.cells[id][k]) T.cells[id][k] = rerunCell(T, id, k); }); recalcDead(T, id); }); }
      if (added.length) { var Cc = getC(T.chatId); if (Cc && modeOf(T) === 'owner') { var cu = {}; added.forEach(function (k) { if (T.custom[k]) cu[k] = T.custom[k]; }); addAndAnswer(Cc, T, '', added, cu, {}); S.scrollChat = true; } else addColumns(T, added, null); }
      var hasPb = T.cols.indexOf('pb') >= 0; T.cols = after.filter(function (k) { return T.cols.indexOf(k) >= 0; }).concat(hasPb ? ['pb'] : []);
      var bits = []; if (added.length) bits.push(added.length + ' added'); if (removed.length) bits.push(removed.length + ' removed'); if (edited.length) bits.push(edited.length + ' re-read with the new question');
      render(); if (!added.length) toast(bits.length ? 'Columns saved: ' + bits.join(', ') + '.' : 'Columns saved.');
    };
    closeModal();
    if (removed.length) confirmBox('Remove ' + removed.length + ' column' + (removed.length === 1 ? '' : 's') + '?', removed.map(function (k) { return colName(T, k); }).join(', ') + (removed.length === 1 ? ' and its' : ' and their') + ' answers leave this table, verified ones included. The contracts are not changed.', 'Save and remove', apply);
    else apply();
  },
  cfSaveEdit: function () {
    var c = S.cols, o = c.o, T = getT(o.tableId), d = colDef(T, o.key);
    if (!c.draft.q.trim()) { $('#cf-q').focus(); return; }
    if (c.draft.type === 'Pick list' && !(c.draft.options || []).filter(function (x) { return String(x).trim(); }).length) { toast('Add at least one option for a pick list.'); return; }
    var rerun = editNeedsRerun(T, o.key, c.draft);
    T.custom[o.key] = Object.assign({}, d, { name: c.draft.name.trim() || d.name, q: c.draft.q.trim(), type: c.draft.type, options: c.draft.type === 'Pick list' ? c.draft.options : d.options, pb: !!c.draft.pb, gen: d.gen || genFor(o.key, c.draft.q) });
    var force = !!c.draft.override; closeModal();
    if (rerun) ACT.rerunCol({ dataset: { arg: o.key, force: force ? '1' : '' } }); else { render(); toast('Column saved.'); }
  },
  addColumn: function () { openCols({ mode: 'add', tableId: curT().id, tab: 'add' }); },
  colMgrMenu: function (el) { openMenu(el, [{ t: 'New columns', icon: 'plus', act: 'colMgrOpen', arg: 'build' }, { t: 'Column sets', icon: 'layers', act: 'colMgrOpen', arg: 'sets' }, { t: 'Metadata fields', icon: 'grid', act: 'colMgrOpen', arg: 'fields' }], 'colmgr', null, { w: 220 }); },
  colMgrOpen: function (el) { var v = el.dataset.arg; S.menu = null; openCols({ mode: 'add', tableId: curT().id, tab: 'add', view: v }); S.cols.view = v; render(); },
  addColQuick: function () { S.cols = { o: { mode: 'quick', tableId: curT().id }, draft: { name: '', q: '', type: 'Free text', options: [], nf: 'nic', always: false, pb: false } }; modal('newCol', null, 'mid colf'); },
  cfAddQuick: function () {
    var c = S.cols, T = getT(c.o.tableId), d = c.draft;
    if (!d.q.trim()) { $('#cf-q').focus(); return; }
    if (!d.name.trim()) d.name = autoName(d.q);
    if (d.type === 'Pick list' && !(d.options || []).length) { toast('Add at least one option for a pick list.'); return; }
    var x = draftToDef(), custom = null;
    if (x.def) { x.def.pb = !!d.pb; if (d.type === 'Pick list') x.def.options = d.options.slice(); custom = {}; custom[x.key] = x.def; }
    else if (d.pb !== pbOn(T, x.key)) { custom = {}; custom[x.key] = Object.assign({}, colDef(T, x.key), { pb: !!d.pb }); }
    closeModal(); addColumns(T, [x.key], custom);
  },
  editQuestion: function (el) { openCols({ mode: 'edit', tableId: curT().id, key: el.dataset.arg }); },
  addDocs: function () { openPicker({ mode: 'add', tableId: curT().id }); S.pick.f.status = []; render(); },
  useSetMenu: function (el) {
    var T = curT();
    openMenu(el, [{ head: 'Add a column set' }].concat(COLSETS.filter(function (s) { return s.status === 'Approved'; }).map(function (s) { var n = s.cols.filter(function (k) { return T.cols.indexOf(k) < 0; }).length, ok = setUsable(s); return { t: s.name, sub: ok ? (n ? '+' + n + ' columns' : 'all in table') : 'Draft', act: 'useSetDirect', arg: s.id, disabled: !ok || !n, icon: 'layers' }; })).concat(['-', { t: 'Browse columns and sets…', act: 'useSetDlg', icon: 'eye' }]), 'sets', null, { w: 300 });
  },
  useSetDirect: function (el) { var T = curT(), s = COLSETS.find(function (x) { return x.id === el.dataset.arg; }); addColumns(T, s.cols.slice()); s.used++; },
  useSetDlg: function () { openCols({ mode: 'set', tableId: curT().id }); },
  saveSet: function () { var T = curT(); S.saveSet = { cols: T.cols.filter(function (k) { return k !== 'pb'; }), custom: T.custom }; modal('saveSet'); }
});
function sameSet(name, work) { var s = COLSETS.find(function (x) { return x.name === name; }); return s && s.cols.join() === work.join(); }

MODALS.saveSet = function () {
  var s = S.saveSet;
  return '<h3 id="dlg-t">Save as column set</h3><p>Saves these ' + s.cols.length + ' columns to reuse in other tables.</p>'
    + '<label class="fl" for="ss-name">Name</label><input class="inp" id="ss-name" autofocus placeholder="Renewal decisions" data-enter="ssSave">'
    + '<div class="f"><button class="btn" data-act="ssCancel">Cancel</button><button class="btn btn-p" data-act="ssSave">Save</button></div>';
};
/* opened from the column manager: go back to it as it was, with nothing lost */
function ssBack() { var s = S.saveSet; if (s && s.back && S.cols) { S.modal = null; modal('cols', null, 'cols2'); return true; } return false; }
ACTS({ ssCancel: function () { if (!ssBack()) closeModal(); }, ssSave: function () { var n = ($('#ss-name').value || '').trim(); if (!n) { $('#ss-name').focus(); return; } var s = S.saveSet; s.cols.forEach(function (k) { if (s.custom && s.custom[k]) COLDEF[k] = s.custom[k]; }); COLSETS.push({ id: 's' + (uidN++), name: n, cols: s.cols.slice(), status: 'Approved', owner: S.viewer, updated: NOW.label, used: 0 }); if (S.cols) S.cols.setName = n; if (!ssBack()) closeModal(); toast('Saved “' + n + '” as a column set.'); } });

/* ---------- Playbooks: which one checks which contracts ---------- */
function openPbMap(o) {
  var docs, map, all;
  if (o.mode === 'proposal') { var P = getC(o.chatId).msgs[o.i]; docs = P.cfg.docs; map = Object.assign({}, PB_DEFAULT, P.cfg.pbMap || {}); all = P.cfg.pbAll || ''; }
  else { var T = getT(o.tableId); docs = liveDocs(T); map = Object.assign({}, PB_DEFAULT, T.pbMap || {}); all = T.pbAll || ''; }
  var cnt = {}; docs.forEach(function (id) { var g = pbGroup(DOCS[id]); cnt[g] = (cnt[g] || 0) + 1; });
  S.pbm = { o: o, map: map, all: '', same: false, n: docs.length, groups: pbGroups().filter(function (g) { return !docs.length || cnt[g[0]]; }).map(function (g) { return [g[0], g[1], cnt[g[0]] || 0]; }) };
  if (all && S.pbm.groups[0]) map[S.pbm.groups[0][0]] = all;
  modal('pbMap', null, 'pbm');
}
function pbOptions(cur, g) { return APB.filter(function (p) { return p.agr === g; }).map(function (p) { return '<option value="' + p.id + '"' + (cur === p.id ? ' selected' : '') + (p.draft ? ' disabled' : '') + '>' + esc(p.name + ' · ' + p.ver + (p.note ? ' (' + p.note + ')' : '')) + '</option>'; }).join('') + '<option value=""' + (!cur ? ' selected' : '') + '>Don’t check</option>'; }
MODALS.pbMap = function () {
  var x = S.pbm, g0 = x.groups[0], top = g0 ? x.map[g0[0]] : '';
  var h = '<div class="dlg-h"><div><h3 id="dlg-t">Playbooks</h3>' + '<p>One playbook per agreement type.' + (x.n ? '' : ' No contracts yet; these apply as contracts are added.') + '</p>' + '</div><button class="ib" data-act="closeModal" aria-label="Close">' + I('x') + '</button></div><div class="pbm-list">';
  x.groups.forEach(function (g, n) {
    var lock = x.same && n > 0, val = lock ? top : x.map[g[0]];
    h += '<div class="pbm-r' + (lock ? ' lock' : '') + '"><span class="pbm-l">' + esc(g[1]) + (g[2] ? '<span class="n tnum">' + g[2] + '</span>' : '') + '</span><label class="sr" for="pbm-' + g[0] + '">Playbook for ' + esc(g[1]) + '</label><select id="pbm-' + g[0] + '" class="dv-sel" data-change="pbmMap" data-g="' + g[0] + '"' + (lock ? ' disabled' : '') + '>' + pbOptions(val, g[0]) + '</select></div>';
  });
  h += '</div>';
  return h + '<div class="f"><button class="btn" data-act="closeModal">Cancel</button><button class="btn btn-p" data-act="pbmSave">' + (x.o.enable ? 'Add' : x.o.mode === 'proposal' ? 'Save' : 'Check') + '</button></div>';
};
CHANGE.pbmMap = function (el) { S.pbm.map[el.dataset.g] = el.value; if (S.pbm.same) render(); };
CHANGE.pbmSame = function (el) { S.pbm.same = el.checked; render(); };
CHANGE.pbmAll = function (el) { S.pbm.all = el.value; };
ACTS({
  pbmSave: function () {
    var x = S.pbm, o = x.o, all = x.same && x.groups[0] ? (x.map[x.groups[0][0]] || '') : '', map = Object.assign({}, x.map); if (x.same && !all) x.groups.forEach(function (g) { map[g[0]] = ''; });
    if (o.mode === 'proposal') { var P = getC(o.chatId).msgs[o.i]; P.cfg.pbMap = map; P.cfg.pbAll = all; if (o.enable) P.cfg.pb = true; closeModal(); return; }
    var T = getT(o.tableId); T.pbMap = map; T.pbAll = all; closeModal();
    if (T.cols.indexOf('pb') < 0) addColumns(T, ['pb']); else ACT.rerunCol({ dataset: { arg: 'pb' } });
  },
  checkPb: function () { openPbMap({ mode: 'table', tableId: curT().id }); }
});

/* ---------- Record exception (and approval) ---------- */
MODALS.exception = function () {
  var T = curT(), r0 = DOCS[S.sel.r], pq = PB(T, r0.id), x = ruleFor(r0, pq.pid, pq.why), r = Object.create(r0); r.why = pq.why;
  return '<h3 id="dlg-t">Record exception</h3><p>Accept this deviation for ' + esc(r.n) + '. It stays Outside the playbook, marked as an accepted exception, and comes back for review at renewal.</p>'
    + '<div class="kv"><span>Rule</span><span>' + esc(x.rule.no + ' ' + x.rule.name) + ' · ' + esc(r.why || '') + '</span></div>'
    + '<label class="fl" for="ex-ap">Approver</label><select id="ex-ap" class="dv-sel">' + ['roger', 'grace', 'matt'].map(function (p) { return '<option value="' + p + '"' + (p === 'roger' ? ' selected' : '') + '>' + PEOPLE[p].name + ' · ' + PEOPLE[p].role + '</option>'; }).join('') + '</select>'
    + '<label class="fl" for="ex-why">Reason</label><textarea id="ex-why" class="inp" rows="3" autofocus placeholder="Kestrel is our only cold-chain carrier in the north; switching before peak season is a bigger risk."></textarea>'
    + '<label class="fl" for="ex-end">End date</label><input id="ex-end" class="inp" type="date" value="2027-12-31" min="2026-10-28">'
    + '<div class="f"><button class="btn" data-act="closeModal">Cancel</button><button class="btn btn-p" data-act="saveExc">Record exception</button></div>';
};
ACTS({
  exception: function () { modal('exception'); },
  saveExc: function () {
    var T = curT(), id = S.sel.r, why = $('#ex-why').value.trim(), ap = $('#ex-ap').value, end = $('#ex-end').value;
    if (!why) { $('#ex-why').focus(); $('#ex-why').setAttribute('aria-invalid', 'true'); toast('Add a reason so the approver knows why.'); return; }
    var p = end.split('-'), endL = +p[2] + ' ' + MONTHS[+p[1] - 1] + ' ' + p[0];
    var ex = { approver: ap, reason: why, end: endL, by: S.viewer, when: clock(), status: ap === S.viewer ? 'approved' : 'waiting', on: NOW.label };
    T.exceptions[id] = ex;
    T.cells[id].pb.hist.push({ who: PEOPLE[S.viewer].name, what: 'recorded an exception until ' + endL + (ex.status === 'waiting' ? ', for ' + PEOPLE[ap].name + ' to approve' : ''), when: ex.when });
    if (ex.status === 'waiting' && !access(T, ap)) T.shares.push({ who: ap, access: 'check' });
    if (ex.status === 'waiting') T.unseen[ap] = true;
    closeModal(); toast(ex.status === 'approved' ? 'Exception recorded.' : 'Exception recorded. ' + PEOPLE[ap].name + ' has been asked to approve it.', function () { delete T.exceptions[id]; });
  },
  approveExc: function () { var T = curT(), id = S.sel.r, ex = T.exceptions[id]; ex.status = 'approved'; ex.on = NOW.label; T.cells[id].pb.hist.push({ who: PEOPLE[S.viewer].name, what: 'approved the exception until ' + ex.end, when: clock() }); T.unseen[ex.by] = true; toast('Exception approved. ' + PEOPLE[ex.by].name + ' can see it on the row.'); },
  declineExc: function () { var T = curT(), id = S.sel.r, ex = T.exceptions[id]; T.cells[id].pb.hist.push({ who: PEOPLE[S.viewer].name, what: 'declined the exception', when: clock() }); delete T.exceptions[id]; toast('Exception declined. The row stays Outside.'); }
});

/* ---------- Assign rows ---------- */
ACTS({
  assignMenu: function (el) {
    /* the toolbar's Assign works on the rows you ticked; with none ticked, on every row in view */
    var T = curT(), a = el.dataset.arg, ids = a === 'sel' ? selIds(T) : a === 'all' ? (selIds(T).length ? selIds(T) : rowOrder(T)) : [+a];
    S.assignIds = ids; S.assignAll = a === 'all' && !selIds(T).length; var anchor = el.closest('.menu') ? ($('.tbar [data-act=moreMenu]') || el) : el;
    openMenu(anchor, function () {
      var all = ['grace', 'matt', 'roger', 'sofia', 'priya'], acc = function (p) { var x = T.shares.find(function (y) { return y.who === p; }); return p === T.owner ? 'owner' : x ? x.access : null; };
      var on = all.filter(function (p) { return acc(p) === 'owner' || acc(p) === 'check'; }), off = all.filter(function (p) { return on.indexOf(p) < 0; });
      var item = function (p, sub) { return '<button class="mi" data-act="assignTo" data-arg="' + p + '">' + av(p, 'av-20') + '<span class="mt">' + PEOPLE[p].name + '</span><span class="sub">' + sub + '</span></button>'; };
      /* only the owner can bring someone new onto the table */
      return '<div class="mh">Assign ' + pl(ids.length, 'row') + ' to</div>' + on.map(function (p) { return item(p, p === T.owner ? 'Owner' : (T.checkers || []).indexOf(p) >= 0 ? 'Reviewer' : 'Can check'); }).join('')
        + (off.length && modeOf(T) === 'owner' ? '<div class="msep"></div><div class="mh">Not able to check answers yet</div>' + off.map(function (p) { return item(p, acc(p) === 'view' ? 'Can view' : PEOPLE[p].role); }).join('') : '')
        + (ids.some(function (id) { return T.assigned[id]; }) ? '<div class="msep"></div><button class="mi" data-act="assignTo" data-arg="">' + I('x') + '<span class="mt">Remove assignment</span></button>' : '');
    }, 'assign', null, { w: 320, h: 380, noFocus: !S.kbClick });
  },
  assignTo: function (el) {
    var T = curT(), who = el.dataset.arg, ids = (S.assignIds || []).slice(), viaAll = S.assignAll; S.menu = null;
    var needs = who && who !== T.owner && !T.shares.some(function (x) { return x.who === who && x.access === 'check'; });
    var go = function () {
      /* from the toolbar with nothing ticked, rows already assigned to someone else keep their person */
      var kept = viaAll && who ? ids.filter(function (id) { return T.assigned[id] && T.assigned[id].who !== who; }) : [];
      var todo = ids.filter(function (id) { return kept.indexOf(id) < 0; });
      var before = {}; todo.forEach(function (id) { before[id] = T.assigned[id]; if (who) T.assigned[id] = { who: who }; else delete T.assigned[id]; if (T.cells[id]) { (window.PRESET_DEMO ? T.cols : [T.cols[0]]).forEach(function (ck) { var c0 = T.cells[id][ck]; if (c0 && c0.hist) c0.hist.push({ who: PEOPLE[S.viewer].name, what: who ? 'assigned the row to ' + PEOPLE[who].name : 'removed the assignment', when: clock() }); }); } });
      var shareBefore = T.shares.slice(), checkersBefore = (T.checkers || []).slice();
      if (needs) { T.shares = T.shares.filter(function (x) { return x.who !== who; }); T.shares.push({ who: who, access: 'check', checker: true }); T.checkers = (T.checkers || []).concat([who]); }
      V(T).rowsSel = {};
      toast(who ? pl(todo.length, 'row') + ' assigned to ' + PEOPLE[who].name + (needs ? ', who can now check answers' : '') + (kept.length ? '. ' + (kept.length === 1 ? 'One row already assigned to someone else was left as it was.' : nf(kept.length) + ' rows already assigned to others were left as they were.') : '.') : 'Assignment removed.', function () {
        todo.forEach(function (id) { if (before[id]) T.assigned[id] = before[id]; else delete T.assigned[id]; });
        if (needs) { T.shares = shareBefore; T.checkers = checkersBefore; }
      });
    };
    /* giving someone access is said out loud, not done as a side effect of assigning */
    if (needs) confirmBox('Give ' + PEOPLE[who].name + ' access?', PEOPLE[who].name + ' can’t check answers in this table yet. Assigning ' + (ids.length === 1 ? 'this row' : 'these rows') + ' gives ' + PEOPLE[who].name.split(' ')[0] + ' Can check answers, so they can verify and edit them.', 'Give access and assign', go);
    else { go(); render(); }
  }
});

/* ---------- Export ---------- */
function expIds(T) { var x = S.exp; if (x.ids) return x.ids; return (x.rows === 'all' ? liveDocs(T) : rowOrder(T)).filter(function (id) { return T.cells[id]; }); }
MODALS.exportDlg = function () {
  var T = curT(), x = S.exp, k = counts(T), ids = expIds(T), inView = rowOrder(T).length, all = liveDocs(T).length;
  if (x.done) {
    var cols = T.cols.filter(function (c) { return x.cols[c]; });
    var ext = { xlsx: 'xlsx', csv: 'csv', pdf: 'pdf' }[x.fmt || 'xlsx'];
    return '<h3 id="dlg-t">' + esc(T.name) + '.' + ext + ' is ready</h3><p>' + (x.fmt === 'pdf' ? 'A report with each answer and the clause it comes from · ' : '') + pl(ids.length, 'row') + ' · ' + pl(T.cols.filter(function (c) { return x.cols[c]; }).length, 'column') + (x.status ? ' · with a Status column' : '') + (x.links ? ' · each cell links to its clause' : '') + '. Downloads are turned off in this prototype; here is the top of the file.</p>'
      + '<p class="xl-cap">The first 5 rows' + (cols.length > 2 ? ', with all ' + cols.length + ' columns. Scroll sideways to see them all.' : '.') + '</p><div class="xl" tabindex="0" role="region" aria-label="Export preview"><table><thead><tr><th>Contract</th>' + cols.map(function (c) { return '<th>' + esc(colName(T, c)) + '</th>' + (x.status ? '<th>Status</th>' : ''); }).join('') + '</tr></thead><tbody>'
      + ids.slice(0, 5).map(function (id) { return '<tr><td>' + esc(DOCS[id].n) + '</td>' + cols.map(function (c) { var e = T.cells[id][c]; if (x.verOnly && c !== 'pb' && e.state !== 'v') return '<td>–</td>' + (x.status ? '<td></td>' : ''); return '<td>' + (x.links && e.src ? '<u>' + esc(e.ans || 'Not in contract') + '</u>' : esc(c === 'pb' ? PB(T, id).res : e.ans || 'Not in contract')) + '</td>' + (x.status ? '<td>' + STATE[e.state].w + '</td>' : ''); }).join('') + '</tr>'; }).join('') + '</tbody></table></div>'
      + '<div class="f"><button class="btn btn-p" data-act="closeModal">Done</button></div>';
  }
  var fmt = x.fmt || 'xlsx', fo = function (k, t, d) { return '<label class="xfmt' + (fmt === k ? ' on' : '') + '"><input type="radio" name="xfmt" value="' + k + '" data-change="expFmt"' + (fmt === k ? ' checked' : '') + '><b>' + t + '</b><span>' + d + '</span></label>'; };
  var h = '<h3 id="dlg-t">Export</h3><p>Choose a format and what goes into the file. The table stays in this chat, and nothing is written to contract records.</p>'
    + '<div class="xfmts" role="radiogroup" aria-label="Format">' + fo('xlsx', 'Excel', 'Every cell, with its status') + fo('csv', 'CSV', 'Plain values for other tools') + fo('pdf', 'PDF report', 'Answers with their sources') + '</div><div class="xcols"><div class="xh"><span>Column</span><span>Included</span></div>';
  T.cols.forEach(function (c) { var v = ids.filter(function (id) { return T.cells[id][c].state === 'v'; }).length; h += '<label class="xr"><span>' + esc(colName(T, c)) + '</span><span><input type="checkbox" data-change="expCol" value="' + c + '"' + (x.cols[c] ? ' checked' : '') + ' aria-label="Include ' + esc(colName(T, c)) + '"></span></label>'; });
  h += '</div>';
  /* rows: what is on screen, in its order, or every row */
  if (inView !== all || V(T).sort) h += '<div class="xrows" role="radiogroup" aria-label="Rows"><label class="ck"><input type="radio" name="xrows" value="view" data-change="expRows"' + (x.rows !== 'all' ? ' checked' : '') + '>The ' + pl(inView, 'row') + ' in view' + (V(T).sort ? ', in the order shown' : '') + '</label><label class="ck"><input type="radio" name="xrows" value="all" data-change="expRows"' + (x.rows === 'all' ? ' checked' : '') + '>All ' + pl(all, 'row') + '</label></div>';
  h += '<div class="f"><button class="btn" data-act="closeModal">Cancel</button><button class="btn btn-p" data-act="doExport">Export ' + pl(ids.length, 'row') + '</button></div>';
  return h;
};
CHANGE.expCol = function (el) { S.exp.cols[el.value] = el.checked; };
CHANGE.expRows = function (el) { S.exp.rows = el.value; render(); };
CHANGE.expFmt = function (el) { S.exp.fmt = el.value; render(); };
CHANGE.expOpt = function (el) { S.exp[el.value] = el.checked; };
ACTS({
  exportDlg: function () { var T = curT(), cols = {}, hid = V(T).hidden; T.cols.forEach(function (c) { cols[c] = !hid[c]; }); S.exp = { cols: cols, status: false, links: false, done: false, fmt: 'xlsx', rows: 'view' }; modal('exportDlg', null, 'mid'); },
  doExport: function () { S.exp.done = true; render(); }
});

/* ---------- Share (internal only) ---------- */
MODALS.share = function () {
  var T = curT(), x = S.shr, q = (x.q || '').toLowerCase();
  var matches = q ? DIRECTORY.filter(function (p) { return p.id !== T.owner && p.name.toLowerCase().indexOf(q) >= 0 && !x.draft.some(function (s) { return s.who === p.id; }) && !x.pending.some(function (s) { return s.who === p.id; }); }) : [];
  var h = '<div class="dlg-h sh-h"><h3 id="dlg-t">Share “' + esc(T.name) + '”</h3><button class="ib" data-act="closeModal" aria-label="Close">' + I('x') + '</button></div>'
    + '<label class="sr" for="sh-q">Add people and groups</label><div class="sh-field"><input id="sh-q" placeholder="Add people and groups" value="' + esc(x.q || '') + '" data-in="shq" autocomplete="off" autofocus></div>';
  if (matches.length) h += '<div class="sh-sug" role="listbox">' + matches.map(function (p) { return '<button class="mi" role="option" data-act="shAdd" data-arg="' + p.id + '">' + (PEOPLE[p.id] ? av(p.id, 'av-20') : '<span class="av av-20">' + I('users', 'ico-12') + '</span>') + '<span class="mt">' + esc(p.name) + '</span><span class="sub">' + esc(p.sub) + '</span></button>'; }).join('') + '</div>';
  else if (q) h += '<p class="s">No one in Ostrander matches “' + esc(x.q) + '”.</p>';
  if (x.pending.length) h += '<label class="sr" for="sh-msg">Message</label><textarea class="inp sh-msg" id="sh-msg" rows="2" placeholder="Add a message (optional)" data-in="shMsg">' + esc(x.msg || '') + '</textarea>';
  var rows = [{ who: T.owner, access: 'owner' }].concat(x.draft, x.pending.map(function (p) { return Object.assign({ pending: true }, p); }));
  var changed = JSON.stringify(x.draft) !== JSON.stringify(T.shares) || !!x.verifiedOnly !== !!T.verifiedOnly || (x.link || 'restricted') !== (T.linkAccess || 'restricted');
  h += '<div class="sh-sec">People with access</div><div class="sh-list">' + rows.map(function (s, i) {
    var dir = DIRECTORY.find(function (d) { return d.id === s.who; }), biz = dir && dir.biz;
    var sel = s.access === 'owner' ? '<span class="s">Owner</span>' : '<select class="dv-sel" data-change="shAccess" data-who="' + s.who + '" aria-label="Access for ' + esc(dir ? dir.name : s.who) + '"><option value="view"' + (s.access === 'view' ? ' selected' : '') + '>Can view</option><option value="check"' + (s.access === 'check' ? ' selected' : '') + '>Can check answers</option></select><button class="ib" data-act="shRemove" data-arg="' + s.who + '" aria-label="Remove">' + I('x', 'ico-14') + '</button>';
    return '<div class="sh-r">' + (PEOPLE[s.who] ? av(s.who, 'av-28') : '<span class="av av-28">' + I('users', 'ico-14') + '</span>') + '<div class="grow"><div class="pk-n">' + esc(dir ? dir.name : PEOPLE[s.who].name) + (s.pending ? ' <span class="s">· new</span>' : '') + (s.checker ? ' <span class="s">· reviewer</span>' : '') + '</div><div class="s">' + esc(dir ? dir.sub : '') + '</div></div>' + sel + '</div>';
  }).join('') + '</div>'
    + '<div class="sh-sec">General access</div><div class="sh-gen"><span class="sh-gen-ic">' + I(x.link === 'org' ? 'users' : 'lock', 'ico-14') + '</span><span class="sh-gen-m"><label class="sr" for="sh-link">Who can open the link</label><select class="dv-sel sh-gen-sel" id="sh-link" data-change="shLink"><option value="restricted"' + (x.link !== 'org' ? ' selected' : '') + '>Only people added</option><option value="org"' + (x.link === 'org' ? ' selected' : '') + '>Anyone at Ostrander with the link</option></select><span class="s">' + (x.link === 'org' ? 'They can view it. People outside the company can’t open it.' : 'Only the people above can open it.') + '</span></span></div>'
    + '<label class="swrow"><input type="checkbox" data-change="shVer"' + (x.verifiedOnly ? ' checked' : '') + '><span class="sw" aria-hidden="true"><i></i></span><span>Show verified cells only<span class="s">' + (x.verifiedOnly ? 'People who can view see verified answers. The rest show a dash until Legal verifies them.' : 'Unverified answers are shown too, each marked “Not yet verified by Legal”.') + '</span></span></label>'
    + '<div class="f sh-f"><button class="btn sh-pill" data-act="copyLink">' + I('link', 'ico-14') + 'Copy link</button><span class="grow"></span>' + (x.pending.length || changed ? '<button class="btn sh-pill" data-act="closeModal">Cancel</button><button class="btn btn-p sh-pill" data-act="shSave">' + (x.pending.length ? 'Share with ' + pl(x.pending.length, 'person', 'people') : 'Save changes') + '</button>' : '<button class="btn btn-p sh-pill" data-act="shSave">Done</button>') + '</div>';
  return h;
};
INPUT.shq = function (el) { S.shr.q = el.value; var pos = el.selectionStart; render(); var i = $('#sh-q'); if (i) { i.focus(); i.setSelectionRange(pos, pos); } };
CHANGE.shAccess = function (el) { var who = el.dataset.who, s = S.shr.pending.find(function (p) { return p.who === who; }) || S.shr.draft.find(function (p) { return p.who === who; }); s.access = el.value; render(); };
CHANGE.shVer = function (el) { S.shr.verifiedOnly = el.checked; render(); };
ACTS({
  share: function () { var T = curT(); S.shr = { q: '', pending: [], draft: JSON.parse(JSON.stringify(T.shares)), verifiedOnly: T.verifiedOnly, link: T.linkAccess || 'restricted', msg: '' }; modal('share', null, 'mid sh-dlg'); },
  shAdd: function (el) { var d = DIRECTORY.find(function (x) { return x.id === el.dataset.arg; }); S.shr.pending.push({ who: d.id, access: d.biz ? 'view' : 'check' }); S.shr.q = ''; render(); var i = $('#sh-q'); if (i) i.focus(); },
  shRemove: function (el) { var w = el.dataset.arg; S.shr.pending = S.shr.pending.filter(function (p) { return p.who !== w; }); S.shr.draft = S.shr.draft.filter(function (p) { return p.who !== w; }); render(); },
  shSave: function () {
    var T = curT(), x = S.shr, n = x.pending.length, changed = JSON.stringify(x.draft) !== JSON.stringify(T.shares) || !!x.verifiedOnly !== !!T.verifiedOnly || (x.link || 'restricted') !== (T.linkAccess || 'restricted'); T.verifiedOnly = x.verifiedOnly; T.linkAccess = x.link;
    var gone = T.shares.filter(function (s) { return !x.draft.some(function (d) { return d.who === s.who; }); }).map(function (s) { return s.who; });
    T.shares = x.draft; T.checkers = (T.checkers || []).filter(function (p) { return gone.indexOf(p) < 0; });
    gone.forEach(function (p) { Object.keys(T.assigned).forEach(function (id) { if (T.assigned[id] && T.assigned[id].who === p) delete T.assigned[id]; }); });
    x.pending.forEach(function (p) { var who = p.who === 'proc' ? 'priya' : p.who; if (!T.shares.some(function (s) { return s.who === who; })) T.shares.push({ who: who, access: p.access }); T.unseen[who] = true; });
    closeModal(); if (n) toast('Shared with ' + x.pending.map(function (p) { return DIRECTORY.find(function (d) { return d.id === p.who; }).name; }).join(', ') + '. They find it in History, under Shared with you.'); else if (changed) toast('Access saved.');
  },
  copyLink: function () { var link = 'https://clavia.ostrander.co/t/' + curT().id; try { navigator.clipboard.writeText(link).then(function () { toast(curT().linkAccess === 'org' ? 'Link copied. Anyone at Ostrander can open it.' : 'Link copied. Only people you share with can open it.'); }, function () { toast('Link: ' + link); }); } catch (e) { toast('Link: ' + link); } }
});

/* ---------- small ones ---------- */
MODALS.rename = function () { return '<h3 id="dlg-t">Rename table</h3><label class="fl" for="rn">Name</label><input class="inp" id="rn" maxlength="100" value="' + esc(S.modal.name) + '" autofocus data-enter="doRename"><div class="f"><button class="btn" data-act="closeModal">Cancel</button><button class="btn btn-p" data-act="doRename">Rename</button></div>'; };
MODALS.betterCopy = function () { var d = DOCS[S.modal.id]; return '<h3 id="dlg-t">Upload a better copy</h3><p>' + esc(d.file) + ' is a scanned image with no text. Upload a PDF or Word copy and Clavia reads it again.</p><label class="drop" for="bc-in">' + I('upload', 'ico-20') + '<b>Choose a file</b><span>PDF or Word</span><input id="bc-in" type="file" class="sr" accept=".pdf,.doc,.docx" data-change="bcFile"></label><div class="up-or">Or <button class="link" data-act="bcSample">use ' + esc(d.n.replace(' (scan)', '')) + '.pdf</button></div><div class="f"><button class="btn" data-act="closeModal">Cancel</button></div>'; };
function replaceCopy(name) { var T = curT(), d = DOCS[S.modal.id]; d.unreadable = false; d.file = name; d.n = d.n.replace(' (scan)', ''); d._doc = null; closeModal(); toast('Reading ' + name + '…'); setTimeout(function () { fillRow(T, d.id); toast(d.n + ' read. Its answers are in the table.'); }, 900); }
CHANGE.bcFile = function (el) { if (el.files && el.files[0]) replaceCopy(el.files[0].name); };
ACTS({
  doRename: function () { var v = $('#rn').value.trim(); if (v) { var T = curT(); CHATS.forEach(function (C) { if (C.tableId === T.id && C.title === T.name) C.title = v; }); T.name = v; } closeModal(); },
  bcSample: function () { var d = DOCS[S.modal.id]; replaceCopy(d.n.replace(' (scan)', '') + '.pdf'); }
});

/* columns are not reordered in the manager */

/* a typed row becomes a real column once you leave it complete */
var cbDownRow = null;
document.addEventListener('pointerdown', function (e) { cbDownRow = e.target.closest ? e.target.closest('.cb-r') : null; }, true);
document.addEventListener('pointerup', function () { setTimeout(function () { cbDownRow = null; }, 0); }, true);
document.addEventListener('input', function (e) { if (e.target.classList && e.target.classList.contains('cb-oi') && /,$/.test(e.target.value)) ACT.optAdd(e.target, e); });
document.addEventListener('focusout', function (e) {
  if (e.target.classList && e.target.classList.contains('cb-oi') && e.target.value.trim()) { var oi = e.target; setTimeout(function () { if (S.cols && document.body.contains(oi)) ACT.optAdd(oi, { type: 'focusout' }); }, 0); return; }
  var r = e.target.closest && e.target.closest('.cb-r.blank'); if (!r || !S.cols) return;
  setTimeout(function () {
    if (!S.cols || cbDownRow === r || (document.activeElement && r.contains(document.activeElement))) return;
    var i = +(r.querySelector('[data-i]') || {}).dataset.i, d = S.cols.rows[i];
    if (!d || !rowReady(d)) return;
    var k = commitRow(d); S.cols.rows.splice(i, 1);
    var a = document.activeElement, id = a && a.id; render(); if (id) { var n = document.getElementById(id); if (n) n.focus(); }
    if (k) toast(cdef(k).name + ' added.');
  }, 0);
});
