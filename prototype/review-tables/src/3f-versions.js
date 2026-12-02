/* ================================================================
   Three versions of what happens right after a review table is made,
   switched from the prototype bar. Each table keeps the version it
   was made with.
   1 Chat suggestions: no columns; suggestions in the chat add them.
   2 Suggested columns: two or three columns wait in the empty table
     to be added, edited or removed; after that, columns are added
     straight away from the table or the chat.
   3 Columns from your request: what was asked is added straight
     away, with more suggestions in the chat; nothing asked, no columns.
 ================================================================ */
var VERSIONS = [null, 'Chat suggestions', 'Suggested columns', 'Columns from request'];
/* each prototype page is built with its version fixed (FIXED_VER); without one, version 3 */
S.ver = typeof FIXED_VER === 'number' ? FIXED_VER : 3;
function verBar() {
  return '<div class="jr ver" role="group" aria-label="Version">' + [1, 2, 3].map(function (n) {
    return '<button class="pbb" data-act="setVer" data-arg="' + n + '" aria-pressed="' + (S.ver === n) + '" data-tip="' + VERSIONS[n] + '"><b>' + n + '</b>' + VERSIONS[n] + '</button>';
  }).join('') + '</div>';
}
/* in the navigation, above your name: which version new tables follow */
function verRail() {
  return '<div class="rv" role="group" aria-label="Prototype version"><span class="rv-l">Prototype version</span><div class="rv-s">' + [1, 2, 3].map(function (n) {
    return '<button class="rv-b" data-act="setVer" data-arg="' + n + '" aria-pressed="' + (S.ver === n) + '" aria-label="Version ' + n + ': ' + VERSIONS[n] + '" data-tip="' + VERSIONS[n] + '">' + n + '</button>';
  }).join('') + '</div><span class="rv-n">' + VERSIONS[S.ver] + '</span></div>';
}
ACTS({
  setVer: function (el) {
    var n = +el.dataset.arg; if (n === S.ver) return; S.ver = n;
    try { localStorage.setItem('rt-ver', String(n)); } catch (e) {}
    render(); toast('Version ' + n + ': ' + VERSIONS[n].toLowerCase() + '. It applies to the next review table you make.');
  }
});

/* the questions a request suggests, for the chat */
var KEY_Q = { cpty: 'Who is the counterparty?', ren: 'When do they end or renew?', notice: 'When do they renew?', dead: 'When do they renew?', auto: 'Do they renew automatically?', cap: 'What is the liability cap?', tfc: 'Can we end them early?', law: 'Which law governs them?', assign: 'Can they be assigned?', pay: 'What are the payment terms?', coc: 'What happens on a change of control?', consent: 'What happens on a change of control?', value: 'What are the annual fees?', parties: 'Who are the parties?', sla: 'Do they have service levels?', ins: 'How much insurance is required?', audit: 'What audit rights do we have?' };
function requestQs(q, ids) {
  var out = [], plan = q ? colPlan(q) : null;
  /* never your own words back (10 Nov): the request becomes the short question for each column it needs */
  if (plan) plan.keys.forEach(function (k) { if (KEY_Q[k]) out.push(KEY_Q[k]); });
  startersFor(ids).concat(SUG_POOL).forEach(function (x) { out.push(x); });
  var seen = [];
  var mine = (q || '').trim().toLowerCase();
  return out.filter(function (x, i) { if (x.trim().toLowerCase() === mine) return false; if (out.indexOf(x) !== i) return false; var k = colsForQuestion(x)[0] || x; if (seen.indexOf(k) >= 0) return false; seen.push(k); return true; }).slice(0, 3);
}
/* the columns version 2 suggests: the request's own, topped up to three, or three that suit the documents */
function sugKeysFor(q, ids) {
  var plan = q ? colPlan(q) : null, keys = plan ? plan.keys.slice() : [], defs = {};
  if (plan && plan.custom) Object.keys(plan.custom).forEach(function (k) { defs[k] = Object.assign({}, plan.custom[k], COLDEF[k] ? { edited: true } : {}); });
  /* topped up from the questions that suit these documents; one with no library column becomes a column of its own (confidentiality for NDAs) */
  if (keys.length < 2 || !plan) startersFor(ids).forEach(function (x) {
    if (keys.length >= 3) return;
    var k = colsForQuestion(x)[0];
    if (k) { if (keys.indexOf(k) < 0) keys.push(k); return; }
    var cp = colPlan(x), ck = cp.keys[0]; if (cp.custom && cp.custom[ck]) { keys.push(ck); defs[ck] = Object.assign({}, cp.custom[ck]); }
  });
  keys.forEach(function (k) { if (!defs[k]) defs[k] = Object.assign({}, COLDEF[k]); });
  /* everything the request asked for stays, even past three */
  return { keys: keys.slice(0, Math.max(3, plan ? plan.keys.length : 0)), defs: defs, req: plan ? plan.keys.slice() : [] };
}

/* what the chat and the table do once the table exists */
function firstColumns(C, T, q, ids) {
  T.ver = S.ver;
  /* a draft is an instruction in every version: read what it needs, then write it */
  if (q && isDraft(q)) { planFor(C, T, q, { direct: true, first: true }).run(); return; }
  var ready = 'Your review table is ready, with one row per document.';
  if (T.ver === 1) {
    if (q) C.msgs.push({ k: 'c', paras: [ready + ' I haven’t added any columns yet. Pick a suggestion below, based on your request, and I’ll add it as a column.'], tip: true, sugs: requestQs(q, ids) });
    else C.msgs.push({ k: 'c', paras: [ready + ' Ask a question and I’ll add it as a column, answered for every document.'], tip: true, sugs: startersFor(ids) });
    return;
  }
  if (T.ver === 2) {
    var s = sugKeysFor(q, ids); T.sug = s.keys; T.sugDefs = s.defs; T.sugQ = q || ''; T.sugReq = s.req;
    T.sugAdded = [];
    C.msgs.push({ k: 'c', sugOf: T.id });
    return;
  }
  if (q) planFor(C, T, q, { direct: true, first: true }).run();
  else C.msgs.push({ k: 'c', paras: [ready + ' Ask a question and I’ll add it as a column, answered for every document.'], tip: true, sugs: startersFor(ids) });
}

/* ---------- version 2: suggested columns in the table ---------- */
/* the chat line about the suggestions, drawn from what is left of them, so it follows every add, edit and remove */
function sugLine(m) {
  var T = getT(m.sugOf); if (!T) return '';
  var left = T.sug || [], n = left.length, done = (T.sugAdded || []).filter(function (k) { return T.cols.indexOf(k) >= 0; });
  var b = function (ks) { return listNames(ks.map(function (k) { return '<b>' + esc(T.sugDefs[k] ? T.sugDefs[k].name : colName(T, k)) + '</b>'; })); };
  var it = n === 1 ? 'it' : 'them';
  var fromReq = left.filter(function (k) { return (T.sugReq || []).indexOf(k) >= 0; }), extra = left.filter(function (k) { return fromReq.indexOf(k) < 0; });
  var why = T.sugQ && fromReq.length ? b(fromReq) + ' from your request' + (extra.length ? ', and ' + b(extra) + ', which suit' + (extra.length === 1 ? 's' : '') + ' these documents' : '') : b(left) + ', which suit' + (n === 1 ? 's' : '') + ' these documents';
  if (n) return (done.length ? 'Added ' + b(done) + '. ' + (n === 1 ? 'One suggestion is' : n + ' suggestions are') + ' still waiting: ' + b(left) : 'I’ve suggested ' + why) + '. Add ' + it + ' to start reading, or edit or remove ' + it + ' first.';
  if (done.length) return 'Added ' + b(done) + ' to the table. Ask a question to add another column.';
  return 'The suggested columns were removed. Ask a question and I’ll add it as a column, answered for every document.';
}
function sugDef(T, k) { return T.sugDefs[k]; }
function sugCustom(T, keys) {
  var c = null;
  keys.forEach(function (k) { var d = T.sugDefs[k]; if (/^x/.test(k) || d.edited) { c = c || {}; c[k] = Object.assign({}, COLDEF[k] || {}, d); delete c[k].edited; } });
  return c;
}
function sugHead(T) {
  return (T.sug || []).map(function (k) {
    var d = sugDef(T, k);
    return '<th class="th-sg" scope="col"><div class="sgw">' + colTypeIco(d) + '<span class="nm" title="' + esc(d.name + ': ' + d.q) + '">' + esc(d.name) + '</span><span class="sg-acts">'
      + '<span class="sg-more"><button class="ib" data-act="sugEdit" data-arg="' + k + '" aria-label="Edit ' + esc(d.name) + '" data-tip="Edit">' + I('pencil', 'ico-12') + '</button>'
      + '<button class="ib" data-act="sugDel" data-arg="' + k + '" aria-label="Remove ' + esc(d.name) + '" data-tip="Remove">' + I('x', 'ico-12') + '</button></span>'
      + '<button class="sg-add" data-act="sugAdd" data-arg="' + k + '" aria-label="Add ' + esc(d.name) + '" data-tip="Add and read">+ Add</button></span></div></th>';
  }).join('');
}
function sugCells(T) { return (T.sug || []).map(function () { return '<td class="sgc" aria-hidden="true"></td>'; }).join(''); }
function sugBar(T) {
  var n = (T.sug || []).length; if (!n) return '';
  var names = T.sug.map(function (k) { return sugDef(T, k).name; }).join(', ');
  return '<div class="sgbar" role="region" aria-label="Suggested columns"><span class="sg-t">' + (T.sugQ ? 'Suggested from your request: ' : 'Suggested for these documents: ') + esc(names) + '</span><span class="grow"></span>'
    + '<button class="btn btn-sm btn-g" data-act="sugDismiss">Dismiss</button><button class="btn btn-sm btn-p" data-act="sugAll">Add ' + (n === 1 ? 'column' : 'all') + '</button></div>';
}
function sugEditHtml() {
  var T = curT(), k = S.menu && S.menu.data, d = T && T.sugDefs[k]; if (!d) return '';
  return '<div class="sge"><div class="sge-h">Edit suggested column</div>'
    + '<label for="sge-n">Label</label><input class="inp" id="sge-n" value="' + esc(d.name) + '" autocomplete="off">'
    + '<label for="sge-q">Prompt</label><textarea class="inp" id="sge-q" rows="3">' + esc(d.q) + '</textarea>'
    + '<label for="sge-t">Answer type</label>' + typeSel('sge-t', d.type, '')
    + '<div class="sge-f"><button class="btn btn-sm" data-act="sugCancel">Cancel</button><button class="btn btn-sm btn-p" data-act="sugSave" data-arg="' + k + '">Save</button></div></div>';
}
ACTS({
  sugAdd: function (el) {
    var T = curT(), k = el.dataset.arg, C = getC(T.chatId); T.sug = T.sug.filter(function (x) { return x !== k; }); (T.sugAdded = T.sugAdded || []).push(k);
    addAndAnswer(C, T, '', [k], sugCustom(T, [k]), {}); S.scrollChat = true; render();
  },
  sugAll: function () {
    var T = curT(), keys = T.sug.slice(), C = getC(T.chatId); T.sug = []; T.sugAdded = (T.sugAdded || []).concat(keys);
    addAndAnswer(C, T, T.sugQ, keys, sugCustom(T, keys), {}); S.scrollChat = true; render();
  },
  sugDel: function (el) {
    var T = curT(), k = el.dataset.arg, i = T.sug.indexOf(k); T.sug.splice(i, 1); render();
    toast(sugDef(T, k).name + ' removed.', function () { T.sug.splice(i, 0, k); });
  },
  sugDismiss: function () { var T = curT(), was = T.sug.slice(); T.sug = []; render(); toast('Suggestions dismissed.', function () { T.sug = was; }); },
  sugEdit: function (el) { openMenu(el.closest('th') || el, sugEditHtml, 'sge', el.dataset.arg, { w: 320, h: 300, noFocus: true }); var n = $('#sge-n'); if (n) { n.focus(); n.select(); } },
  sugCancel: function () { S.menu = null; render(); },
  sugSave: function (el) {
    var T = curT(), d = T.sugDefs[el.dataset.arg], n = $('#sge-n').value.trim(), q = $('#sge-q').value.trim();
    if (n) d.name = n; if (q) d.q = q; d.type = $('#sge-t').value; d.edited = true;
    S.menu = null; render(); toast('Suggestion updated.');
  }
});
