/* ---------- comments and history on each answer (artboards 1–3; the Cell view board has its own) ----------
   The cell card: a comment icon with the open count opens a comment box at its foot; Verify, or Verified with
   Unverify, sits in one place on the right. The document panel: an open answer has Reasoning · Comments ·
   History along its foot. Comments read like the request page's document comments (a card per thread, replies
   inside, Resolve); the box and History read like its Activity tab. */
function cmThreads(cell) { var a = cell.comments || (cell.comments = []); a.forEach(function (t) { if (!t.replies) t.replies = []; if (!t.id) t.id = 'c' + (uidN++); }); return a; }
function cmOpen(cell) { return cell ? cmThreads(cell).filter(function (t) { return !t.res && !t.gone; }).length : 0; }
function cxPeople() { return DIRECTORY.filter(function (d) { return d.kind === 'person'; }); }
function cxName(id) { var d = DIRECTORY.find(function (x) { return x.id === id; }); return d ? d.name : PEOPLE[id] ? PEOPLE[id].name : id; }
function cxMn(t) { var names = cxPeople().map(function (d) { return d.name; }); return esc(t).replace(/@([A-Z][a-z]+ [A-Z][a-z]+)/g, function (m, n) { return names.indexOf(n) >= 0 ? '<span class="cx-at">@' + n + '</span>' : m; }); }
function cxHas(T, id) { return id === T.owner || T.shares.some(function (s) { return s.who === id; }); }
function cxFace(who) { return who === 'Clavia' ? '<span class="av cx-q"><svg viewBox="0 0 48 48" aria-hidden="true"><use href="#q-paper"/></svg></span>' : av(who); }

/* the card */
function cxCardBtn(cell) {
  var n = cmOpen(cell), on = S.cmBox && S.sel && S.cmBox.r === S.sel.r && S.cmBox.c === S.sel.c;
  return '<button class="cv-fb cx-cbtn' + (on ? ' is-open' : '') + '" data-act="cmBox" aria-expanded="' + !!on + '">' + I('msg', 'ico-14') + 'Add comment</button>';
}
/* the reasoning, numbered, then Source / Sources: a row per clause, grouped by document; a row opens its words in place
   (a single source opens by itself), the arrow opens the document there; more than three show three and "N more" */
function cxSrcState(id, key) { var k = id + '|' + key; if (!S.xs || S.xs.k !== k) S.xs = { k: k, open: null, all: false }; return S.xs; }
function cxSrcList(T, id, key, srcs, where) {
  var st = cxSrcState(id, key), one = srcs.length === 1, shown = st.all ? srcs : srcs.slice(0, 3), docs = [], h = '<div class="xs' + (where === 'doc' ? ' xs-plain' : '') + '">';
  var act = where === 'doc' ? (S.doc.pid || ((T.cells[id][key] || {}).src || {}).pid || (srcs[0] || {}).pid) : null;
  shown.forEach(function (s, i) {
    if (where === 'card' && docs.indexOf(s.doc) < 0) { docs.push(s.doc); h += '<div class="xs-doc">' + fileIco(DOCS[s.doc]) + '<span title="' + esc(DOCS[s.doc].file || DOCS[s.doc].n) + '">' + esc(DOCS[s.doc].n) + '</span></div>'; }
    var open = where === 'card' && (st.open === i || (one && st.open !== -1)), on = where === 'doc' ? s.pid === act : open;
    h += '<div class="xs-row' + (on ? ' on' : '') + '" role="button" tabindex="0" data-act="' + (where === 'card' ? 'xsRow' : 'cvSrc') + '" data-arg="' + i + '"' + (where === 'card' ? ' aria-expanded="' + open + '"' : '') + '><span class="xs-n">' + (i + 1) + '</span><span class="xs-c"><b>' + esc(s.pid) + '</b> ' + esc(s.h || '') + '</span><span class="xs-p">p. ' + s.page + '</span>'
      + (where === 'card' ? I('chevD', 'xs-chev') + '<button class="xs-go" data-act="cvSrc" data-arg="' + i + '" aria-label="Open ' + esc(s.pid) + ' in the document" data-tip="Open in the document">' + I('ext') + '</button>' : '') + '</div>';
    if (open) h += '<div class="xs-q">' + esc(s.t) + '</div>';
  });
  if (srcs.length > shown.length) h += '<button class="xs-more" data-act="xsAll">' + pl(srcs.length - shown.length, 'more source') + '</button>';
  return h + '</div>';
}
function cxWhySrc(T, id, key, cell, r, pr) {
  var h = '', srcs = cvSources(T, id, key);
  if (cell.state === 'tc') { var tc = (shownWhy(T, r, key) + ' ' + (cell.why || '')).trim(); if (tc) h += '<div class="cellc-l">Reasoning</div><p class="cellc-why">' + esc(tc.replace(/\s*\[1\]/g, '')) + '</p>'; }
  else if (cell.state !== 'ur') { var why = cvWhy(T, id, key, srcs); if (why) h += '<div class="cellc-l">Reasoning</div><p class="cellc-why cx-why">' + why + '</p>'; }
  if (key === 'pb') return h + (pr && pr.pid ? '<p class="cellc-why">Checked against ' + esc(pbName(pr.vid)) + '.</p>' : '');
  if (srcs.length) return h + '<div class="cellc-l">' + (srcs.length === 1 ? 'Source' : 'Sources') + '</div>' + cxSrcList(T, id, key, srcs, 'card');
  if (!r.unreadable && !cell.manual) h += '<div class="cellc-l">Source</div><div class="xs"><div class="xs-row" role="button" tabindex="0" data-act="openDocCell" data-arg="' + key + '">' + fileIco(r) + '<span class="xs-c">' + esc(r.n) + '</span>' + I('ext', 'xs-chev') + '</div></div>';
  return h;
}
/* in the document, every clause an answer rests on is highlighted and numbered in the margin; the chosen one strong */
var CX_PAPER = paperItems;
paperItems = function (items, pid) {
  var h = CX_PAPER(items, pid);
  if (cv2() || !S.doc || S.queue) return h;
  var T = curT(); if (!T || !T.cells[S.doc.r] || !T.cells[S.doc.r][S.doc.c]) return h;
  cvSources(T, S.doc.r, S.doc.c).forEach(function (s, i) {
    var on = s.pid === (S.doc.pid || pid), re = new RegExp('<p(?: class="hl" id="hl")?><span class="n">' + s.pid.replace(/\./g, '\\.') + '</span>');
    h = h.replace(re, '<p class="hl cx-hl' + (on ? ' cx-on' : '') + '"' + (on ? ' id="hl"' : '') + '><span class="n">' + s.pid + '</span>');
  });
  return h;
};

function cxSlot(cell, mode, canV, two) {
  if (cell.state === 'v') {
    var can = mode !== 'view' && !cell.manual;
    return can ? '<button class="cx-slot cx-done" data-act="verMenu" aria-haspopup="menu" aria-label="Verified. Options">' + I('check', 'ico-14') + 'Verified' + I('chevD', 'ico-12') + '</button>'
      : '<span class="cx-slot cx-done">' + I('check', 'ico-14') + 'Verified</span>';
  }
  /* a flagged answer shows Flagged ▾ (Verify, Remove flag); any other gets Review ▾ (Verify, Flag) */
  if (cell.flag && mode !== 'view') return '<button class="cx-slot cx-flagd" data-act="flagMenu" aria-haspopup="menu" aria-label="Flagged. Options">' + I('flag', 'ico-14') + 'Flagged' + I('chevD', 'ico-12') + '</button>';
  return canV ? '<button class="btn btn-sm cellc-ver cx-slot" data-act="reviewMenu" aria-haspopup="menu"' + (two ? ' disabled data-tip="Pick one of the two answers first"' : '') + '>Review' + I('chevD', 'ico-12') + '</button>' : '';
}
function cxCardBox(T, id, key, cell) {
  var n = cmOpen(cell);
  return '<div class="cx-cbox">' + cxComposer('cx-' + id + '-' + key, true) + '<div class="cx-cbox-f"><span>' + (n ? pl(n, 'open comment') : 'No comments yet') + '</span>' + (n || cmThreads(cell).length ? '<button class="cx-link" data-act="cxViewAll">View all in the document</button>' : '') + '</div></div>';
}

/* the box to write in, as on the request page's Activity tab: words, @, a round send */
function cxComposer(fid, autofocus) {
  var v = (S.cxDraft || {})[fid] || '';
  return '<div class="cx-comp"><label class="sr" for="' + fid + '">Add a comment</label><textarea class="cx-in" id="' + fid + '" rows="1" placeholder="Add a comment" data-in="cxIn" data-enter="cxSend"' + (autofocus ? ' autofocus' : '') + '>' + esc(v) + '</textarea>'
    + '<button class="cx-atb" data-act="cxAt" data-arg="' + fid + '" aria-label="Mention someone" data-tip="Mention someone">' + I('at') + '</button>'
    + '<button class="cx-send' + (v.trim() ? ' on' : '') + '" data-act="cxSend" data-arg="' + fid + '" aria-label="Send">' + I('arrowUp') + '</button></div>';
}

/* the document panel: what an open answer shows above its tabs */
function cxDocMore(T, r, c, x, why, facts, mode) {
  var tab = (S.doc.tabs || {})[c] || 'r', n = cmOpen(x), h = '';
  if (tab === 'r') { var srcs = c === S.doc.c ? cvSources(T, r, c) : []; h += (facts.length ? '<div class="cmeta dva-facts cx-facts">' + facts.join('') + '</div>' : '') + (why ? '<div class="dva-mt">' + esc(why) + '</div>' : '') + (srcs.length ? '<div class="xs-l">' + (srcs.length === 1 ? 'Source' : 'Sources') + '</div>' + cxSrcList(T, r, c, srcs, 'doc') : ''); }
  else if (tab === 'cm') h += cxComments(T, r, c, x, mode);
  else h += cxHist(T, r, c, x, mode);
  var lab = { r: 'Details', cm: 'Comments', h: 'History' }, ico = { r: 'info', cm: 'msg', h: 'clock' };
  return h + '<div class="cx-tabs" role="tablist" aria-label="' + esc(colName(T, c)) + '">' + ['r', 'cm', 'h'].map(function (k) {
    return '<button role="tab" aria-selected="' + (k === tab) + '" class="cx-tab' + (k === tab ? ' on' : '') + '" data-act="cxTab" data-arg="' + c + '|' + k + '">' + I(ico[k]) + (k === 'cm' && n ? '<span class="cx-badge">' + n + '</span>' : '') + '<span>' + lab[k] + '</span></button>';
  }).join('') + '</div>';
}
function cxComments(T, r, c, x, mode) {
  var all = cmThreads(x).filter(function (t) { return !t.gone; });
  var h = cxComposer('cx-' + r + '-' + c);
  if (!all.length) return h + '<p class="cx-none">No comments yet. Ask a question or leave a note for the team.</p>';
  /* every comment stays in the list, resolved ones faded with their tick, as Intake's Comments tab keeps them */
  return h + '<div class="cx-list">' + all.map(function (t) { return cxCard(T, r, c, t, mode); }).join('') + '</div>';
}
var CX_REPLIED = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>';
var CX_DONE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
function cxWho(id) { return id === S.viewer ? 'You' : cxName(id); }
/* one comment, as a row: who and when, a status on the right, the words; its replies open only when it is clicked */
function cxCard(T, r, c, t, mode) {
  var on = S.cxOn === t.id, own = t.who === S.viewer, canRes = mode !== 'view' || own, arg = r + '|' + c + '|' + t.id;
  var reps = t.replies.filter(function (x) { return !x.gone; }), st = t.res ? 'resolved' : reps.length ? 'replied' : '';
  var h = '<div class="cx-card' + (on ? ' is-on' : '') + (t.res ? ' is-closed' : '') + '" data-act="cxOnCard" data-arg="' + t.id + '" role="button" tabindex="0" aria-expanded="' + on + '"><div class="cx-top">' + av(t.who) + '<div class="cx-mh"><b>' + esc(cxWho(t.who)) + '</b><span>' + esc(cxWhen(t.when)) + (t.edited ? ' · edited' : '') + '</span></div>';
  if (on) h += (canRes ? (t.res ? '<button class="cx-ic" data-act="cxReopen" data-arg="' + arg + '" aria-label="Reopen" data-tip="Reopen">' + I('undo') + '</button>' : '<button class="cx-ic" data-act="cxResolve" data-arg="' + arg + '" aria-label="Resolve" data-tip="Resolve">' + I('check') + '</button>') : '')
    + (own ? '<button class="cx-ic" data-act="cxMore" data-arg="' + arg + '" aria-haspopup="menu" aria-label="More">' + I('more') + '</button>' : '');
  if (st) h += '<span class="cx-stb ' + st + '" role="img" aria-label="' + (st === 'replied' ? 'Replied' : 'Resolved by ' + esc(cxName(t.res))) + '" data-tip="' + (st === 'replied' ? 'Replied' : 'Resolved by ' + esc(cxName(t.res))) + '">' + (st === 'replied' ? CX_REPLIED : CX_DONE) + '</span>';
  h += '</div>';
  if (S.cxEdit === t.id) h += '<div class="cx-edit"><textarea class="cx-ein" id="cx-e-' + t.id + '" rows="2" aria-label="Edit comment">' + esc(t.t) + '</textarea><div class="cx-ef"><button class="btn btn-sm" data-act="cxEditCancel">Cancel</button><button class="btn btn-sm btn-p" data-act="cxEditSave" data-arg="' + arg + '">Save</button></div></div>';
  else h += '<div class="cx-t">' + cxMn(t.t) + '</div>';
  if (!on) return h + (reps.length ? '<div class="cx-nrep">' + pl(reps.length, 'reply', 'replies') + '</div>' : '') + '</div>';
  if (reps.length) h += '<div class="cx-thread">' + reps.map(function (x) { return '<div class="cx-msg">' + av(x.who) + '<div class="cx-mb"><div class="cx-mh"><b>' + esc(cxWho(x.who)) + '</b><span>' + esc(cxWhen(x.when)) + '</span></div><div class="cx-mt">' + cxMn(x.t) + '</div></div></div>'; }).join('') + '</div>';
  if (!t.res) { var fid = 'cr-' + r + '-' + c + '-' + t.id, v = (S.cxDraft || {})[fid] || ''; h += '<div class="cx-rep"><label class="sr" for="' + fid + '">Reply</label><textarea class="cx-in" id="' + fid + '" rows="1" placeholder="Reply" data-in="cxIn" data-enter="cxSend">' + esc(v) + '</textarea><button class="cx-send' + (v.trim() ? ' on' : '') + '" data-act="cxSend" data-arg="' + fid + '" aria-label="Send reply">' + I('arrowUp') + '</button></div>'; }
  return h + '</div>';
}

/* History, as the request page's Activity tab writes it: by day, a face, who in ink, what in grey */
function cxWhat(x, cell) {
  var w = x.what, m;
  if (w === 'found the answer' && (cell.orig !== undefined ? cell.orig : cell.ans)) return 'found ' + (cell.orig !== undefined ? cell.orig : cell.ans) + (cell.src && cell.src.cl ? ' in ' + cell.src.cl.toLowerCase() : '');
  if ((m = /^changed the answer from “(.*)” to “(.*)”, and verified it$/.exec(w))) return 'changed it to ' + m[2] + ' and verified it';
  return w;
}
function cxHist(T, r, c, x, mode) {
  var L = x.hist.slice().reverse(), h = '<div class="cx-hx">', day = null, can = mode !== 'view', seen = {};
  L.forEach(function (e, i) {
    var parts = String(e.when || '').split(', '), d = activityDay(parts[0]);
    if (d !== day) { h += '<div class="cx-day">' + esc(d) + '</div>'; day = d; }
    var pid = Object.keys(PEOPLE).find(function (k) { return PEOPLE[k].name === e.who; });
    /* an earlier answer can be put back: Clavia's first reading, or a value someone set */
    var val = e.val || (e.what === 'found the answer' ? (x.orig !== undefined ? x.orig : null) : null), back = can && val && val !== x.ans && !seen[val];
    if (val) seen[val] = true;
    h += '<div class="cx-x' + (i === L.length - 1 ? ' last' : '') + '"><span class="cx-face">' + cxFace(pid || (e.who === 'Clavia' ? 'Clavia' : 'x')) + '</span><div class="cx-b"><div class="cx-h"><span class="cx-who">' + esc(e.who) + '</span><span>' + esc(cxWhat(e, x)) + '</span><span class="cx-time">' + esc(parts[1] || '') + '</span></div>'
      + (e.body ? '<div class="cx-hb">' + cxMn(e.body) + '</div>' : '') + (back ? '<button class="cx-link cx-restore" data-act="cxRestore" data-arg="' + r + '|' + c + '|' + esc(val) + '">Restore this answer</button>' : '') + '</div></div>';
  });
  return h + '</div>';
}

/* a few threads on the NDA demo, so the marks and threads have something to show */
function cxSeed(T) {
  var find = function (n) { return liveDocs(T).find(function (id) { return DOCS[id] && DOCS[id].n.indexOf(n) === 0; }); };
  /* once per answer, after Clavia has read it (a cell is rebuilt while it is read) */
  var put = function (id, c, list) {
    var x = id && T.cells[id] && T.cells[id][c]; if (!x || x._cx || !x.ans) return; x._cx = true; if (cmThreads(x).length) return;
    /* each said today, after Clavia read the answer, in order; History gets the same lines */
    var out = [];
    list.forEach(function (th) {
      var w = clock(), t = { id: 'c' + (uidN++), who: th.who, t: th.t, when: w, replies: [] }; x.hist.push({ who: cxName(th.who), what: 'commented', body: th.t, when: w });
      (th.replies || []).forEach(function (r) { var w2 = clock(); t.replies.push({ who: r.who, t: r.t, when: w2 }); x.hist.push({ who: cxName(r.who), what: 'replied', body: r.t, when: w2 }); });
      if (th.res) { t.res = th.res; x.hist.push({ who: cxName(th.res), what: 'resolved a comment', when: clock() }); }
      out.unshift(t);
    });
    x.comments = out;
  };
  put(find('Pylon Energy'), 'ren', [
    { who: 'roger', t: 'Is there a side letter that changes the term?', res: 'matt', replies: [{ who: 'matt', t: 'No, checked Vault. Nothing else for Pylon.' }] },
    { who: 'grace', t: 'Should this be 19 Nov? Please confirm.', replies: [{ who: 'matt', t: 'Confirmed against the signed copy.' }] }]);
  put(find('Ridge Utilities'), 'notice', [
    { who: 'grace', t: 'Notice clause is in the schedule. Check it.' }]);
}
var CX_RT = renderTable;
renderTable = function (T) { if (T && T.cells && !cv2()) cxSeed(T); return CX_RT(T); };

function cxCell(r, c) { var T = curT(); return T && T.cells[+r] && T.cells[+r][c]; }
function cxTarget(fid) {
  var m = /^cx-(\d+)-(\w+)$/.exec(fid); if (m) return { r: +m[1], c: m[2] };
  m = /^cr-(\d+)-(\w+)-(\w+)$/.exec(fid); if (m) return { r: +m[1], c: m[2], tid: m[3] };
  return null;
}
function cxRefocus(fid) { var e = document.getElementById(fid); if (e) { e.focus(); var n = e.value.length; e.setSelectionRange(n, n); } if (S.pop) placePop(); }
INPUT.cxIn = function (el) {
  S.cxDraft = S.cxDraft || {}; S.cxDraft[el.id] = el.value;
  var b = el.parentNode.querySelector('.cx-send'); if (b) b.classList.toggle('on', !!el.value.trim());
  el.style.height = 'auto'; el.style.height = el.scrollHeight + 'px';
  if (/(^|\s)@$/.test(el.value)) ACT.cxAt(el);
};
ACTS({
  /* Sources in the card: open one clause's words at a time; show every source */
  xsRow: function (el, e) { if (e && e.target.closest && e.target.closest('.xs-go')) return; var st = S.xs, i = +el.dataset.arg, cell = curT().cells[S.sel.r][S.sel.c], one = cvSources(curT(), S.sel.r, S.sel.c).length === 1; st.open = (st.open === i || (one && st.open !== -1 && i === 0)) ? (one ? -1 : null) : i; render(); placePop(); },
  xsAll: function () { S.xs.all = true; render(); if (S.pop) placePop(); },
  /* the card */
  cmBox: function () { var s = S.sel; S.cmBox = S.cmBox && S.cmBox.r === s.r && S.cmBox.c === s.c ? null : { r: s.r, c: s.c }; render(); placePop(); if (S.cmBox) cxRefocus('cx-' + s.r + '-' + s.c); },
  cxViewAll: function () { var s = S.sel; S.cmBox = null; S.pop = false; openDocAt(s.r, s.c); S.doc.tabs = {}; S.doc.tabs[s.c] = 'cm'; render(); },
  verMenu: function (el) { openMenu(el, [{ t: 'Flag', icon: 'flag', act: 'flagSet' }, { t: 'Unverify', icon: 'undo', act: 'unverify' }], 'ver', null, { w: 180 }); },
  /* the document panel */
  /* switching tabs keeps the document and the answers exactly where they are: only clicking an answer moves the page to its clause */
  cxTab: function (el, e) {
    if (e) e.stopPropagation(); var a = el.dataset.arg.split('|'), dv = $('.dv-doc'), an = $('.dv-ans'), t0 = dv && dv.scrollTop, t1 = an && an.scrollTop;
    S.doc.tabs = S.doc.tabs || {}; S.doc.tabs[a[0]] = a[1]; S.cxOn = null; S.cxEdit = null; S.doc.jump = false; S.doc.still = Date.now() + 1000; render();
    dv = $('.dv-doc'); an = $('.dv-ans'); if (dv && t0 != null) dv.scrollTop = t0; if (an && t1 != null) an.scrollTop = t1;
  },
  cxOnCard: function (el, e) { if (e && e.target.closest && e.target.closest('button, textarea, .cx-thread, .cx-rep')) return; var dv0 = $('.dv-doc'), d0 = dv0 && dv0.scrollTop; if (S.doc) S.doc.still = Date.now() + 1000; S.cxOn = S.cxOn === el.dataset.arg ? null : el.dataset.arg; S.cxEdit = null; render(); dv0 = $('.dv-doc'); if (dv0 && d0 != null) dv0.scrollTop = d0; var t = S.cxOn && document.querySelector('.cx-card.is-on .cx-rep textarea'); if (t) t.focus({ preventScroll: true }); },
  cxShowRes: function () { S.cxShowRes = !S.cxShowRes; render(); },
  /* @: people who can open the table first, then people who can't yet */
  cxAt: function (el) {
    var fid = el.dataset.arg || el.id, T = curT(), inp = document.getElementById(fid), anchor = (inp && inp.closest('.cx-comp, .cx-rep')) || el;
    var ppl = cxPeople().filter(function (d) { return d.id !== S.viewer; }), has = ppl.filter(function (d) { return cxHas(T, d.id); }), not = ppl.filter(function (d) { return !cxHas(T, d.id); });
    var acc = function (id) { if (id === T.owner) return 'Owner'; var s = T.shares.find(function (x) { return x.who === id; }); return s && s.access === 'check' ? 'Can check answers' : 'Can view'; };
    var items = [{ head: 'People with access' }].concat(has.map(function (d) { return { t: d.name, sub: acc(d.id), avatar: d.id, act: 'cxPick', arg: fid + '|' + d.id }; }));
    if (not.length) items = items.concat(['-', { head: 'No access yet' }], not.map(function (d) { return { t: d.name, sub: d.sub, avatar: d.id, act: 'cxPick', arg: fid + '|' + d.id }; }));
    openMenu(anchor, items, 'mention', null, { w: 300, noFocus: true });
  },
  cxPick: function (el) {
    var a = el.dataset.arg.split('|'), fid = a[0], name = cxName(a[1]); S.cxDraft = S.cxDraft || {};
    var v = S.cxDraft[fid] || ''; v = /@$/.test(v) ? v.slice(0, -1) : (v && !/\s$/.test(v) ? v + ' ' : v);
    S.cxDraft[fid] = v + '@' + name + ' '; S.menu = null; render(); cxRefocus(fid);
  },
  cxSend: function (el) {
    var fid = el.dataset.arg || el.id, at = cxTarget(fid), T = curT(); if (!at) return;
    var txt = ((S.cxDraft || {})[fid] || '').trim(); if (!txt) return;
    var named = cxPeople().filter(function (d) { return txt.indexOf('@' + d.name) >= 0 && d.id !== S.viewer; }), out = named.filter(function (d) { return !cxHas(T, d.id); });
    var post = function () {
      var cell = cxCell(at.r, at.c), when = clock();
      if (at.tid) { var t = cmThreads(cell).find(function (x) { return x.id === at.tid; }); if (t) t.replies.push({ who: S.viewer, t: txt, when: when }); }
      else cmThreads(cell).unshift({ id: 'c' + (uidN++), who: S.viewer, t: txt, when: when, replies: [] });
      cell.hist.push({ who: PEOPLE[S.viewer].name, what: at.tid ? 'replied' : 'commented', body: txt, when: when });
      delete S.cxDraft[fid]; var inp = document.getElementById(fid); if (inp) { inp.value = ''; inp.style.height = ''; inp.blur(); }
      toast((at.tid ? 'Reply sent' : 'Comment added') + (named.length ? '. ' + named.map(function (d) { return d.name; }).join(' and ') + (named.length === 1 ? ' is' : ' are') + ' notified' : ''));
      render(); if (S.pop) placePop();
    };
    if (!out.length) { post(); return; }
    var nm = out.map(function (d) { return d.name; }).join(' and '), first = out[0].name.split(' ')[0];
    S.modal = { kind: '', html: '<h3 id="dlg-t">Share with ' + esc(nm) + '?</h3><p>' + esc(out.length === 1 ? first + ' can’t open this table yet. Mentioning ' + first + ' shares it with Can view, so they can read the comment and the answer it is on.' : 'They can’t open this table yet. Mentioning them shares it with Can view, so they can read the comment and the answer it is on.') + '</p><div class="f"><button class="btn" data-act="closeModal">Cancel</button><button class="btn btn-p" data-act="modalOk">Share and send</button></div>',
      ok: function () { out.forEach(function (d) { T.shares.push({ who: d.id, access: 'view' }); }); post(); } };
    render();
  },
  cxResolve: function (el) { var a = el.dataset.arg.split('|'), t = cmThreads(cxCell(a[0], a[1])).find(function (x) { return x.id === a[2]; }); var x = cxCell(a[0], a[1]), h0 = x.hist.length; t.res = S.viewer; x.hist.push({ who: PEOPLE[S.viewer].name, what: 'resolved a comment', when: clock() }); if (S.cxOn === t.id) S.cxOn = null; toast('Comment resolved', function () { delete t.res; x.hist.length = h0; }); },
  cxReopen: function (el) { var a = el.dataset.arg.split('|'), t = cmThreads(cxCell(a[0], a[1])).find(function (x) { return x.id === a[2]; }); delete t.res; cxCell(a[0], a[1]).hist.push({ who: PEOPLE[S.viewer].name, what: 'reopened a comment', when: clock() }); render(); },
  cxMore: function (el) { openMenu(el, [{ t: 'Edit', icon: 'pencil', act: 'cxEdit', arg: el.dataset.arg }, { t: 'Delete', icon: 'trash', act: 'cxDel', arg: el.dataset.arg, danger: true }], 'cxm', null, { w: 160 }); },
  cxEdit: function (el) { S.cxEdit = el.dataset.arg.split('|')[2]; S.menu = null; render(); var t = $('#cx-e-' + S.cxEdit); if (t) t.focus(); },
  cxEditCancel: function () { S.cxEdit = null; render(); },
  cxEditSave: function (el) { var a = el.dataset.arg.split('|'), t = cmThreads(cxCell(a[0], a[1])).find(function (x) { return x.id === a[2]; }), v = ($('#cx-e-' + a[2]).value || '').trim(); if (v) { t.t = v; t.edited = true; } S.cxEdit = null; render(); },
  cxDel: function (el) { var a = el.dataset.arg.split('|'), t = cmThreads(cxCell(a[0], a[1])).find(function (x) { return x.id === a[2]; }); S.menu = null; confirmBox('Delete this comment?', 'It is removed for everyone. Replies stay in the thread.', 'Delete', function () { var x = cxCell(a[0], a[1]), h0 = x.hist.length; t.gone = true; x.hist.push({ who: PEOPLE[S.viewer].name, what: 'deleted a comment', when: clock() }); toast('Comment deleted', function () { delete t.gone; x.hist.length = h0; }); }); },
  /* put an earlier answer back; it needs verifying again */
  cxRestore: function (el) {
    var a = el.dataset.arg.split('|'), T = curT(), id = +a[0], c = a[1], val = a.slice(2).join('|'), x = T.cells[id][c];
    withUndo(T, id, 'Restored ' + val + '. It needs verifying again.', function () {
      var back = x.orig !== undefined && val === x.orig;
      x.ans = val; x.state = 'nyv'; x.by = null; x.on = null; x.edited = !back; if (back && x.origWhy !== undefined) x.why = x.origWhy;
      x.hist.push({ who: PEOPLE[S.viewer].name, what: 'restored ' + val, val: val, when: clock() }); recalcDead(T, id);
    });
  }
});
