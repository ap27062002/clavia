/* ---------- the table chat acts on the table: sort, filter, bulk edits, columns copied from contract records, and standing instructions ----------
   Each is checked before the usual question flow (planFor). Anything that changes answers is confirmed first; a question that could mean
   "tell me" or "show me in the table" asks which. */
function chatSay(C, html) { C.msgs.push({ k: 'c', html: html }); }
function chatBtns(C, i, items) {
  return '<div class="ag-btns">' + items.map(function (b) { return '<button class="btn btn-sm' + (b.p ? ' btn-p' : '') + '" data-act="' + b.act + '" data-arg="' + C.id + '|' + i + (b.arg != null ? '|' + b.arg : '') + '">' + esc(b.t) + '</button>'; }).join('') + '</div>';
}
function chatMsgAt(el) { var a = el.dataset.arg.split('|'); var C = getC(a[0]); return { C: C, i: +a[1], m: C.msgs[+a[1]], rest: a.slice(2), T: getT(C.tableId) }; }
/* a choice once made leaves only the words, not the buttons */
function chatDone(m) { if (m && m.html) m.html = m.html.replace(/<div class="ag-btns">[\s\S]*?<\/div>/g, ''); if (m) m.html = (m.html || '').replace(/<div class="ag-card">[\s\S]*$/, ''); }

/* "which ones…": list them here or filter the table to them */
function askListOrFilter(C, T, k, ids, lead) {
  var i = C.msgs.length;
  C.pending = C.pending || {}; C.pending[i] = { k: k, ids: ids.slice() };
  return lead + ' Do you want me to list them here, or filter the table to them?' + chatBtns(C, i, [{ t: 'List them', act: 'agList' }, { t: 'Filter the table', act: 'agFilter' }]);
}
/* the filter a set of rows becomes: one rule when they share an answer nobody else has, else the names */
function filterFor(T, k, ids) {
  var vals = ids.map(function (id) { return T.cells[id] && T.cells[id][k] ? T.cells[id][k].ans : null; }), one = vals[0];
  var same = k && one && vals.every(function (v) { return v === one; }) && liveDocs(T).every(function (id) { return ids.indexOf(id) >= 0 || !(T.cells[id] && T.cells[id][k] && T.cells[id][k].ans === one); });
  if (same) return { conj: 'and', items: [{ f: 'c:' + k, op: 'is', val: one }] };
  return { conj: 'and', items: [{ group: true, conj: 'or', items: ids.map(function (id) { return { f: 'name', op: 'is', val: DOCS[id].n }; }) }] };
}
function applyFilter(T, set) { var v = V(T); v.adv = set; v.filter = null; v.colFilter = {}; v.assignedMe = false; }
function filteredNote(T) { var n = rowOrder(T).length, all = liveDocs(T).length; return 'Filtered the table to the ' + nf(n) + '. <button class="cx-link" data-act="clearFilters">Show all ' + nf(all) + '</button>'; }

/* sort words: which way round */
function sortDir(t) { return /\b(latest|newest|highest|largest|biggest|longest|descending|z-a|last)\b/i.test(t) ? -1 : 1; }
function sortWord(T, k, dir) { var ty = colDef(T, k).type || (colDef(T, k).calc ? 'Date' : ''); return ty === 'Date' || colDef(T, k).calc ? (dir > 0 ? 'soonest first' : 'latest first') : ty === 'Number' || ty === 'Money' ? (dir > 0 ? 'lowest first' : 'highest first') : (dir > 0 ? 'A to Z' : 'Z to A'); }

/* columns that copy a field from the contract record instead of reading the document */
var RECORD_FIELDS = [
  { re: /\bvalue|amount|worth\b/, k: 'r_value', name: 'Contract value', type: 'Money', val: function (id) { return '$' + ((hash('v' + id) % 90 + 10) * 1000).toLocaleString('en-US'); } },
  { re: /\bowner|owned\b/, k: 'r_owner', name: 'Contract owner', type: 'Free text', val: function (id) { return ['Grace Coleman', 'Matt Rivera', 'Roger Bennett', 'Sofia Marin'][hash('o' + id) % 4]; } },
  { re: /\bbusiness unit|department|team\b/, k: 'r_unit', name: 'Business unit', type: 'Pick list', val: function (id) { return ['Operations', 'Sales', 'Finance', 'Technology', 'People'][hash('u' + id) % 5]; } },
  { re: /\bstatus\b/, k: 'r_status', name: 'Contract status', type: 'Pick list', val: function (id) { return DOCS[id].status || 'Executed'; } },
  { re: /\beffective|start date|signed\b/, k: 'r_eff', name: 'Effective date', type: 'Date', val: function (id) { var d = new Date(2023, hash('e' + id) % 24, 1 + hash('d' + id) % 27); return d.getDate() + ' ' + ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'][d.getMonth()] + ' ' + d.getFullYear(); } }
];
function addRecordCols(T, fields) {
  T.custom = T.custom || {};
  fields.forEach(function (f) {
    if (T.cols.indexOf(f.k) >= 0) return;
    T.custom[f.k] = { name: f.name, type: f.type, rec: true, q: 'Copied from the contract record' };
    T.cols.push(f.k);
    liveDocs(T).forEach(function (id) { T.cells[id] = T.cells[id] || {}; T.cells[id][f.k] = { r: id, c: f.k, ans: f.val(id), state: 'nyv', conf: 'High', rec: true, comments: [], hist: [{ who: 'Clavia', what: 'copied it from the contract record', when: clock() }] }; });
  });
}
function isRec(T, k) { var d = colDef(T, k); return !!(d && d.rec); }

/* the columns an instruction changes: dates for a date rule, otherwise every column Clavia reads */
function instrCols(T, text) {
  var cols = T.cols.filter(function (c) { return c !== 'pb' && !isRec(T, c) && !colDef(T, c).calc; });
  if (/\bdates?\b/i.test(text)) cols = cols.filter(function (c) { return colDef(T, c).type === 'Date'; });
  return cols;
}

/* what the chat does with the table, worked out before the usual question flow */
function agentPlan(C, T, t, how) {
  var low = t.toLowerCase().trim().replace(/[.!]+$/, ''), go = function (steps, run) { return { steps: steps, run: run }; }, mode = modeOf(T), n = liveDocs(T).length;
  var who = PEOPLE[T.owner].name.split(' ')[0];

  /* sort: "sort by renewal date, soonest first" */
  var so = low.match(/^(?:please )?(?:sort|order)(?: the table| it| them| rows)? by (?:the )?(.+?)(?:,? (?:(?:soonest|earliest|oldest|lowest|smallest|shortest|latest|newest|highest|largest|biggest|longest) first|ascending|descending|a-z|z-a))?$/);
  if (so) {
    var sk = findCol(T, so[1]);
    if (!sk) return go([{ src: 'table', q: 'its columns' }], function () { chatSay(C, 'This table has no ' + esc(so[1]) + ' column to sort by.'); });
    return go([{ src: 'table', q: colName(T, sk) }], function () {
      var v = V(T), prev = v.sort ? Object.assign({}, v.sort) : null, dir = sortDir(low), i = C.msgs.length;
      v.sort = { c: sk, dir: dir }; C.pending = C.pending || {}; C.pending[i] = { sort: prev };
      chatSay(C, 'Sorted by <b>' + esc(colName(T, sk)) + '</b>, ' + sortWord(T, sk, dir) + '. <button class="cx-link" data-act="agSortUndo" data-arg="' + C.id + '|' + i + '">Undo</button>');
    });
  }
  /* filter, when the request is plainly about the table: "show only Pylon and Ridge", "clear the filters" */
  if (/^(?:show all|clear (?:the |all )?filters?|remove (?:the )?filters?|unfilter)/.test(low)) return go([], function () { var v = V(T); v.adv = null; v.filter = null; v.colFilter = {}; v.assignedMe = false; chatSay(C, 'Cleared the filters. All ' + nf(n) + ' rows are back.'); });
  var fo = low.match(/^(?:show only|only show|filter (?:the table )?(?:to|down to)|just show)\s+(.+)$/);
  if (fo) {
    var fr = namedRows(T, fo[1]);
    if (fr.length) return go([{ src: 'table', q: findCounterparties(fo[1]).join(' and ') }], function () { applyFilter(T, filterFor(T, null, fr)); chatSay(C, filteredNote(T)); });
  }

  /* bulk edit: "set the notice period to 90 days for Ridge and Gale"; shown for a yes first */
  var be = t.trim().replace(/[.!]+$/, '').match(/^(?:please )?(?:set|change|make|update)\s+(?:the\s+)?(.+?)\s+(?:to|as)\s+(.+?)(?:\s+(?:for|on|in)\s+(.+))?$/i);
  var bk = be ? findCol(T, be[1]) : null;
  if (be && bk && !isRec(T, bk) && bk !== 'pb') {
    if (mode === 'view') return go([{ src: 'table', q: 'its answers' }], function () { chatSay(C, 'You can view this table, so its answers can’t be changed from here. ' + esc(who) + ' or someone who can check it can.'); });
    var target = be[3] ? (/\b(all|every|each)\b/i.test(be[3]) ? liveDocs(T) : namedRows(T, be[3])) : [];
    return go([{ src: 'table', q: colName(T, bk) + (target.length ? ' for ' + pl(target.length, 'document') : '') }], function () {
      if (!target.length) { chatSay(C, 'Which documents should I change <b>' + esc(colName(T, bk)) + '</b> for? Name them, or say “for all”.'); return; }
      var ok = checkAns(T, bk, be[2].trim()); if (!ok.ok) { chatSay(C, esc(ok.msg)); return; }
      var val = ok.val, ids = target.filter(function (id) { return T.cells[id] && T.cells[id][bk] && T.cells[id][bk].ans !== val; });
      if (!ids.length) { chatSay(C, '<b>' + esc(colName(T, bk)) + '</b> is already ' + esc(val) + ' for ' + (target.length === 1 ? 'it' : 'all of them') + '.'); return; }
      var i = C.msgs.length, dep = depOf(T, bk);
      C.pending = C.pending || {}; C.pending[i] = { k: bk, val: val, ids: ids };
      var rows = ids.slice(0, 8).map(function (id) { return '<span class="ag-n">' + esc(DOCS[id].n) + '</span><span class="ag-v"><i>' + esc(T.cells[id][bk].ans || 'Not in contract') + ' →</i> ' + esc(val) + '</span>'; }).join('') + (ids.length > 8 ? '<span class="ag-n ag-more">and ' + (ids.length - 8) + ' more</span><span></span>' : '');
      chatSay(C, '<div class="ag-card"><h5>Change ' + pl(ids.length, 'answer') + ' in ' + esc(colName(T, bk)) + '</h5><div class="ag-rows">' + rows + '</div><p class="ag-note">They’ll show as changed by you and verified. The old answers stay in History' + (dep ? ', and ' + esc(colName(T, dep)) + ' is worked out again' : '') + '.</p>'
        + chatBtns(C, i, [{ t: 'Cancel', act: 'agBulkNo' }, { t: 'Change ' + pl(ids.length, 'answer'), act: 'agBulkYes', p: 1 }]) + '</div>');
    });
  }

  /* columns from the contract records: "add contract value and owner from the contract records" */
  if (/\b(?:from|using|out of) (?:the |our )?(?:contract |clm )?(?:records?|metadata|repository|clm)\b/.test(low) && /\b(add|bring|pull|import|include|show|get)\b/.test(low)) {
    if (mode !== 'owner') return go([{ src: 'table', q: 'its columns' }], notMineCols(C, T));
    var fields = RECORD_FIELDS.filter(function (f) { return f.re.test(low); });
    if (!fields.length) fields = [RECORD_FIELDS[0]];
    return go([{ src: 'vault', q: 'contract records for ' + pl(n, 'document') }], function () {
      var fresh = fields.filter(function (f) { return T.cols.indexOf(f.k) < 0; }); addRecordCols(T, fresh);
      var names = listNames(fields.map(function (f) { return '<b>' + f.name + '</b>'; }));
      chatSay(C, fresh.length ? 'Added ' + names + ' from the contract records. They’re copied, not read from the documents, so they’re filled in already and don’t need review.' : names + (fields.length === 1 ? ' is' : ' are') + ' already in the table.');
    });
  }

  /* standing instructions: "from now on, write dates like 14 March 2027"; asked about; removed */
  T.instr = T.instr || [];
  var ins = t.trim().match(/^(?:from now on|going forward|in future|for this table)[,:]?\s+(.+)$/i);
  if (ins) {
    if (mode !== 'owner') return go([], notMineCols(C, T));
    return go([], function () {
      var text = ins[1].replace(/[.]+$/, ''); text = text.charAt(0).toUpperCase() + text.slice(1);
      T.instr.push(text); var cols = instrCols(T, text), i = C.msgs.length;
      C.pending = C.pending || {}; C.pending[i] = { cols: cols };
      chatSay(C, 'Saved as an instruction for this table: <b>' + esc(text) + '</b>. New columns will follow it.'
        + (cols.length ? '<div class="ag-card"><h5>Update the ' + (cols.length === 1 ? esc(colName(T, cols[0])) + ' column' : nf(cols.length) + ' columns') + ' too?</h5><p class="ag-note">' + (cols.length === 1 ? 'It' : listNames(cols.map(function (c) { return colName(T, c); }))) + ' would be re-run. Verified answers are kept.</p>'
          + chatBtns(C, i, [{ t: 'Not now', act: 'agInstrNo' }, { t: 'Re-run ' + (cols.length === 1 ? 'it' : nf(cols.length) + ' columns'), act: 'agInstrYes', p: 1 }]) + '</div>' : ''));
    });
  }
  if (/\binstructions?\b/.test(low) && /^(?:what|which|list|show|see|tell)\b|\binstructions? (?:does|do) /.test(low)) return go([], function () {
    chatSay(C, T.instr.length ? 'This table has ' + pl(T.instr.length, 'instruction') + ':<ol class="ag-ol">' + T.instr.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>Tell me to change or remove any of them.' : 'This table has no instructions yet. Tell me “from now on…” and every column added afterwards will follow it.');
  });
  var rmi = low.match(/^(?:remove|delete|forget|drop|stop following)\s+(?:the\s+)?(?:(\d+)(?:st|nd|rd|th)?\s+)?instructions?(?:\s+(?:about|on|for)\s+(.+))?$/) || low.match(/^(?:remove|delete|forget|drop)\s+(?:the\s+)?(?:instruction\s+)?(\d+)$/);
  if (rmi && T.instr.length) {
    if (mode !== 'owner') return go([], notMineCols(C, T));
    return go([], function () {
      var at = rmi[1] ? +rmi[1] - 1 : rmi[2] ? T.instr.findIndex(function (x) { return x.toLowerCase().indexOf(rmi[2]) >= 0; }) : T.instr.length - 1;
      if (at < 0 || at >= T.instr.length) { chatSay(C, 'I couldn’t find that instruction. Ask “what instructions does this table have?” to see them numbered.'); return; }
      var gone = T.instr.splice(at, 1)[0]; chatSay(C, 'Removed the instruction <b>' + esc(gone) + '</b>. Answers already in the table don’t change.');
    });
  }
  return null;
}
function notMineCols(C, T) { return function () { chatSay(C, 'Only ' + esc(PEOPLE[T.owner].name.split(' ')[0]) + ' can change the columns and instructions in this table.'); }; }

var AG_PLAN = planFor;
planFor = function (C, T, t, how) {
  var p = T && T.cells ? agentPlan(C, T, t, how || {}) : null; if (!p) p = AG_PLAN(C, T, t, how);
  /* columns read from now on follow the table's instructions, and Thoughts says so */
  if (T && T.instr && T.instr.length && p && p.steps && p.steps.some(function (s) { return s && /Reading every document|add/i.test(typeof s === 'string' ? s : s.q || ''); })) p.steps = p.steps.concat(['Following ' + pl(T.instr.length, 'table instruction') + '.']);
  return p;
};

ACTS({
  agList: function (el) {
    var x = chatMsgAt(el), P = (x.C.pending || {})[x.i]; if (!P) return; chatDone(x.m);
    x.C.msgs.push({ k: 'u', t: 'List them' });
    chatSay(x.C, 'These ' + nf(P.ids.length) + ':<ol class="ag-ol">' + P.ids.map(function (id) { return '<li>' + esc(DOCS[id].n) + (P.k && x.T.cells[id][P.k] ? ' <span class="ag-dim">· ' + esc(shortVal(x.T.cells[id][P.k].ans || '')) + '</span>' : '') + '</li>'; }).join('') + '</ol>');
    render();
  },
  agFilter: function (el) {
    var x = chatMsgAt(el), P = (x.C.pending || {})[x.i]; if (!P) return; chatDone(x.m);
    x.C.msgs.push({ k: 'u', t: 'Filter the table' }); applyFilter(x.T, filterFor(x.T, P.k, P.ids)); chatSay(x.C, filteredNote(x.T)); render();
  },
  agSortUndo: function (el) { var x = chatMsgAt(el), P = (x.C.pending || {})[x.i]; if (!P) return; V(x.T).sort = P.sort; x.m.html = x.m.html.replace(/ <button class="cx-link" data-act="agSortUndo"[\s\S]*?<\/button>/, ' Undone.'); render(); },
  agBulkNo: function (el) { var x = chatMsgAt(el); chatDone(x.m); x.m.html = 'Cancelled. Nothing was changed.'; render(); },
  agBulkYes: function (el) {
    var x = chatMsgAt(el), P = (x.C.pending || {})[x.i], T = x.T; if (!P || P.done) return; P.done = true;
    P.before = P.ids.map(function (id) { var c = T.cells[id][P.k]; return { id: id, ans: c.ans, state: c.state, by: c.by, on: c.on, edited: c.edited, handset: c.handset, flag: c.flag, h: c.hist.length }; });
    P.ids.forEach(function (id) {
      var c = T.cells[id][P.k], was = c.ans; c.ans = P.val; editedWhy(c, was); c.edited = true; if (colDef(T, P.k).calc) c.handset = true;
      c.state = 'v'; c.by = S.viewer; c.on = NOW.label; c.flag = null;
      c.hist.push({ who: PEOPLE[S.viewer].name, what: 'changed it to ' + P.val + ' and verified it', val: P.val, from: was || null, when: clock() }); recalcDead(T, id);
    });
    var dep = depOf(T, P.k), names = P.ids.length <= 3 ? listNames(P.ids.map(function (id) { return DOCS[id].cp || DOCS[id].n; })) : pl(P.ids.length, 'document');
    x.m.html = 'Changed <b>' + esc(colName(T, P.k)) + '</b> to ' + esc(P.val) + ' for ' + esc(names) + (dep ? ', and worked out ' + esc(colName(T, dep)) + ' again' : '') + '. <button class="cx-link" data-act="agBulkUndo" data-arg="' + x.C.id + '|' + x.i + '">Undo</button>';
    render();
  },
  agBulkUndo: function (el) {
    var x = chatMsgAt(el), P = (x.C.pending || {})[x.i], T = x.T; if (!P || !P.before) return;
    P.before.forEach(function (b) { var c = T.cells[b.id][P.k]; c.ans = b.ans; c.state = b.state; c.by = b.by; c.on = b.on; c.edited = b.edited; c.handset = b.handset; c.flag = b.flag; c.hist.length = b.h; recalcDead(T, b.id); });
    P.before = null; x.m.html = x.m.html.replace(/ <button class="cx-link" data-act="agBulkUndo"[\s\S]*?<\/button>/, ' Undone; the old answers are back.'); render();
  },
  agInstrNo: function (el) { var x = chatMsgAt(el); chatDone(x.m); render(); },
  agInstrYes: function (el) {
    var x = chatMsgAt(el), P = (x.C.pending || {})[x.i], T = x.T; if (!P || !P.cols.length) return; chatDone(x.m);
    var ids = liveDocs(T).filter(function (id) { return T.cells[id]; }); T._changed = 0; T._cleared = 0;
    T.colRun = { keys: P.cols.slice(), ids: ids, p: 0, rerun: true, done: function () { toast('Re-ran ' + listNames(P.cols.map(function (c) { return colName(T, c); })) + '. Verified answers were kept.'); } };
    tick(); render();
  }
});

/* record columns: their own icon in the header, a short card, and no Review in the panel */
var AG_ICO = colTypeIco;
colTypeIco = function (d) { return d && d.rec ? '<span class="cti" data-tip="From the contract record" aria-hidden="true">' + I('table', 'ico-14') + '</span>' : AG_ICO(d); };
var AG_POP = renderPop;
renderPop = function () {
  if (!S.sel) return AG_POP(); var T = curT(), x = T.cells[S.sel.r] && T.cells[S.sel.r][S.sel.c];
  if (!x || !x.rec) return AG_POP();
  return '<div class="cpop cellc" id="cpop" role="dialog" aria-label="' + esc(colName(T, S.sel.c)) + '" data-stop><div class="cellc-top"><div class="cellc-a">' + esc(x.ans) + '</div><div class="cellc-tools"><button class="ib" data-act="closePop" aria-label="Close" data-tip="Close">' + I('x', 'ico-14') + '</button></div></div>'
    + '<p class="cellc-why ag-rec">' + I('table', 'ico-14') + '<span>Copied from the contract record. It isn’t read from the document, so it doesn’t need review.</span></p></div>';
};
var AG_DOC = renderDoc;
renderDoc = function (T) {
  var h = AG_DOC(T); if (!S.doc) return h;
  T.cols.filter(function (c) { return isRec(T, c); }).forEach(function (c) { h = h.replace(new RegExp('<button class="btn btn-sm[^"]*" data-act="(?:reviewMenu|flagMenu|quickVerify)" data-arg="' + c + '"[\\s\\S]*?<\\/button>'), '<span class="ag-recd">' + I('table', 'ico-12') + 'From record</span>'); });
  return h;
};

/* re-run is back in the column menu, for columns Clavia reads */
var AG_CM = ACT.colMenu;
ACT.colMenu = function (el) {
  AG_CM(el); var T = curT(), k = el.dataset.arg, d = colDef(T, k);
  if (!S.menu || !S.menu.items || modeOf(T) !== 'owner' || d.calc || d.playbook || d.rec || k === 'pb') return;
  var i = S.menu.items.findIndex(function (x) { return x && x.act === 'editQuestion'; });
  S.menu.items.splice(i + 1, 0, { t: 'Re-run column', icon: 'refresh', act: 'rerunCol', arg: k }); render();
};

/* export: one click; Excel carries a Source column after each answer (made on the server); a large export is emailed */
var AG_EXP = ACT.exportAs;
ACT.exportAs = function (el) {
  var T = curT(), sel = expSelIds(T), n = sel.length || rowOrder(T).filter(function (id) { return T.cells[id]; }).length;
  if (n > 1000) { S.menu = null; toast('Exporting ' + n.toLocaleString('en-US') + ' rows. We’ll email you the file when it’s ready, usually within 10 minutes. You can keep working.'); return; }
  AG_EXP(el); if (S.toast) { S.toast.go = null; if (el.dataset.arg === 'xlsx' && S.toast.t) S.toast.t = S.toast.t.replace(/^(Exported [^.]+ to Excel)/, '$1, with a Source column after each answer'); } render();
};
