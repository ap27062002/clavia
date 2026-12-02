/* ---------- Board 4 + shareable: the preview flow, finished ----------
   1 · Preview jumps the table to the new columns; their first 5 cells shimmer while Clavia reads them.
   2 · A charcoal "Preview" tag marks each preview column; the toolbar holds one box: "N columns in preview | Discard  Run all";
       the unread cells are faintly hatched and each column has a slim Run button under its 5th row.
   3 · A preview answer's card offers Edit question; 4 · that opens the column card with Preview again (the same 5 documents).
   5 · While a column fills in, its header shows "12 of 54" with a small bar. */
function pvfReading(T, keys) { var j = T.colRun; return !!(j && keys.some(function (k) { return j.keys.indexOf(k) >= 0 && j.ids.length <= 5; })); }
function pvfJump(keys) { setTimeout(function () { var g = $('.gs'), th = keys && keys.length && document.querySelector('th[data-c="' + keys[0] + '"]'); if (!g || !th) return; var gr = g.getBoundingClientRect(), tr = th.getBoundingClientRect(); g.scrollLeft += tr.left - gr.left - 260; }, 40); }
var PVF_RT = renderTable;
renderTable = function (T) {
  var h = PVF_RT(T); if (!RT4() || !T) return h;
  h = h.replace(/<button class="btn btn-sm btn-p pv-tball"[\s\S]*?<\/button>/, '');
  var keys = pvKeys(T); if (!keys.length) return h;
  var n = keys.length, reading = pvfReading(T, keys), busy = !!T.colRun;
  var box = '<div class="pvf-box" role="group" aria-label="Preview">' + (reading ? '<span class="pvf-t">' + quill('work') + 'Previewing ' + pl(n, 'column') + '…</span>' : '<span class="pvf-t">' + pl(n, 'column') + ' in preview</span>')
    + '<span class="pvf-sep" aria-hidden="true"></span><button class="pvf-l" data-act="pvfDiscard"' + (reading ? ' disabled' : '') + '>Discard</button><button class="pvf-l pvf-p" data-act="pvRunAll"' + (busy ? ' disabled' : '') + ' data-tip="Read the other documents for every preview column">Run all</button></div>';
  return h.replace('<button class="ib hd-wrap', box + '<button class="ib hd-wrap');
};
/* the header: a charcoal Preview tag, or progress while the column fills in */
var PVF_GRID = renderGrid;
renderGrid = function (T, mode) {
  var h = PVF_GRID(T, mode); if (!RT4() || !T) return h;
  h = h.replace(/<span class="pv-tag">Preview<\/span>/g, '<span class="pv-tag pvf-tag">Preview</span>');
  var keys = pvKeys(T); if (keys.length && pvfReading(T, keys)) h = h.replace(/<button class="pv-pill"[\s\S]*?<\/button>/g, '');
  var j = T.colRun; if (!j || j.ids.length <= 5 || j.keys.length > 1) return h;
  /* a column that is filling in keeps its preview width, so its name and progress both fit */
  h = '<style>' + j.keys.map(function (k) { return 'table.g th[data-c="' + k + '"], table.g td.cell[data-c="' + k + '"] { min-width: 280px !important; width: 280px !important; max-width: none !important; }'; }).join(' ') + '</style>' + h;
  j.keys.forEach(function (k) {
    var at = h.indexOf('<th scope="col" data-c="' + k + '"'), end = at < 0 ? -1 : h.indexOf('</button></div>', at); if (end < 0) return;
    var pc = Math.round(100 * j.p / j.ids.length);
    h = h.slice(0, end) + '<span class="pvf-prog" aria-label="' + j.p + ' of ' + j.ids.length + ' documents read">' + j.p + ' of ' + j.ids.length + '<i><b style="width:' + pc + '%"></b></i></span>' + h.slice(end);
  });
  return h;
};
/* 1 · after Preview on 5, show the new columns */
var PVF_RTPV = ACT.rtPv;
ACTS({ rtPv: function (el) { var before = curT().cols.slice(); PVF_RTPV(el); var T = curT(); pvfJump(T.cols.filter(function (k) { return before.indexOf(k) < 0; })); } });
/* 3 · the column's Edit column (header menu) opens the card with Preview again */
ACTS({
  pvfEditQ: function (el) { var k = el.dataset.arg; S.sel = null; S.menu = null; ACT.editQuestion({ dataset: { arg: k } }); },
  pvfDiscard: function () {
    var T = curT(), keys = pvKeys(T); if (!keys.length) return;
    if (T.preview && keys.indexOf(T.preview.key) >= 0 && S.cq && S.cq.key === T.preview.key) { ACT.cqClose(); keys = pvKeys(T); }
    var p = pvSet(T); keys.forEach(function (k) { p.keys = p.keys.filter(function (x) { return x !== k; }); if (T.preview && T.preview.key === k) T.preview = null; T.cols = T.cols.filter(function (x) { return x !== k; }); liveDocs(T).forEach(function (id) { if (T.cells[id]) delete T.cells[id][k]; }); });
    if (!p.keys.length) p.ids = [];
    S.sel = null; render(); toast('Discarded the preview');
  },
  /* 4 · Preview again: save the edited question and re-read the same 5 documents */
  cqPvAgain: function () {
    var c = S.cq, T = curT(); if (!c || !c.edit || !T || !c.q.trim()) return;
    if (c.type === 'Pick list' && !c.options.filter(function (x) { return String(x).trim(); }).length) { toast('Add at least one option for a pick list.'); return; }
    var k = c.edit, d = colDef(T, k), ids = pvIds(T, k).slice();
    T.custom[k] = Object.assign({}, d, { name: c.name.trim() || d.name, q: c.q.trim(), type: c.type, options: c.type === 'Pick list' ? c.options.slice() : d.options, gen: genFor(k, c.q + ' ' + c.name) });
    ids.forEach(function (id) { if (T.cells[id]) delete T.cells[id][k]; });
    var job = { keys: [k], ids: ids, p: 0, done: function () { render(); } };
    if (T.colRun) (T.colQ = T.colQ || []).push(job); else T.colRun = job;
    S.cq = null; tick(); render(); pvfJump([k]);
  }
});
/* the column card for a column still in preview: Cancel | Preview again (no Save) */
var PVF_CQ = cqHtml;
cqHtml = function () {
  var h = PVF_CQ(), c = S.cq, T = curT(); if (!RT4() || !c || !c.edit || !T || pvKeys(T).indexOf(c.edit) < 0) return h;
  return h.replace(/<button class="btn btn-sm btn-p" data-act="cqSave"[^>]*>[\s\S]*?<\/button>/, '<button class="btn btn-sm btn-p" data-act="cqPvAgain"' + (c.q.trim() ? '' : ' disabled') + ' data-tip="Read the same 5 documents again">' + I('play', 'ico-12') + 'Preview again</button>')
    .replace(/<label class="cqe-ovr">[\s\S]*?<\/label>/, '');
};
/* opening Edit on another column must not throw away a preview made from the "+ Add column" card */
var PVF_EQ = ACT.editQuestion;
ACTS({ editQuestion: function (el) {
  var T = curT(), c = S.cq; if (!RT4() || !T || !c || !c.pv) return PVF_EQ(el);
  if (c.key === el.dataset.arg) { S.menu = null; render(); var q = $('#cq-q'); if (q) q.focus(); return; }
  S.cq = null; PVF_EQ(el);
} });
/* renewal questions are answered from the contract's own text, like other common clauses */
if (window.PRESET_DEMO && typeof TOPIC_GEN !== 'undefined') TOPIC_GEN.push([/renew/, /\brenew(?:s|al|ed)?\b/i, 'automatic renewal']);
