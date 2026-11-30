/* ================================================================
   Filter builder: Where / And / Or rules, one level of groups.
   V(T).adv = { conj, items: [rule | { group: true, conj, items: [rule] }] }
   rule = { f, op, val }. The draft lives in S.fd until Apply.
 ================================================================ */
var FSTATUS = { nr: 'Needs review', fl: 'Flagged', nyv: 'Not yet verified', v: 'Verified', nic: 'Not in contract', ur: 'Unreadable' };
var FCONF = { hi: 'High (>90%)', mid: 'Medium (60–90%)', low: 'Low (<60%)' };
function fFields(T) {
  var out = [{ k: 'name', t: 'Contract', kind: 'text' }, { k: 'cp', t: 'Counterparty', kind: 'text' }, { k: 'dtype', t: 'Document type', kind: 'pick' }];
  T.cols.forEach(function (c) {
    if (c === 'pb') return;
    var d = colDef(T, c), ty = d.type || '';
    out.push({ k: 'c:' + c, t: d.name, kind: ty === 'Date' || ty === 'Calculated' ? 'date' : ty === 'Pick list' || (d.options && d.options.length) ? 'pick' : ty === 'Number' || ty === 'Money' ? 'num' : 'text', ty: ty });
  });
  out.push({ k: 'status', t: 'Cell status', kind: 'state' });
  if (T.cols.indexOf('pb') >= 0) out.push({ k: 'pb', t: 'Playbook flag', kind: 'pick' });
  out.push({ k: 'asg', t: 'Assigned to', kind: 'pick' });
  return out;
}
function fField(T, k) { return fFields(T).filter(function (f) { return f.k === k; })[0] || fFields(T)[0]; }
var FOPS = {
  text: [['has', 'Contains'], ['not', 'Does not contain'], ['empty', 'Is empty'], ['some', 'Is not empty']],
  pick: [['is', 'Is'], ['isnt', 'Is not'], ['empty', 'Is empty'], ['some', 'Is not empty']],
  date: [['before', 'Is before'], ['after', 'Is after'], ['empty', 'Is empty'], ['some', 'Is not empty']],
  num: [['gt', 'More than'], ['lt', 'Less than'], ['eq', 'Equals'], ['empty', 'Is empty'], ['some', 'Is not empty']],
  state: [['is', 'Is'], ['isnt', 'Is not']]
};
var FANY = { status: 1, conf: 1, pb: 1, asg: 1, dtype: 1 };
function fValues(T, k) {
  if (k === 'status') return Object.keys(FSTATUS).map(function (s) { return [s, FSTATUS[s]]; });
  if (k === 'conf') return Object.keys(FCONF).map(function (s) { return [s, FCONF[s]]; });
  if (k === 'pb') return [['Within', 'Within'], ['Fallback', 'Fallback'], ['Outside', 'Outside']];
  if (k === 'asg') return [['', 'No one']].concat(['grace', 'matt', 'roger', 'sofia', 'priya'].map(function (p) { return [p, PEOPLE[p].name]; }));
  var seen = {};
  liveDocs(T).forEach(function (id) { var t = fRaw(T, id, k); if (t) seen[t] = (seen[t] || 0) + 1; });
  return Object.keys(seen).sort().slice(0, 40).map(function (t) { return [t, t]; });
}
/* the text a rule compares against, '' when the cell is empty */
function fRaw(T, id, k) {
  var d = DOCS[id];
  if (k === 'name') return d.n; if (k === 'cp') return d.cp || ''; if (k === 'dtype') return d.t || '';
  if (k.indexOf('c:') === 0) { var c = T.cells[id] && T.cells[id][k.slice(2)]; return c && c.state !== 'nic' && c.state !== 'ur' && c.ans ? String(c.ans) : ''; }
  return '';
}
function fDate(T, id, c) {
  var t = fRaw(T, id, 'c:' + c), d = parseDay(t.split(' or ')[0]); if (d) return +d;
  var n = Date.parse(t); return t && !isNaN(n) ? n : null;
}
/* a number answer as days (periods) or dollars (amounts), so "notice period more than 60" or "cap more than 1000000" can be asked */
function fNum(T, id, c) {
  var t = fRaw(T, id, 'c:' + c); if (!t) return null;
  if (colDef(T, c).type === 'Money') { var m = t.match(/\$\s?([\d,]+(?:\.\d+)?)/); return m ? parseFloat(m[1].replace(/,/g, '')) : null; }
  var v = sortVal(T, id, c); return typeof v === 'number' ? v : null;
}
function fLive(r) { return r.op === 'empty' || r.op === 'some' || (r.val != null && r.val !== '' && r.val !== undefined) || (r.f === 'asg' && (r.op === 'is' || r.op === 'isnt') && r.val === ''); }
function fRule(T, id, r) {
  var k = r.f, op = r.op, row = T.cells[id] || {};
  if (k === 'status' || k === 'conf') {
    var any = visibleCols(T).some(function (c) { var x = row[c]; if (!x) return false; if (k === 'status') return fStat(T, x, r.val); if (x.manual || x.state === 'nic' || x.state === 'ur' || x.state === 'v') return false; return confBand(confPct(T, x)) === r.val; });
    if (op !== 'isnt') return any;
    return visibleCols(T).some(function (c) { var x = row[c]; if (!x) return false; if (k === 'status') return !fStat(T, x, r.val); if (x.manual || x.state === 'nic' || x.state === 'ur' || x.state === 'v') return false; return confBand(confPct(T, x)) !== r.val; });
  }
  if (k === 'pb') { var fl = pbFlags(T, id), any = !!(fl.Outside || fl.Fallback), hit = r.val === 'Within' ? !any : !!fl[r.val]; return op === 'isnt' ? !hit : op === 'empty' ? !any : op === 'some' ? any : hit; }
  if (k === 'asg') { var who = T.assigned[id] ? T.assigned[id].who : ''; return op === 'isnt' ? who !== r.val : op === 'empty' ? !who : op === 'some' ? !!who : who === r.val; }
  var t = fRaw(T, id, k);
  if (op === 'empty') return !t; if (op === 'some') return !!t;
  if (op === 'has') return t.toLowerCase().indexOf(String(r.val).toLowerCase()) >= 0;
  if (op === 'not') return t.toLowerCase().indexOf(String(r.val).toLowerCase()) < 0;
  if (op === 'is') return t === r.val; if (op === 'isnt') return t !== r.val;
  if (op === 'gt' || op === 'lt' || op === 'eq') { var nv = fNum(T, id, k.slice(2)), want = parseFloat(String(r.val).replace(/[,$\s]/g, '')); if (nv == null || isNaN(want)) return false; return op === 'gt' ? nv > want : op === 'lt' ? nv < want : nv === want; }
  if (op === 'before' || op === 'after') { var n = fDate(T, id, k.slice(2)), lim = Date.parse(r.val); if (n == null || isNaN(lim)) return false; return op === 'before' ? n < lim : n > lim; }
  return true;
}
function fSet(T, id, set) {
  var live = set.items.filter(function (it) { return it.group ? it.items.some(fLive) : fLive(it); });
  if (!live.length) return true;
  var test = function (it) { return it.group ? fSet(T, id, it) : fRule(T, id, it); };
  return set.conj === 'or' ? live.some(test) : live.every(test);
}
function advCount(v) { if (!v.adv) return 0; var n = 0; v.adv.items.forEach(function (it) { if (it.group) n += it.items.filter(fLive).length; else if (fLive(it)) n++; }); return n; }
function advCols(v) { var o = {}; if (v.adv) v.adv.items.forEach(function (it) { (it.group ? it.items : [it]).forEach(function (r) { if (fLive(r) && r.f.indexOf('c:') === 0) o[r.f.slice(2)] = 1; }); }); return o; }

/* ---------- the builder ---------- */
function fNewRule(T, k) { var f = k ? fField(T, k) : fFields(T)[0]; return { f: f.k, op: FOPS[f.kind][0][0], val: '' }; }
function fGet(path) { var p = String(path).split('.'), it = S.fd.items[+p[0]]; return p.length > 1 ? it.items[+p[1]] : it; }
function fRuleRow(T, r, path, first, conj, owner) {
  var f = fField(T, r.f), ops = FOPS[f.kind], needs = r.op !== 'empty' && r.op !== 'some';
  var lead = first ? '<span class="fb-w">Where</span>' : conj === 'second'
    ? '<select class="fb-w fb-c" data-change="fbConj" data-p="' + owner + '" aria-label="And or Or"><option value="and"' + (fConj(owner) === 'and' ? ' selected' : '') + '>And</option><option value="or"' + (fConj(owner) === 'or' ? ' selected' : '') + '>Or</option></select>'
    : '<span class="fb-w">' + (fConj(owner) === 'or' ? 'Or' : 'And') + '</span>';
  var val = !needs ? '<span class="fb-v fb-none"></span>'
    : f.kind === 'text' ? '<input class="fb-v" data-change="fbVal" data-p="' + path + '" value="' + esc(r.val || '') + '" placeholder="Type a value" aria-label="Value">'
    : f.kind === 'num' ? '<input class="fb-v" type="number" min="0" data-change="fbVal" data-p="' + path + '" value="' + esc(r.val || '') + '" placeholder="' + (f.ty === 'Money' ? 'Amount in $' : 'Days') + '" aria-label="' + (f.ty === 'Money' ? 'Amount in dollars' : 'Number of days') + '">'
    : f.kind === 'date' ? '<input class="fb-v" type="date" data-change="fbVal" data-p="' + path + '" value="' + esc(r.val || '') + '" aria-label="Date">'
    : '<select class="fb-v' + (r.val === '' && r.f !== 'asg' ? ' ph' : '') + '" data-change="fbVal" data-p="' + path + '" aria-label="Value">' + (r.f !== 'asg' ? '<option value=""' + (r.val === '' ? ' selected' : '') + '>Select</option>' : '') + fValues(T, r.f).map(function (o) { return '<option value="' + esc(o[0]) + '"' + (r.val === o[0] ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select>';
  return '<div class="fb-r">' + lead + '<div class="fb-seg">'
    + '<select class="fb-f" data-change="fbField" data-p="' + path + '" aria-label="Field">' + fFields(T).map(function (o) { return '<option value="' + o.k + '"' + (o.k === r.f ? ' selected' : '') + '>' + esc(o.t) + '</option>'; }).join('') + '</select>'
    + '<select class="fb-o" data-change="fbOp" data-p="' + path + '" aria-label="Condition">' + ops.map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === r.op ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select>'
    + val + '</div>'
    + (String(path).indexOf('.') < 0 ? '<button class="ib fb-i" data-act="fbWrap" data-arg="' + path + '" data-keep-menu="1" aria-label="Turn into a group" data-tip="Turn into a group">' + '<span class="fb-gl" aria-hidden="true">{+}</span>' + '</button>' : '<span class="fb-i"></span>')
    + '<button class="ib fb-i" data-act="fbDel" data-arg="' + path + '" data-keep-menu="1" aria-label="Remove filter" data-tip="Remove">' + I('trash', 'ico-14') + '</button></div>';
}
function fConj(owner) { return owner === 'top' ? S.fd.conj : S.fd.items[+owner].conj; }
/* one-click filters for what the grid marks: Needs review, Flagged, playbook flags, my rows */
function fQuick(T) {
  var q = [{ t: 'Needs review', r: { f: 'status', op: 'is', val: 'nr' } }, { t: 'Flagged', r: { f: 'status', op: 'is', val: 'fl' } }];
  if (T.cols.indexOf('pb') >= 0) q.push({ t: 'Playbook flag', r: { f: 'pb', op: 'is', val: '' }, pick: true });
  q.push({ t: 'Assigned to me', r: { f: 'asg', op: 'is', val: S.viewer } });
  return q;
}
/* a cell's status as the filter reads it: Needs review and Flagged are worked out, the rest are the stored state */
function fStat(T, x, val) { if (val === 'nr') return needsRev(T, x); if (val === 'fl') return !!x.flag; if (val === 'nyv') return x.state === 'nyv' && !needsRev(T, x) && !x.flag; return x.state === val; }
function fSame(a, b) { return a.f === b.f && a.op === b.op && a.val === b.val; }
function fQuickHit(q, it) { return !it.group && (q.pick ? it.f === q.r.f : fSame(it, q.r)); }
function fHasQuick(q) { return S.fd.items.some(function (it) { return fQuickHit(q, it); }); }
function renderFilterBuilder() {
  var T = curT(), d = S.fd, h = '<div class="fb" aria-label="Apply filters"><div class="fb-h"><b>Apply filters</b><button class="ib fb-close" data-act="fbClose" aria-label="Close">' + I('x') + '</button></div>';
  h += '<div class="fb-b">'; /* quick filters removed */
  if (!d.items.length) h += '<p class="fb-empty">No filters yet. Add one to narrow the rows.</p>';
  d.items.forEach(function (it, i) {
    var conj = i === 0 ? null : i === 1 ? 'second' : 'rest';
    if (!it.group) { h += fRuleRow(T, it, i, i === 0, conj, 'top'); return; }
    var lead = i === 0 ? '<span class="fb-w">Where</span>' : i === 1 ? '<select class="fb-w fb-c" data-change="fbConj" data-p="top" aria-label="And or Or"><option value="and"' + (d.conj === 'and' ? ' selected' : '') + '>And</option><option value="or"' + (d.conj === 'or' ? ' selected' : '') + '>Or</option></select>' : '<span class="fb-w">' + (d.conj === 'or' ? 'Or' : 'And') + '</span>';
    h += '<div class="fb-r fb-gr">' + lead + '<div class="fb-g">';
    it.items.forEach(function (r, j) { h += fRuleRow(T, r, i + '.' + j, j === 0, j === 0 ? null : j === 1 ? 'second' : 'rest', String(i)); });
    h += '<button class="fb-add" data-act="fbAddIn" data-arg="' + i + '" data-keep-menu="1">' + I('plus', 'ico-14') + 'Add filter to group</button></div>'
      + '<span class="fb-i"></span><button class="ib fb-i" data-act="fbDel" data-arg="' + i + '" data-keep-menu="1" aria-label="Remove group" data-tip="Remove group">' + I('trash', 'ico-14') + '</button></div>';
  });
  h += '</div><div class="fb-f2"><button class="fb-add" data-act="fbAdd" data-keep-menu="1">' + I('plus', 'ico-14') + 'New filter</button><button class="fb-add" data-act="fbAddGroup" data-keep-menu="1">' + '<span class="fb-gl" aria-hidden="true">{+}</span>' + 'New group</button>'
    + '<span class="grow"></span><button class="btn btn-g" data-act="fbClear" data-keep-menu="1">Clear all</button><button class="btn btn-p" data-act="fbApply">Apply</button></div></div>';
  return h;
}
/* the old quick filters and column filters become rules when the builder opens */
function fFromView(T) {
  var v = V(T), d = v.adv ? JSON.parse(JSON.stringify(v.adv)) : { conj: 'and', items: [] };
  if (v.filter && FSTATUS[v.filter]) d.items.push({ f: 'status', op: 'is', val: v.filter });
  if (v.filter === 'out') d.items.push({ f: 'pb', op: 'is', val: 'Outside' });
  if (v.assignedMe) d.items.push({ f: 'asg', op: 'is', val: S.viewer });
  Object.keys(v.colFilter).forEach(function (k) { var set = v.colFilter[k]; if (!set || !set.length) return; var rs = set.map(function (t) { return { f: 'c:' + k, op: 'is', val: t }; }); d.items.push(rs.length === 1 ? rs[0] : { group: true, conj: 'or', items: rs }); });
  return d;
}
function openFilterBuilder(anchor, addKey) {
  var T = curT(); S.fd = fFromView(T);
  if (addKey || !S.fd.items.length) S.fd.items.push(fNewRule(T, addKey ? 'c:' + addKey : null));
  openMenu(anchor, renderFilterBuilder, 'fb', null, { w: Math.min(760, innerWidth - 16), h: 300, cls: 'fbm', noFocus: true });
}
function fFix(r) { var f = fField(curT(), r.f), ops = FOPS[f.kind].map(function (o) { return o[0]; }); if (ops.indexOf(r.op) < 0) r.op = ops[0]; }
CHANGE.fbField = function (el) { var r = fGet(el.dataset.p); r.f = el.value; r.val = ''; fFix(r); render(); };
CHANGE.fbOp = function (el) { fGet(el.dataset.p).op = el.value; render(); };
CHANGE.fbVal = function (el) { fGet(el.dataset.p).val = el.value; render(); };
CHANGE.fbConj = function (el) { if (el.dataset.p === 'top') S.fd.conj = el.value; else S.fd.items[+el.dataset.p].conj = el.value; render(); };
ACTS({
  filterMenu: function (el) { openFilterBuilder(el); },
  colFilterMenu: function (el) { var b = $('.tbar [data-act=filterMenu]'); if (b) openFilterBuilder(b, el.dataset.arg); },
  fbClose: function () { S.menu = null; S.fd = null; render(); },
  fbAdd: function () {
    /* an empty row is used first: New filter only adds a row once every row has a value */
    var i = S.fd.items.findIndex(function (it) { return !it.group && !fLive(it); });
    if (i < 0) { S.fd.items.push(fNewRule(curT())); render(); i = S.fd.items.length - 1; }
    var v = document.querySelectorAll('.fb-b > .fb-r')[i], f = v && (v.querySelector('.fb-v') || v.querySelector('.fb-f')); if (f) f.focus();
  },
  fbAddGroup: function () { S.fd.items.push({ group: true, conj: 'or', items: [fNewRule(curT())] }); render(); },
  fbAddIn: function (el) { S.fd.items[+el.dataset.arg].items.push(fNewRule(curT())); render(); },
  fbWrap: function (el) { var i = +el.dataset.arg; S.fd.items[i] = { group: true, conj: 'or', items: [S.fd.items[i], fNewRule(curT(), S.fd.items[i].f)] }; render(); },
  fbDel: function (el) {
    var p = String(el.dataset.arg).split('.');
    if (p.length > 1) { var g = S.fd.items[+p[0]]; g.items.splice(+p[1], 1); if (g.items.length === 1) S.fd.items[+p[0]] = g.items[0]; else if (!g.items.length) S.fd.items.splice(+p[0], 1); }
    else S.fd.items.splice(+p[0], 1);
    render();
  },
  fbQuick: function (el) {
    var q = fQuick(curT())[+el.dataset.arg], d = S.fd;
    if (fHasQuick(q)) d.items = d.items.filter(function (it) { return !fQuickHit(q, it); });
    else { d.items = d.items.filter(function (it) { return it.group || fLive(it) || it.f === 'conf' || it.f === 'pb'; }); d.items.push(Object.assign({}, q.r)); }
    render();
  },
  fbClear: function () { S.fd.items = []; S.fd.conj = 'and'; render(); },
  fbApply: function () {
    var T = curT(), v = V(T), d = S.fd;
    d.items = d.items.filter(function (it) { if (it.group) { it.items = it.items.filter(fLive); return it.items.length; } return fLive(it); });
    v.adv = d.items.length ? d : null; v.filter = null; v.colFilter = {}; v.assignedMe = false; S.fd = null; S.menu = null; render();
    var n = rowOrder(T).length; toast(v.adv ? n + ' of ' + liveDocs(T).length + ' contracts match.' : 'Filters cleared.');
  }
});
