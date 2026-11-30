/* ---------- Board 4 + shareable: pick-list answers as coloured tags, and one way every re-run behaves ----------
   Tags: each option of a pick list has a soft colour, set from the column card (Options → the swatch).
   Re-run outcomes, shown under the answer in the card and in review mode:
     same            → green  "↻ Answer remains same"
     updated         → green  "↻ Answer updated  Undo"            (the answer changed; it now needs review)
     different       → amber  "↻ Re-run found a different answer  [✓][✕]"  (verified or hand-edited answers wait for a choice)
   Single re-runs show a short reading state; row, rows and column re-runs read in the background and end with
   one summary box in the toolbar: "Re-ran X · 3 changed · 1 to choose | Show changed  Dismiss". */
var TG_PAL = { grey: 'Grey', blue: 'Blue', green: 'Green', amber: 'Amber', red: 'Terracotta', purple: 'Violet' };
var TG_ORDER = ['blue', 'green', 'amber', 'purple', 'red', 'grey'];
var TG_SEED = { dm_coc: { 'Consent needed': 'amber', 'Notice only': 'blue' }, dm_exit: { 'Neither': 'grey', 'Either party': 'green', 'Us only': 'purple' } };
function tgColor(T, k, opt) {
  var d = colDef(T, k), m = d.colors || TG_SEED[k] || {}, o = d.options || [];
  if (m[opt]) return m[opt];
  var i = o.indexOf(opt); return i < 0 ? 'grey' : TG_ORDER[i % TG_ORDER.length];
}
function tgIs(T, k, txt) { var d = colDef(T, k); return d && d.type === 'Pick list' && (d.options || []).indexOf(txt) >= 0; }
function tgHtml(T, k, txt) { return tgIs(T, k, txt) ? '<span class="tg tg-' + tgColor(T, k, txt) + '">' + esc(txt) + '</span>' : esc(txt); }
function tgKeys(T) { return T.cols.filter(function (k) { var d = colDef(T, k); return d && d.type === 'Pick list'; }); }
function unesc(s) { var t = document.createElement('textarea'); t.innerHTML = s; return t.value; }

/* the table: pick-list answers become tags; a cell being re-read shimmers */
var RR_GRID = renderGrid;
renderGrid = function (T, mode) {
  var h = RR_GRID(T, mode); if (!RT4() || !T) return h;
  tgKeys(T).forEach(function (k) {
    h = h.replace(new RegExp('(<td class="cell c-' + k + '[^"]*"[^>]*>[\\s\\S]*?<div class="ans">)([^<]+)(</div>)', 'g'), function (m, a, txt, z) { return a + tgHtml(T, k, unesc(txt)) + z; });
  });
  var b = S.rrBusy; if (b) h = h.replace(new RegExp('(<td class="cell c-' + b.c + '[^"]*"[^>]*data-r="' + b.r + '"[^>]*>)<div class="cin">[\\s\\S]*?</div></td>'), '$1<div class="cin"><span class="shim"></span><span class="shim s2"></span></div></td>');
  return h;
};

/* what the re-run found, written under an answer */
S.rrMore = {};
function rrHtml(T, id, k, x) {
  if (!x) return '';
  var arg = id + '|' + k, ic = I('refresh', 'ico-12');
  if (x.newer) {
    var nw = x.newer, long = !tgIs(T, k, nw) && nw.length > 160, open = !!S.rrMore[arg];
    return '<div class="rr-line rr-ch">' + ic + '<span>' + 'Re-run found a different answer' + '</span><span class="rr-gr"></span>'
      + '<button class="rr-i rr-acc" data-act="rrAcc" data-arg="' + arg + '" aria-label="Accept" data-tip="Accept">' + I('check', 'ico-12') + '</button>'
      + '<button class="rr-i rr-rej" data-act="rrRej" data-arg="' + arg + '" aria-label="Reject" data-tip="Reject">' + I('x', 'ico-12') + '</button></div>'
      + '<div class="rr-new' + (long && !open ? ' clamp' : '') + '">' + tgHtml(T, k, nw) + '</div>'
      + (long ? '<button class="rr-more" data-act="rrMore" data-arg="' + arg + '">' + (open ? 'Show less' : 'Read more') + '</button>' : '');
  }
  if (!x.rr) return '';
  if (x.rr.kind === 'same') return '<div class="rr-line rr-ok">' + ic + '<span>Answer remains same</span></div>';
  if (x.rr.kind === 'updated') return '<div class="rr-line rr-ok">' + ic + '<span>Answer updated</span>' + (x.rr.prev ? '<button class="rr-u" data-act="rrUndo" data-arg="' + arg + '">Undo</button>' : '') + '</div>';
  return '';
}
var RR_READ = '<div class="rr-read">' + '<span class="rr-q"></span>Reading the contract again…</div>';
function rrReading() { return '<div class="rr-read">' + quill('work') + '<span>Reading the contract again…</span></div>'; }
var RR_SHIM = '<div class="rr-sh"><span style="width:92%"></span><span style="width:84%"></span><span style="width:58%"></span></div>';

/* the card */
S.rrShown = [];
function rrForget(keep) {
  var T = curT(); if (!T) return;
  S.rrShown = S.rrShown.filter(function (s) {
    if (keep && keep.r === s.r && keep.c === s.c) return true;
    var x = T.cells[s.r] && T.cells[s.r][s.c]; if (x && x.rr && !x.newer) delete x.rr; return false;
  });
}
var RR_POP = renderPop;
renderPop = function () {
  var h = RR_POP(), T = curT(); if (!RT4() || !h || !T || !S.sel) return h;
  var id = S.sel.r, k = S.sel.c, x = T.cells[id] && T.cells[id][k]; if (!x) return h;
  rrForget(S.sel);
  var d = document.createElement('div'); d.innerHTML = h;
  [].forEach.call(d.querySelectorAll('.cp-newer'), function (e) { e.remove(); });
  var a = d.querySelector('.cellc-a');
  if (a) {
    if (S.rrBusy && S.rrBusy.r === id && S.rrBusy.c === k) {
      a.innerHTML = rrReading(); var w = d.querySelector('.cellc-why'); if (w) w.outerHTML = RR_SHIM;
    } else {
      if (tgIs(T, k, a.textContent.trim())) a.innerHTML = tgHtml(T, k, a.textContent.trim());
      var line = rrHtml(T, id, k, x); if (line) { a.insertAdjacentHTML('afterend', line); if (x.rr && !S.rrShown.some(function (s) { return s.r === id && s.c === k; })) S.rrShown.push({ r: id, c: k }); }
    }
  }
  return d.innerHTML;
};

/* review mode: the same tags and lines on each answer */
var RR_DOC = renderDoc;
renderDoc = function (T) {
  var h = RR_DOC(T); if (!RT4() || !S.doc || !T) return h;
  var r = S.doc.r, d = document.createElement('div'); d.innerHTML = h;
  [].forEach.call(d.querySelectorAll('.cd-ai'), function (ai) {
    var c = ai.dataset.arg, x = T.cells[r] && T.cells[r][c]; if (!c || !x) return;
    [].forEach.call(ai.querySelectorAll('.cd-ans'), function (e) { var t = e.textContent.trim(); if (tgIs(T, c, t)) e.innerHTML = tgHtml(T, c, t); });
    if (!ai.classList.contains('cd-folded')) { var ans = ai.querySelector('.cd-ans'), line = rrHtml(T, r, c, x); if (ans && line) ans.insertAdjacentHTML('afterend', line); }
  });
  return d.innerHTML;
};

/* re-reading one answer: the outcome is recorded on the cell */
var RR_CELL0 = rerunCell;
function rrSnap(x) { var s = Object.assign({}, x); delete s.rr; delete s.newer; delete s.newerSrc; s.hist = (x.hist || []).slice(); s.comments = x.comments; return s; }
/* the demo: a few answers read differently on a second pass, once each, so every outcome can be seen */
function rrTwist(T, id, key, fresh, old) {
  if (!window.PRESET_DEMO || !fresh || !fresh.ans || old.rrTwisted || (hash(String(DOCS[id].n) + key) % 6) !== 1) return fresh;
  var d = colDef(T, key), o = d.options || [];
  if (d.type === 'Pick list' && o.length > 1) { var nx = o[(o.indexOf(fresh.ans) + 1) % o.length]; if (nx === fresh.ans) return fresh; fresh.ans = nx; fresh.why = nx === 'Consent needed' ? 'On a second reading the change of control clause says the Supplier must get the Customer’s written consent first, not just tell us. Check the clause before relying on it.' : nx === 'Notice only' ? 'On a second reading the clause only asks the Supplier to tell us about a change of control; it does not need our consent.' : 'On a second reading Clavia reads this clause as ' + nx + '. Check the clause before relying on it.'; }
  else if (d.type === 'Money' && /^\$[\d,]+$/.test(fresh.ans)) { var n = Math.round(+fresh.ans.replace(/[$,]/g, '') * 1.12 / 1000) * 1000; fresh.ans = '$' + n.toLocaleString('en-US'); fresh.why = 'On a second reading Clavia also counts the service credits in the fees, so the cap is about ' + fresh.ans + '.'; }
  else if (key === 'dm_cap') { fresh.ans = 'Capped at the total fees paid in the 12 months before the claim, plus any service credits owed. The cap doesn’t cover death, personal injury, fraud or breach of the data protection clause, which is capped separately at $2,000,000.'; fresh.why = 'On a second reading Clavia found a separate cap for data protection breaches in the schedule.'; }
  else return fresh;
  fresh.rrTwisted = true; return fresh;
}
rerunCell = function (T, id, key, force) {
  if (!RT4()) return RR_CELL0(T, id, key, force);
  var old = T.cells[id] && T.cells[id][key]; if (!old) return RR_CELL0(T, id, key, force);
  var gen0 = genCell, prev = rrSnap(old);
  var last = null; genCell = function (T2, doc, k2) { var f = gen0(T2, doc, k2); if (T2 === T && doc.id === id && k2 === key) { f = rrTwist(T, id, key, f, old); last = f; } return f; };
  try {
    if (old.manual) { old.rr = { kind: 'same' }; return old; } /* a column of choices a person makes: nothing for Clavia to read */
    var res = RR_CELL0(T, id, key, force);
  } finally { genCell = gen0; }
  if (res === old) { if (res.newer && last) { res.newerWhy = last.why; res.newerTwist = !!last.rrTwisted; } res.rr = res.newer ? { kind: 'diff', edited: !!res.edited } : { kind: 'same' }; return res; }
  if ((res.ans || '') !== (prev.ans || '')) {
    res.rr = { kind: 'updated', prev: prev }; if (res.state === 'nyv') res.state = 'tc';
    res.hist.push({ who: 'Clavia', what: 're-ran and now reads “' + (res.ans || 'Not in contract') + '”', when: clock() });
  } else res.rr = { kind: 'same' };
  if (prev.rrTwisted) res.rrTwisted = true;
  return res;
};

/* one answer, from the card's re-run button: a short reading state, then the outcome in place (no message) */
var RR_ONE = ACT.rerunOne;
ACTS({ rerunOne: function () {
  var T = curT(); if (!RT4() || !T || !S.sel) return RR_ONE();
  var id = S.sel.r, k = S.sel.c; S.rrBusy = { r: id, c: k }; render();
  setTimeout(function () { T.cells[id][k] = rerunCell(T, id, k); recalcDead(T, id); S.rrBusy = null; render(); if (S.pop) placePop(); }, 1100);
} });

/* rows and columns: read in the background, then one summary */
function rrRun(T, keys, ids, force, label) {
  ids = ids.filter(function (id) { return T.cells[id]; }); if (!ids.length || !keys.length) return;
  ids.forEach(function (id) { keys.forEach(function (k) { var c = T.cells[id][k]; if (c && !c.newer) delete c.rr; }); });
  T.rrSum = null; V(T).rrOnly = false; T._changed = 0; T._cleared = 0;
  var job = { keys: keys.slice(), ids: ids, p: 0, rerun: true, force: force, done: function () {
    var ch = [], wait = [], same = 0;
    ids.forEach(function (id) { keys.forEach(function (k) { var c = T.cells[id] && T.cells[id][k]; if (!c) return; if (c.newer) { if (wait.indexOf(id) < 0) wait.push(id); } else if (c.rr && c.rr.kind === 'updated') { if (ch.indexOf(id) < 0) ch.push(id); } else same++; }); });
    T.rrSum = { label: label, changed: ch.length, wait: wait.length, ids: ch.concat(wait.filter(function (i) { return ch.indexOf(i) < 0; })) };
    render();
  } };
  if (T.colRun) (T.colQ = T.colQ || []).push(job); else T.colRun = job;
  tick(); render();
}
var RR_ROW = ACT.rerunRow, RR_ROWS = ACT.rerunRows, RR_COL = ACT.rerunCol;
ACTS({
  rerunRow: function (el) { var T = curT(); if (!RT4()) return RR_ROW(el); S.menu = null; var id = +el.dataset.arg; rrRun(T, T.cols.filter(function (k) { return k !== 'pb'; }), [id], false, DOCS[id].n); },
  rerunRows: function () { var T = curT(); if (!RT4()) return RR_ROWS(); var ids = selIds(T); V(T).rowsSel = {}; rrRun(T, T.cols.filter(function (k) { return k !== 'pb'; }), ids, false, pl(ids.length, 'row')); },
  rerunCol: function (el) { var T = curT(); if (!RT4()) return RR_COL(el); S.menu = null; var k = el.dataset.arg; rrRun(T, [k], liveDocs(T), !!el.dataset.force, colName(T, k)); },
  rrAcc: function (el) {
    var p = el.dataset.arg.split('|'), id = +p[0], k = p[1], T = curT(), c = T.cells[id][k]; if (!c || !c.newer) return;
    var prev = rrSnap(c); prev.newer = c.newer; prev.newerSrc = c.newerSrc; prev.rr = { kind: 'diff', edited: !!(c.rr && c.rr.edited) };
    c.hist.push({ who: PEOPLE[S.viewer].name, what: 'accepted the re-run “' + c.newer + '” in place of “' + (c.ans || 'Not in contract') + '”', when: clock() });
    c.prevAns = c.ans; c.ans = c.newer; if (c.newerSrc) c.src = c.newerSrc; if (c.newerWhy) { c.why = c.newerWhy; if (c.newerTwist) c.rrTwisted = true; } delete c.newerWhy; delete c.newerTwist; c.state = 'nyv'; c.by = null; delete c.edited; delete c.newer; delete c.newerSrc;
    c.rr = { kind: 'updated', prev: prev }; recalcDead(T, id); render();
  },
  rrRej: function (el) {
    var p = el.dataset.arg.split('|'), id = +p[0], k = p[1], T = curT(), c = T.cells[id][k]; if (!c || !c.newer) return;
    c.hist.push({ who: PEOPLE[S.viewer].name, what: 'kept “' + (c.ans || 'Not in contract') + '” over the re-run “' + c.newer + '”', when: clock() });
    delete c.newer; delete c.newerSrc; delete c.newerWhy; delete c.newerTwist; delete c.rr; render();
  },
  rrUndo: function (el) {
    var p = el.dataset.arg.split('|'), id = +p[0], k = p[1], T = curT(), c = T.cells[id][k]; if (!c || !c.rr || !c.rr.prev) return;
    var back = c.rr.prev; back.hist = c.hist.concat([{ who: PEOPLE[S.viewer].name, what: 'undid the re-run and went back to “' + (back.ans || 'Not in contract') + '”', when: clock() }]); back.comments = c.comments;
    if (back.rr && back.rr.kind === 'diff') { /* undoing an accept puts the choice back */ } else delete back.rr;
    T.cells[id][k] = back; recalcDead(T, id); render();
  },
  rrMore: function (el) { var a = el.dataset.arg; S.rrMore[a] = !S.rrMore[a]; render(); if (S.pop) placePop(); },
  rrShow: function () { var T = curT(); V(T).rrOnly = !V(T).rrOnly; render(); },
  rrDismiss: function () { var T = curT(); T.rrSum = null; V(T).rrOnly = false; render(); }
});
/* "Show changed" narrows the table to the rows the re-run changed or that wait for a choice */
var RR_ORDER = rowOrder;
rowOrder = function (T) { var ids = RR_ORDER(T); if (!RT4() || !T || !T.rrSum || !V(T).rrOnly) return ids; return ids.filter(function (id) { return T.rrSum.ids.indexOf(id) >= 0; }); };
var RR_RT = renderTable;
renderTable = function (T) {
  var h = RR_RT(T); if (!RT4() || !T || !T.rrSum) return h;
  var s = T.rrSum, on = !!V(T).rrOnly, parts = [];
  if (s.changed) parts.push(pl(s.changed, 'changed', 'changed').replace(/^(\d+) changed$/, '$1 changed'));
  if (s.wait) parts.push(s.wait + ' to choose');
  var box = '<div class="pvf-box rr-box" role="status"><span class="pvf-t">' + (on ? 'Showing ' + s.ids.length + ' re-run ' + (s.ids.length === 1 ? 'row' : 'rows') : 'Re-ran ' + esc(s.label) + ' · ' + (parts.length ? parts.join(' · ') : 'no changes')) + '</span><span class="pvf-sep" aria-hidden="true"></span>'
    + (s.ids.length ? '<button class="pvf-l pvf-p" data-act="rrShow">' + (on ? 'Show all' : 'Show changed') + '</button>' : '') + '<button class="pvf-l" data-act="rrDismiss">Dismiss</button></div>';
  return h.replace('<button class="ib hd-wrap', box + '<button class="ib hd-wrap');
};

/* ---------- the column card: each pick-list option shows its colour; the swatch opens six soft colours ---------- */
var TG_CQ = cqHtml;
cqHtml = function () {
  var h = TG_CQ(), c = S.cq, T = curT(); if (!RT4() || !c || !T || c.type !== 'Pick list') return h;
  c.colors = c.colors || {};
  var col = function (o, i) { return c.colors[o] || (c.edit ? tgColor(T, c.edit, o) : TG_ORDER[i % TG_ORDER.length]); };
  (c.options || []).forEach(function (o, i) {
    var re = new RegExp('<span class="cb-o">' + esc(o).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '<button class="cb-ox"');
    var cl = col(o, i), open = c.pal === i;
    h = h.replace(re, '<span class="cb-o tg-o tg-' + cl + '"><button class="tg-sw" data-act="tgPal" data-arg="' + i + '" aria-label="Colour for ' + esc(o) + '" aria-expanded="' + open + '" data-tip="Change colour">' + esc(o) + '</button>'
      + (open ? '<span class="tg-pal" role="menu" data-stop>' + Object.keys(TG_PAL).map(function (k) { return '<button class="tg-pc tg-' + k + (k === cl ? ' on' : '') + '" role="menuitemradio" aria-checked="' + (k === cl) + '" aria-label="' + TG_PAL[k] + '" data-act="tgPick" data-arg="' + i + '|' + k + '"></button>'; }).join('') + '</span>' : '')
      + '<button class="cb-ox"');
  });
  return h;
};
ACTS({
  tgPal: function (el) { var i = +el.dataset.arg; S.cq.pal = S.cq.pal === i ? null : i; render(); },
  tgPick: function (el) { var p = el.dataset.arg.split('|'), c = S.cq, o = c.options[+p[0]]; c.colors = c.colors || {}; c.colors[o] = p[1]; c.pal = null; render(); }
});
/* the colours travel with the column: into a new column, and onto an edited one when it is saved */
var TG_DEF = cqDef;
cqDef = function (c, key) { var d = TG_DEF(c, key); if (RT4() && c.colors && c.type === 'Pick list') d.colors = Object.assign({}, c.colors); return d; };
var TG_EQ = ACT.editQuestion, TG_SAVE = ACT.cqSave, TG_AGAIN = ACT.cqPvAgain;
ACTS({
  editQuestion: function (el) { TG_EQ(el); var T = curT(), c = S.cq; if (RT4() && c && c.edit && T) { var d = colDef(T, c.edit); c.colors = {}; (d.options || []).forEach(function (o) { c.colors[o] = tgColor(T, c.edit, o); }); render(); var q = $('#cq-q'); if (q) q.focus(); } },
  cqSave: function () { var c = S.cq, T = curT(), k = c && c.edit, cols = c && c.colors; TG_SAVE(); if (RT4() && T && k && cols && T.custom[k]) T.custom[k].colors = Object.assign({}, cols); else if (RT4() && T && k && cols) { T.custom[k] = Object.assign({}, colDef(T, k), { colors: Object.assign({}, cols) }); } render(); },
  cqPvAgain: function () { var c = S.cq, T = curT(), k = c && c.edit, cols = c && c.colors; TG_AGAIN(); if (RT4() && T && k && cols && T.custom[k]) { T.custom[k].colors = Object.assign({}, cols); render(); } }
});
/* an answer the re-run changed explains itself with its own reasoning, not the clause-by-clause story of the old answer */
var RR_WHY = cdWhy;
cdWhy = function (T, id, key, cell) {
  if (!RT4() || !cell || !cell.rrTwisted || !cell.why || cell.newer) return RR_WHY(T, id, key, cell);
  return '<div class="cd-lr"><span class="cellc-l">Reasoning</span></div><p class="cellc-why cx-why">' + esc(String(cell.why).replace(/\s*\[1\]/g, '')) + '</p>';
};
