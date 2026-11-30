/* ---------- one "Needs review" signal, Review ▾ (Verify or Flag) on every answer, a progress line, and reviewing one by one in the document panel ----------
   Medium and low confidence, and To check, all read as Needs review. A flag is a person saying someone should look at it. */
function needsRev(T, x) {
  if (!x || x.manual || x.state === 'v' || x.state === 'nic' || x.state === 'ur') return false;
  if (x.state === 'tc') return true;
  var b = confBand(confPct(T, x)); return b === 'mid' || b === 'low';
}
/* still waiting on review: needs review and nobody has flagged it yet */
function revOpen(T, x) { return needsRev(T, x) && !x.flag; }
function nrIcon() { return '<span class="nr-ic" aria-hidden="true">' + STATE.tc.svg + '</span>'; }
function flIcon() { return '<span class="fl-ic" aria-hidden="true">' + I('flag', 'ico-12') + '</span>'; }
/* every answer that still needs review, row by row in the table's order */
function revList(T) {
  var out = [];
  rowOrder(T).forEach(function (id) { visibleCols(T).forEach(function (c) { if (c !== 'pb' && revOpen(T, T.cells[id] && T.cells[id][c])) out.push([id, c]); }); });
  return out;
}
function revMine(T, list) { return list.filter(function (q) { return T.assigned[q[0]] && T.assigned[q[0]].who === S.viewer; }); }

/* the cell: a red flag when someone flagged it, otherwise one amber dot when it needs review */
var RV_MARK = confMark;
confMark = function (T, cell) {
  if (cv2()) return RV_MARK(T, cell);
  if (cell && cell.flag) return '<span class="fl-gflag" role="img" aria-label="Flagged" data-tip="Flagged">' + I('flag', 'ico-12') + '</span>';
  return needsRev(T, cell) ? '<span class="cdot mid" role="img" aria-label="Needs review" data-tip="Needs review"></span>' : '';
};

/* the table: Review N answers beside Save (yours first when rows are assigned to you), and a progress line in place of the confidence key */
var RV_RT = renderTable;
renderTable = function (T) {
  var h = RV_RT(T); if (!T || !T.cells || cv2()) return h;
  var mode = modeOf(T), ids = liveDocs(T).filter(function (id) { return T.cells[id]; }), cols = visibleCols(T).filter(function (c) { return c !== 'pb' && !isRec(T, c); }), tot = 0, ver = 0, nr = 0, fl = 0;
  ids.forEach(function (id) { cols.forEach(function (c) { var x = T.cells[id][c]; if (!x) return; tot++; if (x.state === 'v') ver++; if (revOpen(T, x)) nr++; if (x.flag) fl++; }); });
  var mine = ids.filter(function (id) { return T.assigned[id] && T.assigned[id].who === S.viewer; }).length;
  var line = '<div class="g-legend pg" role="status" aria-label="Progress"><span class="pg-bar" aria-hidden="true"><i style="width:' + Math.round(ver / Math.max(1, tot) * 100) + '%"></i></span>'
    + '<span class="pg-i">' + ver + ' of ' + tot + ' answers verified</span>'
    + (nr ? '<span class="pg-sep" aria-hidden="true">·</span><button class="pg-i pg-b" data-act="filter" data-arg="nr"><i class="cdot mid" aria-hidden="true"></i>' + nr + ' need' + (nr === 1 ? 's' : '') + ' review</button>' : '')
    + (fl ? '<span class="pg-sep" aria-hidden="true">·</span><button class="pg-i pg-b pg-fl" data-act="filter" data-arg="fl">' + I('flag', 'ico-12') + fl + ' flagged</button>' : '')
    + (mine ? '<span class="pg-sep" aria-hidden="true">·</span><span class="pg-i">' + mine + ' assigned to you</span>' : '') + '</div>';
  h = h.replace(/<div class="g-legend" aria-label="Confidence key">[\s\S]*?<\/span><\/div>/, line);
  if (nr && mode !== 'view') {
    var my = revMine(T, revList(T)).length, lbl = my && my < nr ? 'Review your ' + my : 'Review ' + pl(nr, 'answer');
    h = h.replace('<button class="btn btn-sm tb-run tb-save"', '<button class="btn btn-sm tb-run tb-rev" data-act="revGo">' + I('check', 'ico-14') + lbl + '</button><button class="btn btn-sm tb-run tb-save"');
  }
  return h;
};

/* the card: Flagged, or Needs review with the reason when Clavia has one, under the answer */
var RV_POP = renderPop;
renderPop = function () {
  var h = RV_POP(); if (!h || cv2() || !S.sel || S.editing) return h;
  var T = curT(), id = S.sel.r, c = S.sel.c, x = T.cells[id] && T.cells[id][c]; if (!x) return h;
  if (S.cmFlagFor === id + '|' + c) h = h.replace('placeholder="Add a comment"', 'placeholder="Say why you flagged it (optional)"');
  var line = '';
  if (x.flag) line = '<div class="nr-head fl-head">' + flIcon() + '<span>Flagged</span></div>';
  else if (needsRev(T, x)) { var w = x.state === 'tc' ? shownWhy(T, DOCS[id], c) : ''; line = '<div class="nr-head">' + nrIcon() + '<span>Needs review</span>' + (w ? '<span class="nr-w">· ' + esc(w) + '</span>' : '') + '</div>'; }
  if (!line) return h;
  var i = h.indexOf('<div class="cellc-l'); if (i < 0) i = h.indexOf('<div class="cellc-meta">');
  return i < 0 ? h : h.slice(0, i) + line + h.slice(i);
};

/* the document panel: Review ▾ or Flagged ▾ on each answer, Flagged or Needs review in its details, and the step-through bar while reviewing */
function revAt() {
  var R = S.rev; if (!R || !S.doc) return -1;
  var k = R.list.findIndex(function (q) { return q[0] === S.doc.r && q[1] === S.doc.c; });
  if (k < 0) k = R.list.findIndex(function (q) { return q[0] === S.doc.r; });
  return k;
}
var RV_DOC = renderDoc;
renderDoc = function (T) {
  var h = RV_DOC(T); if (cv2() || !S.doc) return h;
  var r = S.doc.r, i = revAt(), cur = i >= 0 ? S.rev.list[i] : null;
  h = h.replace(/<button class="btn btn-sm" data-act="quickVerify" data-arg="(\w+)">[\s\S]*?<\/button>/g, function (m, c) {
    var x = T.cells[r][c];
    if (x.flag) return '<button class="btn btn-sm dva-flagd" data-act="flagMenu" data-arg="' + c + '" aria-haspopup="menu" aria-label="Flagged. Options">' + I('flag', 'ico-12') + 'Flagged' + I('chevD', 'ico-12') + '</button>';
    return '<button class="btn btn-sm' + (cur && cur[1] === c ? ' btn-p' : '') + ' dva-rev" data-act="reviewMenu" data-arg="' + c + '" aria-haspopup="menu">Review' + I('chevD', 'ico-12') + '</button>';
  });
  var fx = T.cells[r][S.doc.c];
  h = h.replace(/<span class="dva-f"><span class="cdot (hi|mid|low)"><\/span>\d+% confidence<\/span>/g, function (m, b) {
    if (fx && fx.flag) return '<span class="dva-f fl-f">' + flIcon() + 'Flagged</span>';
    return b === 'hi' ? '' : '<span class="dva-f nr-f">' + nrIcon() + 'Needs review</span>';
  });
  if (S.cmFlagFor === r + '|' + S.doc.c) h = h.replace('placeholder="Add a comment"', 'placeholder="Say why you flagged it (optional)"');
  if (i < 0) return h;
  var R = S.rev, n = R.list.length;
  var bar = '<div class="rv-bar" role="group" aria-label="Reviewing answers">' + nrIcon() + '<span>' + (R.mine ? 'Yours to review' : 'Needs review') + '</span><b>' + (i + 1) + ' of ' + n + '</b><span class="grow"></span>'
    + '<button class="ib rv-nav" data-act="revStep" data-arg="-1" aria-label="Previous" data-tip="Previous"' + (i ? '' : ' disabled') + '>' + I('chevL', 'ico-14') + '</button>'
    + '<button class="ib rv-nav" data-act="revStep" data-arg="1" aria-label="Next" data-tip="Next"' + (i < n - 1 ? '' : ' disabled') + '>' + I('chevR', 'ico-14') + '</button>'
    + '<button class="btn btn-sm rv-done" data-act="revEnd">Done</button></div>';
  return h.replace('<aside class="dv-ans" aria-label="Answers in this row">', '$&' + bar);
};
function revGoTo(i) { var q = S.rev.list[i]; openDocAt(q[0], q[1]); }
/* after a decision on the answer under review: the next one that still needs it, or the end */
function revNext(at) {
  var T = curT(), R = S.rev, list = R.list, left = function (j) { var q = list[j]; return revOpen(T, T.cells[q[0]][q[1]]); };
  var nx = -1; for (var j = at + 1; j < list.length; j++) if (left(j)) { nx = j; break; }
  if (nx < 0) for (j = 0; j < at; j++) if (left(j)) { nx = j; break; }
  if (nx >= 0) { setTimeout(function () { if (S.rev) revGoTo(nx); }, 450); return; }
  var rest = (R.rest || []).filter(function (q) { return revOpen(T, T.cells[q[0]][q[1]]); }), n = list.length;
  S.rev = null;
  if (rest.length) { S.revRest = rest; toast('Your ' + pl(n, 'answer') + (n === 1 ? ' is' : ' are') + ' reviewed', null, { act: 'revRest', arg: '', label: 'Review the other ' + rest.length }); }
  else toast('All ' + pl(n, 'answer') + ' reviewed', null, { act: 'closeDoc', arg: '', label: 'Back to table' });
  render();
}
/* where a menu choice applies: the answer named in the panel, or the open card */
function flCtx(el) {
  var T = curT(), c = el && el.dataset.arg;
  if (c && S.doc) return { T: T, id: S.doc.r, key: c, panel: true, cell: T.cells[S.doc.r][c] };
  return { T: T, id: S.sel.r, key: S.sel.c, panel: !!S.doc, cell: T.cells[S.sel.r][S.sel.c] };
}
var RV_QV = ACT.quickVerify, RV_CLOSE = ACT.closeDoc, RV_SAVE = ACT.saveEdit, RV_SEND = ACT.cxSend, RV_DV = doVerify;
/* verifying settles a flag too */
doVerify = function (T, id, key) {
  var cell = T.cells[id][key], had = !!cell.flag; cell.flag = null;
  var r = RV_DV(T, id, key); if (had) cell.hist[cell.hist.length - 1].what = 'verified it and removed the flag'; return r;
};
ACTS({
  revGo: function () {
    var T = curT(), list = revList(T); if (!list.length) return;
    var mine = revMine(T, list), rest = list.filter(function (q) { return mine.indexOf(q) < 0; });
    S.rev = mine.length && rest.length ? { list: mine, rest: rest, mine: true } : { list: list }; revGoTo(0);
  },
  revRest: function () { var rest = S.revRest || []; S.revRest = null; S.toast = null; if (!rest.length) return; S.rev = { list: rest }; revGoTo(0); },
  revStep: function (el) { var i = revAt() + +el.dataset.arg; if (i >= 0 && i < S.rev.list.length) revGoTo(i); },
  revEnd: function () { S.rev = null; render(); },
  closeDoc: function (el, e) { S.rev = null; S.cmFlagFor = null; return RV_CLOSE(el, e); },
  /* Review ▾: Verify or Flag; Flagged ▾: Verify or Remove flag */
  reviewMenu: function (el, e) {
    if (e) e.stopPropagation(); var c = el.dataset.arg || '';
    openMenu(el, [{ t: 'Verify', icon: 'check', act: c ? 'quickVerify' : 'verify', arg: c }, { t: 'Flag', icon: 'flag', act: 'flagSet', arg: c }], 'review', null, { w: 160 });
  },
  flagMenu: function (el, e) {
    if (e) e.stopPropagation(); var c = el.dataset.arg || '';
    openMenu(el, [{ t: 'Verify', icon: 'check', act: c ? 'quickVerify' : 'verify', arg: c }, { t: 'Remove flag', icon: 'x', act: 'flagOff', arg: c }], 'flag', null, { w: 170 });
  },
  /* Flag: marks it at once, then asks why in the comment box; under review it moves on like Verify */
  flagSet: function (el, e) {
    if (e && e.stopPropagation) e.stopPropagation();
    var f = flCtx(el), x = f.cell, at = f.panel && S.rev ? revAt() : -1; S.menu = null;
    var wasV = x.state === 'v'; if (wasV) { x.state = 'nyv'; x.by = null; }
    x.flag = { by: S.viewer, when: clock() };
    x.hist.push({ who: PEOPLE[S.viewer].name, what: wasV ? 'flagged it and removed the verification' : 'flagged it', when: clock() });
    recalcDead(f.T, f.id);
    if (at >= 0) { render(); revNext(at); return; }
    S.cmFlagFor = f.id + '|' + f.key;
    if (f.panel) { S.doc.c = f.key; S.sel = { r: f.id, c: f.key }; S.doc.more = S.doc.more || {}; S.doc.more[f.key] = true; S.doc.tabs = S.doc.tabs || {}; S.doc.tabs[f.key] = 'cm'; S.doc.jump = false; S.doc.still = Date.now() + 1000; render(); var ta = $('.dv-ans textarea.cx-in'); if (ta) ta.focus(); return; }
    S.cmBox = { r: f.id, c: f.key }; S.pop = true; render(); var t = $('#cx-' + f.id + '-' + f.key); if (t) t.focus();
  },
  flagOff: function (el, e) {
    if (e && e.stopPropagation) e.stopPropagation();
    var f = flCtx(el); S.menu = null; f.cell.flag = null; if (S.cmFlagFor === f.id + '|' + f.key) S.cmFlagFor = null;
    f.cell.hist.push({ who: PEOPLE[S.viewer].name, what: 'removed the flag', when: clock() }); render();
  },
  /* the first comment written after flagging carries the flag, so the thread says why */
  cxSend: function (el, e) {
    var k = S.cmFlagFor, cell = null, n = 0;
    if (k) { var a = k.split('|'), T = curT(); cell = T.cells[a[0]] && T.cells[a[0]][a[1]]; n = cell ? cmThreads(cell).length : 0; }
    var r = RV_SEND(el, e);
    if (cell && cell.flag && cmThreads(cell).length > n) { cmThreads(cell)[cmThreads(cell).length - 1].flag = true; S.cmFlagFor = null; render(); }
    return r;
  },
  /* verifying the answer under review moves on to the next one that still needs it */
  quickVerify: function (el, e) {
    var at = S.rev && !cv2() ? revAt() : -1; RV_QV(el, e); if (at < 0) return; revNext(at);
  },
  /* so does saving an edit, which verifies it */
  saveEdit: function (el, e) {
    var at = S.rev && !cv2() ? revAt() : -1, q = at >= 0 ? S.rev.list[at] : null; RV_SAVE(el, e);
    if (q && !revOpen(curT(), curT().cells[q[0]][q[1]])) revNext(at);
  }
});
/* comments: the flag's comment carries a small tag */
var RV_CARD = cxCard;
cxCard = function (T, r, c, t, mode) { var h = RV_CARD(T, r, c, t, mode); return t.flag ? h.replace('<div class="cx-t">', '<div class="fl-tag">' + I('flag', 'ico-12') + 'Flagged</div><div class="cx-t">') : h; };

/* the export: Status says Needs review or Flagged, and Excel adds where each answer comes from */
function revSrcText(T, id, c) {
  if (isRec(T, c)) return 'Contract record';
  return cvSources(T, id, c).map(function (q) { return q.pid + ' ' + q.h + ', p. ' + q.page + ': “' + String(q.t || '').replace(/\s+/g, ' ').trim() + '”'; }).join('\n');
}
function revStatus(T, e) { return e.rec ? 'From the record' : e.flag ? 'Flagged' : needsRev(T, e) ? 'Needs review' : STATE[e.state].w; }
var RV_EXP = MODALS.exportDlg;
MODALS.exportDlg = function () {
  var h = RV_EXP(); var x = S.exp; if (cv2() || !x || !x.done || !x.status) return h;
  var T = curT(), cols = T.cols.filter(function (c) { return x.cols[c]; }), ids = expIds(T).slice(0, 5), src = x.fmt === 'xlsx';
  var head = '<tr><th>Contract</th>' + cols.map(function (c) { return '<th>' + esc(colName(T, c)) + '</th>' + (c !== 'pb' ? '<th>Status</th>' + (src ? '<th>Source</th>' : '') : ''); }).join('') + '</tr>';
  var body = ids.map(function (id) {
    return '<tr><td>' + esc(DOCS[id].n) + '</td>' + cols.map(function (c) {
      var e = T.cells[id][c];
      if (c === 'pb') return '<td>' + esc(PB(T, id).res) + '</td>';
      if (x.verOnly && e.state !== 'v') return '<td>–</td><td></td>' + (src ? '<td></td>' : '');
      return '<td>' + (x.links && e.src ? '<u>' + esc(e.ans || 'Not in contract') + '</u>' : esc(e.ans || 'Not in contract')) + '</td><td class="xl-st' + (e.flag ? ' fl' : needsRev(T, e) ? ' nr' : e.state === 'v' ? ' v' : '') + '">' + revStatus(T, e) + '</td>' + (src ? '<td class="xl-src">' + esc(revSrcText(T, id, c)) + '</td>' : '');
    }).join('') + '</tr>';
  }).join('');
  h = h.replace(/<thead>[\s\S]*?<\/thead><tbody>[\s\S]*?<\/tbody>/, '<thead>' + head + '</thead><tbody>' + body + '</tbody>');
  return src ? h.replace(' · with a Status column', ' · with a Status and a Source column after each answer') : h;
};
