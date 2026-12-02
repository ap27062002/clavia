
/* ---------- Board 4 + shareable only (window.PRESET_DEMO): Add template, Add column (write it | generate), Comments | History pane ---------- */
function RT4() { return !!window.PRESET_DEMO; }

/* 1 · "Add template" beside "+ Add column": tick whole templates; the chevron only shows what is inside */
S.tq = null;
function tqHtml() {
  var t = S.tq, T = curT(); if (!t || !T) return '';
  var q = t.q.trim().toLowerCase(), list = COLSETS.filter(function (s) { return setUsable(s) && (!q || s.name.toLowerCase().indexOf(q) >= 0); });
  var n = Object.keys(t.on).filter(function (k) { return t.on[k]; }).length;
  var h = '<div class="ncp tq" data-stop role="dialog" aria-label="Add template"><div class="ncp-h"><b>Add template</b><button class="ib" data-act="tqClose" aria-label="Close" data-tip="Close">' + I('x', 'ico-14') + '</button></div>'
    + '<label class="tq-s">' + I('search', 'ico-14') + '<input id="tq-q" placeholder="Search templates" value="' + esc(t.q) + '" data-in="tqQ" autocomplete="off"></label><div class="tq-l">';
  list.forEach(function (s) {
    var done = !!(T.tplAdded && T.tplAdded[s.id]), on = done || !!t.on[s.id], open = !!t.open[s.id];
    h += '<div class="tq-i' + (on ? ' on' : '') + (done ? ' tq-done' : '') + '"><div class="tq-hd"><button class="tq-pick" role="checkbox" aria-checked="' + on + '"' + (done ? ' disabled aria-disabled="true" data-tip="Already added to this table"' : ' data-act="tqTick" data-arg="' + s.id + '"') + '><span class="cm-ck" aria-hidden="true">' + (on ? I('check', 'ico-12') : '') + '</span><span class="tq-t"><b>' + esc(s.name) + '</b><span>' + pl(s.cols.length, 'column') + (done ? ' · Added' : '') + '</span></span></button>'
      + '<button class="ib tq-chev' + (open ? ' tq-open' : '') + '" data-act="tqOpen" data-arg="' + s.id + '" aria-expanded="' + open + '" aria-label="Show the columns in ' + esc(s.name) + '" data-tip="' + (open ? 'Hide columns' : 'Show columns') + '">' + I('chevD', 'ico-14') + '</button></div>';
    if (open) h += '<ul class="tq-cols">' + s.cols.map(function (k) { var d = colDef(T, k); return '<li>' + I(TYPE_ICO[d.type] || 'tyText', 'ico-14') + '<span>' + esc(d.name) + '</span></li>'; }).join('') + '</ul>';
    h += '</div>';
  });
  if (!list.length) h += '<p class="mf-e">No template matches “' + esc(t.q.trim()) + '”.</p>';
  return h + '</div><div class="ncp-f"><span class="grow"></span><button class="btn btn-sm" data-act="tqClose">Cancel</button><button class="btn btn-sm btn-p" data-act="tqAdd"' + (n ? '' : ' disabled') + '>' + (n ? 'Add ' + pl(n, 'template') : 'Add') + '</button></div></div>';
}
INPUT.tqQ = function (el) { S.tq.q = el.value; var p = el.selectionStart; render(); var i = $('#tq-q'); if (i) { i.focus(); i.setSelectionRange(p, p); } };
ACTS({
  addTplQuick: function () { var T = curT(); if (S.cq) { cqDrop(T); S.cq = null; } S.menu = null; S.pop = false; S.tq = { q: '', on: {}, open: {} }; render(); var i = $('#tq-q'); if (i) i.focus(); },
  tqClose: function () { S.tq = null; render(); },
  tqTick: function (el) { var k = el.dataset.arg; S.tq.on[k] = !S.tq.on[k]; render(); },
  tqOpen: function (el) { var k = el.dataset.arg; S.tq.open[k] = !S.tq.open[k]; render(); },
  tqAdd: function () {
    var T = curT(), keys = [], sets = COLSETS.filter(function (s) { return S.tq.on[s.id] && !(T.tplAdded && T.tplAdded[s.id]); }); T.tplAdded = T.tplAdded || {}; sets.forEach(function (s) { T.tplAdded[s.id] = true; });
    sets.forEach(function (s) { s.used++; s.cols.forEach(function (k) { if (T.cols.indexOf(k) < 0 && keys.indexOf(k) < 0) keys.push(k); }); });
    S.tq = null; if (keys.length) addColumns(T, keys); render();
    toast(sets.length === 1 ? 'Added “' + sets[0].name + '”' : 'Added ' + pl(sets.length, 'template'));
  }
});
/* the template card opens as a menu under its toolbar button; every control keeps the menu open */
var TQ_HTML0 = tqHtml;
tqHtml = function () { return TQ_HTML0().replace(/<button /g, '<button data-keep-menu="1" ').replace('<div class="ncp tq"', '<div class="ncp tq tq-menu"'); };
ACT.tqMenu = function (el) { S.tq = { q: '', on: {}, open: {} }; openMenu(el, tqHtml, 'tq', null, { w: 360, h: 470, cls: 'mfm tqm', noFocus: true }); var i = $('#tq-q'); if (i) i.focus(); };
var TQ_CLOSE = ACT.tqClose; ACT.tqClose = function () { S.tq = null; S.menu = null; render(); };
var TQ_ADD = ACT.tqAdd; ACT.tqAdd = function () { S.menu = null; TQ_ADD(); };
var TQ_RT = renderTable;
renderTable = function (T) {
  var h = TQ_RT(T); if (!RT4() || !T) return h;
  return h.replace(/(<button class="btn btn-sm tb-b[^"]*" data-act="colMgrMenu"[^]*?<\/button>)/, '$1<button class="btn btn-sm tb-b" data-act="tqMenu" aria-haspopup="menu" aria-label="Add template" data-tip="Add template">' + I('layers') + '<span class="lbl">Add template</span></button>');
};

/* 2 · The toolbar's Add columns builder: two tabs (Generate with Clavia | Write it yourself) over one list of the columns to add.
   Each column shows its whole prompt; Clavia's are tagged Clavia, yours are tagged You; the pencil opens it to edit in place. */
function rt4Item(o) {
  var d = o.d, ed = S.cols.rtEdit === o.id, tag = o.kind === 'ai' ? '<span class="rt4-tag ai">' + I('sparkle', 'ico-12') + 'Clavia</span>' : o.kind === 'fld' ? '<span class="rt4-tag">Field</span>' : '<span class="rt4-tag you">' + I('pencil', 'ico-12') + 'You</span>';
  var acts = (o.kind !== 'fld' ? '<button class="ib" data-act="rtEdit" data-arg="' + (ed ? '' : o.id) + '" aria-label="' + (ed ? 'Done' : 'Edit') + '" data-tip="' + (ed ? 'Done' : 'Edit') + '">' + (ed ? '<span class="rt4-done">Done</span>' : I('pencil', 'ico-14')) + '</button>' : '')
    + '<button class="ib" data-act="' + o.del + '" data-arg="' + o.delArg + '" aria-label="Remove" data-tip="Remove">' + I('trash', 'ico-14') + '</button>';
  var h = '<div class="rt4-i' + (ed ? ' is-ed' : '') + '"><span class="rt4-ty" aria-hidden="true">' + I(TYPE_ICO[d.type] || 'tyText', 'ico-14') + '</span>'
    + '<div class="rt4-main"><div class="rt4-nm"><b>' + esc(d.name || autoName(d.q) || 'Untitled column') + '</b>' + tag + '</div>';
  if (!ed) h += '<p class="rt4-q">' + esc(d.q || '') + '</p>' + (d.type === 'Pick list' && d.options && d.options.length ? '<p class="rt4-o">Options: ' + d.options.map(esc).join(', ') + '</p>' : '');
  else h += '<div class="rt4-ed"><div class="rt4-row"><div><label class="fl">Column name</label>' + o.name + '</div><div><label class="fl">Answer type</label>' + o.type + '</div></div>'
    + (d.type === 'Pick list' ? '<label class="fl">Options</label>' + o.opts : '') + '<label class="fl">Prompt</label>' + o.q + '</div>';
  return h + '</div><div class="rt4-side">' + (ed ? '' : '<span class="rt4-tl">' + esc(d.type) + '</span>') + '<span class="rt4-acts">' + acts + '</span></div></div>';
}
var RT4_VIEW0 = addColsView;
addColsView = function () {
  var c = S.cols; if (!RT4() || c.o.mode === 'proposal') return RT4_VIEW0();
  var tab = c.rtTab || 'gen', fresh = c.work.filter(function (k) { return c.orig.indexOf(k) < 0; }), fk = c.fieldKeys || {}, ai = c.aiKeys || {}, wf = c.wf || (c.wf = { name: '', type: 'Free text', q: '', options: [] });
  var h = '<div class="cb am rt4b"><div class="rt4-tabs" role="tablist"><button role="tab" aria-selected="' + (tab === 'gen') + '" data-act="rtTab" data-arg="gen">' + I('sparkle', 'ico-14') + 'Generate with Clavia</button><button role="tab" aria-selected="' + (tab === 'write') + '" data-act="rtTab" data-arg="write">' + I('pencil', 'ico-14') + 'Write it yourself</button></div><div class="rt4-p">';
  if (tab === 'gen') h += '<div class="rt4-comp"><label class="sr" for="cb-desc">Describe what you want to find</label><textarea id="cb-desc" rows="3" data-enter="cbGen" placeholder="Describe what you want to find, e.g. renewal terms and liability caps" data-in="cbDesc">' + esc(c.cbDesc || '') + '</textarea>'
    + '<div class="rt4-cbar"><span class="grow"></span><button class="btn btn-sm btn-p" data-act="cbGen">' + I('sparkle', 'ico-14') + 'Generate</button></div></div>';
  else h += '<div class="rt4-row"><div><label class="fl" for="rt-wf-n">Column name</label><input class="inp" id="rt-wf-n" placeholder="e.g. Liability cap" value="' + esc(wf.name) + '" data-in="rtWfN" autocomplete="off"></div><div><label class="fl" for="rt-wf-t">Answer type</label>' + typeSel('rt-wf-t', wf.type, 'data-change="rtWfT"') + '</div></div>'
    + (wf.type === 'Pick list' ? '<label class="fl">Options</label><div class="cb-ob">' + wf.options.map(function (x, j) { return '<span class="cb-o">' + esc(x) + '<button class="cb-ox" data-act="rtWfOptDel" data-arg="' + j + '" aria-label="Remove option ' + esc(x) + '">' + I('x', 'ico-12') + '</button></span>'; }).join('') + '<input class="cb-oi" id="rt-wf-o" placeholder="' + (wf.options.length ? 'Add option' : 'Type an option, then Enter') + '" data-enter="rtWfOptAdd" autocomplete="off"></div>' : '')
    + '<label class="fl" for="rt-wf-q">Prompt</label><textarea class="inp rt4-in" id="rt-wf-q" rows="3" placeholder="e.g. What is the liability cap, and what does it not cover?" data-in="rtWfQ">' + esc(wf.q) + '</textarea>'
    + '<div class="rt4-f"><span class="grow"></span><button class="btn btn-sm" data-act="rtWfAdd"' + (wf.q.trim() ? '' : ' disabled') + '>' + I('plus', 'ico-12') + 'Add to list</button></div>';
  h += '</div>';
  var items = [];
  fresh.forEach(function (k) { var d = cdef(k); items.push(fk[k] ? { id: 'f:' + k, kind: 'fld', d: d, del: 'colRemoveWork', delArg: k } : { id: 'w:' + k, kind: ai[k] ? 'ai' : 'you', d: d, del: 'colRemoveWork', delArg: k,
    name: '<input class="inp" id="bw-n-' + k + '" value="' + esc(d.name) + '" data-in="bwName" data-k="' + k + '" autocomplete="off">', type: typeSel('bw-t-' + k, d.type, 'data-change="bwType" data-k="' + k + '"'), opts: optChips(d, 'w:' + k),
    q: '<textarea class="inp rt4-in" id="bw-q-' + k + '" rows="3" data-in="bwQ" data-k="' + k + '">' + esc(d.q) + '</textarea>' }); });
  c.rows.forEach(function (d, i) { if (!d.name.trim() && !d.q.trim() && c.rtEdit !== 'r:' + i) return; items.push({ id: 'r:' + i, kind: 'you', d: d, del: 'cbDel', delArg: i,
    name: '<input class="inp" id="cb-n' + i + '" value="' + esc(d.name) + '" placeholder="' + esc(d.q.trim() ? autoName(d.q) : 'e.g. Notice period') + '" data-in="cbName" data-i="' + i + '" autocomplete="off">', type: typeSel('cb-t' + i, d.type, 'data-change="cbType" data-i="' + i + '"'), opts: optChips(d, 'r:' + i),
    q: '<textarea class="inp rt4-in" id="cb-q' + i + '" rows="3" data-in="cbQ" data-i="' + i + '">' + esc(d.q) + '</textarea>' }); });
  if (items.length) h += '<div class="rt4-lh">Columns to add<span>' + items.length + '</span></div><div class="rt4-l">' + items.map(rt4Item).join('') + '</div>';
  return h + '</div>';
};
INPUT.rtWfN = function (el) { S.cols.wf.name = el.value; };
INPUT.rtWfQ = function (el) { S.cols.wf.q = el.value; var b = document.querySelector('[data-act=rtWfAdd]'); if (b) b.disabled = !el.value.trim(); };
CHANGE.rtWfT = function (el) { var w = S.cols.wf; w.type = el.value; if (w.type === 'Pick list' && !w.options.length) w.options = ['Yes', 'No']; render(); };
ACTS({
  rtTab: function (el) { S.cols.rtTab = el.dataset.arg; render(); var f = $(S.cols.rtTab === 'gen' ? '#cb-desc' : '#rt-wf-n'); if (f) f.focus(); },
  rtEdit: function (el) { S.cols.rtEdit = el.dataset.arg || null; render(); },
  rtWfOptAdd: function () { var i = $('#rt-wf-o'), v = i && i.value.trim(), w = S.cols.wf; if (v && w.options.indexOf(v) < 0) w.options.push(v); render(); var j = $('#rt-wf-o'); if (j) j.focus(); },
  rtWfOptDel: function (el) { S.cols.wf.options.splice(+el.dataset.arg, 1); render(); },
  rtWfAdd: function () { var c = S.cols, w = c.wf; if (!w.q.trim()) return; var d = blankDraft(); d.name = w.name.trim() || autoName(w.q); d.q = w.q.trim(); d.type = w.type; if (w.type === 'Pick list') d.options = w.options.slice(); c.rows.push(d); c.wf = { name: '', type: 'Free text', q: '', options: [] }; render(); toast('Added “' + d.name + '” to the list'); }
});


/* 3 · The answer's third pane, opened from the cell card: Comments | History, styled like Clavia's comments pane and Activity timeline */
S.p2 = { f: 'all', open: null };
function p2Kind(e) {
  var w = e.what || '';
  return /needs review/i.test(w) ? 'n' : /unverified|verified/.test(w) ? 'v' : /flag/.test(w) ? 'f' : /changed|edited|restored|set the/.test(w) ? 'e' : /resolved|reopened/.test(w) ? 'r' : /comment|replied/.test(w) ? 'c' : /found|read|re-ran|ran/.test(w) ? 'q' : 'o';
}
var CD_PANEL0 = cdPanel;
cdPanel = function (T) {
  if (!RT4()) return CD_PANEL0(T);
  var p = S.cdp, at = S.doc ? { r: S.doc.r, c: S.doc.c } : S.sel, id = at.r, key = at.c, x = T.cells[id][key], r = DOCS[id], cm = p.kind === 'cm';
  var th = cmThreads(x).filter(function (t) { return !t.gone; }), nOpen = th.filter(function (t) { return !t.res; }).length, nRes = th.length - nOpen;
  var st = x.flag ? '<span class="p3-st2 f">' + I('flag', 'ico-12') + 'Flagged</span>' : x.state === 'v' ? '<span class="p3-st2 v">' + CD_TICKON + 'Verified</span>' : needsRev(T, x) ? '<span class="p3-st2 n">' + nrIcon() + 'Needs review</span>' : '';
  var h = '<aside class="sp cdp p3" aria-label="' + (cm ? 'Comments' : 'History') + '">'
    + '<div class="p3-hd"><div class="p3-doc"><b title="' + esc(r.n) + '">' + esc(r.n) + '</b></div><button class="ib" data-act="cdClose" aria-label="Close" data-tip="Close">' + I('x', 'ico-14') + '</button></div>'
    + '<div class="p3-col">' + colTypeIco(colDef(T, key)) + '<span>' + esc(colName(T, key)) + '</span></div>'
    + '<div class="p3-ans"><div class="p3-al"><span>Answer</span>' + st + '</div><p class="p3-atx' + ((x.ans || '').length > 200 && !S.p2.more ? ' clamp' : '') + '">' + esc(x.ans || 'Not in contract') + '</p>' + ((x.ans || '').length > 200 ? '<button class="p3-more2" data-act="p2More">' + (S.p2.more ? 'Show less' : 'Read more') + '</button>' : '') + '</div>'
    + '<div class="p3-tabs" role="tablist"><button role="tab" aria-selected="' + cm + '" data-act="cdTab" data-arg="cm">Comments' + (th.length ? '<span class="p3-n">' + th.length + '</span>' : '') + '</button><button role="tab" aria-selected="' + !cm + '" data-act="cdTab" data-arg="hist">History</button></div>';
  if (cm) {
    var f = S.p2.f, list = th.filter(function (t) { return f === 'all' || (f === 'open' ? !t.res : !!t.res); });
    h += '<div class="p3-fl">' + [['all', 'All', th.length], ['open', 'Open', nOpen], ['res', 'Resolved', nRes]].map(function (o) { return '<button class="p3-f' + (f === o[0] ? ' on' : '') + '" data-act="p2F" data-arg="' + o[0] + '">' + o[1] + ' <span>' + o[2] + '</span></button>'; }).join('') + '</div><div class="p3-list">';
    if (!th.length) h += '<div class="p3-empty"><span class="p3-ei">' + I('msg', 'ico-16') + '</span><b>No comments yet</b><p>Ask a question or leave a note about this answer.</p></div>';
    else if (!list.length) h += '<p class="p3-none">Nothing ' + (f === 'open' ? 'open' : 'resolved') + '.</p>';
    list.forEach(function (t) {
      var on = S.p2.open === t.id, arg = id + '|' + key + '|' + t.id, reps = t.replies || [];
      h += '<div class="p3-card' + (on ? ' is-on' : '') + (t.res ? ' is-res' : '') + (S.p2.hit === t.id ? ' is-hit' : '') + '" id="p3t-' + t.id + '"' + (on ? '' : ' data-act="p2Open" data-arg="' + t.id + '"') + '>'
        + '<div class="p3-top">' + av(t.who, 'p3-av') + '<div class="p3-mh"><b>' + esc(cxWho(t.who)) + '</b><span>' + esc(cxWhen(t.when)) + '</span></div><span class="grow"></span>'
        + (t.res ? '<button class="p3-st is-res" data-act="cxReopen" data-arg="' + arg + '" data-tip="Resolved by ' + esc(cxWho(t.res)) + ' · click to reopen" aria-label="Reopen">' + I('check', 'ico-12') + '</button>' : '<button class="p3-st" data-act="cxResolve" data-arg="' + arg + '" data-tip="Resolve" aria-label="Resolve">' + I('check', 'ico-12') + '</button>') + '</div>'
        + '<div class="p3-t">' + cxMn(t.t) + '</div>';
      if (!on) { if (reps.length) h += '<div class="p3-more">' + pl(reps.length, 'reply', 'replies') + '</div>'; }
      else h += (reps.length ? '<div class="p3-thread">' + reps.map(function (m, ri) { return '<div class="p3-msg' + (S.p2.hit === t.id + ':' + ri ? ' is-hit' : '') + '" id="p3r-' + t.id + '-' + ri + '">' + av(m.who, 'p3-av sm') + '<div><div class="p3-mh"><b>' + esc(cxWho(m.who)) + '</b><span>' + esc(cxWhen(m.when)) + '</span></div><div class="p3-mt">' + cxMn(m.t) + '</div></div></div>'; }).join('') + '</div>' : '')
        + '<div class="p3-rep">' + cxComposer('cr-' + id + '-' + key + '-' + t.id, false).replace('placeholder="Add a comment"', 'placeholder="@mention or reply"') + '</div>';
      h += '</div>';
    });
    h += '</div><div class="p3-new">' + cxComposer('cx-' + id + '-' + key, false) + '</div>';
  } else {
    /* one line per event, as Intake's Activity tab: face, name, what happened; grouped under the day; times on hover */
    var L = x.hist.slice().reverse(), rows = '', day = null, open = false, hxLastT = null;
    L.forEach(function (e) {
      var parts = String(e.when || '').split(', '), d = activityDay(parts[0]);
      d = hxDate(parts[0]) || d;
      if (d !== day) { if (open) rows += '</div>'; rows += '<div class="hx-day">' + esc(d) + '</div><div class="hx-list">'; day = d; open = true; }
      var pid = Object.keys(PEOPLE).find(function (q) { return PEOPLE[q].name === e.who; }), me = pid === S.viewer, cl = e.who === 'Clavia';
      var face = cl ? '<span class="hx-av hx-cl">' + cxFace('Clavia').replace(/^<span class="av[^"]*"[^>]*>|<\/span>$/g, '') + '</span>' : '<span class="hx-av">' + esc((PEOPLE[pid] ? PEOPLE[pid].ini : (e.who || '?').split(' ').map(function (w) { return w[0]; }).join('').slice(0, 2))) + '</span>';
      var w = e.what || '', said;
      if (w === 'found the answer') said = 'found the answer' + (x.src && x.src.cl ? ' in <button class="hx-ref" data-act="cdSrcGo" data-arg="0">' + esc(x.src.cl.toLowerCase()) + '</button>' : '');
      else if (/changed the answer/.test(w)) { var m = /to “(.*)”/.exec(w); said = 'changed the answer' + (m ? ' to <b class="hx-val">' + esc(m[1]) + '</b>' : ''); }
      else if (w === 'commented' || w === 'replied') {
        var th = cmThreads(x), tgt = null;
        th.forEach(function (t) { if (tgt) return; if (w === 'commented' && t.t === e.body) tgt = t.id; (t.replies || []).forEach(function (r, ri) { if (!tgt && w === 'replied' && r.t === e.body) tgt = t.id + ':' + ri; }); });
        said = tgt ? '<button class="hx-ref" data-act="hxGo" data-arg="' + tgt + '" data-tip="' + esc(e.body || '') + '">' + w + '</button>' : esc(w);
      }
      else said = hxSay(e, x);
      var tm = parts[1] || '', showT = tm && (d + tm) !== hxLastT; hxLastT = d + tm;
      rows += '<div class="hx-row">' + face + '<div class="hx-t"><b>' + esc(me ? 'You' : e.who) + '</b> ' + said + '</div><span class="hx-time">' + (showT ? esc(tm) : '') + '</span></div>';
    });
    if (open) rows += '<div class="hx-row hx-start"><span class="hx-dot" aria-hidden="true"></span><div class="hx-t">Column added to the table</div><span class="hx-time"></span></div></div>';
    h += '<div class="p3-list p3-hist hx">' + (rows || '<p class="p3-none">Nothing here yet.</p>') + '</div>';
  }
  return h + '</aside>';
};
ACTS({
  p2F: function (el) { S.p2.f = el.dataset.arg; render(); },
  p2More: function () { S.p2.more = !S.p2.more; render(); },
  p2Open: function (el) { S.p2.open = el.dataset.arg; render(); }
});

/* Generate always adds what it finds, even if the table already asks the same question; small typos are forgiven */
var RT4_VOCAB = ['renewal', 'renew', 'terms', 'term', 'liability', 'notice', 'termination', 'terminate', 'governing', 'payment', 'assignment', 'confidentiality', 'insurance', 'indemnity', 'audit', 'control', 'deadline', 'period', 'value', 'fees', 'exclusivity', 'warranty', 'warranties', 'jurisdiction', 'subcontract', 'transfer', 'breach', 'consent'];
function rt4Lev(a, b) { var m = [], i, j; for (i = 0; i <= a.length; i++) m[i] = [i]; for (j = 1; j <= b.length; j++) m[0][j] = j; for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++) m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return m[a.length][b.length]; }
function rt4Fix(t) { return t.replace(/[A-Za-z]{4,}/g, function (w) { var l = w.toLowerCase(); if (RT4_VOCAB.indexOf(l) >= 0) return w; var best = null, bd = 3; RT4_VOCAB.forEach(function (v) { var d = rt4Lev(l, v); if (d < bd && Math.abs(v.length - l.length) <= 2) { bd = d; best = v; } }); return best && bd <= 2 ? best : w; }); }
var RT4_GEN0 = ACT.cbGen;
ACT.cbGen = function (el) {
  var c = S.cols; if (!RT4() || !c || c.o.mode === 'proposal') return RT4_GEN0(el);
  var t = (c.cbDesc || '').trim(); if (t.length < 3) { var x = $('#cb-desc'); if (x) x.focus(); return; }
  var found = draftColumns(rt4Fix(t)).filter(function (k) { return COLDEF[k] && !COLDEF[k].playbook; });
  if (!found.length) { toast('I couldn’t find anything to look for in that. Name what to find, such as notice period or governing law.'); return; }
  c.aiKeys = c.aiKeys || {}; c.custom = c.custom || {};
  found.forEach(function (k) {
    var d = COLDEF[k], key = k;
    if (inTable(k) || c.work.indexOf(k) >= 0) { key = 'x' + (uidN++); c.custom[key] = Object.assign({}, d, { reads: d.reads || readsFor(d.q), gen: d.gen || genFor(k, d.q + ' ' + d.name), options: d.options ? d.options.slice() : d.options }); }
    if (c.work.indexOf(key) < 0) c.work.push(key); if (c.off) delete c.off[key]; c.aiKeys[key] = true;
  });
  c.cbDesc = ''; render(); toast(pl(found.length, 'column') + ' added to the list. Remove any you don’t want.');
};

/* the day heading reads as a full date, as Intake's Activity does: Monday 26 October */
function hxDate(label) {
  var m = /^(\d{1,2}) ([A-Za-z]+)/.exec(label || ''); if (!m) return '';
  var mi = MONTHS.map(function (z) { return z.slice(0, 3); }).indexOf(m[2].slice(0, 3)); if (mi < 0) return '';
  var dt = D(2026, mi + 1, +m[1]); return WEEKDAYS[dt.getUTCDay()] + ' ' + dt.getUTCDate() + ' ' + MONTHS_LONG[mi];
}
ACTS({ cdSrcGo: function () { var at = S.doc ? { r: S.doc.r, c: S.doc.c } : S.sel; if (!at) return; S.cdp = null; if (S.panel === 'cdp') S.panel = false; S.pop = false; openDocAt(at.r, at.c); } });

/* a history line's "commented" or "replied" opens the Comments tab at that comment or reply, and marks it for a moment */
ACTS({ hxGo: function (el) {
  var a = el.dataset.arg, tid = a.split(':')[0];
  S.cdp.kind = 'cm'; S.p2.f = 'all'; S.p2.open = tid; S.p2.hit = a; render();
  var t = document.getElementById(a.indexOf(':') > 0 ? 'p3r-' + tid + '-' + a.split(':')[1] : 'p3t-' + tid); if (t) t.scrollIntoView({ block: 'center', behavior: 'smooth' });
  setTimeout(function () { if (S.p2.hit === a) { S.p2.hit = null; render(); } }, 1800);
} });

/* every other event as one short line: the value in bold, any reason or longer detail in the tooltip */
function hxSay(e, x) {
  var w = String(e.what || ''), m, tip = function (txt, full) { return full && full !== txt ? '<span class="hx-more" data-tip="' + esc(full) + '">' + txt + '</span>' : txt; };
  if ((m = /^changed it to (.+?)( and verified it)?$/.exec(w))) return 'changed the answer to <b class="hx-val">' + esc(m[1]) + '</b>' + (m[2] ? ' and verified it' : '');
  if (/^verified it$/.test(w)) return 'verified the answer';
  if (/^removed the verification$/.test(w)) return 'removed the verification';
  if ((m = /^flagged it(?:: (.+))?$/.exec(w))) return tip('flagged the answer', m[1] ? 'Reason: ' + m[1] : '');
  if (/^removed the flag$/.test(w)) return 'removed the flag';
  if ((m = /^marked it Needs review(?:: (.+))?$/.exec(w))) return tip('marked it <b class="hx-val">Needs review</b>', m[1] || '');
  if (/^marked it Not in contract/.test(w)) return 'marked it <b class="hx-val">Not in contract</b>';
  if ((m = /^re-ran and now reads “(.+?)”/.exec(w))) return tip('re-ran it: now reads <b class="hx-val">' + esc(m[1]) + '</b>', w);
  if (/^re-ran: same answer/.test(w)) return tip('re-ran it: same answer', w);
  if (/^re-ran with a new question/.test(w)) return tip('re-ran it with a new question', w);
  if ((m = /^(?:used the new reading|chose|kept the verified answer) “?(.+?)”?\.?$/.exec(w))) return 'chose <b class="hx-val">' + esc(m[1]) + '</b>';
  if ((m = /^restored (.+)$/.exec(w))) return 'restored <b class="hx-val">' + esc(m[1].replace(/^Clavia’s answer$/, 'Clavia’s answer')) + '</b>';
  if ((m = /^assigned the row to (.+)$/.exec(w))) return 'assigned the row to <b class="hx-val">' + esc(m[1]) + '</b>';
  var t = cxWhat(e, x), i = t.indexOf('. ');
  return i > 0 ? tip(esc(t.slice(0, i)), t) : esc(t);
}
