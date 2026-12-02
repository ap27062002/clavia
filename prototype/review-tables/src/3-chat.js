/* ================================================================
   Ask Clavia: home, chats, the proposal card, follow-ups.
 ================================================================ */
function renderHome() {
  return '<div class="home"><div class="home-in">'
    + '<svg class="home-quill" viewBox="0 0 48 48" aria-hidden="true"><use href="#q-paper"/></svg>'
    + '<h1>How can I help you today?</h1>'
    + composer('home', 'Ask anything, or hand over a piece of work…')
    + '</div></div>';
}
function composer(kind, ph) {
  var T = curT();
  var ctx = '';
  var att = (S.att && S.att[kind]) || [], typed = (kind === 'home' && S.homeText) || att.length;
  return '<form class="composer' + (att.length ? ' has-att' : '') + (typed ? ' typed' : '') + '" onsubmit="return false">' + ctx + (att.length ? attChips(att, kind) : '')
    + '<label class="sr" for="cmp-' + kind + '">Message</label><textarea id="cmp-' + kind + '" rows="' + (kind === 'home' ? 2 : 1) + '" placeholder="' + ph + '" data-in="cmp" data-enter="send" data-kind="' + kind + '">' + esc(kind === 'home' ? (S.homeText || '') : '') + '</textarea>'
    + '<div class="cmp-row"><button type="button" class="ib plus-b' + (S.menu && S.menu.kind === 'plus' && S.menu.data === kind ? ' open' : '') + (kind !== 'home' && getC(S.chatId) && getC(S.chatId).nudge ? ' nudge' : '') + '" data-act="plusMenu" aria-label="Add files and more" aria-haspopup="menu" aria-expanded="' + !!(S.menu && S.menu.kind === 'plus' && S.menu.data === kind) + '">' + I('plus') + '</button><span class="grow"></span>'
    + '<button type="button" class="ib mic-b" data-act="stub" data-arg="Dictation" aria-label="Dictate" data-tip="Dictate"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true" style="stroke-width:1.6"><rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5v4"/></svg></button>'
    + '<button type="button" class="send' + (typed ? ' on' : '') + '" data-act="send" data-kind="' + kind + '" aria-label="Send">' + I('arrowUp', 'ico-14') + '</button></div></form>';
}
INPUT.cmp = function (el) { if (el.dataset.kind === 'home') S.homeText = el.value; var f = el.closest('form'), b = f.querySelector('.send'), on = !!el.value.trim() || !!((S.att || {})[el.dataset.kind] || []).length; if (b) b.classList.toggle('on', on); f.classList.toggle('typed', on); };

/* ---------- chat page: thread alone, or chat beside the table ---------- */
function renderChatPage() {
  var C = getC(S.chatId); if (!C) return '';
  var T = C.tableId && getT(C.tableId);
  if (T && S.tableOpen) { S.tableId = T.id; return renderSplit(C, T); }
  return '<div class="thread"><div class="t-head"><button class="t-title" data-act="stub" data-arg="Renaming a chat"><span>' + esc(C.title) + '</span>' + I('chevD', 'ico-12') + '</button><span class="grow"></span>'
    + '<button class="btn btn-g btn-sm" data-act="stub" data-arg="Sharing a whole chat">' + I('lock', 'ico-14') + 'Share</button><button class="ib" aria-label="More" data-act="stub" data-arg="The chat menu">' + I('more') + '</button></div>'
    + '<div class="t-scroll" data-keep="thread' + C.id + '"><div class="t-col">' + renderMessages(C, false) + '</div></div>'
    + '<div class="t-foot">' + composer('thread', 'Ask anything…') + '</div></div>';
}
function renderMessages(C, compact) {
  return C.msgs.map(function (m, i) {
    switch (m.k) {
      case 'u': return '<div class="mu">' + (m.files ? attChips(m.files) : '') + (m.t ? '<div class="msg-u">' + esc(m.t) + '</div>' : '') + userActs(C, i) + '</div>';
      case 'ask': return askCard(C, m, i);
      case 'trace': return '<button class="trace" data-act="stub" data-arg="The steps list">' + esc(m.t) + ' ' + I('chevR', 'ico-12') + '</button>';
      case 'c':
        return '<div class="msg-c">' + (m.paras ? m.paras.map(function (p) { return '<p>' + esc(p).replace(/\n/g, '<br>') + '</p>'; }).join('') : m.hparas ? m.hparas.map(function (p) { return '<p>' + p + '</p>'; }).join('') : '<p>' + (m.sugOf ? sugLine(m) : m.html || esc(m.t)) + '</p>') + (m.btn ? '<div><button class="btn btn-sm' + (m.btn.primary ? ' btn-p' : '') + '" data-act="' + m.btn.act + '" data-arg="' + esc(m.btn.arg || '') + '" data-chat="' + C.id + '" data-i="' + i + '">' + (m.btn.icon ? I(m.btn.icon, 'ico-14') : '') + esc(m.btn.label) + '</button></div>' : '') + (m.tip ? colTip(C, m.sugs && !askedSince(C, i)) : '') + (endsTurn(C, i) ? botActs(C, i) : '') + (m.sugs && !askedSince(C, i) ? followUps(m.sugs) : '') + (m.pills && !askedSince(C, i) ? pillsHtml(C, m.pills) : '') + '</div>';
      case 'proposal': return '<div class="msg-c">' + proposalCard(C, m, i) + '</div>';
      case 'table': return '<div class="msg-c">' + tableCard(C, getT(m.tableId), compact) + '</div>';
      case 'offer': return '<div class="msg-c">' + offerCard(C, m, i) + '</div>';
      case 'cols': return colsMsg(C, m, i);
      case 'think': return thinkMsg(C, m, i);
      case 'run': return runMsg(C, m, i);
    }
    return '';
  }).join('');
}

/* ---------- the New review table card ---------- */
function sideSplit(ids) { var k = { Buyer: 0, Seller: 0 }; ids.forEach(function (id) { k[DOCS[id].s]++; }); return k; }
function minutesFor(n, cols) { return Math.max(1, Math.round(n * cols / 4000)); }
function proposalCard(C, P, i) {
  var cfg = P.cfg, n = cfg.docs.length, over = n > MAX_DOCS, mine = C.owner === S.viewer;
  if (P.state === 'cancelled') return '<p class="trace">Cancelled. Nothing ran. ' + (mine ? '<button class="link" data-act="reopenProposal" data-chat="' + C.id + '" data-i="' + i + '">Show the set-up again</button>' : '') + '</p>';
  if (P.state === 'ran') return '';
  var row = function (k, label, val, act) { return '<div class="ntc-r" data-k="' + k + '"><span class="k">' + label + '</span><div class="v">' + val + '</div>' + (act || '<span></span>') + '</div>'; };
  var ch = function (act, label, cls) { return mine ? '<button class="btn ' + (cls || 'btn') + ' btn-sm" data-act="' + act + '" data-chat="' + C.id + '" data-i="' + i + '">' + label + '</button>' : ''; };
  var dflt = cfg.name === 'New review table', nm = dflt ? (C.title && C.title !== 'New review table' && C.title !== 'New chat' ? C.title : 'Contracts review') : cfg.name;
  var h = '<section class="ntc" aria-label="New review table"><div class="ntc-h"><span class="ntc-i">' + I('table') + '</span><div class="ntc-hn">' + (P.editName && mine
    ? '<div class="ntc-name"><label class="sr" for="tn-' + i + '">Table name</label><input class="inp" id="tn-' + i + '" value="' + esc(nm) + '" placeholder="Name this table" data-enter="tnSave" data-chat="' + C.id + '" data-i="' + i + '" autofocus><button class="ib" data-act="tnSave" data-chat="' + C.id + '" data-i="' + i + '" aria-label="Save name">' + I('check', 'ico-14') + '</button></div>'
    : '<div class="ntc-name"><span class="ttl">' + esc(nm) + '</span>' + (mine ? '<button class="ib ntc-pen" data-act="tnEdit" data-chat="' + C.id + '" data-i="' + i + '" aria-label="Rename table" data-tip="Rename">' + I('pencil', 'ico-12') + '</button>' : '') + '</div>') + '</div><span class="ntc-tag">New</span></div><div class="ntc-rows">';
  if (!n) h += row('docs', 'Documents', '<span>None selected yet</span>', ch('pickDocs', 'Add', 'btn'));
  else h += row('docs', 'Documents', '<span>' + n.toLocaleString('en-GB') + ' contract' + (n === 1 ? '' : 's') + ' added</span>'
    + (over ? '<span class="s" style="color:var(--bad-ink)">' + n.toLocaleString('en-GB') + ' is over the ' + MAX_DOCS.toLocaleString('en-GB') + ' limit. Change the set to narrow it by type, side, dates or vault.</span>' : ''), ch('pickDocs', 'Change'));
  if (!cfg.cols.length) h += row('cols', 'Columns', '<span>None selected yet</span>', ch('editCols', 'Add', 'btn'));
  else h += row('cols', 'Columns', '<span>' + cfg.cols.length + ' column' + (cfg.cols.length === 1 ? '' : 's') + ' added</span>', ch('editCols', 'Change'));
  {
    var sp = sideSplit(cfg.docs), dpas = cfg.docs.filter(function (id) { return DOCS[id].t === 'DPA'; }).length;
        h += row('side', 'Our side', '<div class="sdl">' + ['Buyer', 'Seller'].map(function (k) { return '<span><i class="sd-' + k + '"></i>' + k + ' <b class="tnum">' + sp[k].toLocaleString('en-GB') + '</b></span>'; }).join('') + '</div>');
    if (cfg.pb) { var pu = pbUsage(cfg); h += row('pb', 'Playbooks', '<span>' + (pu.names.length ? pu.names.length + ' playbook' + (pu.names.length === 1 ? '' : 's') + ' added' : 'None selected yet') + '</span>', mine ? '<button class="btn btn-sm" data-act="pickPb" data-chat="' + C.id + '" data-i="' + i + '">Change</button>' : ''); }
    else h += row('pb', 'Playbooks', '<span>None selected yet</span>', mine ? '<button class="btn btn-sm" data-act="addPb" data-chat="' + C.id + '" data-i="' + i + '">Add</button>' : '');
  }
  var rv = reviewersOf(cfg), left = ['grace', 'roger', 'matt', 'sofia', 'priya'].filter(function (p) { return rv.indexOf(p) < 0; });
  h += row('chk', 'Reviewers', '<div class="rvl">' + rv.map(function (p) { return '<span class="rvp">' + av(p, 'av-16') + esc(PEOPLE[p].name) + (mine && rv.length > 1 ? '<button class="rvx" data-act="rvDel" data-chat="' + C.id + '" data-i="' + i + '" data-arg="' + p + '" aria-label="Remove ' + esc(PEOPLE[p].name) + '">' + I('x', 'ico-12') + '</button>' : '') + '</span>'; }).join('')
    + (mine && left.length ? '<label class="sr" for="rvadd-' + i + '">Add a reviewer</label><select id="rvadd-' + i + '" class="ntc-sel rv-add" data-change="rvAdd" data-chat="' + C.id + '" data-i="' + i + '"><option value="">+ Add</option>' + left.map(function (p) { return '<option value="' + p + '">' + PEOPLE[p].name + '</option>'; }).join('') + '</select>' : '') + '</div>');
  var ready = n && !over, nocols = !cfg.cols.length && !cfg.pb;
  h += '</div><div class="ntc-f"><span class="ntc-note">' + (ready ? nocols ? 'Creates the table with ' + n + ' contract rows.' : 'About ' + minutesFor(n, cfg.cols.length + (cfg.pb ? 1 : 0)) + ' minute' + (minutesFor(n, cfg.cols.length + (cfg.pb ? 1 : 0)) > 1 ? 's' : '') + '. Clavia will let you know once it is ready.' : !n ? '' : 'Narrow the set to ' + MAX_DOCS.toLocaleString('en-GB') + ' or fewer to run.') + '</span>'
    + (mine ? '<button class="btn" data-act="cancelRun" data-chat="' + C.id + '" data-i="' + i + '">Cancel</button><button class="btn btn-p" data-act="run" data-chat="' + C.id + '" data-i="' + i + '"' + (ready ? '' : ' disabled') + '>' + I('table', 'ico-14') + (nocols ? 'Create table' : 'Run') + '</button>' : '') + '</div></section>';
  return h;
}
/* several people can check answers; the first one listed is the main reviewer */
function reviewersOf(cfg) { return cfg.checkers || (cfg.checker ? [cfg.checker] : []); }
CHANGE.rvAdd = function (el) { if (!el.value) return; var P = getC(el.dataset.chat).msgs[+el.dataset.i], rv = reviewersOf(P.cfg).slice(); if (rv.indexOf(el.value) < 0) rv.push(el.value); P.cfg.checkers = rv; render(); };
ACTS({ rvDel: function (el) { var P = getC(el.dataset.chat).msgs[+el.dataset.i], rv = reviewersOf(P.cfg).filter(function (p) { return p !== el.dataset.arg; }); if (rv.length) P.cfg.checkers = rv; render(); } });
function msgOf(el) { var C = getC(el.dataset.chat); return { C: C, P: C.msgs[+el.dataset.i] }; }
ACTS({
  run: function (el) { var x = msgOf(el); var T = runProposal(x.C, x.P); S.tableId = T.id; S.tableOpen = true; S.railMin = true; if (T.cols.length) startRun(T); else { startRun(T, true); onRunDone(T); } render(); },
  cancelRun: function (el) {
    var x = msgOf(el), C = x.C, i = +el.dataset.i, prev = C.msgs[i - 1];
    if (prev && prev.k === 'c' && prev.t === 'Choose the contracts and the columns, then Run.') {
      C.msgs.splice(i - 1, 2);
      if (!C.msgs.length) { var k = CHATS.indexOf(C); if (k >= 0) CHATS.splice(k, 1); S.page = 'home'; S.chatId = null; S.tableId = null; S.tableOpen = false; }
      render(); var t = $('#cmp-home') || $('.t-foot textarea'); if (t) t.focus(); return;
    }
    x.P.state = 'cancelled'; render();
  },
  reopenProposal: function (el) { msgOf(el).P.state = 'open'; render(); },
  togglePb: function (el) { var P = msgOf(el).P; P.cfg.pb = !P.cfg.pb; render(); },
  tnEdit: function (el) { var P = msgOf(el).P; P.editName = true; render(); var x = $('#tn-' + el.dataset.i); if (x) { x.focus(); x.select(); } },
  tnSave: function (el) { var P = msgOf(el).P, x = $('#tn-' + el.dataset.i), v = x ? x.value.trim() : ''; if (v) P.cfg.name = v; P.editName = false; render(); },
  pickDocs: function (el) { var x = msgOf(el); openPicker({ mode: 'proposal', chatId: x.C.id, i: +el.dataset.i }); },
  editCols: function (el) { var x = msgOf(el); openCols({ mode: 'proposal', chatId: x.C.id, i: +el.dataset.i }); },
  addPb: function (el) { var x = msgOf(el); openPbMap({ mode: 'proposal', chatId: x.C.id, i: +el.dataset.i, enable: true }); },
  pickPb: function (el) { var x = msgOf(el); openPbMap({ mode: 'proposal', chatId: x.C.id, i: +el.dataset.i }); }
});

/* ---------- the table card in the thread ---------- */
function timeLeft(T) { var m = (T.docs.length - T.run.p) / T.docs.length * minutesFor(T.docs.length, T.cols.length); return m < 0.9 ? 'Less than a minute left' : 'About ' + Math.ceil(m) + ' min left'; }
/* the table in the thread: one line, like a file reference */
function tableCard(C, T, compact) {
  if (!T) return '';
  var open = S.tableOpen && S.tableId === T.id, running = T.run.active || T.colRun, n = liveDocs(T).length, nc = T.cols.filter(function (c) { return c !== 'pb'; }).length;
  return '<button class="tref' + (open ? ' on' : '') + '" data-act="openTable" data-arg="' + T.id + '" aria-label="Open ' + esc(T.name) + '"><span class="tref-i" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="18" rx="4" fill="#2F7D52"/><path d="M2 9h20M9 9v12M15.5 9v12" stroke="#fff" stroke-width="1.4"/></svg></span><span class="tref-t"><b>' + esc(T.name) + '</b><span>Review table · ' + pl(n, 'document') + (nc ? ' · ' + nc + ' column' + (nc === 1 ? '' : 's') : '') + (running ? ' · reading' : '') + '</span></span></button>';
}
function offerCard(C, m, i) {
  var T = getT(C.tableId), names = m.keys ? m.keys.map(function (k) { return m.custom && m.custom[k] ? m.custom[k].name : COLDEF[k].name; }) : [m.label], one = names.length === 1;
  if (m.state === 'added') return m.keys ? '' : '<p class="trace">' + I('check', 'ico-12') + ' Added the column ' + esc(m.label) + '.</p>';
  if (m.state === 'no') return '<p class="trace">No column added.</p>';
  if (m.keys) {
    var n = T ? liveDocs(T).length : 0;
    return '<section class="ttc ofr" aria-label="Add a column"><div class="ofr-b"><span class="ntc-i">' + I('colAdd') + '</span><div class="grow"><div class="nm">' + (one ? 'Add ' + aOrAn(names[0]) + ' ' + esc(names[0].replace(/\?$/, '')) + ' column?' : 'Add ' + esc(listNames(names.map(function (x) { return x.replace(/\?$/, ''); }))) + ' columns?') + '</div><div class="mt">The table doesn’t have ' + (one ? 'this' : 'these') + ' yet. I’ll fill ' + (one ? 'it' : 'them') + ' in for ' + (n === 1 ? 'the document' : 'all ' + pl(n, 'document')) + (isQuery(m.q) ? ', then answer your question' : '') + '.</div></div></div>'
      + '<div class="ofr-f"><button class="btn btn-sm" data-act="offerNo" data-chat="' + C.id + '" data-i="' + i + '">Not now</button><button class="btn btn-p btn-sm" data-act="offerAdd" data-chat="' + C.id + '" data-i="' + i + '">Add column' + (one ? '' : 's') + '</button></div></section>';
  }
  return '<section class="ttc offer"><div class="ttc-h"><span class="ntc-i">' + I('colAdd') + '</span><div class="grow"><div class="nm">Add column: ' + esc(m.label) + '?</div><div class="mt">' + esc(COLDEF[m.col].q) + ' Clavia will read: ' + esc(COLDEF[m.col].reads) + '.</div></div>'
    + '<button class="btn btn-sm" data-act="offerNo" data-chat="' + C.id + '" data-i="' + i + '">No thanks</button><button class="btn btn-p btn-sm" data-act="offerAdd" data-chat="' + C.id + '" data-i="' + i + '">Add column</button></div></section>';
}
ACTS({
  openTable: function (el) { S.tableId = el.dataset.arg; S.tableOpen = true; var C = getC(S.chatId); if (C) C.unseen = false; render(); },
  openChatId: function (el) { var C = getC(el.dataset.arg); if (!C) return; S.page = 'chat'; S.chatId = C.id; C.unseen = false; S.tableId = C.tableId || null; S.tableOpen = !!C.tableId && !!C._wasOpen; S.panel = false; S.pop = false; S.sel = null; S.doc = null; S.queue = null; S.toast = null; S.scrollChat = !S.tableOpen; render(); },
  /* a table shared with you opens beside a chat of your own, so you can ask Clavia about it */
  openShared: function (el) {
    var T = getT(el.dataset.arg), C = CHATS.find(function (c) { return c.shared && c.owner === S.viewer && c.tableId === T.id; });
    if (!C) {
      C = newChat(S.viewer, T.name); C.shared = true; C.named = true; C.tableId = T.id; C._wasOpen = true;
      var own = PEOPLE[T.owner].name.split(' ')[0];
      C.msgs.push({ k: 'c', paras: [own + ' shared this table with you. Ask me about it and I’ll answer from its columns, with every answer linked to its cell.', 'Only ' + own + ' can add or change columns.'] });
    }
    S.page = 'chat'; S.chatId = C.id; S.tableId = T.id; S.tableOpen = true; S.panel = false; S.pop = false; S.sel = null; S.doc = null; S.queue = null; delete T.unseen[S.viewer]; render();
  },
  retryRows: function (el) { var T = getT(el.dataset.arg); var ids = Object.keys(T.run.failed); toast('Reading the file again…'); setTimeout(function () { ids.forEach(function (id) { retryRow(T, +id); }); toast(ids.length + ' row read: ' + DOCS[ids[0]].n); }, 900); },
  offerNo: function (el) { msgOf(el).P.state = 'no'; render(); },
  offerAdd: function (el) { var x = msgOf(el); var T = getT(x.C.tableId); x.P.state = 'added'; addColumns(T, [x.P.col]); S.tableOpen = true; render(); },
  plusMenu: function (el) { var Cn = getC(S.chatId); if (Cn && el.closest('.t-foot')) Cn.nudge = false; var b = el.getBoundingClientRect(), hgt = 332, up = b.top > hgt + 16; openMenu(el, plusMenuHtml, 'plus', el.closest('form').querySelector('textarea').dataset.kind, { w: 240, h: hgt, cls: 'pm', y: up ? b.top - hgt - 8 : b.bottom + 8, noFocus: !S.kbClick }); },
  direct: function () {
    S.menu = null;
    var C = newChat(S.viewer, 'New review table');
    C.msgs.push({ k: 'u', t: 'Review documents in a table' });
    startReview(C, null);
    S.page = 'chat'; S.chatId = C.id; S.tableOpen = false; S.tableId = null; render();
  },
  fillQ: function (el) { S.homeText = el.dataset.arg; render(); var t = $('#cmp-home'); if (t) { t.focus(); t.setSelectionRange(t.value.length, t.value.length); } },
  send: function (el) {
    var kind = el.dataset.kind, ta = $('#cmp-' + kind), t = ta && ta.value.trim(), att = (S.att && S.att[kind]) || []; if (!t && !att.length) return;
    ta.value = ''; ta.blur(); if (S.att) S.att[kind] = [];
    if (kind === 'home') { S.homeText = ''; if (att.length) sendWithDocs(null, t, att); else ask(t); return; }
    var C = getC(S.chatId); if (!C) return;
    if (att.length) { sendWithDocs(C, t, att); return; }
    C.msgs.push({ k: 'u', t: t });
    if (C.tableId) followUp(C, getT(C.tableId), t); else routeAsk(C, t);
    S.scrollChat = true; render();
  }
});

/* ---------- what Clavia does with a question ---------- */
function findCounterparty(t) {
  var low = t.toLowerCase(), best = null;
  DOCS.forEach(function (d) { var c = d.cp.toLowerCase(); if (c.length > 3 && low.indexOf(c) >= 0 && (!best || c.length > best.length)) best = d.cp; });
  if (best) return best;
  var w = low.match(/\bwith ([a-z][a-z&.\- ]{2,30})/); if (w) { var name = w[1].replace(/[?.!].*$/, '').trim(); var hit = DOCS.find(function (d) { return d.cp.toLowerCase().indexOf(name.split(' ')[0]) === 0; }); return hit ? hit.cp : '!' + name; }
  return null;
}
function ask(t) {
  var C = newChat(S.viewer, 'New chat');
  C.msgs.push({ k: 'u', t: t });
  S.page = 'chat'; S.chatId = C.id; S.tableOpen = false; S.tableId = null;
  routeAsk(C, t);
  render();
}
ACTS({ directFrom: function (el) { var x = msgOf(el); x.C.msgs.push({ k: 'proposal', state: 'open', cfg: { name: 'New review table', docs: [], cols: [], pb: false, checker: 'grace' } }); render(); openPicker({ mode: 'proposal', chatId: x.C.id, i: x.C.msgs.length - 1 }); } });

/* follow-ups answer from the table and cite the cells they use */
function chip(T, id, key, label) { return '<button class="chipc" data-act="citeCell" data-arg="' + T.id + '|' + id + '|' + key + '" title="' + esc(DOCS[id].n + ' · ' + colName(T, key)) + '"><span class="cite-mark">' + tglyph('docs', 'cite-ic') + '</span>' + esc(label || (DOCS[id].cp + ' · ' + colName(T, key))) + '</button>'; }
function followUpAnswer(C, T, t) {
  var low = t.toLowerCase(), ids = liveDocs(T).filter(function (id) { return T.cells[id]; }), has = function (k) { return T.cols.indexOf(k) >= 0; };
  var reply = function (html, extra) { C.msgs.push({ k: 'c', html: html }); if (extra) C.msgs.push(extra); };
  if (/\$|1m|million|value|worth|spend/.test(low)) {
    if (has('value')) {
      var big = ids.filter(function (id) { return DOCS[id].value > 1000000 && T.cells[id].value.ans; });
      reply('Yes. ' + big.length + ' contracts have annual fees over $1M, going by the Annual value column: ' + big.map(function (id) { return chip(T, id, 'value', DOCS[id].cp + ' · ' + T.cells[id].value.ans); }).join(' '));
    } else {
      var caps = ids.filter(function (id) { return has('cap') && T.cells[id].cap.ans && /\$2,500,000|Uncapped/.test(T.cells[id].cap.ans); });
      reply('There’s no Annual value column yet, so I can’t answer that from the table. The closest is Liability cap: ' + caps.length + ' contracts have a cap over $1M or none for data breaches: ' + caps.slice(0, 8).map(function (id) { return chip(T, id, 'cap', DOCS[id].cp + ' · ' + T.cells[id].cap.ans); }).join(' ') + (caps.length > 8 ? ' and ' + (caps.length - 8) + ' more.' : ''), offerFor(T, 'value', 'Annual value'));
    }
  } else if (/terminat|end early|exit|walk away|unilateral|get out|without cause/.test(low)) {
    if (has('tfc')) { var yes = ids.filter(function (id) { return /^Yes/.test(T.cells[id].tfc.ans || ''); }); reply(yes.length + ' contracts let only one party end early: ' + yes.slice(0, 10).map(function (id) { return chip(T, id, 'tfc'); }).join(' ')); }
    else reply('The table doesn’t look at early termination yet. Add a ' + COLDEF.tfc.name.replace(/\?$/, '') + ' column?', offerFor(T, 'tfc', COLDEF.tfc.name.replace(/\?$/, '')));
  } else if (/deadline|notice|soon|first|urgent|decide|priorit/.test(low) && has('dead')) {
    var nx = ids.filter(function (id) { return DOCS[id].dead && DOCS[id].dead >= TODAY0(); }).sort(function (a, b) { return DOCS[a].dead - DOCS[b].dead; });
    var in60 = nx.filter(function (id) { return DOCS[id].dead <= addDays(TODAY0(), 60); });
    reply(in60.length + ' notice deadlines fall in the next 60 days. The first five: ' + nx.slice(0, 5).map(function (id) { return chip(T, id, 'dead', DOCS[id].cp + ' · ' + fmt(DOCS[id].dead)); }).join(' ') + (has('pb') ? ' Of those, ' + in60.filter(function (id) { return PB(T, id).res === 'Outside'; }).length + ' are outside the playbook.' : ''), /decide/.test(low) && !has('decision') ? offerFor(T, 'decision', 'Decision') : null);
  } else if (/outside|playbook|deviat|risk/.test(low) && has('pb')) {
    var out = ids.filter(function (id) { return pbFlags(T, id).Outside; });
    reply(out.length + ' contract' + (out.length === 1 ? ' has an answer' : 's have answers') + ' outside the playbook: ' + out.map(function (id) { var p = pbRow(T, id); return chip(T, id, pbFlags(T, id).Outside[0], DOCS[id].cp + (p.rule ? ' · ' + p.rule.name : '')); }).join(' '));
  } else if (/auto/.test(low) && has('auto')) {
    var au = ids.filter(function (id) { return T.cells[id].auto.ans === 'Yes'; });
    reply(au.length + ' of ' + ids.length + ' renew automatically. ' + (ids.length - au.length) + ' end unless someone extends them, for example ' + ids.filter(function (id) { return T.cells[id].auto.ans === 'No'; }).slice(0, 3).map(function (id) { return chip(T, id, 'auto'); }).join(' '));
  } else if (/law|governed|jurisdiction/.test(low)) {
    if (has('law')) summarise(C, T, 'law', readIds(T, 'law'));
    else reply('There’s no Governing law column yet. Add it?', offerFor(T, 'law', 'Governing law'));
  } else {
    reply('I answer from this table’s columns: ' + T.cols.map(function (k) { return esc(colName(T, k)); }).join(', ') + '. Try “Which notice deadlines come first?” or “Are there any contracts with values over $1M?”.');
  }
}
function offerFor(T, key, label) { return T.cols.indexOf(key) >= 0 ? null : { k: 'offer', col: key, label: label, state: 'open' }; }
ACTS({
  citeCell: function (el) {
    var a = el.dataset.arg.split('|'), T = getT(a[0]); var id = +a[1], key = a[2];
    S.tableId = T.id; S.tableOpen = true; V(T).filter = null; V(T).colFilter = {}; V(T).hidden[key] = false; V(T).group = null;
    S.sel = { r: id, c: key }; S.panel = false; S.pop = false; S.flash = { r: id, c: key }; render();
  }
});

function pbUsage(cfg) {
  var ctx = { pbMap: Object.assign({}, PB_DEFAULT, cfg.pbMap || {}), pbAll: cfg.pbAll || '' }, names = [], off = 0;
  var offBy = {};
  cfg.docs.forEach(function (id) { var pid = pbIdFor(ctx, DOCS[id]); if (!pid) { off++; var g = pbGroup(DOCS[id]); offBy[g] = (offBy[g] || 0) + 1; } else if (names.indexOf(pbName(pid)) < 0) names.push(pbName(pid)); });
  if (!cfg.docs.length) (ctx.pbAll ? [ctx.pbAll] : pbGroups().map(function (g) { return ctx.pbMap[g[0]]; })).forEach(function (pid) { if (pid && names.indexOf(pbName(pid)) < 0) names.push(pbName(pid)); });
  return { names: names, off: off, offBy: offBy };
}
function typePlural(t, n) {
  if (t === 'Other') return n === 1 ? 'other contract' : 'other contracts';
  if (t === 'Statement of work') return n === 1 ? 'statement of work' : 'statements of work';
  var w = /^[A-Z]{2,}/.test(t) ? t : t.charAt(0).toLowerCase() + t.slice(1);
  return n === 1 ? w : w + 's';
}
function pbSkipLine(pu) {
  if (!pu.off) return '';
  var gs = Object.keys(pu.offBy);
  if (gs.length > 1) return pu.off.toLocaleString('en-GB') + ' contracts skipped';
  var g = gs[0], n = pu.offBy[g];
  return n.toLocaleString('en-GB') + ' ' + typePlural(g, n) + ' skipped: ' + (g === 'DPA' && !PB_DEFAULT.DPA ? 'no published playbook' : 'set to Don’t check');
}
