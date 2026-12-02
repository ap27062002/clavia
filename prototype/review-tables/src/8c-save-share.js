/* ---------- table header: Share, Export, Save and Actions each have their own button ---------- */
/* Share as a boxed icon button; the faces of who has access are no longer shown in the header (20 Nov) */
function shareHead(T) {
  return '<button class="btn btn-sm tp-actions tp-ix" data-act="share">' + I('share') + 'Share</button>';
}
ACTS({
  /* Share and Export left Actions; what stays turns answers into work */
  actionsMenu: function (el) { openMenu(el, [{ t: 'Create obligations', act: 'obCreate', arg: 'all', icon: 'flag' }], 'actions', null, { w: 230 }); }
});

/* ---------- Save: as a template (the questions) or to Vault (the table) ---------- */
ACTS({
  saveMenu: function (el) {
    var T = curT(), items = [{ t: 'Save as template', act: 'saveTpl', icon: 'tpl' }];
    if (modeOf(T) === 'owner') items.push({ t: T.inVault ? 'Saved to Vault' : 'Save to Vault', act: 'saveVault', icon: 'vlt', disabled: !!T.inVault });
    openMenu(el, items, 'save', null, { w: 220 });
  },
  saveTpl: function () { var T = curT(); S.saveTpl = { cols: T.cols.filter(function (k) { return k !== 'pb'; }), custom: T.custom, all: true }; modal('saveTpl'); },
  stSave: function () {
    var n = ($('#st-name').value || '').trim(); if (!n) { $('#st-name').focus(); return; }
    var x = S.saveTpl, all = S.viewer === 'sofia' && x.all, id = 't' + (uidN++);
    x.cols.forEach(function (k) { if (x.custom && x.custom[k]) COLDEF[k] = x.custom[k]; });
    /* a template only its maker can use is a draft in Templates; legal ops can make it available to everyone */
    COLSETS.push({ id: id, name: n, cols: x.cols.slice(), status: all ? 'Approved' : 'Draft', owner: S.viewer, updated: NOW.label, used: 0 });
    closeModal(); toast('Saved template “' + n + '”', function () { COLSETS = COLSETS.filter(function (s) { return s.id !== id; }); });
  },
  saveVault: function () { var T = curT(); T.inVault = true; S.menu = null; toast('Saved to Vault', null, { act: 'nav', arg: 'vault|Vault', label: 'Open' }); }
});
MODALS.saveTpl = function () {
  var x = S.saveTpl;
  return '<h3 id="dlg-t">Save as template</h3>'
    + '<label class="fl" for="st-name">Name</label><input class="inp" id="st-name" autofocus placeholder="e.g. NDA renewals" data-enter="stSave" autocomplete="off">'
    + '<div class="f">' + (S.viewer === 'sofia' ? '<label class="st-all"><input type="checkbox" data-change="stAll"' + (x.all ? ' checked' : '') + '><span>Available to all</span></label>' : '') + '<span class="grow"></span>'
    + '<button class="btn" data-act="closeModal">Cancel</button><button class="btn btn-p" data-act="stSave">Save template</button></div>';
};
CHANGE.stAll = function (el) { S.saveTpl.all = el.checked; };

/* Add columns › Use a template: the same picker as Select from fields */
function tplHtml() {
  var q = (S.tpQ || '').trim().toLowerCase(), sel = S.tpSel || {}, n = Object.keys(sel).filter(function (k) { return sel[k]; }).length;
  var list = COLSETS.filter(function (s) { return setUsable(s) && (!q || s.name.toLowerCase().indexOf(q) >= 0); });
  var h = '<div class="mf"><label class="mf-s">' + I('search', 'ico-14') + '<input id="tp-q" value="' + esc(S.tpQ || '') + '" placeholder="Search templates" data-in="tpQ" autocomplete="off" aria-label="Search templates"></label><div class="mf-l">';
  list.forEach(function (s) {
    var on = !!sel[s.id];
    h += '<button class="mf-i" role="checkbox" aria-checked="' + on + '" data-act="tplTick" data-arg="' + s.id + '" data-keep-menu="1"><span class="cm-ck" aria-hidden="true">' + (on ? I('check', 'ico-12') : '') + '</span><span class="mf-t"><b>' + esc(s.name) + '</b><span>' + pl(s.cols.length, 'question') + '</span></span></button>';
  });
  if (!list.length) h += '<p class="mf-e">No template matches “' + esc((S.tpQ || '').trim()) + '”.</p>';
  return h + '</div><div class="mf-f"><button class="btn btn-sm btn-p" data-act="tplAdd"' + (n ? '' : ' disabled') + '>' + (n ? 'Add ' + pl(n, 'template') : 'Add templates') + '</button></div></div>';
}
INPUT.tpQ = function (el) { S.tpQ = el.value; var p = el.selectionStart; render(); var i = $('#tp-q'); if (i) { i.focus(); i.setSelectionRange(p, p); } };
ACTS({
  tplMenu: function (el) { S.tpQ = ''; S.tpSel = {}; openMenu(el, tplHtml, 'tpl', null, { w: 300, h: 340, cls: 'mfm', noFocus: true }); var i = $('#tp-q'); if (i) i.focus(); },
  tplTick: function (el) { var k = el.dataset.arg; S.tpSel = S.tpSel || {}; S.tpSel[k] = !S.tpSel[k]; render(); },
  tplAdd: function () {
    var sel = S.tpSel || {};
    COLSETS.forEach(function (s) { if (sel[s.id]) { s.cols.forEach(function (k) { addWork(k); }); s.used++; } });
    S.tpSel = {}; S.menu = null; render();
  }
});

/* ---------- Export: pick a format and it downloads what is on screen ---------- */
function expSelIds(T) { var v = V(T); return rowOrder(T).filter(function (id) { return v.rowsSel[id]; }); }
ACTS({
  exportMenu: function (el) {
    var n = expSelIds(curT()).length, items = n ? [{ head: 'Export ' + pl(n, 'selected row') }] : [];
    items = items.concat([{ t: 'Excel', act: 'exportAs', arg: 'xlsx' }, { t: 'CSV', act: 'exportAs', arg: 'csv' }, { t: 'PDF report', act: 'exportAs', arg: 'pdf' }]);
    openMenu(el, items, 'export', null, { w: 220 });
  },
  exportAs: function (el) {
    var T = curT(), fmt = el.dataset.arg, hid = V(T).hidden, cols = {}, sel = expSelIds(T), ids = sel.length ? sel : rowOrder(T).filter(function (id) { return T.cells[id]; });
    T.cols.forEach(function (c) { cols[c] = !hid[c]; });
    /* someone who can only view a "verified cells only" table gets verified answers only */
    var verOnly = modeOf(T) === 'view' && !!T.verifiedOnly;
    S.exp = { cols: cols, status: fmt === 'xlsx', links: fmt === 'xlsx', done: true, fmt: fmt, rows: 'view', ids: ids, verOnly: verOnly };
    var unv = 0; ids.forEach(function (id) { T.cols.forEach(function (c) { if (c !== 'pb' && cols[c] && T.cells[id][c] && !T.cells[id][c].rec && T.cells[id][c].state !== 'v') unv++; }); });
    var name = { xlsx: 'Excel', csv: 'CSV', pdf: 'a PDF report' }[fmt];
    S.menu = null;
    toast('Exported ' + pl(ids.length, 'row') + ' to ' + name + (verOnly ? '. Only verified answers are included' : unv ? '. ' + pl(unv, 'answer') + (unv === 1 ? ' isn’t' : ' aren’t') + ' verified yet' : ''), null, { act: 'expPreview', arg: '', label: 'Preview' });
  },
  expPreview: function () { S.toast = null; modal('exportDlg', null, 'mid'); }
});

/* ---------- Share: who can open the link, and a note to the people added ---------- */
CHANGE.shLink = function (el) { S.shr.link = el.value; render(); };
INPUT.shMsg = function (el) { S.shr.msg = el.value; };
