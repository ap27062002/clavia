/* the three-pane view is for review mode only; opening a document any other way keeps the two-pane view */
function DVX() { return RT4() && !!(S.doc && S.doc.review); } /* every table's review mode; Review Tables 2 puts the document on the right */
function dvMode(v) { window.DV_V = v || 0; dvSync(); }
function dvSync() { var on = DVX(), c = document.documentElement.classList; c.toggle('dvx', on); c.toggle('dv2', on && +(window.DV_V || 0) === 2); if (on && S.doc.list !== true) { S.doc.list = true; S.doc.rvf = 'all'; } }
var DVS_R = render; render = function () { if (typeof S !== 'undefined') dvSync(); return DVS_R.apply(this, arguments); };
/* ---------- Review Tables 1 and 2 only (window.DV_V = 1 or 2): the document view keeps the documents list open on the left;
   the three panes share one header height and one second row; no zoom; the page fills its pane ---------- */
var DVL_OPEN = openDocAt;
openDocAt = function (id, key, pid) {
  DVL_OPEN(id, key, pid); if (!DVX() || !S.doc) return;
  /* open on the clause behind the answer, not at the top of the document */
  setTimeout(function () { var dv = $('.dv-doc'), hl = dv && dv.querySelector('.cx-on, .hl'); if (dv && hl) dv.scrollTop += hl.getBoundingClientRect().top - dv.getBoundingClientRect().top - 120; }, 60);
};
var DVL_DOC = renderDoc;
renderDoc = function (T) {
  var h = DVL_DOC(T); if (!DVX() || !S.doc) return h;
  if (S.doc.list) h = h.replace(/<button class="dv-name rvm-btn"[^>]*>([\s\S]*?)<svg[\s\S]*?<\/svg><\/button>/, '<div class="dv-name">$1</div>');
  /* Jump to moves up beside Verify all; the "needs review" row goes */
  if (h.indexOf('rv-ah') >= 0) {
    var dd = document.createElement('div'); dd.innerHTML = h;
    var ah = dd.querySelector('.rv-ah'), jb = ah && ah.querySelector('[data-act=rvJumpOpen]'), jw = jb && (jb.closest('.rv-jw') || jb.parentElement !== ah && jb.parentElement || jb);
    var bar = dd.querySelector('.dv-ans-h .dva-bar'), vb = bar && bar.querySelector('[data-act=verifyRow], .qa, .dva-done');
    if (jw && bar) { if (!jw.classList.contains('rv-jw')) jw.classList.add('rv-jw'); if (vb) bar.insertBefore(jw, vb); else bar.appendChild(jw); }
    if (ah) ah.remove(); h = dd.innerHTML;
  }
  /* the header: "Answers 7 ▾" (opens the jump list) on the left; Assign and Verify all on the right */
  if (h.indexOf('dva-title') < 0) {
    var d3 = document.createElement('div'); d3.innerHTML = h; var bar = d3.querySelector('.dv-ans-h .dva-bar'), jb = bar && bar.querySelector('[data-act=rvJumpOpen]');
    if (bar && jb) {
      var n = visibleCols(T).filter(function (c) { return c !== 'pb'; }).length, jwrap = jb.closest('.rv-jw') || jb;
      jb.className = 'dva-title'; jb.setAttribute('aria-haspopup', 'menu'); jb.setAttribute('data-tip', 'Jump to an answer');
      jb.innerHTML = 'Answers <span class="dva-n">' + n + '</span>' + I('chevD', 'ico-12');
      var g = bar.querySelector('.grow'); bar.insertBefore(jwrap, bar.firstChild); if (!g) { g = document.createElement('span'); g.className = 'grow'; } bar.insertBefore(g, jwrap.nextSibling);
      h = d3.innerHTML;
    }
  }
  /* the answers scroll in their own body under a fixed header, like the documents list and the document */
  if (h.indexOf('dva-scroll') < 0) {
    var d2 = document.createElement('div'); d2.innerHTML = h; var an = d2.querySelector('.dv-ans'), hd = an && an.querySelector(':scope > .dv-ans-h');
    if (an && hd) { var sc = document.createElement('div'); sc.className = 'dva-scroll'; sc.setAttribute('data-keep', 'dva' + S.doc.r); while (hd.nextSibling) sc.appendChild(hd.nextSibling); an.appendChild(sc); h = d2.innerHTML; }
  }
  /* no page picker: the document scrolls, and each page is numbered at its foot */
  h = h.replace(/<label class="sr" for="pgsel">Page<\/label><select id="pgsel"[\s\S]*?<\/select>/, '');
  return h.replace(/<span class="zoom">[\s\S]*?<\/button><\/span>/, '').replace(/<button class="ib" data-act="zoom"[^>]*>[\s\S]*?<\/button>/g, '');
};
/* the list header: "Documents" and "0 of 59 verified", with a search button that opens a search row */
S.dvq = null;
var DVL_LIST = docList;
docList = function (T, d) {
  var h = DVL_LIST(T, d); if (!DVX() || !d.rv) return h;
  var n = rowOrder(T).filter(function (id) { return T.cells[id]; }).length;
  h = h.replace(/<div class="rv-chips">[\s\S]*?<\/div>/, '');
  h = h.replace(/<div class="rv-lh"><b>Documents<\/b><span>[^<]*<\/span><\/div>/, '<div class="rv-lh"><b>Documents <span class="dvl-n">' + n + '</span></b><span class="dvl-r"><button class="ib dvl-s" data-act="dvlSort" aria-haspopup="menu" aria-label="Sort documents" data-tip="Sort">' + DVL_SORT_IC + '</button><button class="ib dvl-s" data-act="addFilesMenu" aria-haspopup="menu" aria-label="Add documents" data-tip="Add documents">' + I('plus', 'ico-14') + '</button><button class="ib dvl-s' + (S.dvq != null ? ' on' : '') + '" data-act="dvlSearch" aria-label="Search documents" data-tip="Search">' + I('search', 'ico-14') + '</button></span></div>'
    + (S.dvq != null ? '<label class="dvl-q">' + I('search', 'ico-14') + '<input id="dvl-q" placeholder="Search documents" value="' + esc(S.dvq) + '" data-in="dvlQ" autocomplete="off"><button class="ib" data-act="dvlSearch" aria-label="Close search">' + I('x', 'ico-12') + '</button></label>' : ''));
  /* an amber dot on every document with answers that need review, as in the table and the old picker */
  h = h.replace(/(<button class="rv-i[^"]*" data-act="docPick" data-arg="(\d+)"[^>]*>[\s\S]*?)(<span class="rv-fl">|<\/button>)/g, function (m, a, id, z) { return rvStats(T, +id).nr > 0 && a.indexOf('dvl-nr') < 0 ? a + '<span class="dvl-nr" aria-label="Needs review" data-tip="Needs review"></span>' + z : m; });
  if (S.dvq) { var q = S.dvq.toLowerCase(); h = h.replace(/<button class="rv-i[^"]*" data-act="docPick" data-arg="(\d+)"[\s\S]*?<\/button>/g, function (m, id) { return DOCS[+id].n.toLowerCase().indexOf(q) >= 0 ? m : ''; }); }
  return h;
};
INPUT.dvlQ = function (el) { S.dvq = el.value; var p = el.selectionStart; render(); var i = $('#dvl-q'); if (i) { i.focus(); i.setSelectionRange(p, p); } };
ACTS({ dvlSearch: function () { S.dvq = S.dvq == null ? '' : null; render(); var i = $('#dvl-q'); if (i) i.focus(); } });

/* sort the documents list: as in the table, A to Z, Z to A, or the ones needing review first */
var DVL_SORT_IC = '<svg class="ico ico-14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4v16M3.5 7.5 7 4l3.5 3.5"/><path d="M17 20V4M13.5 16.5 17 20l3.5-3.5"/></svg>';
S.dvSort = 'table';
ACTS({
  dvlSort: function () { S.dvSort = S.dvSort === 'az' ? 'za' : 'az'; render(); }
});
var DVL_RV = rvIds;
rvIds = function (T) {
  var ids = DVL_RV(T); if (!DVX() || S.dvSort === 'table') return ids;
  var n = function (id) { return DOCS[id].n.toLowerCase(); };
  if (S.dvSort === 'az') return ids.slice().sort(function (a, b) { return n(a) < n(b) ? -1 : 1; });
  if (S.dvSort === 'za') return ids.slice().sort(function (a, b) { return n(a) > n(b) ? -1 : 1; });
  return ids.slice().sort(function (a, b) { return (rvStats(T, b).nr > 0) - (rvStats(T, a).nr > 0); });
};


/* ---------- the Review Tables list: row 1 opens the current design, "Review Tables 1" and "Review Tables 2" open the two document views ---------- */
var DV_ROWS = [
  { id: 'dv1', n: 'Review Tables 1', st: 'active', docs: 59, own: 'matt', when: '2026-11-29T09:30', dv: 1 },
  { id: 'dv2', n: 'Review Tables 2', st: 'active', docs: 59, own: 'matt', when: '2026-11-29T09:20', dv: 2 }
];
function dvAddRows(rows) { return rows; /* Review Tables 1 and 2 rows retired 30 Nov: the three-pane review is now every table's Review mode */ if (!rows || rows.some(function (r) { return r.dv; })) return rows; var i = rows.findIndex(function (r) { return r.ours; }); rows.splice(i + 1, 0, DV_ROWS[0], DV_ROWS[1]); return rows; }
var DV_INIT = vlInit;
vlInit = function () { var had = !!VL.rows; DV_INIT(); if (RT4() && VL.rows && (!had || !VL.rows.some(function (r) { return r.dv; }))) dvAddRows(VL.rows); };
var DV_BOOT = VL_BOOT_ROWS;
VL_BOOT_ROWS = function () { var r = DV_BOOT(); return RT4() ? dvAddRows(r) : r; };
/* the demo rows in every state, kept apart from the current design: set when a document view opens, put back when it closes */
function dvSeed(T) {
  if (T._dvSave) return;
  var save = []; T._dvSave = save;
  var ids = rowOrder(T).filter(function (id) { return T.cells[id]; }), keys = T.cols.filter(function (k) { return k !== 'pb'; });
  var set = function (id, k, fn) { var c = T.cells[id] && T.cells[id][k]; if (!c || c.state === 'ur') return; if (!c._dvS) { c._dvS = 1; save.push([id, k, c.state, c.by, c.on, !!c.flag]); } fn(c); };
  var all = function (id, st) { keys.forEach(function (k) { set(id, k, function (c) { if (st === 'v') { c.state = 'v'; c.by = S.viewer; c.on = NOW.label; } else if (c.state === 'v') c.state = 'nyv'; c.flag = false; }); }); };
  var half = function (id) { all(id, 'n'); keys.slice(0, Math.ceil(keys.length / 2)).forEach(function (k) { var c = T.cells[id][k]; if (c && c.state !== 'ur') { c.state = 'v'; c.by = S.viewer; } }); };
  var flag = function (id, k) { var c = T.cells[id][k]; if (c) { c.flag = true; if (c.state === 'v') c.state = 'nyv'; } };
  var nr = function (id) { all(id, 'n'); var c = T.cells[id][keys[2]]; if (c && c.state !== 'ur') c.state = 'tc'; };
  /* rows 1–9: needs review · fully verified · half verified · needs review and flagged · needs review · fully verified · verified but one flagged · half verified and flagged · fully verified */
  var plan = ['nr', 'v', 'half', 'nrf', 'nr', 'v', 'vf', 'halff', 'v'];
  plan.forEach(function (p, i) { var id = ids[i]; if (id == null) return;
    if (p === 'v') all(id, 'v'); else if (p === 'half') half(id); else if (p === 'nr') nr(id);
    else if (p === 'nrf') { nr(id); flag(id, keys[1]); } else if (p === 'vf') { all(id, 'v'); flag(id, keys[3]); } else if (p === 'halff') { half(id); flag(id, keys[keys.length - 1]); } });
}
function dvUnseed(T) { if (!T || !T._dvSave) return; T._dvSave.forEach(function (x) { var c = T.cells[x[0]] && T.cells[x[0]][x[1]]; if (!c) return; c.state = x[2]; c.by = x[3]; c.on = x[4]; c.flag = x[5]; delete c._dvS; }); T._dvSave = null; }
var DV_OPENROW = vlOpenRow;
vlOpenRow = function (id, withChat) {
  if (!RT4()) return DV_OPENROW(id, withChat);
  var r = VL.rows && VL.rows.find(function (x) { return x.id === id; }), T = VL.home && getT(VL.home.table);
  if (!r || !r.dv) { dvMode(0); dvUnseed(T); S.doc = null; return DV_OPENROW(id, withChat); }
  dvMode(r.dv); DV_OPENROW(id, false); T = curT(); if (!T) return;
  dvSeed(T); render(); /* opens on the table, like the current design; the new document view shows when a document is opened */
};
/* back to the list leaves the document views */
var DV_NAV = ACT.vlNav;
ACTS({ vlNav: function (el) { if (RT4()) { dvMode(0); dvUnseed(VL.home && getT(VL.home.table)); } DV_NAV(el); } });
