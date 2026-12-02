
/* ---------- one column from the header ----------
   "+ Add column" opens a card docked at the right of the table: Column name, Answer type (with icons; a pick list
   takes options), Prompt. Preview adds the column to the table marked Preview and answers the first five documents
   there; Run on all fills the rest; × takes the preview column away again. */
S.cq = null;
var NCP_TYPES = ['Free text', 'Date', 'Number', 'Money', 'Pick list', 'Clause text'];
function ncpTypeIco(t) { return I(TYPE_ICO[t] || 'tyText', 'ico-14'); }
function cqHtml() {
  var c = S.cq, T = curT(); if (!c || !T) return '';
  var ok = !!c.q.trim(), pv = c.pv, n = liveDocs(T).length, done = pv && !pv.busy, stale = done && c.dirty;
  var h = '<div class="ncp" data-stop role="dialog" aria-label="Add column"><div class="ncp-h"><b>Add column</b><button class="ib" data-act="cqClose" aria-label="' + (pv ? 'Discard the preview' : 'Close') + '" data-tip="' + (pv ? 'Discard the preview' : 'Close') + '">' + I('x', 'ico-14') + '</button></div>'
    + '<label class="fl" for="cq-name">Column name</label><input class="inp" id="cq-name" placeholder="e.g. Liability cap" value="' + esc(c.name) + '" data-in="cqName" autocomplete="off">'
    + '<span class="fl">Answer type</span><div class="ncp-type"><button class="ncp-tb" data-act="cqTypeMenu" aria-haspopup="listbox" aria-expanded="' + !!c.typeOpen + '">' + ncpTypeIco(c.type) + '<span>' + esc(c.type) + '</span>' + I('chevD', 'ico-12') + '</button>'
    + (c.typeOpen ? '<div class="ncp-tl" role="listbox">' + NCP_TYPES.map(function (t) { return '<button class="ncp-to' + (t === c.type ? ' on' : '') + '" role="option" aria-selected="' + (t === c.type) + '" data-act="cqType" data-arg="' + t + '">' + ncpTypeIco(t) + '<span>' + esc(t) + '</span></button>'; }).join('') + '</div>' : '') + '</div>';
  if (c.type === 'Pick list') h += '<span class="fl">Options</span><div class="ncp-opts">' + c.options.map(function (o, i) { return '<span class="ncp-o">' + esc(o) + '<button class="ncp-ox" data-act="cqOptDel" data-arg="' + i + '" aria-label="Remove ' + esc(o) + '">' + I('x', 'ico-12') + '</button></span>'; }).join('')
    + '<input class="ncp-oi" id="cq-opt" placeholder="' + (c.options.length ? 'Add another' : 'Type an option, then Enter') + '" data-enter="cqOptAdd" autocomplete="off"></div>';
  h += '<label class="fl" for="cq-q">Prompt</label><textarea class="inp" id="cq-q" rows="3" placeholder="What should Clavia find in each document?" data-in="cqQ">' + esc(c.q) + '</textarea>';
  if (pv) h += '<p class="ncp-st">' + (pv.busy ? '<span class="sp-dot"></span>' + (pv.again ? 'Updating the 5 answers…' : 'Reading the first 5 documents…') : 'Answers are in the first 5 rows of the table.') + '</p>';
  h += '<div class="ncp-f">';
  if (!pv) h += '<span class="grow"></span><button class="btn btn-sm" data-act="cqPreview" data-tip="See the answers for the first 5 documents in the table"' + (ok ? '' : ' disabled') + '>Preview</button><button class="btn btn-sm btn-p" data-act="cqAdd"' + (ok ? '' : ' disabled') + '>Add column</button>';
  else h += '<span class="grow"></span><button class="btn btn-sm" data-act="cqClose">Discard</button><button class="btn btn-sm btn-p" data-act="cqAdd" data-tip="Keep this column and read all ' + n + ' documents"' + (pv.busy || !ok ? ' disabled' : '') + '>Accept</button>';
  return h + '</div></div>';
}
function cqDef(c, key) { var name = c.name.trim() || autoName(c.q); var d = { name: name, q: c.q.trim(), type: c.type, reads: readsFor(c.q), gen: genFor(key, c.q + ' ' + name) }; if (c.type === 'Pick list') d.options = c.options.slice(); return d; }
function cqSync() { var c = S.cq, ok = !!(c && c.q.trim()); [].forEach.call(document.querySelectorAll('[data-act=cqAdd],[data-act=cqPreview]'), function (b) { b.disabled = !ok || !!(c.pv && c.pv.busy); }); }
function cqDrop(T) { var c = S.cq; if (!c || !c.key) return; T.cols = T.cols.filter(function (k) { return k !== c.key; }); delete T.custom[c.key]; liveDocs(T).forEach(function (id) { if (T.cells[id]) delete T.cells[id][c.key]; }); T.preview = null; }
INPUT.cqName = function (el) { S.cq.name = el.value; cqSync(); cqSoon(); };
INPUT.cqQ = function (el) { S.cq.q = el.value; cqSync(); cqSoon(); };
var cqTimer = null;
function cqSoon(now) { var c = S.cq; if (!c || !c.pv || !c.q.trim()) return; clearTimeout(cqTimer); cqTimer = setTimeout(function () { if (S.cq === c && c.pv) { var f = document.activeElement, id = f && f.id, a = f && f.selectionStart, z = f && f.selectionEnd; c.pv.again = true; ACT.cqPreview(); var g = id && document.getElementById(id); if (g) { g.focus(); try { g.setSelectionRange(a, z); } catch (e) {} } } }, now ? 0 : 900); }
ACTS({
  addColQuick: function () { var T = curT(); if (!T) return; if (S.cq) cqDrop(T); S.menu = null; S.pop = false; S.cq = { name: '', type: 'Free text', options: [], q: '', pv: null }; render(); var n = $('#cq-name'); if (n) n.focus(); },
  cqClose: function () { var T = curT(); cqDrop(T); S.cq = null; render(); },
  cqTypeMenu: function () { S.cq.typeOpen = !S.cq.typeOpen; render(); },
  cqType: function (el) { S.cq.type = el.dataset.arg; S.cq.typeOpen = false; cqSoon(true); render(); if (S.cq.type === 'Pick list') { var o = $('#cq-opt'); if (o) o.focus(); } },
  cqOptAdd: function () { var i = $('#cq-opt'), v = i && i.value.trim(); if (!v) return; if (S.cq.options.indexOf(v) < 0) S.cq.options.push(v); cqSoon(true); render(); var j = $('#cq-opt'); if (j) j.focus(); },
  cqOptDel: function (el) { S.cq.options.splice(+el.dataset.arg, 1); cqSoon(true); render(); },
  cqPreview: function () {
    var c = S.cq, T = curT(); if (!c.q.trim()) return;
    if (!c.key) c.key = 'x' + (uidN++);
    var ids = rowOrder(T).filter(function (id) { return T.cells[id]; }).slice(0, 5);
    T.custom[c.key] = cqDef(c, c.key); if (T.cols.indexOf(c.key) < 0) T.cols.push(c.key);
    ids.forEach(function (id) { delete T.cells[id][c.key]; });
    var again = !!(c.pv && c.pv.again); T.preview = { key: c.key, ids: ids }; c.pv = { busy: true, again: again, ids: ids }; c.dirty = false;
    var job = { keys: [c.key], ids: ids, p: 0, done: function () { if (T.preview && T.preview.key === c.key) T.preview.ready = true; if (S.cq === c) { c.pv.busy = false; render(); } } };
    if (T.colRun) (T.colQ = T.colQ || []).push(job); else T.colRun = job; tick(); render();
    setTimeout(function () { var g = document.querySelector('.gs'); if (g) g.scrollLeft = g.scrollWidth; }, 30);
  },
  cqAdd: function () {
    var c = S.cq, T = curT(); if (!c.q.trim()) return;
    if (!c.key) { var key = 'x' + (uidN++), custom = {}; custom[key] = cqDef(c, key); S.cq = null; addColumns(T, [key], custom); render(); return; }
    /* accept the preview: keep its five answers and read every other document */
    T.custom[c.key] = cqDef(c, c.key); T.preview = null;
    var rest = liveDocs(T).filter(function (id) { return T.cells[id] && !T.cells[id][c.key]; }), k = c.key; S.cq = null;
    var job = { keys: [k], ids: rest, p: 0, done: function () { toast(colName(T, k) + ' is filled in for every document.'); } };
    if (T.colRun) (T.colQ = T.colQ || []).push(job); else T.colRun = job; tick(); render();
  }
});
/* the table: the card docked on the right; the preview column marked, with rows outside the preview left blank */
var NCP_RT = renderTable;
renderTable = function (T) {
  var h = NCP_RT(T); if (!S.cq || !T) return h;
  return h.replace(/<\/section>\s*$/, '') + '<div class="ncp-dock' + (T.preview && window.PV_OPT === 'b' ? ' low' : '') + '">' + cqHtml() + '</div></section>';
};
var NCP_GRID = renderGrid;
renderGrid = function (T, mode) {
  var h = NCP_GRID(T, mode), p = T && T.preview; if (!p) return h;
  var k = p.key;
  h = h.replace(new RegExp('(<td class="cell c-' + k + '[^"]*"[^>]*data-r="(\\d+)"[^>]*>)<div class="cin">[\\s\\S]*?</div></td>', 'g'), function (m, open, r) { return p.ids.indexOf(+r) >= 0 ? m : open.replace('class="cell', 'class="cell pv-out') + '<div class="cin"><span class="pv-dots" aria-label="Not run yet" title="Runs when you accept">···</span></div></td>'; });
  return '<style>table.g th[data-c="' + k + '"] { min-width: 320px !important; width: 320px !important; max-width: none !important; } table.g td.cell[data-c="' + k + '"] { min-width: 320px !important; width: 320px !important; max-width: none !important; }</style>'
    + (function () { var at = h.indexOf('<th scope="col" data-c="' + k + '"'), end = at < 0 ? -1 : h.indexOf('</button></div>', at); if (end < 0) return h; end += 9;
        return h.slice(0, end - 9) + '<span class="pv-tag">Preview</span>' + h.slice(end - 9); })()

    + (S.cq ? '<div class="ncp-pad" aria-hidden="true"></div>' : '');
};


/* the preview's state, said once and plainly: option B is a banner under the toolbar; option C a divider row after the fifth answer */
function pvState(T) {
  var p = T.preview, c = S.cq, n = liveDocs(T).length, busy = c && c.pv && c.pv.busy, name = colName(T, p.key);
  return { busy: busy, n: n, name: name, text: busy ? 'Reading ' + name + ' for the first 5 documents…' : 'Previewing ' + name + ' on the first 5 of ' + n + ' documents. The other ' + (n - 5) + ' run when you accept.' };
}
var PV_RT = renderTable;
renderTable = function (T) {
  var h = PV_RT(T); if (!T || !T.preview || window.PV_OPT !== 'b') return h;
  var st = pvState(T), at = h.indexOf('<div class="tbar"'), end = at < 0 ? -1 : h.indexOf('</div>', at); if (end < 0) return h; end += 6;
  var bn = '<div class="pv-ban" role="status">' + (st.busy ? '<span class="sp-dot"></span>' : '<span class="pv-ban-i">' + I('eye', 'ico-14') + '</span>') + '<span class="pv-ban-t">' + esc(st.text) + '</span>'
    + (st.busy ? '' : '<button class="btn btn-sm" data-act="cqClose">Discard</button><button class="btn btn-sm btn-p" data-act="cqAdd">Accept and run on all ' + st.n + '</button>') + '</div>';
  return h.slice(0, end) + bn + h.slice(end);
};
var PV_GR = renderGrid;
renderGrid = function (T, mode) {
  var h = PV_GR(T, mode); if (!T || !T.preview || window.PV_OPT !== 'c') return h;
  var p = T.preview, st = pvState(T), last = p.ids[p.ids.length - 1], cols = (h.match(/<th[\s>]/g) || []).length;
  var re = new RegExp('(<tr[^>]*>(?:(?!</tr>)[\\s\\S])*?data-r="' + last + '"[\\s\\S]*?</tr>)');
  return h.replace(re, function (m) { return m + '<tr class="pv-sep"><td colspan="' + cols + '"><div class="pv-sep-in">' + (st.busy ? '<span class="sp-dot"></span><span>Reading the first 5 documents…</span>' : '<span><b>Preview ends here.</b> ' + (st.n - 5) + ' documents not run yet.</span><button class="btn btn-sm" data-act="cqClose">Discard</button><button class="btn btn-sm btn-p" data-act="cqAdd">Accept and run on all ' + st.n + '</button>') + '</div></td></tr>'; });
};
