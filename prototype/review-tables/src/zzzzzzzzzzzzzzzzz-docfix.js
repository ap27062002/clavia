/* ---------- Board 4 + shareable: document view fixes (30 Nov) ----------
   1 · Verified answers keep the flag button (card and document view).
   2 · Closed answers in the document view show the whole answer.
   3 · Hovering a closed answer shows verify and flag.
   4 · Opening a document from its row (name click, Open, Open document) or starting Review mode: every answer closed, document at the top.
   5 · Review mode has no yellow bar; Previous / Next / Done sit in the answers header.
   6 · Grey space around the page as in Clavia Intake (20px, 18px at the sides).
   7 · The two-pane document view uses the same top rows as Review mode. */
function dfxOn() { return RT4() && !!S.doc; }
function dfxTwo() { return dfxOn() && !(typeof DVX === 'function' && DVX()); }
function dfxFlagBtn(c) { return '<button class="ib cd-ic" data-act="flagSet"' + (c ? ' data-arg="' + c + '"' : '') + ' aria-label="Flag" data-tip="Flag">' + I('flag', 'ico-16') + '</button>'; }

/* 1 · the card */
var DFX_POP = renderPop;
renderPop = function () {
  var h = DFX_POP(); if (!RT4() || !h || !S.sel) return h;
  var T = curT(), x = T && T.cells[S.sel.r] && T.cells[S.sel.r][S.sel.c];
  if (x && x.state === 'v' && !x.flag && h.indexOf('data-act="flagSet"') < 0) h = h.replace(/(<button class="ib cd-ic cd-on-v" data-act="unverify"[\s\S]*?<\/button>)/, '$1' + dfxFlagBtn());
  return h;
};

/* 1, 2, 3, 5, 7 · the document view */
var DFX_DOC = renderDoc;
renderDoc = function (T) {
  var h = DFX_DOC(T); if (!dfxOn() || !T) return h;
  var r = S.doc.r, d = document.createElement('div'); d.innerHTML = h;
  /* 1 · open answers: a verified one keeps its flag button */
  [].forEach.call(d.querySelectorAll('[data-act=cdDocUnv]'), function (b) { var c = b.dataset.arg, x = T.cells[r] && T.cells[r][c]; if (x && !x.flag && !b.parentElement.querySelector('[data-act=flagSet]')) b.insertAdjacentHTML('afterend', dfxFlagBtn(c)); });
  /* 3 · closed answers: verify and flag on hover */
  if (modeOf(T) !== 'view') [].forEach.call(d.querySelectorAll('.cd-ai.cd-folded'), function (ai) {
    var c = ai.dataset.arg, x = T.cells[r] && T.cells[r][c], ht = ai.querySelector('.cd-ht'); if (!c || !x || !ht || x.state === 'ur' || x.manual || x.rec) return;
    var v = x.state === 'v' ? '<button class="ib cd-ic cd-on-v" data-act="cdDocUnv" data-arg="' + c + '" aria-label="Verified. Unverify" data-tip="Verified · click to unverify">' + CD_TICKON + '</button>'
      : '<button class="ib cd-ic" data-act="quickVerify" data-arg="' + c + '" aria-label="Verify" data-tip="Verify">' + CD_TICK + '</button>';
    var f = x.flag ? '<button class="ib cd-ic cd-on-f" data-act="flagOff" data-arg="' + c + '" aria-label="Flagged. Remove flag" data-tip="Flagged · click to remove the flag">' + I('flag', 'ico-16') + '</button>' : dfxFlagBtn(c);
    ht.insertAdjacentHTML('afterbegin', '<span class="dfx-q" data-stop>' + v + f + '</span>');
  });
  /* 5 · no review bar: Previous / Next / Done join the answers header */
  var bar = d.querySelector('.rvb');
  if (bar) {
    var prev = bar.querySelector('[data-act=rvStep][data-arg="-1"]'), next = bar.querySelector('[data-act=rvStep][data-arg="1"]'), done = bar.querySelector('[data-act=closeDoc]');
    var ab = d.querySelector('.dv-bar [data-act=download]');
    if (ab) ab.insertAdjacentHTML('beforebegin', '<span class="dfx-rv">'
      + '<button class="ib dfx-nav" data-act="rvStep" data-arg="-1" aria-label="Previous answer to review" data-tip="Previous"' + (prev && prev.disabled ? ' disabled' : '') + '>' + I('chevL', 'ico-16') + '</button>'
      + '<button class="ib dfx-nav" data-act="rvStep" data-arg="1" aria-label="Next answer to review" data-tip="Next"' + (next && next.disabled ? ' disabled' : '') + '>' + I('chevR', 'ico-16') + '</button>'
      + '<button class="btn btn-sm btn-p dfx-done" data-act="closeDoc">Done</button></span><span class="dfx-sep" aria-hidden="true"></span>');
    var sec = d.querySelector('section.dv'); if (sec) sec.classList.add('dfx-nobar');
    bar.remove();
  }
  /* 7 · two-pane: the same header as Review mode */
  if (dfxTwo()) {
    var ah = d.querySelector('.rv-ah'), jb = ah && ah.querySelector('[data-act=rvJumpOpen]'), jw = jb && (jb.closest('.rv-jw') || (jb.parentElement !== ah ? jb.parentElement : jb));
    var ab2 = d.querySelector('.dv-ans-h .dva-bar'), vb = ab2 && ab2.querySelector('[data-act=verifyRow], .qa, .dva-done');
    if (jw && ab2) { jw.classList.add('rv-jw'); if (vb) ab2.insertBefore(jw, vb); else ab2.appendChild(jw); }
    if (ah) ah.remove();
    var jb2 = ab2 && ab2.querySelector('[data-act=rvJumpOpen]');
    if (ab2 && jb2 && !d.querySelector('.dva-title')) {
      var n = visibleCols(T).filter(function (c) { return c !== 'pb'; }).length, jwrap = jb2.closest('.rv-jw') || jb2;
      jb2.className = 'dva-title'; jb2.setAttribute('aria-haspopup', 'menu'); jb2.setAttribute('data-tip', 'Jump to an answer');
      jb2.innerHTML = 'Answers <span class="dva-n">' + n + '</span>' + I('chevD', 'ico-12');
      var g = ab2.querySelector('.grow'); ab2.insertBefore(jwrap, ab2.firstChild); if (!g) { g = document.createElement('span'); g.className = 'grow'; } ab2.insertBefore(g, jwrap.nextSibling);
    }
    var hd0 = d.querySelector('.dv-ans-h'); if (hd0) { hd0.classList.add('one'); [].forEach.call(hd0.querySelectorAll(':scope > b'), function (b) { b.remove(); }); }
    var an = d.querySelector('.dv-ans'), hd = an && an.querySelector(':scope > .dv-ans-h');
    if (an && hd && !an.querySelector('.dva-scroll')) { var sc = document.createElement('div'); sc.className = 'dva-scroll'; sc.setAttribute('data-keep', 'dva' + r); while (hd.nextSibling) sc.appendChild(hd.nextSibling); an.appendChild(sc); }
    var pg = d.querySelector('#pgsel'); if (pg) { var lb = d.querySelector('label[for=pgsel]'); if (lb) lb.remove(); pg.remove(); }
    [].forEach.call(d.querySelectorAll('.dv-bar .zoom, .dv-bar [data-act=zoom]'), function (z) { z.remove(); });
  }
  return d.innerHTML;
};
/* the two-pane header styles are Review mode's, switched on with html.dvh */
var DFX_R = render;
render = function () { var o = DFX_R.apply(this, arguments); var c = document.documentElement.classList; c.toggle('dvh', dfxTwo() && S.page !== 'tables'); c.toggle('dfx', RT4()); return o; };

/* 4 · open a document closed and at the top */
function dfxTop() {
  var go = function () { var s = document.querySelector('.dv-doc'); if (s) s.scrollTop = 0; var a = document.querySelector('.dva-scroll') || document.querySelector('.dv-ans'); if (a) a.scrollTop = 0; };
  go(); setTimeout(go, 60); setTimeout(go, 260);
}
function dfxClosed() {
  if (!S.doc) return; var T = curT(), m = S.doc.more = {};
  T.cols.forEach(function (k) { m[k] = false; }); S.doc.atTop = true; S.doc.pid = null; S.doc.jump = false; S.doc.page = 1; render(); dfxTop(); setTimeout(dfxTop, 600);
}
function dfxOpenRow(id) { openDocAt(id, curT().cols[0]); dfxClosed(); }
var DFX_ROWDOC = ACT.rowDoc, DFX_OPENSEL = ACT.openSel, DFX_SELROW = ACT.selRow, DFX_REVGO = ACT.revGo;
ACTS({
  rowDoc: function (el) { if (!RT4()) return DFX_ROWDOC(el); S.menu = null; dfxOpenRow(+el.dataset.arg); },
  openSel: function () { if (!RT4()) return DFX_OPENSEL(); var T = curT(), v = V(T), id = rowOrder(T).filter(function (x) { return v.rowsSel[x]; })[0]; if (id != null) dfxOpenRow(id); },
  selRow: function (el, e) {
    var t = e && e.target;
    if (RT4() && t && t.closest && !t.closest('.chk') && t.closest('.nm, .fico2')) { dfxOpenRow(+el.dataset.arg); return; }
    return DFX_SELROW(el, e);
  },
  revGo: function (el) { DFX_REVGO(el); if (RT4() && S.doc) dfxClosed(); }
});
/* the document keeps to the top until the person picks an answer or a clause */
var DFX_DM = ACT.docMore;
ACTS({ docMore: function (el, e) { if (S.doc) S.doc.atTop = false; return DFX_DM(el, e); } });
/* opening at the top: the usual glide to the source clause is skipped */
var DFX_GLIDE = glideTo;
glideTo = function (a, b) { if (RT4() && window.__dfxTop) return; return DFX_GLIDE(a, b); };
var DFX_OPEN_ROW0 = dfxOpenRow;
dfxOpenRow = function (id) { window.__dfxTop = true; try { DFX_OPEN_ROW0(id); } finally { window.__dfxTop = false; } };
var DFX_CLOSED0 = dfxClosed;
dfxClosed = function () { window.__dfxTop = true; try { DFX_CLOSED0(); } finally { window.__dfxTop = false; } };
/* the document leaves the top as soon as the person opens an answer or picks a clause */
var DFX_OPENAT = openDocAt;
openDocAt = function (id, key, pid) { if (S.doc && !window.__dfxTop) S.doc.atTop = false; return DFX_OPENAT(id, key, pid); };
