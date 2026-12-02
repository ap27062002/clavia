
/* ---------- Board 4 + shareable: preview columns on the first 5 documents, then Run from the table ----------
   Any column can be previewed: from "+ Add column" (one) or from the Add columns builder (several).
   A divider after the 5th row carries a Run button under each preview column and "Run all" at its start. */
function pvSet(T) { return (T.pv = T.pv || { keys: [], ids: [] }); }
function pvKeys(T) { var p = pvSet(T), k = p.keys.slice(); if (T.preview && T.preview.key && k.indexOf(T.preview.key) < 0) k.push(T.preview.key); return k.filter(function (x) { return T.cols.indexOf(x) >= 0; }); }
function pvIds(T, k) { return T.preview && T.preview.key === k ? T.preview.ids : pvSet(T).ids; }
function pvFirst5(T) { return rowOrder(T).filter(function (id) { return T.cells[id]; }).slice(0, 5); }
function pvRest(T, k) { return liveDocs(T).filter(function (id) { return T.cells[id] && !T.cells[id][k]; }); }

/* adding columns as a preview: the same as adding them, but Clavia reads only the first 5 documents */
var PV_ADD0 = addColumns;
addColumns = function (T, keys, custom) {
  if (!window.__rtPv || !RT4()) return PV_ADD0(T, keys, custom);
  keys = keys.filter(function (k) { return T.cols.indexOf(k) < 0; }); if (!keys.length) return null;
  if (custom) Object.assign(T.custom, custom);
  var at = T.cols.indexOf('pb'); keys.forEach(function (k) { if (k === 'pb' || at < 0) T.cols.push(k); else T.cols.splice(T.cols.indexOf('pb'), 0, k); });
  var p = pvSet(T); if (!p.keys.length) p.ids = pvFirst5(T); keys.forEach(function (k) { if (p.keys.indexOf(k) < 0) p.keys.push(k); });
  var job = { keys: keys, ids: p.ids.slice(), p: 0, done: function () { toast(keys.length === 1 ? colName(T, keys[0]) + ' previewed on 5 documents. Run it when you are happy.' : keys.length + ' columns previewed on 5 documents. Run them when you are happy.'); } };
  if (T.colRun) (T.colQ = T.colQ || []).push(job); else T.colRun = job; tick();
  return job;
};
function pvRun(T, keys) {
  keys.forEach(function (k) {
    if (T.preview && T.preview.key === k) { if (S.cq && S.cq.key === k) { ACT.cqAdd(); return; } T.preview = null; }
    var p = pvSet(T); p.keys = p.keys.filter(function (x) { return x !== k; });
    var rest = pvRest(T, k);
    var job = { keys: [k], ids: rest, p: 0, done: function () { toast(colName(T, k) + ' is filled in for every document.'); } };
    if (T.colRun) (T.colQ = T.colQ || []).push(job); else T.colRun = job;
  });
  tick(); render();
}
ACTS({
  pvRun: function (el) { pvRun(curT(), [el.dataset.arg]); },
  pvRunAll: function () { var T = curT(); pvRun(T, pvKeys(T)); },
  pvDrop: function (el) { var T = curT(), k = el.dataset.arg; if (T.preview && T.preview.key === k) { ACT.cqClose(); return; } var p = pvSet(T); p.keys = p.keys.filter(function (x) { return x !== k; }); T.cols = T.cols.filter(function (x) { return x !== k; }); liveDocs(T).forEach(function (id) { if (T.cells[id]) delete T.cells[id][k]; }); render(); toast('Removed the preview of ' + colName(T, k)); }
});

/* the table: preview columns get the Preview pill, their unread cells show faint dots, and the Run divider sits after the 5th row */
var PV_GRID = renderGrid;
renderGrid = function (T, mode) {
  var h = PV_GRID(T, mode); if (!RT4() || !T) return h;
  var keys = pvSet(T).keys.filter(function (k) { return T.cols.indexOf(k) >= 0; }); var all = pvKeys(T); if (!all.length) return h;
  keys.forEach(function (k) {
    var ids = pvIds(T, k);
    h = h.replace(new RegExp('(<td class="cell c-' + k + '[^"]*"[^>]*data-r="(\\d+)"[^>]*>)<div class="cin">[\\s\\S]*?</div></td>', 'g'), function (m, open, r) { return ids.indexOf(+r) >= 0 ? m : open.replace('class="cell', 'class="cell pv-out') + '<div class="cin"><span class="pv-dots" aria-label="Not run yet">···</span></div></td>'; });
    var at = h.indexOf('<th scope="col" data-c="' + k + '"'), end = at < 0 ? -1 : h.indexOf('</button></div>', at);
    if (end > 0) h = h.slice(0, end) + '<span class="pv-tag">Preview</span>' + h.slice(end);
  });
  if (keys.length) h = '<style>' + keys.map(function (k) { return 'table.g th[data-c="' + k + '"], table.g td.cell[data-c="' + k + '"], table.g td.pv-c[data-c="' + k + '"] { min-width: 280px !important; width: 280px !important; max-width: none !important; }'; }).join(' ') + '</style>' + h;
  /* the divider row goes after the last previewed document in the current order */
  var ids = pvSet(T).ids.length ? pvSet(T).ids : (T.preview ? T.preview.ids : []), order = rowOrder(T), last = -1;
  ids.forEach(function (id) { var i = order.indexOf(id); if (i > last) last = i; }); if (last < 0) return h;
  var lastId = order[last], rest = liveDocs(T).length - ids.length, busy = !!T.colRun;
  var pill = function (act, arg, label, tip) { return '<button class="pv-pill" data-act="' + act + '"' + (arg ? ' data-arg="' + arg + '"' : '') + (busy ? ' disabled' : '') + ' data-tip="' + tip + '" data-stop>' + I('play', 'ico-12') + label + '</button>'; };
  all.forEach(function (k) {
    h = h.replace(new RegExp('(<td class="cell c-' + k + ')([^"]*"[^>]*data-r="' + lastId + '"[^>]*>)'), function (m, a1, a2) { return a1 + ' pv-edge' + a2 + pill('pvRun', k, 'Run', 'Read the other ' + rest + ' documents for ' + esc(colName(T, k))); });
  });
  return h;
};

/* the builder: the new columns sit as a plain list with dividers, and the footer can preview them first */
var PV_MCOLS = MODALS.cols;
MODALS.cols = function () {
  var h = PV_MCOLS(); if (!RT4() || S.cols.o.mode === 'proposal') return h;
  return h.replace(/(<button class="btn btn-p" id="cf-done" data-act="cfDone"([^>]*)>)/, function (m, b, attrs) { return '<button class="btn" data-act="rtPv"' + (/disabled/.test(attrs) ? ' disabled' : '') + ' data-tip="Answer the first 5 documents, then run from the table">' + I('play', 'ico-12') + 'Preview on 5</button>' + b; });
};
ACTS({ rtPv: function (el) { window.__rtPv = true; try { ACT.cfDone(el); } finally { window.__rtPv = false; } } });
/* the "+ Add column" card after a preview: Preview again and Run on N, the same words as the divider; × on the card or divider drops it */
var PV_CQ = cqHtml;
cqHtml = function () {
  var h = PV_CQ(); if (!RT4() || !S.cq || !S.cq.pv) return h;
  var T = curT(), rest = liveDocs(T).length - (S.cq.pv.ids || []).length;
  return h.replace(/<button class="btn btn-sm" data-act="cqClose">Discard<\/button>/, '<button class="btn btn-sm" data-act="cqPreview"' + (S.cq.pv.busy ? ' disabled' : '') + '>Preview</button>')
    .replace(/(<button class="btn btn-sm btn-p" data-act="cqAdd"[^>]*>)Accept<\/button>/, '$1' + I('play', 'ico-12') + 'Run</button>')
    .replace('Answers are in the first 5 rows of the table.', 'Answers are in the first 5 rows. Run it on the rest when you are happy.');
};

/* Run all sits in the toolbar while two or more columns are in preview */
var PVX_RT = renderTable;
renderTable = function (T) {
  var h = PVX_RT(T); if (!RT4() || !T) return h;
  var n = pvKeys(T).length; if (n < 2) return h;
  return h.replace('<span class="grow"></span><span class="wrapt"', '<span class="grow"></span><button class="btn btn-sm btn-p pv-tball" data-act="pvRunAll"' + (T.colRun ? ' disabled' : '') + ' data-tip="Read the other documents for every preview column">' + I('play', 'ico-12') + 'Run all</button><span class="wrapt"');
};
