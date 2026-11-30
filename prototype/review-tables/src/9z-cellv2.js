/* ================================================================
   Cell view, second version (21 Nov). Only the "Cell view" artboard turns it on
   (window.CELL_V2); the other artboards keep the card and document view they had.
   The card drops the clause snippet: every fact in the reasoning carries a number,
   and the numbers list the clauses below it, one row each, so answers drawn from
   several clauses or documents stay tidy. The state is named in words, edits keep
   Clavia's answer, Verified says when, and Flag and Comments sit in the card.
 ================================================================ */
function cv2() { return !!window.CELL_V2; }

/* why an answer is To check, in words a lawyer can act on */
var CV_TC = {
  ren: 'The end date isn’t written in the contract. It’s worked out from the start date and the term.',
  auto: 'The renewal wording could be read as an option to renew, not an automatic renewal.',
  notice: 'The clause says “at least”, so a longer notice period would also be valid.',
  dead: 'Worked out from two other answers. Check both before relying on it.',
  cap: 'The cap is set by a formula, so the amount depends on fees paid.'
};
function cvTcWhy(T, r, key, cell) {
  if (cell.two) return 'Two clauses give different answers. Pick the one that applies.';
  if (cell.changed) return 'A re-run found a different answer from the one that was verified.';
  if (!cell.ans) return 'Nothing was found, and the rules send that to a person.';
  return CV_TC[key] || 'The wording can be read more than one way.';
}

/* one clause of a document: its page, heading and text */
function cvPara(r, pid) {
  var pages = docOf(r);
  for (var p = 0; p < pages.length; p++) {
    var head = null, items = pages[p].items;
    for (var i = 0; i < items.length; i++) {
      if (items[i].kind === 'h') head = items[i].t;
      if (items[i].id === pid) return { pid: pid, page: pages[p].n, h: items[i].h || (head || '').replace(/^\d+\.\s*/, ''), t: items[i].t };
    }
  }
  return null;
}
/* the first clause under a section heading, e.g. Notices */
function cvSection(r, word) {
  var pages = docOf(r), on = false;
  for (var p = 0; p < pages.length; p++) for (var i = 0; i < pages[p].items.length; i++) {
    var it = pages[p].items[i];
    if (it.kind === 'h') on = new RegExp(word, 'i').test(it.t);
    else if (on && it.id) return it.id;
  }
  return null;
}
/* every clause an answer rests on, in the order the reasoning uses them */
function cvSources(T, id, key) {
  var r = DOCS[id], row = T.cells[id] || {}, cell = row[key], out = [], add = function (pid) { if (!pid || out.some(function (x) { return x.pid === pid; })) return; var p = cvPara(r, pid); if (p) { p.doc = id; out.push(p); } };
  if (!cell || r.unreadable) return out;
  var term = r.T;
  if (key === 'ren' && cell.src && !r.rolling) { add(term + '.1'); add(cell.src.pid); }
  else if (key === 'dead') { add(term + '.1'); add(((row.notice && row.notice.src) || (row.ren && row.ren.src) || {}).pid); add(cvSection(r, 'notices') ? cvSection(r, 'notices').replace(/\.\d+$/, '.3') : null); }
  else if (cell.src) add(cell.src.pid);
  else if (cell.refs) cell.refs.forEach(function (x) { add(x.pid); });
  return out;
}
/* the reasoning with a number after each fact, each number pointing at its clause */
function cvMark(i) { return '<button class="cv-m" data-act="cvSrc" data-arg="' + i + '" aria-label="Source ' + (i + 1) + '">' + (i + 1) + '</button>'; }
function cvWhy(T, id, key, srcs) {
  var r = DOCS[id], row = T.cells[id], cell = row[key];
  if (key === 'dead' && row.ren && row.ren.ans && row.notice && row.notice.ans && srcs.length >= 2) {
    return esc('The current term ends on ' + row.ren.ans + '.') + cvMark(0) + ' ' + esc('Either party must give at least ' + row.notice.ans + '’ written notice before then') + cvMark(1)
      + (srcs[2] ? esc(', and notice counts from when it is received') + cvMark(2) : '') + esc(', so the last day is ' + cell.ans + '.');
  }
  var t = esc(String((cell.edited && cell.ai ? cell.ai.why : cell.why) || '').replace(/\s*\[1\]/g, '').replace(/\s*\((?:clause|clauses) [^)]*\)/gi, ''));
  if (!t) return '';
  var used = {};
  srcs.forEach(function (s, i) {
    var cands = (s.t.match(/\d{1,2} [A-Z][a-z]{2,8} \d{4}|\d+ (?:months|days|years)/g) || []), at = -1, len = 0;
    cands.forEach(function (c) { var k = t.lastIndexOf(esc(c)); if (k > at && !used[k]) { at = k; len = esc(c).length; } });
    if (at >= 0) { used[at] = 1; t = t.slice(0, at + len) + cvMark(i) + t.slice(at + len); }
    else t = t.replace(/(\.?)\s*$/, function (m, dot) { return cvMark(i) + dot; });
  });
  return t;
}
/* the state in words: what the grid's dot means, said out loud */
function cvState(T, cell, key) {
  if (cell.state === 'v') return { k: 'v', w: 'Verified' };
  if (cell.state === 'ur') return { k: 'na', w: 'Unreadable' };
  if (cell.state === 'tc') return { k: 'tc', w: 'To check' };
  if (cell.state === 'nic' || !cell.ans) return cell.src || key === 'dead' ? { k: 'na', w: 'Not applicable' } : { k: 'na', w: 'Not addressed' };
  return { k: 'nyv', w: 'Not yet verified' };
}
function cvAns(T, cell, key) {
  if (cell.ans) return esc(cell.ans);
  var s = cvState(T, cell, key); return esc(s.k === 'na' ? s.w : 'Not addressed');
}
/* who verified it and when, from the cell's own history */
function cvLast(cell, re) { for (var i = cell.hist.length - 1; i >= 0; i--) if (re.test(cell.hist[i].what)) return cell.hist[i]; return null; }
function cvRecord(T, cell, key, where) {
  var h = '';
  if (cell.ai && cell.edited) {
    var e = cvLast(cell, /changed the answer/);
    h += '<div class="cv-rec cv-ed">' + I('pencil', 'ico-12') + '<span>Edited by ' + esc(e ? e.who : PEOPLE[cell.by || S.viewer].name) + (e ? ' · ' + esc(e.when) : '') + '. Clavia said <b>' + esc(cell.ai.ans || 'Not addressed') + '</b>.</span>'
      + (modeOf(T) !== 'view' ? '<button class="link" data-act="cvRestore" data-arg="' + where + '">Restore</button>' : '') + '</div>';
  }
  if (cell.state === 'v') {
    var v = cvLast(cell, /verified/);
    h += '<div class="cv-rec cv-vr">' + STATE.v.svg + '<span>Verified by ' + esc(v ? v.who : (cell.by ? PEOPLE[cell.by].name : '')) + (v ? ' · ' + esc(v.when) : cell.on ? ' · ' + esc(cell.on) : '') + '</span>'
      + (modeOf(T) !== 'view' && !cell.manual ? '<button class="link" data-act="unverify">Undo</button>' : '') + '</div>';
  }
  return h;
}
/* the clauses, one row each; the document named once, or on every row when there are several */
function cvSrcList(T, id, srcs) {
  if (!srcs.length) return '';
  var docs = srcs.map(function (s) { return s.doc; }).filter(function (x, i, a) { return a.indexOf(x) === i; }), one = docs.length === 1, r = DOCS[docs[0]];
  return '<div class="cv-srcs">' + (one ? '<div class="cv-doc">' + fileIco(r) + '<span title="' + esc(r.file || r.n) + '">' + esc(r.n) + '</span></div>' : '')
    + srcs.map(function (s, i) { return '<button class="cv-s" data-act="cvSrc" data-arg="' + i + '"><span class="cv-n">' + (i + 1) + '</span><span class="cv-sc"><b>' + esc(s.pid) + '</b> ' + esc(s.h || '') + (one ? '' : '<i>' + esc(DOCS[s.doc].n) + '</i>') + '</span><span class="cv-sp">p. ' + s.page + '</span>' + I('ext', 'ico-14') + '</button>'; }).join('') + '</div>';
}
/* a notice deadline is only useful with the rules for giving notice */
function cvNotice(T, id) {
  var r = DOCS[id], pid = cvSection(r, 'notices'); if (!pid) return '';
  var p = cvPara(r, pid);
  return '<div class="cv-how"><div class="cv-l">How to give notice</div><p>In writing, by email to the addresses in clause 1 with a copy by post. Email counts on sending in business hours.</p><span class="cv-how-c">Clause ' + esc(pid.replace(/\.\d+$/, '')) + ' ' + esc(p.h || 'Notices') + ' · p. ' + p.page + '</span></div>';
}
function cvChecked(id) { return '<p class="cv-chk">' + I('layers', 'ico-12') + '<span>Checked against this ' + esc(DOCS[id].t === 'NDA' ? 'NDA' : 'contract') + '. No amendments in Vault.</span></p>'; }

/* ---------- the card ---------- */
function cvPop() {
  var T = curT(), id = S.sel.r, key = S.sel.c, r = DOCS[id], cell = T.cells[id][key], mode = modeOf(T);
  var st = cvState(T, cell, key), srcs = cvSources(T, id, key), two = cell.two && cell.state === 'tc';
  var canEdit = mode !== 'view' && !cell.manual && cell.state !== 'ur' && !(key === 'dead' && cell.state === 'nic');
  var canV = mode !== 'view' && cell.state !== 'v' && cell.state !== 'ur' && !(key === 'dead' && cell.state === 'nic') && !cell.manual;
  var date = colDef(T, key).type === 'Date' && !colDef(T, key).calc;
  var h = '<div class="cpop cellc cv" id="cpop" role="dialog" aria-label="' + esc(colName(T, key)) + '" data-stop>'
    + '<div class="cv-h">' + (S.editing && canEdit || two ? '<span class="grow"></span>' : '<div class="cv-a' + (cell.ans ? '' : ' na') + (String(cell.ans || '').length > 90 ? ' long' : '') + '">' + cvAns(T, cell, key) + '</div>') + '<span class="cv-h-t">'
    + (canEdit && !S.editing ? '<button class="ib" data-act="edit" aria-label="Edit answer" data-tip="Edit answer">' + I('pencil', 'ico-14') + '</button>' : '')
    + (cell.ans ? '<button class="ib" data-act="cvCopy" aria-label="Copy with source" data-tip="Copy with source">' + I('copy', 'ico-14') + '</button>' : '')
    + '<button class="ib" data-act="closePop" aria-label="Close" data-tip="Close">' + I('x', 'ico-14') + '</button></span></div>';
  /* editing, or two answers to choose from, sit under the tools */
  if (S.editing && canEdit) h += '<div class="cv-edit">' + (date ? '<input class="inp" type="date" id="cv-date" value="' + (cell.ans ? cvIso(cell.ans) : '') + '" aria-label="Answer"><input type="hidden" id="edit-ans" value="' + esc(cell.ans || '') + '">' : '<input class="inp" id="edit-ans" value="' + esc(cell.ans || '') + '" data-enter="saveEdit" aria-label="Answer">')
    + '<div class="cp-ef"><button class="btn btn-p btn-sm" data-act="saveEdit">Save</button><button class="btn btn-sm" data-act="cancelEdit">Cancel</button></div>' + calcWarn(T, key) + '</div>';
  else if (two) h += '<div class="cp-two">' + cell.two.map(function (o, i) { return '<div class="cp-opt"><b>' + esc(o.ans) + '</b><span>' + esc(o.src.cl) + ' · p. ' + o.src.page + '</span>' + (mode !== 'view' ? '<button class="btn btn-sm" data-act="pickTwo" data-arg="' + i + '">Use</button>' : '') + '</div>'; }).join('') + '</div>';
  h += '<div class="cv-stl"><span class="cv-st cv-st-' + st.k + '">' + (st.k === 'v' ? STATE.v.svg : '<i></i>') + st.w + '</span>' + '' + '</div>';
  if (cell.state === 'tc') h += '<p class="cv-tc">' + esc(cvTcWhy(T, r, key, cell)) + '</p>';
  /* why, with a number on each fact; then the clauses those numbers point at */
  var why = cvWhy(T, id, key, srcs);
  if (why) h += '<div class="cv-l">Reasoning</div><p class="cv-why">' + why + '</p>';
  if (srcs.length) h += '<div class="cv-l">Sources</div>' + cvSrcList(T, id, srcs);
  else if (!r.unreadable) h += '<div class="cv-l">Source</div><div class="cv-srcs"><button class="cv-s" data-act="openDocCell" data-arg="' + key + '"><span class="cv-sc">' + esc(r.n) + '</span>' + I('ext', 'ico-14') + '</button></div>';
  h += cvRecord(T, cell, key, 'pop');
  /* Comments and History open the document preview, where they live; Verify on the right */
  var nC = (cell.comments || []).length;
  h += '<div class="cv-f"><button class="cv-fb" data-act="cvOpenCm">' + I('msg', 'ico-14') + (nC ? nC + ' comment' + (nC === 1 ? '' : 's') : 'Comment') + '</button><button class="cv-fb" data-act="cvOpenHist">' + I('clock', 'ico-14') + 'History</button>'
    + '<span class="grow"></span>' + (canV ? '<button class="btn btn-sm btn-p cv-ver" data-act="verify"' + (two ? ' disabled data-tip="Pick one of the two answers first"' : '') + '>' + I('check', 'ico-14') + 'Verify</button>' : '') + '</div>';
  return h + '</div>';
}
function cvIso(ans) { var d = typeof parseFmt === 'function' ? parseFmt(ans) : null; if (!d) { var m = /^(\d{1,2}) ([A-Za-z]+) (\d{4})$/.exec(ans || ''); if (!m) return ''; var mi = MONTHS.map(function (x) { return x.slice(0, 3); }).indexOf(m[2].slice(0, 3)); if (mi < 0) return ''; d = D(+m[3], mi + 1, +m[1]); } return d.toISOString().slice(0, 10); }

/* ---------- the document view: the clauses of the open answer, numbered in the margin ---------- */
var _cvPaper = paperItems;
paperItems = function (items, pid) {
  var h = _cvPaper(items, pid);
  if (!cv2() || !S.doc || S.queue) return h;
  var T = curT(); if (!T || !T.cells[S.doc.r] || !T.cells[S.doc.r][S.doc.c]) return h;
  cvSources(T, S.doc.r, S.doc.c).forEach(function (s, i) {
    var on = s.pid === (S.doc.pid || pid), re = new RegExp('<p(?: class="hl" id="hl")?><span class="n">' + s.pid.replace(/\./g, '\\.') + '</span>');
    h = h.replace(re, '<p class="hl cv-hl' + (on ? ' cv-on' : '') + '" data-cv="' + (i + 1) + '"' + (on ? ' id="hl"' : '') + '><span class="n">' + s.pid + '</span>');
  });
  return h;
};
var _cvDoc = renderDoc;
renderDoc = function (T) {
  var h = _cvDoc(T); if (!cv2()) return h;
  var at = h.indexOf('<aside class="dv-ans"'); if (at < 0) return h;
  return h.slice(0, at) + cvAside(T) + '</div></section>';
};
function cvAside(T) {
  var d = S.doc, r = DOCS[d.r], mode = modeOf(T), asg = T.assigned[d.r], canEditRow = mode !== 'view';
  var canVer = function (c, x) { return mode !== 'view' && x.state !== 'v' && x.state !== 'nic' && x.state !== 'ur' && !x.manual && !(x.two && x.state === 'tc') && c !== 'pb'; };
  var cols = visibleCols(T).filter(function (c) { return c !== 'pb'; }), left = cols.filter(function (c) { var x = T.cells[d.r] && T.cells[d.r][c]; return x && canVer(c, x); }).length;
  var h = '<aside class="dv-ans cv-ans" aria-label="Answers in this row"><div class="dv-ans-h"><b>Answers in this row</b>'
    + (canEditRow ? '<div class="dva-bar"><button class="dva-asg" data-act="assignMenu" data-arg="' + d.r + '" aria-label="Assigned to">' + (asg ? av(asg.who, 'av-16') + '<span>' + esc(PEOPLE[asg.who].name) + '</span>' : I('userPlus', 'ico-14') + '<span>Assign</span>') + I('chevD', 'ico-12') + '</button><span class="grow"></span>'
      + (left ? '<button class="btn btn-sm" data-act="verifyRow">' + I('check', 'ico-14') + 'Verify all · ' + left + '</button>' : '<span class="dva-done">' + STATE.v.svg + 'All verified</span>') + '</div>' : '') + '</div>';
  cols.forEach(function (c) {
    var x = T.cells[d.r] && T.cells[d.r][c]; if (!x) return;
    var on = c === d.c && !(d.more && d.more[c] === false), st = cvState(T, x, c), editing = S.editing && S.sel && S.sel.r === d.r && S.sel.c === c && !S.queue;
    var canEdit = canEditRow && !x.manual && x.state !== 'ur' && !(c === 'dead' && x.state === 'nic'), date = colDef(T, c).type === 'Date' && !colDef(T, c).calc;
    h += '<div class="cv-ai' + (on ? ' on' : '') + '" data-act="docCell" data-arg="' + c + '" tabindex="0" role="button" aria-expanded="' + on + '" aria-label="' + esc(colName(T, c)) + '">'
      + '<div class="cv-ai-h"><span class="k">' + esc(colName(T, c)) + '</span><span class="cv-st cv-st-' + st.k + '">' + (st.k === 'v' ? STATE.v.svg : '<i></i>') + st.w + '</span>' + '' + '<span class="grow"></span>' + (on ? '<button class="ib cv-tog" data-act="cvFold" data-arg="' + c + '" aria-expanded="true" aria-label="Close ' + esc(colName(T, c)) + '" data-tip="Close">' + I('chevD', 'ico-14 cv-chev cv-up') + '</button>' : '<span class="cv-tog" aria-hidden="true">' + I('chevD', 'ico-14 cv-chev') + '</span>') + '</div>';
    if (editing) h += '<div class="cv-edit" data-stop>' + (date ? '<input class="inp" type="date" id="cv-date" value="' + (x.ans ? cvIso(x.ans) : '') + '" aria-label="Answer"><input type="hidden" id="edit-ans" value="' + esc(x.ans || '') + '">' : '<input class="inp" id="edit-ans" value="' + esc(x.ans || '') + '" data-enter="saveEdit" aria-label="Answer">') + '<div class="cp-ef"><button class="btn btn-p btn-sm" data-act="saveEdit">Save</button><button class="btn btn-sm" data-act="cancelEdit">Cancel</button></div>' + calcWarn(T, c) + '</div>';
    else h += '<div class="cv-a' + (x.ans ? '' : ' na') + '">' + cvAns(T, x, c) + '</div>';
    if (on && !editing) {
      var srcs = cvSources(T, d.r, c), why = cvWhy(T, d.r, c, srcs);
      h += '<div class="cv-more" data-stop>';
      if (x.state === 'tc') h += '<p class="cv-tc">' + esc(cvTcWhy(T, r, c, x)) + '</p>';
      if (why) h += '<div class="cv-l">Reasoning</div><p class="cv-why">' + why + '</p>';
      if (srcs.length) h += '<div class="cv-l">Sources</div><div class="cv-srcs">' + srcs.map(function (s, i) { var cur = s.pid === (d.pid || (srcs[srcs.length - 1] || {}).pid); return '<button class="cv-s' + (cur ? ' on' : '') + '" data-act="cvSrc" data-arg="' + i + '"><span class="cv-n">' + (i + 1) + '</span><span class="cv-sc"><b>' + esc(s.pid) + '</b> ' + esc(s.h || '') + '</span><span class="cv-sp">p. ' + s.page + '</span></button>'; }).join('') + '</div>';
      h += cvRecord(T, x, c, 'doc');
      h += cvComments(T, x, c, canEditRow);
      h += '<div class="cv-f">' + (canEdit ? '<button class="cv-fb" data-act="docEdit" data-arg="' + c + '">' + I('pencil', 'ico-14') + 'Edit</button>' : '')
        + '<button class="cv-fb" data-act="cvHist" aria-expanded="' + !!d.hist + '">' + I('clock', 'ico-14') + (d.hist ? 'Hide history' : 'History') + '</button>'
        + '<span class="grow"></span>' + (canVer(c, x) ? '<button class="btn btn-sm btn-p cv-ver" data-act="quickVerify" data-arg="' + c + '">' + I('check', 'ico-14') + 'Verify</button>' : '') + '</div>';
      if (d.hist) h += '<div class="cv-hist">' + x.hist.slice().reverse().map(function (e) { return '<div class="cv-he"><span><b>' + esc(e.who) + '</b> ' + esc(e.what) + '</span><span class="cv-hw">' + esc(e.when) + '</span></div>'; }).join('') + '</div>';
      h += '</div>';
    }
    h += '</div>';
  });
  return h + '</aside>';
}

/* comments sit with the answer in the document preview: the thread, then a box to add one */
function cvComments(T, x, c, can) {
  var list = x.comments || [];
  return '<div class="cv-cms"><div class="cv-l">Comments' + (list.length ? ' · ' + list.length : '') + '</div>'
    + list.map(function (m) { return '<div class="cv-cm">' + av(m.who, 'av-20') + '<div><div class="cv-cmw"><b>' + esc(PEOPLE[m.who].name) + '</b><span>' + esc(m.when) + '</span></div><p>' + esc(m.t) + '</p></div></div>'; }).join('')
    + (can ? '<div class="cv-cmin"><label class="sr" for="cv-cm">Add a comment</label><input class="inp" id="cv-cm" placeholder="Add a comment" autocomplete="off" data-enter="cvComment"><button class="btn btn-sm" data-act="cvComment">Post</button></div>' : (list.length ? '' : '<p class="cv-none">No comments yet.</p>')) + '</div>';
}

/* ---------- actions ---------- */
var _cvRenderPop = renderPop;
renderPop = function () { var T = curT(), c = S.sel && T.cells[S.sel.r] && T.cells[S.sel.r][S.sel.c]; if (!cv2() || !c || S.sel.c === 'pb' || c.manual || (modeOf(T) === 'view' && T.verifiedOnly && c.state !== 'v')) return _cvRenderPop(); return cvPop(); };
var _cvSave = ACT.saveEdit;
ACT.saveEdit = function () {
  if (cv2()) {
    var x = cellCtx(), dt = $('#cv-date'), hid = $('#edit-ans');
    if (dt && hid) { if (!dt.value) { toast('Pick a date first.'); return; } var p = dt.value.split('-'); hid.value = fmt(D(+p[0], +p[1], +p[2])); }
    if (!x.cell.ai) x.cell.ai = { ans: x.cell.ans, why: x.cell.why, state: x.cell.state };
  }
  return _cvSave.apply(this, arguments);
};
ACTS({
  cvSrc: function (el, e) {
    if (e) e.stopPropagation();
    var T = curT(), i = +el.dataset.arg;
    if (S.doc) { var s = cvSources(T, S.doc.r, S.doc.c)[i]; if (!s) return; S.doc.pid = s.pid; S.doc.page = null; S.doc.jump = true; render(); return; }
    var s2 = cvSources(T, S.sel.r, S.sel.c)[i]; if (s2) openDocAt(S.sel.r, S.sel.c, s2.pid);
  },
  cvFold: function (el, e) { if (e) e.stopPropagation(); var m = S.doc.more || (S.doc.more = {}); m[el.dataset.arg] = false; S.editing = false; render(); },
  cvCopy: function () {
    var x = cellCtx(), s = cvSources(x.T, x.id, x.key), r = DOCS[x.id], t = (x.cell.ans || '') + ' (' + r.n + (s.length ? ', cl. ' + s.map(function (y) { return y.pid; }).join(', ') + ', p. ' + s[s.length - 1].page : '') + ')';
    var fail = function () { toast('Couldn’t copy. Your browser blocked it.'); };
    try { navigator.clipboard.writeText(t).then(function () { toast('Copied with its source'); }, fail); } catch (e) { fail(); }
  },
  cvNav: function (el) {
    var T = curT(), ids = rowOrder(T), cols = visibleCols(T), n = ids.length * cols.length, k = ids.indexOf(S.sel.r) * cols.length + cols.indexOf(S.sel.c);
    k = Math.max(0, Math.min(n - 1, k + +el.dataset.arg));
    S.sel = { r: ids[Math.floor(k / cols.length)], c: cols[k % cols.length] }; S.editing = false; S.pop = true; render();
    setTimeout(function () { var td = $('td.cell[data-r="' + S.sel.r + '"][data-c="' + S.sel.c + '"]'); if (td) td.scrollIntoView({ block: 'nearest', inline: 'nearest' }); if (typeof placePop === 'function') placePop(); }, 0);
  },
  cvFlag: function (el, e) {
    if (e) e.stopPropagation();
    var x = cellCtx(), items = ['Needs a second look', 'Raise with the counterparty', 'Risk for the business'].map(function (w) { return { t: w, act: 'cvFlagSet', arg: w, check: !!(x.cell.flag && x.cell.flag.why === w) }; });
    if (x.cell.flag) items.push({ t: 'Remove flag', icon: 'x', act: 'cvFlagSet', arg: '' });
    openMenu(el, items, null, null, { w: 240 });
  },
  cvFlagSet: function (el) {
    var x = cellCtx(), w = el.dataset.arg; S.menu = null;
    if (w) { x.cell.flag = { why: w, by: S.viewer }; x.cell.hist.push({ who: PEOPLE[S.viewer].name, what: 'flagged it: ' + w, when: clock() }); toast('Flagged'); }
    else { x.cell.flag = null; x.cell.hist.push({ who: PEOPLE[S.viewer].name, what: 'removed the flag', when: clock() }); toast('Flag removed'); }
    if (!S.doc) S.pop = true; render();
  },
  cvRestore: function () {
    var x = cellCtx(), a = x.cell.ai; if (!a) return;
    withUndo(x.T, x.id, 'Clavia’s answer restored.', function () { x.cell.ans = a.ans; x.cell.why = a.why; x.cell.state = a.state === 'v' ? 'nyv' : a.state; x.cell.edited = false; x.cell.handset = false; x.cell.ai = null; x.cell.hist.push({ who: PEOPLE[S.viewer].name, what: 'restored Clavia’s answer', when: clock() }); recalcDead(x.T, x.id); });
  },
  cvOpenCm: function () { var r = S.sel.r, c = S.sel.c; openDocAt(r, c); S.focus = '#cv-cm'; render(); },
  cvOpenHist: function () { var r = S.sel.r, c = S.sel.c; openDocAt(r, c); S.doc.hist = true; render(); },
  cvHist: function (el, e) { if (e) e.stopPropagation(); S.doc.hist = !S.doc.hist; render(); },
  cvComment: function (el, e) {
    if (e && e.stopPropagation) e.stopPropagation();
    var inp = $('#cv-cm'), t = inp && inp.value.trim(); if (!t) return;
    var T = curT(), x = T.cells[S.doc.r][S.doc.c]; x.comments = x.comments || [];
    x.comments.push({ who: S.viewer, t: t, when: clock() }); x.hist.push({ who: PEOPLE[S.viewer].name, what: 'commented', when: clock() });
    S.focus = '#cv-cm'; render();
  }
});
/* the grid: a flagged answer carries a small flag */
var _cvBody = cellBody;
cellBody = function (T, cell, c, r) { var h = _cvBody(T, cell, c, r); return cv2() && cell && cell.flag ? h + '<span class="cv-gflag" role="img" aria-label="Flagged" data-tip="Flagged: ' + esc(cell.flag.why) + '">' + I('flag', 'ico-12') + '</span>' : h; };
