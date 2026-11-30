
/* ---------- quiet action buttons: an icon and words, a soft fill on hover (Review N answers, Verify N answers);
   Save moves up beside Share ---------- */
var V3_RT = renderTable;
renderTable = function (T) {
  var h = V3_RT(T); if (!T) return h;
  var m = h.match(/<button class="btn btn-sm tb-run tb-save"[^>]*>[\s\S]*?<\/button>/);
  if (m) { var save = m[0].replace('btn btn-sm tb-run tb-save', 'btn btn-sm tp-actions tp-save'); h = h.replace(m[0], ''); h = h.replace('<button class="btn btn-sm tp-actions tp-ix" data-act="share">', save + '<button class="btn btn-sm tp-actions tp-ix" data-act="share">'); if (h.indexOf('tp-save') < 0) h = h.replace('<div class="tp-acts">', '<div class="tp-acts">' + save); }
  return h.replace(/<button class="btn btn-sm tb-run tb-rev" data-act="revGo">[\s\S]*?(Review [^<]+)<\/button>/, function (x, lbl) { var n = (lbl.match(/\d+/) || [''])[0], o = window.QB_OPT || 'a';
    if (o === 'a') return '<button class="qa" data-act="revGo">' + nrIcon() + '<span>' + lbl + '</span></button>';
    if (o === 'b') return '<button class="qb2" data-act="revGo"><span class="qb2-n">' + n + '</span><span>to review</span>' + I('chevR', 'ico-12') + '</button>';
    return '<button class="btn btn-sm btn-p qc" data-act="revGo">Review answers <span class="qc-n">' + n + '</span></button>'; });
};
var V3_DOC = renderDoc;
renderDoc = function (T) {
  var h = V3_DOC(T); if (cv2() || !S.doc) return h;
  return h.replace(/<button class="va-a" data-act="verifyRow"[^>]*>[\s\S]*?<span class="va-n">(\d+)<\/span><\/button>/, function (x, n) { var o = window.QB_OPT || 'a';
    if (o === 'a') return '<button class="qa" data-act="verifyRow" data-tip="Verify every answer left in this row">' + V2_TICK + '<span>Verify all</span></button>';
    if (o === 'b') return '<button class="qb2 ok" data-act="verifyRow" data-tip="Verify every answer left in this row"><span class="qb2-n">' + n + '</span><span>to verify</span>' + I('check', 'ico-12') + '</button>';
    return '<button class="btn btn-sm btn-p qc" data-act="verifyRow" data-tip="Verify every answer left in this row">Verify all <span class="qc-n">' + n + '</span></button>'; });
};

/* ---------- one Share button: a popover with Share and Export tabs ---------- */
S.shx = 'share';
var SH3_ROLES = { view: ['Viewer', 'Can read the table and export it'], edit: ['Editor', 'Can check, edit and verify answers'] };
var SH3_GEN = { restricted: ['Restricted', 'Only the people above can open it'], org: ['Everyone at Ostrander', 'Anyone signed in to your workspace'] };
INPUT.shxMsg = function (el) { S.shxD.msg = el.value; };
CHANGE.shxNotify = function (el) { S.shxD.notify = el.checked; render(); };
var SH2_ROLES = [['check', 'Can check'], ['view', 'Can view']];
var SH2_GEN = { restricted: ['Only invited people', 'Nobody else can open it'], org: ['Everyone at Ostrander', 'Anyone signed in to your workspace'] };
INPUT.shxQ = function (el) { S.shxD.q = el.value; var pos = el.selectionStart; render(); var i = $('#sh2-q'); if (i) { i.focus(); i.setSelectionRange(pos, pos); } };
CHANGE.shxPend = function (el) { S.shxD.pend = el.value; };
CHANGE.shxRole = function (el) { S.shxD.people[+el.dataset.arg].access = el.value; };
CHANGE.shxLink = function (el) { S.shxD.link = el.value; render(); };
CHANGE.shxVer = function (el) { S.shxD.verifiedOnly = el.checked; };
var XLS_IC = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3" fill="#1F7244"/><path d="m8 8 8 8M16 8l-8 8" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>';
var CSV_IC = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>';
var PDF_IC = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3" fill="#C8382B"/><text x="12" y="15.5" text-anchor="middle" font-size="7" font-weight="700" fill="#fff" font-family="Arial">PDF</text></svg>';
function shxHtml() {
  var T = curT(), tab = S.shx, people = [T.owner].concat(T.shares.map(function (s) { return s.who; })).filter(function (p) { return PEOPLE[p]; });
  var h = '<div class="shx">' + (S.menu && S.menu.caret ? '<span class="shx-caret" style="left:' + (S.menu.caret - 7) + 'px"></span>' : '') + '<div class="shx-h"><b>' + esc(T.name) + '</b><button class="ib" data-act="shxClose" aria-label="Close">' + I('x', 'ico-14') + '</button></div>'
    + '<div class="shx-seg" role="tablist"><button role="tab" class="' + (tab === 'share' ? 'on' : '') + '" data-act="shxTab" data-arg="share" data-keep-menu="1">Share</button><button role="tab" class="' + (tab === 'export' ? 'on' : '') + '" data-act="shxTab" data-arg="export" data-keep-menu="1">Export</button></div>';
  if (tab === 'share') {
    var X = S.shxD, q = (X.q || '').toLowerCase(), taken = {}; taken[T.owner] = 1; X.people.forEach(function (x) { taken[x.who] = 1; }); X.pick.forEach(function (w) { taken[w] = 1; });
    var dir = function (id) { return DIRECTORY.find(function (x) { return x.id === id; }); };
    var mail = function (id) { var d = dir(id), n = d ? d.name : PEOPLE[id] ? PEOPLE[id].name : id; return d && d.kind === 'group' ? d.sub : n.toLowerCase().replace(/ /g, '.') + '@ostrander.co'; };
    var nm = function (id) { var d = dir(id); return d ? d.name : PEOPLE[id] ? PEOPLE[id].name : id; };
    var face = function (id, c) { var d = dir(id); return PEOPLE[id] ? av(id, c || 'av-28') : '<span class="av ' + (c || 'av-28') + ' shg">' + (d && d.kind === 'group' ? I('users', 'ico-14') : esc(nm(id).split(' ').map(function (w) { return w[0]; }).join('').slice(0, 2))) + '</span>'; };
    var roleBtn = function (val, key) { return '<span class="sh3-rw"><button class="sh3-role" data-act="shxRoleOpen" data-arg="' + key + '" data-keep-menu="1">' + SH3_ROLES[val][0] + I('chevD', 'ico-12') + '</button>' + (X.roleOpen === key ? '<div class="sh3-rl">' + Object.keys(SH3_ROLES).map(function (r) { return '<button class="sh3-ro" data-act="shxRolePick" data-arg="' + key + '|' + r + '" data-keep-menu="1"><span><b>' + SH3_ROLES[r][0] + '</b><span>' + SH3_ROLES[r][1] + '</span></span>' + (r === val ? I('check', 'ico-14') : '') + '</button>'; }).join('') + '</div>' : '') + '</span>'; };
    var matches = q ? DIRECTORY.filter(function (d) { return !taken[d.id] && d.name.toLowerCase().indexOf(q) >= 0; }) : [];
    var sugg = matches.length ? '<div class="sh2-sugg">' + matches.map(function (d) { return '<button class="sh2-s" data-act="shxPick" data-arg="' + d.id + '" data-keep-menu="1">' + face(d.id) + '<span class="sh2-m"><span class="sh2-n">' + esc(d.name) + '</span><span class="sh2-sub">' + esc(mail(d.id)) + '</span></span></button>'; }).join('') + '</div>' : '';
    {
      if (X.pick.length) {
        h = h.replace('<div class="shx-h"><b>', '<div class="shx-h"><button class="ib sh3-back" data-act="shxBack" data-keep-menu="1" aria-label="Back">' + I('chevL', 'ico-14') + '</button><b>');
        h += '<div class="sh2-add sh4-add"><div class="sh2-field sh6-field" id="sh6-f">' + X.pick.map(function (w) { return '<span class="sh3-chip">' + face(w, 'av-20') + esc(nm(w)) + '<button data-act="shxUnpick" data-arg="' + w + '" data-keep-menu="1" aria-label="Remove ' + esc(nm(w)) + '">' + I('x', 'ico-12') + '</button></span>'; }).join('')
          + '<input id="sh2-q" class="sh2-q sh6-q" placeholder="Add more" value="' + esc(X.q || '') + '" data-in="shxQ" autocomplete="off"></div>' + roleBtn(X.pend, 'new') + sugg + '</div>'
          + '<p class="sh6-note">' + (X.pend === 'edit' ? 'They can check, edit and verify answers.' : 'They can read the table and export it.') + '</p>'
          + '<div class="sh2-foot"><button class="ib" data-act="copyLink" data-keep-menu="1" aria-label="Copy link" data-tip="Copy link">' + I('link', 'ico-16') + '</button><span class="grow"></span><button class="btn btn-sm" data-act="shxBack" data-keep-menu="1">Cancel</button><button class="btn btn-sm btn-p" data-act="shxAddAll" data-keep-menu="1">Share</button></div>';
        return h + '</div>';
      }
      h += '<div class="sh2-add sh4-add"><div class="sh2-field"><input id="sh2-q" class="sh2-q" placeholder="Add people and groups" value="' + esc(X.q || '') + '" data-in="shxQ" autocomplete="off"></div>' + roleBtn(X.pend, 'new') + sugg + '</div>';
      h += '<div class="sh2-sec">People with access</div><div class="sh2-list">'
        + '<div class="sh2-row">' + face(T.owner) + '<span class="sh2-m"><span class="sh2-n">' + esc(nm(T.owner)) + (T.owner === S.viewer ? ' <span class="sh2-yt">(you)</span>' : '') + '</span><span class="sh2-sub">' + esc(mail(T.owner)) + '</span></span><span class="sh2-owner">Owner</span></div>'
        + X.people.map(function (x, k) { return '<div class="sh2-row' + ((X.added || []).indexOf(x.who) >= 0 ? ' sh5-new' : '') + '">' + face(x.who) + '<span class="sh2-m"><span class="sh2-n">' + esc(nm(x.who)) + '</span><span class="sh2-sub">' + esc(mail(x.who)) + '</span></span>' + roleBtn(x.access === 'check' ? 'edit' : 'view', String(k)) + '</div>'; }).join('') + '</div>';
      var G = SH3_GEN[X.link] || SH3_GEN.restricted;
      h += '<div class="sh2-sec">General access</div><div class="sh2-gen"><span class="sh2-gi">' + I(X.link === 'restricted' ? 'lock' : 'users', 'ico-16') + '</span><span class="sh2-m"><span class="sh3-rw"><button class="sh3-gbtn" data-act="shxRoleOpen" data-arg="gen" data-keep-menu="1">' + G[0] + I('chevD', 'ico-12') + '</button>'
        + (X.roleOpen === 'gen' ? '<div class="sh3-rl left">' + Object.keys(SH3_GEN).map(function (k) { return '<button class="sh3-ro" data-act="shxGenPick" data-arg="' + k + '" data-keep-menu="1"><span><b>' + SH3_GEN[k][0] + '</b><span>' + SH3_GEN[k][1] + '</span></span>' + (k === X.link ? I('check', 'ico-14') : '') + '</button>'; }).join('') + '</div>' : '') + '</span><span class="sh2-sub">' + G[1] + '</span></span></div>';
      h += '<div class="sh2-foot"><button class="btn btn-sm" data-act="copyLink" data-keep-menu="1">' + I('link', 'ico-14') + 'Copy link</button><span class="grow"></span><button class="btn btn-sm btn-p" data-act="shxDone">Done</button></div>';
    }
  } else {
    var n = expSelIds(T).length, row = function (fmt, ic, t, sub) { return '<button class="shx-row" data-act="exportAs" data-arg="' + fmt + '"><span class="shx-ic">' + ic + '</span><span class="shx-t"><b>' + t + '</b></span>' + I('download', 'ico-16') + '</button>'; };
    h += (n ? '<p class="shx-note">Exports the ' + pl(n, 'selected row') + '.</p>' : '')
      + row('xlsx', XLS_IC, 'Excel', 'Every answer, its status and source') + row('csv', CSV_IC, 'CSV', 'Plain table for other tools') + row('pdf', PDF_IC, 'PDF report', 'For printing and sharing');
  }
  return h + '</div>';
}
ACTS({
  shxOpen: function (el) { var T = curT(); S.shx = 'share'; S.shxD = { q: '', pend: 'edit', pick: [], notify: true, msg: '', roleOpen: null, people: JSON.parse(JSON.stringify(T.shares)).filter(function (x) { return x.who !== T.owner; }), link: T.linkAccess || 'restricted', verifiedOnly: !!T.verifiedOnly }; var b = el.getBoundingClientRect(), w = 420; openMenu(el, shxHtml, 'shx', null, { w: w, h: 520, cls: 'shxm', noFocus: true, x: Math.max(8, Math.round(b.right - w)), y: Math.round(b.bottom + 10) }); S.menu.caret = Math.round(b.left + b.width / 2 - Math.max(8, b.right - w)); render(); },
  shxTab: function (el) { S.shx = el.dataset.arg; render(); },
  shxClose: function () { S.menu = null; render(); },
  shxInvite: function () { S.menu = null; ACT.share(); },
  shxPick: function (el) { var X = S.shxD; if (X.pick.indexOf(el.dataset.arg) < 0) X.pick.push(el.dataset.arg); X.q = ''; X.roleOpen = null; render(); var i = $('#sh2-q'); if (i) i.focus(); },
  shxAddAll: function () { var X = S.shxD, acc = X.pend === 'edit' ? 'check' : 'view'; X.pick.forEach(function (w) { X.people.push({ who: w, access: acc }); }); X.added = X.pick.slice(); var names = X.pick.map(nmOf); X.pick = []; X.q = ''; render(); toast('Added ' + names.join(', ') + '. Press Done to save.'); },
  shxUnpick: function (el) { var X = S.shxD; X.pick = X.pick.filter(function (w) { return w !== el.dataset.arg; }); render(); },
  shxBack: function () { var X = S.shxD; X.pick = []; X.q = ''; X.msg = ''; X.roleOpen = null; render(); },
  shxSend: function () { var T = curT(), X = S.shxD, n = X.pick.length, acc = X.pend === 'edit' ? 'check' : 'view'; X.pick.forEach(function (w) { X.people.push({ who: w, access: acc }); }); T.shares = X.people.slice(); X.pick.forEach(function (w) { T.unseen[w] = true; }); var names = X.pick.map(function (w) { var d = DIRECTORY.find(function (x) { return x.id === w; }); return d ? d.name : w; }); X.pick = []; X.msg = ''; render(); toast('Shared with ' + names.join(', ') + (X.notify ? '. They’ve been told.' : '.')); },
  shxRoleOpen: function (el) { var X = S.shxD, k = el.dataset.arg; X.roleOpen = X.roleOpen === k ? null : k; render(); },
  shxRolePick: function (el) { var X = S.shxD, a = el.dataset.arg.split('|'); if (a[0] === 'new') X.pend = a[1]; else X.people[+a[0]].access = a[1] === 'edit' ? 'check' : 'view'; X.roleOpen = null; render(); },
  shxGenPick: function (el) { S.shxD.link = el.dataset.arg; S.shxD.roleOpen = null; render(); },
  shxAdd: function (el) { var X = S.shxD; X.people.push({ who: el.dataset.arg, access: X.pend }); X.q = ''; render(); var i = $('#sh2-q'); if (i) i.focus(); },
  shxDel: function (el) { S.shxD.people.splice(+el.dataset.arg, 1); render(); },
  shxDone: function () { var T = curT(), X = S.shxD, before = T.shares.length; T.shares = X.people.slice(); T.linkAccess = X.link; T.verifiedOnly = X.verifiedOnly; X.people.forEach(function (p) { T.unseen[p.who] = true; }); S.menu = null; render(); var n = T.shares.length - before; toast(n > 0 ? 'Shared with ' + pl(n, 'more person', 'more people') + '.' : 'Sharing updated.'); }
});
var V3_RT2 = renderTable;
renderTable = function (T) {
  var h = V3_RT2(T); if (!T) return h;
  h = h.replace(/<button class="ib ib-box" data-act="exportMenu"[^>]*>[\s\S]*?<\/button>/, '').replace(/<button class="btn btn-sm tp-actions[^"]*" data-act="exportMenu"[^>]*>[\s\S]*?<\/button>/, '');
  return h.replace(/<button class="btn btn-sm tp-actions tp-ix" data-act="share">/, '<button class="btn btn-sm tp-actions tp-ix" data-act="shxOpen" aria-haspopup="dialog">');
};

/* Save carries a save-into-tray icon; Share carries a chevron */
var SAVE_IC = '<svg class="ico ico-14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v10"/><path d="m8 10 4 4 4-4"/><path d="M4 14v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/></svg>';
var V3_RT3 = renderTable;
renderTable = function (T) {
  var h = V3_RT3(T); if (!T) return h;
  h = h.replace(/(<button class="btn btn-sm tp-actions tp-save"[^>]*>)Save/, '$1' + SAVE_IC + 'Save');
  return h.replace(/(<button class="btn btn-sm tp-actions tp-ix" data-act="shxOpen"[^>]*>)([\s\S]*?)Share<\/button>/, function (m, a, ic) { return a + ic + 'Share' + I('chevD', 'ico-12') + '</button>'; });
};

document.addEventListener('keydown', function (e) { if (e.key === 'Backspace' && e.target.id === 'sh2-q' && !e.target.value && S.shxD && S.shxD.pick.length) { S.shxD.pick.pop(); render(); var i = $('#sh2-q'); if (i) i.focus(); } }, true);

function nmOf(id) { var d = DIRECTORY.find(function (x) { return x.id === id; }); return d ? d.name : PEOPLE[id] ? PEOPLE[id].name : id; }
var SH6_R = render; render = function () { var r = SH6_R.apply(this, arguments); var f = document.getElementById('sh6-f'); if (f) f.scrollLeft = f.scrollWidth; return r; };

/* verified answers drop the flag; it comes back once they are unverified */
var V3_POP = renderPop;
renderPop = function () {
  var h = V3_POP(); if (!h || !S.sel) return h; var T = curT(), x = T.cells[S.sel.r] && T.cells[S.sel.r][S.sel.c];
  return x && x.state === 'v' && !x.flag ? h.replace(/<button class="ib cd-ic" data-act="flagSet"[^>]*>[\s\S]*?<\/button>/, '') : h;
};
var V3_DOC5 = renderDoc;
renderDoc = function (T) {
  var h = V3_DOC5(T); if (cv2() || !S.doc) return h; var r = S.doc.r;
  h = h.replace(/<button class="ib cd-ic" data-act="flagSet" data-arg="(\w+)"[^>]*>[\s\S]*?<\/button>/g, function (m, c) { var x = T.cells[r] && T.cells[r][c]; return x && x.state === 'v' ? '' : m; });
  /* Verify all opens a short menu: Verify all, Unverify all */
  var vc = visibleCols(T), canV = vc.filter(function (c) { var x = T.cells[r] && T.cells[r][c]; return x && x.state !== 'v' && x.state !== 'nic' && x.state !== 'ur' && !x.manual; }).length, isV = vc.filter(function (c) { var x = T.cells[r] && T.cells[r][c]; return x && x.state === 'v' && !x.manual; }).length;
  var btn = canV ? '<button class="qa" data-act="verifyRow" data-tip="Verify every answer left in this row">' + V2_TICK + '<span>Verify all</span></button>'
    : '<button class="qa va-done" data-act="unverifyRow" aria-label="All verified. Click to unverify">' + STATE.v.svg + '<span>All verified</span></button>';
  h = h.replace(/<button class="qa" data-act="verifyRow"[^>]*>[\s\S]*?<\/button>/, btn).replace(/<span class="dva-done">[\s\S]*?All verified<\/span>/, isV || canV ? btn : '');
  return h;
};
ACTS({
  verifyAllMenu: function (el) {
    var T = curT(), r = S.doc.r, vc = visibleCols(T);
    var canV = vc.filter(function (c) { var x = T.cells[r] && T.cells[r][c]; return x && x.state !== 'v' && x.state !== 'nic' && x.state !== 'ur' && !x.manual; }).length, isV = vc.filter(function (c) { var x = T.cells[r] && T.cells[r][c]; return x && x.state === 'v' && !x.manual; }).length;
    openMenu(el, [{ t: 'Verify all', sub: canV ? String(canV) : '', icon: 'check', act: 'verifyRow', disabled: !canV }, { t: 'Unverify all', sub: isV ? String(isV) : '', icon: 'undo', act: 'unverifyRow', disabled: !isV }], 'vall', null, { w: 200 });
  },
  unverifyRow: function () {
    var T = curT(), id = S.doc.r, ks = visibleCols(T).filter(function (c) { var x = T.cells[id] && T.cells[id][c]; return x && x.state === 'v' && !x.manual; });
    if (!ks.length) return;
    withUndo(T, id, pl(ks.length, 'answer') + ' unverified.', function () { ks.forEach(function (c) { var x = T.cells[id][c]; x.state = 'nyv'; x.by = null; x.hist.push({ who: PEOPLE[S.viewer].name, what: 'removed the verification', when: clock() }); }); recalcDead(T, id); return ''; });
  }
});
