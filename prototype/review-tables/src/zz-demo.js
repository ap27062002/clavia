
/* ---------- artboard 4: a supplier review with real columns, full answers and full reasoning ----------
   Every answer and every reason is written from the document's own clauses; the source numbers point at them. */
function dmMoney(n) { return '$' + Math.round(n).toLocaleString('en-GB'); }
function dmPara(r, pid) { var p = cvPara(r, pid); return p ? p.t : ''; }
function dmPer(r) { var p = cvPara(r, r.T + '.2'); return (p && (/further periods of (\d+) months/.exec(p.t) || [])[1]) || r.tm; }
var DEMO_COLS = {
  dm_cap: { name: 'Liability cap', type: 'Free text', q: 'Is each party’s total liability capped? What is the cap, roughly what is it worth, and what sits outside it?',
    pids: function (r) { var c = capParas(r); return [c[2].id, c[0].id, c[1].id]; },
    ans: function (r) { var c = capOf(r), v = r.value, worth = r.cap === 'm12' ? dmMoney(v) : r.cap === 'x2' ? dmMoney(v * 2) : r.cap === 'm6' ? dmMoney(v / 2) : '';
      return 'Capped at ' + c.text.replace(/^the /, 'the ') + (worth ? ', about ' + worth + ' at current fees' : '') + '. The cap doesn’t cover death, personal injury or fraud, and lost profits and indirect losses are excluded altogether.'; },
    why: function (r, m) { var c = capParas(r), cp = capOf(r), v = r.value;
      return 'Clause ' + c[2].id + ' limits each party’s total liability to ' + cp.text + m(0) + '. '
        + (r.cap === 'm12' ? 'The annual fee in the payment clause is ' + dmMoney(v) + ', so the cap is worth about that much today. ' : r.cap === 'x2' ? 'The annual fee in the payment clause is ' + dmMoney(v) + ', so the cap is worth about ' + dmMoney(v * 2) + '. ' : r.cap === 'm6' ? 'The annual fee in the payment clause is ' + dmMoney(v) + ', so six months of fees is about ' + dmMoney(v / 2) + '. ' : '')
        + 'Clause ' + c[0].id + ' keeps death, personal injury caused by negligence and fraud outside the cap' + m(1) + ', and clause ' + c[1].id + ' excludes lost profit, lost revenue and indirect loss entirely' + m(2) + '. I found nothing in the schedules or amendments that changes these limits.'; } },
  dm_amt: { name: 'Cap amount', type: 'Money', q: 'Roughly what is the liability cap worth in dollars today?',
    pids: function (r) { var c = capParas(r), pg = COLDEF.pay.gen ? COLDEF.pay.gen(r) : genFor('pay', COLDEF.pay.q)(r); return [c[2].id].concat(pg.src ? [pg.src.pid] : []); },
    ans: function (r) { var v = r.value; return r.cap === 'usd1' ? '$1,000,000' : r.cap === 'm12' ? dmMoney(v) : r.cap === 'x2' ? dmMoney(v * 2) : r.cap === 'm6' ? dmMoney(v / 2) : null; },
    why: function (r, m) { var c = capParas(r), cp = capOf(r), v = r.value;
      if (r.cap === 'usd1') return 'Clause ' + c[2].id + ' fixes the cap at ' + cp.text + m(0) + '. It is a fixed figure, so it doesn’t move with the fees. At an annual fee of ' + dmMoney(v) + m(1) + ', the cap is about ' + (1000000 / v).toFixed(1) + ' times a year’s fees.';
      var mult = r.cap === 'm12' ? 1 : r.cap === 'x2' ? 2 : 0.5;
      return 'Clause ' + c[2].id + ' sets the cap at ' + cp.text + m(0) + '. The payment clause puts the annual fee at ' + dmMoney(v) + m(1) + '. ' + (mult === 1 ? 'Twelve months of fees is therefore about ' : mult === 2 ? 'Twice that is about ' : 'Six months of that is about ') + dmMoney(v * mult) + '. The figure moves if the fees change, so it is an estimate for today.'; } },
  dm_dead: { name: 'Notice deadline', type: 'Date', q: 'What is the last day we can give notice to stop the agreement renewing?',
    pids: function (r) { return [r.T + '.1', r.T + '.2']; },
    ans: function (r) { return r.a && r.dead ? fmt(r.dead) : 'None (doesn’t renew)'; },
    why: function (r, m) { var per = dmPer(r); return r.a
      ? 'The current term ends on ' + fmt(r.r) + ', counting ' + r.tm + ' months from the start date in clause ' + r.T + '.1' + m(0) + '. Clause ' + r.T + '.2 renews it for further periods of ' + per + ' months unless either party gives at least ' + r.nd + ' days’ written notice before then' + m(1) + '. Counting back ' + r.nd + ' days from ' + fmt(r.r) + ' gives ' + fmt(r.dead) + '. After that date the agreement renews for another ' + per + ' months.'
      : 'Clause ' + r.T + '.1 sets an initial term ending on ' + fmt(r.r) + m(0) + ', and clause ' + r.T + '.2 lets the agreement expire then unless both parties agree to extend it' + m(1) + '. Because it doesn’t renew by itself, there is no notice deadline.'; } },
  dm_nd: { name: 'Notice period', type: 'Number', q: 'How many days’ written notice is needed to stop the renewal?',
    pids: function (r) { return [r.T + '.2']; },
    ans: function (r) { return r.a ? r.nd + ' days' : 'None (doesn’t renew)'; },
    why: function (r, m) { return r.a
      ? 'Clause ' + r.T + '.2 renews the agreement unless either party gives at least ' + r.nd + ' days’ written notice before the end of the current term' + m(0) + '. The clause applies to both sides equally. I found no schedule or amendment that changes the period.'
      : 'Clause ' + r.T + '.2 says the agreement simply expires at the end of its term' + m(0) + ', so no notice period applies. Ending it on time needs no action from us.'; } },
  dm_term: { name: 'Termination rights', type: 'Free text', q: 'Can either party end the agreement early, with or without cause, and on what notice?', from: 'tfc',
    pids: function (r, g) { return (g.src && g.ans ? [g.src.pid] : []).concat([r.T + '.3']); },
    ans: function (r, g) { var a = g.ans || '', d = (/(\d+) days/.exec(a) || [])[1];
      if (/^Yes/.test(a)) return 'We can end it without cause on ' + d + ' days’ written notice; the supplier can’t. Either party can also end it at once for a material breach not put right within 30 days.';
      if (/either party can/.test(a)) return 'Either party can end it without cause on ' + d + ' days’ written notice, and either can end it at once for a material breach not put right within 30 days.';
      return 'Either party can end it at once if the other commits a material breach and doesn’t put it right within 30 days. Neither side can end early without cause.'; },
    why: function (r, m, g) { var a = g.ans || '', d = (/(\d+) days/.exec(a) || [])[1], cl = g.src ? g.src.pid : '';
      if (/^Yes|either party can/.test(a)) return 'Clause ' + cl + ' lets ' + (/^Yes/.test(a) ? 'us, as the customer,' : 'either party') + ' end the agreement for convenience by giving ' + d + ' days’ written notice' + m(0) + '. ' + (/^Yes/.test(a) ? 'The supplier has no matching right. ' : '') + 'Separately, clause ' + r.T + '.3 lets either party end it at once for a material breach that isn’t remedied within 30 days of being asked' + m(1) + '. I found no amendment that changes either right.';
      return 'Clause ' + r.T + '.3 lets either party end the agreement immediately by written notice if the other commits a material breach and fails to remedy it within 30 days of being asked' + m(0) + '. I checked the rest of the agreement, the schedules and the amendments for a right to end for convenience and found none. So the only way out before the term ends is a breach that isn’t fixed in time.'; } },
  dm_exit: { name: 'Exit without cause', type: 'Pick list', options: ['Us only', 'Either party', 'Neither'], q: 'Who can end the agreement without cause?', from: 'tfc',
    pids: function (r, g) { return g.src && g.ans ? [g.src.pid] : [r.T + '.3']; },
    ans: function (r, g) { var a = g.ans || ''; return /^Yes/.test(a) ? 'Us only' : /either party can/.test(a) ? 'Either party' : 'Neither'; },
    why: function (r, m, g) { var a = g.ans || '', d = (/(\d+) days/.exec(a) || [])[1], cl = g.src ? g.src.pid : '';
      if (/^Yes/.test(a)) return 'Clause ' + cl + ' gives us, as the customer, the right to end for convenience on ' + d + ' days’ written notice' + m(0) + '. The supplier has no matching right, so the answer is Us only.';
      if (/either party can/.test(a)) return 'Clause ' + cl + ' lets either party end for convenience on ' + d + ' days’ written notice' + m(0) + ', so the answer is Either party.';
      return 'The only termination right is clause ' + r.T + '.3, which needs a material breach that isn’t remedied within 30 days' + m(0) + '. I found no right to end for convenience anywhere in the agreement or its amendments, so the answer is Neither.'; } },
  dm_coc: { name: 'Change of control', type: 'Pick list', options: ['Consent needed', 'Notice only'], q: 'If the supplier changes control, do they need our consent or only tell us?', from: 'coc',
    ans: function (r, g) { return /consent/i.test(g.ans || '') ? 'Consent needed' : 'Notice only'; },
    why: function (r, m, g) { var q = String((g.src && g.src.quote) || '').replace(/^[\d.]+\s*/, ''), cl = g.src ? g.src.pid : '';
      return 'Clause ' + cl + ' deals with a change of control of the supplier: “' + q.replace(/\.$/, '') + '”' + m(0) + '. ' + (/consent/i.test(g.ans || '') ? 'So the supplier can’t change hands without asking us first, and the same clause lets us end the agreement if it does. That makes it a real point of leverage in a sale.' : 'That is a duty to tell us, not a need for our consent. I found no clause that lets us end the agreement because of a change of control, so the agreement carries on with the new owner.'); } }
};
function dmGen(k) {
  var D = DEMO_COLS[k];
  return function (r) {
    var g = D.from ? (COLDEF[D.from].gen ? COLDEF[D.from].gen(r) : genFor(D.from, COLDEF[D.from].q)(r)) : {};
    var pids = D.pids ? D.pids(r, g) : (g.src ? [g.src.pid] : []), p0 = cvPara(r, pids[0]);
    var src = g.src || (p0 ? { cl: 'Clause ' + pids[0], head: p0.h, page: p0.page, pid: pids[0], quote: pids[0] + ' ' + p0.t } : null);
    var a = D.ans(r, g), w = D.why(r, function () { return ''; }, g);
    return a == null ? { nf: true, why: w, dmPids: pids, dmG: g } : { ans: a, src: src, why: w, dmPids: pids, dmG: g };
  };
}
/* each answer keeps the clauses it rests on, in the order its reasoning uses them */
var DM_GENCELL = genCell;
genCell = function (T, doc, key) { var c = DM_GENCELL(T, doc, key); if (c && DEMO_COLS[key]) { var g = dmGen(key)(doc); c.dmPids = g.dmPids; c.dmG = g.dmG; } return c; };
var DM_SRC = cvSources;
cvSources = function (T, id, key) {
  var x = T.cells[id] && T.cells[id][key]; if (!x || !DEMO_COLS[key] || !x.dmPids) return DM_SRC(T, id, key);
  var r = DOCS[id]; return x.dmPids.map(function (pid) { var p = cvPara(r, pid); if (p) p.doc = id; return p; }).filter(Boolean);
};
var DM_LONG = cdLongWhy;
cdLongWhy = function (T, id, key, cell) {
  var D = DEMO_COLS[key]; if (!D || !cell.dmPids) return DM_LONG(T, id, key, cell);
  var mark = function (i) { return '\u0001' + i + '\u0002'; };
  return esc(D.why(DOCS[id], mark, cell.dmG || {})).replace(/\u0001(\d+)\u0002/g, function (m, i) { return cvMark(+i); });
};

(function () {
  if (!window.PRESET_DEMO) return;
  var Q = 'Review our supplier master agreements before renewal season: liability caps, renewal notice deadlines, termination rights and change of control.';
  var st = window.setTimeout, si = window.setInterval, n = 0, picked = false, built = false;
  window.setTimeout = function (f) { return st.apply(window, [f, 0].concat([].slice.call(arguments, 2))); };
  window.setInterval = function (f) { return si.apply(window, [f, 0].concat([].slice.call(arguments, 2))); };
  var finish = function () { clearInterval(poll); window.setTimeout = st; window.setInterval = si; S.scrollChat = true; render(); };
  ask(Q);
  var C = getC(S.chatId);
  var poll = si(function () {
    if (++n > 3000) return finish();
    if (!picked) { var i = C.msgs.findIndex(function (m) { return m.opts && m.opts.some(function (o) { return o.k === 'use'; }); }); if (i < 0 || C.busy) return;
      ACT.askPick({ dataset: { chat: C.id, i: i, arg: C.msgs[i].opts.findIndex(function (o) { return o.k === 'use'; }) } }); picked = true; return; }
    var T = C.tableId && getT(C.tableId); if (!T || T.run.active || T.colRun || C.busy) return;
    if (!built) {
      built = true;
      /* the request's own columns give way to the five review columns */
      var at = C.msgs.findIndex(function (m) { return m.k === 'table'; }); C.msgs = C.msgs.slice(0, at + 1);
      T.cols = []; liveDocs(T).forEach(function (id) { T.cells[id] = {}; });
      T.name = 'Supplier agreements: renewal season review'; C.title = T.name; C.named = true;
      var keys = Object.keys(DEMO_COLS), custom = {}; keys.forEach(function (k) { custom[k] = { name: DEMO_COLS[k].name, type: DEMO_COLS[k].type, q: DEMO_COLS[k].q, gen: dmGen(k) }; if (DEMO_COLS[k].options) custom[k].options = DEMO_COLS[k].options.slice(); });
      addColumns(T, keys, custom); return;
    }
    var ids = liveDocs(T), cnt = function (f) { return ids.filter(f).length; }, pl2 = function (n, a, b) { return n + ' ' + (n === 1 ? a : b); };
    var soon = cnt(function (id) { var r = DOCS[id]; return r.a && r.dead && r.dead - TODAY0() <= 90 * 864e5 && r.dead >= TODAY0(); });
    var noExit = cnt(function (id) { var x = T.cells[id].dm_term; return x && /Neither side/.test(x.ans); }), ours = cnt(function (id) { var x = T.cells[id].dm_term; return x && /^We can end/.test(x.ans); });
    var consent = cnt(function (id) { var x = T.cells[id].dm_coc; return x && x.ans === 'Consent needed'; });
    C.msgs.push({ k: 'c', t: 'I’ve set up seven columns for the review: Liability cap, Cap amount, Notice deadline, Notice period, Termination rights, Exit without cause and Change of control, and read all ' + ids.length + ' agreements.' });
    C.msgs.push({ k: 'c', t: 'Three things stand out. ' + pl2(soon, 'agreement has its', 'agreements have their') + ' renewal notice deadline in the next 90 days, so those decisions are due now. ' + noExit + ' of the ' + ids.length + ' give us no way to end early without cause (we can walk away on notice from ' + ours + '), so for most suppliers the renewal notice is our main lever. And ' + pl2(consent, 'supplier needs', 'suppliers need') + ' our consent before a change of control, so a sale of any of them would come to us first.' });
    /* a few cells carry short comments: some single, some with replies, some with two or three threads */
    (function () {
      var rows = rowOrder(T), add = function (ri, key, threads) {
        var id = rows[ri], x = id != null && T.cells[id] && T.cells[id][key]; if (!x) return;
        threads.forEach(function (th) {
          var w = clock(), t = { id: 'c' + (uidN++), who: th.who, t: th.t, when: w, replies: [] }; x.hist.push({ who: PEOPLE[th.who].name, what: 'commented', body: th.t, when: w });
          (th.replies || []).forEach(function (r) { var w2 = clock(); t.replies.push({ who: r[0], t: r[1], when: w2 }); x.hist.push({ who: PEOPLE[r[0]].name, what: 'replied', body: r[1], when: w2 }); });
          if (th.res) { t.res = th.res; x.hist.push({ who: PEOPLE[th.res].name, what: 'resolved a comment', when: clock() }); }
          cmThreads(x).unshift(t);
        });
      };
      add(0, 'dm_cap', [{ who: 'grace', t: 'Cap looks low for a hosting supplier.', replies: [['matt', 'Agreed, raise it at renewal.']] }]);
      add(1, 'dm_amt', [{ who: 'roger', t: 'Fixed $1m, not linked to fees.' }]);
      add(1, 'dm_dead', [{ who: 'grace', t: 'Diary this for 25 Nov.' }, { who: 'matt', t: 'Supplier asked to extend early.', replies: [['grace', 'Let’s wait for the pricing proposal.']] }]);
      add(2, 'dm_term', [{ who: 'matt', t: 'No exit without cause here.' }, { who: 'roger', t: 'Can we add a 90-day exit?', replies: [['matt', 'I’ll ask in the renewal.'], ['roger', 'Thanks.']] }, { who: 'grace', t: 'Check the side letter first.', res: 'matt' }]);
      add(3, 'dm_coc', [{ who: 'roger', t: 'Notice only, no consent right.' }]);
      add(4, 'dm_exit', [{ who: 'grace', t: 'Is “Neither” right? See 14.3.', replies: [['matt', 'Yes, 14.3 is breach only.']] }]);
      add(5, 'dm_nd', [{ who: 'matt', t: '60 days is tight for us.' }, { who: 'grace', t: 'Same as last year.' }]);
      add(6, 'dm_cap', [{ who: 'roger', t: 'Compare with the MSA template.' }]);
    })();
    finish();
  }, 10);
})();
