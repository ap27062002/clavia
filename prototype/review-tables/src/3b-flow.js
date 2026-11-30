/* ================================================================
   The chat-led review flow.
   1 Say what you need · 2 Add documents (one button, one picker) ·
   3 The table opens beside the chat, no columns yet · 4 Ask, and the
   columns are added and filled in, with the steps shown in the thread
   and a Stop button · 5 Keep asking.
 ================================================================ */

/* step 2: one reply, one button */
function startReview(C, pre, steps) {
  pre = pre || {};
  var u = (C.msgs.filter(function (x) { return x.k === 'u'; }).pop() || {}).t || '';
  respond(C, steps || [{ src: 'ask', q: u.trim() }, 'No documents are attached to this request yet.'], function () { startReviewNow(C, pre); });
}
function startReviewNow(C, pre) {
  /* Documents to reuse (found by the search, or attached earlier in this chat) are offered
     in one card with two choices. With nothing to reuse there is no card: one line points
     to + in the composer, which pulses until it is used. Either way, the next documents
     you send carry on with this request. */
  var u = (C.msgs.filter(function (x) { return x.k === 'u'; }).pop() || {}).t || '';
  C.pendingQ = pre.q || u; C.pendingName = pre.name || null; C.awaitDocs = true;
  var text = pre.fullText || (pre.text ? pre.text.split(/\. /)[0].replace(/\.$/, '') + '.' : null);
  var reuse = pre.groups || (pre.ids && pre.ids.length ? [{ src: 'vault', ids: pre.ids, label: pre.found }] : earlierDocs(C));
  if (reuse) {
    if (text) C.msgs.push({ k: 'c', t: text });
    var n = 0; reuse.forEach(function (g) { n += g.ids.length; });
    var noun = 'document', N = n.toLocaleString('en-GB');
    C.msgs.push({ k: 'ask', q: pre.ids && pre.ids.length ? (n === 1 ? 'Put this document in a review table?' : 'Put these documents in a review table?') : 'Use the documents you added earlier?', chips: reuse, okIds: pre.okIds || null, opts: [{ k: 'use', label: 'Use ' + (n === 1 ? 'this ' + noun : 'these ' + noun + 's') }, { k: 'other', label: 'Choose other documents' }], name: pre.name || null });
    return;
  }
  /* the request said what to look for: say which columns the table will start with */
  var plan = C.pendingQ && (colsForQuestion(C.pendingQ).length || isAbout(C.pendingQ)) ? colPlan(C.pendingQ) : null;
  var cols = plan ? ', showing the ' + listNames(plan.names.map(function (x) { return x.toLowerCase().replace(/\?$/, ''); })) + ' for each' : '';
  C.msgs.push({ k: 'c', t: (text ? text + ' Add the documents you want to review from' : 'Which documents would you like to review? Add them from') + ' Vault, your computer, SharePoint or Google Drive, and I’ll set up a review table with one row per document' + cols + '.' });
  C.nudge = true;
}
/* documents already attached in this chat, newest first */
function earlierDocs(C) {
  for (var i = C.msgs.length - 1; i >= 0; i--) if (C.msgs[i].k === 'u' && C.msgs[i].files && C.msgs[i].files.length) return C.msgs[i].files;
  return null;
}
function tableNameFor(C, m) {
  if (m && m.name) return m.name;
  var u = (C.msgs.find(function (x) { return x.k === 'u'; }) || {}).t || '';
  if (/supplier/i.test(u)) return 'Supplier contract review';
  if (/customer/i.test(u)) return 'Customer contract review';
  if (/nda/i.test(u)) return 'NDA review';
  return 'Contract review';
}
ACTS({
  addDocsChat: function (el) {
    var C = getC(el.dataset.chat), i = +el.dataset.i, m = C.msgs[i];
    openPicker({ mode: 'new', chatId: C.id, i: i });
    if (m.filter) Object.assign(S.pick.f, JSON.parse(JSON.stringify(m.filter)));
    if (m.pre) m.pre.forEach(function (id) { S.pick.extra[id] = true; });
    render();
  },
  askSug: function (el) {
    var C = getC(S.chatId); if (!C || !C.tableId) return;
    var t = el.dataset.arg; C.msgs.push({ k: 'u', t: t }); followUp(C, getT(C.tableId), t); S.scrollChat = true; render();
  },
  runStop: function (el) {
    var C = getC(el.dataset.chat), m = C.msgs[+el.dataset.i], T = getT(m.tableId);
    if (T.colRun && T.colRun === m.job) { m.stopped = T.colRun.p; T.colRun = T.colQ && T.colQ.length ? T.colQ.shift() : null; tick(); }
    else if (T.colQ && T.colQ.indexOf(m.job) >= 0) { T.colQ.splice(T.colQ.indexOf(m.job), 1); m.stopped = 0; }
    render(); toast('Stopped. The answers read so far are kept.');
  }
});

/* step 3: the documents become rows and the table opens beside the chat */
function createFromPicker(C, m, ids) {
  var T = createTable({ name: tableNameFor(C, m), chatId: C.id, owner: C.owner || S.viewer, docs: ids, cols: [] });
  T.run = { p: ids.length, active: false, failed: {}, err: null };
  T.pbMap = Object.assign({}, PB_DEFAULT); T.pbAll = ''; T.pbRow = {};
  ids.forEach(function (id) { T.cells[id] = {}; });
  C.tableId = T.id; m.done = true; m.btn = null;
  C.msgs.push({ k: 'u', t: 'Added ' + ids.length + ' document' + (ids.length === 1 ? '' : 's') });
  C.msgs.push({ k: 'table', tableId: T.id });
  var types = {}; ids.forEach(function (id) { types[DOCS[id].t] = (types[DOCS[id].t] || 0) + 1; });
  var typeRows = Object.keys(types).sort(function (a, b) { return types[b] - types[a]; }).map(function (t) { return { t: t, m: types[t].toLocaleString('en-GB') + ' document' + (types[t] === 1 ? '' : 's') }; });
  respond(C, [
    { src: 'rows', q: ids.length.toLocaleString('en-GB') + ' document' + (ids.length === 1 ? '' : 's') + ', one row each', rows: docRows(ids.slice(0, 6)), count: ids.length.toLocaleString('en-GB') + ' row' + (ids.length === 1 ? '' : 's') },
    'Picked three questions that suit these documents.'
  ], function () {
    C.msgs.push({ k: 'c', paras: ['Your review table is ready, with one row per document. Ask a question and I’ll add it as a column, answered for every document.'], tip: true, sugs: m.q ? [m.q, 'When do they renew?', 'Who are the parties?'] : startersFor(ids), stream: { n: 0 } });
  });
  S.page = 'chat'; S.chatId = C.id; S.tableId = T.id; S.tableOpen = true; C._wasOpen = true; S.railMin = true;
  var v = V(T); v.chatMin = false; v.full = false;
  S.scrollChat = true;
  return T;
}
function startersFor(ids) {
  var t = {}; ids.forEach(function (id) { t[DOCS[id].t] = (t[DOCS[id].t] || 0) + 1; });
  if ((t.NDA || 0) > ids.length / 2) return ['When does the confidentiality obligation end?', 'Which law governs them?', 'Who are the parties?'];
  if ((t.DPA || 0) > ids.length / 2) return ['How are sub-processors approved?', 'How fast must a breach be reported?', 'Where is the data hosted?'];
  return ['When do they renew?', 'What is the liability cap?', 'Can they be assigned?'];
}

/* step 4: a question becomes columns. Known questions map to the column library;
   anything else becomes one new column with the question as its prompt. */
var COL_INTENTS = [
  [/renew|notice|deadline|expir/, ['ren', 'notice', 'dead']],
  [/auto[- ]?renew|automatically/, ['auto']],
  [/liabilit|\bcap\b|capped/, ['cap']],
  [/change of control|acqui|merger|takeover/, ['coc', 'consent']],
  [/assign|transfer the contract/, ['assign']],
  [/terminat|exit|end early|end (?:them|it|this|these|those|the (?:contract|agreement)s?) early|walk away|get out|without cause/, ['tfc']],
  [/governing law|governed|jurisdiction|which law|english law|scottish|scots law|new york law|under (?:english|scottish|new york|the law)/, ['law']],
  [/payment|pay within|invoice/, ['pay']],
  [/insurance|indemnity insurance/, ['ins']],
  [/audit/, ['audit']],
  [/service level|\bsla\b|uptime/, ['sla']],
  [/counter-?part(y|ies)|other party|other side|who (is|are) (it|they) with/, ['cpty']],
  [/end(ing)? date|end of (the )?term|term ends?|when do(es)? (they|it) end|expiry date|expiration date|\bends? in (?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/, ['ren']],
  [/parties|who (is|are) (the )?(other )?part/, ['parties']],
  [/value|fees|worth|spend|how much do we pay/, ['value']],
  [/our side|buyer or seller|buyer|seller/, ['side']],
  [/start date|effective|commence/, ['eff']],
  [/initial term|how long/, ['term']],
  [/\bsigned\b/, ['signed']],
  [/sub-?processor/, ['subproc']],
  [/breach notice|report a breach|data breach|breach be reported/, ['breach']],
  [/data location|hosted|where is the data/, ['loc']],
  [/delet|return the data/, ['del']],
  [/international transfer|outside the uk/, ['xfer']]
];
function colsForQuestion(t) {
  var low = t.toLowerCase(), keys = [];
  COL_INTENTS.forEach(function (x) { if (x[0].test(low)) x[1].forEach(function (k) { if (COLDEF[k] && keys.indexOf(k) < 0) keys.push(k); }); });
  if (keys.indexOf('auto') >= 0 && /renew/.test(low) && !/notice|when/.test(low)) keys = keys.filter(function (k) { return k !== 'ren' && k !== 'notice' && k !== 'dead'; });
  /* "a liability cap of 12 months of fees" is about the cap: fees alone do not ask for Annual value */
  if (keys.indexOf('cap') >= 0 && keys.indexOf('value') >= 0 && !/value|worth|spend|how much do we pay|annual fee/.test(low)) keys = keys.filter(function (k) { return k !== 'value'; });
  return keys;
}
function isQuery(t) { return /^(which|how many|any|do any|does any|are any|is any|have any|has any|were any|are there|is there|list|show|what share|who has|where)/i.test(t.trim()); }
function plainColumnAsk(t) { return /^(when|what|who|how|can|does|do|is|are|where|which law)/i.test(t.trim()) && !isQuery(t); }

function followUp(C, T, t, how) { var p = planFor(C, T, t, how || {}); respond(C, p.steps, function () { p.run(); var last = C.msgs[C.msgs.length - 1]; if (!(last && last.k === 'run' && !last.finished)) keepSugs(C, T); }); }
/* after a suggestion is picked, the others move to the newest answer (with any new ones that suit the table), so the list never runs dry */
function keepSugs(C, T) {
  if (!C.sugLeft) return;
  var have = function (q) { var k = colsForQuestion(q); return k.length && T.cols.indexOf(k[0]) >= 0; };
  var qs = C.sugLeft.filter(function (q) { return !have(q); }); sugsFor(T).forEach(function (q) { if (qs.length < 3 && qs.indexOf(q) < 0) qs.push(q); });
  C.sugLeft = null; if (!qs.length) return;
  for (var i = C.msgs.length - 1; i >= 0; i--) if (C.msgs[i].k === 'c' || C.msgs[i].k === 'cols') { C.msgs[i].sugs = qs.slice(0, 3); break; }
}
/* what a message needs, worked out once: the steps shown in Thoughts, then what runs after them.
   how.direct (a suggestion clicked, the first request, documents sent with a question) adds
   columns straight away; a typed question that needs a new column asks first. */
function planFor(C, T, t, how) {
  var low = t.toLowerCase().trim(), n = liveDocs(T).length, go = function (steps, run) { return { steps: steps, run: run }; };
  /* version 2: once the table is set up, a question adds its columns straight away */
  if (T.ver === 2 && modeOf(T) === 'owner') how = Object.assign({}, how, { direct: true });
  /* only the table's owner changes its columns; anyone else gets answers from the columns it has */
  var owner = modeOf(T) === 'owner';
  var notMine = function (lack) {
    var who = PEOPLE[T.owner].name.split(' ')[0], have = listNames(T.cols.filter(function (c) { return c !== 'pb'; }).map(function (c) { return colName(T, c); }));
    C.msgs.push({ k: 'c', t: (lack ? 'This table has no ' + lack + (/ and /.test(lack) ? ' columns, and only ' + who + ' can add them.' : ' column, and only ' + who + ' can add one.') : 'Only ' + who + ' can change the columns in this table.') + ' I can answer from the ones it has: ' + have + '.' });
  };
  /* small talk in a table chat is answered as small talk, never made into a column */
  var plain = low.replace(/[!.,?]/g, '').replace(/\s+/g, ' ').trim(), first = PEOPLE[S.viewer].name.split(' ')[0];
  var small = isGreeting(plain) ? 'Hi ' + first + '. Ask me anything about the ' + pl(n, 'document') + ' in this table.'
    : isOpenAsk(plain) ? 'I answer questions about the ' + pl(n, 'document') + ' in this table, add a column for anything it doesn’t cover yet, and draft emails and notices from what the documents say.'
    : isThanks(plain) ? 'You’re welcome.' : isOk(plain) ? 'Okay. Ask me anything else about this table when you’re ready.'
    : offTopic(t) ? 'I can only answer from these documents. Ask about a clause or a term, and I’ll add it as a column if the table doesn’t have it yet.' : null;
  if (small) return go([], function () { C.msgs.push({ k: 'c', t: small }); });
  if (/^(call it|rename|remove|delete|drop|hide) /.test(low) || addColCmd(t) && !owner) {
    if (!owner) return go([{ src: 'table', q: 'its columns' }], notMine);
    /* the step says what will really happen, worked out before it is shown */
    var rmw = low.match(/^(remove|delete|drop|hide) (?:the )?(.+?)(?: column)?\.?$/), ek = rmw ? findCol(T, rmw[2]) : null;
    var rnm = low.match(/^rename (?:the )?(.+?) (?:to|as) (.+)$/), rk = rnm ? findCol(T, rnm[1]) : /^(call it|rename it)\b/.test(low) ? (C.lastCols || []).slice(-1)[0] : null;
    var didEdit = ek ? colName(T, ek) + (rmw[1] === 'hide' ? ' hidden' : ' removed') : rk ? colName(T, rk) + ' renamed' : null;
    return go([didEdit ? { src: 'edit', q: didEdit } : { src: 'table', q: 'its columns' }], function () { editByWords(C, T, t); });
  }
  if (isDraft(t)) {
    var did = liveDocs(T).find(function (x) { return low.indexOf(DOCS[x].cp.toLowerCase().split(' ')[0]) >= 0; });
    /* a draft about something the table doesn't hold yet reads it first, so the draft can say it */
    var dneed = colsForQuestion(t).filter(function (k) { return T.cols.indexOf(k) < 0 && COLDEF[k] && !COLDEF[k].calc; });
    if (dneed.length && owner && did != null) return go(addSteps(T, dneed, null).slice(0, 2).concat(['I’ll draft from ' + DOCS[did].cp + '’s answers once ' + (dneed.length === 1 ? 'it is' : 'they are') + ' read.']), function () { addAndAnswer(C, T, '', dneed, null, { direct: true, after: function () { draftReply(C, T, t); } }); });
    return go([{ src: 'table', q: did != null ? DOCS[did].cp + '’s answers' : 'the answers it has' }], function () { draftReply(C, T, t); });
  }
  /* "add a summary column", "create columns for governing law and payment terms": an instruction, so it is done straight away */
  var cmd = addColCmd(t);
  if (cmd) {
    /* a column of the same name already in the table is pointed to, not added twice */
    var have = [], fresh = [];
    cmd.keys.forEach(function (c, i) { var same = T.cols.find(function (k) { return k === c || colName(T, k).toLowerCase() === cmd.names[i].toLowerCase(); }); if (same) have.push(same); else fresh.push(c); });
    if (!fresh.length) return go([{ src: 'table', q: cmd.names.join(', ') }], function () { whereIs(C, T, have); });
    var st = addSteps(T, fresh, cmd.custom).slice(1, 2).concat(['Reading every document for ' + (fresh.length === 1 ? 'it' : 'them') + ' now.']);
    return go(st, function () { addAndAnswer(C, T, '', fresh, cmd.custom, { direct: true }); if (have.length) C.msgs.push({ k: 'c', t: listNames(have.map(function (k) { return colName(T, k); })) + (have.length === 1 ? ' was' : ' were') + ' already in the table.' }); });
  }
  var rows = namedRows(T, t);
  /* summarise, compare, explain: answered here for one contract or one family; asked of every document, it becomes a column */
  if (isAbout(t)) {
    var about = rows.length ? rows : namedRows(null, t);
    if (about.length && !everyDoc(t)) return go((rows.length ? [] : [{ src: 'vault', q: findCounterparties(t).join(' and '), count: about.length + ' result' + (about.length === 1 ? '' : 's') }]).concat(about.slice(0, 2).map(function (id) { return { src: 'docs', q: DOCS[id].n }; })), function () { aboutDocs(C, t, about, rows.length ? T : null); });
  }
  if (isAbout(t) && (/summar|overview/i.test(t) || !colsForQuestion(t).length)) {
    if (!owner) return go([{ src: 'table', q: 'its columns' }], notMine);
    var sp = summaryCol(t), slen = summaryLen(t), sums = T.cols.filter(function (k) { return T.custom[k] && T.custom[k].summary; });
    var sameSum = sums.find(function (k) { return T.custom[k].summary === slen; });
    if (sameSum) return go([{ src: 'table', q: colName(T, sameSum) }], function () { whereIs(C, T, [sameSum]); });
    /* a summary of another length beside the first gets its own name */
    if (sums.length) sp.custom[sp.keys[0]].name = slen === 'line' ? 'One-line summary' : slen === 'short' ? 'Short summary' : 'Full summary';
    return how.direct ? go(addSteps(T, sp.keys, sp.custom, t), function () { addAndAnswer(C, T, t, sp.keys, sp.custom, how); })
      : go([{ src: 'table', q: 'it has no ' + sp.custom[sp.keys[0]].name + ' column yet' }], function () { C.msgs.push({ k: 'offer', keys: sp.keys, custom: sp.custom, q: t, state: 'open' }); });
  }
  var need = colsForQuestion(t);
  /* asked again, a question finds the column it made the first time instead of offering a second one */
  if (!need.length) { var qq = t.replace(/\s+/g, ' ').trim(), an = autoName(t).toLowerCase(), tp = topicOf(t); var same = T.cols.find(function (k) { var d = T.custom[k]; return /^x/.test(k) && d && !d.summary && (d.q === qq || d.name.toLowerCase() === an || (tp >= 0 && topicOf(d.name + ' ' + d.q) === tp)); }); if (same) need = [same]; }
  /* a counterparty the table doesn't hold: say so, rather than point at a column */
  var cpsNamed = findCounterparties(t), stranger = !rows.length && !cpsNamed.length ? properName(t) : null;
  if (!rows.length && (cpsNamed.length || stranger) && need.length) {
    var who = cpsNamed[0] || stranger, inVault = cpsNamed.length ? DOCS.filter(function (d) { return d.cp === who; }).length : 0;
    return go([{ src: 'table', q: who }], function () { C.msgs.push({ k: 'c', t: who + (inVault ? ' isn’t in this table. Vault has ' + pl(inVault, 'document') + ' with ' + who + '; add them with + if you want them here.' : ' isn’t in this table, and I can’t find it in Vault.') }); });
  }
  if (beforeDate(t)) need = ['ren', 'notice', 'dead'].concat(need.filter(function (c) { return ['ren', 'notice', 'dead'].indexOf(c) < 0; }));
  var missing = need.filter(function (c) { return T.cols.indexOf(c) < 0; });
  /* one contract, or one counterparty's family: the answer itself, here */
  if (rows.length && need.length && oneFamily(rows)) return go([{ src: missing.length ? 'docs' : 'table', q: missing.length ? DOCS[rows[0]].n : need.map(function (c) { return colDef(T, c).name; }).join(', ') + ' for ' + DOCS[rows[0]].cp }], function () { rowAnswer(C, T, rows, need); });
  if (need.length && !missing.length) {
    /* a reading that was stopped left rows empty: asking again reads them, then answers */
    var unread = liveDocs(T).filter(function (id) { return T.cells[id] && need.some(function (k) { return !T.cells[id][k]; }); }).length;
    if (unread && owner) return go([{ src: 'table', q: pl(unread, 'document') + ' not read yet for ' + listNames(need.map(function (c) { return colName(T, c); })) }, 'Reading them now, then answering.'], function () { readUnread(C, T, need, function () { if (plainColumnAsk(t)) whereIs(C, T, need); else answerQ(C, T, t, need); }); });
    if (plainColumnAsk(t)) return go([{ src: 'table', q: need.map(function (c) { return colName(T, c); }).join(', ') }], function () { whereIs(C, T, need); });
    return go([{ src: 'table', q: need.map(function (c) { return colName(T, c); }).join(', ') + ' for ' + pl(n, 'document'), count: pl(n, 'row') }, 'Answered from the cells already in the table.'], function () { answerQ(C, T, t, need); });
  }
  if (!owner) { var lack = listNames(missing.map(function (c) { return COLDEF[c] ? COLDEF[c].name : 'such'; })); return go([{ src: 'table', q: 'it has no ' + lack + ' column' }], function () { notMine(lack); }); }
  var plan = colPlan(t, missing);
  if (!how.direct) return go([{ src: 'table', q: 'it has no ' + listNames(plan.names) + ' column' + (plan.names.length === 1 ? '' : 's') + ' yet' }], function () { C.msgs.push({ k: 'offer', keys: plan.keys, custom: plan.custom, q: t, state: 'open' }); });
  return go(addSteps(T, plan.keys, plan.custom, t), function () { addAndAnswer(C, T, t, plan.keys, plan.custom, how); });
}
/* an instruction to add named columns: each name matched to a library column, a summary, or a new column of that name */
function addColCmd(t) {
  var m = t.trim().replace(/[.!]+$/, '').match(/^(?:please |can you |could you )?(?:add|create|insert|include)(?: me)?(?:\s+(?:a|an|the|new|another|one more))*\s+(.*?)\s*\bcolumns?\b(?:\s+(?:for|with|on|about)\s+(.+))?$/i);
  if (!m) return null;
  var what = ((m[1] || '') + ' ' + (m[2] || '')).trim(); if (!what) return null;
  var keys = [], custom = null;
  what.split(/\s*,\s*|\s+and\s+/).filter(Boolean).forEach(function (p) {
    var low = p.toLowerCase().trim(), lib = Object.keys(COLDEF).find(function (k) { return COLDEF[k].name.toLowerCase().replace(/\?$/, '') === low; });
    if (lib) { if (keys.indexOf(lib) < 0) keys.push(lib); return; }
    if (/summar|overview/.test(low)) { var s = summaryCol(t); keys.push(s.keys[0]); custom = Object.assign(custom || {}, s.custom); return; }
    var k = colsForQuestion(p)[0]; if (k) { if (keys.indexOf(k) < 0) keys.push(k); return; }
    var key = 'x' + (uidN++), nm = p.charAt(0).toUpperCase() + p.slice(1); custom = custom || {};
    custom[key] = { name: nm, q: promptFor(low), type: 'Free text', reads: readsFor(p), gen: genFor(key, p) }; keys.push(key);
  });
  return keys.length ? { keys: keys, custom: custom, names: keys.map(function (k) { return custom && custom[k] ? custom[k].name : COLDEF[k].name; }) } : null;
}
/* a prompt written for a column named in the chat: the usual question for common clauses, else a clear general one */
var PROMPTS = [
  [/non-?compet/, 'Is either party restricted from competing? If so, who is restricted, from doing what, where and for how long?'],
  [/non-?solicit/, 'Is either party restricted from soliciting the other’s staff or customers? If so, for how long?'],
  [/exclusiv/, 'Does the contract grant exclusivity? If so, to whom, for what and for how long?'],
  [/confidential/, 'How long do the confidentiality obligations last, and what do they cover?'],
  [/indemn/, 'Who indemnifies whom, and for what losses? Is the indemnity capped?'],
  [/force majeure/, 'Is there a force majeure clause? Which events does it cover, and what happens if one lasts?'],
  [/intellectual property|\bip\b|ownership/, 'Who owns the intellectual property created under the contract?'],
  [/warrant/, 'What warranties does the supplier give, and for how long?'],
  [/price|increase|indexation/, 'Can prices change during the term? If so, how and by how much?'],
  [/step-?in|escrow/, 'Does the contract give step-in or escrow rights? On what triggers?'],
  [/dispute|arbitration|jurisdiction/, 'How are disputes resolved, and where?']
];
function promptFor(name) {
  for (var i = 0; i < PROMPTS.length; i++) if (PROMPTS[i][0].test(name)) return PROMPTS[i][1];
  return 'Does the contract include a ' + name + ' clause? If it does, what does it say?';
}
/* the columns a question needs: from the library when Clavia knows it, else one new column with the question as its prompt */
function colPlan(t, keys) {
  keys = keys || colsForQuestion(t); var custom = null;
  if (isAbout(t) && !keys.length) { var sp = summaryCol(t); keys = sp.keys; custom = sp.custom; }
  else if (!keys.length) { var key = 'x' + (uidN++); custom = {}; custom[key] = { name: autoName(t), q: t.replace(/\s+/g, ' ').trim(), type: 'Free text', reads: readsFor(t), gen: genFor(key, t) }; keys = [key]; }
  /* asked for an end date, the date column is called that */
  if (keys.indexOf('ren') >= 0 && !/renew/i.test(t) && /end(ing)? date|end of (the )?term|term ends?|when do(es)? (they|it) end|expir/i.test(t)) { custom = custom || {}; custom.ren = Object.assign({}, COLDEF.ren, { name: 'End date', q: 'On what date does the contract’s current term end?' }); }
  return { keys: keys, custom: custom, names: keys.map(function (c) { return custom && custom[c] ? custom[c].name : COLDEF[c].name; }) };
}
function addSteps(T, keys, custom, t) {
  var add = keys.map(function (c) { var d = custom && custom[c] ? custom[c] : COLDEF[c]; return { t: d.name, m: d.type }; });
  return [
    { src: 'table', q: add.length === 1 ? 'this answer isn’t in it yet' : 'these ' + add.length + ' answers aren’t in it yet' },
    { src: 'cols', q: listNames(add.map(function (x) { return x.t; })), rows: add, count: add.length + ' column' + (add.length === 1 ? '' : 's') },
    t && isQuery(t) ? 'Reading starts now. I’ll answer once every document is read.' : 'Reading every document for ' + (add.length === 1 ? 'it' : 'them') + ' now.'
  ];
}
function editByWords(C, T, t) {
  var low = t.toLowerCase().trim();
  var rn = low.match(/^(?:call it|rename it to|rename (?:the )?(.+?) (?:to|as)) (.+)$/);
  if (rn) {
    var target = rn[1] ? findCol(T, rn[1]) : (C.lastCols || []).slice(-1)[0];
    if (!target) { C.msgs.push({ k: 'c', t: 'Which column should I rename? Say, for example, “rename Notice deadline to Exit date”.' }); return; }
    var nm = t.trim().replace(/^(call it|rename it to|rename .+? (to|as))\s+/i, '').replace(/[.]$/, '');
    nm = nm.charAt(0).toUpperCase() + nm.slice(1);
    var old = colName(T, target); T.custom[target] = Object.assign({}, colDef(T, target), { name: nm });
    C.msgs.push({ k: 'c', t: 'Renamed ' + old + ' to ' + nm + '.' }); return;
  }
  var rm = low.match(/^(remove|delete|drop|hide) (?:the )?(.+?)(?: column)?\.?$/);
  if (rm) {
    var k = findCol(T, rm[2]);
    if (!k) { C.msgs.push({ k: 'c', t: 'I can’t find a column called “' + rm[2] + '”.' }); return; }
    var name = colName(T, k), at = T.cols.indexOf(k), n = liveDocs(T).length;
    /* hiding keeps the column and its answers; it only leaves the view */
    if (rm[1] === 'hide') { V(T).hidden[k] = true; C.msgs.push({ k: 'c', t: 'Hid ' + name + '. Its answers are kept; show it again from the hidden columns in the toolbar.', btn: { act: 'showColChat', arg: k, label: 'Show it' } }); return; }
    var dep = depOf(T, k);
    T.cols = T.cols.filter(function (c) { return c !== k; });
    if (S.sel && S.sel.c === k) { S.sel = null; S.pop = false; }
    if (dep) clearDead(T, k);
    C.msgs.push({ k: 'c', t: 'Removed ' + name + ' and its ' + pl(n, 'answer') + '.' + (dep ? ' ' + colName(T, dep) + ' is worked out from it, so it’s cleared too.' : ''), btn: { act: 'undoRemoveCol', arg: k + '|' + at + '|' + n, label: 'Undo', icon: 'undo' } });
  }
}
ACTS({
  undoRemoveCol: function (el) {
    var C = getC(el.dataset.chat), m = C.msgs[+el.dataset.i], T = getT(C.tableId), a = el.dataset.arg.split('|');
    if (T.cols.indexOf(a[0]) < 0) T.cols.splice(Math.min(+a[1], T.cols.length), 0, a[0]);
    liveDocs(T).forEach(function (id) { recalcDead(T, id); });
    m.t = colName(T, a[0]) + ' is back in the table, with its ' + pl(+a[2] || liveDocs(T).length, 'answer') + '.'; m.btn = null; render();
  },
  showColChat: function (el) {
    var C = getC(el.dataset.chat), m = C.msgs[+el.dataset.i], T = getT(C.tableId), k = el.dataset.arg;
    V(T).hidden[k] = false; m.t = colName(T, k) + ' is showing again.'; m.btn = null; render();
  }
});
/* add the columns, read every document for them, then answer the question if it asked one */
function addAndAnswer(C, T, t, keys, custom, how) {
  how = how || {};
  var names = keys.map(function (c) { return custom && custom[c] ? custom[c].name : COLDEF[c].name + (c === 'dead' ? ' (renewal date minus notice)' : ''); });
  var colsM = { k: 'cols', names: names, first: !!how.first }; C.msgs.push(colsM);
  var job = addColumns(T, keys, custom);
  C.lastCols = keys.slice();
  var ask = isQuery(t) ? t : null; C.readyOnce = true;
  var run = { k: 'run', tableId: T.id, keys: keys, total: job ? job.ids.length : 0, job: job };
  C.msgs.push(run); colsM.run = run;
  if (job) {
    job.done = function () {
      run.finished = true;
      if (how.after) how.after(); else if (ask) answerQ(C, T, ask, keys);
      keepSugs(C, T);
      /* after the first request, a few more questions that suit these documents */
      if (how.first) { var last = C.msgs[C.msgs.length - 1]; (last.k === 'c' ? last : colsM).sugs = sugsFor(T); }
      if (!(S.page === 'chat' && S.chatId === C.id)) { C.unseen = true; notify(T.name + ' is ready.', { act: 'openChatId', arg: C.id, label: 'Open' }); }
      S.scrollChat = true;
    };
  }
}
var SUG_POOL = ['When do they renew?', 'What is the liability cap?', 'Can they be assigned?', 'Which law governs them?', 'Can we end them early?', 'What are the payment terms?', 'Who are the parties?'];
function sugsFor(T) {
  var ids = liveDocs(T), pool = startersFor(ids).concat(SUG_POOL).filter(function (q, i, a) { return a.indexOf(q) === i; });
  /* only questions that add something new: none whose main column is already there, no Parties beside a Counterparty column */
  return pool.filter(function (q) { var k = colsForQuestion(q); return k.length && T.cols.indexOf(k[0]) < 0 && !(k[0] === 'parties' && T.cols.indexOf('cpty') >= 0); }).slice(0, 3);
}
function findCol(T, q) {
  q = q.toLowerCase().replace(/^the /, '').trim();
  return T.cols.find(function (c) { return colName(T, c).toLowerCase() === q; }) || T.cols.find(function (c) { return colName(T, c).toLowerCase().indexOf(q) >= 0; }) || null;
}

/* the reading progress for columns being added, with Stop */
function runMsg(C, m, i) {
  var T = getT(m.tableId); if (!T) return '';
  var cr = T.colRun && m.job && T.colRun === m.job ? T.colRun : null, queued = !cr && m.job && T.colQ && T.colQ.indexOf(m.job) >= 0, n = m.total || liveDocs(T).length;
  var steps = '';
  if (cr) steps += '<span class="stp run"><span class="sp-dot"></span>Reading ' + cr.p + ' of ' + n + '<span class="stp-bar"><i style="width:' + Math.round(cr.p / Math.max(1, n) * 100) + '%"></i></span><button class="stp-stop" data-act="runStop" data-chat="' + C.id + '" data-i="' + i + '">Stop</button></span>';
  else if (queued) steps += '<span class="stp"><span class="sp-dot"></span>Waiting for the current reading to finish</span>';
  else if (m.stopped != null) steps += '<span class="stp">' + I('x', 'ico-12') + 'Stopped after ' + m.stopped + ' of ' + n + '</span>';
  else return '';
  return '<div class="steps" role="status">' + steps + '</div>';
}

/* answers once the columns are there */
var MONTHS_FULL = ['january','february','march','april','may','june','july','august','september','october','november','december'];
function beforeDate(t) {
  var m = t.toLowerCase().match(/before (?:the )?(?:1st |1 )?(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*(?: (\d{4}))?/);
  if (!m || !/act|deadline|notice|decide|need|tell|cancel|exit|renew/.test(t.toLowerCase())) return null;
  var mi = MONTHS_FULL.findIndex(function (x) { return x.indexOf(m[1]) === 0; }), now = TODAY0();
  var y = m[2] ? +m[2] : (mi <= now.getMonth() ? now.getFullYear() + 1 : now.getFullYear());
  return new Date(y, mi, 1);
}
function answerQ(C, T, t, keys) {
  var ids = liveDocs(T).filter(function (id) { return T.cells[id]; });
  var by = beforeDate(t);
  if (by && (T.cols.indexOf('dead') >= 0 || T.cols.indexOf('ren') >= 0)) {
    /* answer the column the question names; count everything and say what is set apart */
    var low = t.toLowerCase(), hasD = T.cols.indexOf('dead') >= 0, hasR = T.cols.indexOf('ren') >= 0;
    var useRen = hasR && (!hasD || (/renew|expir|\bends?\b/.test(low) && !/deadline|notice|\bact\b|decide|tell|cancel|exit/.test(low)));
    var k = useRen ? 'ren' : 'dead', at = function (kk, id) { return parseDay(ansText(T, id, kk)); }, rd = readIds(T, k), total = liveDocs(T).length;
    var all = rd.filter(function (id) { var d = at(k, id); return d && d < by && (useRen ? d >= TODAY0() : true); }).sort(function (a, b) { return at(k, a) - at(k, b); });
    var past = useRen ? [] : all.filter(function (id) { return at(k, id) < TODAY0(); }), hit = useRen ? all : all.filter(function (id) { return at(k, id) >= TODAY0(); });
    var html;
    if (useRen) {
      html = hit.length ? '<div><b>' + nf(hit.length) + ' of the ' + nf(total) + ' renew before ' + byLabel(by) + '.</b></div>' + chatTable(T, hit, hasD ? ['ren', 'dead'] : ['ren'], 10) : 'None of them renews before ' + byLabel(by) + '.';
      if (hit.length && hasD) {
        var gone = hit.filter(function (id) { var d = at('dead', id); return d && d < TODAY0(); }), soon = hit.filter(function (id) { var d = at('dead', id); return d && d >= TODAY0() && d <= addDays(TODAY0(), 30); });
        if (gone.length || soon.length) html += '<div>' + (gone.length ? nf(gone.length) + ' of their notice deadlines ha' + (gone.length === 1 ? 's' : 've') + ' already passed' : '') + (gone.length && soon.length ? ', and ' : '') + (soon.length ? nf(soon.length) + ' ' + (soon.length === 1 ? 'is' : 'are') + ' due in the next 30 days' : '') + '.</div>';
      }
    } else {
      html = hit.length ? '<div><b>' + nf(hit.length) + ' ha' + (hit.length === 1 ? 's a' : 've a') + ' notice deadline between today and ' + byLabel(by) + '.</b></div>' + chatTable(T, hit, ['dead', 'ren'], 10) : 'None of them has a notice deadline between today and ' + byLabel(by) + '.';
      if (past.length) html += '<div>' + nf(past.length) + ' more ' + (past.length === 1 ? 'deadline has' : 'deadlines have') + ' already passed.</div>' + chatTable(T, past, ['dead', 'ren'], 5);
    }
    C.msgs.push(unreadNote(T, k, { k: 'c', html: html }, total - rd.length));
    return;
  }
  var custom = keys && keys.length === 1 && /^x/.test(keys[0]) ? keys[0] : null;
  if (custom) {
    var yes = ids.filter(function (id) { var x = T.cells[id][custom]; return x && x.ans && x.state !== 'nic'; });
    if (!yes.length) { C.msgs.push({ k: 'c', t: 'None of the ' + pl(ids.length, 'document') + ' mentions it.' }); return; }
    C.msgs.push({ k: 'c', html: nf(yes.length) + ' of ' + nf(ids.length) + ' mention it: ' + yes.slice(0, 10).map(function (id) { return chip(T, id, custom); }).join(' ') + (yes.length > 10 ? ' and ' + (yes.length - 10) + ' more.' : '') + ' The rest do not.' });
    return;
  }
  followUpAnswer(C, T, t);
}
/* a list answer as a small table: the document opens at the answer's clause; a value shows its cell in the table */
function chatTable(T, ids, cols, max) {
  var show = ids.slice(0, max), more = ids.length - show.length;
  var val = function (id, k) { var c = T.cells[id] && T.cells[id][k]; if (!c) return ''; var has = c.ans && c.state !== 'nic'; return '<button class="ctab-v' + (has ? '' : ' empty') + '" data-act="citeCell" data-arg="' + T.id + '|' + id + '|' + k + '" data-tip="' + (has ? 'Show in the table' : k === 'dead' ? 'No notice period' : 'Not in contract') + '">' + esc(has ? c.ans : '–') + '</button>'; };
  return '<div class="ctab-w"><table class="ctab"><thead><tr><th>Document</th>' + cols.map(function (k) { return '<th>' + esc(colName(T, k)) + '</th>'; }).join('') + '</tr></thead><tbody>'
    + show.map(function (id) { return '<tr><td><button class="ctab-doc" data-act="citeDoc" data-arg="' + T.id + '|' + id + '|' + cols[0] + '" data-tip="Open at the ' + esc(colName(T, cols[0])) + ' clause">' + tglyph('docs', 'cite-ic') + esc(DOCS[id].cp) + '</button></td>' + cols.map(function (k) { return '<td>' + val(id, k) + '</td>'; }).join('') + '</tr>'; }).join('')
    + '</tbody></table>' + (more > 0 ? '<button class="ctab-more" data-act="citeCell" data-arg="' + T.id + '|' + ids[max] + '|' + cols[0] + '">' + nf(more) + ' more in the table</button>' : '') + '</div>';
}
ACTS({ citeDoc: function (el) {
  var a = el.dataset.arg.split('|'), T = getT(a[0]), id = +a[1], key = a[2];
  S.tableId = T.id; S.tableOpen = true; V(T).filter = null; V(T).colFilter = {}; V(T).hidden[key] = false; V(T).group = null; S.flash = { r: id, c: key };
  openDocAt(id, key);
} });
function byLabel(d) { return d.getDate() + ' ' + MONTHS_FULL[d.getMonth()].replace(/^./, function (c) { return c.toUpperCase(); }) + ' ' + d.getFullYear(); }

/* a short draft from what the table says about the named contract: a notice when a notice is asked for, otherwise an email */
function draftReply(C, T, t) {
  var low = t.toLowerCase(), id = liveDocs(T).find(function (x) { var d = DOCS[x]; return low.indexOf(d.cp.toLowerCase().split(' ')[0]) >= 0; });
  if (id == null) { C.msgs.push({ k: 'c', t: 'Which contract is this about? Name the counterparty, for example “Draft an email to Kestrel Freight about the liability cap”, and I’ll write it from that contract.' }); return; }
  var d = DOCS[id], me = PEOPLE[S.viewer].name, doc = d.n.split(' – ')[1] || d.t;
  if (/renewal notice|notice of (non-?)?renew|non-?renewal|notice (to|that we) (end|terminate|not renew)|termination notice|\bnotice\b/.test(low) && !/notice period|about the notice/.test(low)) {
    /* a notice of non-renewal, under the clause the contract gives for it; our own deadline stays out of it */
    var rn = cellOrRead(T, id, 'notice'), cl = rn.x.src ? rn.x.src.cl.replace(/^Clause /, '') : null, end = cellOrRead(T, id, 'ren');
    C.msgs.push({ k: 'c', paras: [
      'Here is a notice of non-renewal to ' + d.cp + (cl ? ', under clause ' + cl : '') + '. If you meant to confirm the renewal instead, say so and I’ll redraft it. Edit it before you send it.',
      'Subject: Notice of non-renewal – ' + doc,
      'Dear ' + d.cp + ' team,',
      'We refer to the ' + doc + ' between us and ' + d.cp + (d.start ? ' dated ' + fmt(d.start) : '') + '. ' + (cl ? 'In accordance with clause ' + cl + ', we' : 'We') + ' give notice that we do not wish the agreement to renew at the end of the current term' + (end.x.ans ? ', on ' + end.x.ans : '') + '.',
      'Please confirm that you have received this notice.',
      'Kind regards,\n' + me
    ] });
    return;
  }
  var need = colsForQuestion(t).filter(function (k) { return k !== 'dead' && T.cells[id] && T.cells[id][k] && T.cells[id][k].ans; });
  var facts = need.map(function (k) { var x = T.cells[id][k]; return 'the ' + colName(T, k).toLowerCase().replace(/\?$/, '') + ' is ' + x.ans + (x.src ? ' (clause ' + x.src.cl.replace(/^Clause /, '') + ')' : ''); });
  var topic = need.length ? colName(T, need[0]).toLowerCase().replace(/\?$/, '') : 'the agreement';
  C.msgs.push({ k: 'c', paras: [
    'Here is a draft to ' + d.cp + '. Edit it before you send it.',
    'Subject: ' + doc + ' – ' + topic,
    'Dear ' + d.cp + ' team,',
    'Ahead of the renewal of our agreement, we would like to revisit ' + (facts.length ? 'the current terms: ' + listNames(facts) + '.' : 'some of its terms.') + ' We would welcome a call in the next two weeks to discuss a revised position.',
    'Kind regards,\n' + me
  ] });
}

function listNames(a) { return a.length < 2 ? (a[0] || '') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]; }
