
/* ---------- Review mode: the table as a review queue, one document at a time ----------
   Table | Review toggle before Add files. Left: documents with a progress ring, flag and assignee, filtered
   All / Needs review / Flagged / Mine. Middle: the document's answers as cards, Jump to a column, progress.
   Right: the document (can be hidden). Verify moves on to the next answer that needs review. */
function rvStats(T, id) {
  var cs = visibleCols(T).filter(function (c) { var x = T.cells[id] && T.cells[id][c]; return x && !x.manual && !x.rec && c !== 'pb'; });
  var v = cs.filter(function (c) { return T.cells[id][c].state === 'v'; }).length, fl = cs.some(function (c) { return T.cells[id][c].flag; }), nr = cs.filter(function (c) { var x = T.cells[id][c]; return x.state !== 'v' && needsRev(T, x); }).length;
  return { n: cs.length, v: v, fl: fl, nr: nr };
}
function rvRing(st) {
  var r = 7, C = 2 * Math.PI * r, f = st.n ? st.v / st.n : 0, done = st.n && st.v === st.n;
  return '<svg class="rv-ring" viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="' + r + '" fill="none" stroke="var(--line-strong)" stroke-width="2"/>'
    + (done ? '<circle cx="9" cy="9" r="8" fill="var(--ok)"/><path d="m5.6 9.2 2.3 2.3 4.4-4.6" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'
      : f ? '<circle cx="9" cy="9" r="' + r + '" fill="none" stroke="var(--ok)" stroke-width="2" stroke-linecap="round" stroke-dasharray="' + (C * f).toFixed(1) + ' ' + C.toFixed(1) + '" transform="rotate(-90 9 9)"/>' : '') + '</svg>';
}
function rvIds(T) {
  var f = (S.doc && S.doc.rvf) || 'all';
  return rowOrder(T).filter(function (id) { if (!T.cells[id]) return false; var st = rvStats(T, id); if (f === 'nr') return st.nr > 0; if (f === 'fl') return st.fl; if (f === 'me') return T.assigned && T.assigned[id] && T.assigned[id].who === S.viewer; return true; });
}
var RVM_LIST = docList;
docList = function (T, d) {
  if (!d.rv) return RVM_LIST(T, d);
  var f = d.rvf || 'all', ids = rvIds(T), all = rowOrder(T).filter(function (id) { return T.cells[id]; });
  var cnt = { all: all.length, nr: all.filter(function (id) { return rvStats(T, id).nr; }).length, fl: all.filter(function (id) { return rvStats(T, id).fl; }).length, me: all.filter(function (id) { return T.assigned && T.assigned[id] && T.assigned[id].who === S.viewer; }).length };
  var chip = function (k, l) { return '<button class="rv-chip' + (f === k ? ' on' : '') + '" data-act="rvFilter" data-arg="' + k + '">' + l + ' <span>' + cnt[k] + '</span></button>'; };
  var done = all.filter(function (id) { var st = rvStats(T, id); return st.n && st.v === st.n; }).length;
  return '<nav class="dv-list rv-list" aria-label="Documents"><div class="rv-lh"><b>Documents</b><span>' + done + ' of ' + all.length + ' reviewed</span></div>'
    + '<div class="rv-chips">' + chip('all', 'All') + chip('nr', 'Needs review') + chip('fl', 'Flagged')  + '</div>'
    + '<div class="dvl-b rv-b" data-keep="dvl">' + ids.map(function (id) {
      var r = DOCS[id], st = rvStats(T, id), on = id === d.r, a = T.assigned && T.assigned[id];
      return '<button class="rv-i' + (on ? ' on' : '') + (st.n && st.v === st.n ? ' rv-done' : '') + '" data-act="docPick" data-arg="' + id + '" title="' + esc(r.n + ' · ' + st.v + ' of ' + st.n + ' verified') + '">' + rvRing(st) + '<span class="rv-n">' + esc(r.n) + '</span>'
        + (st.fl ? '<span class="rv-fl">' + I('flag', 'ico-12') + '</span>' : '') + (a ? av(a.who, 'av-16') : '') + '</button>';
    }).join('') + (ids.length ? '' : '<p class="rv-none">Nothing here.</p>') + '</div></nav>';
};
/* the answers pane: progress, Jump to, the document toggle */
var RVM_DOC = renderDoc;
renderDoc = function (T) {
  var h = RVM_DOC(T); if (cv2() || !S.doc || !S.doc.rv) return h;
  var d = S.doc, st = rvStats(T, d.r);
  var jump = '<span class="sh3-rw rv-jw"><button class="rv-jump" data-act="rvJumpOpen">Jump to' + I('chevD', 'ico-12') + '</button>'
    + (d.jumpOpen ? '<div class="sh3-rl rv-jl">' + visibleCols(T).filter(function (c) { return c !== 'pb'; }).map(function (c) { var x = T.cells[d.r][c], mk = x.flag ? '<span class="cd-on-f">' + I('flag', 'ico-12') + '</span>' : x.state === 'v' ? '<span class="cd-on-v">' + CD_TICKON + '</span>' : needsRev(T, x) ? '<i class="cdot mid"></i>' : '<span></span>'; return '<button class="sh3-ro rv-jo' + (c === d.c ? ' on' : '') + '" data-act="rvJump" data-arg="' + c + '">' + colTypeIco(colDef(T, c)) + '<span><b>' + esc(colName(T, c)) + '</b></span>' + mk + '</button>'; }).join('') + '</div>' : '') + '</span>';
  var nfl = visibleCols(T).filter(function (c) { var x = T.cells[d.r] && T.cells[d.r][c]; return x && x.flag; }).length;
  var tgl = d.noDoc ? '<button class="ib" data-act="closeDoc" aria-label="Back to the table" data-tip="Back to the table">' + I('arrowL', 'ico-14') + '</button>' : '';
  var bar = '<div class="rv-ah">' + ''
    + '<span class="rv-prog">' + [st.v ? '<span class="rv-st rvo">' + CD_TICKON + st.v + ' verified</span>' : '', nfl ? '<span class="rv-st rvf">' + I('flag', 'ico-12') + nfl + ' flagged</span>' : '', st.nr ? '<span class="rv-st rvn"><i class="cdot mid"></i>' + st.nr + ' need' + (st.nr === 1 ? 's' : '') + ' review</span>' : ''].filter(Boolean).join('<span class="rv-sep">·</span>') + '</span>'
    + '<span class="grow"></span>' + jump + '</div>';
  return h.replace(/(<div class="dv-ans-h one">[\s\S]*?<\/div>)(\s*<div class="ai)/, function (m, head, nxt) { return head + bar + nxt; }).replace('<div class="dv-ans-h one">', '<div class="dv-ans-h one">');
};
/* the toolbar toggle: Table | Review */
var RV_ICO_T = '<svg class="ico ico-14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 10v10M15 10v10"/></svg>';
var RV_ICO_R = '<svg class="ico ico-14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M12.5 9h5M12.5 13h5M12.5 17h3"/></svg>';
function rvFirstOpen(T, id) { var cs = visibleCols(T).filter(function (c) { return c !== 'pb'; }); if (S.doc && S.doc.pin && cs.indexOf(S.doc.pin) >= 0) return S.doc.pin; return cs.find(function (c) { var x = T.cells[id][c]; return x.state !== 'v' && needsRev(T, x); }) || cs.find(function (c) { return T.cells[id][c].state !== 'v'; }) || cs[0]; }
ACTS({
  rvSet: function (el) {
    var T = curT(); if (el.dataset.arg === '1') { var ids = rowOrder(T).filter(function (id) { return T.cells[id]; }), id = (S.sel && S.sel.r != null) ? S.sel.r : (ids.find(function (i) { return rvStats(T, i).nr; }) || ids[0]); S.pop = false; openDocAt(id, rvFirstOpen(T, id)); S.doc.rv = true; S.doc.more = {}; S.doc.pid = cdFirstPid(S.doc.r, S.doc.c); S.doc.jump = true; render(); }
    else { S.doc = null; render(); }
  },
  rvFilter: function (el) { S.doc.rvf = el.dataset.arg; var T = curT(), ids = rvIds(T); if (ids.length && ids.indexOf(S.doc.r) < 0) { var f = S.doc.rvf, nd = S.doc.noDoc; openDocAt(ids[0], rvFirstOpen(T, ids[0])); S.doc.rv = true; S.doc.rvf = f; S.doc.noDoc = nd; S.doc.more = {}; } render(); },
  rvJumpOpen: function () { S.doc.jumpOpen = !S.doc.jumpOpen; render(); },
  rvJump: function (el) { var c = el.dataset.arg; S.doc.pin = c; S.doc.jumpOpen = false; S.doc.more = {}; S.doc.c = c; S.sel = { r: S.doc.r, c: c }; S.doc.pid = cdFirstPid(S.doc.r, c); S.doc.jump = true; render(); var a = document.querySelector('.dv-ans .ai[data-arg="' + c + '"]'); if (a) a.scrollIntoView({ block: 'nearest' }); },
  rvDocToggle: function () { S.doc.noDoc = !S.doc.noDoc; render(); }
});
/* keep Review mode through a document change */
var RVM_OPEN = openDocAt;
openDocAt = function (id, key, pid) { var was = S.doc ? { rv: true, review: S.doc.review, list: S.doc.list, rvf: S.doc.rvf, noDoc: S.doc.noDoc, pin: S.doc.pin } : { rv: true }; RVM_OPEN(id, key, pid); if (S.doc && !cv2()) { Object.assign(S.doc, was); S.doc.more = {}; S.doc.pid = cdFirstPid(S.doc.r, S.doc.c); S.doc.jump = true; render(); } };
/* verify moves on to the next answer that needs review, then offers the next document */
var RVM_QV = ACT.quickVerify;
ACT.quickVerify = function (el, e) {
  RVM_QV(el, e); var T = curT(), d = S.doc; if (!d || !d.review) return;
  var nxt = visibleCols(T).filter(function (c) { return c !== 'pb'; }).find(function (c) { var x = T.cells[d.r][c]; return x.state !== 'v' && needsRev(T, x); });
  if (nxt) { d.more = {}; d.c = nxt; S.sel = { r: d.r, c: nxt }; d.pid = cdFirstPid(d.r, nxt); d.jump = true; render(); }
  else { var ids = rowOrder(T).filter(function (id) { return T.cells[id]; }), i = ids.indexOf(d.r), nd = ids.slice(i + 1).concat(ids.slice(0, i)).find(function (id) { return rvStats(T, id).nr; }), was = DOCS[d.r].n;
    if (nd != null) { openDocAt(nd, rvFirstOpen(T, nd)); toast(was + ' has nothing left to review. Moved on to ' + DOCS[nd].n + '.'); }
    else toast('Nothing left to review in this table.'); }
};

/* Review N answers opens this view on the first answer needing review, with Needs review on */
ACT.revGo = function () { var T = curT(), ids = rowOrder(T).filter(function (id) { return T.cells[id] && rvStats(T, id).nr; }); if (!ids.length) return; S.pop = false; S.rev = null; openDocAt(ids[0], rvFirstOpen(T, ids[0])); S.doc.rvf = 'nr'; S.doc.review = true; render(); };


/* the document name opens a list of the table's documents: search, All / Needs review / Flagged; each row ends with an amber dot or a red flag */
S.rvq = '';
function rvMenuHtml() {
  var T = curT(), d = S.doc, f = d.rvf || 'all', q = (S.rvq || '').toLowerCase(), all = rowOrder(T).filter(function (id) { return T.cells[id]; });
  var cnt = { all: all.length, nr: all.filter(function (id) { return rvStats(T, id).nr; }).length, fl: all.filter(function (id) { return rvStats(T, id).fl; }).length };
  var chip = function (k, l) { return '<button class="rv-chip' + (f === k ? ' on' : '') + '" data-act="rvMenuFilter" data-arg="' + k + '" data-keep-menu="1">' + l + ' <span>' + cnt[k] + '</span></button>'; };
  var ids = all.filter(function (id) { var st = rvStats(T, id); return (f === 'nr' ? st.nr : f === 'fl' ? st.fl : true) && (!q || DOCS[id].n.toLowerCase().indexOf(q) >= 0); });
  return '<div class="rvm-h">' + I('search', 'ico-14') + '<input id="rv-q" class="rvm-q" placeholder="Search documents" value="' + esc(S.rvq) + '" data-in="rvQ" autocomplete="off"></div>'
    + '<div class="rv-chips rvm-chips">' + chip('all', 'All') + chip('nr', 'Needs review') + chip('fl', 'Flagged') + '</div>'
    + '<div class="rvm-l">' + ids.map(function (id) { var st = rvStats(T, id); return '<button class="mi rvm-i' + (id === d.r ? ' on' : '') + '" data-act="rvMenuPick" data-arg="' + id + '"><span class="rvm-n">' + esc(DOCS[id].n) + '</span><span class="rvm-mk">' + (st.nr ? '<i class="cdot mid" title="Needs review"></i>' : '') + (st.fl ? '<span class="rv-fl" title="Flagged">' + I('flag', 'ico-12') + '</span>' : '') + '</span></button>'; }).join('')
    + (ids.length ? '' : '<p class="rv-none">No documents match.</p>') + '</div>';
}
INPUT.rvQ = function (el) { S.rvq = el.value; var pos = el.selectionStart; render(); var i = $('#rv-q'); if (i) { i.focus(); i.setSelectionRange(pos, pos); } };
ACTS({
  rvMenu: function (el) { S.rvq = ''; openMenu(el, rvMenuHtml, 'rvdocs', null, { w: 360, h: 440, cls: 'rvm', noFocus: true }); var i = $('#rv-q'); if (i) i.focus(); },
  rvMenuFilter: function (el) { S.doc.rvf = el.dataset.arg; render(); },
  rvMenuPick: function (el) { var T = curT(), id = +el.dataset.arg; S.menu = null; openDocAt(id, rvFirstOpen(T, id)); }
});
var RVM_DOC4 = renderDoc;
renderDoc = function (T) {
  var h = RVM_DOC4(T); if (cv2() || !S.doc) return h;
  return h.replace(/<div class="dv-name">([\s\S]*?)<\/div>/, function (m, inner) { return '<button class="dv-name rvm-btn" data-act="rvMenu" aria-haspopup="menu" aria-label="Change document">' + inner + I('chevD', 'ico-12') + '</button>'; });
};

/* Review mode: a bar across the top says you are reviewing, what is left, and steps through it */
function rvQueue(T) { var q = []; rowOrder(T).forEach(function (id) { if (!T.cells[id]) return; visibleCols(T).forEach(function (c) { var x = T.cells[id][c]; if (c !== 'pb' && x && x.state !== 'v' && needsRev(T, x)) q.push([id, c]); }); }); return q; }
var RVM_DOC5 = renderDoc;
renderDoc = function (T) {
  var h = RVM_DOC5(T); if (cv2() || !S.doc || !S.doc.review) return h;
  var q = rvQueue(T), docs = {}; q.forEach(function (x) { docs[x[0]] = 1; }); var nd = Object.keys(docs).length, tot = S.doc.revTotal || (S.doc.revTotal = q.length), done = Math.max(0, tot - q.length);
  var bar = '<div class="rvb" role="region" aria-label="Review"><span class="rvb-t">' + nrIcon() + '<b>Reviewing</b><span>' + (q.length ? pl(q.length, 'answer') + ' left in ' + pl(nd, 'document') : 'Everything has been reviewed') + '</span></span>'
    + '<span class="rvb-p"><i style="width:' + (tot ? Math.round(done / tot * 100) : 100) + '%"></i></span>'
    + '<span class="grow"></span><button class="rvb-b" data-act="rvStep" data-arg="-1"' + (q.length ? '' : ' disabled') + '>' + I('chevL', 'ico-14') + 'Previous</button><button class="rvb-b" data-act="rvStep" data-arg="1"' + (q.length ? '' : ' disabled') + '>Next' + I('chevR', 'ico-14') + '</button><button class="btn btn-sm btn-p rvb-done" data-act="closeDoc">Done</button></div>';
  return h.replace('<section class="dv', bar + '<section class="dv').replace('class="dv dv-v2"', 'class="dv dv-v2 dv-rev"');
};
ACTS({ rvStep: function (el) {
  var T = curT(), q = rvQueue(T), d = S.doc; if (!q.length) return; var dir = +el.dataset.arg;
  var i = q.findIndex(function (x) { return x[0] === d.r && x[1] === d.c; }), j;
  if (i >= 0) j = (i + dir + q.length) % q.length; else { var ids = rowOrder(T), pos = function (x) { return ids.indexOf(x[0]) * 100 + visibleCols(T).indexOf(x[1]); }, me = ids.indexOf(d.r) * 100 + visibleCols(T).indexOf(d.c); j = dir > 0 ? q.findIndex(function (x) { return pos(x) > me; }) : q.map(pos).filter(function (v) { return v < me; }).length - 1; if (j < 0) j = dir > 0 ? 0 : q.length - 1; }
  var t = q[j]; if (t[0] === d.r) { d.more = {}; d.c = t[1]; S.sel = { r: d.r, c: t[1] }; d.pid = cdFirstPid(d.r, t[1]); d.jump = true; render(); } else openDocAt(t[0], t[1]);
} });
