/* ================================================================
   What Clavia says back: greetings and open questions, windows of
   time ("the next 90 days"), answers about one contract or one
   counterparty's family, and where an answer already sits in the table.
 ================================================================ */
var MONTHS_LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
function longDate(d) { return d.getUTCDate() + ' ' + MONTHS_LONG[d.getUTCMonth()] + ' ' + d.getUTCFullYear(); }
function ordinal(n) { var s = ['th', 'st', 'nd', 'rd'], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); }

/* ---------- reading the message ---------- */
/* "hi", "hello Clavia, how are you?", "good morning": a greeting, however it goes on, as long as it asks nothing about contracts */
function isGreeting(p) { return /^(hi|hello|hey|hiya|good (morning|afternoon|evening))\b/.test(p) && !CONTRACT_WORDS.test(p.replace(/^(hi|hello|hey|hiya|good (morning|afternoon|evening))\b/, '')) && !/\b(what can you|how can you|can you help|help me)\b/.test(p); }
function isOpenAsk(p) { return /\b(what can you do|what do you do|how can you help|can you help( me)?$|help me$|who are you|what is clavia|what can clavia do|what can i do here)\b/.test(p) && !CONTRACT_WORDS.test(p.replace(/\b(help|what can you do)\b/g, '')) || /^help$/.test(p); }
function isThanks(p) { return /^(thanks|thank you|thx|cheers|great thanks|many thanks|ta)\b/.test(p) && p.split(' ').length < 7 && !CONTRACT_WORDS.test(p); }
function isOk(p) { return /^(ok|okay|k|sure|fine|got it|great|cool|alright|all right|noted|perfect)$/.test(p); }
function isDraft(t) { return /^(please )?(can you |could you )?(draft|write|compose|prepare)\b|\b(email|e-mail|letter)\b|\bnotice (of|to) (non-?)?renew/i.test(t); }
/* words that make a message about contracts; with none of them, and no column or counterparty, it is something else */
var CONTRACT_WORDS = /contract|agreement|document|clause|\bterms?\b|part(y|ies)|renew|notice|deadline|liab|\bcap\b|capped|\blaw\b|govern|pay|fee|price|cost|value|terminat|assign|confiden|indemn|warrant|insur|audit|\bdata\b|privacy|exclusiv|compet|solicit|dispute|force majeure|\bip\b|intellectual|obligation|sign|\bdates?\b|supplier|customer|vendor|service|\bsla\b|deliver|licen|right|consent|control|breach|penalt|discount|rebate|minimum|summar|compare|draft|email|letter|column|\brows?\b|table|review|risk|playbook|expir|\bstart|\bend\b|owner|counterpart|uptime|sub-?process|transfer|delet|hosted|location|step-?in|escrow|arbitrat|jurisdiction|court|nda|dpa|\bsow|\bmsa/i;
function offTopic(t) { return !CONTRACT_WORDS.test(t) && !colsForQuestion(t).length && !findCounterparties(t).length; }
function isAbout(t) { return /^(please |can you |could you )?(summari[sz]e|compare|explain|give me (a|an) (summary|overview)|tell me about)\b|\bsummary of\b/i.test((t || '').trim()); }
function everyDoc(t) { return /\b(each|every|all|these|them|those)\b/i.test(t); }
/* common slips of the keyboard in the words Clavia listens for: "Whcih contrcts renew in the nxt 90 days" */
var VOCAB = ['which', 'what', 'when', 'where', 'contracts', 'contract', 'agreements', 'agreement', 'documents', 'document', 'renew', 'renews', 'renewal', 'renewals', 'expire', 'expiring', 'notice', 'deadline', 'deadlines', 'liability', 'summarise', 'compare', 'governing', 'governed', 'payment', 'termination', 'assignment', 'months', 'weeks', 'days', 'between', 'review', 'supplier', 'customer'];
var TYPO_SHORT = { nxt: 'next', wht: 'what', whcih: 'which', wich: 'which', teh: 'the' };
function editDist1(a, b) {
  if (a === b) return true; if (Math.abs(a.length - b.length) > 1) return false;
  var i = 0; while (i < a.length && i < b.length && a[i] === b[i]) i++;
  if (a.length === b.length) return a.slice(i + 1) === b.slice(i + 1) || (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
  return a.length > b.length ? a.slice(i + 1) === b.slice(i) : a.slice(i) === b.slice(i + 1);
}
function fixTypos(t) {
  return t.replace(/[A-Za-z]+/g, function (w) {
    var low = w.toLowerCase(); if (TYPO_SHORT[low]) return keepCase(w, TYPO_SHORT[low]); if (low.length < 5 || VOCAB.indexOf(low) >= 0) return w;
    var hit = VOCAB.find(function (v) { return Math.abs(v.length - low.length) <= 1 && editDist1(low, v); });
    return hit ? keepCase(w, hit) : w;
  });
}
function keepCase(w, v) { return /^[A-Z]/.test(w) ? v.charAt(0).toUpperCase() + v.slice(1) : v; }
/* a window of time: "the next five months", "in 2027", "between July and December 2027", "next year", "soon" */
var NUMW = { a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, eighteen: 18, thirty: 30, sixty: 60, ninety: 90 };
var MON3 = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
var MON_RE = '(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*';
function monthStart(mi, y) { return D(y, mi + 1, 1); }
function monthEnd(mi, y) { return D(y, mi + 2, 0); }
function windowOf(t) {
  var low = t.toLowerCase(), now = TODAY0(), Y = now.getUTCFullYear(), m, nextYearOf = function (mi) { return mi < now.getUTCMonth() ? Y + 1 : Y; };
  if ((m = low.match(/(?:next|coming|within(?: the next)?|in the next|over the next) (\d+|a|an|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|eighteen|thirty|sixty|ninety) (day|week|month|year)s?/))) {
    var n = /\d/.test(m[1]) ? +m[1] : NUMW[m[1]];
    return { from: now, to: m[2] === 'day' ? addDays(now, n) : m[2] === 'week' ? addDays(now, n * 7) : addMonths(now, m[2] === 'year' ? n * 12 : n) };
  }
  if ((m = low.match(new RegExp('(?:between|from) ' + MON_RE + '(?: (\\d{4}))? (?:and|to|until|through|-|–) ' + MON_RE + '(?: (\\d{4}))?')))) {
    var a = MON3.indexOf(m[1]), b = MON3.indexOf(m[3]), yb = m[4] ? +m[4] : m[2] ? +m[2] : nextYearOf(a), ya = m[2] ? +m[2] : (b < a ? yb - 1 : yb);
    return { from: monthStart(a, ya), to: monthEnd(b, yb) };
  }
  if ((m = low.match(new RegExp('\\b(?:in|during|for) ' + MON_RE + '(?: (\\d{4}))?\\b')))) { var mi = MON3.indexOf(m[1]), y = m[2] ? +m[2] : nextYearOf(mi); return { from: monthStart(mi, y), to: monthEnd(mi, y) }; }
  if (/\bnext year\b/.test(low)) return { from: D(Y + 1, 1, 1), to: D(Y + 1, 12, 31) };
  if (/\bthis year\b/.test(low)) return { from: now, to: D(Y, 12, 31) };
  if ((m = low.match(/\b(?:in|during|for) (20\d\d)\b/))) return { from: D(+m[1], 1, 1) > now ? D(+m[1], 1, 1) : now, to: D(+m[1], 12, 31) };
  if (/\bnext (month)\b/.test(low)) return { from: now, to: addMonths(now, 1) };
  if (/\bnext quarter\b/.test(low)) return { from: now, to: addMonths(now, 3) };
  if (/\b(soon|shortly|upcoming|coming up)\b/.test(low)) return { from: now, to: addDays(now, 90) };
  return null;
}
/* "Jul–Dec 2027", "in the next 90 days", "by 24 Jan 2027" */
function rangeTitle(W) {
  if (+W.from === +TODAY0()) { var days = Math.round((W.to - W.from) / 864e5); return [30, 60, 90, 180, 365].indexOf(days) >= 0 ? 'in the next ' + days + ' days' : 'by ' + fmt(W.to); }
  var a = MONTHS[W.from.getUTCMonth()], b = MONTHS[W.to.getUTCMonth()], ya = W.from.getUTCFullYear(), yb = W.to.getUTCFullYear();
  return a === b && ya === yb ? 'in ' + a + ' ' + ya : ya === yb ? a + '–' + b + ' ' + yb : a + ' ' + ya + '–' + b + ' ' + yb;
}
function windowWords(W) {
  var days = Math.round((W.to - W.from) / 864e5);
  if (W.from.getUTCDate() === 1 && +W.to === +monthEnd(W.from.getUTCMonth(), W.from.getUTCFullYear())) return 'in ' + MONTHS_LONG[W.from.getUTCMonth()] + ' ' + W.from.getUTCFullYear();
  if (+W.from === +TODAY0()) return [30, 60, 90, 180, 365].indexOf(days) >= 0 ? 'in the next ' + days + ' days' : 'by ' + longDate(W.to);
  return 'between ' + longDate(W.from) + ' and ' + longDate(W.to);
}
var CPS = null;
function cpList() { if (!CPS) { CPS = []; DOCS.forEach(function (d) { if (d.cp && CPS.indexOf(d.cp) < 0) CPS.push(d.cp); }); } return CPS; }
var CP_COMMON = /^(global|first|united|national|general|summit|pacific|north|south|east|west|new|city|data|cloud|office|energy|legal|group|services|supplier|customer|contract|orbit)$/;
/* every counterparty a message names: by full name, or by a first word only one of them has, in any case */
function findCounterparties(t) {
  var low = t.toLowerCase(), out = [];
  cpList().forEach(function (c) { if (c.length > 3 && low.indexOf(c.toLowerCase()) >= 0) out.push(c); });
  (low.match(/\b[a-z]{4,}\b/g) || []).forEach(function (w) {
    if (CP_COMMON.test(w) || out.some(function (c) { return c.toLowerCase().indexOf(w) === 0; })) return;
    var hits = cpList().filter(function (c) { return c.split(' ')[0].toLowerCase() === w; });
    if (hits.length === 1) out.push(hits[0]);
  });
  return out;
}
/* a name typed with capitals that is no counterparty in Vault: "Zephyr Labs" */
var NOT_NAMES = /^(New York|England|Wales|England And Wales|Scotland|United Kingdom|European Union|Vault|Clavia|Notice|Renewal|Liability|Governing|Monday|Tuesday|Wednesday|Thursday|Friday)$/;
function properName(t) {
  var m, re = /(?:\b(?:with|for|about|from|does|do|did|is|are|has|have|of|at|when|whether)\s+)([A-Z][\w&.'-]+(?:\s+[A-Z][\w&.'-]+)+)/g;
  while ((m = re.exec(t))) { var nm = m[1].replace(/[.?!,]+$/, ''); if (!NOT_NAMES.test(nm) && !COLDEF_NAME(nm) && MON3.indexOf(nm.slice(0, 3).toLowerCase()) < 0) return nm; }
  return null;
}
function COLDEF_NAME(nm) { var low = nm.toLowerCase(); return Object.keys(COLDEF).some(function (k) { return COLDEF[k].name.toLowerCase().replace(/\?$/, '') === low; }); }
function topicOf(t) { var low = String(t || '').toLowerCase(); for (var i = 0; i < TOPIC_GEN.length; i++) if (TOPIC_GEN[i][0].test(low)) return i; return -1; }
/* the rows of the table (or, with no table, the Vault documents) for the counterparties named */
function namedRows(T, t) {
  var cps = findCounterparties(t); if (!cps.length) return [];
  return (T ? liveDocs(T) : DOCS.map(function (d) { return d.id; })).filter(function (id) { return cps.indexOf(DOCS[id].cp) >= 0; });
}
function oneFamily(ids) { return ids.every(function (id) { return DOCS[id].cp === DOCS[ids[0]].cp; }); }
/* an answer for one contract: from its cell when the table has one, otherwise read from the document */
var LOOSE_T = { custom: {}, cols: [], cells: {}, exceptions: {}, pbMap: {}, pbAll: '', pbRow: {} };
function cellOrRead(T, id, k) { var x = T && T.cells[id] && T.cells[id][k]; return x ? { x: x, inT: true } : { x: genCell(T || LOOSE_T, DOCS[id], k), inT: false }; }
function citeOf(T, id, k, r) {
  if (ansOf(r) === 'Not in the contract') return '';
  var cl = r.x.src && r.x.src.cl, calc = colDef(T, k).calc;
  if (r.inT && r.x.ans) return ' ' + chip(T, id, k, cl || (calc ? 'Calculated' : 'Source'));
  return cl ? ' <span class="cite-t">' + esc(cl) + '</span>' : calc ? ' <span class="cite-t">Calculated</span>' : '';
}
function ansOf(r) { return r.x.ans && r.x.state !== 'nic' && r.x.state !== 'ur' ? String(r.x.ans) : 'Not in the contract'; }

/* ---------- one contract, or one counterparty's family ---------- */
function rowAnswer(C, T, ids, keys) {
  var show = ids.slice(0, 4), paras = [];
  if (ids.length > 1) paras.push(esc(DOCS[ids[0]].cp) + ' has ' + pl(ids.length, 'document') + ' in this table.');
  show.forEach(function (id) {
    paras.push('<b>' + esc(DOCS[id].n) + '</b><br>' + keys.map(function (k) {
      var r = cellOrRead(T, id, k); return esc(colDef(T, k).name.replace(/\?$/, '')) + ': ' + esc(ansOf(r)) + citeOf(T, id, k, r);
    }).join('<br>'));
  });
  if (ids.length > show.length) paras.push('And ' + nf(ids.length - show.length) + ' more in the table.');
  C.msgs.push({ k: 'c', hparas: paras });
}
/* where an answer already sits: the column, how far along, and whether it is hidden */
function whereIs(C, T, keys) {
  var vis = visibleCols(T), v = V(T), b = function (k) { return '<b>' + esc(colName(T, k)) + '</b>'; };
  var shown = keys.filter(function (k) { return !v.hidden[k]; }), hid = keys.filter(function (k) { return v.hidden[k]; });
  var nhid = T.cols.filter(function (c) { return c !== 'pb' && v.hidden[c]; }).length, chipName = '<b>' + nhid + ' hidden column' + (nhid === 1 ? '' : 's') + '</b>';
  var h = 'You’ll find ' + (keys.length === 1 ? 'this' : 'these') + ' in the ';
  if (shown.length) h += listNames(shown.map(b)) + ' column' + (shown.length === 1 ? '' : 's') + ', the ' + listNames(shown.map(function (k) { return ordinal(vis.indexOf(k) + 2); })) + ' from the left.';
  if (hid.length && !shown.length) h += listNames(hid.map(b)) + ' column' + (hid.length === 1 ? ', which is' : 's, which are') + ' hidden at the moment. Show ' + (hid.length === 1 ? 'it' : 'them') + ' again from ' + chipName + ' in the toolbar.';
  else if (hid.length) h += ' ' + listNames(hid.map(b)) + (hid.length === 1 ? ' is' : ' are') + ' hidden at the moment; show ' + (hid.length === 1 ? 'it' : 'them') + ' again from ' + chipName + ' in the toolbar.';
  C.msgs.push({ k: 'c', html: h, btn: { act: 'goCol', arg: keys.join(','), label: hid.length ? 'Show in the table' : 'Go to the column' + (keys.length === 1 ? '' : 's') } });
}
ACTS({
  goCol: function (el) {
    var C = getC(el.dataset.chat), T = C && getT(C.tableId); if (!T) return;
    var keys = el.dataset.arg.split(','), v = V(T); keys.forEach(function (k) { v.hidden[k] = false; });
    S.tableId = T.id; S.tableOpen = true; v.full = false; render();
    var th = $('.thb[data-arg="' + keys[0] + '"]'), g = $('.gs'); if (!th || !g) return;
    var cell = th.closest('th'), rh = g.querySelector('th.rh');
    g.scrollLeft = Math.max(0, cell.offsetLeft - (rh ? rh.offsetWidth : 0) - 8);
    keys.forEach(function (k) { var x = $('.thb[data-arg="' + k + '"]'); if (x) { x.closest('th').classList.add('th-flash'); setTimeout(function () { x.closest('th').classList.remove('th-flash'); }, 1600); } });
  }
});

/* ---------- summarise and compare, answered in the chat ---------- */
function sideWords(d) { return d.t === 'NDA' ? '' : ', where we are the ' + (d.s === 'Buyer' ? 'customer' : 'supplier'); }
function capWords(d) { var c = capOf(d); if (!c) return ''; return /^(uncapped|unlimited)/i.test(c.short) ? 'Liability is ' + c.short.charAt(0).toLowerCase() + c.short.slice(1) : 'Liability is capped at ' + (d.t === 'NDA' ? c.short : c.text); }
function docSummary(d) {
  var w = d.t === 'NDA' ? 'mutual NDA' : /^[A-Z]{2,}/.test(d.t) ? d.t : d.t.charAt(0).toLowerCase() + d.t.slice(1), art = /^(NDA|MSA|[aeiou])/i.test(w) ? 'An ' : 'A ';
  var s = art + w + ' between us and ' + d.cp + sideWords(d) + '.';
  if (d.r) s += ' ' + (d.start && d.tm ? (d.start > TODAY0() ? 'It starts on ' : 'It started on ') + fmt(d.start) + ' for an initial term of ' + d.tm + ' months, and ' : 'It ') + (d.a ? 'renews automatically on ' + fmt(d.r) + (d.nd ? ' unless notice is given ' + d.nd + ' days before' : '') : 'ends on ' + fmt(d.r)) + '.';
  if (d.cap && capOf(d)) s += ' ' + capWords(d) + (d.law ? ', and the law of ' + d.law + ' governs it' : '') + '.';
  if (d.value) s += ' Annual fees are $' + d.value.toLocaleString('en-US') + '.';
  return s;
}
/* a summary in a few plain sentences: what it is, how long it runs and how it renews, and the cap on liability */
function summaryText(d) {
  var w = d.t === 'NDA' ? 'mutual NDA' : /^[A-Z]{2,}/.test(d.t) ? d.t : d.t.charAt(0).toLowerCase() + d.t.slice(1), art = /^(NDA|MSA|[aeiou])/i.test(w) ? 'An ' : 'A ';
  var s = art + w + ' with ' + d.cp + sideWords(d) + '.';
  if (d.r) s += ' It ' + (d.start && d.tm ? (d.start > TODAY0() ? 'will run ' : 'runs ') + d.tm + ' months from ' + fmt(d.start) + ' and ' : '') + (d.a ? 'renews automatically on ' + fmt(d.r) + (d.nd ? ' unless ' + d.nd + ' days’ notice is given' : '') : 'ends on ' + fmt(d.r)) + '.';
  if (d.cap && capOf(d)) s += ' ' + capWords(d).replace(/ at .*/, function (x) { return ' at ' + capOf(d).short; }) + (d.law ? ', under the law of ' + d.law : '') + '.';
  return s;
}
/* why, in one line: what Clavia chose to focus on for this kind of contract */
function summaryWhy(d) {
  var w = /^[A-Z]{2,}/.test(d.t) ? d.t : d.t.charAt(0).toLowerCase() + d.t.slice(1);
  return d.t === 'NDA' ? 'Focused on the parties, how long it lasts and the governing law.' : 'Focused on the parties, the term, renewal and the liability cap.';
}
/* a summary as facts: one short line for the cell, the facts as label and value, and the clauses they come from */
function summaryData(d) {
  var w = /^[A-Z]{2,}/.test(d.t) ? d.t : d.t.charAt(0).toLowerCase() + d.t.slice(1), W = w.charAt(0).toUpperCase() + w.slice(1), refs = [];
  var add = function (k, s) { if (s && s.pid && !refs.some(function (x) { return x.pid === s.pid; })) refs.push({ k: k, cl: s.cl, page: s.page, pid: s.pid }); };
  try { add('Term and renewal', srcFor(d, 'ren')); } catch (e) {}
  try { add('Liability', srcFor(d, 'cap')); } catch (e) {}
  try { var g = COLDEF.law.gen(d); add('Governing law', g && g.src); } catch (e) {}
  var parts = [['Our side', d.s === 'Buyer' ? 'Customer (we buy)' : 'Supplier (we sell)']];
  if (d.start && d.tm) parts.push(['Term', fmt(d.start) + ' · ' + d.tm + ' months']);
  if (d.r) parts.push([d.a ? 'Renews' : 'Ends', fmt(d.r) + (d.a ? (d.nd ? ' unless ' + d.nd + ' days’ notice' : ' automatically') : '')]);
  if (d.cap && capOf(d)) parts.push(['Liability cap', capOf(d).short]);
  if (d.law) parts.push(['Governing law', d.law]);
  if (d.value) parts.push(['Annual fees', '$' + d.value.toLocaleString('en-US')]);
  return { ans: W + ' with ' + d.cp + (d.r ? (d.a ? ', renews ' : ', ends ') + fmt(d.r) : '') + '.', parts: parts, refs: refs };
}
function mainDoc(ids, cp) { var mine = ids.filter(function (id) { return DOCS[id].cp === cp; }); return mine.find(function (id) { return !/statement|order|amend|nda|dpa|addendum/i.test(DOCS[id].t); }) || mine[0]; }
function aboutDocs(C, t, ids, T) {
  var cps = []; ids.forEach(function (id) { if (cps.indexOf(DOCS[id].cp) < 0) cps.push(DOCS[id].cp); });
  var topic = colsForQuestion(t).filter(function (k) { return COLDEF[k] && !COLDEF[k].calc; }).slice(0, 2);
  var cmp = /^(please |can you |could you )?compare/i.test(t.trim()) && cps.length > 1 && topic.length;
  /* a new chat is named for what it is about, not the first words typed */
  if (!C.named) {
    var tn = topic.map(function (k) { return COLDEF[k].name.replace(/\?$/, ''); });
    C.title = cmp ? listNames(tn) + ': ' + listNames(cps.slice(0, 2)) + (cps.length > 2 ? ' and others' : '') : listNames(cps.slice(0, 2)) + (/summar|overview/i.test(t) ? ' summary' : tn.length ? ' ' + tn[0].toLowerCase() : ' contracts');
    C.named = true;
  }
  if (cmp) {
    var paras = ['Here’s how ' + (cps.length === 2 ? 'they' : 'these ' + cps.length) + ' compare on ' + listNames(topic.map(function (k) { return COLDEF[k].name.toLowerCase().replace(/\?$/, ''); })) + ':'];
    cps.forEach(function (cp) {
      var id = mainDoc(ids, cp);
      paras.push('<b>' + esc(DOCS[id].n) + '</b><br>' + topic.map(function (k) { var r = cellOrRead(T, id, k); return (topic.length > 1 ? esc(COLDEF[k].name.replace(/\?$/, '')) + ': ' : '') + esc(ansOf(r)) + citeOf(T, id, k, r); }).join('<br>'));
    });
    C.msgs.push({ k: 'c', hparas: paras }); return;
  }
  var show = cps.length > 1 ? cps.map(function (cp) { return mainDoc(ids, cp); }) : ids.slice(0, 3), out = [];
  if (cps.length === 1 && ids.length > 1) out.push(esc(cps[0]) + ' has ' + pl(ids.length, 'document') + ' with us' + (T ? ' in this table' : '') + '.');
  show.forEach(function (id) { out.push('<b>' + esc(DOCS[id].n) + '</b><br>' + esc(docSummary(DOCS[id]))); });
  if (cps.length === 1 && ids.length > show.length) out.push('And ' + nf(ids.length - show.length) + ' more: ' + typeCounts(ids.slice(show.length)) + '.');
  C.msgs.push({ k: 'c', hparas: out });
}
/* "4 amendments, 4 order forms, 3 master agreements and 7 others" */
function typeCounts(ids) {
  var c = {}; ids.forEach(function (id) { c[DOCS[id].t] = (c[DOCS[id].t] || 0) + 1; });
  var ks = Object.keys(c).sort(function (a, b) { return c[b] - c[a]; }), top = ks.slice(0, 3), rest = ks.slice(3).reduce(function (s, k) { return s + c[k]; }, 0);
  return listNames(top.map(function (k) { return nf(c[k]) + ' ' + typePlural(k, c[k]); }).concat(rest ? [nf(rest) + (rest === 1 ? ' other' : ' others')] : []));
}
/* asked of every document, a summary is a column of its own */
/* a summary column: as long as the request asks for; with nothing said, the same summary the chat gives */
function summaryLen(t) {
  var low = (t || '').toLowerCase();
  return /one[- ](line|sentence)|single (line|sentence)|in a line/.test(low) ? 'line' : /\b(short|brief|briefly|concise|quick|tl;?dr|two or three|2-3)\b/.test(low) ? 'short' : 'full';
}
function oneLine(d) {
  var w = d.t === 'NDA' ? 'mutual NDA' : /^[A-Z]{2,}/.test(d.t) ? d.t : d.t.charAt(0).toLowerCase() + d.t.slice(1), art = /^(NDA|MSA|[aeiou])/i.test(w) ? 'An ' : 'A ';
  return art + w + ' with ' + d.cp + (d.r ? (d.a ? ', renewing automatically on ' : ', ending on ') + fmt(d.r) : '') + '.';
}
function summaryCol(t) {
  var key = 'x' + (uidN++), c = {}, len = summaryLen(t);
  var q = len === 'line' ? 'Summarise the contract in one line: what it is, who it is with and when it ends or renews.'
    : len === 'short' ? 'Summarise the contract in two or three sentences: what it is, its term and renewal, and its liability cap.'
    : 'Summarise the contract: what it is and who it is with, its term and renewal, its liability cap and governing law, and its annual fees.';
  c[key] = { name: 'Summary', q: q, type: 'Free text', reads: 'The whole contract', summary: len,
    gen: function (r) { return { ans: len === 'line' ? oneLine(r) : len === 'short' ? summaryText(r) : docSummary(r), docOnly: true, why: summaryWhy(r) }; } };
  return { keys: [key], custom: c };
}

/* a contract type named in a request: "all NDAs", "our statements of work" */
var TYPE_WORDS = [
  [/\bndas?\b|non-?disclosure|confidentiality agreements?/, ['NDA'], 'NDAs'],
  [/\bdpas?\b|data processing (agreements?|addend(um|a))/, ['DPA'], 'DPAs'],
  [/statements? of work|\bsows?\b/, ['Statement of work'], 'statements of work'],
  [/order forms?/, ['Order form'], 'order forms'],
  [/amendments?/, ['Amendment'], 'amendments'],
  [/\bmsas?\b|master (services )?agreements?/, ['Master agreement', 'Customer MSA'], 'master agreements'],
  [/supplier agreements?/, ['Supplier agreement'], 'supplier agreements'],
  [/supply agreements?/, ['Supply agreement'], 'supply agreements'],
  [/services agreements?/, ['Services agreement'], 'services agreements'],
  [/licen[cs]e agreements?/, ['Licence agreement'], 'licence agreements'],
  [/subscription agreements?/, ['Subscription agreement'], 'subscription agreements'],
  [/renewal orders?/, ['Renewal order'], 'renewal orders']
];
function typeOf(t) { var low = t.toLowerCase(); for (var i = 0; i < TYPE_WORDS.length; i++) if (TYPE_WORDS[i][0].test(low)) return { types: TYPE_WORDS[i][1], plural: TYPE_WORDS[i][2] }; return null; }

/* ---------- a chat with no table yet: what to do with a message ---------- */
function routeAsk(C, t) {
  t = fixTypos(t);
  var low = t.toLowerCase(), plain = low.replace(/[!.,?]/g, '').replace(/\s+/g, ' ').trim();
  if (isGreeting(plain)) { greet(C, 'hello'); return; }
  if (isOpenAsk(plain)) { greet(C, 'open'); return; }
  if (isThanks(plain)) { respond(C, [], function () { C.msgs.push({ k: 'c', t: 'You’re welcome. Ask me anything else about your contracts.' }); }); return; }
  if (isOk(plain)) { respond(C, [], function () { C.msgs.push({ k: 'c', t: 'Okay. Ask me anything about your contracts when you’re ready.' }); }); return; }
  var named = namedRows(null, t);
  if (isAbout(t) && named.length) {
    var cps0 = findCounterparties(t);
    respond(C, [{ src: 'vault', q: cps0.join(' and '), rows: docRows(named.slice(0, 6)), count: pl(named.length, 'result') }].concat(cps0.slice(0, 2).map(function (cp) { return { src: 'docs', q: DOCS[mainDoc(named, cp)].n }; })), function () { aboutDocs(C, t, named, null); });
    return;
  }
  /* what the request asks for, all of it at once: a type of document, counterparties, a window of time, change of control */
  var ty = typeOf(t), cps = findCounterparties(t), coc = /change of control|acqui|merger|takeover/.test(low), every = /all (our )?contracts|every contract|whole portfolio/.test(low);
  var W = /renew|expir|\bend|\bdue\b|up for/.test(low) ? windowOf(t) : null;
  if (!W && !cps.length && /\brenewals\b|up for renewal|\bexpiring\b/.test(low)) W = { from: TODAY0(), to: addDays(TODAY0(), 90) };
  var stranger = !cps.length ? properName(t) : null;
  if (stranger && /\bwith\b/.test(low)) {
    C.title = stranger + ' contracts'; C.named = true;
    startReview(C, { ids: [], text: 'I couldn’t find any contracts with ' + stranger + ' in Vault.' }, [{ src: 'vault', q: stranger, count: 'No results' }]);
    return;
  }
  if (W || ty || cps.length || coc || every) {
    var signedOnly = !!(W || ty || coc);
    var ids = DOCS.filter(function (d) {
      if (signedOnly && d.status !== 'Executed') return false;
      if (ty && ty.types.indexOf(d.t) < 0) return false;
      if (cps.length && cps.indexOf(d.cp) < 0) return false;
      if (W && !(d.r && d.r >= W.from && d.r <= W.to)) return false;
      if (coc && !(d.s === 'Buyer' && d.t !== 'DPA')) return false;
      return true;
    });
    if (W) ids.sort(function (a, b) { return a.r - b.r; });
    ids = ids.map(function (d) { return d.id; });
    var n = ids.length, janJun = W && !ty && !cps.length && !coc && +W.from === +D(2027, 1, 1) && +W.to === +D(2027, 6, 30);
    var noun = ty ? (n === 1 ? ty.plural.replace(/s$/, '').replace(/statements of work/, 'statement of work') : ty.plural) : coc ? (n === 1 ? 'supplier contract' : 'supplier contracts') : (n === 1 ? 'document' : 'documents');
    var someEnd = W && ids.some(function (id) { return !DOCS[id].a; });
    var parts = (cps.length ? ' with ' + listNames(cps) : '') + (W ? ' that ' + (someEnd ? (n === 1 ? 'ends ' : 'end or renew ') : (n === 1 ? 'renews ' : 'renew ')) + windowWords(W) : '');
    var what = (signedOnly ? 'signed ' : '') + noun + parts;
    C.title = janJun ? CHAT_TITLE : cps.length && !ty && !W ? cps[0] + (cps.length > 1 ? ' and others' : '') + ' contracts' : (cps.length ? cps[0] + ' ' : '') + (ty ? ty.plural.charAt(0).toUpperCase() + ty.plural.slice(1) : coc ? 'Supplier contracts' : every ? 'All contracts' : 'Contracts') + (W ? ' renewing ' + (janJun ? 'Jan–Jun 2027' : rangeTitle(W)) : '');
    if (ty && !W && !cps.length) C.title = 'Signed ' + ty.plural;
    C.named = true; C.window = W || null;
    var look = { src: 'vault', q: what.replace(/^signed /, ''), rows: docRows(ids.slice(0, 6)), count: n ? pl(n, 'result') : 'No results' };
    if (!n) { respond(C, [look], function () { C.msgs.push({ k: 'c', t: 'I couldn’t find any ' + (signedOnly ? 'signed ' : '') + (ty ? ty.plural : coc ? 'supplier contracts' : 'documents') + parts.replace(/ that renews? /, ' that renew ') + ' in Vault.' }); }); return; }
    var filt = { cps: cps.slice(), status: signedOnly ? ['Executed'] : [], sides: coc ? ['Buyer'] : [], types: ty ? ty.types.map(typeGroup).filter(function (x, i, a) { return a.indexOf(x) === i; }) : [] };
    if (W) { filt.from = W.from.toISOString().slice(0, 7); filt.to = W.to.toISOString().slice(0, 7); }
    var steps = [look]; if (W) steps.push('Sorted them by renewal date, soonest first.');
    /* folders named in SharePoint or Google Drive (21 Nov): Vault is filtered at once; files from the other sources are checked and only the matches kept */
    var wantSp = /sharepoint/i.test(t), wantGd = /google drive/i.test(t);
    if (wantSp || wantGd) {
      var wantV = /vault/i.test(t), pool = DOCS.filter(function (d) { return !d.uploaded && (!ty || ty.types.indexOf(d.t) >= 0); });
      var pick = function (r, nMatch, nAll) { var a = ids.filter(function (id) { return id % 3 === r; }).slice(0, nMatch); return a.concat(pool.filter(function (d) { return d.id % 3 === r && ids.indexOf(d.id) < 0; }).slice(0, nAll - a.length).map(function (d) { return d.id; })); };
      var spIds = wantSp ? pick(1, 6, 14) : [], gdIds = wantGd ? pick(2, 3, 7) : [];
      var vIds = wantV ? ids.filter(function (id) { return spIds.indexOf(id) < 0 && gdIds.indexOf(id) < 0; }) : [];
      var groups = [];
      if (vIds.length) groups.push({ src: 'vault', ids: vIds });
      if (spIds.length) groups.push({ src: 'sp', ids: spIds, folder: ty && /NDA/.test(ty.types.join()) ? 'Legal / NDAs' : 'Legal / Contracts' });
      if (gdIds.length) groups.push({ src: 'gd', ids: gdIds, folder: 'Commercial / Renewals 2027' });
      var outside = listNames(groups.filter(function (g) { return g.src !== 'vault'; }).map(function (g) { return g.src === 'sp' ? 'SharePoint' : 'Google Drive'; }));
      var all = [].concat(vIds, spIds, gdIds), keep = W ? 'renewing ' + windowWords(W) : 'that match';
      var said = groups.length === 1 ? 'I found the folder. Its ' + nf(all.length) + ' documents will be checked' : (groups.length === 2 ? 'I found both folders.' : 'I found all ' + ['', '', '', 'three', 'four'][groups.length] + ' folders.') + (vIds.length ? ' The Vault documents are already filtered.' : '') + ' The ' + outside + ' documents will be checked';
      said += W ? ' for their renewal dates, and only those ' + keep + ' will be kept.' : ', and only those that match will be kept.';
      steps = [{ src: 'vault', q: what.replace(/^signed /, ''), rows: docRows(all.slice(0, 6)), count: pl(all.length, 'result') }];
      startReview(C, { ids: all, groups: groups, okIds: ids, filter: janJun ? renewalCfg().filter : filt, name: C.title, q: coc ? 'What happens on a change of control?' : t, found: C.title, fullText: said }, steps);
      return;
    }
    startReview(C, { ids: ids, filter: janJun ? renewalCfg().filter : filt, name: C.title, q: coc ? 'What happens on a change of control?' : t, found: C.title, text: 'I found ' + nf(n) + ' ' + what + '.' }, steps);
    return;
  }
  if (/table|review|contracts|documents|files|analy[sz]e/.test(low)) {
    var nm = /supplier/.test(low) ? 'Supplier contract review' : /customer/.test(low) ? 'Customer contract review' : /nda/.test(low) ? 'NDA review' : null;
    C.title = nm || 'Contract review'; C.named = true;
    startReview(C, { ids: null, name: nm });
  } else greet(C, 'other');
}
/* hello, "what can you do?", or something outside contracts: what Clavia does, and three ways in */
var PILLS = [{ t: 'Analyse my files in a review table', ic: 'table' }, { t: 'Which contracts renew in the next 90 days?', ic: 'calendar' }, { t: 'Summarise the Kestrel Freight agreement', ic: 'file' }];
function greet(C, kind) {
  var first = PEOPLE[S.viewer].name.split(' ')[0];
  var lead = kind === 'hello' ? 'Hi ' + first + '. I can find contracts in Vault, answer questions about them, and draft from what they say.' : kind === 'other' ? 'I can’t help with that one, but I can find contracts in Vault, answer questions about them, and draft from what they say.' : 'I can find contracts in Vault, answer questions about them, and draft from what they say.';
  respond(C, [], function () { C.msgs.push({ k: 'c', paras: [lead, 'For work across many contracts, I set up a review table: one row per document and one column per question, with every answer linked to the clause it comes from.', 'Where would you like to start?'], pills: PILLS }); });
}
function pillsHtml(C, ps) {
  return '<div class="pills" role="list" aria-label="Suggestions">' + ps.map(function (p) { return '<button class="pill" role="listitem" data-act="sendPill" data-chat="' + C.id + '" data-arg="' + esc(p.t) + '">' + I(p.ic, 'ico-14') + '<span>' + esc(p.t) + '</span></button>'; }).join('') + '</div>';
}
/* a suggestion is sent as if typed: in a table chat it adds its columns straight away */
function sendAs(C, t) { C.msgs.push({ k: 'u', t: t }); if (C.tableId) followUp(C, getT(C.tableId), t, { direct: true }); else routeAsk(C, t); S.scrollChat = true; render(); }
ACTS({
  sendPill: function (el) { var C = getC(el.dataset.chat); if (C) sendAs(C, el.dataset.arg); },
  askSug: function (el) {
    var C = getC(S.chatId); if (!C) return;
    /* the suggestions not picked move to the newest answer, so you can pick another */
    var t = el.dataset.arg, src = C.msgs.slice().reverse().find(function (m) { return m.sugs && m.sugs.indexOf(t) >= 0; });
    C.sugLeft = src ? src.sugs.filter(function (x) { return x !== t; }) : null;
    sendAs(C, t);
  },
  offerAdd: function (el) {
    var x = msgOf(el), T = getT(x.C.tableId); x.P.state = 'added';
    if (x.P.keys) { addAndAnswer(x.C, T, x.P.q, x.P.keys, x.P.custom, {}); S.tableOpen = true; S.scrollChat = true; render(); return; }
    addColumns(T, [x.P.col]); S.tableOpen = true; render();
  }
});
