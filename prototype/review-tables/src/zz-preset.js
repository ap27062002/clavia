
/* ---------- artboard 4: opens on a review table that is already made ----------
   It sends the standard request and picks "Use these documents", with every wait fast-forwarded,
   so the chat and the table are exactly what a person gets on artboard 3, ready at once. */
(function () {
  if (!window.PRESET_TABLE || window.PRESET_DEMO) return;
  var Q = 'Which NDAs renew in the next 90 days?', st = window.setTimeout, si = window.setInterval, n = 0, picked = false;
  window.setTimeout = function (f) { return st.apply(window, [f, 0].concat([].slice.call(arguments, 2))); };
  window.setInterval = function (f) { return si.apply(window, [f, 0].concat([].slice.call(arguments, 2))); };
  var finish = function () { clearInterval(poll); window.setTimeout = st; window.setInterval = si; S.scrollChat = true; render(); };
  ask(Q);
  var C = getC(S.chatId);
  var poll = si(function () {
    if (++n > 1500) return finish();
    if (!picked) {
      var i = C.msgs.findIndex(function (m) { return m.opts && m.opts.some(function (o) { return o.k === 'use'; }); });
      if (i < 0 || C.busy) return;
      ACT.askPick({ dataset: { chat: C.id, i: i, arg: C.msgs[i].opts.findIndex(function (o) { return o.k === 'use'; }) } }); picked = true; return;
    }
    var T = C.tableId && getT(C.tableId);
    if (T && !T.run.active && !T.colRun && !C.busy) finish();
  }, 10);
})();
