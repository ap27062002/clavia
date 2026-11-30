/* ================================================================
   Model: chats, tables, cells, runs. In memory only.
 ================================================================ */
var NOW = { label: '26 Oct', day: 'Monday 26 Oct', t: 0 };
var CHATS = [], TABLES = [];
var MAX_DOCS = 10000; /* contracts in one table */
/* which playbook checks a row: by group by default, one for all, or per row */
/* playbooks are set per document type */
/* five agreement types, each with its own playbooks and versions */
var AGR = [['MSA', 'MSA'], ['Order form', 'Order form'], ['SOW', 'SOW'], ['NDA', 'NDA'], ['DPA', 'DPA']];
var APB = [
  { id: 'msa4', agr: 'MSA', name: 'MSA playbook', ver: 'v4', note: 'current' }, { id: 'msa3', agr: 'MSA', name: 'MSA playbook', ver: 'v3' },
  { id: 'of2', agr: 'Order form', name: 'Order form playbook', ver: 'v2', note: 'current' }, { id: 'of1', agr: 'Order form', name: 'Order form playbook', ver: 'v1' },
  { id: 'sow3', agr: 'SOW', name: 'SOW playbook', ver: 'v3', note: 'current' }, { id: 'sow2', agr: 'SOW', name: 'SOW playbook', ver: 'v2' },
  { id: 'nda2', agr: 'NDA', name: 'Mutual NDA playbook', ver: 'v2', note: 'current' }, { id: 'nda1', agr: 'NDA', name: 'One-way NDA playbook', ver: 'v1' },
  { id: 'dpa3', agr: 'DPA', name: 'DPA playbook', ver: 'v3', note: 'draft', draft: true }
];
var PB_DEFAULT = { MSA: 'msa4', 'Order form': 'of2', SOW: 'sow3', NDA: 'nda2', DPA: '' };
function pbGroups() { return AGR; }
function pbGroup(d) { var t = typeGroup(d.t); return t === 'Order form' ? 'Order form' : t === 'Statement of work' ? 'SOW' : t === 'NDA' ? 'NDA' : t === 'DPA' ? 'DPA' : 'MSA'; }
/* the published rule set an agreement playbook uses for this contract */
function pbReal(vid, d) { var a = APB.find(function (p) { return p.id === vid; }); if (!a) return vid; if (a.draft) return ''; if (a.agr === 'SOW') return 'sow'; if (a.agr === 'NDA') return 'nda'; return d.s === 'Seller' ? 'saas' : 'supp3'; }
/* the playbook each sample contract's stored result was worked out against */
function pbCanon(d) { if (d.t === 'DPA') return ''; if (d.t === 'NDA') return 'nda'; if (/statement of work|sow/i.test(d.t)) return 'sow'; return d.s === 'Seller' ? 'saas' : 'supp3'; }
function pbPublished() { return PBLIST.filter(function (p) { return p.status === 'Published'; }); }
function pbName(id) { var a = APB.find(function (x) { return x.id === id; }); if (a) return a.name + ' ' + a.ver; var p = PBLIST.find(function (x) { return x.id === id; }); return p ? p.name : ''; }
function pbIdFor(T, d) {
  if (T && T.pbAll) return T.pbAll;
  var g = pbGroup(d); return T && T.pbMap && g in T.pbMap ? T.pbMap[g] : PB_DEFAULT[g];
}
function PB(T, id) {
  var d = DOCS[id], vid = pbIdFor(T, d), pid = vid ? pbReal(vid, d) : '';
  if (!pid) return { res: 'None', why: null, pid: '', vid: vid };
  if (pid === pbCanon(d) && d.pb !== 'None') return { res: d.pb, why: d.why, pid: pid, vid: vid };
  var h = hash(d.n + pid) % 100, res = h < 10 ? 'Outside' : h < 26 ? 'Fallback' : 'Within', r0 = PBRULES[pid][0];
  return { res: res, why: res === 'Within' ? null : r0.name + (res === 'Outside' ? ': past the fallback' : ': at the fallback'), pid: pid, vid: vid };
}
var BASE = ['side', 'ren', 'auto', 'notice', 'dead', 'cap', 'pb'];
var uidN = 1;
function nid(p) { return p + (uidN++); }
function getT(id) { return TABLES.find(function (t) { return t.id === id; }); }
function getC(id) { return CHATS.find(function (c) { return c.id === id; }); }
function clock() { NOW.t++; var m = (NOW.label === '26 Oct' ? 14 * 60 + 12 : 9 * 60 + 40) + Math.min(NOW.t, 420); return NOW.label + ', ' + Math.floor(m / 60) + ':' + String(m % 60).padStart(2, '0'); }
function runClock() { return NOW.label + ', ' + (NOW.label === '26 Oct' ? '14:08' : '09:32'); }
function colDef(T, key) { return (T && T.custom && T.custom[key]) || COLDEF[key]; }
function colName(T, key) { return colDef(T, key).name; }

/* ---------- cells ---------- */
function stateFor(doc, key, def) {
  var h = hash(doc.n + key) % 100;
  if (RULES.low && h < 9) return 'tc';
  return 'nyv';
}
function confOf(doc, key, st) { var h = hash(key + doc.n) % 100; if (st === 'tc') return h % 3 === 0 ? 'Low' : 'Medium'; return h < 8 ? 'Medium' : 'High'; }
function genCell(T, doc, key) {
  var def = colDef(T, key);
  var cell = { r: doc.id, c: key, comments: [], hist: [], by: null, on: null, state: 'nyv', ans: null, src: null, why: '', conf: 'High' };
  var when = runClock();
  if (doc.unreadable) {
    cell.state = 'ur'; cell.conf = 'Low'; cell.why = 'The file is a scanned image with no text Clavia can read.';
    cell.hist.push({ who: 'Clavia', what: 'could not read the file', when: when }); return cell;
  }
  if (doc.id < 96 && BASE.indexOf(key) >= 0 && !(T.custom && T.custom[key])) {
    var st = key === 'dead' ? 'nyv' : initialState(doc, key, 'fresh');
    cell.state = st; cell.ans = key === 'pb' ? (PB(T, doc.id).res === 'None' ? 'Not checked' : PB(T, doc.id).res) : answerFor(doc, key); cell.src = srcFor(doc, key); cell.why = key === 'pb' ? (PB(T, doc.id).why || '') : whyFor(doc, key); cell.conf = confFor(doc, key, st);
    if (key === 'ren' && doc.two) cell.two = [{ ans: fmt(doc.r), src: srcFor(doc, 'ren') }, { ans: fmt(doc.two.alt), src: { cl: doc.two.altCl, head: doc.two.altCl, page: doc.two.altPage, para: 1, pid: 'alt', quote: doc.two.altText } }];
  } else if (key === 'dead') {
    cell.ans = doc.dead ? fmt(doc.dead) : null; cell.why = whyFor(doc, 'dead'); cell.state = doc.dead ? 'nyv' : 'nic';
  } else if (key === 'pb') {
    var pr = PB(T, doc.id); cell.ans = pr.res === 'None' ? 'Not checked' : pr.res; cell.why = pr.why || ''; cell.state = hash(doc.n + 'pb') % 100 < 3 ? 'tc' : 'nyv'; cell.conf = confOf(doc, key, cell.state);
  } else if (BASE.indexOf(key) >= 0) {
    cell.ans = answerFor(doc, key); cell.src = srcFor(doc, key); cell.why = whyFor(doc, key); cell.state = key === 'cap' ? 'tc' : stateFor(doc, key, def); cell.conf = confOf(doc, key, cell.state);
    if (!cell.ans) cell.state = 'nic';
  } else if (def.manual) {
    cell.state = 'nyv'; cell.conf = null; cell.manual = true; cell.why = 'A person chooses this answer.';
    cell.hist.push({ who: PEOPLE.matt.name, what: 'added the column', when: when }); return cell;
  } else {
    var g = (def.gen || genFor(key, def.q))(doc);
    if (g.nf) { cell.state = RULES.nfCheck ? 'tc' : 'nic'; cell.why = g.why; }
    else { cell.ans = g.ans; cell.src = g.src; cell.why = g.why; cell.state = stateFor(doc, key, def); if (g.parts) cell.parts = g.parts; if (g.refs) cell.refs = g.refs; if (g.docOnly) cell.docOnly = true; }
    cell.conf = confOf(doc, key, cell.state);
  }
  cell.orig = cell.ans;
  cell.hist.push({ who: 'Clavia', what: cell.ans ? 'found the answer' : 'found no answer in the contract', when: when });
  /* Needs review: To check, or Clavia not fully sure; the reason in words, never a percentage */
  if (cell.state === 'tc' || (cell.state === 'nyv' && (cell.conf === 'Medium' || cell.conf === 'Low'))) { var nrw = cell.state === 'tc' ? tcWhy(T, doc, key) : ''; cell.hist.push({ who: 'Clavia', what: 'marked it Needs review: ' + (!nrw || nrw === 'Confidence is below High.' ? 'it isn’t fully sure of this answer' : nrw.replace(/\.$/, '').replace(/^./, function (m) { return m.toLowerCase(); })), when: when }); }
  if (cell.state === 'nic') cell.hist.push({ who: 'Clavia', what: 'marked it Not in contract', when: when });
  return cell;
}
function tcWhy(T, doc, key) {
  var def = colDef(T, key);
  var cell = T.cells[doc.id] && T.cells[doc.id][key];
  if (cell && cell.two) return 'Clavia found two different answers.';
  if (cell && cell.changed) return 'A re-run found a different answer from the one that was verified.';
  if (cell && !cell.ans) return 'Nothing was found, and the rules send that to a person.';
  return 'Confidence is below High.';
}
/* "1 Mar 2027" or "28 Sept 2026" back to a date */
function parseDay(t) {
  var m = String(t || '').match(/^(\d{1,2}) ([A-Za-z]+) (\d{4})$/); if (!m) return null;
  var mi = MONTHS.findIndex(function (x) { return x.toLowerCase() === m[2].toLowerCase().slice(0, x.length) || m[2].toLowerCase().indexOf(x.toLowerCase()) === 0; });
  return mi < 0 ? null : D(+m[3], mi + 1, +m[1]);
}
function recalcDead(T, id) {
  var row = T.cells[id]; if (!row || !row.dead) return false;
  var d = row.dead, ren = row.ren, no = row.notice, prev = d.state;
  if (!ren || !no) return false;
  /* cleared when one of its inputs was removed: worked out again only once both columns are back */
  if (d.cleared) { if (T.cols.indexOf('ren') < 0 || T.cols.indexOf('notice') < 0) return false; delete d.cleared; d.state = 'nyv'; d.ans = null; }
  /* a deadline set by hand no longer follows the two answers */
  if (d.handset) return false;
  /* worked out again from the answers as they stand now, so an edited date or notice period carries through */
  var rd = parseDay(ren.ans), nm = String(no.ans || '').match(/(\d+)\s*(day|week|month)?/i), nd = nm ? +nm[1] : 0, unit = nm && nm[2] ? nm[2].toLowerCase() : 'day';
  if (rd && nd) {
    var nv = fmt(unit === 'month' ? monthsBack(rd, nd) : addDays(rd, -(unit === 'week' ? nd * 7 : nd)));
    if (nv !== d.ans) { d.ans = nv; if (d.state === 'v') d.state = 'nyv'; }
    /* C03: the reasoning always explains the sum as it stands now */
    d.why = 'Renewal date ' + ren.ans + ' minus ' + no.ans + '.';
  }
  if (no.state === 'nic' || !no.ans) { d.state = 'nic'; d.ans = null; }
  else if (ren.state === 'v' && no.state === 'v') { if (d.state !== 'v') { d.state = 'v'; d.by = ren.by; d.on = ren.on; } }
  /* a deadline someone verified directly stays verified unless its date changed above */
  else if (d.state !== 'v') d.state = 'nyv';
  return prev !== 'v' && d.state === 'v';
}
/* n months before a date, keeping to the last day of a shorter month: 31 Jan less 2 months is 30 Nov */
function monthsBack(d, n) { var y = d.getUTCFullYear(), m = d.getUTCMonth() - n; while (m < 0) { m += 12; y--; } var last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate(); return new Date(Date.UTC(y, m, Math.min(d.getUTCDate(), last))); }
function rowCells(T, id) { return T.cells[id] || {}; }
function liveDocs(T) { return T.docs.filter(function (id) { return !(T.removed && T.removed[id]); }); }
function pbFlags(T, id) { var o = {}, cols = pbRow(T, id).cols; Object.keys(cols).forEach(function (c) { o[cols[c]] = (o[cols[c]] || []).concat([c]); }); return o; }
function counts(T) {
  var k = { v: 0, tc: 0, nic: 0, nyv: 0, ur: 0, total: 0, out: 0, fb: 0, exc: 0, failed: 0 };
  if (!T) return k;
  liveDocs(T).forEach(function (id) {
    if (T.run.failed && T.run.failed[id]) { k.failed++; return; }
    var row = T.cells[id]; if (!row) return;
    T.cols.forEach(function (c) { var x = row[c]; if (!x) return; k[x.state]++; k.total++; });
    /* playbook counts follow the flags the table shows: a contract counts once if any of its columns is flagged */
    if (T.cols.indexOf('pb') >= 0) { var fl = pbFlags(T, id); if (fl.Outside) k.out++; else if (fl.Fallback) k.fb++; }
    if (T.exceptions[id]) k.exc++;
  });
  return k;
}

/* ---------- create + run ---------- */
function createTable(o) {
  var T = { id: nid('t'), name: o.name, chatId: o.chatId, owner: o.owner || 'matt', checker: o.checker || 'grace', docs: o.docs.slice(), cols: o.cols.slice(), custom: {},
    cells: {}, removed: {}, run: { p: 0, active: true, failed: {}, err: null }, colRun: null, shares: [], verifiedOnly: true, exceptions: {}, assigned: {}, created: NOW.label, unseen: {} };
  T.checkers = (o.checkers && o.checkers.length ? o.checkers : [T.checker]).slice(); T.checker = T.checkers[0];
  T.checkers.forEach(function (p) { if (p && p !== T.owner) T.shares.push({ who: p, access: 'check', checker: true }); });
  /* the head of legal follows every review table: he sees verified answers only */
  if (T.owner !== 'roger' && !T.shares.some(function (x) { return x.who === 'roger'; })) T.shares.push({ who: 'roger', access: 'view' });
  TABLES.push(T);
  return T;
}
var runTimer = null;
function startRun(T, instant) {
  T.run = { p: 0, active: true, failed: {}, err: null };
  if (instant) { T.docs.forEach(function (id) { fillRow(T, id); }); T.run.p = T.docs.length; T.run.active = false; T.run.failed = {}; return; }
  tick();
}
function fillRow(T, id) { var row = {}; T.cells[id] = row; T.cols.forEach(function (c) { row[c] = genCell(T, DOCS[id], c); }); recalcDead(T, id); }
function tick() {
  if (runTimer) return;
  runTimer = setInterval(function () {
    var busy = false;
    TABLES.forEach(function (T) {
      if (T.run.active) {
        busy = true;
        var step = Math.max(1, Math.round(T.docs.length / 90));
        for (var i = 0; i < step && T.run.p < T.docs.length; i++) {
          var id = T.docs[T.run.p];
          if (id === T.run.err) T.run.failed[id] = true; else fillRow(T, id);
          T.run.p++;
        }
        if (T.run.p >= T.docs.length) { T.run.active = false; onRunDone(T); }
      }
      if (T.colRun) {
        busy = true;
        var cr = T.colRun, n = Math.max(2, Math.round(T.docs.length / 45));
        /* a 5-document preview reads one document at a time, slowly enough to watch */
        if (cr.ids.length <= 5 && window.PRESET_DEMO) { cr.w = (cr.w || 0) + 1; n = cr.w % 4 ? 0 : 1; }
        for (var j = 0; j < n && cr.p < cr.ids.length; j++) { var did = cr.ids[cr.p++]; if (!T.cells[did]) continue; cr.keys.forEach(function (k) { if (cr.onlyMissing && T.cells[did][k]) return; T.cells[did][k] = cr.rerun ? rerunCell(T, did, k, cr.force) : genCell(T, DOCS[did], k); }); recalcDead(T, did); }
        if (cr.p >= cr.ids.length) { T.colRun = T.colQ && T.colQ.length ? T.colQ.shift() : null; if (cr.done) cr.done(); }
      }
    });
    if (!busy) { clearInterval(runTimer); runTimer = null; }
    softRender();
  }, 110);
}
function onRunDone(T) {
  var C = getC(T.chatId); var k = counts(T);
  var soon = liveDocs(T).map(function (id) { return DOCS[id]; }).filter(function (d) { return d.dead && d.dead >= TODAY0(); }).sort(function (a, b) { return a.dead - b.dead; })[0];
  if (C && !T.cols.length) { C.msgs.push({ k: 'c', t: 'The table is ready with ' + liveDocs(T).length + ' contracts and no columns yet. Add columns to start asking questions.' }); return; }
  if (C) C.msgs.push({ k: 'c', t: 'Your review table is ready.' + (k.failed ? ' ' + k.failed + ' row could not be read; Retry row is on it.' : '') });
  if (!(S.page === 'chat' && S.chatId === T.chatId)) { if (C) C.unseen = true; notify(T.name + ' is ready.', { act: 'openChatId', arg: T.chatId, label: 'Open' }); }
}
function TODAY0() { return NOW.label === '26 Oct' ? D(2026, 10, 26) : D(2026, 10, 28); }
function retryRow(T, id) { delete T.run.failed[id]; T.run.err = null; fillRow(T, id); }

/* re-run: never overwrites Verified; a changed answer goes back to To check with the old one kept */
function rerunCell(T, id, key, force) {
  var old = T.cells[id][key];
  if (!old) return genCell(T, DOCS[id], key); /* never read (a reading was stopped): read it now */
  if (old.manual) return old;
  var fresh = genCell(T, DOCS[id], key);
  var changes = key === 'cap' && (hash(DOCS[id].n) % 23 === 0);
  if (changes && fresh.ans) fresh.ans = DOCS[id].s === 'Buyer' ? '$1,000,000' : '18 months of fees';
  if (old.state === 'v' && force) {
    old.hist.push({ who: PEOPLE[S.viewer].name, what: 're-ran with a new question and cleared the verified answer “' + (old.ans || 'Not in contract') + '”', when: clock() });
    T._cleared = (T._cleared || 0) + 1;
    if (fresh.state === 'nyv') fresh.state = 'tc';
    fresh.prevAns = old.ans;
  } else if (old.state === 'v') {
    if (fresh.ans && fresh.ans !== old.ans) {
      /* a verified answer is never replaced; the new reading waits beside it until a person chooses */
      old.hist.push({ who: 'Clavia', what: 're-ran and now reads “' + fresh.ans + '”. The verified answer “' + old.ans + '” stays until someone chooses', when: clock() });
      old.newer = fresh.ans; old.newerSrc = fresh.src; T._changed = (T._changed || 0) + 1;
      return old;
    }
    old.hist.push({ who: 'Clavia', what: 're-ran: same answer, still verified', when: clock() });
    return old;
  }
  fresh.comments = old.comments; fresh.hist = old.hist.concat(fresh.hist.slice(-1));
  return fresh;
}

/* ---------- people and access ---------- */
function access(T, v) {
  if (!T) return null; if (T.owner === v) return 'owner';
  var s = T.shares.find(function (x) { return x.who === v || (x.who === 'proc' && v === 'priya'); });
  return s ? s.access : null;
}
function canVerify(T, v) {
  var a = access(T, v); if (a === 'owner') return true;
  if (a !== 'check') return false;
  if (v === 'priya') return true;
  if (v === 'sofia') return RULES.ops;
  return RULES.legal;
}
function isBiz(v) { return v === 'priya'; }

/* ---------- chats ---------- */
function newChat(owner, title) { var C = { id: nid('c'), owner: owner, title: title, msgs: [], created: NOW.label, unseen: false }; CHATS.unshift(C); return C; }

/* the one starting point that already happened: lets people skip to Wednesday */
function seedRenewals(instant) {
  var C = newChat('matt', CHAT_TITLE);
  C.msgs.push({ k: 'u', t: QUESTION });
  C.msgs.push({ k: 'trace', t: 'Searched Vault · Read renewal terms in 412 contracts' });
  C.msgs.push({ k: 'c', t: 'I found 96 contracts that renew between 1 Jan and 30 Jun 2027: 54 supplier and 42 customer. I can put them in a review table so you can check each answer.' });
  var cfg = renewalCfg();
  var P = { k: 'proposal', cfg: cfg, state: 'open' }; C.msgs.push(P);
  return C;
}
function renewalCfg() {
  return { name: TABLE, docs: ROWS.map(function (r) { return r.id; }), filter: { from: '2027-01', to: '2027-06', status: ['Executed'] }, filterDesc: 'Vault · renews 1 Jan – 30 Jun 2027', cols: ['side', 'ren', 'auto', 'notice', 'dead', 'cap'], set: 'Renewal basics', pb: true, checker: 'grace' };
}
function runProposal(C, P) {
  var cfg = P.cfg, cols = cfg.cols.slice(); if (cfg.pb && cols.indexOf('pb') < 0) cols.push('pb');
  var T = createTable({ name: cfg.name, chatId: C.id, owner: C.owner, checker: cfg.checker, checkers: cfg.checkers, docs: cfg.docs, cols: cols });
  if (cfg.custom) T.custom = cfg.custom;
  T.pbMap = Object.assign({}, PB_DEFAULT, cfg.pbMap || {}); T.pbAll = cfg.pbAll || ''; T.pbRow = {};
  P.state = 'ran'; P.tableId = T.id; C.tableId = T.id;
  C.msgs.push({ k: 'table', tableId: T.id });
  return T;
}
/* Wednesday 28 Oct: Grace has verified 512 answers in the Renewals table */
function jumpToWednesday() {
  var C = CHATS.find(function (c) { return c.title === CHAT_TITLE && c.owner === 'matt'; });
  var T = C && C.tableId && getT(C.tableId);
  if (!T) {
    if (!C) C = seedRenewals();
    var P = C.msgs.find(function (m) { return m.k === 'proposal'; });
    T = runProposal(C, P); startRun(T, true);
    C.msgs.push({ k: 'c', t: 'Your review table is ready.' });
  }
  if (T.run.active) { T.docs.slice(T.run.p).forEach(function (id) { fillRow(T, id); }); T.run.p = T.docs.length; T.run.active = false; }
  T.run.failed = {}; T.run.err = null;
  T.docs.forEach(function (id) { if (!T.cells[id]) fillRow(T, id); });
  NOW.label = '28 Oct'; NOW.day = 'Wednesday 28 Oct';
  ROWS.forEach(function (doc) {
    var row = T.cells[doc.id]; if (!row) return;
    BASE.forEach(function (key) {
      var cell = row[key]; if (!cell || key === 'dead') return;
      var st = initialState(doc, key, 'mid');
      cell.state = st;
      if (st === 'v') { cell.by = (doc.id % 5 === 0) ? 'matt' : 'grace'; cell.on = ['27 Oct', '27 Oct', '28 Oct'][(doc.id + key.length) % 3]; cell.hist.push({ who: PEOPLE[cell.by].name, what: 'verified it', when: cell.on + ', ' + (9 + doc.id % 8) + ':' + String(10 + (doc.id * 7) % 49) }); }
    });
    recalcDead(T, doc.id);
    if (row.ren) row.ren.hist.splice(1, 0, { who: 'Matt Rivera', what: 'assigned the row to Grace Coleman', when: '26 Oct, 14:20' });
  });
  return T;
}
