/* ================================================================
   The trace: the working shown above an answer, as Ask Clavia shows it.
   Steps arrive one at a time in the tense they are in (Searching →
   Searched), each with what it looked for and what came back. While the
   turn runs the quill writes beside the summary; when the answer lands
   the working folds into one line, and the answer appears whole.
 ================================================================ */

/* the Clavia quill, drawn the same way as on the home screen */
function quillSVG() {
  var f2 = function (n) { return n.toFixed(2); };
  var A = [8.6, 42.3], C = [17.5, 23.5], B = [41.8, 5.2];
  var P = function (t) { var u = 1 - t; return [u * u * A[0] + 2 * u * t * C[0] + t * t * B[0], u * u * A[1] + 2 * u * t * C[1] + t * t * B[1]]; };
  var T = function (t) { var u = 1 - t, x = 2 * u * (C[0] - A[0]) + 2 * t * (B[0] - C[0]), y = 2 * u * (C[1] - A[1]) + 2 * t * (B[1] - C[1]), l = Math.hypot(x, y); return [x / l, y / l]; };
  var rad = Math.PI / 180, L = [], R = [], i, k;
  for (i = 0; i <= 40; i++) {
    var t = i / 40, p = P(t), tg = T(t), n = [-tg[1], tg[0]], hw = .95 - .78 * t;
    L.push(f2(p[0] + n[0] * hw) + ' ' + f2(p[1] + n[1] * hw));
    R.unshift(f2(p[0] - n[0] * hw) + ' ' + f2(p[1] - n[1] * hw));
  }
  var shaft = 'M' + L.concat(R).join(' L') + 'Z';
  var tg0 = T(0), n0 = [-tg0[1], tg0[0]], tip = [A[0] - tg0[0] * 4.2, A[1] - tg0[1] * 4.2];
  var nib = 'M' + f2(A[0] + n0[0]) + ' ' + f2(A[1] + n0[1]) + ' L' + f2(tip[0]) + ' ' + f2(tip[1]) + ' L' + f2(A[0] - n0[0]) + ' ' + f2(A[1] - n0[1]) + ' Z';
  var slit = '<line class="cq-slit" x1="' + f2(tip[0] + tg0[0] * .7) + '" y1="' + f2(tip[1] + tg0[1] * .7) + '" x2="' + f2(tip[0] + tg0[0] * 2.6) + '" y2="' + f2(tip[1] + tg0[1] * 2.6) + '"/>';
  var t0 = .2, N = 46, barbs = '';
  [{ s: 1, W: 7.4, split: [Math.round(N * .3), Math.round(N * .6)] }, { s: -1, W: 4.4, split: [Math.round(N * .46)] }].forEach(function (sd) {
    for (k = 0; k < N; k++) {
      var u = k / (N - 1), tt = t0 + (.985 - t0) * u, pp = P(tt), g = T(tt), nn = [-g[1], g[0]];
      var w = sd.W * Math.pow(Math.sin(Math.PI * Math.pow(u, .8)), .6), a = (52 - 24 * u) * rad;
      if (sd.split.indexOf(k) >= 0 || sd.split.indexOf(k - 1) >= 0) { a += 10 * rad; w *= .9; }
      if (w < .3) continue;
      var d1 = [g[0] * Math.cos(a) + sd.s * nn[0] * Math.sin(a), g[1] * Math.cos(a) + sd.s * nn[1] * Math.sin(a)];
      var a2 = a + 12 * rad, d2 = [g[0] * Math.cos(a2) + sd.s * nn[0] * Math.sin(a2), g[1] * Math.cos(a2) + sd.s * nn[1] * Math.sin(a2)];
      var Ln = w / Math.sin(a), E = [pp[0] + d1[0] * Ln, pp[1] + d1[1] * Ln], Q = [pp[0] + d2[0] * Ln * .55, pp[1] + d2[1] * Ln * .55];
      barbs += '<path class="cq-qb" style="--u:' + f2(u) + ';transform-origin:' + f2(pp[0]) + 'px ' + f2(pp[1]) + 'px" d="M' + f2(pp[0]) + ' ' + f2(pp[1]) + ' Q' + f2(Q[0]) + ' ' + f2(Q[1]) + ' ' + f2(E[0]) + ' ' + f2(E[1]) + '"/>';
    }
  });
  return '<svg class="cq-svg" viewBox="0 0 48 48" aria-hidden="true" focusable="false">'
    + '<path class="cq-swash" pathLength="100" d="M6.8 46.1 C13 44.2 18 47.6 25 45.8 S37 44.2 43.5 45.6"/>'
    + '<path class="cq-cursive" pathLength="100" d="M7 46 C9 43.5 11.5 43.8 10.6 45.4 C9.9 46.6 9.4 47 11 46.6 C13.5 45.9 15 43.6 16.9 44.2 C18.2 44.7 16.4 46.8 17.6 46.6 C19.9 46.2 21.4 43.8 23.3 44.4 C24.6 44.9 22.8 47 24 46.8 C26.3 46.4 27.8 44 29.7 44.6 C31 45.1 29.2 47.2 30.4 47 C32.6 46.6 34 45.2 36.5 45.5"/>'
    + '<circle class="cq-inkdot" cx="45.3" cy="45.3" r=".9"/>'
    + '<g class="cq-body"><g class="cq-pen">' + barbs + '<path class="cq-qs" d="' + shaft + '"/><path class="cq-qn" d="' + nib + '"/>' + slit + '</g></g></svg>';
}
var QUILL_SVG = null;
function quill(state, cls) { if (!QUILL_SVG) QUILL_SVG = quillSVG(); return '<span class="cq cq-t-paper cq-s-' + state + (cls ? ' ' + cls : '') + '" aria-hidden="true">' + QUILL_SVG + '</span>'; }

/* where a step looked, and the verb it reads with, in both tenses */
var TSRC = {
  vault: { label: 'Vault', verb: 'Searched', icon: '<circle cx="11" cy="11" r="7"/><path d="m21 21-5.2-5.2"/>' },
  ask:   { label: 'your request', verb: 'Read', icon: '<circle cx="11" cy="11" r="7"/><path d="m21 21-5.2-5.2"/>' },
  docs:  { label: 'the documents', verb: 'Read', icon: '<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>' },
  rows:  { label: 'rows', verb: 'Added', icon: '<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><path d="M14 2v6h6M12 18v-6M9 15h6"/>' },
  table: { label: 'the table', verb: 'Read', icon: '<rect x="3" y="3.5" width="18" height="17" rx="2"/><path d="M3 9h18M9 9v11.5M15 9v11.5"/>' },
  setup: { label: 'a review table', verb: 'Set up', icon: '<rect x="3" y="3.5" width="18" height="17" rx="2"/><path d="M3 9h18M9 9v11.5M15 9v11.5"/>' },
  cols:  { label: 'columns', verb: 'Added', icon: '<rect x="3" y="3.5" width="18" height="17" rx="2"/><path d="M9 3.5v17M15 10.5v6M12 13.5h6"/>' },
  edit:  { label: 'the table', verb: 'Edited', icon: '<path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17z"/><path d="M13.5 5.5l3 3"/>' },
  think: { label: 'the results', verb: 'Reasoned over', icon: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>' }
};
var DOING = { 'Searched': 'Searching', 'Read': 'Reading', 'Added': 'Adding', 'Set up': 'Setting up', 'Edited': 'Editing', 'Reasoned over': 'Reasoning over' };
function tglyph(src, cls) { var s = TSRC[src] || TSRC.think; return '<svg class="' + cls + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + s.icon + '</svg>'; }
function docRows(ids) { return ids.map(function (id) { return { t: DOCS[id].n, m: DOCS[id].t, src: 'docs' }; }); }

/* one turn of work: steps arrive, run, land; then the answer */
function respond(C, steps, then) {
  /* every message gets its Thoughts, however short: at least the request, read */
  if (!steps.length) { var u = (C.msgs.filter(function (x) { return x.k === 'u'; }).pop() || {}).t || ''; steps = [{ src: 'ask', q: u.trim() || 'your documents' }]; }
  steps = steps.map(function (s) { return typeof s === 'string' ? { src: 'think', q: s } : s; });
  var th = { k: 'think', steps: [], live: true, open: false };
  C.msgs.push(th); S.scrollChat = true; render();
  var i = 0;
  var next = function () {
    if (i >= steps.length) {
      setTimeout(function () {
        th.live = false; var at = C.msgs.length; then();
        var added = C.msgs.splice(at), pos = C.msgs.indexOf(th) + 1; Array.prototype.splice.apply(C.msgs, [pos, 0].concat(added));
        S.scrollChat = true; softRender();
      }, 420);
      return;
    }
    var s = Object.assign({ running: true }, steps[i++]); th.steps.push(s); S.scrollChat = true; softRender();
    setTimeout(function () { s.running = false; S.scrollChat = true; softRender(); setTimeout(next, 320); }, (s.rows && s.rows.length ? 1500 : 950) + Math.random() * 450);
  };
  setTimeout(next, 650);
}
/* the answer appears whole once the working folds, so nothing streams */
function streamParas() { return null; }
function streamTick() {}

function stepHtml(s, live) {
  var rows = s.running ? [] : (s.rows || []);
  var count = s.running ? null : s.count != null ? s.count : rows.length > 1 ? rows.length + ' results' : null;
  var row = function (r) { return '<span class="trow-ico">' + tglyph(r.src || s.src, 'row-ico') + '</span><span class="trow-t">' + esc(r.t) + '</span>' + (r.m ? '<span class="trow-m">' + esc(r.m) + '</span>' : ''); };
  return '<div class="tst' + (s.running ? ' tst-run' : '') + ((s.rows || []).length ? '' : ' tst-line') + (live ? ' tst-new' : '') + '">'
    + '<div class="tst-h"><span class="tst-mark">' + tglyph(s.src, 'tst-ico') + '</span><span class="tst-q">' + esc(s.q) + '</span>' + (count ? '<span class="tst-n">' + esc(count) + '</span>' : '') + '</div>'
    + (rows.length === 1 ? '<div class="tst-one">' + row(rows[0]) + '</div>' : rows.length ? '<div class="tst-rows">' + rows.map(function (r) { return '<div class="trow">' + row(r) + '</div>'; }).join('') + '</div>' : '')
    + '</div>';
}
/* Thoughts, as Ask Unify shows them: a small mark, "Thinking" shimmering while it
   works, then "Thoughts" folded; open, a short list of steps joined by a thin line,
   ending in Done */
var UA_DOC = '<path d="M14 2.27V6.4c0 .56 0 .84.109 1.054a1 1 0 0 0 .437.437c.214.11.494.11 1.054.11h4.13M14 17H8m8-4H8m12-3.012V17.2c0 1.68 0 2.52-.327 3.162a3 3 0 0 1-1.311 1.311C17.72 22 16.88 22 15.2 22H8.8c-1.68 0-2.52 0-3.162-.327a3 3 0 0 1-1.311-1.311C4 19.72 4 18.88 4 17.2V6.8c0-1.68 0-2.52.327-3.162a3 3 0 0 1 1.311-1.311C6.28 2 7.12 2 8.8 2h3.212c.733 0 1.1 0 1.446.083.306.073.598.195.867.36.303.185.562.444 1.08.963l3.19 3.188c.518.519.777.778.963 1.081a3 3 0 0 1 .36.867c.082.346.082.712.082 1.446"/>';
var UA_DONE = '<path d="m7.5 12 3 3 6-6m5.5 3c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10"/>';
function uaIco(p) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; }
function stepText(s) {
  var src = TSRC[s.src] || TSRC.think;
  if (!s.src || s.src === 'think') return s.q;
  var verb = s.running ? (DOING[src.verb] || src.verb) : src.verb;
  if (s.src === 'cols' && /^1 column$/.test(s.count || '')) return verb + ' a column' + (s.q ? ': ' + s.q : '');
  return verb + ' ' + src.label + (s.q ? ': ' + s.q : '') + (!s.running && s.count ? ' · ' + s.count : '');
}
function thinkMsg(C, m, i) {
  var open = m.live || !!m.open;
  var rows = m.steps.map(function (s) { return '<div class="th-r' + (s.running ? ' run' : '') + (m.live ? ' new' : '') + '"><span class="th-ic">' + uaIco(UA_DOC) + '</span><p>' + esc(stepText(s)) + '</p></div>'; }).join('')
    + (m.live ? '' : '<div class="th-r"><span class="th-ic">' + uaIco(UA_DONE) + '</span><p>Done</p></div>');
  return '<div class="trc-host"><div class="th" data-open="' + open + '">'
    + '<button class="th-h" type="button" data-act="thinkToggle" data-chat="' + C.id + '" data-i="' + i + '" aria-expanded="' + open + '"' + (m.live ? ' disabled' : '') + '>'
    + '<span class="th-av" aria-hidden="true"><svg viewBox="0 0 48 48"><use href="#q-rail"/></svg></span>'
    + '<span class="th-l' + (m.live ? ' th-shim' : '') + '">' + (m.live ? 'Thinking' : 'Thoughts') + '</span>'
    + '<svg class="th-car" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6.667 10.196 2.667-2.192-2.667-2.142"/></svg></button>'
    + '<div class="trc-bw"><div class="trc-b"><div class="th-list">' + rows + '</div></div></div>'
    + '</div></div>';
}

/* what the reply says while columns are added: a sentence, not a list */
function colsMsg(C, m, i) {
  /* one line while the table fills in, past tense once it has: the answers are in the table */
  var b = m.names.map(function (n) { var k = n.indexOf(' ('); return '<b>' + esc(k < 0 ? n : n.slice(0, k)) + '</b>'; });
  var list = b.length === 1 ? b[0] : b.slice(0, -1).join(', ') + ' and ' + b[b.length - 1];
  var done = m.run && (m.run.finished || m.run.stopped != null), stopped = m.run && m.run.stopped != null && !m.run.finished;
  var noun = b.length === 1 ? ' column' : ' columns';
  var lead = m.first ? (done ? 'I’ve added the ' + list + noun + ' for what you asked. You can edit or remove ' + (b.length === 1 ? 'it from the column’s menu.' : 'them from each column’s menu.') : 'Adding the ' + list + noun + ' for what you asked.') : (done ? 'Added the ' : 'Adding the ') + list + noun + (done ? ' to the table.' : '.');
  if (stopped) lead = 'Added the ' + list + noun + '. Reading stopped after ' + nf(m.run.stopped) + ' of ' + nf(m.run.total || 0) + '; ask again, or use Run all, to read the rest.';
  return '<div class="msg-c"><p>' + lead + '</p>' + (done && i != null && endsTurn(C, i) ? botActs(C, i) : '') + (done && m.sugs && !askedSince(C, i) ? followUps(m.sugs) : '') + '</div>';
}

/* hover actions under a turn: copy and edit for yours, copy, retry and more for Clavia's */
function msgText(m) { if (m.paras) return m.paras.join('\n\n'); if (m.hparas) return m.hparas.map(function (p) { var d = document.createElement('div'); d.innerHTML = p.replace(/<br>/g, '\n'); return d.textContent; }).join('\n\n'); if (m.t) return m.t; if (m.names) { var n = m.names.map(function (x) { var k = x.indexOf(' ('); return k < 0 ? x : x.slice(0, k); }); return 'Added the ' + (n.length === 1 ? n[0] + ' column' : n.slice(0, -1).join(', ') + ' and ' + n[n.length - 1] + ' columns') + ' to the table.'; } var d = document.createElement('div'); d.innerHTML = m.sugOf ? sugLine(m) : m.html || ''; d.querySelectorAll('.chipc').forEach(function (c) { var nx = c.nextElementSibling; if (nx && nx.classList.contains('chipc')) c.insertAdjacentText('afterend', ','); }); return d.textContent.replace(/\s+,/g, ',').replace(/ {2,}/g, ' '); }
function userActs(C, i) {
  return '<div class="macts"><button class="mact" data-act="copyMsg" data-chat="' + C.id + '" data-i="' + i + '" aria-label="Copy" data-tip="Copy">' + I('copy', 'ico-14') + '</button><button class="mact" data-act="editMsg" data-chat="' + C.id + '" data-i="' + i + '" aria-label="Edit" data-tip="Edit">' + I('pencil', 'ico-14') + '</button></div>';
}
var THUMB = '<path d="M7 10v11M2.5 12.2v6.6A2.2 2.2 0 0 0 4.7 21h11.9a2.5 2.5 0 0 0 2.5-2.1l1.3-7.4A2.2 2.2 0 0 0 18.2 9H14V5.3A2.3 2.3 0 0 0 11.7 3L7 10H4.7a2.2 2.2 0 0 0-2.2 2.2z"/>';
function botActs(C, i) {
  var b = function (act, arg, label, ico, flip) { return '<button class="mact" data-act="' + act + '" data-chat="' + C.id + '" data-i="' + i + '" data-arg="' + esc(arg) + '" aria-label="' + label + '" data-tip="' + label + '">' + (flip ? '<span class="flip">' + uaIco(ico) + '</span>' : uaIco(ico)) + '</button>'; };
  return '<div class="macts bot">' + b('copyMsg', '', 'Copy message', '<rect x="8.5" y="8.5" width="12" height="12" rx="2.5"/><path d="M15.5 5.5v-.8A2.2 2.2 0 0 0 13.3 2.5H5.7A2.2 2.2 0 0 0 3.5 4.7v7.6a2.2 2.2 0 0 0 2.2 2.2h.8"/>') + b('stub', 'Rating an answer', 'Like message', THUMB) + b('stub', 'Rating an answer', 'Dislike message', THUMB, true) + '</div>';
}
/* the last of Clavia's messages before you speak again carries the actions for the turn */
function endsTurn(C, i) { var j = i + 1; while (C.msgs[j] && C.msgs[j].k === 'run') j++; /* run rows show nothing once done */ var nx = C.msgs[j]; return !nx || nx.k === 'u'; }
ACTS({
  copyMsg: function (el) {
    var m = getC(el.dataset.chat).msgs[+el.dataset.i], t = msgText(m);
    /* confirm only when the copy really worked; otherwise select the reply so it can be copied by hand */
    var own = m.k === 'u', n = own ? el.closest('.mu') && el.closest('.mu').querySelector('.msg-u') : el.closest('.msg-c');
    var fail = function () { if (n) { var r = document.createRange(); r.selectNodeContents(own ? n : n.querySelector('p') || n); var sl = getSelection(); sl.removeAllRanges(); sl.addRange(r); } toast(n ? 'Couldn’t copy. The ' + (own ? 'message' : 'reply') + ' is selected, so press Cmd+C or Ctrl+C to copy it.' : 'Couldn’t copy. Your browser blocked it.'); };
    try { navigator.clipboard.writeText(t).then(function () { toast('Copied'); }, fail); } catch (e) { fail(); }
  },
  editMsg: function (el) {
    var m = getC(el.dataset.chat).msgs[+el.dataset.i], ta = $('.t-foot textarea');
    if (!ta) return; ta.value = m.t; ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length);
    var b = ta.closest('form').querySelector('.send'); if (b) b.classList.add('on');
  }
});
ACTS({ thinkToggle: function (el) { var m = getC(el.dataset.chat).msgs[+el.dataset.i]; if (m.live) return; m.open = !m.open; render(); } });

/* follow-up suggestions, the way Claude and ChatGPT offer them: a quiet list
   under the answer, one question per row, gone once you ask something */
function followUps(qs) {
  return '<div class="fus" role="list" aria-labelledby="fus-h"><div class="fus-h" id="fus-h">Suggestions</div>' + qs.map(function (q) {
    return '<button class="fu" role="listitem" data-act="askSug" data-arg="' + esc(q) + '"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true" style="stroke-width:1.7"><path d="M15 10l5 5-5 5"/><path d="M4 4v7a4 4 0 0 0 4 4h12"/></svg><span>' + esc(q) + '</span></button>';
  }).join('') + '</div>';
}
/* the other way in: write columns yourself, in plain words, in the Column manager */
function colTip(C, withSugs) {
  return '<p class="fu-tip">You can also add columns yourself: use <button class="link" data-act="colMgrFromChat" data-chat="' + C.id + '">Add columns</button> in the table’s toolbar to write them, or let me draft them for you.</p>';
}
/* the link points at the real toolbar button rather than opening the dialog, so people learn where it lives */
ACTS({
  colMgrFromChat: function (el) {
    var C = getC(el.dataset.chat); if (!C || !C.tableId) return;
    S.tableId = C.tableId; S.tableOpen = true; var v = V(getT(C.tableId)); v.full = false;
    S.hintColMgr = Date.now(); render();
    var b = $('.tbar [data-act=colMgrMenu]'); if (b) b.focus({ preventScroll: true });
    setTimeout(function () { S.hintColMgr = 0; softRender(); }, 3000);
  }
});
/* suggestions only stay on the latest answer: once you have asked anything after it, they go */
function askedSince(C, i) { for (var j = i + 1; j < C.msgs.length; j++) if (C.msgs[j].k === 'u') return true; return false; }

/* the + menu in the composer: add documents first, then the other tools */
var PM_ICONS = {
  clip: '<path d="M21 11.5 12.6 19.9a5 5 0 0 1-7.1-7.1l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7l-8.5 8.5a1.7 1.7 0 0 1-2.4-2.4l7.8-7.8"/>',
  scope: '<path d="m10.1 9.6 9.6-5.2 1.5 2.8-9.6 5.2z"/><path d="m4.4 12.7 5.7-3.1 1.5 2.8-5.7 3.1z"/><path d="M2.8 13.6l1.6-.9 1.5 2.8-1.6.9z"/><path d="M11 13.6 8 21M12.2 13.2 15 21"/>',
  image: '<rect x="3" y="3" width="18" height="18" rx="2.5"/><circle cx="9" cy="9" r="1.8"/><path d="m21 15.5-4.5-4.5L6 21"/>',
  book: '<path d="M12 6.5C10.3 5 7.7 4.4 3 4.5v14c4.7-.1 7.3.5 9 2 1.7-1.5 4.3-2.1 9-2v-14c-4.7-.1-7.3.5-9 2z"/><path d="M12 6.5v14"/>',
  plug: '<path d="m17 7 3.5-3.5M14 4.5l5.5 5.5M8.3 10.2l5.5 5.5"/><path d="M15.5 11.6 12.4 14.7a4 4 0 0 1-5.6 0l-1.5-1.5a4 4 0 0 1 0-5.6l3.1-3.1"/><path d="m6 18-2.5 2.5"/>',
  sparkle: '<path d="M13 4.5 14.6 9a3 3 0 0 0 1.9 1.9L21 12.5l-4.5 1.6a3 3 0 0 0-1.9 1.9L13 20.5l-1.6-4.5a3 3 0 0 0-1.9-1.9L5 12.5l4.5-1.6A3 3 0 0 0 11.4 9z"/><path d="M5 3v4M3 5h4M5.5 17.5v3M4 19h3"/>'
};
function pmIco(n) { return '<svg class="pm-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + PM_ICONS[n] + '</svg>'; }
var MS_LOGO = '<svg class="pm-ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="2.5" width="9" height="9" fill="#F25022"/><rect x="12.5" y="2.5" width="9" height="9" fill="#7FBA00"/><rect x="2.5" y="12.5" width="9" height="9" fill="#00A4EF"/><rect x="12.5" y="12.5" width="9" height="9" fill="#FFB900"/></svg>';
function plusMenuHtml() {
  var row = function (act, arg, ico, t, more) { return '<button class="mi pm-i" role="menuitem" data-act="' + act + '" data-arg="' + esc(arg) + '">' + ico + '<span class="mt">' + esc(t) + '</span>' + (more ? '<svg class="pm-more" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>' : '') + '</button>'; };
  return row('plusDocs', 'upload', pmIco('clip'), 'Add photos and files') + row('plusDocs', 'sp', MS_LOGO, 'Add from SharePoint')
    + '<div class="msep"></div>' + row('stub', 'Deep research', pmIco('scope'), 'Deep research') + row('stub', 'Creating images', pmIco('image'), 'Create image')
    + '<div class="msep"></div>' + row('stub', 'Skills', pmIco('book'), 'Skills', true) + row('stub', 'Connectors', pmIco('plug'), 'Connectors', true)
    + '<div class="msep"></div>' + row('stub', 'Enhancing a prompt', pmIco('sparkle'), 'Enhance prompt');
}
ACTS({
  /* documents go to the open chat's table as rows, or start a new review table */
  plusDocs: function (el) {
    var tab = el.dataset.arg, kind = S.menu && S.menu.data, C = kind !== 'home' ? getC(S.chatId) : null;
    S.menu = null;
    if (C && C.tableId) openPicker({ mode: 'add', tableId: C.tableId });
    else if (C) { var i = -1; C.msgs.forEach(function (m, j) { if (m.btn && m.btn.act === 'addDocsChat') i = j; }); openPicker({ mode: 'new', chatId: C.id, i: i }); }
    else openPicker({ mode: 'new', chatId: null, i: -1 });
    S.pick.tab = tab; render();
  }
});
