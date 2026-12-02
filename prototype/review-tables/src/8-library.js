/* ---------- Column library: reuse column sets and metadata fields; save the current columns as a set ---------- */

/* fields the firm defined once in the metadata manager; Vault already holds most of their values */
var FIELDS = [
  { key: 'parties', fmt: 'Text', ready: .97, grp: 'Parties and dates' },
  { key: 'eff', fmt: 'Date', ready: .93, grp: 'Parties and dates' },
  { key: 'term', fmt: 'Duration', ready: .9, grp: 'Parties and dates' },
  { key: 'ren', fmt: 'Date', ready: .92, grp: 'Parties and dates' },
  { key: 'notice', fmt: 'Duration', ready: .86, grp: 'Parties and dates' },
  { key: 'signed', fmt: 'Yes / No', ready: .95, grp: 'Parties and dates' },
  { key: 'value', fmt: 'Money', ready: .81, grp: 'Commercial' },
  { key: 'pay', fmt: 'Duration', ready: .84, grp: 'Commercial' },
  { key: 'cap', fmt: 'Money', ready: .79, grp: 'Commercial' },
  { key: 'law', fmt: 'List · 12 options', ready: .88, grp: 'Legal' }
];
function fieldOf(k) { return FIELDS.find(function (f) { return f.key === k; }); }
function fieldReadyIds(T, k) { var f = fieldOf(k); return liveDocs(T).filter(function (id) { return T.cells[id] && hash(DOCS[id].n + k) % 100 < f.ready * 100; }); }
function fieldMark() { return ''; }

/* a field column fills at once from Vault; only documents without the value are read */
function addFieldCol(T, k) {
  if (T.cols.indexOf(k) >= 0) return;
  T.fields = T.fields || {}; T.fields[k] = true;
  var at = T.cols.indexOf('pb'); if (at < 0) T.cols.push(k); else T.cols.splice(at, 0, k);
  var all = liveDocs(T).filter(function (id) { return T.cells[id]; }), ready = fieldReadyIds(T, k);
  ready.forEach(function (id) { T.cells[id][k] = genCell(T, DOCS[id], k); });
  var rest = all.filter(function (id) { return ready.indexOf(id) < 0; });
  toast(colName(T, k) + ': ' + ready.length + ' filled from Vault' + (rest.length ? ', reading ' + rest.length + ' more.' : '.'));
  if (rest.length) { var job = { keys: [k], ids: rest, p: 0, done: function () {} }; if (T.colRun) (T.colQ = T.colQ || []).push(job); else T.colRun = job; tick(); }
}

function libOpen() { return false; } /* the library lives as tabs inside the Column manager, not a side panel */
function renderLib() { return ''; }

/* ---------- Column manager tabs: new columns, column sets, metadata fields ---------- */
function cmTab(id, label, n) { var on = (S.cols.view || 'build') === id; return '<button class="lib-tab' + (on ? ' on' : '') + '" role="tab" aria-selected="' + on + '" data-act="cmTab" data-arg="' + id + '">' + label + (n ? '<span>' + n + '</span>' : '') + '</button>'; }
function cmNew() { var c = S.cols; return c.work.filter(function (k) { return c.orig.indexOf(k) < 0 && !isOff(k); }).length + c.rows.filter(rowReady).length; }
function cmState(k) { var c = S.cols; return c.orig.indexOf(k) >= 0 || c.base.indexOf(k) >= 0 ? 'in' : c.work.indexOf(k) >= 0 && !isOff(k) ? 'added' : ''; }
/* sets and fields: a search, then a two-up grid of tick cards */
function cmSearch(ph) { var q = S.cols.cq || ''; return '<label class="cm-search">' + I('search', 'ico-14') + '<input id="cm-q" value="' + esc(q) + '" placeholder="' + ph + '" data-in="cmQ" autocomplete="off" aria-label="' + ph + '"></label>'; }
function cmCard(act, arg, state, title, sub, extra) {
  var on = state === 'on' || state === 'in';
  return '<button class="cm-card' + (state ? ' ' + state : '') + '" role="checkbox" aria-checked="' + on + '" data-act="' + act + '" data-arg="' + esc(arg) + '"' + (state === 'in' ? ' disabled' : '') + '>'
    + '<span class="cm-ck" aria-hidden="true">' + (on ? I('check', 'ico-12') : '') + '</span><span class="cm-cb"><span class="cm-n">' + title + '</span><span class="cm-s">' + sub + '</span>' + (extra || '') + '</span>'
    + (state === 'in' ? '<span class="cm-tag">In table</span>' : '') + '</button>';
}
function cmMatch(t) { var q = (S.cols.cq || '').trim().toLowerCase(); return !q || String(t).toLowerCase().indexOf(q) >= 0; }
function setState(s) { var c = S.cols, st = s.cols.map(cmState); if (st.every(function (x) { return x === 'in'; })) return 'in'; return c.setOn && c.setOn[s.id] ? 'on' : ''; }
function cmSetsView() {
  var sets = COLSETS.filter(function (s) { return s.status === 'Approved' && (cmMatch(s.name) || s.cols.some(function (k) { return cmMatch(cdef(k).name); })); });
  var h = '<div class="cm-pane">' + cmSearch('Search column sets') + '<div class="cm-grid">';
  sets.forEach(function (s) { h += cmCard('cmSet', s.id, setState(s), esc(s.name), s.cols.length + ' columns', '<span class="cm-cols">' + s.cols.map(function (k) { return esc(cdef(k).name); }).join(', ') + '</span>'); });
  if (!sets.length) h += '<p class="cm-empty">No column set matches “' + esc((S.cols.cq || '').trim()) + '”.</p>';
  return h + '</div></div>';
}
var TYPE_WORD = { 'Pick list': 'List', 'Free text': 'Text', 'Date': 'Date', 'Number': 'Number', 'Money': 'Money' };
function cmFieldsView() {
  var list = FIELDS.filter(function (f) { return cmMatch(COLDEF[f.key].name); });
  var h = '<div class="cm-pane">' + cmSearch('Search metadata fields') + '<div class="cm-grid">';
  list.forEach(function (f) { var d = COLDEF[f.key], st = cmState(f.key); h += cmCard('cmField', f.key, st === 'added' ? 'on' : st, esc(d.name), esc(TYPE_WORD[d.type] || d.type) + ' · Read from ' + esc(d.reads)); });
  if (!list.length) h += '<p class="cm-empty">No field matches “' + esc((S.cols.cq || '').trim()) + '”.</p>';
  return h + '</div></div>';
}
INPUT.cmQ = function (el) { S.cols.cq = el.value; var p = el.selectionStart; render(); var i = $('#cm-q'); if (i) { i.focus(); i.setSelectionRange(p, p); } };
MODALS.cols = function () {
  var c = S.cols, o = c.o, prop = o.mode === 'proposal', view = c.view === 'sets' || c.view === 'fields' ? c.view : 'build';
  /* opened from the Column manager menu: one view, no tabs */
  var one = !!o.view, TT = { build: ['New columns', 'Each column is a question Clavia asks of every contract.'], sets: ['Column sets', 'Saved groups of columns your team reuses.'], fields: ['Metadata fields', 'Fields your team set up in the metadata manager.'] }[view];
  var h = '<div class="dlg-h"><div><h3 id="dlg-t">' + (one ? TT[0] : 'Column manager') + '</h3>' + (one && !TT[1] ? '' : '<p>' + (one ? TT[1] : 'Each column is a question Clavia asks of every contract.') + '</p>') + '</div><button class="ib" data-act="closeModal" aria-label="Close">' + I('x') + '</button></div>';
  if (!one) h += '<div class="cm-tabs" role="tablist">' + cmTab('build', 'New columns', cmNew()) + cmTab('sets', 'Column sets') + cmTab('fields', 'Metadata fields') + '</div>';
  h += '<div class="c2 one"><section class="c2-r" data-keep="c2r-' + view + '">' + (view === 'sets' ? cmSetsView() : view === 'fields' ? cmFieldsView() : builderView()) + '</section></div>';
  var n = (prop ? workOn() : workOn().filter(function (k) { return c.orig.indexOf(k) < 0; })).length + c.rows.filter(rowReady).length, can = prop || n > 0;
  h += '<div class="f"><span class="grow"></span><button class="btn" data-act="closeModal">Cancel</button><button class="btn btn-p" id="cf-done" data-act="cfDone"' + (can ? '' : ' disabled') + '>' + cfLabel(n, prop) + '</button></div>';
  return h;
};
var CM_DONE = ACT.cfDone;
ACTS({
  /* the header's + Add column opens the Column manager: one place to add columns */
  addColQuick: function () { ACT.addColumn(); },
  cmTab: function (el) { var c = S.cols; c.view = el.dataset.arg; c.edit = null; c.cq = ''; render(); },
  cmSet: function (el) {
    var c = S.cols, s = COLSETS.find(function (x) { return x.id === el.dataset.arg; }); c.setOn = c.setOn || {}; c.setAdds = c.setAdds || {};
    if (c.setOn[s.id]) { (c.setAdds[s.id] || []).forEach(function (k) { var i = c.work.indexOf(k); if (i >= 0 && c.orig.indexOf(k) < 0) c.work.splice(i, 1); }); delete c.setOn[s.id]; delete c.setAdds[s.id]; }
    else { var got = []; s.cols.forEach(function (k) { if (!cmState(k) && addWork(k)) got.push(k); }); c.setOn[s.id] = true; c.setAdds[s.id] = got; s.used++; }
    render();
  },
  cmField: function (el) {
    var c = S.cols, k = el.dataset.arg; c.fieldKeys = c.fieldKeys || {};
    if (cmState(k) === 'added') { var i = c.work.indexOf(k); if (i >= 0) c.work.splice(i, 1); delete c.fieldKeys[k]; }
    else if (addWork(k)) c.fieldKeys[k] = true;
    render();
  },
  /* fields fill from Vault, so they skip the normal reading run */
  cfDone: function (el) {
    var c = S.cols, T = c.o.tableId && getT(c.o.tableId), fk = T && c.o.mode !== 'proposal' ? Object.keys(c.fieldKeys || {}).filter(function (k) { return c.work.indexOf(k) >= 0 && !isOff(k) && c.orig.indexOf(k) < 0; }) : [];
    fk.forEach(function (k) { c.work.splice(c.work.indexOf(k), 1); });
    CM_DONE(el);
    if (fk.length) { fk.forEach(function (k) { addFieldCol(T, k); }); render(); }
  }
});

/* ---------- table actions: the header sends the table out, the toolbar shapes it, the selection bar acts on chosen rows ---------- */
ACTS({
  actionsMenu: function (el) {
    var T = curT(), n = rowOrder(T).length;
    /* reviewers check answers; only the owner sends the table out as obligations */
    var exp = { t: 'Export', sub: 'Excel, CSV or PDF', act: 'exportDlg', icon: 'download' };
    if (modeOf(T) !== 'owner') { openMenu(el, [exp], 'actions', null, { w: 240 }); return; }
    openMenu(el, [{ t: 'Create obligations', act: 'obCreate', arg: 'all', icon: 'flag' }, { t: 'Share', act: 'share', icon: 'share' }, exp], 'actions', null, { w: 250 });
  },
  pbMenu: function (el) {
    var T = curT(), on = T.cols.indexOf('pb') >= 0;
    openMenu(el, [{ t: on ? 'Re-check against playbook' : 'Check against playbook', act: 'checkPb', icon: 'book' }, { t: 'Edit playbook', act: 'nav', arg: 'playbooks|Playbooks', icon: 'pencil' }], 'pb', null, { w: 240 });
  },
  sendRows: function (el) { toast((el.dataset.arg || 'That') + ' works as it does in Clavia today. It is not part of this prototype.'); }
});
ACTS({
  bulkMenu: function (el) {
    var T = curT(), v = V(T), n = Object.keys(v.rowsSel).filter(function (id) { return v.rowsSel[id]; }).length, owner = modeOf(T) === 'owner', items = [];
    if (n === 1) items.push({ t: 'Open document', act: 'openSel', icon: 'ext' });
    if (owner) items.push({ t: 'Re-run rows', act: 'rerunRows', icon: 'refresh' }); /* removing rows is the dustbin on the bar itself */
    var b = el.getBoundingClientRect(); openMenu(el, items, 'bulk', null, { w: 210, y: b.top - (items.length * 36 + 16) });
  }
});

/* ---------- Add columns: one modal, one list, filled three ways (AI, a blank column, metadata fields) ---------- */
/* the same type names as everywhere else (Free text, Pick list), so a type is never called two things */
var TYPE_SHOW = {};
function acTag(kind) { return kind === 'ai' ? '<span class="actag ai" data-tip="Drafted by Clavia">AI</span>' : '<span class="actag fld" data-tip="From the metadata manager">Field</span>'; }
function addColsView() {
  var c = S.cols, fresh = c.work.filter(function (k) { return c.orig.indexOf(k) < 0; }), fk = c.fieldKeys || {}, ai = c.aiKeys || {};
  var any = fresh.length + c.rows.length, allOn = any && c.rows.every(function (d) { return d.on !== false; }) && fresh.every(function (k) { return !isOff(k); }), someOn = c.rows.some(function (d) { return d.on !== false; }) || fresh.some(function (k) { return !isOff(k); });
  var h = '<div class="cb am"><div class="am-sec"><div class="cb-ph">' + I('sparkle', 'ico-14') + 'Generate columns with Clavia</div><div class="cb-p"><label class="sr" for="cb-desc">Describe the columns you need</label><textarea id="cb-desc" rows="2" data-enter="cbGen" placeholder="Describe what you want to find, e.g. renewal terms and liability caps" data-in="cbDesc">' + esc(c.cbDesc || '') + '</textarea>'
    + '<div class="cb-pf"><button class="cb-go" data-act="cbGen" aria-label="Generate columns" data-tip="Generate columns">' + I('sparkle', 'ico-14') + '</button></div></div></div>';
  var btns = '<div class="am-btns"><button class="btn btn-sm" data-act="cbAddRow">' + I('plus', 'ico-12') + 'New column</button><button class="btn btn-sm" data-act="mfMenu" aria-haspopup="menu">' + I('plus', 'ico-12') + 'From metadata fields</button></div>';
  /* the second way in, under a divider, labelled and aligned like the first; it stays once columns are in the list */
  var manual = '<div class="am-div" role="separator"></div><div class="am-sec"><div class="cb-ph">' + I('pencil', 'ico-14') + 'Add manually</div>' + btns + '</div>';
  /* Option A (approved 19 Nov): ask Clavia first; an “or add them yourself” line; the two manual ways as buttons.
     Once there are columns, a slim Ask Clavia bar sits on top, the columns keep their table layout, and “Add your own” buttons sit under them. */
  /* one manual way: Write a column (Select from fields and Use a template were removed on 28 Nov) */
  var ownBtns = function (cls) { return '<button class="' + cls + '" data-act="cbAddRow">' + I('pencil', 'ico-14') + '<span>Write a column</span></button>'; };
  if (!any) return '<div class="cb am am-open">'
    + '<div class="aa-ask"><label class="sr" for="cb-desc">Describe what you want to find</label><textarea id="cb-desc" class="aa-in" rows="2" data-enter="cbGen" placeholder="Describe what you want to find in these documents" data-in="cbDesc">' + esc(c.cbDesc || '') + '</textarea>'
    + '<div class="aa-bar"><span class="aa-eg">e.g. renewal terms and liability caps</span><button class="btn btn-p aa-go" data-act="cbGen">' + I('sparkle', 'ico-14') + 'Generate</button></div></div>'
    + '<div class="aa-or" role="separator"><span>or add them yourself</span></div>'
    + '<div class="aa-two aa-one">' + ownBtns('aa-btn') + '</div></div>';
  h = '<div class="cb am am-a"><div class="aca"><span class="aca-i">' + I('sparkle', 'ico-14') + '</span><label class="sr" for="cb-desc">Ask Clavia for more columns</label><input id="cb-desc" class="aca-in" placeholder="Ask Clavia for more columns…" data-enter="cbGen" data-in="cbDesc" autocomplete="off" value="' + esc(c.cbDesc || '') + '"><button class="send on aca-send" data-act="cbGen" aria-label="Generate columns" data-tip="Generate columns">' + I('send', 'ico-14') + '</button></div>'
    + '<div class="cb-t pick am-list nochk" role="table" aria-label="Columns to add"><div class="cb-r cb-hd" role="row"><span aria-hidden="true"></span><span class="nck" aria-hidden="true"></span><span role="columnheader">Label</span><span role="columnheader">Prompt</span><span role="columnheader">Answer type</span><span></span></div>';
  fresh.forEach(function (k) {
    var d = cdef(k), on = !isOff(k), chk = '<span class="nck" aria-hidden="true"></span>';
    if (fk[k]) {
      /* a metadata field: name, extraction and type come from settings */
      h += '<div class="cb-r in fldrow' + (on ? '' : ' off') + '" role="row" data-k="' + k + '"><span class="cb-grip off" aria-hidden="true"></span>' + chk
        + '<span class="am-lab"><span class="am-fix">' + esc(d.name) + '</span>' + acTag('fld') + '</span><span class="am-fix q">Read from ' + esc(d.reads) + '</span><span class="am-fix">' + esc(TYPE_SHOW[d.type] || d.type) + '</span>'
        + '<span class="cb-act"><button class="ib" data-act="colRemoveWork" data-arg="' + k + '" aria-label="Remove ' + esc(d.name) + '" data-tip="Remove">' + I('trash', 'ico-14') + '</button></span></div>';
      return;
    }
    h += '<div class="cb-r in' + (on ? '' : ' off') + '" role="row" data-k="' + k + '"><span class="cb-grip off" aria-hidden="true"></span>' + chk
      + '<span class="am-lab"><input class="inp" id="bw-n-' + k + '" aria-label="' + esc(d.name) + ' label" title="' + esc(d.name) + '" value="' + esc(d.name) + '" data-in="bwName" data-k="' + k + '" autocomplete="off">' + (ai[k] ? acTag('ai') : '') + '</span>'
      + '<div class="cb-qc"><input class="inp cb-q1" id="bw-q-' + k + '" aria-label="' + esc(d.name) + ' prompt" title="' + esc(d.q) + '" data-in="bwQ" data-k="' + k + '" autocomplete="off" value="' + esc(d.q) + '">' + (d.type === 'Pick list' ? optChips(d, 'w:' + k) : '') + '</div>'
      + typeSel('bw-t-' + k, d.type, 'aria-label="' + esc(d.name) + ' answer type" data-change="bwType" data-k="' + k + '"')
      + '<span class="cb-act"><button class="ib" data-act="colRemoveWork" data-arg="' + k + '" aria-label="Remove ' + esc(d.name) + '" data-tip="Remove">' + I('trash', 'ico-14') + '</button></span></div>';
  });
  c.rows.forEach(function (d, i) {
    var on = d.on !== false;
    h += '<div class="cb-r blank' + (on ? '' : ' off') + '" role="row"><span class="cb-grip off" aria-hidden="true"></span><span class="nck" aria-hidden="true"></span>'
      + '<span class="am-lab"><input class="inp" id="cb-n' + i + '" aria-label="New column label" placeholder="' + esc(d.q.trim() ? autoName(d.q) : 'e.g. Notice period') + '" autocomplete="off" value="' + esc(d.name) + '" data-in="cbName" data-i="' + i + '"></span>'
      + '<div class="cb-qc"><input class="inp cb-q1" aria-label="New column prompt" placeholder="What should Clavia find in each document?" data-in="cbQ" data-i="' + i + '" autocomplete="off" value="' + esc(d.q) + '">' + (d.type === 'Pick list' ? optChips(d, 'r:' + i) : '') + '</div>'
      + typeSel('cb-t' + i, d.type, 'aria-label="New column answer type" data-change="cbType" data-i="' + i + '"')
      + '<span class="cb-act"><button class="ib" data-act="cbDel" data-arg="' + i + '" aria-label="Delete this row" data-tip="Delete">' + I('trash', 'ico-14') + '</button></span></div>'
      + '<p class="cb-dup" id="cb-dup' + i + '" role="status">' + esc(dupMsg(d)) + '</p>';
  });
  return h + '</div><div class="aa-own"><span class="aa-ol">Add your own:</span>' + ownBtns('aa-btn sm') + '</div></div>';
}
/* a prompt box fits its text as you type, not only when the dialog redraws (a wrapped placeholder left empty space under a short prompt) */
document.addEventListener('input', function (e) { var t = e.target; if (t && t.matches && t.matches('.cb-t:not(.am-list) textarea')) { t.style.height = 'auto'; t.style.height = t.scrollHeight + 2 + 'px'; } }, true);
/* the metadata field picker: search, then each field's name with its type below */
function mfHtml() {
  var c = S.cols, T = c.o.tableId && getT(c.o.tableId), q = (S.mfQ || '').trim().toLowerCase(), sel = S.mfSel || {};
  var list = FIELDS.filter(function (f) { return !(T && T.cols.indexOf(f.key) >= 0) && (!q || COLDEF[f.key].name.toLowerCase().indexOf(q) >= 0); });
  var n = Object.keys(sel).filter(function (k) { return sel[k]; }).length;
  var h = '<div class="mf"><label class="mf-s">' + I('search', 'ico-14') + '<input id="mf-q" value="' + esc(S.mfQ || '') + '" placeholder="Search fields" data-in="mfQ" autocomplete="off" aria-label="Search metadata fields"></label><div class="mf-l">';
  list.forEach(function (f) {
    var d = COLDEF[f.key], added = c.work.indexOf(f.key) >= 0, on = added || !!sel[f.key];
    h += '<button class="mf-i' + (added ? ' added' : '') + '" role="checkbox" aria-checked="' + on + '" data-act="mfTick" data-arg="' + f.key + '" data-keep-menu="1"' + (added ? ' disabled' : '') + '><span class="cm-ck" aria-hidden="true">' + (on ? I('check', 'ico-12') : '') + '</span><span class="mf-t"><b>' + esc(d.name) + '</b><span>' + esc(TYPE_SHOW[d.type] || d.type) + '</span></span></button>';
  });
  if (!list.length) h += '<p class="mf-e">No field matches “' + esc(S.mfQ.trim()) + '”.</p>';
  return h + '</div><div class="mf-f"><button class="btn btn-sm btn-p" data-act="mfAdd"' + (n ? '' : ' disabled') + '>' + (n ? 'Add ' + n + ' field' + (n === 1 ? '' : 's') : 'Add fields') + '</button></div></div>';
}
INPUT.mfQ = function (el) { S.mfQ = el.value; var p = el.selectionStart; render(); var i = $('#mf-q'); if (i) { i.focus(); i.setSelectionRange(p, p); } };
MODALS.cols = function () {
  var c = S.cols, prop = c.o.mode === 'proposal';
  if (!c.started) { c.started = true; c.rows = c.rows.filter(function (d) { return d.name.trim() || d.q.trim(); }); }
  var h = '<div class="dlg-h"><div><h3 id="dlg-t">Add columns</h3><p>Each column is a question Clavia asks of every document.</p></div><button class="ib" data-act="closeModal" aria-label="Close">' + I('x') + '</button></div>';
  h += '<div class="c2 one"><section class="c2-r" data-keep="c2r">' + addColsView() + '</section></div>';
  var n = (prop ? workOn() : workOn().filter(function (k) { return c.orig.indexOf(k) < 0; })).length + c.rows.filter(rowReady).length, can = prop || n > 0;
  if (c.askDiscard) return h + '<div class="f cf-ask" role="alert"><span class="grow">Discard ' + (colsPending() === 1 ? 'the column' : 'the ' + colsPending() + ' columns') + ' you set up?</span><button class="btn" data-act="cfKeep">Keep editing</button><button class="btn btn-d" data-act="cfDiscard">Discard</button></div>';
  return h + '<div class="f"><span class="grow"></span><button class="btn" data-act="closeModal">Cancel</button><button class="btn btn-p" id="cf-done" data-act="cfDone"' + (can ? '' : ' disabled') + '>' + cfLabel(n, prop) + '</button></div>';
};
ACTS({ cfKeep: function () { S.cols.askDiscard = false; render(); }, cfDiscard: function () { S.cols.discarding = true; closeModal(); } });
var AC_GEN = ACT.cbGen;
ACTS({
  colMgrMenu: function () { ACT.addColumn(); },
  mfMenu: function (el) { S.mfQ = ''; S.mfSel = {}; openMenu(el, mfHtml, 'mf', null, { w: 300, h: 380, cls: 'mfm', noFocus: true }); var i = $('#mf-q'); if (i) i.focus(); },
  mfTick: function (el) { var k = el.dataset.arg; S.mfSel = S.mfSel || {}; S.mfSel[k] = !S.mfSel[k]; render(); },
  mfAdd: function () {
    var c = S.cols, sel = S.mfSel || {}; c.fieldKeys = c.fieldKeys || {};
    Object.keys(sel).forEach(function (k) { if (sel[k] && addWork(k)) c.fieldKeys[k] = true; });
    S.mfSel = {}; S.menu = null; render();
  },
  /* columns Clavia drafts are tagged AI so people can see what came from where */
  cbDescMore: function () { var c = S.cols; c.descOpen = !c.descOpen; if (!c.descOpen) c.cbDesc = ''; render(); var t = $('#cb-desc'); if (t) t.focus(); },
  cbGen: function (el) {
    var c = S.cols, before = c.work.slice(), had = c.rows.length; AC_GEN(el); if (c.rows.length > had || c.work.length > before.length) c.descOpen = false;
    c.aiKeys = c.aiKeys || {}; c.work.forEach(function (k) { if (before.indexOf(k) < 0) c.aiKeys[k] = true; });
    render();
  }
});

/* the Name column takes spare width (up to 460px) so contract names are not cut off when there is room */
function fitNameCol() {
  var g = $('.gs'), t = g && g.querySelector('table.g'); if (!t || g.closest('.dv-tbl')) return;
  var other = 0; t.querySelectorAll('thead th').forEach(function (th) { if (!th.classList.contains('rh') && !th.classList.contains('th-add')) other += th.getBoundingClientRect().width; });
  var T0 = typeof curT === 'function' && curT(), w = (window.PRESET_DEMO && T0 && V(T0).rhW) || 288; /* fixed at 288 unless the person has dragged it */
  if (g.style.getPropertyValue('--rh-w') !== w + 'px') g.style.setProperty('--rh-w', w + 'px');
}
var nameRO = typeof ResizeObserver === 'function' ? new ResizeObserver(function () { fitNameCol(); }) : null, nameObs = null;
(function () { var r0 = render; render = function () { r0.apply(this, arguments); var g = $('.gs'); if (nameRO && g && g !== nameObs) { if (nameObs) nameRO.unobserve(nameObs); nameRO.observe(g); nameObs = g; } fitNameCol(); }; })();
