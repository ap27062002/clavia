/* ---------- Board 4 + shareable: the "+ Add column" card also edits a column, and its prompt box carries the Clavia quill ---------- */
function cqeNeeds(T, c) { return editNeedsRerun(T, c.edit, { q: c.q, type: c.type, options: c.options }); }
function cqeVerified(T, k) { return liveDocs(T).filter(function (id) { return T.cells[id] && T.cells[id][k] && T.cells[id][k].state === 'v'; }).length; }
var CQE_HTML = cqHtml;
cqHtml = function () {
  var h = CQE_HTML(), c = S.cq, T = curT(); if (!RT4() || !c || !T) return h;
  /* the quill sits at the bottom right of the prompt box; it writes while you are in the box */
  h = h.replace(/(<textarea class="inp rt4-in" id="cq-q"[\s\S]*?<\/textarea>)/, '<div class="cqp">$1<span class="cqp-q" data-tip="Clavia asks this of every document">' + quill('work') + '</span></div>');
  if (!c.edit) return h;
  var rerun = cqeNeeds(T, c), nv = cqeVerified(T, c.edit);
  h = h.replace('aria-label="Add column"><div class="ncp-h"><b>Add column</b>', 'aria-label="Edit column"><div class="ncp-h"><b>Edit column</b>');
  var foot = (rerun && nv ? '<label class="cqe-ovr"><input type="checkbox" data-change="cqeOvr"' + (c.override ? ' checked' : '') + '><span>Re-read the ' + nv + ' verified answer' + (nv === 1 ? '' : 's') + ' too</span></label>' : '')
    + '<div class="ncp-f"><span class="grow"></span><button class="btn btn-sm" data-act="cqClose">Cancel</button><button class="btn btn-sm btn-p" data-act="cqSave"' + (c.q.trim() ? '' : ' disabled') + '>' + (rerun ? 'Save and re-run' : 'Save') + '</button></div>';
  return h.replace(/<p class="ncp-st">[\s\S]*?<\/p>/, '').replace(/<div class="ncp-f">[\s\S]*<\/div><\/div>$/, foot + '</div>');
};
/* the save button's words follow the prompt as you type */
var CQE_IN = INPUT.cqQ;
INPUT.cqQ = function (el) {
  var c = S.cq, T = curT(), was = c && c.edit && cqeNeeds(T, c); CQE_IN(el);
  if (c && c.edit && was !== cqeNeeds(T, c)) { var a = el.selectionStart, z = el.selectionEnd; render(); var t = $('#cq-q'); if (t) { t.focus(); t.setSelectionRange(a, z); } }
  var b = $('[data-act=cqSave]'); if (b) b.disabled = !S.cq.q.trim();
};
CHANGE.cqeOvr = function (el) { S.cq.override = el.checked; };
var CQE_EDIT = ACT.editQuestion;
ACTS({
  editQuestion: function (el) {
    var T = curT(), k = el.dataset.arg; if (!RT4() || !T) return CQE_EDIT(el);
    var d = colDef(T, k); S.menu = null; if (S.cq) cqDrop(T);
    S.cq = { edit: k, name: d.name || '', type: d.type || 'Free text', options: (d.options || []).slice(), q: d.q || '', pv: null, override: false };
    render(); var q = $('#cq-q'); if (q) { q.focus(); q.setSelectionRange(q.value.length, q.value.length); }
  },
  cqSave: function () {
    var c = S.cq, T = curT(); if (!c || !c.edit || !T) return;
    if (!c.q.trim()) { var f = $('#cq-q'); if (f) f.focus(); return; }
    if (c.type === 'Pick list' && !c.options.filter(function (x) { return String(x).trim(); }).length) { toast('Add at least one option for a pick list.'); return; }
    var d = colDef(T, c.edit);
    S.cols = { o: { mode: 'edit', tableId: T.id, key: c.edit }, draft: { name: c.name, q: c.q, type: c.type, options: c.options.slice(), override: !!c.override, pb: !!d.pb } };
    S.cq = null; ACT.cfSaveEdit();
  }
});
