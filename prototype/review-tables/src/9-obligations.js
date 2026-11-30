/* ================================================================
   Create obligations (approved 10 Nov), built on Clavia's obligation.
   One row per obligation, all in view: its name (written by Clavia from
   the column, editable in place) with the column it comes from, Owner,
   Due date and how many files get it.
   Owner is the person creating it. Each obligation comes from ONE column
   (10 Nov): its due date is each file's date in that column, or a day picked
   in the calendar. Type, who owes it, the notice date and when it
   happens are filled in by Clavia and not asked (10 Nov, at the user's
   request). Files with no answer in the column get no obligation.
   Everything made here starts as To review in Obligations.
 ================================================================ */
var OB_KIND = { payment: 'Payment', renewal: 'Renewal', notice: 'Notice', breach: 'Data breach', service: 'Service level', confidentiality: 'Confidentiality', delivery: 'Delivery', insurance: 'Insurance', end: 'End date', other: 'Other' };
var OB_SIDE = { us: 'We owe', them: 'They owe', both: 'Both sides' };
var OB_EVERY = { '': 'Does not repeat', month: 'Every month', quarter: 'Every quarter', year: 'Every year' };
var OB_N = 0;

function obT() { return getT(S.ob.tableId); }
function obIsDate(T, k) { var d = colDef(T, k); return !!d && (d.type === 'Date' || k === 'dead'); }
function obColName(T, k) { return colDef(T, k).name; }
/* most files decide who owes a duty: where we buy, we pay and they deliver */
function obSideFor(T, ids, payer) {
  var buy = ids.filter(function (id) { return DOCS[id].s !== 'Seller'; }).length;
  return (buy >= ids.length - buy) === payer ? 'us' : 'them';
}
/* the owner is the person creating the obligations, and can be changed line by line */
function obLine(o) { o.id = 'ob' + (++OB_N); o.on = o.on !== false; o.every = o.every || ''; o.owner = o.owner || S.viewer; if (!o.fixed && o.kind !== 'renewal' && (!o.due || o.due === 'when')) o.fixed = new Date(+TODAY + 14 * 864e5); return o; }
function obPeople(T) { var m = {}; [T.owner].concat(T.shares.map(function (s) { return s.who; })).forEach(function (p) { if (PEOPLE[p] && !m[p]) m[p] = PEOPLE[p].name + (p === S.viewer ? ' (you)' : ''); }); if (!m[S.viewer] && PEOPLE[S.viewer]) m[S.viewer] = PEOPLE[S.viewer].name + ' (you)'; return m; }
function obSuggest(T, ids) {
  var has = function (k) { return T.cols.indexOf(k) >= 0; }, out = [];
  /* one obligation per column: the renewal date and the notice deadline are two duties, each with its own date */
  if (has('ren')) out.push(obLine({ what: 'Decide whether to renew', kind: 'renewal', who: 'us', renews: 'ren', src: 'ren', uses: ['ren'] }));
  if (has('dead')) out.push(obLine({ what: 'Give notice if not renewing', kind: 'notice', who: 'us', due: 'dead', src: 'dead', uses: ['dead'] }));
  if (has('pay')) out.push(obLine({ what: 'Pay each invoice within the agreed days', kind: 'payment', who: obSideFor(T, ids, true), due: 'when', when: 'When each invoice arrives', col: 'pay', uses: ['pay'] }));
  if (has('ins')) out.push(obLine({ what: 'Keep the required insurance in place', kind: 'insurance', who: obSideFor(T, ids, false), due: 'when', when: 'While the contract runs', every: 'year', col: 'ins', uses: ['ins'] }));
  if (has('sla')) out.push(obLine({ what: 'Meet the service levels', kind: 'service', who: obSideFor(T, ids, false), due: 'when', when: 'Each month', every: 'month', col: 'sla', uses: ['sla'] }));
  return out;
}
/* which files a line covers: a renewal needs its renewal date, a dated duty its date, any other an answer in its column */
function obCovers(T, id, o) {
  if (o.fixed) { var src = obSrc(o); return !src || !!fRaw(T, id, 'c:' + src); } /* one date for every file that has an answer in the column */
  if (o.kind === 'renewal') return !!o.renews && fDate(T, id, o.renews) != null;
  if (o.due && o.due !== 'when') return fDate(T, id, o.due) != null;
  return !o.col || !!fRaw(T, id, 'c:' + o.col);
}
function obCount(o) { var T = obT(); return S.ob.ids.filter(function (id) { return obCovers(T, id, o); }).length; }
function obTotal() { return S.ob.lines.reduce(function (n, o) { return n + (o.on ? obCount(o) : 0); }, 0); }
function obWhen(T, o) {
  if (o.kind === 'renewal') return o.renews ? 'Renews on the ' + obColName(T, o.renews) : 'No renewal date yet';
  if (o.due && o.due !== 'when') return 'Due on the ' + obColName(T, o.due) + (o.every ? ' · ' + OB_EVERY[o.every].toLowerCase() : '');
  return (o.when || 'When it happens') + (o.every && !/each|every/i.test(o.when || '') ? ' · ' + OB_EVERY[o.every].toLowerCase() : '') + (o.col ? ' · from ' + obColName(T, o.col) : '');
}
function obSel(id, map, cur, attrs) { return '<select class="dv-sel" id="' + id + '" ' + attrs + '>' + Object.keys(map).map(function (k) { return '<option value="' + esc(k) + '"' + (k === (cur || '') ? ' selected' : '') + '>' + esc(map[k]) + '</option>'; }).join('') + '</select>'; }
function obDateMap(T, none) { var m = {}; if (none) m[''] = none; T.cols.filter(function (k) { return obIsDate(T, k); }).forEach(function (k) { m[k] = obColName(T, k); }); return m; }
/* the obligation Clavia writes for a column: its wording, type and, when it has no date, when it happens */
var OB_FOR = {
  dead: ['Give notice before the notice deadline', 'notice'], eff: ['Start the services on the start date', 'delivery'], start: ['Start the services on the start date', 'delivery'],
  notice: ['Give notice in time', 'notice', 'Before the renewal date'], auto: ['Check whether it renews automatically', 'renewal', 'Before each renewal'],
  term: ['Plan for the end of the initial term', 'end', 'Before the initial term ends'], cap: ['Keep claims within the liability cap', 'other', 'When a claim is made'],
  value: ['Track spend against the annual value', 'payment', 'Each year'], conf: ['Keep the other side’s information confidential', 'confidentiality', 'While the contract runs'],
  tfc: ['Give notice to end early, if needed', 'notice', 'When we want to end it'], assign: ['Get consent before assigning the contract', 'other', 'Before any assignment'],
  coc: ['Get consent before a change of control', 'other', 'Before a change of control'], consent: ['Get consent before a change of control', 'other', 'Before a change of control'],
  breach: ['Report a personal data breach without delay', 'breach', 'If a personal data breach happens'], subproc: ['Give notice before adding a subprocessor', 'notice', 'Before adding a subprocessor'],
  audit: ['Allow audits when asked', 'service', 'When an audit is requested'], ins: ['Keep the required insurance in place', 'insurance', 'While the contract runs'],
  sla: ['Meet the service levels', 'service', 'Each month'], pay: ['Pay each invoice within the agreed days', 'payment', 'When each invoice arrives']
};
function obFromColumn(T, k) {
  var name = obColName(T, k), d = OB_FOR[k], date = obIsDate(T, k);
  var what = d ? d[0] : date ? 'Act by the ' + name.toLowerCase() : 'Follow the ' + name.toLowerCase().replace(/\?$/, '') + ' terms';
  return date ? { what: what, kind: d ? d[1] : 'other', who: 'us', due: k, uses: [k] } : { what: what, kind: d ? d[1] : 'other', who: 'us', due: 'when', when: d && d[2] || 'When it applies', col: k, uses: [k] };
}

/* the column an obligation comes from: each line's heading */
function obSrc(o) { if (!o.src) o.src = o.col || (o.kind === 'renewal' ? o.renews : o.due !== 'when' ? o.due : '') || (o.uses || [])[0]; return o.src; } /* fixed when the line is made, so changing the due date never renames it */
/* the date column a line is due on, if any (a fixed date picked in the calendar wins) */
function obDueCol(o) { return o.kind === 'renewal' ? o.renews : o.due && o.due !== 'when' ? o.due : ''; }
/* the due date is shown as a plain date: a picked date, else the first one coming up in the column (each file still keeps its own) */
function obDueLabel(T, o) {
  if (o.fixed) return fmt(o.fixed);
  var c = obDueCol(o); if (!c) return 'When it happens';
  var ts = Object.keys(obDueOn(T, o)).map(Number).sort(function (a, b) { return a - b; }), next = ts.filter(function (t) { return t >= +TODAY; })[0] || ts[0];
  return next ? fmt(new Date(next)) : 'No date found';
}
/* one plain row per obligation (20 Nov): its name with the column and file count under it, then Owner, Due date and remove */
function obLineHtml(T, o) {
  var src = obSrc(o), a = 'data-ob="' + o.id + '"';
  return '<div class="ob4-r"><div class="ob4-name"><input class="ob4-in" id="obw-' + o.id + '" value="' + esc(o.what) + '" data-in="obWhat" ' + a + ' maxlength="140" autocomplete="off" placeholder="Name the obligation" aria-label="Obligation">' + '</div>'
    + '<button class="ob4-btn" data-act="obOwnerMenu" data-arg="' + o.id + '" aria-haspopup="menu" aria-label="Owner">' + av(o.owner, 'av-20') + '<span>' + esc(PEOPLE[o.owner] ? PEOPLE[o.owner].name : '') + '</span></button>'
    + '<button class="ob4-btn" data-act="obCalMenu" data-arg="' + o.id + '" aria-haspopup="dialog" aria-label="Due date">' + I('calendar', 'ico-14') + '<span>' + esc(obDueLabel(T, o)) + '</span></button>'
    + '<button class="ib ob4-x" data-act="obDel" data-arg="' + o.id + '" aria-label="Remove this obligation" data-tip="Remove">' + I('x', 'ico-14') + '</button></div>';
}
function obLineHtmlOld(T, o) {
  var open = !!S.ob.opened[o.id], a = 'data-ob="' + o.id + '"', src = obSrc(o);
  var h = '<div class="obl3' + (o.on ? '' : ' off') + (open ? ' open' : '') + '">'
    + '<div class="obl3-h"><button class="obl3-t" data-act="obOpen" data-arg="' + o.id + '" aria-expanded="' + open + '" aria-controls="obf-' + o.id + '">' + I('chevD', 'ico-14 obl3-v') + '<span class="obl3-c">' + esc(src ? obColName(T, src) : 'New obligation') + '</span>'
    + '<span class="obl3-n">' + pl(obCount(o), 'file') + '</span></button><button class="ib obl3-x" data-act="obDel" data-arg="' + o.id + '" aria-label="Remove this obligation" data-tip="Remove">' + I('trash', 'ico-14') + '</button></div>';
  if (open) h += '<div class="obl3-f" id="obf-' + o.id + '">'
    + '<div class="obf3"><label for="obw-' + o.id + '">Obligation</label><input class="inp" id="obw-' + o.id + '" value="' + esc(o.what) + '" data-in="obWhat" ' + a + ' maxlength="140" autocomplete="off" placeholder="Name the obligation"></div>'
    + '<div class="obf3"><label for="obo-' + o.id + '">Owner</label><button class="obown" id="obo-' + o.id + '" data-act="obOwnerMenu" data-arg="' + o.id + '" aria-haspopup="menu">' + av(o.owner, 'av-20') + '<span>' + esc(PEOPLE[o.owner] ? PEOPLE[o.owner].name : '') + '</span></button></div>'
    + '<div class="obf3"><label for="obd-' + o.id + '">Due date</label><button class="obdue" id="obd-' + o.id + '" data-act="obCalMenu" data-arg="' + o.id + '" aria-haspopup="dialog">' + I('calendar', 'ico-14') + '<span>' + esc(obDueLabel(T, o)) + '</span></button></div>'
    + '</div>';
  return h + '</div>';
}
MODALS.obligations = function () {
  var T = obT(), x = S.ob, n = obTotal();
  var used = {}; x.lines.forEach(function (o) { (o.uses || []).concat([o.col, o.due, o.notice, o.renews]).forEach(function (k) { if (k && k !== 'when') used[k] = o; }); });
  var free = T.cols.filter(function (k) { return k !== 'pb' && !used[k]; });
  var h = '<div class="dlg-h"><div><h3 id="dlg-t">Create obligations</h3><p>' + (x.lines.length ? 'Each line below becomes one obligation per document. Edit or remove any.' : 'Add an obligation from one of your table’s columns.') + '</p></div><button class="ib" data-act="closeModal" aria-label="Close">' + I('x') + '</button></div>';
  /* opened from ticked rows: a box to keep to them, ticked to start; opened from the toolbar there is no box */
  if (x.selIds) h += '<label class="ob4-only"><button class="chk" role="checkbox" aria-checked="' + !!x.selOnly + '" data-act="obSelOnly">' + (x.selOnly ? I('check', 'ico-12') : '') + '</button><span>Apply to selected rows only (' + pl(x.selIds.length, 'row') + ')</span></label>';
  h += '<div class="obb ob4">' + (x.lines.length ? '<div class="ob4-h"><span>Obligation</span><span>Owner</span><span>Due date</span><span></span></div><div class="ob4-list">' + x.lines.map(function (o) { return obLineHtml(T, o); }).join('') + '</div>' : '')
    + (free.length ? '<button class="ob4-add" data-act="obFromMenu" aria-haspopup="menu">' + I('plus', 'ico-12') + 'Add obligation</button>' : '') + '</div>';
  return h + '<div class="f"><span class="grow"></span><button class="btn" data-act="closeModal">Cancel</button><button class="btn btn-p" data-act="obMake"' + (n ? '' : ' disabled') + '>' + (n ? 'Create ' + pl(n, 'obligation') : 'Create obligations') + '</button></div>';
};

/* ---- the due-date calendar, as Clavia draws it elsewhere: the month in the serif, Monday first,
   the weekend set back, today ringed, the chosen day filled, a gold dot where files fall due,
   and a foot saying what is on the day under the pointer. Above it, each file's own date. ---- */
var OB_CHEV = function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (d < 0 ? '<path d="M14.5 5.5L8 12l6.5 6.5"/>' : '<path d="M9.5 5.5L16 12l-6.5 6.5"/>') + '</svg>'; };
function obDueOn(T, o) { /* day (UTC ms) -> number of files due that day, from the line's column */
  var c = obDueCol(o) || (o.kind === 'renewal' ? o.renews : ''), m = {}; if (!c) return m;
  S.ob.ids.forEach(function (id) { var t = fDate(T, id, c); if (t != null) m[t] = (m[t] || 0) + 1; });
  return m;
}
function obCalHtml() {
  var T = obT(), c = S.obcal, o = S.ob.lines.find(function (x) { return x.id === c.id; }), due = obDueOn(T, o);
  var h = '<div class="obcal" role="dialog" aria-label="Due date">';
  var first = Date.UTC(c.y, c.m, 1), lead = (new Date(first).getUTCDay() + 6) % 7, last = new Date(Date.UTC(c.y, c.m + 1, 0)).getUTCDate();
  h += '<div class="cal-head"><button class="cal-arrow" data-act="obCalStep" data-arg="-1" data-keep-menu="1" aria-label="Previous month">' + OB_CHEV(-1) + '</button><span class="cal-month"><span class="cal-mn">' + MONTHS_LONG[c.m] + '</span><span class="cal-yr">' + c.y + '</span></span><button class="cal-arrow" data-act="obCalStep" data-arg="1" data-keep-menu="1" aria-label="Next month">' + OB_CHEV(1) + '</button></div><div class="cal-grid">';
  h += ['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(function (x, i) { return '<span class="cal-dow" data-off="' + (i > 4) + '">' + x + '</span>'; }).join('');
  for (var i = 0; i < lead; i++) h += '<span class="cal-pad"></span>';
  for (var d = 1; d <= last; d++) {
    var t = Date.UTC(c.y, c.m, d), wd = (new Date(t).getUTCDay() + 6) % 7, n = due[t] || 0;
    h += '<button class="cal-day" data-act="obCalPick" data-arg="' + t + '" data-on="' + (!!o.fixed && +o.fixed === t) + '" data-today="' + (t === +TODAY) + '" data-off="' + (wd > 4) + '" data-has="' + (n > 0) + '" data-tip-day="' + esc(fmt(new Date(t))) + ' · ' + (n ? pl(n, 'file') + ' due' : 'no files due') + '" aria-label="' + esc(fmt(new Date(t))) + '">' + d + '</button>';
  }
  var sel = o.fixed ? +o.fixed : null;
  var col = obDueCol(o);
  h += '</div><div class="cal-foot"><button class="cal-today" data-act="obCalToday" data-keep-menu="1">Today</button>' + (sel && col ? '<button class="cal-today obcal-back" data-act="obDueCol" data-arg="' + col + '">Use each file’s date</button>' : '<span class="cal-count">' + (col ? 'Dots mark each file’s date' : 'Pick a due date') + '</span>') + '</div></div>';
  return h;
}
document.addEventListener('mouseover', function (e) {
  var d = e.target.closest && e.target.closest('.obcal .cal-day'); if (!d) return;
  var f = d.closest('.obcal').querySelector('.cal-count'); if (f) f.textContent = d.dataset.tipDay;
});
function obFind(el) { var id = el.dataset.ob || el.dataset.arg; return S.ob.lines.find(function (o) { return o.id === id; }); }
INPUT.obWhat = function (el) { obFind(el).what = el.value; };
INPUT.obWhenTxt = function (el) { obFind(el).when = el.value; };
CHANGE.obKind = function (el) { var o = obFind(el); o.kind = el.value; if (o.kind === 'renewal') { var T = obT(); if (o.notice == null) o.notice = T.cols.indexOf('dead') >= 0 ? 'dead' : ''; if (o.renews == null) o.renews = T.cols.indexOf('ren') >= 0 ? 'ren' : ''; } render(); };
CHANGE.obWho = function (el) { obFind(el).who = el.value; render(); };
CHANGE.obNotice = function (el) { obFind(el).notice = el.value; render(); };
CHANGE.obRenews = function (el) { obFind(el).renews = el.value; render(); };
CHANGE.obDue = function (el) { obFind(el).due = el.value; render(); };
CHANGE.obEvery = function (el) { obFind(el).every = el.value; render(); };
CHANGE.obOwnerOf = function (el) { obFind(el).owner = el.value; render(); };
function obOpenDlg(sel) {
  var T = curT(), ids = sel ? selIds(T) : rowOrder(T).slice();
  if (!ids.length) { toast(sel ? 'Tick the files first.' : 'There are no files to make obligations from.'); return; }
  var lines = obSuggest(T, ids);
  S.ob = { tableId: T.id, ids: ids, sel: !!sel, lines: lines, sugN: lines.length, owner: S.viewer, opened: {}, selIds: sel ? ids.slice() : null, allIds: rowOrder(T).slice(), selOnly: !!sel }; if (lines.length) S.ob.opened[lines[0].id] = true;
  modal('obligations', null, 'mid obdlg');
}
ACTS({
  obCreate: function (el) { S.menu = null; obOpenDlg(el.dataset.arg === 'sel'); },
  obSelOnly: function () { var x = S.ob; x.selOnly = !x.selOnly; x.ids = x.selOnly ? x.selIds.slice() : x.allIds.slice(); render(); },
  obTick: function (el) { var o = obFind(el); o.on = !o.on; render(); },
  obDel: function (el) { var x = S.ob; x.lines = x.lines.filter(function (o) { return o.id !== el.dataset.arg; }); delete x.opened[el.dataset.arg]; render(); },
  obOwnerMenu: function (el) {
    var o = obFind(el), T = obT(), ps = Object.keys(obPeople(T));
    openMenu(el, function () { return '<div class="mh">Owner</div>' + ps.map(function (p) { return '<button class="mi" data-act="obOwnerPick" data-arg="' + p + '" data-ob="' + o.id + '">' + av(p, 'av-20') + '<span class="mt">' + esc(PEOPLE[p].name) + '</span>' + (p === o.owner ? I('check', 'ico-14') : '') + '</button>'; }).join(''); }, 'obown', o.id, { w: 240, h: ps.length * 36 + 40 });
  },
  obOwnerPick: function (el) { var o = S.ob.lines.find(function (x) { return x.id === el.dataset.ob; }); if (!o) return; o.owner = el.dataset.arg; S.menu = null; render(); },
  /* any number of lines can be open at once */
  obOpen: function (el) { var k = el.dataset.arg, m = S.ob.opened; if (m[k]) delete m[k]; else m[k] = true; render(); },
  obCalMenu: function (el) {
    var o = obFind(el), T = obT(), pick = o.fixed ? new Date(+o.fixed) : null;
    if (!pick) { var due = obDueOn(T, o), ts = Object.keys(due).map(Number).filter(function (t) { return t >= +TODAY; }).sort(); pick = new Date(ts.length ? ts[0] : +TODAY); }
    S.obcal = { id: o.id, y: pick.getUTCFullYear(), m: pick.getUTCMonth() };
    openMenu(el, obCalHtml, 'obcal', o.id, { w: 276, h: 330, cls: 'obcal-menu' });
  },
  obCalStep: function (el) { var c = S.obcal, m = c.m + +el.dataset.arg; c.y += Math.floor(m / 12); c.m = (m % 12 + 12) % 12; render(); },
  obCalToday: function () { var c = S.obcal; c.y = TODAY.getUTCFullYear(); c.m = TODAY.getUTCMonth(); render(); },
  obCalPick: function (el) { var o = S.ob.lines.find(function (x) { return x.id === S.obcal.id; }); o.fixed = new Date(+el.dataset.arg); S.menu = null; render(); },
  obDueCol: function () { var o = S.ob.lines.find(function (x) { return x.id === S.obcal.id; }); o.fixed = null; S.menu = null; render(); },
  obFromMenu: function (el) {
    var T = obT(), used = {};
    S.ob.lines.forEach(function (o) { (o.uses || []).concat([o.col, o.due, o.notice, o.renews]).forEach(function (k) { if (k && k !== 'when' && !used[k]) used[k] = o; }); });
    var items = T.cols.filter(function (k) { return k !== 'pb'; }).map(function (k) {
      var u = used[k];
      return { t: obColName(T, k), sub: u ? 'Used by “' + u.what + '”' : 'Clavia suggests “' + obFromColumn(T, k).what + '”', act: 'obFromCol', arg: k, disabled: !!u };
    });
    openMenu(el, items, 'obcols', null, { w: 340, h: items.length * 50 + 12 });
  },
  obFromCol: function (el) {
    var o = obLine(obFromColumn(obT(), el.dataset.arg));
    S.ob.lines.push(o); S.ob.opened[o.id] = true; render(); var w = $('#obw-' + o.id); if (w) { w.focus(); w.setSelectionRange(w.value.length, w.value.length); }
  },
  obMake: function () {
    var T = obT(), x = S.ob, made = [], docs = {};
    x.lines.forEach(function (o) {
      if (!o.on) return;
      x.ids.forEach(function (id) {
        if (!obCovers(T, id, o)) return; docs[id] = 1;
        made.push({ doc: id, what: o.what.trim() || 'Obligation', kind: o.kind, who: o.who, due: o.fixed ? fmt(o.fixed) : obDueCol(o) ? fRaw(T, id, 'c:' + obDueCol(o)) || null : null,
          renews: o.kind === 'renewal' && o.renews ? fRaw(T, id, 'c:' + o.renews) : null, trigger: o.kind !== 'renewal' && (!o.due || o.due === 'when') ? (o.when || '').trim() || null : null,
          every: o.every || null, owner: o.owner, status: 'review', from: { table: T.id, col: o.col || o.due || o.notice || o.renews } });
      });
    });
    if (!made.length) return;
    T.obligations = (T.obligations || []).concat(made);
    S.ob = null; S.modal = null; render();
    toast('Created ' + pl(made.length, 'obligation') + ' for ' + pl(Object.keys(docs).length, 'file') + '. They’re in Obligations, ready to review.', function () {
      T.obligations = T.obligations.filter(function (m) { return made.indexOf(m) < 0; }); toast('Obligations removed.');
    });
  }
});
