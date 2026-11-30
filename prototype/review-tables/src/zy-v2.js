
/* ---------- the document view: the answers run from the top; the document's bar sits over the document only ---------- */
var V2_DOC = renderDoc;
renderDoc = function (T) {
  var h = V2_DOC(T); if (cv2() || !S.doc) return h;
  var d = document.createElement('div'); d.innerHTML = h;
  var bar = d.querySelector('.dv > .dv-bar'), doc = d.querySelector('.dv-body > .dv-doc');
  if (!bar || !doc) return h;
  var w = document.createElement('div'); w.className = 'dv-docw'; doc.parentNode.insertBefore(w, doc); w.appendChild(bar); w.appendChild(doc);
  d.querySelector('.dv').classList.add('dv-v2');
  return d.innerHTML;
};

/* ---------- Assign: a search box, then people with their faces; the current one ticked ---------- */
S.asQ = '';
var V2_ASSIGN = ACT.assignMenu;
ACT.assignMenu = function (el) {
  var T = curT(), a = el.dataset.arg, ids = a === 'sel' ? selIds(T) : a === 'all' ? (selIds(T).length ? selIds(T) : rowOrder(T)) : [+a];
  S.assignIds = ids; S.assignAll = a === 'all' && !selIds(T).length; S.asQ = '';
  var anchor = el.closest('.menu') ? ($('.tbar [data-act=moreMenu]') || el) : el;
  openMenu(anchor, function () {
    var all = ['grace', 'matt', 'roger', 'sofia', 'priya'], acc = function (p) { var x = T.shares.find(function (y) { return y.who === p; }); return p === T.owner ? 'owner' : x ? x.access : null; };
    var cur = ids.length === 1 && T.assigned && T.assigned[ids[0]] ? T.assigned[ids[0]].who : null, q = S.asQ.toLowerCase();
    var can = all.filter(function (p) { return acc(p) === 'owner' || acc(p) === 'check'; }), rest = modeOf(T) === 'owner' ? all.filter(function (p) { return can.indexOf(p) < 0; }) : [];
    var row = function (p) { if (q && PEOPLE[p].name.toLowerCase().indexOf(q) < 0) return ''; return '<button class="mi as-i' + (p === cur ? ' on' : '') + '" data-act="assignTo" data-arg="' + p + '">' + av(p, 'av-24') + '<span class="as-n">' + esc(PEOPLE[p].name) + (p === S.viewer ? ' <span class="as-y">(you)</span>' : '') + '</span>' + (p === cur ? I('check', 'ico-14') : '<span class="as-ck"></span>') + '</button>'; };
    var a1 = can.map(row).join(''), a2 = rest.map(row).join('');
    var list = a1 + (a2 ? '<div class="as-sub">Will get access to check answers</div>' + a2 : '');
    return '<div class="as-h">' + I('search', 'ico-14') + '<input id="as-q" class="as-q" placeholder="Search people" value="' + esc(S.asQ) + '" data-in="asQ" autocomplete="off"></div>'
      + '<div class="as-l">' + (ids.length > 1 ? '<div class="mh">Assign ' + pl(ids.length, 'row') + ' to</div>' : '') + (list || '<p class="as-none">No one matches.</p>') + '</div>'
      + (cur ? '<div class="msep"></div><button class="mi as-un" data-act="assignTo" data-arg="">' + I('x', 'ico-14') + '<span class="mt">Unassign</span></button>' : '');
  }, 'assign', null, { w: 280, h: 340, cls: 'asm', noFocus: true });
  var i = $('#as-q'); if (i) i.focus();
};
INPUT.asQ = function (el) { S.asQ = el.value; var pos = el.selectionStart; render(); var i = $('#as-q'); if (i) { i.focus(); i.setSelectionRange(pos, pos); } };

/* ---------- Verify everywhere is the circled tick; Verify all says what it does (options shown with VA_OPT) ---------- */
var V2_TICK = '<svg class="ico ico-14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8.5 12.2 2.4 2.4 4.6-4.8"/></svg>';
var V2_DOC2 = renderDoc;
renderDoc = function (T) {
  var h = V2_DOC2(T); if (cv2() || !S.doc) return h;
  var opt = window.VA_OPT || 'a';
  return h.replace(/<button class="btn btn-sm" data-act="verifyRow">[\s\S]*?Verify all · (\d+)<\/button>/, function (m, n) {
    if (opt === 'b') return '<button class="btn btn-sm btn-p va-b" data-act="verifyRow">' + V2_TICK + 'Verify ' + n + ' answer' + (n === '1' ? '' : 's') + '</button>';
    if (opt === 'c') return '<button class="va-c" data-act="verifyRow" data-tip="Verify the ' + n + ' answers left in this row">' + V2_TICK + '<span class="va-n">' + n + '</span></button>';
    return '<button class="va-a" data-act="verifyRow" data-tip="Verify the ' + n + ' answers left in this row">' + V2_TICK + 'Verify all <span class="va-n">' + n + '</span></button>';
  });
};

var AS_PERSON = '<svg class="ico ico-16" style="width:22px;height:22px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5" stroke-dasharray="2.2 2.2"/><circle cx="12" cy="10" r="2.6"/><path d="M7.8 16.6c.9-1.7 2.5-2.6 4.2-2.6s3.3.9 4.2 2.6"/></svg>';
var V2_DOC3 = renderDoc;
renderDoc = function (T) {
  var h = V2_DOC3(T); if (cv2() || !S.doc) return h;
  return h.replace(/<button class="dva-asg" data-act="assignMenu" data-arg="(\d+)" aria-label="Assigned to">([\s\S]*?)<\/button>/, function (m, r, inner) {
    var a = T.assigned && T.assigned[+r], who = a && a.who;
    return '<button class="dva-asg as-icon" data-act="assignMenu" data-arg="' + r + '" aria-label="' + (who ? 'Assigned to ' + esc(PEOPLE[who].name) : 'Assign') + '" data-tip="' + (who ? 'Assigned to ' + esc(PEOPLE[who].name) : 'Assign') + '">' + (who ? av(who, 'av-20') : AS_PERSON) + I('chevD', 'ico-12') + '</button>';
  });
};

/* the answers panel opens wider unless someone has dragged it */
var V2_OPEN = openDocAt;
openDocAt = function (id, key, pid) { var had = S.doc; V2_OPEN(id, key, pid); if (S.doc && !S.doc.ansManual && (!had || S.doc.ansW === 360)) { S.doc.ansW = 440; render(); } };

var V2_DOC4 = renderDoc;
renderDoc = function (T) {
  var h = V2_DOC4(T); if (cv2() || !S.doc) return h;
  return h.replace('<div class="dv-ans-h">', '<div class="dv-ans-h one">');
};
