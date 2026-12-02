
/* ---------- the document panel: an open answer reads like the cell card ----------
   Column icon and name with Verify, Flag, Re-run and fold; Answer with Edit; Reasoning with its source numbers
   (hover shows the clause). No comments, history or tabs here: those live in the cell card. */
function cdDocTools(T, r, c, x, mode) {
  var canReview = mode !== 'view' && x.state !== 'ur' && !x.manual && !x.rec && !(c === 'dead' && x.state === 'nic'), two = x.two && x.state === 'tc', t = '';
  if (canReview) {
    t += x.state === 'v' ? '<button class="ib cd-ic cd-on-v" data-act="cdDocUnv" data-arg="' + c + '" aria-label="Verified. Unverify" data-tip="Verified · click to unverify">' + CD_TICKON + '</button>'
      : '<button class="ib cd-ic" data-act="quickVerify" data-arg="' + c + '" aria-label="Verify" data-tip="' + (two ? 'Pick one of the two answers first' : 'Verify') + '"' + (two ? ' disabled' : '') + '>' + CD_TICK + '</button>';
    t += x.flag ? '<button class="ib cd-ic cd-on-f" data-act="flagOff" data-arg="' + c + '" aria-label="Flagged. Remove flag" data-tip="Flagged · click to remove the flag">' + I('flag', 'ico-16') + '</button>'
      : '<button class="ib cd-ic" data-act="flagSet" data-arg="' + c + '" aria-label="Flag" data-tip="Flag">' + I('flag', 'ico-16') + '</button>';
  } else if (x.state === 'v') t += '<span class="cd-ic cd-on-v" role="img" aria-label="Verified">' + CD_TICKON + '</span>';
  return t + '<button class="ib cd-ic" data-act="docMore" data-arg="' + c + '" aria-expanded="true" aria-label="Fold" data-tip="Fold">' + I('chevU', 'ico-16') + '</button>';
}
var CDD_DOC = renderDoc;
renderDoc = function (T) {
  var h = CDD_DOC(T); if (cv2() || !S.doc) return h;
  var d = document.createElement('div'); d.innerHTML = h;
  var r = S.doc.r, mode = modeOf(T);
  [].forEach.call(d.querySelectorAll('.dv-ans .ai'), function (ai) {
    if (!ai.querySelector('.cx-more')) {
      var fc = ai.dataset.arg, fx = T.cells[r] && T.cells[r][fc]; if (!fx || !fc) return;
      var fa = ai.querySelector('.a'), mark = fx.flag ? '<span class="cd-st cd-on-f" data-tip="Flagged">' + I('flag', 'ico-14') + '</span>' : fx.state === 'v' ? '<span class="cd-st cd-on-v" data-tip="Verified">' + CD_TICKON + '</span>' : needsRev(T, fx) ? '<span class="cd-st" data-tip="Needs review"><i class="cdot mid"></i></span>' : '';
      ai.classList.add('cd-ai', 'cd-folded');
      ai.innerHTML = '<div class="cd-doc"><div class="cd-h"><span class="cd-col">' + colTypeIco(colDef(T, fc)) + '<span class="cd-coln">' + esc(colName(T, fc)) + '</span></span><span class="cd-ht">' + mark + '<button class="ib cd-ic" data-act="docMore" data-arg="' + fc + '" aria-expanded="false" aria-label="Open ' + esc(colName(T, fc)) + '" data-tip="Open">' + I('chevD', 'ico-16') + '</button></span></div>'
        + (window.CD_FOLD_NAME_ONLY ? '' : '<div class="cd-ans cd-fans">' + (fa ? fa.innerHTML : '') + '</div>') + '</div>';
      return;
    }
    var c = ai.dataset.arg, x = T.cells[r] && T.cells[r][c];
    if (x && !x.rec) {
      var a = ai.querySelector('.a'), editing = S.editing && S.doc.c === c, canEdit = mode !== 'view' && !x.manual && x.state !== 'ur' && c !== 'pb' && !(c === 'dead' && x.state === 'nic');
      var nr = !x.flag && needsRev(T, x) ? nrMark(x.state === 'tc' ? shownWhy(T, DOCS[r], c) || '' : '') : '';
      ai.classList.add('cd-ai');
      ai.innerHTML = '<div class="cd-doc" data-stop>'
        + '<div class="cd-h"><span class="cd-col">' + colTypeIco(colDef(T, c)) + '<span class="cd-coln">' + esc(colName(T, c)) + '</span></span><span class="cd-ht">' + cdDocTools(T, r, c, x, mode) + '</span></div>'
        + '<div class="cd-lr"><span class="cd-ll"><span class="cellc-l">Answer</span>' + nr + '</span>' + (canEdit && !editing ? '<button class="ib cd-ed" data-act="docEdit" data-arg="' + c + '" aria-label="Edit answer" data-tip="Edit">' + I('pencil', 'ico-14') + '</button>' : '') + '</div>'
        + '<div class="cd-ans">' + (a ? a.innerHTML : esc(x.ans || 'Not in contract')) + '</div>'
        + cdWhy(T, r, c, x) + '</div>';
    }
  });
  h = d.innerHTML;
  return S.cdp && S.sel ? h + '<div class="cdp-ov">' + cdPanel(T) + '</div>' : h;
};
/* View all and History in the document: the same panel, over the answers */
var CDD_ALL = ACT.cdAll, CDD_HIST = ACT.cdHist;
ACTS({
  cdAll: function (el) { if (S.doc) { S.sel = { r: S.doc.r, c: (el && el.dataset.arg) || S.doc.c }; S.cdp = { kind: 'cm', scope: 'cell' }; render(); return; } CDD_ALL(el); },
  cdHist: function (el) { if (S.doc) { S.sel = { r: S.doc.r, c: (el && el.dataset.arg) || S.doc.c }; S.cdp = { kind: 'hist' }; render(); return; } CDD_HIST(el); },
  cdDocCm: function (el) { var c = el.dataset.arg || S.doc.c, r = S.doc.r; S.cmBox = S.cmBox && S.cmBox.r === r && S.cmBox.c === c ? null : { r: r, c: c }; render(); var t = $('#cx-' + r + '-' + c); if (t) t.focus(); },
  cdDocUnv: function (el, e) { if (e) e.stopPropagation(); S.sel = { r: S.doc.r, c: el.dataset.arg }; ACT.unverify(el); },
  cdDocRerun: function (el, e) { if (e) e.stopPropagation(); S.sel = { r: S.doc.r, c: el.dataset.arg }; ACT.rerunOne(el); }
});

/* the document highlights only the clause in use: the one whose number was clicked, else the answer's own */
var CDD_PAPER = paperItems;
paperItems = function (items, pid) { var h = CDD_PAPER(items, pid); return cv2() || !S.doc ? h : h.replace(/<p class="hl cx-hl"><span class="n">/g, '<p><span class="n">'); };

/* opening an answer, from the table or in the panel, takes the document to its first source and marks only that */
function cdFirstPid(r, c) { var T = curT(), s = T && T.cells[r] && T.cells[r][c] ? cvSources(T, r, c) : []; return s.length ? s[0].pid : null; }
var CDD_OPEN = openDocAt;
openDocAt = function (id, key, pid) { return CDD_OPEN(id, key, pid || (cv2() ? null : cdFirstPid(id, key))); };
var CDD_CELL = ACT.docCell, CDD_MORE = ACT.docMore;
ACTS({
  docCell: function (el, e) { if (e && e.target && e.target.closest && e.target.closest('.dva-edit, .dva-more, .cd-doc [data-act], .cd-why-p')) return; CDD_CELL(el, e); if (S.doc && !cv2()) { S.doc.pid = cdFirstPid(S.doc.r, S.doc.c); S.doc.jump = true; render(); } },
  docMore: function (el, e) {
    var c = el.dataset.arg, m = S.doc.more || {}, wasOpen = m[c] != null ? m[c] : c === S.doc.c; CDD_MORE(el, e);
    if (!wasOpen && !cv2()) { var prev = S.doc.c, mm = S.doc.more || (S.doc.more = {}); if (prev !== c && mm[prev] == null) mm[prev] = true; /* the answer open before stays open */ S.doc.c = c; S.sel = { r: S.doc.r, c: c }; S.doc.pid = cdFirstPid(S.doc.r, c); S.doc.page = null; S.doc.jump = true; render(); }
  }
});
