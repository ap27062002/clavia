
/* ---------- the cell card (all artboards) ----------
   Column name, with Verify (circled tick), Flag, Re-run and Close on the right; Answer with Edit (edits in place);
   Reasoning with its source numbers (hovering a number shows the clause); Recent comments: the latest one, its
   replies folded; then Add comment and History. View all and History open a panel down the right, as Google Sheets does. */
S.cdExp = S.cdExp || {};
var CD_TICK = '<svg class="ico ico-16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8.5 12.2 2.4 2.4 4.6-4.8"/></svg>';
var CD_TICKON = '<svg class="ico ico-16" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="currentColor"/><path d="m8.5 12.2 2.4 2.4 4.6-4.8" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function cdRecent(T, id, key, cell) {
  var all = cmThreads(cell).filter(function (t) { return !t.gone; }), t = all[0]; if (!t) return '';
  var reps = t.replies || [], open = !!S.cdExp[t.id];
  var h = '<div class="cd-lr"><span class="cellc-l">Recent comment</span><button class="cd-link" data-act="cdAll">View comments' + (all.length > 1 ? ' (' + all.length + ')' : '') + '</button></div>'
    + '<div class="cd-cm' + (t.res ? ' is-res' : '') + '">' + av(t.who) + '<div class="cd-cmb"><div class="cd-cmm"><b>' + esc(cxWho(t.who)) + '</b><span>' + esc(cxWhen(t.when)) + (t.res ? ' · Resolved' : '') + '</span></div><div class="cd-cmt">' + cxMn(t.t) + '</div>';
  if (reps.length) {
    h += '<button class="cd-rep" data-act="cdRep" data-arg="' + t.id + '" aria-expanded="' + open + '">' + I(open ? 'chevD' : 'chevR', 'ico-12') + (open ? 'Hide replies' : pl(reps.length, 'reply', 'replies')) + '</button>';
    if (open) h += '<div class="cd-reps">' + reps.map(function (x) { return '<div class="cd-cm cd-r">' + av(x.who) + '<div class="cd-cmb"><div class="cd-cmm"><b>' + esc(cxWho(x.who)) + '</b><span>' + esc(cxWhen(x.when)) + '</span></div><div class="cd-cmt">' + cxMn(x.t) + '</div></div></div>'; }).join('') + '</div>';
  }
  return h + '</div></div>';
}
function cdWhy(T, id, key, cell) {
  var r = DOCS[id];
  if (cell.state === 'ur') return '';
  /* every answer, Needs review included, gives its reasoning with the source numbers; the reason for review is the line above */
  var why = cvWhy(T, id, key, cvSources(T, id, key)) || (cell.why ? esc(String(cell.why).replace(/\s*\[1\]/g, '')) : ''); return why ? '<div class="cd-lr"><span class="cellc-l">Reasoning</span></div><p class="cellc-why cx-why">' + why + '</p>' : '';
}
var CD_POP = renderPop;
renderPop = function () {
  var h = CD_POP(); if (!h || cv2() || !S.sel) return h;
  var T = curT(), id = S.sel.r, key = S.sel.c, cell = T.cells[id] && T.cells[id][key]; if (!cell || cell.rec || key === 'pb') return h;
  var d = document.createElement('div'); d.innerHTML = h; var q = function (s) { var e = d.querySelector(s); return e ? e.outerHTML : ''; };
  [].forEach.call(d.querySelectorAll('.cellc-a .cp-ef'), function (e) { e.remove(); });
  var mode = modeOf(T), canReview = !!d.querySelector('.cellc-meta button.cx-slot'), two = cell.two && cell.state === 'tc';
  var ans = q('.cellc-a'), canEdit = !!d.querySelector('.cellc-tools [data-act=edit]'), canRerun = !!d.querySelector('.cellc-tools [data-act=rerunOne]');
  var nrE = cell.flag ? null : d.querySelector('.nr-head'), nrW = nrE && nrE.querySelector('.nr-w'), line = nrE ? nrMark(nrW ? nrW.textContent.replace(/^·\s*/, '') : '') : '', /* the red flag in the header says it is flagged */ newer = q('.cp-newer'), cb = d.querySelector('.cx-cbox'), box = cb ? '<div class="cd-box">' + (cb.querySelector('.cx-comp') || {}).outerHTML + '</div>' : '';
  var tools = '';
  if (canReview) {
    tools += cell.state === 'v' ? '<button class="ib cd-ic cd-on-v" data-act="unverify" aria-label="Verified. Unverify" data-tip="Verified · click to unverify">' + CD_TICKON + '</button>'
      : '<button class="ib cd-ic" data-act="verify" aria-label="Verify" data-tip="' + (two ? 'Pick one of the two answers first' : 'Verify') + '"' + (two ? ' disabled' : '') + '>' + CD_TICK + '</button>';
    tools += cell.flag ? '<button class="ib cd-ic cd-on-f" data-act="flagOff" aria-label="Flagged. Remove flag" data-tip="Flagged · click to remove the flag">' + I('flag', 'ico-16') + '</button>'
      : '<button class="ib cd-ic" data-act="flagSet" aria-label="Flag" data-tip="Flag">' + I('flag', 'ico-16') + '</button>';
  } else if (cell.state === 'v') tools += '<span class="cd-ic cd-on-v" role="img" aria-label="Verified" data-tip="Verified">' + CD_TICKON + '</span>';
  tools += '<button class="ib cd-ic" data-act="cdHist" aria-label="History" data-tip="History">' + I('clock', 'ico-16') + '</button>';
  if (canRerun) tools += '<button class="ib cd-ic" data-act="rerunOne" aria-label="Re-run" data-tip="Re-run">' + I('refresh', 'ico-16') + '</button>';
  tools += '<button class="ib cd-ic" data-act="closePop" aria-label="Close" data-tip="Close">' + I('x', 'ico-16') + '</button>';
  return '<div class="cpop cellc cd" id="cpop" role="dialog" aria-label="' + esc(colName(T, key)) + '" data-stop>'
    + '<div class="cd-h"><span class="cd-col">' + colTypeIco(colDef(T, key)) + '<span class="cd-coln">' + esc(colName(T, key)) + '</span></span><span class="cd-ht">' + tools + '</span></div>'
    + '<div class="cd-lr"><span class="cd-ll"><span class="cellc-l">Answer</span>' + line + '</span>' + (canEdit && !S.editing ? '<button class="ib cd-ed" data-act="edit" aria-label="Edit answer" data-tip="Edit">' + I('pencil', 'ico-14') + '</button>' : '') + '</div>'
    + ans + cdWhy(T, id, key, cell) + newer + cdRecent(T, id, key, cell)
    + '<div class="cd-comp">' + cxComposer('cx-' + id + '-' + key, false) + '</div></div>';
};

/* hovering a source number shows the clause, as the snippet preview shows it; clicking it opens the document there */
function cdSnipNear(r, pid) {
  /* the paragraphs either side of the cited one, from the same document */
  var all = []; docOf(r).forEach(function (pg) { (pg.items || []).forEach(function (it) { if (it.id && it.t) all.push(it); }); });
  var k = all.findIndex(function (it) { return it.id === pid; });
  var sec = function (x) { return x && String(x.id).split('.')[0] === String(pid).split('.')[0] ? x : null; };
  return { before: k > 0 ? sec(all[k - 1]) : null, after: k >= 0 && k < all.length - 1 ? sec(all[k + 1]) : null };
}
function cdSnip(T, id, key, i) {
  var s = cvSources(T, id, key)[i]; if (!s) return '';
  var r = DOCS[s.doc], file = r.file || (r.n + '.pdf'), nb = cdSnipNear(r, s.pid);
  var para = function (it, on) { return '<p class="' + (on ? 'on' : 'cd-cx') + '"><span class="n">' + esc(it.id) + '</span> ' + (it.h ? '<b>' + esc(it.h) + '.</b> ' : '') + (on ? '<span class="cd-mk">' + esc(it.t) + '</span>' : esc(it.t)) + '</p>'; };
  return '<div class="cd-snp"><div class="cd-snp-h"><span class="cd-snp-ic">' + fileIco(r) + '</span><span class="cd-snp-t"><b title="' + esc(file) + '">' + esc(file) + '</b><span>Page ' + s.page + ' · clause ' + esc(s.pid) + '</span></span><button class="ib cd-snp-open" data-act="cvSrc" data-arg="' + i + '" aria-label="Open in the document" data-tip="Open in the document">' + I('ext', 'ico-14') + '</button></div>'
    + '<div class="cd-snp-b">' + para({ id: s.pid, h: s.h, t: s.t }, true) + '</div></div>';
}
(function () {
  var pop = null, timer = null, hide = function () { timer = setTimeout(function () { if (pop) { pop.remove(); pop = null; } }, 160); };
  document.addEventListener('mouseover', function (e) {
    var m = e.target.closest && (e.target.closest('#cpop .cv-m')), inPop = e.target.closest && e.target.closest('.cd-snp-pop');
    if (inPop) { clearTimeout(timer); return; }
    if (!m) return; clearTimeout(timer);
    var T = curT(); if (!T) return; var ai = m.closest('.cd-ai'), at = ai && S.doc ? { r: S.doc.r, c: ai.dataset.arg } : S.sel; if (!at) return;
    if (pop) pop.remove();
    pop = document.createElement('div'); pop.className = 'cd-snp-pop'; pop.innerHTML = cdSnip(T, at.r, at.c, +m.dataset.arg); document.body.appendChild(pop);
    var b = m.getBoundingClientRect(), c = (document.getElementById('cpop') || m.closest('.dv-ans') || m).getBoundingClientRect(), w = pop.offsetWidth, hgt = pop.offsetHeight;
    /* beside the card, level with the number; on the left when there is no room on the right */
    var x = c.right + w + 12 <= innerWidth ? c.right + 10 : c.left - w - 10, y = Math.max(8, Math.min(innerHeight - hgt - 8, b.top - 46));
    pop.style.left = Math.max(8, x) + 'px'; pop.style.top = y + 'px';
    var hl = pop.querySelector('.hl.on, .hl'); if (hl) { var sb = pop.querySelector('.snp-b'); sb.scrollTop = hl.offsetTop - 24; }
  });
  document.addEventListener('mouseout', function (e) { var m = e.target.closest && (e.target.closest('#cpop .cv-m') || e.target.closest('.cd-snp-pop')); if (m && !(e.relatedTarget && m.contains(e.relatedTarget))) hide(); });
  document.addEventListener('click', function () { if (pop) { pop.remove(); pop = null; } }, true);
})();

/* the panel down the right: every comment, or this answer's history */
function cdPanel(T) {
  var p = S.cdp, at = S.doc ? { r: S.doc.r, c: S.doc.c } : S.sel, id = at.r, key = at.c, x = T.cells[id][key], mode = modeOf(T), r = DOCS[id], cm = p.kind === 'cm';
  var h = '<aside class="sp cdp" aria-label="' + (cm ? 'Comments' : 'History') + '"><div class="cdp-h"><b>' + (cm ? 'Comments' : 'History') + '</b><button class="ib" data-act="cdClose" aria-label="Close" data-tip="Close">' + I('x', 'ico-14') + '</button></div>';
  if (cm) {
    var all = cmThreads(x).filter(function (t) { return !t.gone; });
    h += '<div class="cdp-b cdp-simple">' + (all.length ? all.map(function (t) { return cdPlain(t); }).join('') : '<p class="cx-none">No comments yet.</p>') + '</div><div class="cdp-box">' + cxComposer('cx-' + id + '-' + key, false) + '</div>';  } else h += '<div class="cdp-ref">' + esc(colName(T, key)) + ' · ' + esc(r.n) + '</div><div class="cdp-b">' + cxHist(T, id, key, x, mode) + '</div>';
  h += '<div class="cdp-tabs" role="tablist"><button role="tab" class="cdp-tab' + (cm ? ' on' : '') + '" data-act="cdTab" data-arg="cm" aria-selected="' + cm + '">' + I('msg', 'ico-16') + '<span>Comments</span></button><button role="tab" class="cdp-tab' + (cm ? '' : ' on') + '" data-act="cdTab" data-arg="hist" aria-selected="' + !cm + '">' + I('clock', 'ico-16') + '<span>History</span></button></div>';
  return h + '</aside>';
}
ACTS({ cdTab: function (el) { S.cdp.kind = el.dataset.arg; if (S.cdp.kind === 'cm' && !S.cdp.scope) S.cdp.scope = 'cell'; render(); } });
var CD_SRC = renderSource;
renderSource = function (T) { return S.panel === 'cdp' && S.cdp ? cdPanel(T) : CD_SRC(T); };
ACTS({
  cdRep: function (el) { var k = el.dataset.arg; S.cdExp[k] = !S.cdExp[k]; render(); if (typeof placePop === 'function') placePop(); },
  cdAll: function () { S.cdp = { kind: 'cm', scope: 'cell' }; S.panel = 'cdp'; S.pop = false; render(); },
  cdHist: function () { S.cdp = { kind: 'hist' }; S.panel = 'cdp'; S.pop = false; render(); },
  cdScope: function (el) { S.cdp.scope = el.dataset.arg; render(); },
  cdClose: function () { S.cdp = null; if (S.panel === 'cdp') S.panel = false; render(); },
  cdGo: function (el) { var a = el.dataset.arg.split('|'); S.sel = { r: +a[0], c: a[1] }; S.cdp.scope = 'cell'; render(); }
});
/* while the panel is open, clicking another answer shows that answer's comments or history in it */
var CD_CELL = ACT.cell;
ACT.cell = function (el) { if (S.panel === 'cdp' && S.cdp) { var T = curT(), id = +el.dataset.r, k = el.dataset.c; if (T.cells[id] && T.cells[id][k]) { S.sel = { r: id, c: k }; if (S.cdp.kind === 'cm') S.cdp.scope = 'cell'; render(); return; } } return CD_CELL(el); };

/* the reasoning reads like a model's: four or five sentences for the date columns, each source number where its clause is used */
function cdLongWhy(T, id, key, cell) {
  var r = DOCS[id], srcs = cvSources(T, id, key), at = function (f) { var i = srcs.findIndex(f); return i < 0 ? '' : cvMark(i); };
  var term = at(function (s) { return /^term$/i.test(s.h || ''); }), ren = at(function (s) { return /renew|expir/i.test(s.h || ''); }), rec = at(function (s) { return /notice/i.test(s.h || ''); });
  var T0 = r.T, st = r.start && fmt(r.start), end = r.r && fmt(r.r), first = r.start && fmt(addMonths(r.start, r.tm)), notice = noticeText(r), e = esc;
  if (!st || !end || r.rolling || !term || !ren) return '';
  var again = first !== end ? ' Its first term ended on ' + first + ' and it has renewed since then, so the current term runs to ' + end + '.' : '';
  if (key === 'ren') return r.a
    ? e('Clause ' + T0 + '.1 says the agreement started on ' + st + ' with an initial term of ' + r.tm + ' months.') + term + ' ' + e('Clause ' + T0 + '.2 renews it automatically for further periods of ' + r.tm + ' months unless either party gives ' + notice + ' written notice before the current term ends.') + ren + ' ' + e('I found no notice to end it in the file, and no amendment or side letter that changes the term.' + (again || ' Counting ' + r.tm + ' months on from the start date, the current term ends on ' + end + ', so that is when it next renews.'))
    : e('Clause ' + T0 + '.1 says the agreement started on ' + st + ' with an initial term of ' + r.tm + ' months.') + term + ' ' + e('Clause ' + T0 + '.2 says it expires at the end of that term unless both parties agree in writing to extend it,') + ren + ' ' + e('and I found no written extension in the file. Counting ' + r.tm + ' months on from the start date, it ends on ' + end + ' and does not renew by itself.');
  if (key === 'notice') return r.a
    ? e('Clause ' + T0 + '.2 renews the agreement automatically unless a party gives written notice, and sets that notice at ' + notice + ' before the end of the current term.') + ren + ' ' + e('The clause applies to either party, so both sides can stop the renewal. I found no other clause, schedule or amendment that changes the notice period, so the answer is ' + (cell.ans || noticeText(r)) + '.')
    : e('Clause ' + T0 + '.2 says the agreement expires at the end of its term unless both parties agree in writing to extend it.') + ren + ' ' + e('Because it ends on its own, nobody needs to give notice to stop it renewing. I checked the notices clause and the schedules and found no separate notice period for ending it.');
  if (key === 'dead') return r.a && r.dead
    ? e('The current term ends on ' + end + ',') + term + ' ' + e('and clause ' + T0 + '.2 needs ' + r.nd + ' days’ written notice before then to stop the renewal.') + ren + ' ' + e('Counting back ' + r.nd + ' days from ' + end + ' gives ' + fmt(r.dead) + '.') + (rec ? ' ' + e('The notices clause says notice counts from when it is received, not when it is sent,') + rec + ' ' + e('so the notice has to arrive by ' + fmt(r.dead) + '.') : '') + ' ' + e('After that date the agreement renews for another ' + r.tm + ' months.')
    : e('The agreement ends on ' + end + ' when its term runs out,') + term + ' ' + e('and clause ' + T0 + '.2 says it expires then unless both parties agree to extend it.') + ren + ' ' + e('Because it does not renew by itself, nobody needs to give notice, so there is no notice deadline.');
  return '';
}
cdWhy = function (T, id, key, cell) {
  if (cell.state === 'ur') return '';
  var why = cdLongWhy(T, id, key, cell);
  if (!why) { why = cvWhy(T, id, key, cvSources(T, id, key)) || (cell.why ? esc(String(cell.why).replace(/\s*\[1\]/g, '')) : ''); if (why && !cell.manual) why += ' ' + esc('I also checked the schedules and any amendments in the file and found nothing that changes this.'); }
  /* a source number sits before the full stop or comma, and never starts a line */
  why = why.replace(/([.,;:])\s*(<button class="cv-m"[^>]*>\d+<\/button>)/g, '$2$1');
  why = why.replace(/([^\s<>]*)(<button class="cv-m"[^>]*>\d+<\/button>)([.,;:)]?)/g, '<span class="cv-nw">$1$2$3</span>');
  return why ? '<div class="cd-lr"><span class="cellc-l">Reasoning</span></div><p class="cellc-why cx-why">' + why + '</p>' : '';
};

/* editing in place: the answer becomes a text box; Enter or clicking away saves it, Escape leaves it as it was */
(function () {
  var saving = false;
  document.addEventListener('focusout', function (e) {
    if (e.target.id !== 'edit-ans' || !e.target.closest('#cpop.cd') || saving || !S.editing) return;
    saving = true; setTimeout(function () { if (S.editing && $('#edit-ans')) ACT.saveEdit(); saving = false; }, 0);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && e.target.id === 'edit-ans' && e.target.closest('#cpop.cd')) { e.stopPropagation(); S.editing = false; render(); } }, true);
  document.addEventListener('dblclick', function (e) { var a = e.target.closest && e.target.closest('#cpop.cd .cellc-a'); if (a && !S.editing && $('#cpop [data-act=edit]')) { ACT.edit(); var i = $('#edit-ans'); if (i) { i.focus(); i.select(); } } });
})();

/* a comment in the pane: face, name, when, words; its replies listed under it */
function cdPlain(t) {
  var one = function (x, rep) { return '<div class="cdp-c' + (rep ? ' rep' : '') + '">' + av(x.who) + '<div class="cdp-cb"><div class="cd-cmm"><b>' + esc(cxWho(x.who)) + '</b><span>' + esc(cxWhen(x.when)) + '</span></div><div class="cd-cmt">' + cxMn(x.t) + '</div></div></div>'; };
  return '<div class="cdp-th' + (t.res ? ' is-res' : '') + '">' + one(t) + (t.replies || []).map(function (x) { return one(x, true); }).join('') + '</div>';
}

/* the Needs review mark sits just after the word Answer; the reason shows on hover */
function nrMark(w) { return '<span class="nr-in"' + (w ? ' data-tip="' + esc(w) + '"' : '') + '>' + nrIcon() + '<span>Needs review</span></span>'; }
