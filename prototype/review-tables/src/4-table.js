/* the one-line icon for the wrap toggle: lines cut short */
var WRAP_ONE = '<svg class="ico ico-14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M3 7h18M3 12h12M3 17h18"/><path d="M18.5 10.5 20 12l-1.5 1.5"/></svg>';
/* ================================================================
   The review table: grid, source panel, document view, review queue.
   mode: owner (Matt, beside his chat) · check (can verify) · view (read only)
 ================================================================ */
function modeOf(T) { var a = access(T, S.viewer); return a === 'owner' ? 'owner' : canVerify(T, S.viewer) ? 'check' : 'view'; }
function renderSplit(C, T) {
  var v = V(T), focus = !!(S.doc || (S.panel && S.sel) || libOpen(T)), cw = S.chatW[focus ? 'focus' : 'base'], cls = 'split' + (v.chatMin ? ' chat-min' : '') + (focus ? ' focus' + (S.doc ? ' doc' : '') : '');
  C._wasOpen = true;
  var h = '<div class="' + cls + '"' + (cw && !v.chatMin ? ' style="--chat-w:' + cw + 'px"' : '') + '><aside class="chat" aria-label="Chat">'
    + '<div class="t-head"><button class="t-title" data-act="stub" data-arg="Renaming a chat"><span>' + esc(C.title) + '</span></button><span class="grow"></span><button class="ib" data-act="chatMin" aria-label="Hide chat" data-tip="Hide chat">' + I('panelL') + '</button></div>'
    + '<div class="t-scroll" data-keep="chat' + C.id + '"><div class="t-col">' + renderMessages(C, true) + '</div></div>'
    + '<div class="t-foot">' + composer('side', 'Ask anything…') + '</div></aside>';
  if (!v.chatMin) h += '<div class="split-bar" role="separator" aria-orientation="vertical" aria-label="Resize the chat" tabindex="0" data-splitbar></div>';
  h += tableArea(T) + '</div>';
  return h + overlays(T);
}
function renderSharedTable() {
  var T = curT(); if (!T) return '';
  return '<div class="split no-chat">' + tableArea(T) + '</div>' + overlays(T);
}
function tableArea(T) {
  /* a document opens over the table: with the chat folded, the table's own Name column stays on the left (as in Harvey), then the page, then its answers */
  if (S.doc && !S.queue) return '<div class="dva"><div class="dv-main">' + renderDoc(T) + '</div></div>'; var sp = S.panel && S.sel && T.cells[S.sel.r], lib = !sp && libOpen(T), side = sp || lib; return '<div class="tpw' + (side ? ' with-sp' : '') + '"' + (side && S.spW ? ' style="--sp-w:' + S.spW + 'px"' : '') + '>' + renderTable(T) + (side ? '<div class="divider sp-div" role="separator" tabindex="0" aria-orientation="vertical" aria-label="' + (sp ? 'Resize the answer panel' : 'Resize the column library') + '" data-drag="sp"></div>' + (sp ? renderSource(T) : renderLib(T)) : '') + '</div>'; }
function overlays(T) { return (S.doc && S.queue ? renderDoc(T) : '') + (S.queue && S.queue.tableId === T.id ? (S.queue.done ? renderDone(T) : renderQueue(T)) : ''); }

/* ---------- rows: filters, sorts, groups ---------- */
function visibleCols(T) { var v = V(T); return T.cols.filter(function (c) { return c !== 'pb' && !v.hidden[c]; }); }
/* which table columns a playbook rule speaks to */
function ruleCols(name) {
  var n = String(name || '');
  if (/price/i.test(n)) return [];
  if (/liab/i.test(n)) return ['cap'];
  if (/terminat/i.test(n)) return ['tfc'];
  if (/renew|term/i.test(n)) return ['ren', 'auto', 'notice', 'dead'];
  if (/law/i.test(n)) return ['law'];
  if (/payment/i.test(n)) return ['pay'];
  if (/service|credit/i.test(n)) return ['sla'];
  if (/sub-?process|data/i.test(n)) return ['subproc', 'loc'];
  return [];
}
function pbCovered(k) { return Object.keys(PBRULES).some(function (pid) { return (PBRULES[pid] || []).some(function (r) { return ruleCols(r.name).indexOf(k) >= 0; }); }); }
function pbOn(T, k) { var d = colDef(T, k); return d && d.pb != null ? !!d.pb : pbCovered(k); }
var PBMEMO = {};
function pbRow(T, id) {
  var k = T.id + ':' + id; if (PBMEMO[k]) return PBMEMO[k];
  var out = { res: 'None', rule: null, cols: {} };
  if (T.cols.indexOf('pb') < 0 || !T.cells[id] || !T.cells[id].pb) return (PBMEMO[k] = out);
  var pr = PB(T, id); out.res = pr.res; if (pr.res === 'None' || !pr.pid) return (PBMEMO[k] = out);
  var rx = pr.res === 'Within' ? null : ruleFor(DOCS[id], pr.pid, pr.why); out.rule = rx ? rx.rule : null;
  var hit = out.rule ? ruleCols(out.rule.name) : [];
  (PBRULES[pr.pid] || []).forEach(function (r) { ruleCols(r.name).forEach(function (c) { if (T.cols.indexOf(c) >= 0 && pbOn(T, c)) out.cols[c] = hit.indexOf(c) >= 0 ? pr.res : (out.cols[c] || 'Within'); }); });
  return (PBMEMO[k] = out);
}
/* the playbook's mark in cells and facts: its own book icon, so a red flag only ever means a person flagged the answer */
var FLAG = I('book', 'ico-12');
function pbCellMark(T, id, c) {
  var p = pbRow(T, id), res = p.cols[c]; if (res !== 'Fallback' && res !== 'Outside') return '';
  var tip = 'Playbook: ' + res;
  return '<span class="pbcm ' + res + '" role="img" aria-label="' + tip + '" data-tip="' + tip + '">' + FLAG + '</span>';
}
/* AI confidence as a percentage; only medium (60–89%) and low (under 60%) are marked */
function confPct(T, cell) {
  if (cell && cell.edited) return null; /* an answer a person set has no Clavia confidence */
  if (!cell || !cell.conf) return null;
  var h = hash('pct' + cell.r + cell.c) % 100;
  return cell.conf === 'High' ? 90 + h % 9 : cell.conf === 'Medium' ? 62 + h % 27 : 34 + h % 16;
}
function confBand(p) { return p == null ? '' : p >= 90 ? 'hi' : p >= 60 ? 'mid' : 'low'; }
function cmk(x) { return x ? '<span class="cmk">' + x + '</span>' : ''; }
function confMark(T, cell) {
  var p = confPct(T, cell), b = confBand(p); if (!b || b === 'hi') return '';
  var w = { hi: 'High', mid: 'Medium', low: 'Low' }[b] + ' confidence';
  return '<span class="cdot ' + b + '" role="img" aria-label="' + w + '" data-tip="' + w + '"></span>';
}
function rowOrder(T) {
  var v = V(T), ids = liveDocs(T);
  if (v.filter) ids = ids.filter(function (id) {
    if (v.filter === 'out') return T.cols.indexOf('pb') >= 0 && !!pbFlags(T, id).Outside;
    if (v.filter === 'exc') return !!T.exceptions[id];
    if (v.filter === 'failed') return !!T.run.failed[id];
    var row = T.cells[id]; return row && T.cols.some(function (c) { var x = row[c]; if (!x) return false; if (v.filter === 'nr') return needsRev(T, x); if (v.filter === 'fl') return !!x.flag; if (v.filter === 'nyv') return x.state === 'nyv' && !needsRev(T, x) && !x.flag; return x.state === v.filter; });
  });
  if (v.assignedMe) ids = ids.filter(function (id) { return T.assigned[id] && T.assigned[id].who === S.viewer; });
  if (v.adv) ids = ids.filter(function (id) { return fSet(T, id, v.adv); });
  Object.keys(v.colFilter).forEach(function (k) { var set = v.colFilter[k]; if (!set || !set.length) return; ids = ids.filter(function (id) { var x = T.cells[id] && T.cells[id][k]; return x && set.indexOf(cellText(T, id, k)) >= 0; }); });
  var sort = v.sort || (v.filter === 'out' ? { c: 'dead', dir: 1 } : null);
  if (sort) ids.sort(function (a, b) { var ea = sortEmpty(T, a, sort.c), eb = sortEmpty(T, b, sort.c); if (ea !== eb) return ea ? 1 : -1; var A = sortVal(T, a, sort.c), B = sortVal(T, b, sort.c); return (A < B ? -1 : A > B ? 1 : 0) * sort.dir; });
  if (v.group) { var g = v.group; ids.sort(function (a, b) { var A = groupKey(a, g), B = groupKey(b, g); return A < B ? -1 : A > B ? 1 : 0; }); }
  return ids;
}
/* one level of grouping, drawn like the Repository: chevron, kind icon, name, count, and a summary */
var GICON = {
  btn: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="4" width="17" height="6" rx="1.5"/><rect x="3.5" y="14" width="17" height="6" rx="1.5"/></svg>',
  cp: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#BDB7AD" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16M15 9h4a1 1 0 0 1 1 1v11M3 21h18M8 8h3M8 12h3M8 16h3"/></svg>',
  t: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#BDB7AD" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4 4 8l8 4 8-4-8-4z"/><path d="m4 12 8 4 8-4M4 16l8 4 8-4"/></svg>',
  s: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#BDB7AD" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7a4 4 0 0 0 6 0zM19 7l-3 7a4 4 0 0 0 6 0z"/></svg>'
};
var GLABEL = { cp: 'Counterparty', t: 'Contract type', s: 'Our side' };
function grpRow(T, v, g, ids, span) {
  var n = ids.filter(function (x) { return groupKey(x, v.group) === g; }).length, open = !v.collapsed[g];
  return '<tr class="grp"><td class="grp-h" colspan="' + (span + 1) + '"><button class="grp-b" data-act="toggleGroup" data-arg="' + esc(g) + '" aria-expanded="' + open + '"><svg class="grp-c" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B6862" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + (open ? 'm7 10 5 5 5-5' : 'm10 7 5 5-5 5') + '"/></svg>' + GICON[v.group] + '<span class="grp-nm">' + esc(g) + '</span><span class="grp-ct">' + n + '</span></button></td></tr>';
}
function groupKey(id, g) { var d = DOCS[id]; return g === 't' ? d.t : g === 'cp' ? d.cp : d.s; }
function cellText(T, id, k) { var x = T.cells[id][k]; if (k === 'pb') return PB(T, id).res === 'None' ? 'Not checked' : PB(T, id).res; return x.ans || (x.state === 'ur' ? 'Unreadable' : 'Not in contract'); }
/* empty answers sit at the bottom whichever way a column is sorted */
function sortEmpty(T, id, k) {
  var r = DOCS[id], c = T.cells[id] && T.cells[id][k];
  if (k === 'ren') return !r.r; if (k === 'dead') return !r.dead; if (k === 'pb') return PB(T, r.id).res === 'None';
  return !(c && c.ans) || c.state === 'nic' || c.state === 'ur';
}
function sortVal(T, id, k) {
  var c = T.cells[id] && T.cells[id][k], d = colDef(T, k) || {}, a = c && c.ans ? String(c.ans) : '';
  if (k === 'pb') return ['Outside', 'Fallback', 'Within', 'None'].indexOf(PB(T, id).res);
  if (d.type === 'Date') { var dt = parseDay(a.split(' or ')[0]); if (dt) return +dt; }
  if (d.type === 'Money' || k === 'cap') { var mk = moneyKey(a); if (mk != null) return mk; }
  if (d.type === 'Number') { var m = a.match(/(\d+(?:\.\d+)?)\s*(day|week|month|year)?/i); if (m) { var n = +m[1], u = (m[2] || 'day').toLowerCase(); return u === 'week' ? n * 7 : u === 'month' ? n * 30 : u === 'year' ? n * 365 : n; } }
  return a.toLowerCase();
}
/* a money answer as one number: caps in months of fees first (2× annual fees is 24 months), then amounts, then unlimited */
function moneyKey(a) {
  var m;
  if (/uncapped|unlimited|no cap/i.test(a)) return 9e14;
  if ((m = a.match(/(\d+(?:\.\d+)?)\s*[×x]\s*(?:the )?annual/i))) return +m[1] * 12 + 0.5; /* just after the same number of months, so the two never interleave */
  if ((m = a.match(/(\d+)\s*months?/i))) return +m[1];
  if ((m = a.match(/\$\s?([\d,]+(?:\.\d+)?)/))) return 1e6 + parseFloat(m[1].replace(/,/g, '')) / 1e3;
  return null;
}

/* ---------- panel ---------- */
function renderTable(T) {
  var k = counts(T), running = T.run.active, mode = modeOf(T), v = V(T), owner = mode === 'owner';
  var badge = mode === 'owner' ? '' : mode === 'check' ? '<span class="shared-b">' + I('users', 'ico-12') + 'Shared by ' + esc(PEOPLE[T.owner].name) + ' · you can check answers</span>' : '<span class="shared-b">' + I('eye', 'ico-12') + 'Shared by ' + esc(PEOPLE[T.owner].name) + ' · view only' + (T.verifiedOnly ? ' · verified answers only' : '') + '</span>';
  var h = '<section class="tp" aria-label="' + esc(T.name) + '"><div class="tp-h">' + chatShow(T) + '<div class="grow"><h2><span class="tp-nm" title="' + esc(T.name) + '">' + esc(T.name) + '</span>' + (owner ? '<button class="ib tp-pen" data-act="renameTable" aria-label="Rename table" data-tip="Rename">' + I('pencil', 'ico-14') + '</button>' : '') + ' ' + badge + (T.inVault ? '<span class="shared-b">' + I('vlt', 'ico-12') + 'In Vault</span>' : '') + '</h2>'
    + '</div>'
    + '<div class="tp-acts">' + (owner ? shareHead(T) : '')
    + '<button class="btn btn-sm tp-actions tp-ix" data-act="exportMenu" aria-haspopup="menu">' + I('export') + 'Export</button>'
    + (owner ? '<button class="ib" data-act="full" aria-label="' + (v.full ? 'Exit full screen' : 'Full screen') + '" data-tip="' + (v.full ? 'Exit full screen' : 'Full screen') + '">' + I(v.full ? 'min' : 'max') + '</button>' : '')
    + '<button class="ib" data-act="closeTable" aria-label="Close table" data-tip="Close table">' + I('x') + '</button></div></div>';
  if (running) h += '<div class="runbar" role="status"><span><b>Reading contracts</b> · ' + T.run.p + ' of ' + T.docs.length + '</span><div class="prog" aria-hidden="true"><i style="width:' + (T.run.p / T.docs.length * 100) + '%"></i></div><span>' + timeLeft(T) + '</span><span class="hint-t">Open any finished cell, or leave and come back.</span></div>';
  var tb = function (act, icon, label, extra) { return '<button class="btn btn-sm tb-b' + (act === 'colMgrMenu' && S.hintColMgr && Date.now() - S.hintColMgr < 3000 ? ' hint' : '') + '" data-act="' + act + '" aria-label="' + label + '" data-tip="' + label + '"' + (extra || '') + '>' + I(icon) + '<span class="lbl">' + label + '</span></button>'; };
  var nf = (v.filter ? 1 : 0) + Object.keys(v.colFilter).filter(function (c) { return v.colFilter[c] && v.colFilter[c].length; }).length + (v.assignedMe ? 1 : 0) + advCount(v);
  var nhid = T.cols.filter(function (c) { return c !== 'pb' && v.hidden[c]; }).length;
  h += '<div class="tbar" role="toolbar" aria-label="Table actions">'
    + (owner ? tb('addFilesMenu', 'filePlus', 'Add files', ' aria-haspopup="menu"') : '')
    + '<button class="btn btn-sm tb-b' + (nf ? ' on' : '') + '" data-act="filterMenu" aria-haspopup="menu" aria-label="Filter" data-tip="Filter">' + I('filter') + '<span class="lbl">Filter' + (nf ? ' · ' + nf : '') + '</span></button>'
    + (nhid ? '<button class="btn btn-sm tb-b tb-hid" data-act="hiddenMenu" aria-haspopup="menu" aria-label="Show hidden columns" data-tip="Show hidden columns">' + I('eyeOff') + '<span class="lbl">' + nhid + ' hidden column' + (nhid === 1 ? '' : 's') + '</span></button>' : '')
    + (owner ? tb('colMgrMenu', 'colAdd', 'Add columns') : '')
    + (owner ? tb('assignMenu', 'userPlus', 'Assign', ' data-arg="all" aria-haspopup="menu"') : '')
    + '<span class="grow"></span>'
    + '<span class="wrapt" role="group" aria-label="Text in cells"><button class="wrapt-b' + (v.wrap ? '' : ' on') + '" data-act="wrapSet" data-arg="0" aria-pressed="' + !v.wrap + '" aria-label="One line" data-tip="One line">' + WRAP_ONE + '</button><button class="wrapt-b' + (v.wrap ? ' on' : '') + '" data-act="wrapSet" data-arg="1" aria-pressed="' + !!v.wrap + '" aria-label="Wrap text" data-tip="Wrap text">' + I('wrap', 'ico-14') + '</button></span>'
    + (mode !== 'view' ? '<button class="btn btn-sm tb-run tb-save" data-act="saveMenu" aria-haspopup="menu">Save' + I('chevD', 'ico-12') + '</button>' : '')
    + '</div>';
  if (mode === 'view' && T.verifiedOnly) { var tot = 0, ver = 0; liveDocs(T).forEach(function (id) { visibleCols(T).forEach(function (c) { var x = T.cells[id] && T.cells[id][c]; if (!x) return; tot++; if (x.state === 'v' || (x.state === 'nic' && x.by)) ver++; }); }); h += '<div class="vbar" role="status">' + I('eye', 'ico-14') + '<span>Legal is checking these answers. Each one appears here as soon as it’s verified: <b>' + ver + ' of ' + tot + '</b> so far.</span></div>'; }
  if (owner) h += sugBar(T);
  h += renderGrid(T, mode);
  if (visibleCols(T).length) h += '<div class="g-legend" aria-label="Confidence key"><span><i class="cdot mid" aria-hidden="true"></i>Medium confidence</span><span><i class="cdot low" aria-hidden="true"></i>Low confidence</span></div>';
  var nsel = Object.keys(v.rowsSel).filter(function (id) { return v.rowsSel[id]; }).length;
  if (nsel && mode !== 'view') h += '<div class="bulk" role="region" aria-label="Selected rows"><span class="n">' + nsel + ' selected</span>' + (nsel === 1 ? '<button data-act="openSel">' + I('ext', 'ico-14') + 'Open</button>' : '')
    + '<button data-act="assignMenu" data-arg="sel">' + I('userPlus', 'ico-14') + 'Assign</button>' 
    + (owner ? '<button data-act="rerunRows">' + I('refresh', 'ico-14') + 'Re-run</button><button class="bulk-ic" data-act="removeRows" aria-label="Remove from table" data-tip="Remove from table">' + I('trash', 'ico-14') + '</button>' : '') + '<button data-act="clearSel" aria-label="Clear selection">' + I('x', 'ico-14') + '</button></div>';
  return h + '</section>';
}
function cntBtn(T, key, inner) { var on = V(T).filter === key; return '<button class="cnt" data-act="filter" data-arg="' + key + '" aria-pressed="' + on + '">' + inner + (on ? '<span class="x">' + I('x', 'ico-12') + '</span>' : '') + '</button>'; }

/* ---------- grid ---------- */
function renderGrid(T, mode) {
  PBMEMO = {};
  var cols = visibleCols(T), ids = rowOrder(T), v = V(T), sg = mode === 'owner' && T.sug ? T.sug : [];
  /* a filter that hides a ticked row unticks it, so the selection bar never acts on rows you can't see */
  Object.keys(v.rowsSel).forEach(function (id) { if (v.rowsSel[id] && ids.indexOf(+id) < 0) delete v.rowsSel[id]; });
  var all = ids.length && ids.every(function (id) { return v.rowsSel[id]; }), some = ids.some(function (id) { return v.rowsSel[id]; });
  var cw = v.colW || {}, wide = cols.reduce(function (s, c) { return s + (cw[c] || 176) + 24; }, 0);
  var h = (Object.keys(cw).length ? '<style>' + Object.keys(cw).map(function (c) { return '#grid-' + T.id + ' th[data-c="' + c + '"], #grid-' + T.id + ' td.cell[data-c="' + c + '"] { width: ' + cw[c] + 'px; min-width: ' + cw[c] + 'px; max-width: ' + cw[c] + 'px; }'; }).join('') + '</style>' : '')
    + '<div class="gs" id="grid-' + T.id + '" data-keep="grid' + T.id + '"><table class="g' + (some ? ' sel-on' : '') + (v.wrap ? ' wrap' : '') + '" style="min-width:' + (300 + wide + sg.length * 240 + 150) + 'px" role="grid" aria-label="' + esc(T.name) + '" aria-rowcount="' + (ids.length + 1) + '"><thead><tr>';
  h += '<th class="rh" scope="col"><div class="th-rh">' + (mode !== 'view' ? '<button class="chk" role="checkbox" aria-checked="' + (all ? 'true' : some ? 'mixed' : 'false') + '" data-act="selAll" aria-label="Select all rows">' + (all ? I('check', 'ico-12') : some ? '<svg class="ico ico-12" viewBox="0 0 24 24" style="stroke-width:3"><path d="M6 12h12"/></svg>' : '') + '</button>' : '') + '<span>Name</span></div></th>';
  cols.forEach(function (c) {
    var d = colDef(T, c), sorted = v.sort && v.sort.c === c, filt = (v.colFilter[c] && v.colFilter[c].length) || advCols(v)[c];
    h += '<th scope="col" data-c="' + c + '" aria-sort="' + (sorted ? (v.sort.dir > 0 ? 'ascending' : 'descending') : 'none') + '"' + (T.colRun && T.colRun.keys.indexOf(c) >= 0 ? ' class="new"' : '') + '><div class="thw"><button class="thb" data-act="colMenu" data-arg="' + c + '" aria-haspopup="menu" title="' + esc(d.name) + '">' + colTypeIco(d) + '<span class="nm">' + esc(d.name) + '</span>' + (sorted ? '<span class="srt" data-tip="' + (v.sort.dir > 0 ? 'Sorted ascending' : 'Sorted descending') + '" aria-hidden="true">' + I(v.sort.dir > 0 ? 'arrowUp' : 'arrowDown', 'ico-12') + '</span>' : '') + fieldMark(T, c)
      + (d.manual ? '<span class="ty" data-tip="Filled in by people">' + I('pencil', 'ico-12') + '</span>' : '')
      + (filt ? '<span class="ty" data-tip="Filtered">' + I('filter', 'ico-12') + '</span>' : '') + '</button></div><span class="col-rs" data-rs="' + c + '" title="Drag to resize" aria-hidden="true"></span></th>';
  });
  var ex = 1;
  if (sg.length) h += sugHead(T);
  h += '<th class="th-add" scope="col">' + (mode === 'owner' ? '<button class="tha" data-act="addColQuick" aria-haspopup="dialog">' + I('plus', 'ico-12') + 'Add column</button>' : '') + '</th>';
  h += '</tr></thead><tbody>';
  if (!ids.length) h += '<tr><td colspan="' + (cols.length + 1 + ex + sg.length) + '"><div class="g-empty">' + (liveDocs(T).length ? 'Nothing matches these filters. <button class="link" data-act="clearFilters">Clear the filters</button>' : 'This table has no rows. ' + (mode === 'owner' ? '<button class="link" data-act="addFilesMenu" aria-haspopup="menu">Add files</button> to start.' : '')) + '</div></td></tr>';
  var first = true, lastG = null;
  /* big tables: draw only the rows near the screen, with spacers above and below */
  var virt = ids.length > 200 && !v.group, vs = 0, ve = ids.length, all = ids;
  if (virt) { var top = (keep['grid' + T.id] || [0])[0]; vs = Math.max(0, Math.floor(top / ROWH) - 40); ve = Math.min(ids.length, vs + 110); VIRT[T.id] = { top: top }; ids = ids.slice(vs, ve); h += '<tr class="vsp" aria-hidden="true"><td colspan="' + (cols.length + 1 + ex + sg.length) + '" style="height:' + (vs * ROWH) + 'px"></td></tr>'; }
  ids.forEach(function (id) {
    var r = DOCS[id], row = T.cells[id], failed = T.run.failed[id], pending = !row && !failed;
    if (v.group) {
      var g = groupKey(id, v.group);
      if (g !== lastG) { lastG = g; var n = ids.filter(function (x) { return groupKey(x, v.group) === g; }).length; h += grpRow(T, v, g, ids, cols.length + ex); }
      if (v.collapsed[g]) return;
    }
    var asg = T.assigned[id];
    h += '<tr class="' + (v.rowsSel[id] ? 'sel ' : '') + (failed ? 'err' : '') + (S.doc && S.doc.r === id ? ' doc-on' : '') + '" data-row="' + id + '">';
    h += '<td class="rh"><div class="rhin"' + (mode !== 'view' ? ' data-act="selRow" data-arg="' + id + '" style="cursor:pointer"' : '') + '>' + (mode !== 'view' ? '<button class="chk" role="checkbox" aria-checked="' + !!v.rowsSel[id] + '" data-act="selRow" data-arg="' + id + '" aria-label="Select ' + esc(r.n) + '">' + (v.rowsSel[id] ? I('check', 'ico-12') : '') + '</button>' : '<span></span>')
      + '<span class="tile"><b>' + (/docx$/.test(r.file || '') ? 'DOC' : 'PDF') + '</b></span><div style="min-width:0"><div class="nm" title="' + esc(r.n + ' · ' + r.t) + '">' + esc(r.n) + '</div>'  + (V(T).labels ? '<div class="mt">' + esc(r.cp) + ' · ' + esc(r.t) + '</div>' : '')
      + (failed ? '<div class="rowerr">' + STATE.ur.svg.replace('<svg', '<svg width="12" height="12"') + 'Could not open page 4 of the file <button class="link" data-act="retryRows" data-arg="' + T.id + '">Retry row</button></div>' : '')
      + (r.unreadable && mode === 'owner' ? '<div class="rowerr">' + STATE.ur.svg.replace('<svg', '<svg width="12" height="12"') + 'Scanned image, no text <button class="link" data-act="betterCopy" data-arg="' + id + '">Upload a better copy</button></div>' : '') + '</div>'
      + '<span class="rslot' + (asg ? ' has-asg' : '') + '">' + (asg ? '<span class="rasg" data-tip="Assigned to ' + esc(PEOPLE[asg.who].name) + '">' + av(asg.who, 'av-20') + '</span>' : '') + (mode !== 'view' ? '<button class="ib rmore" data-act="rowMenu" data-arg="' + id + '" aria-haspopup="menu" aria-label="Row actions for ' + esc(r.n) + '">' + I('more') + '</button>' : '') + '</span></div></td>';
    cols.forEach(function (c) {
      var cell = row && row[c], on = S.sel && S.sel.r === id && S.sel.c === c;
      var colPending = T.colRun && T.colRun.keys.indexOf(c) >= 0 && T.colRun.ids.indexOf(id) >= T.colRun.p;
      var dim = v.filter && ['v', 'tc', 'nic', 'nyv', 'ur'].indexOf(v.filter) >= 0 && cell && cell.state !== v.filter;
      var tab = (on || (!S.sel && first)) ? 0 : -1; first = false;
      var hidden = cell && mode === 'view' && T.verifiedOnly && cell.state !== 'v' && !(cell.state === 'nic' && cell.by);
      var label = colName(T, c) + ': ' + (pending || colPending ? 'reading' : hidden ? 'not yet verified by Legal' : cell ? (cell.ans || 'Not in contract') + ', ' + STATE[cell.state].w : '');
      h += '<td class="cell c-' + c + (on ? ' on' : '') + (dim ? ' dim' : '') + (cell && !hidden && !cv2() && cmOpen(cell) ? ' cm-on' : '') + '" role="gridcell" tabindex="' + tab + '" data-act="cell" data-r="' + id + '" data-c="' + c + '" aria-label="' + esc(label) + '"><div class="cin">'
        + (cell && S.inline && S.inline.r === id && S.inline.c === c ? '<input class="cell-inp" id="cell-inp" data-act="noop" data-enter="inlineSave" value="' + esc(cell.ans || '') + '" aria-label="Edit ' + esc(colName(T, c)) + '">' : pending || failed || colPending || !cell ? '<span class="shim"></span><span class="shim s2"></span>' : mode === 'view' ? cellView(T, cell, c, r) : cellBody(T, cell, c, r)) + '</div></td>';
    });
    if (sg.length) h += sugCells(T);
    if (ex) h += '<td class="cadd" aria-hidden="true"></td>';
    h += '</tr>';
  });
  if (virt) h += '<tr class="vsp" aria-hidden="true"><td colspan="' + (cols.length + 1 + ex + sg.length) + '" style="height:' + ((all.length - ve) * ROWH) + 'px"></td></tr>';
  return h + '</tbody></table></div>';
}
var ROWH = 48, VIRT = {};
document.addEventListener('scroll', function (e) {
  var g = e.target; if (!g.classList || !g.classList.contains('gs')) return;
  var T = curT(); if (!T || !VIRT[T.id]) return;
  if (Math.abs(g.scrollTop - VIRT[T.id].top) > ROWH * 25) { keep['grid' + T.id] = [g.scrollTop, g.scrollLeft]; VIRT[T.id].top = g.scrollTop; render(); }
}, true);
function cellBody(T, cell, c, r) {
  if (cell.state === 'ur') return '<div class="ans nic"><span class="st st-ur">' + STATE.ur.svg + 'Unreadable</span></div>';
  var meta = V(T).labels ? '<div class="cmeta">' + stTag(cell.state) + (cell.state === 'nic' || cell.manual ? '' : confTag(cell.conf)) + '</div>' : '';
  var mark = V(T).labels ? '' : cell.state === 'v' ? '<span class="qm qm-v" role="img" aria-label="Verified" data-tip="Verified">' + STATE.v.svg + '</span>' : cell.manual ? '' : confMark(T, cell);
  if (c === 'pb') { var ex = T.exceptions[r.id]; return '<div class="arow">' + pbTag(PB(T, r.id).res) + mark + '</div>' + (ex ? '<span class="exc-tag">' + I('shield', 'ico-12') + (ex.status === 'approved' ? 'Exception to ' + ex.end : 'Exception waiting') + '</span>' : '') + meta; }
  if (cell.manual && !cell.ans) return '<div class="ans nic">Not decided</div>' + meta;
  var emptyW = c === 'dead' ? (cell.cleared ? 'Can’t be worked out' : 'No notice period') : 'Not in contract';
  if ((cell.state === 'nic' || !cell.ans) && !V(T).labels) return '<div class="ans nic dash" aria-label="' + emptyW + '" data-tip="' + emptyW + '">–</div>';
  if (cell.state === 'nic' || !cell.ans) return '<div class="ans nic"><span class="st st-nic">' + STATE.nic.svg + emptyW + '</span></div>' + (cell.by ? '<div class="cmeta">' + esc(PEOPLE[cell.by].name.split(' ')[0]) + ' confirmed</div>' : '');
  return '<div class="arow"><div class="ans' + (cell.edited ? ' edited' : '') + '">' + esc(cell.ans) + (cell.two && cell.state === 'tc' ? ' <span style="color:var(--work-ink)">or ' + esc(cell.two[1].ans) + '</span>' : '') + '</div>' + cmk(pbCellMark(T, r.id, c) + mark) + '</div>' + meta;
}
/* what a business user sees: verified answers, the rest held back by default */
function cellView(T, cell, c, r) {
  var ok = cell.state === 'v' || (cell.state === 'nic' && cell.by);
  if (!ok && T.verifiedOnly) return '<div class="ans nic held" data-tip="Not yet verified by Legal">–</div>';
  var body = c === 'pb' ? pbTag(PB(T, r.id).res) : '<div class="ans">' + esc(cell.ans || 'Not in contract') + '</div>';
  return body + '<div class="cmeta">' + (ok ? stTag('v') + (cell.src ? '<span class="clink">' + I('link', 'ico-12') + esc(cell.src.cl.replace('Clause ', 'cl. ')) + '</span>' : '') : '<span class="st st-nyv">' + STATE.nyv.svg + 'Not yet verified by Legal</span>') + '</div>';
}

/* ---------- source panel ---------- */
function renderSource(T) {
  var sel = S.sel, r = DOCS[sel.r], key = sel.c, d = colDef(T, key), cell = T.cells[sel.r][key], mode = modeOf(T);
  if (!cell) return '';
  var viewHidden = mode === 'view' && T.verifiedOnly && cell.state !== 'v' && !(cell.state === 'nic' && cell.by);
  var h = '<aside class="sp" aria-label="Source"><div class="sp-h"><div class="grow"><div class="col">' + esc(d.name) + '</div><div class="row">' + esc(r.n) + '</div></div>'
    + '<button class="ib" data-act="stepCell" data-arg="-1" aria-label="Previous contract" data-tip="Previous contract">' + I('chevU') + '</button><button class="ib" data-act="stepCell" data-arg="1" aria-label="Next contract" data-tip="Next contract">' + I('chevD') + '</button>'
    + '<button class="ib" data-act="closePanel" aria-label="Close source panel">' + I('x') + '</button></div><div class="sp-b" data-keep="sp">';
  if (viewHidden) {
    return h + '<div class="sp-ans nic">Not yet verified by Legal</div><div class="noperm">Legal is still checking this answer. It appears here once someone in Legal verifies it.</div>' + commentsBlock(T, cell, mode) + '</div></aside>';
  }
  var ansTxt = key === 'pb' ? null : (cell.ans || (key === 'dead' ? 'No notice period' : cell.state === 'ur' ? 'Unreadable' : cell.manual ? 'Not decided yet' : 'Not in contract'));
  h += '<div><div class="sp-ans' + (cell.state === 'nic' || cell.state === 'ur' ? ' nic' : '') + '">' + (key === 'pb' ? pbTag(PB(T, r.id).res) : esc(ansTxt)) + '</div>'
    + '<div class="sp-st">' + stTag(cell.state, cell.state === 'v' && cell.by ? ' · ' + esc(PEOPLE[cell.by].name) + ', ' + cell.on : '') + (cell.state !== 'nic' && cell.state !== 'ur' && !cell.manual ? '<span style="display:inline-flex;gap:6px;align-items:center">' + confTag(cell.conf) + cell.conf + ' confidence</span>' : '') + (cell.edited ? '<span>Edited · original: ' + esc(cell.orig || 'Not in contract') + '</span>' : '') + '</div></div>';
  var tcw = cell.state === 'tc' ? (shownWhy(T, r, key) + (cell.prevAns ? ' Verified before: “' + cell.prevAns + '”.' : '')).trim() : '';
  if (tcw) h += '<div class="sp-why-tc">' + STATE.tc.svg.replace('<svg', '<svg width="14" height="14" style="flex:none;margin-top:2px;color:var(--work)"') + '<span>' + esc(tcw) + '</span></div>';
  if (cell.state === 'ur') h += '<div class="noperm">The file is a scanned image with no text Clavia can read. ' + (mode === 'owner' ? '<button class="link" data-act="betterCopy" data-arg="' + r.id + '">Upload a better copy</button>' : 'The table owner can upload a better copy.') + '</div>';
  if (S.editing) h += '<div class="sp-edit"><label class="sp-l" for="edit-ans">Edit answer</label><input class="inp" id="edit-ans" value="' + esc(cell.ans || '') + '" data-enter="saveEdit"><span style="font-size:12.5px;color:var(--soft)">The original answer is kept in the history.</span><div class="sp-acts"><button class="btn btn-p" data-act="saveEdit">Save answer</button><button class="btn" data-act="cancelEdit">Cancel</button></div></div>';
  if (cell.two && cell.state === 'tc') {
    h += '<div class="sp-sec"><div class="sp-l">Clavia found two answers</div><div class="two">';
    cell.two.forEach(function (o, i) { h += '<div class="opt"><span class="a">' + esc(o.ans) + '</span><span class="r">' + esc(o.src.cl) + ' · page ' + o.src.page + '</span><q>' + esc(o.src.quote) + '</q>' + (mode !== 'view' ? '<button class="btn btn-sm" data-act="pickTwo" data-arg="' + i + '">Use this answer</button>' : '') + '</div>'; });
    h += '</div></div>';
  }
  if (cell.manual) {
    h += '<div class="sp-sec"><div class="sp-l">Choose</div><div class="seg">' + d.options.map(function (o) { return '<button class="segb' + (cell.ans === o ? ' on' : '') + '" data-act="choose" data-arg="' + o + '"' + (mode === 'view' ? ' disabled' : '') + '>' + o + '</button>'; }).join('') + '</div><div class="noperm">Filled in by a person. Clavia does not answer this column.</div></div>';
  } else if (key === 'dead') {
    var rc = T.cells[sel.r].ren, nc = T.cells[sel.r].notice;
    h += '<div class="sp-sec"><div class="sp-l">How it is worked out</div><div class="quote"><span class="ref">Calculated · renewal date minus notice period</span><div style="font-size:13.5px;line-height:1.7">'
      + (rc ? esc(rc.ans) + ' <button class="cite" data-act="goCell" data-arg="ren">Renewal date</button>' : '') + ' − ' + (nc ? esc(nc.ans || 'no notice period') + ' <button class="cite" data-act="goCell" data-arg="notice">Notice period</button>' : '') + ' = <b>' + esc(cell.ans || '—') + '</b></div></div>'
      + (rc && nc ? '<div class="noperm">A calculated answer is verified when both inputs are. Renewal date: ' + STATE[rc.state].w + '. Notice period: ' + STATE[nc.state].w + '.</div>' : '') + '</div>';
  } else if (key === 'pb') {
    h += pbReason(T, r, mode);
  } else if (cell.src) {
    h += '<div class="sp-sec"><div class="sp-l">Source</div><div class="quote"><span class="ref">' + I('file', 'ico-12') + '<span class="grow">' + esc(cell.src.cl) + (cell.src.head && cell.src.head !== cell.src.cl ? ' ' + esc(cell.src.head) : '') + ' · page ' + cell.src.page + ' · paragraph ' + cell.src.para + '</span><button class="link" data-act="openDoc" style="font-size:12px">Open document</button></span><q>' + quoteMark(cell, r) + '</q></div></div>';
  }
  if (!cell.manual && cell.why && key !== 'pb' && cell.state !== 'ur') h += '<div class="sp-sec"><div class="sp-l">Why</div><div class="why">' + esc(cell.why).replace('[1]', cell.src ? '<button class="cite" data-act="openDoc" aria-label="Citation 1, open the clause">1</button>' : '') + '</div></div>';
  /* actions */
  if (!S.editing && key !== 'dead' && !cell.manual && cell.state !== 'ur' && !(key === 'pb' && PB(T, r.id).res === 'None')) {
    if (mode !== 'view') {
      h += '<div class="sp-acts">';
      if (cell.state !== 'v') h += '<button class="btn btn-p" data-act="verify"' + (cell.two && cell.state === 'tc' ? ' disabled title="Pick one of the two answers first"' : '') + '>' + I('check', 'ico-14') + 'Verify</button>';
      else h += '<button class="btn" data-act="unverify">' + I('undo', 'ico-14') + 'Undo verify</button>';
      if (key !== 'pb') h += '<button class="btn" data-act="edit">' + I('pencil', 'ico-14') + 'Edit answer</button>';
      if (key !== 'pb' && cell.state !== 'nic') h += '<button class="btn btn-g" data-act="markNic">Mark not in contract</button>';
      h += '</div>';
    } else h += '<div class="noperm">You can read this answer and its clause. Verifying needs permission on this table, which ' + esc(PEOPLE[T.owner].name) + ' can give.</div>';
  }
  h += commentsBlock(T, cell, mode);
  h += '<div class="sp-sec"><div class="sp-l">History</div><div class="act">' + activityList(cell.hist) + '</div></div>';
  return h + '</div></aside>';
}
var WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], MONTHS_LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
function activityDay(label) {
  var m = /^(\d{1,2}) ([A-Za-z]+)/.exec(label || ''); if (!m) return label || '';
  if (m[0] === NOW.label) return 'Today';
  var mi = MONTHS.indexOf(m[2]); if (mi < 0) mi = MONTHS.map(function (x) { return x.slice(0, 3); }).indexOf(m[2].slice(0, 3));
  var dt = D(2026, mi + 1, +m[1]), now = /^(\d{1,2}) ([A-Za-z]+)/.exec(NOW.label);
  if (now && D(2026, MONTHS.indexOf(now[2]) + 1, +now[1]).getTime() - dt.getTime() === 86400000) return 'Yesterday';
  return WEEKDAYS[dt.getUTCDay()] + ' ' + dt.getUTCDate() + ' ' + MONTHS_LONG[dt.getUTCMonth()];
}
function activityList(list) {
  var h = '', day = null;
  list.slice().reverse().forEach(function (x) {
    var parts = String(x.when || '').split(', '), d = activityDay(parts[0]), t = parts[1] || '';
    if (d !== day) { h += '<div class="act-day">' + esc(d) + '</div>'; day = d; }
    var pid = Object.keys(PEOPLE).find(function (k) { return PEOPLE[k].name === x.who; });
    var face = x.who === 'Clavia' ? '<span class="av act-q"><svg viewBox="0 0 48 48" aria-hidden="true"><use href="#q-paper"/></svg></span>' : pid ? av(pid) : '<span class="av">' + esc(String(x.who || '?').slice(0, 1)) + '</span>';
    h += '<div class="act-it">' + face + '<div class="act-b"><span class="act-who">' + esc(x.who) + '</span> <span class="act-what">' + esc(x.what) + '</span></div><span class="act-t tnum">' + esc(t) + '</span></div>';
  });
  return h;
}
/* ---------- cell card: a small card on click; the full panel stays behind Details ---------- */
function showPop() { var T = curT(); return !!(S.pop && S.sel && T && T.cells[S.sel.r] && T.cells[S.sel.r][S.sel.c] && !S.doc && !S.queue && !S.modal && !S.panel && (S.page === 'table' || (S.page === 'chat' && S.tableOpen))); }
function renderPop() {
  var T = curT(), id = S.sel.r, key = S.sel.c, r = DOCS[id], cell = T.cells[id][key], mode = modeOf(T), pr = key === 'pb' ? PB(T, id) : null;
  var hidden = mode === 'view' && T.verifiedOnly && cell.state !== 'v' && !(cell.state === 'nic' && cell.by);
  var nic = cell.state === 'nic' || cell.state === 'ur' || (!cell.ans && key !== 'pb');
  var ans = hidden ? 'Not yet verified by Legal' : key === 'pb' ? pbTag(pr.res) : esc(cell.ans || (key === 'dead' ? 'No notice period' : cell.state === 'ur' ? 'Unreadable' : cell.manual ? 'Not decided yet' : 'Not in contract'));
  var canEdit = !hidden && mode !== 'view' && key !== 'pb' && !cell.manual && cell.state !== 'ur' && !(key === 'dead' && cell.state === 'nic');
  var two = cell.two && cell.state === 'tc';
  var h = '<div class="cpop cellc" id="cpop" role="dialog" aria-label="' + esc(colName(T, key)) + '" data-stop><div class="cellc-top">';
  /* the answer leads; edit, copy and close sit beside it */
  if (S.editing && canEdit) h += '<div class="cellc-a"><input class="inp" id="edit-ans" value="' + esc(cell.ans || '') + '" data-enter="saveEdit" aria-label="Answer"><div class="cp-ef"><button class="btn btn-p btn-sm" data-act="saveEdit">Save</button><button class="btn btn-sm" data-act="cancelEdit">Cancel</button></div>' + (calcWarn(T, key)) + '</div>';
  else if (two && !hidden) h += '<div class="cellc-a"><div class="cp-two">' + cell.two.map(function (o, i) { return '<div class="cp-opt"><b>' + esc(o.ans) + '</b><span>' + esc(o.src.cl) + ' · p. ' + o.src.page + '</span>' + (mode !== 'view' ? '<button class="btn btn-sm" data-act="pickTwo" data-arg="' + i + '">Use</button>' : '') + '</div>'; }).join('') + '</div></div>';
  else if (cell.manual && !hidden) h += '<div class="cellc-a"><div class="seg">' + colDef(T, key).options.map(function (o) { return '<button class="segb' + (cell.ans === o ? ' on' : '') + '" data-act="choose" data-arg="' + esc(o) + '"' + (mode === 'view' ? ' disabled' : '') + '>' + esc(o) + '</button>'; }).join('') + '</div></div>';
  else if (cell.parts && cell.ans === cell.orig && !nic) h += '<div class="cellc-a sum"><p class="sum-lead">' + esc(cell.ans) + '</p><dl class="sum-kv">' + cell.parts.map(function (p) { return '<dt>' + esc(p[0]) + '</dt><dd>' + esc(p[1]) + '</dd>'; }).join('') + '</dl></div>';
  else h += '<div class="cellc-a' + (hidden || nic ? ' nic' : '') + (String(cell.ans || '').length > 90 ? ' long' : '') + '">' + ans + '</div>';
  h += '<div class="cellc-tools">' + (canEdit && !S.editing ? '<button class="ib" data-act="edit" aria-label="Edit answer" data-tip="Edit answer">' + I('pencil', 'ico-14') + '</button>' : '') + (!hidden && !cv2() && mode === 'owner' && key !== 'pb' && !cell.manual && !r.unreadable ? '<button class="ib" data-act="rerunOne" aria-label="Re-run" data-tip="Re-run">' + I('refresh', 'ico-14') + '</button>' : '') + (!hidden && cv2() && cell.ans ? '<button class="ib" data-act="copyAns" aria-label="Copy answer" data-tip="Copy">' + I('copy', 'ico-14') + '</button>' : '') + '<button class="ib" data-act="closePop" aria-label="Close" data-tip="Close">' + I('x', 'ico-14') + '</button></div></div>';
  if (hidden) return h + '</div>';
  /* the facts, needed both here and at the bottom */
  var pct = cell.manual || nic ? null : confPct(T, cell), band = confBand(pct), pbc = key === 'pb' ? null : pbRow(T, id), pres = pbc && pbc.cols[key];
  var canV = mode !== 'view' && cell.state !== 'ur' && !(key === 'dead' && cell.state === 'nic') && !cell.manual && !(key === 'pb' && pr.res === 'None');
  var facts = [];
  if (cv2() && cell.state === 'v') facts.push('<span class="ok">' + STATE.v.svg + 'Verified' + (cell.by ? ' by ' + esc(PEOPLE[cell.by].name.split(' ')[0]) : '') + '</span>');
  if (pct != null && cv2()) facts.push('<span><span class="cdot ' + band + '"></span>' + pct + '% confidence</span>');
  if (pres) facts.push('<span class="pb-' + pres + '"><span class="pbcm ' + pres + '">' + FLAG + '</span>' + pres + '</span>');
  /* artboards 1–3: the reasoning with a number on each fact, then the clause or clauses it rests on (as the Cell view board shows them) */
  if (!cv2()) h += cxWhySrc(T, id, key, cell, r, pr);
  else {
  /* why, in one or two plain lines */
  var ctx = cell.state === 'tc' ? (shownWhy(T, r, key) + ' ' + (cell.why || '')).trim() : cell.why;
  if (ctx && cell.state !== 'ur') h += '<div class="cellc-l">Reasoning</div><p class="cellc-why">' + esc(ctx.replace(/\s*\[1\]/g, '')) + '</p>';
  /* where it says so: one source line, then the clause as the document prints it */
  if (cell.src && cell.src.quote && !r.unreadable) h += srcBlock(cell, r, T, id, key);
  else if (key === 'dead') {
    /* a calculated answer has no clause of its own: the file once, then a link to each clause it uses */
    var from = ['ren', 'notice'].filter(function (k) { return T.cells[id][k] && T.cells[id][k].ans; });
    if (from.length) h += '<div class="snp snp2"><div class="snp-h">' + fileIco(r) + '<div class="snp-t"><b title="' + esc(r.file || r.n) + '">' + esc(r.n) + '</b><span>' + fileKind(r) + (cell.handset ? ' · changed by hand, no longer calculated' : ' · calculated from ' + from.length + ' answers') + '</span></div></div>'
      + from.map(function (k) { var x = T.cells[id][k]; return '<button class="src2-link" data-act="openDocCell" data-arg="' + k + '"><span class="src2-k">' + esc(colName(T, k)) + '</span><span class="src2-c">' + (x.src ? esc(x.src.cl) + ' · p. ' + x.src.page : '') + '</span>' + I('ext', 'ico-14') + '</button>'; }).join('') + '</div>';
  }
  else if (key === 'pb' && pr.pid) h += '<p class="cellc-why">Checked against ' + esc(pbName(pr.vid)) + '.</p>';
  /* no single passage to quote: the clauses it was written from, or a plain note that nothing was found, with the way into the document */
  else if (cell.refs && cell.refs.length && !r.unreadable) h += '<div class="snp snp2"><div class="snp-h">' + fileIco(r) + '<div class="snp-t"><b title="' + esc(r.file || r.n) + '">' + esc(r.n) + '</b><span>' + fileKind(r) + ' · written from ' + cell.refs.length + ' clause' + (cell.refs.length === 1 ? '' : 's') + '</span></div></div>'
    + cell.refs.map(function (x) { return '<button class="src2-link" data-act="openDocPid" data-arg="' + esc(x.pid) + '"><span class="src2-k">' + esc(x.k) + '</span><span class="src2-c">' + esc(x.cl) + ' · p. ' + x.page + '</span>' + I('ext', 'ico-14') + '</button>'; }).join('') + '</div>';
  else if (!r.unreadable && key !== 'pb' && !cell.manual) h += '<button class="snp snp2 snp-none snp-open" data-act="openDocCell" data-arg="' + key + '" aria-label="Open ' + esc(r.n) + '"><span class="snp-h">' + fileIco(r) + '<span class="snp-t"><b title="' + esc(r.file || r.n) + '">' + esc(r.n) + '</b><span>' + fileKind(r) + '</span></span>' + I('ext', 'ico-14') + '</span></button>';
  }
  if (cell.newer) h += '<div class="cp-newer"><div><b>A re-run now reads ' + esc(cell.newer) + '.</b> The verified answer stays until you choose.</div>' + (mode !== 'view' ? '<div class="cp-newer-a"><button class="btn btn-sm" data-act="useNewer">Use ' + esc(cell.newer) + '</button><button class="link" data-act="keepOld">Keep ' + esc(cell.ans) + '</button></div>' : '') + '</div>';
  /* confidence, playbook and Verify close the card */
  /* the Cell view board keeps its own footer */
  if (cv2()) h += '<div class="cellc-meta"><span class="cellc-facts">' + facts.join('') + '</span>'
    + (cell.state === 'v' ? (mode !== 'view' && !cell.manual ? '<button class="link cp-u" data-act="unverify">Undo</button>' : '')
      : canV ? '<button class="btn btn-sm cellc-ver" data-act="verify"' + (two ? ' disabled data-tip="Pick one of the two answers first"' : '') + '>' + I('check', 'ico-14') + 'Verify</button>' : '') + '</div>';
  else h += '<div class="cellc-meta">' + cxCardBtn(cell) + '<span class="cellc-facts">' + facts.join('') + '</span>' + cxSlot(cell, mode, canV, two) + '</div>';
  if (S.cmBox && S.cmBox.r === id && S.cmBox.c === key) h += cxCardBox(T, id, key, cell);
  return h + '</div>';
}
/* the source: file, page and a way in on one line; the clause below in the document's own type, set off by a thin rule */
function srcBlock(cell, r, T, id, key) {
  var body = snpPage(r, srcPid(T, id, key));
  if (!body) body = (cell.src.head ? '<h3>' + esc(cell.src.head) + '</h3>' : '') + '<p>' + quoteMark(cell, r) + '</p>';
  return '<div class="snp snp2"><div class="snp-h">' + fileIco(r) + '<div class="snp-t"><b title="' + esc(r.file || r.n) + '">' + esc(r.n) + '</b><span>' + fileKind(r) + ' · ' + esc(cell.src.cl) + ' · p. ' + cell.src.page + '</span></div>'
    + '<button class="snp-go" data-act="openDoc" aria-label="Open ' + esc(r.n) + ' at ' + esc(cell.src.cl) + '" data-tip="Open in the document">' + I('ext', 'ico-14') + '</button></div>'
    + '<div class="snp-b"><article class="paper snp-paper"><div class="pbody">' + body + '</div></article></div></div>';
}
function placePop(scrolling) {
  var p = $('#cpop'); if (!p || !S.sel) return;
  var c = $('td.cell[data-r="' + S.sel.r + '"][data-c="' + S.sel.c + '"]'), g = $('.gs');
  if (!c) { p.style.visibility = 'hidden'; return; }
  var b = c.getBoundingClientRect(), gb = g ? g.getBoundingClientRect() : { top: 0, bottom: innerHeight };
  /* a cell scrolled sideways out of view (under the Name column, or past the right edge) is brought back first, so the card opens beside it, never over the chat */
  if (g) {
    var nm = c.parentNode.querySelector('td.rh'), left = nm ? nm.getBoundingClientRect().right : gb.left, dx = 0;
    if (b.left < left) dx = b.left - left - 8; else if (b.right > gb.right) dx = Math.min(b.right - gb.right + 8, b.left - left - 8);
    /* while you scroll the grid yourself, the card only follows (and hides once the cell is out of view) */
    if (dx && !scrolling) { g.scrollLeft += dx; b = c.getBoundingClientRect(); }
    if (b.right < left + 24 || b.left > gb.right - 24) { p.style.visibility = 'hidden'; return; }
  }
  if (b.bottom < gb.top + 38 || b.top > gb.bottom) { p.style.visibility = 'hidden'; return; }
  p.style.maxHeight = (innerHeight - 16) + 'px';
  var w = p.offsetWidth, ht = p.offsetHeight, x = Math.max(g ? Math.max(8, gb.left) : 8, Math.min(innerWidth - w - 8, b.left)), y = b.bottom + 6;
  /* below the cell if it fits, else above, else wherever there is more room, always kept on screen */
  if (y + ht > innerHeight - 8) y = b.top - ht - 6 >= 8 ? b.top - ht - 6 : Math.max(8, innerHeight - ht - 8);
  p.style.left = x + 'px'; p.style.top = y + 'px'; p.style.visibility = 'visible';
}
document.addEventListener('scroll', function () { if (S.pop) placePop(true); }, true);
addEventListener('resize', function () { if (S.pop) placePop(); });
document.addEventListener('click', function (e) {
  if (!S.pop || e.target.closest('#cpop, td.cell, .menu, .toast, .scrim')) return;
  S.pop = false; if (!e.target.closest('[data-act]')) render();
}, true);
function commentsBlock(T, cell, mode) {
  var h = '<div class="sp-sec"><div class="sp-l">Comments</div>';
  cell.comments.forEach(function (m) { h += '<div class="cm">' + av(m.who) + '<div><div class="who">' + esc(PEOPLE[m.who].name) + '<span class="when">' + esc(m.when) + '</span></div><div>' + esc(m.t) + '</div></div></div>'; });
  return h + '<form class="cm-in" onsubmit="return false"><label class="sr" for="cm-in">Add a comment</label><span class="cm-plus" aria-hidden="true">' + I('plus', 'ico-14') + '</span><input id="cm-in" placeholder="' + (mode === 'view' ? 'Ask Legal about this answer' : 'Add a comment, or @name someone') + '" data-enter="comment"><button class="cm-send" data-act="comment" type="button" aria-label="Comment">' + I('arrowUp', 'ico-14') + '</button></form></div>';
}
/* the file icon: a page with its type on a coloured tab, red for PDF, Word blue for DOCX */
function fileIco(r) {
  var docx = /docx?$/i.test(r.file || '');
  return '<svg class="fico" viewBox="0 0 28 32" aria-hidden="true"><path d="M6 1.5h11.5L24.5 8.5V29a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 29V3A1.5 1.5 0 0 1 6 1.5z" fill="#fff" stroke="#D6D2CD"/><path d="M17.5 1.5V7a1.5 1.5 0 0 0 1.5 1.5h5.5" fill="none" stroke="#D6D2CD"/><rect x="0.5" y="15" width="' + (docx ? 23 : 19) + '" height="10" rx="2" fill="' + (docx ? '#2B5797' : '#D93A2B') + '"/><text x="' + (docx ? 12 : 10) + '" y="22.6" text-anchor="middle" font-size="7" font-weight="700" font-family="Geist, system-ui, sans-serif" fill="#fff" letter-spacing=".2">' + (docx ? 'DOCX' : 'PDF') + '</text></svg>';
}
function fileKind(r) { return /docx?$/i.test(r.file || '') ? 'Word document' : 'PDF document'; }
/* one source: the file, then the clause as it reads on the page, then a way into the document */
/* the clause exactly as the document view draws it: same renderer, same section heading, same highlight */
function snpPage(r, pid) {
  var pages = docOf(r), head = null;
  for (var p = 0; p < pages.length; p++) {
    var items = pages[p].items;
    for (var i = 0; i < items.length; i++) {
      if (items[i].kind === 'h') head = items[i];
      if (items[i].id === pid) return paperItems((head ? [head] : []).concat([items[i]]), pid).replace(' id="hl"', '');
    }
  }
  return '';
}
function snpCard(cell, r, T, id, key) {
  var body = T ? snpPage(r, srcPid(T, id, key)) : '';
  if (!body) body = (cell.src.head ? '<h3>' + esc(cell.src.head) + '</h3>' : '') + '<p class="hl">' + quoteMark(cell, r) + '</p>';
  return '<div class="snp"><div class="snp-h">' + fileIco(r) + '<div class="snp-t"><b title="' + esc(r.file || r.n) + '">' + esc(r.n) + '</b><span>' + fileKind(r) + ' · ' + esc(cell.src.cl) + ' · p. ' + cell.src.page + '</span></div></div>'
    + '<div class="snp-b"><article class="paper snp-paper"><div class="pbody">' + body + '</div></article></div>'
    + '<div class="snp-f"><button class="btn btn-sm" data-act="openDoc">View in document</button></div></div>';
}
/* several sources: one compact row each, opening its own clause */
function snpRow(r, src, key, label) {
  return '<button class="snp-row" data-act="openDocCell" data-arg="' + key + '">' + fileIco(r) + '<span class="snp-t"><b>' + esc(r.n) + '</b><span>' + (label ? esc(label) + ' · ' : '') + (src ? esc(src.cl) + ' · p. ' + src.page : fileKind(r)) + '</span></span><span class="snp-open">Open' + I('chevR', 'ico-12') + '</span></button>';
}
/* file type in its usual colour: red for PDF, Word blue for DOCX */
function fileBadge(r) {
  var docx = /docx?$/i.test(r.file || '');
  return '<span class="ftb ' + (docx ? 'docx' : 'pdf') + '"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 1.5h5.2L13 5.3v8.2a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1z" fill="currentColor"/><path d="M9.2 1.5v3.8H13" fill="#fff" fill-opacity=".45"/></svg>' + (docx ? 'DOCX' : 'PDF') + '</span>';
}
/* the clause as a short snippet: no clause number (shown below it), starting a few words before the matched words so they stay in view */
function snipMark(cell, r) {
  var q = quoteMark(cell, r).replace(/^[\d.]+\s+/, ''), m = q.indexOf('<mark>');
  if (m > 90) { var cut = q.indexOf(' ', m - 60); if (cut > 0 && cut < m) q = '…' + q.slice(cut + 1); }
  return q;
}
function quoteMark(cell, r) {
  var q = esc(cell.src.quote), a = null;
  if (cell.c === 'notice' && r.nd) a = esc(r.nd + ' days’'); else if (cell.c === 'cap') a = esc(capOf(r).text); else if (cell.c === 'auto' || cell.c === 'ren') a = 'renews automatically';
  if (a && q.indexOf(a) >= 0) q = q.replace(a, '<mark>' + a + '</mark>');
  return q;
}
function pbSelect(T, r, mode) {
  return ''; /* playbooks are set per document type, from Check against playbook */
  if (mode !== 'owner') return '';
  var cur = pbIdFor(T, r);
  return '<div class="pbsel"><label class="sp-l" for="pb-row">Playbook</label><select id="pb-row" class="dv-sel" data-change="pbRow">' + pbPublished().map(function (p) { return '<option value="' + p.id + '"' + (cur === p.id ? ' selected' : '') + '>' + esc(p.name) + '</option>'; }).join('') + '<option value=""' + (!cur ? ' selected' : '') + '>Don’t check</option></select></div>';
}
function pbReason(T, r, mode) {
  var pr = PB(T, r.id);
  if (pr.res === 'None') return pbSelect(T, r, mode) + '<div class="noperm">' + (pbGroup(r) === 'DPA' && pbIdFor(T, r) === '' && !(T.pbRow && T.pbRow[r.id] != null) ? 'No published playbook for DPAs yet.' : 'Not checked: ' + esc(pbGroup(r)) + ' is set to Don’t check.') + '</div>';
  var pb = PBLIST.find(function (p) { return p.id === pr.pid; }), x = ruleFor(r, pr.pid, pr.why), rule = x.rule, ex = T.exceptions[r.id];
  r = Object.create(r); r.why = pr.why;
  var says = PB(T, r.id).res === 'Within' ? 'Every rule matches our standard position.' : (x.src ? '“…' + esc(x.src.quote.replace(/^[\d.]+ /, '').slice(0, 150)) + (x.src.quote.length > 150 ? '…' : '') + '” ' + esc(x.src.cl) + ' · page ' + x.src.page : esc(r.why) + '. ' + (PB(T, r.id).res === 'Outside' && /service levels/i.test(r.why) ? 'There is no service levels clause.' : ''));
  var h = pbSelect(T, r, mode) + '<div class="sp-sec"><div class="sp-l">Why it is ' + pr.res + '</div><div class="quote" style="gap:8px">'
    + '<span class="ref">' + I('book', 'ico-12') + '<span class="grow">' + esc(pbName(pr.vid)) + ' · ' + (PB(T, r.id).res === 'Within' ? PBRULES[pb.id].length + ' rules checked' : 'rule ' + rule.no + ': ' + esc(rule.name)) + '</span><button class="link" data-act="openPlaybook" data-arg="' + pb.id + '" style="font-size:12px">Open playbook</button></span>';
  if (PB(T, r.id).res !== 'Within') h += '<div class="kv"><span>Standard</span><span>' + esc(rule.sp) + '</span><span>Fallback</span><span>' + esc(rule.fb) + '</span><span>Contract says</span><span>' + says + '</span><span>Result</span><span>' + (PB(T, r.id).res === 'Outside' ? 'Past the fallback, so Outside.' : 'Not the our standard position, but within the fallback.') + '</span></div>';
  else h += '<div style="font-size:13px">' + says + '</div>';
  h += '</div></div>';
  if (ex) {
    h += '<div class="sp-sec"><div class="sp-l">Exception</div><div class="quote excq"><span class="ref">' + I('shield', 'ico-12') + '<span class="grow">' + (ex.status === 'approved' ? 'Approved by ' + esc(PEOPLE[ex.approver].name) + ', ' + esc(ex.on) : 'Waiting for ' + esc(PEOPLE[ex.approver].name)) + '</span></span><div class="kv"><span>Reason</span><span>' + esc(ex.reason) + '</span><span>Ends</span><span>' + esc(ex.end) + ' · back for review at renewal</span><span>Recorded</span><span>' + esc(PEOPLE[ex.by].name) + ', ' + esc(ex.when) + '</span></div>'
      + (ex.status === 'waiting' && ex.approver === S.viewer ? '<div class="sp-acts"><button class="btn btn-p btn-sm" data-act="approveExc">Approve exception</button><button class="btn btn-sm" data-act="declineExc">Decline</button></div>' : '') + '</div></div>';
  } else if (PB(T, r.id).res !== 'Within' && mode === 'owner') h += '<div><button class="btn" data-act="exception">' + I('shield', 'ico-14') + 'Record exception</button></div>';
  return h;
}

/* ---------- document view ---------- */
/* the table's Document column, kept in view beside the preview: same header, rows and row height */
function docList(T, d) {
  var ids = rowOrder(T);
  return '<nav class="dv-list" aria-label="Documents in this table"><div class="dvl-h">Document</div><div class="dvl-b" data-keep="dvl">' + ids.map(function (id) { var r = DOCS[id], on = id === d.r; return '<button class="dvl-i' + (on ? ' on' : '') + '" data-act="docPick" data-arg="' + id + '"' + (on ? ' aria-current="true"' : '') + ' title="' + esc(r.n + ' · ' + r.t) + '"><span class="tile"><b>' + (/docx$/.test(r.file || '') ? 'DOC' : 'PDF') + '</b></span><span class="nm">' + esc(r.n) + '</span></button>'; }).join('') + '</div></nav>';
}
function renderDoc(T) {
  var d = S.doc, r = DOCS[d.r], pages = docOf(r), ids = rowOrder(T), pos = ids.indexOf(d.r), mode = modeOf(T);
  var cell = T.cells[d.r] && T.cells[d.r][d.c], pid = srcPid(T, d.r, d.c);
  var h = '<section class="dv" aria-label="Document"><div class="dv-bar">' + chatShow(T) + '<button class="dv-back" data-act="closeDoc" aria-label="Back to the table" data-tip="Back to the table (Esc)">' + I('arrowL', 'ico-14') + '</button>'
    + '<div class="dv-name"><b title="' + esc(r.file) + '">' + esc(r.n) + '</b><span class="dv-ver">' + (/docx$/.test(r.file || '') ? 'DOCX' : 'PDF') + '</span></div>' + docStep(T)
    + '<span class="grow"></span><label class="sr" for="pgsel">Page</label><select id="pgsel" class="dv-sel" data-change="page">';
  var cur = d.page || (cell && cell.src ? cell.src.page : 1);
  for (var p = 1; p <= r.N; p++) h += '<option value="' + p + '"' + (p === cur ? ' selected' : '') + '>Page ' + p + ' of ' + r.N + '</option>';
  h += '</select><span class="zoom"><button class="ib" data-act="zoom" data-arg="-1" aria-label="Zoom out">' + I('zout') + '</button><span class="tnum">' + (d.zoom == null ? '' : Math.round(d.zoom * 100) + '%') + '</span><button class="ib" data-act="zoom" data-arg="1" aria-label="Zoom in">' + I('zin') + '</button></span>'
    + '<button class="ib" data-act="download" aria-label="Download" data-tip="Download">' + I('download') + '</button><button class="ib" data-act="docFull" aria-label="' + (d.fs ? 'Show answers and chat' : 'Document only') + '" data-tip="' + (d.fs ? 'Exit full screen' : 'Full screen') + '">' + I(d.fs ? 'min' : 'max') + '</button></div>';
  var showList = !!(d.rv && d.list);
  var aw = d.ansW;
  h += '<div class="dv-body' + (showList ? ' with-list' : '') + (d.fs ? ' solo' : '') + (d.rv && d.noDoc ? ' nodoc' : '') + '" style="--ans-w:' + aw + 'px">' + (showList ? docList(T, d) : '') + '<div class="dv-doc" data-keep="doc' + d.r + '" style="--zf:' + d.zoom + '">';
  if (r.unreadable) h += '<article class="paper"><h2>' + esc(r.n) + '</h2><p>This file is a scanned image. There is no text for Clavia to read.</p></article>';
  else pages.forEach(function (pg) {
    h += '<article class="paper" id="pg-' + pg.n + '" aria-label="Page ' + pg.n + '">';
    h += '<div class="pbody">' + paperItems(pg.items, pid) + '</div>';
    h += '<div class="pno">Page ' + pg.n + ' of ' + r.N + '</div></article>';
  });
  h += '</div><div class="divider" role="separator" tabindex="0" aria-label="Resize the answers panel" aria-orientation="vertical" aria-valuenow="' + d.ansW + '" aria-valuemin="300" aria-valuemax="560" data-drag="ans"></div>';
  var asg = T.assigned[d.r], canEditRow = mode !== 'view', CL = { hi: 'High', mid: 'Medium', low: 'Low' };
  var canVer = function (c, x) { return mode !== 'view' && x.state !== 'v' && x.state !== 'nic' && x.state !== 'ur' && !x.manual && !(x.two && x.state === 'tc') && !(c === 'pb' && PB(T, r.id).res === 'None'); };
  var left = visibleCols(T).filter(function (c) { var x = T.cells[d.r] && T.cells[d.r][c]; return x && canVer(c, x); }).length, pbr = pbRow(T, d.r);
  h += '<aside class="dv-ans" aria-label="Answers in this row"><div class="dv-ans-h"><b>Answers in this row</b>'
    + (canEditRow ? '<div class="dva-bar"><button class="dva-asg" data-act="assignMenu" data-arg="' + d.r + '" aria-label="Assigned to">' + (asg ? av(asg.who, 'av-16') + '<span>' + esc(PEOPLE[asg.who].name) + '</span>' : I('userPlus', 'ico-14') + '<span>Assign</span>') + I('chevD', 'ico-12') + '</button><span class="grow"></span>'
      + (left ? '<button class="btn btn-sm" data-act="verifyRow">' + I('check', 'ico-14') + 'Verify all · ' + left + '</button>' : '<span class="dva-done">' + STATE.v.svg + 'All verified</span>') + '</div>' : '') + '</div>';
  visibleCols(T).forEach(function (c) {
    var x = T.cells[d.r] && T.cells[d.r][c]; if (!x) return;
    var hidden = mode === 'view' && T.verifiedOnly && x.state !== 'v', nic = x.state === 'nic' || (!x.ans && c !== 'pb' && !x.manual && x.state !== 'ur');
    var a = hidden ? 'Not yet verified by Legal' : c === 'pb' ? pbTag(PB(T, r.id).res) : nic ? '–' : esc(x.ans || (x.state === 'ur' ? 'Unreadable' : x.manual ? 'Not decided' : ''));
    var editing = S.editing && S.sel && S.sel.r === d.r && S.sel.c === c && !S.queue;
    var canEdit = canEditRow && !hidden && c !== 'pb' && !x.manual && x.state !== 'ur' && !(c === 'dead' && x.state === 'nic');
    /* the facts under the answer: verified, To check, confidence and the playbook result */
    var facts = [];
    if (!hidden) {
      if (x.state === 'v') facts.push('<span class="st st-v"' + (x.by ? ' data-tip="Verified by ' + esc(PEOPLE[x.by].name) + '"' : '') + '>' + STATE.v.svg + 'Verified</span>');
      var pc = !nic && !x.manual && x.state !== 'ur' && c !== 'dead' ? confPct(T, x) : null, b = confBand(pc);
      if (pc != null) facts.push('<span class="dva-f"><span class="cdot ' + b + '"></span>' + pc + '% confidence</span>');
      var pres = c !== 'pb' && pbr.cols[c];
      if (pres) facts.push('<span class="dva-f pb-' + pres + '" data-tip="Playbook: ' + pres + (pres !== 'Within' && pbr.rule ? ' · ' + esc(pbr.rule.name) : '') + '"><span class="pbcm ' + pres + '">' + FLAG + '</span>' + pres + '</span>');
    }
    var more0 = (S.doc.more || {})[c], open = !editing && !hidden && (more0 != null ? more0 : c === d.c), why = x.state === 'tc' ? (shownWhy(T, r, c) + ' ' + (x.why || '')).trim() : x.why, pq2 = colDef(T, c).q;
    /* an open answer: a divider, then Reasoning (its facts and why), Comments or History, with the tabs at its foot */
    var more = open ? '<div class="cx-div"></div><div class="dva-more cx-more" data-stop>' + cxDocMore(T, d.r, c, x, why && x.state !== 'ur' ? why.replace(/\s*\[1\]/g, '') : '', facts, mode) + '</div>' : '';
    var canMore = !editing && !hidden;
    h += '<div class="ai' + (c === d.c ? ' on' : '') + (open ? ' open' : '') + (editing ? ' editing' : '') + '" data-act="docCell" data-arg="' + c + '" tabindex="0" role="button" aria-label="' + esc(colName(T, c)) + '"><span class="k">' + esc(colName(T, c)) + '</span>'
      + (editing ? '<div class="dva-edit" data-stop><input class="inp" id="edit-ans" value="' + esc(x.ans || '') + '" data-enter="saveEdit" aria-label="Answer"><div class="dva-ef"><button class="btn btn-p btn-sm" data-act="saveEdit">Save</button><button class="btn btn-sm" data-act="cancelEdit">Cancel</button></div>' + calcWarn(T, c) + '</div>'
        : '<span class="a' + (hidden ? ' held' : nic ? ' nic' : '') + (String(x.ans || '').length > 90 ? ' long' : '') + '"' + (nic ? ' aria-label="Not in contract" data-tip="Not in contract"' : '') + '>' + a + '</span>')
      + (facts.length && !editing && !open ? '<div class="cmeta dva-facts">' + facts.join('') + '</div>' : '') + more
      + '<span class="acts">' + (canMore ? '<button class="ib dva-tg' + (open ? ' on' : '') + '" data-act="docMore" data-arg="' + c + '" aria-expanded="' + open + '" aria-label="' + (open ? 'Close' : 'Open') + ' ' + esc(colName(T, c)) + '" data-tip="' + (open ? 'Close' : 'Open') + '">' + I('chevD', 'ico-14') + '</button>' : '') + (!open && !hidden && cmOpen(x) ? '<span class="cx-n" data-tip="Open comments">' + I('msg', 'ico-14') + cmOpen(x) + '</span>' : '') + (canEdit && !editing ? '<button class="ib" data-act="docEdit" data-arg="' + c + '" aria-label="Edit ' + esc(colName(T, c)) + '" data-tip="Edit answer">' + I('pencil', 'ico-14') + '</button>' : '') + (canVer(c, x) && !editing ? '<button class="btn btn-sm" data-act="quickVerify" data-arg="' + c + '">' + I('check', 'ico-14') + 'Verify</button>' : '') + '</span></div>';
  });
  return h + '</aside></div></section>';
}

/* ---------- review queue ---------- */
function buildQueue(T) {
  var list = [];
  liveDocs(T).filter(function (id) { return T.cells[id]; }).sort(function (a, b) { return ((DOCS[a].dead || DOCS[a].r) - (DOCS[b].dead || DOCS[b].r)); })
    .forEach(function (id) { T.cols.forEach(function (c) { if (T.cells[id][c].state === 'tc') list.push({ r: id, c: c }); }); });
  return { tableId: T.id, list: list, i: 0, res: {}, snap: {} };
}
function renderQueue(T) {
  var q = S.queue, it = q.list[q.i]; if (!it) return '';
  var r = DOCS[it.r], key = it.c, d = colDef(T, key), cell = T.cells[it.r][key], doneN = Object.keys(q.res).length;
  var h = '<section class="rq" aria-label="Check cells"><div class="rq-bar"><span class="ttl">Check cells</span><span style="font-size:12.5px;color:var(--soft)">' + esc(T.name) + '</span>'
    + '<div class="rq-prog"><span class="tnum" aria-live="polite"><b style="color:var(--text);font-weight:500">' + (q.i + 1) + '</b> of ' + q.list.length + '</span><div class="prog" role="progressbar" aria-label="Cells decided" aria-valuemin="0" aria-valuemax="' + q.list.length + '" aria-valuenow="' + doneN + '"><i style="width:' + (doneN / q.list.length * 100) + '%"></i></div><span class="tnum">' + doneN + ' done</span></div>'
    + '<span class="grow"></span><button class="ib" data-act="toggleHint" aria-label="Keyboard keys" aria-pressed="' + S.hint + '" data-tip="Keyboard keys">' + I('keyboard') + '</button><button class="btn btn-sm" data-act="exitQueue" data-tip="Esc">Exit</button></div><div class="rq-body"><div class="rq-doc" data-keep="rqdoc' + q.i + '">';
  var src = cell.two ? cell.two[0].src : cell.src;
  if (key === 'pb') { var pq = PB(T, r.id), rx = pq.pid ? ruleFor(r, pq.pid, pq.why) : null; src = rx && rx.src; }
  if (src) {
    var pg = docOf(r)[src.page - 1] || docOf(r)[0];
    h += '<div class="ctxl">' + I('file', 'ico-14') + '<span>' + esc(r.file) + ' · page ' + src.page + ' of ' + r.N + '</span><span class="grow"></span><button class="link" data-act="queueDoc">Open document</button></div><article class="paper">';
    h += '<div class="pbody">' + paperItems(pg.items, src.pid) + '</div>';
    if (cell.two) h += '<h3>' + esc(cell.two[1].src.cl) + '</h3><p class="hl"><span class="n"></span>' + esc(cell.two[1].src.quote) + '</p>';
    h += '<div class="pno">Page ' + src.page + ' of ' + r.N + '</div></article>';
  } else h += '<div class="ctxl">' + esc(r.file) + '</div><article class="paper"><p>' + esc(cell.why) + '</p></article>';
  h += '</div><div class="rq-a" data-keep="rqa">';
  if (S.hint) h += '<div class="hint" role="note"><span>Keys</span><span class="ks"><span><span class="kbd">J</span> next</span><span><span class="kbd">K</span> previous</span><span><span class="kbd">V</span> verify</span><span><span class="kbd">E</span> edit</span><span><span class="kbd">Esc</span> exit</span></span><span style="flex:1"></span><button class="btn btn-sm" data-act="toggleHint">Got it</button></div>';
  h += '<div class="eyebrow"><span>' + esc(r.n) + '</span><span>·</span><span>our side: ' + r.s + '</span>' + (r.dead ? '<span>·</span><span>notice by ' + fmt(r.dead) + '</span>' : '') + '</div><h2 class="colnm">' + esc(d.name) + '</h2>';
  var res = q.res[q.i];
  if (cell.two && cell.state === 'tc') {
    h += '<div class="sp-why-tc">' + STATE.tc.svg.replace('<svg', '<svg width="14" height="14" style="flex:none;margin-top:2px;color:var(--work)"') + '<span>Clavia found two different answers. Pick one, or leave it To check and comment.</span></div><div class="two">';
    cell.two.forEach(function (o, i) { h += '<div class="opt"><span class="a">' + esc(o.ans) + '</span><span class="r">' + esc(o.src.cl) + ' · page ' + o.src.page + '</span><q>' + esc(o.src.quote) + '</q><button class="btn btn-sm" data-act="pickTwo" data-arg="' + i + '">Use this answer</button></div>'; });
    h += '</div>';
  } else {
    h += '<div><div class="bigans">' + (key === 'pb' ? pbTag(PB(T, r.id).res) : esc(cell.ans || 'Not in contract')) + '</div><div class="sp-st">' + stTag(cell.state, cell.state === 'v' && cell.by ? ' · ' + esc(PEOPLE[cell.by].name) : '') + (cell.state !== 'nic' ? '<span style="display:inline-flex;gap:6px;align-items:center">' + confTag(cell.conf) + cell.conf + ' confidence</span>' : '') + '</div></div>';
    if (cell.state === 'tc' && shownWhy(T, r, key)) h += '<div class="sp-why-tc">' + STATE.tc.svg.replace('<svg', '<svg width="14" height="14" style="flex:none;margin-top:2px;color:var(--work)"') + '<span>' + esc(shownWhy(T, r, key)) + '</span></div>';
  }
  h += '<div class="why">' + esc(cell.why).replace(' [1]', '') + '</div>';
  if (S.editing) h += '<div class="sp-edit"><label class="sp-l" for="edit-ans">Edit answer</label><input class="inp" id="edit-ans" value="' + esc(cell.ans || '') + '" data-enter="saveEdit"><div class="sp-acts"><button class="btn btn-p" data-act="saveEdit">Save answer</button><button class="btn" data-act="cancelEdit">Cancel</button></div></div>';
  else if (cell.state === 'tc') h += '<div class="sp-acts"><button class="btn btn-p" data-act="verify" data-tip="V"' + (cell.two ? ' disabled' : '') + '>' + I('check', 'ico-14') + 'Verify</button>' + (key !== 'pb' ? '<button class="btn" data-act="edit" data-tip="E">' + I('pencil', 'ico-14') + 'Edit answer</button><button class="btn btn-g" data-act="markNic">Mark not in contract</button>' : '') + '</div>';
  else h += '<div class="noperm">' + (res === 'v' ? 'Verified.' : res === 'edit' ? 'Answer changed and verified.' : res === 'nic' ? 'Marked Not in contract.' : res === 'pick' ? 'Answer chosen and verified.' : 'Decided.') + ' <button class="link" data-act="undoQ">Undo</button></div>';
  h += '<div class="rq-nav"><button class="btn btn-g btn-sm" data-act="qStep" data-arg="-1"' + (q.i === 0 ? ' disabled' : '') + ' data-tip="K">' + I('chevL', 'ico-14') + 'Previous</button><span class="grow"></span>'
    + (cell.state === 'tc' ? '<button class="btn btn-g btn-sm" data-act="qSkip">Leave as To check</button>' : '') + '<button class="btn btn-sm" data-act="qStep" data-arg="1" data-tip="J">Next' + I('chevR', 'ico-14') + '</button></div>';
  return h + '</div></div></section>';
}
var DONE_QUILL = 'data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGNsYXNzPSJjcSBjcS1zdmcgY3EtdC1wYXBlciBjcS1zLWRvbmUiIHZpZXdCb3g9IjAgMCA0OCA0OCIgd2lkdGg9Ijk2IiBoZWlnaHQ9Ijk2IiBzdHlsZT0ib3ZlcmZsb3c6dmlzaWJsZSI+PHN0eWxlPgouY3EtdC1wYXBlciB7IC0tcS1mOiAjMEU1QjQ1OyAtLXEtczogIzA5M0QyRjsgLS1xLW46ICNCMDhBNEU7IC0tcS1pOiAjMEU1QjQ1OyAtLXEtYmc6ICNGRkZGRkY7IH0KLmNxLXQtcmFpbCAgeyAtLXEtZjogI0YxRUNERjsgLS1xLXM6ICNEOEQwQkM7IC0tcS1uOiAjRDRCMTczOyAtLXEtaTogI0YxRUNERjsgLS1xLWJnOiAjMEQxRjE2OyB9Ci5jcSB7IGRpc3BsYXk6IGlubGluZS1mbGV4OyBmbGV4OiBub25lOyB9Ci5jcS1zdmcgeyB3aWR0aDogMTAwJTsgaGVpZ2h0OiAxMDAlOyBkaXNwbGF5OiBibG9jazsgb3ZlcmZsb3c6IHZpc2libGU7IH0KLmNxLXN2ZyAqIHsgdHJhbnNmb3JtLWJveDogZmlsbC1ib3g7IHRyYW5zZm9ybS1vcmlnaW46IGNlbnRlcjsgfQouY3EgLmNxLXFiIHsgZmlsbDogbm9uZTsgc3Ryb2tlOiB2YXIoLS1xLWYpOyBzdHJva2Utd2lkdGg6IC44OyBzdHJva2UtbGluZWNhcDogcm91bmQ7IHRyYW5zZm9ybS1ib3g6IHZpZXctYm94OyB9Ci5jcSAuY3EtcXMgeyBmaWxsOiB2YXIoLS1xLXMpOyB9Ci5jcSAuY3EtcW4geyBmaWxsOiB2YXIoLS1xLW4pOyB9Ci5jcSAuY3Etc2xpdCB7IHN0cm9rZTogdmFyKC0tcS1iZyk7IHN0cm9rZS13aWR0aDogLjM1OyBzdHJva2UtbGluZWNhcDogcm91bmQ7IH0KLmNxIC5jcS1zd2FzaCwgLmNxIC5jcS1jdXJzaXZlIHsKICBmaWxsOiBub25lOyBzdHJva2U6IHZhcigtLXEtaSk7IHN0cm9rZS1saW5lY2FwOiByb3VuZDsgc3Ryb2tlLWxpbmVqb2luOiByb3VuZDsKICBzdHJva2UtZGFzaGFycmF5OiAxMDAgMTAyOyBzdHJva2UtZGFzaG9mZnNldDogMTAwOyBvcGFjaXR5OiAwOwp9Ci5jcSAuY3Etc3dhc2ggeyBzdHJva2Utd2lkdGg6IDEuMTsgfQouY3EgLmNxLWN1cnNpdmUgeyBzdHJva2Utd2lkdGg6IDE7IH0KLmNxIC5jcS1pbmtkb3QgeyBmaWxsOiB2YXIoLS1xLWkpOyB0cmFuc2Zvcm06IHNjYWxlKDApOyB9Ci5jcSAuY3EtYm9keSwgLmNxIC5jcS1wZW4geyB0cmFuc2Zvcm0tYm94OiB2aWV3LWJveDsgdHJhbnNmb3JtLW9yaWdpbjogNi44cHggNDYuMXB4OyB9Ci5jcS1zLWlkbGUgLmNxLWJvZHkgeyBhbmltYXRpb246IGNxU3dheSA1cyBlYXNlLWluLW91dCBpbmZpbml0ZSBhbHRlcm5hdGU7IH0KQGtleWZyYW1lcyBjcVN3YXkgeyBmcm9tIHsgdHJhbnNmb3JtOiByb3RhdGUoLTEuNGRlZyk7IH0gdG8geyB0cmFuc2Zvcm06IHJvdGF0ZSgxLjRkZWcpOyB9IH0KLmNxLXMtZ3JlZXQgLmNxLWJvZHkgeyBhbmltYXRpb246IGNxUmlzZSAxcyBjdWJpYy1iZXppZXIoLjIyLC44LC4yNCwxKSBib3RoOyB9CkBrZXlmcmFtZXMgY3FSaXNlIHsgZnJvbSB7IG9wYWNpdHk6IDA7IHRyYW5zZm9ybTogcm90YXRlKC0xNmRlZykgdHJhbnNsYXRlWSgzcHgpOyB9IHRvIHsgb3BhY2l0eTogMTsgdHJhbnNmb3JtOiBub25lOyB9IH0KLmNxLXMtZ3JlZXQgLmNxLXFiIHsgYW5pbWF0aW9uOiBjcUdyb3cgLjVzIGN1YmljLWJlemllciguMjIsLjgsLjI0LDEpIGJvdGg7IGFuaW1hdGlvbi1kZWxheTogY2FsYyguMjVzICsgdmFyKC0tdSkgKiAuNTVzKTsgfQpAa2V5ZnJhbWVzIGNxR3JvdyB7IGZyb20geyB0cmFuc2Zvcm06IHNjYWxlKDApOyB9IHRvIHsgdHJhbnNmb3JtOiBzY2FsZSgxKTsgfSB9Ci5jcS1zLWdyZWV0IC5jcS1zd2FzaCB7IGFuaW1hdGlvbjogY3FGbG91cmlzaCAycyBjdWJpYy1iZXppZXIoLjIyLC44LC4yNCwxKSAuNzVzIGJvdGg7IH0KQGtleWZyYW1lcyBjcUZsb3VyaXNoIHsKICAwJSB7IHN0cm9rZS1kYXNob2Zmc2V0OiAxMDA7IG9wYWNpdHk6IDE7IH0gNDUlIHsgc3Ryb2tlLWRhc2hvZmZzZXQ6IDA7IG9wYWNpdHk6IDE7IH0KICA3NSUgeyBvcGFjaXR5OiAxOyB9IDEwMCUgeyBzdHJva2UtZGFzaG9mZnNldDogMDsgb3BhY2l0eTogMDsgfQp9Ci5jcS1zLXdvcmsgLmNxLWJvZHkgeyBhbmltYXRpb246IGNxRHJpZnQgMi40cyBlYXNlLWluLW91dCBpbmZpbml0ZTsgfQouY3Etcy13b3JrIC5jcS1wZW4geyBhbmltYXRpb246IGNxU2NyaWIgLjI4cyBlYXNlLWluLW91dCBpbmZpbml0ZSBhbHRlcm5hdGU7IH0KLmNxLXMtd29yayAuY3EtY3Vyc2l2ZSB7IGFuaW1hdGlvbjogY3FTY3JpYmUgMi40cyBjdWJpYy1iZXppZXIoLjIyLC44LC4yNCwxKSBpbmZpbml0ZTsgfQpAa2V5ZnJhbWVzIGNxRHJpZnQgeyAwJSwgMTAwJSB7IHRyYW5zZm9ybTogdHJhbnNsYXRlWCgwKTsgfSA3MCUgeyB0cmFuc2Zvcm06IHRyYW5zbGF0ZVgoM3B4KTsgfSB9CkBrZXlmcmFtZXMgY3FTY3JpYiB7IGZyb20geyB0cmFuc2Zvcm06IHJvdGF0ZSgtMS40ZGVnKSB0cmFuc2xhdGVZKDApOyB9IHRvIHsgdHJhbnNmb3JtOiByb3RhdGUoMS40ZGVnKSB0cmFuc2xhdGVZKC0uNHB4KTsgfSB9CkBrZXlmcmFtZXMgY3FTY3JpYmUgewogIDAlIHsgc3Ryb2tlLWRhc2hvZmZzZXQ6IDEwMDsgb3BhY2l0eTogMTsgfSA3MCUgeyBzdHJva2UtZGFzaG9mZnNldDogMDsgb3BhY2l0eTogMTsgfQogIDg4JSB7IG9wYWNpdHk6IDE7IH0gMTAwJSB7IHN0cm9rZS1kYXNob2Zmc2V0OiAwOyBvcGFjaXR5OiAwOyB9Cn0KLmNxLXMtZG9uZSAuY3EtYm9keSB7IGFuaW1hdGlvbjogY3FTZXR0bGUgLjhzIGN1YmljLWJlemllciguMzQsMS40LC42NCwxKSBib3RoOyB9CkBrZXlmcmFtZXMgY3FTZXR0bGUgeyBmcm9tIHsgdHJhbnNmb3JtOiByb3RhdGUoNWRlZyk7IH0gdG8geyB0cmFuc2Zvcm06IHJvdGF0ZSgwKTsgfSB9Ci5jcS1zLWRvbmUgLmNxLXN3YXNoIHsgYW5pbWF0aW9uOiBjcVNpZ24gMXMgY3ViaWMtYmV6aWVyKC4yMiwuOCwuMjQsMSkgYm90aDsgfQpAa2V5ZnJhbWVzIGNxU2lnbiB7IGZyb20geyBzdHJva2UtZGFzaG9mZnNldDogMTAwOyBvcGFjaXR5OiAxOyB9IHRvIHsgc3Ryb2tlLWRhc2hvZmZzZXQ6IDA7IG9wYWNpdHk6IDE7IH0gfQouY3Etcy1kb25lIC5jcS1pbmtkb3QgeyBhbmltYXRpb246IGNxRHJvcCAuNHMgY3ViaWMtYmV6aWVyKC4zNCwxLjU2LC42NCwxKSAuOXMgYm90aDsgfQpAa2V5ZnJhbWVzIGNxRHJvcCB7IGZyb20geyB0cmFuc2Zvcm06IHNjYWxlKDApOyB9IHRvIHsgdHJhbnNmb3JtOiBzY2FsZSgxKTsgfSB9CkBtZWRpYSAocHJlZmVycy1yZWR1Y2VkLW1vdGlvbjogcmVkdWNlKSB7CiAgLmNxICogeyBhbmltYXRpb246IG5vbmUgIWltcG9ydGFudDsgfQp9Cjwvc3R5bGU+PHBhdGggY2xhc3M9ImNxLXN3YXNoIiBwYXRoTGVuZ3RoPSIxMDAiIGQ9Ik02LjggNDYuMSBDMTMgNDQuMiAxOCA0Ny42IDI1IDQ1LjggUzM3IDQ0LjIgNDMuNSA0NS42Ii8+PHBhdGggY2xhc3M9ImNxLWN1cnNpdmUiIHBhdGhMZW5ndGg9IjEwMCIgZD0iTTcgNDYgQzkgNDMuNSAxMS41IDQzLjggMTAuNiA0NS40IEM5LjkgNDYuNiA5LjQgNDcgMTEgNDYuNiBDMTMuNSA0NS45IDE1IDQzLjYgMTYuOSA0NC4yIEMxOC4yIDQ0LjcgMTYuNCA0Ni44IDE3LjYgNDYuNiBDMTkuOSA0Ni4yIDIxLjQgNDMuOCAyMy4zIDQ0LjQgQzI0LjYgNDQuOSAyMi44IDQ3IDI0IDQ2LjggQzI2LjMgNDYuNCAyNy44IDQ0IDI5LjcgNDQuNiBDMzEgNDUuMSAyOS4yIDQ3LjIgMzAuNCA0NyBDMzIuNiA0Ni42IDM0IDQ1LjIgMzYuNSA0NS41Ii8+PGNpcmNsZSBjbGFzcz0iY3EtaW5rZG90IiBjeD0iNDUuMyIgY3k9IjQ1LjMiIHI9Ii45Ii8+PGcgY2xhc3M9ImNxLWJvZHkiPjxnIGNsYXNzPSJjcS1wZW4iPjxwYXRoIGNsYXNzPSJjcS1xYiIgc3R5bGU9Ii0tdTowLjAyO3RyYW5zZm9ybS1vcmlnaW46MTMuMjBweCAzNC4xNXB4IiBkPSJNMTMuMjAgMzQuMTUgUTE0Ljg1IDM0LjM0IDE2LjIwIDMzLjg3Ii8+PHBhdGggY2xhc3M9ImNxLXFiIiBzdHlsZT0iLS11OjAuMDQ7dHJhbnNmb3JtLW9yaWdpbjoxMy42M3B4IDMzLjUwcHgiIGQ9Ik0xMy42MyAzMy41MCBRMTUuOTQgMzMuNzcgMTcuODMgMzMuMTEiLz48cGF0aCBjbGFzcz0iY3EtcWIiIHN0eWxlPSItLXU6MC4wNzt0cmFuc2Zvcm0tb3JpZ2luOjE0LjA3cHggMzIuODRweCIgZD0iTTE0LjA3IDMyLjg0IFExNi44OCAzMy4xOCAxOS4xOSAzMi4zOCIvPjxwYXRoIGNsYXNzPSJjcS1xYiIgc3R5bGU9Ii0tdTowLjA5O3RyYW5zZm9ybS1vcmlnaW46MTQuNTJweCAzMi4xOXB4IiBkPSJNMTQuNTIgMzIuMTkgUTE3Ljc0IDMyLjU4IDIwLjQwIDMxLjY2Ii8+PHBhdGggY2xhc3M9ImNxLXFiIiBzdHlsZT0iLS11OjAuMTE7dHJhbnNmb3JtLW9yaWdpbjoxNC45OHB4IDMxLjU0cHgiIGQ9Ik0xNC45OCAzMS41NCBRMTguNTYgMzEuOTcgMjEuNTEgMzAuOTUiLz48cGF0aCBjbGFzcz0iY3EtcWIiIHN0eWxlPSItLXU6MC4xMzt0cmFuc2Zvcm0tb3JpZ2luOjE1LjQ1cHggMzAuODlweCIgZD0iTTE1LjQ1IDMwLjg5IFExOS4zNSAzMS4zNiAyMi41NiAzMC4yNSIvPjxwYXRoIGNsYXNzPSJjcS1xYiIgc3R5bGU9Ii0tdTowLjE2O3RyYW5zZm9ybS1vcmlnaW46MTUuOTNweCAzMC4yNHB4IiBkPSJNMTUuOTMgMzAuMjQgUTIwLjEyIDMwLjc1IDIzLjU3IDI5LjU2Ii8+PHBhdGggY2xhc3M9ImNxLXFiIiBzdHlsZT0iLS11OjAuMTg7dHJhbnNmb3JtLW9yaWdpbjoxNi40MnB4IDI5LjU5cHgiIGQ9Ik0xNi40MiAyOS41OSBRMjAuODYgMzAuMTMgMjQuNTMgMjguODciLz48cGF0aCBjbGFzcz0iY3EtcWIiIHN0eWxlPSItLXU6MC4yMDt0cmFuc2Zvcm0tb3JpZ2luOjE2LjkycHggMjguOTRweCIgZD0iTTE2LjkyIDI4Ljk0IFEyMS42MCAyOS41MSAyNS40NSAyOC4xOCIvPjxwYXRoIGNsYXNzPSJjcS1xYiIgc3R5bGU9Ii0tdTowLjIyO3RyYW5zZm9ybS1vcmlnaW46MTcuNDJweCAyOC4yOXB4IiBkPSJNMTcuNDIgMjguMjkgUTIyLjMyIDI4Ljg4IDI2LjM1IDI3LjQ5Ii8+PHBhdGggY2xhc3M9ImNxLXFiIiBzdHlsZT0iLS11OjAuMjQ7dHJhbnNmb3JtLW9yaWdpbjoxNy45NHB4IDI3LjY0cHgiIGQ9Ik0xNy45NCAyNy42NCBRMjMuMDMgMjguMjYgMjcuMjIgMjYuODEiLz48cGF0aCBjbGFzcz0iY3EtcWIiIHN0eWxlPSItLXU6MC4yNzt0cmFuc2Zvcm0tb3JpZ2luOjE4LjQ3cHggMjYuOTlweCIgZD0iTTE4LjQ3IDI2Ljk5IFEyMy43MyAyNy42MyAyOC4wNyAyNi4xMyIvPjxwYXRoIGNsYXNzPSJjcS1xYiIgc3R5bGU9Ii0tdTowLjI5O3RyYW5zZm9ybS1vcmlnaW46MTkuMDBweCAyNi4zNHB4IiBkPSJNMTkuMDAgMjYuMzQgUTI0LjQyIDI2Ljk5IDI4Ljg5IDI1LjQ1Ii8+PHBhdGggY2xhc3M9ImNxLXFiIiBzdHlsZT0iLS11OjAuMzE7dHJhbnNmb3JtLW9yaWdpbjoxOS41NXB4IDI1LjcwcHgiIGQ9Ik0xOS41NSAyNS43MCBRMjMuNzEgMjYuOTUgMjcuNDIgMjYuMzYiLz48cGF0aCBjbGFzcz0iY3EtcWIiIHN0eWxlPSItLXU6MC4zMzt0cmFuc2Zvcm0tb3JpZ2luOjIwLjEwcHggMjUuMDVweCIgZD0iTTIwLjEwIDI1LjA1IFEyNC4zNCAyNi4zMyAyOC4xMyAyNS43MiIvPjxwYXRoIGNsYXNzPSJjcS1xYiIgc3R5bGU9Ii0tdTowLjM2O3RyYW5zZm9ybS1vcmlnaW46MjAuNjZweCAyNC40MHB4IiBkPSJNMjAuNjYgMjQuNDAgUTI2LjQ3IDI1LjA4IDMxLjI1IDIzLjQyIi8+PHBhdGggY2xhc3M9ImNxLXFiIiBzdHlsZT0iLS11OjAuMzg7dHJhbnNmb3JtLW9yaWdpbjoyMS4yNHB4IDIzLjc1cHgiIGQ9Ik0yMS4yNCAyMy43NSBRMjcuMTQgMjQuNDQgMzIuMDAgMjIuNzUiLz48cGF0aCBjbGFzcz0iY3EtcWIiIHN0eWxlPSItLXU6MC40MDt0cmFuc2Zvcm0tb3JpZ2luOjIxLjgycHggMjMuMTFweCIgZD0iTTIxLjgyIDIzLjExIFEyNy44MSAyMy44MCAzMi43MyAyMi4wNyIvPjxwYXRoIGNsYXNzPSJjcS1xYiIgc3R5bGU9Ii0tdTowLjQyO3RyYW5zZm9ybS1vcmlnaW46MjIuNDFweCAyMi40NnB4IiBkPSJNMjIuNDEgMjIuNDYgUTI4LjQ3IDIzLjE1IDMzLjQ1IDIxLjQwIi8+PHBhdGggY2xhc3M9ImNxLXFiIiBzdHlsZT0iLS11OjAuNDQ7dHJhbnNmb3JtLW9yaWdpbjoyMy4wMXB4IDIxLjgxcHgiIGQ9Ik0yMy4wMSAyMS44MSBRMjkuMTIgMjIuNTAgMzQuMTUgMjAuNzMiLz48cGF0aCBjbGFzcz0iY3EtcWIiIHN0eWxlPSItLXU6MC40Nzt0cmFuc2Zvcm0tb3JpZ2luOjIzLjYycHggMjEuMTdweCIgZD0iTTIzLjYyIDIxLjE3IFEyOS43OCAyMS44NSAzNC44MyAyMC4wNiIvPjxwYXRoIGNsYXNzPSJjcS1xYiIgc3R5bGU9Ii0tdTowLjQ5O3RyYW5zZm9ybS1vcmlnaW46MjQuMjRweCAyMC41MnB4IiBkPSJNMjQuMjQgMjAuNTIgUTMwLjQyIDIxLjIwIDM1LjQ5IDE5LjQwIi8+PHBhdGggY2xhc3M9ImNxLXFiIiBzdHlsZT0iLS11OjAuNTE7dHJhbnNmb3JtLW9yaWdpbjoyNC44N3B4IDE5Ljg3cHgiIGQ9Ik0yNC44NyAxOS44NyBRMzEuMDYgMjAuNTUgMzYuMTQgMTguNzMiLz48cGF0aCBjbGFzcz0iY3EtcWIiIHN0eWxlPSItLXU6MC41Mzt0cmFuc2Zvcm0tb3JpZ2luOjI1LjUxcHggMTkuMjNweCIgZD0iTTI1LjUxIDE5LjIzIFEzMS43MCAxOS44OSAzNi43NyAxOC4wNyIvPjxwYXRoIGNsYXNzPSJjcS1xYiIgc3R5bGU9Ii0tdTowLjU2O3RyYW5zZm9ybS1vcmlnaW46MjYuMTVweCAxOC41OHB4IiBkPSJNMjYuMTUgMTguNTggUTMyLjMzIDE5LjIzIDM3LjM5IDE3LjQwIi8+PHBhdGggY2xhc3M9ImNxLXFiIiBzdHlsZT0iLS11OjAuNTg7dHJhbnNmb3JtLW9yaWdpbjoyNi44MXB4IDE3Ljk0cHgiIGQ9Ik0yNi44MSAxNy45NCBRMzIuOTYgMTguNTcgMzcuOTggMTYuNzQiLz48cGF0aCBjbGFzcz0iY3EtcWIiIHN0eWxlPSItLXU6MC42MDt0cmFuc2Zvcm0tb3JpZ2luOjI3LjQ4cHggMTcuMzBweCIgZD0iTTI3LjQ4IDE3LjMwIFEzMy41OCAxNy45MSAzOC41NiAxNi4wOSIvPjxwYXRoIGNsYXNzPSJjcS1xYiIgc3R5bGU9Ii0tdTowLjYyO3RyYW5zZm9ybS1vcmlnaW46MjguMTVweCAxNi42NXB4IiBkPSJNMjguMTUgMTYuNjUgUTMyLjQ4IDE3Ljg2IDM2LjMxIDE3LjE3Ii8+PHBhdGggY2xhc3M9ImNxLXFiIiBzdHlsZT0iLS11OjAuNjQ7dHJhbnNmb3JtLW9yaWdpbjoyOC44NHB4IDE2LjAxcHgiIGQ9Ik0yOC44NCAxNi4wMSBRMzMuMTAgMTcuMTkgMzYuODYgMTYuNTAiLz48cGF0aCBjbGFzcz0iY3EtcWIiIHN0eWxlPSItLXU6MC42Nzt0cmFuc2Zvcm0tb3JpZ2luOjI5LjUzcHggMTUuMzZweCIgZD0iTTI5LjUzIDE1LjM2IFEzNS40MCAxNS45MiA0MC4xOCAxNC4xMyIvPjxwYXRoIGNsYXNzPSJjcS1xYiIgc3R5bGU9Ii0tdTowLjY5O3RyYW5zZm9ybS1vcmlnaW46MzAuMjRweCAxNC43MnB4IiBkPSJNMzAuMjQgMTQuNzIgUTM1Ljk5IDE1LjI1IDQwLjY3IDEzLjQ4Ii8+PHBhdGggY2xhc3M9ImNxLXFiIiBzdHlsZT0iLS11OjAuNzE7dHJhbnNmb3JtLW9yaWdpbjozMC45NXB4IDE0LjA4cHgiIGQ9Ik0zMC45NSAxNC4wOCBRMzYuNTcgMTQuNTggNDEuMTQgMTIuODQiLz48cGF0aCBjbGFzcz0iY3EtcWIiIHN0eWxlPSItLXU6MC43Mzt0cmFuc2Zvcm0tb3JpZ2luOjMxLjY3cHggMTMuNDRweCIgZD0iTTMxLjY3IDEzLjQ0IFEzNy4xNSAxMy45MSA0MS41OSAxMi4yMSIvPjxwYXRoIGNsYXNzPSJjcS1xYiIgc3R5bGU9Ii0tdTowLjc2O3RyYW5zZm9ybS1vcmlnaW46MzIuNDBweCAxMi43OXB4IiBkPSJNMzIuNDAgMTIuNzkgUTM3LjcxIDEzLjI0IDQyLjAwIDExLjU4Ii8+PHBhdGggY2xhc3M9ImNxLXFiIiBzdHlsZT0iLS11OjAuNzg7dHJhbnNmb3JtLW9yaWdpbjozMy4xNXB4IDEyLjE1cHgiIGQ9Ik0zMy4xNSAxMi4xNSBRMzguMjUgMTIuNTcgNDIuMzkgMTAuOTYiLz48cGF0aCBjbGFzcz0iY3EtcWIiIHN0eWxlPSItLXU6MC44MDt0cmFuc2Zvcm0tb3JpZ2luOjMzLjkwcHggMTEuNTFweCIgZD0iTTMzLjkwIDExLjUxIFEzOC43OSAxMS44OSA0Mi43NCAxMC4zNCIvPjxwYXRoIGNsYXNzPSJjcS1xYiIgc3R5bGU9Ii0tdTowLjgyO3RyYW5zZm9ybS1vcmlnaW46MzQuNjZweCAxMC44N3B4IiBkPSJNMzQuNjYgMTAuODcgUTM5LjMwIDExLjIyIDQzLjA1IDkuNzMiLz48cGF0aCBjbGFzcz0iY3EtcWIiIHN0eWxlPSItLXU6MC44NDt0cmFuc2Zvcm0tb3JpZ2luOjM1LjQzcHggMTAuMjNweCIgZD0iTTM1LjQzIDEwLjIzIFEzOS43OSAxMC41NCA0My4zMSA5LjE0Ii8+PHBhdGggY2xhc3M9ImNxLXFiIiBzdHlsZT0iLS11OjAuODc7dHJhbnNmb3JtLW9yaWdpbjozNi4yMHB4IDkuNTlweCIgZD0iTTM2LjIwIDkuNTkgUTQwLjI2IDkuODcgNDMuNTIgOC41NSIvPjxwYXRoIGNsYXNzPSJjcS1xYiIgc3R5bGU9Ii0tdTowLjg5O3RyYW5zZm9ybS1vcmlnaW46MzYuOTlweCA4Ljk1cHgiIGQ9Ik0zNi45OSA4Ljk1IFE0MC42OSA5LjE5IDQzLjY2IDcuOTgiLz48cGF0aCBjbGFzcz0iY3EtcWIiIHN0eWxlPSItLXU6MC45MTt0cmFuc2Zvcm0tb3JpZ2luOjM3Ljc5cHggOC4zMXB4IiBkPSJNMzcuNzkgOC4zMSBRNDEuMDggOC41MSA0My43MyA3LjQzIi8+PHBhdGggY2xhc3M9ImNxLXFiIiBzdHlsZT0iLS11OjAuOTM7dHJhbnNmb3JtLW9yaWdpbjozOC42MHB4IDcuNjdweCIgZD0iTTM4LjYwIDcuNjcgUTQxLjQyIDcuODMgNDMuNjcgNi45MCIvPjxwYXRoIGNsYXNzPSJjcS1xYiIgc3R5bGU9Ii0tdTowLjk2O3RyYW5zZm9ybS1vcmlnaW46MzkuNDFweCA3LjAzcHgiIGQ9Ik0zOS40MSA3LjAzIFE0MS42NiA3LjE1IDQzLjQ2IDYuNDAiLz48cGF0aCBjbGFzcz0iY3EtcWIiIHN0eWxlPSItLXU6MC45ODt0cmFuc2Zvcm0tb3JpZ2luOjQwLjI0cHggNi4zOXB4IiBkPSJNNDAuMjQgNi4zOSBRNDEuNzUgNi40NyA0Mi45NSA1Ljk2Ii8+PHBhdGggY2xhc3M9ImNxLXFiIiBzdHlsZT0iLS11OjAuMDI7dHJhbnNmb3JtLW9yaWdpbjoxMy4yMHB4IDM0LjE1cHgiIGQ9Ik0xMy4yMCAzNC4xNSBRMTIuNzAgMzMuMzAgMTIuNjQgMzIuNDQiLz48cGF0aCBjbGFzcz0iY3EtcWIiIHN0eWxlPSItLXU6MC4wNDt0cmFuc2Zvcm0tb3JpZ2luOjEzLjYzcHggMzMuNTBweCIgZD0iTTEzLjYzIDMzLjUwIFExMi45NiAzMi4yOSAxMi44OSAzMS4xMCIvPjxwYXRoIGNsYXNzPSJjcS1xYiIgc3R5bGU9Ii0tdTowLjA3O3RyYW5zZm9ybS1vcmlnaW46MTQuMDdweCAzMi44NHB4IiBkPSJNMTQuMDcgMzIuODQgUTEzLjI4IDMxLjM2IDEzLjIzIDI5LjkxIi8+PHBhdGggY2xhc3M9ImNxLXFiIiBzdHlsZT0iLS11OjAuMDk7dHJhbnNmb3JtLW9yaWdpbjoxNC41MnB4IDMyLjE5cHgiIGQ9Ik0xNC41MiAzMi4xOSBRMTMuNjUgMzAuNDcgMTMuNjIgMjguODAiLz48cGF0aCBjbGFzcz0iY3EtcWIiIHN0eWxlPSItLXU6MC4xMTt0cmFuc2Zvcm0tb3JpZ2luOjE0Ljk4cHggMzEuNTRweCIgZD0iTTE0Ljk4IDMxLjU0IFExNC4wNSAyOS42MSAxNC4wNSAyNy43NiIvPjxwYXRoIGNsYXNzPSJjcS1xYiIgc3R5bGU9Ii0tdTowLjEzO3RyYW5zZm9ybS1vcmlnaW46MTUuNDVweCAzMC44OXB4IiBkPSJNMTUuNDUgMzAuODkgUTE0LjQ4IDI4Ljc3IDE0LjUyIDI2Ljc1Ii8+PHBhdGggY2xhc3M9ImNxLXFiIiBzdHlsZT0iLS11OjAuMTY7dHJhbnNmb3JtLW9yaWdpbjoxNS45M3B4IDMwLjI0cHgiIGQ9Ik0xNS45MyAzMC4yNCBRMTQuOTMgMjcuOTQgMTUuMDEgMjUuNzgiLz48cGF0aCBjbGFzcz0iY3EtcWIiIHN0eWxlPSItLXU6MC4xODt0cmFuc2Zvcm0tb3JpZ2luOjE2LjQycHggMjkuNTlweCIgZD0iTTE2LjQyIDI5LjU5IFExNS40MCAyNy4xMyAxNS41MyAyNC44MyIvPjxwYXRoIGNsYXNzPSJjcS1xYiIgc3R5bGU9Ii0tdTowLjIwO3RyYW5zZm9ybS1vcmlnaW46MTYuOTJweCAyOC45NHB4IiBkPSJNMTYuOTIgMjguOTQgUTE1Ljg5IDI2LjMzIDE2LjA4IDIzLjkxIi8+PHBhdGggY2xhc3M9ImNxLXFiIiBzdHlsZT0iLS11OjAuMjI7dHJhbnNmb3JtLW9yaWdpbjoxNy40MnB4IDI4LjI5cHgiIGQ9Ik0xNy40MiAyOC4yOSBRMTYuNDAgMjUuNTQgMTYuNjQgMjMuMDIiLz48cGF0aCBjbGFzcz0iY3EtcWIiIHN0eWxlPSItLXU6MC4yNDt0cmFuc2Zvcm0tb3JpZ2luOjE3Ljk0cHggMjcuNjRweCIgZD0iTTE3Ljk0IDI3LjY0IFExNi45MyAyNC43NyAxNy4yMyAyMi4xNSIvPjxwYXRoIGNsYXNzPSJjcS1xYiIgc3R5bGU9Ii0tdTowLjI3O3RyYW5zZm9ybS1vcmlnaW46MTguNDdweCAyNi45OXB4IiBkPSJNMTguNDcgMjYuOTkgUTE3LjQ4IDI0LjAwIDE3LjgzIDIxLjMwIi8+PHBhdGggY2xhc3M9ImNxLXFiIiBzdHlsZT0iLS11OjAuMjk7dHJhbnNmb3JtLW9yaWdpbjoxOS4wMHB4IDI2LjM0cHgiIGQ9Ik0xOS4wMCAyNi4zNCBRMTguMDQgMjMuMjQgMTguNDYgMjAuNDYiLz48cGF0aCBjbGFzcz0iY3EtcWIiIHN0eWxlPSItLXU6MC4zMTt0cmFuc2Zvcm0tb3JpZ2luOjE5LjU1cHggMjUuNzBweCIgZD0iTTE5LjU1IDI1LjcwIFExOC42MSAyMi41MCAxOS4xMCAxOS42NSIvPjxwYXRoIGNsYXNzPSJjcS1xYiIgc3R5bGU9Ii0tdTowLjMzO3RyYW5zZm9ybS1vcmlnaW46MjAuMTBweCAyNS4wNXB4IiBkPSJNMjAuMTAgMjUuMDUgUTE5LjIwIDIxLjc2IDE5Ljc1IDE4Ljg2Ii8+PHBhdGggY2xhc3M9ImNxLXFiIiBzdHlsZT0iLS11OjAuMzY7dHJhbnNmb3JtLW9yaWdpbjoyMC42NnB4IDI0LjQwcHgiIGQ9Ik0yMC42NiAyNC40MCBRMTkuODEgMjEuMDMgMjAuNDIgMTguMDgiLz48cGF0aCBjbGFzcz0iY3EtcWIiIHN0eWxlPSItLXU6MC4zODt0cmFuc2Zvcm0tb3JpZ2luOjIxLjI0cHggMjMuNzVweCIgZD0iTTIxLjI0IDIzLjc1IFEyMC40MyAyMC4zMSAyMS4xMCAxNy4zMyIvPjxwYXRoIGNsYXNzPSJjcS1xYiIgc3R5bGU9Ii0tdTowLjQwO3RyYW5zZm9ybS1vcmlnaW46MjEuODJweCAyMy4xMXB4IiBkPSJNMjEuODIgMjMuMTEgUTIxLjA2IDE5LjYwIDIxLjgwIDE2LjU5Ii8+PHBhdGggY2xhc3M9ImNxLXFiIiBzdHlsZT0iLS11OjAuNDI7dHJhbnNmb3JtLW9yaWdpbjoyMi40MXB4IDIyLjQ2cHgiIGQ9Ik0yMi40MSAyMi40NiBRMjEuNzEgMTguOTAgMjIuNTAgMTUuODciLz48cGF0aCBjbGFzcz0iY3EtcWIiIHN0eWxlPSItLXU6MC40NDt0cmFuc2Zvcm0tb3JpZ2luOjIzLjAxcHggMjEuODFweCIgZD0iTTIzLjAxIDIxLjgxIFEyMi4zNiAxOC4yMSAyMy4yMiAxNS4xNiIvPjxwYXRoIGNsYXNzPSJjcS1xYiIgc3R5bGU9Ii0tdTowLjQ3O3RyYW5zZm9ybS1vcmlnaW46MjMuNjJweCAyMS4xN3B4IiBkPSJNMjMuNjIgMjEuMTcgUTIyLjcwIDE4LjUzIDIyLjk4IDE2LjEzIi8+PHBhdGggY2xhc3M9ImNxLXFiIiBzdHlsZT0iLS11OjAuNDk7dHJhbnNmb3JtLW9yaWdpbjoyNC4yNHB4IDIwLjUycHgiIGQ9Ik0yNC4yNCAyMC41MiBRMjMuMzYgMTcuODYgMjMuNjkgMTUuNDYiLz48cGF0aCBjbGFzcz0iY3EtcWIiIHN0eWxlPSItLXU6MC41MTt0cmFuc2Zvcm0tb3JpZ2luOjI0Ljg3cHggMTkuODdweCIgZD0iTTI0Ljg3IDE5Ljg3IFEyNC40MCAxNi4yMCAyNS40MiAxMy4xNiIvPjxwYXRoIGNsYXNzPSJjcS1xYiIgc3R5bGU9Ii0tdTowLjUzO3RyYW5zZm9ybS1vcmlnaW46MjUuNTFweCAxOS4yM3B4IiBkPSJNMjUuNTEgMTkuMjMgUTI1LjEwIDE1LjU1IDI2LjE4IDEyLjUzIi8+PHBhdGggY2xhc3M9ImNxLXFiIiBzdHlsZT0iLS11OjAuNTY7dHJhbnNmb3JtLW9yaWdpbjoyNi4xNXB4IDE4LjU4cHgiIGQ9Ik0yNi4xNSAxOC41OCBRMjUuODEgMTQuOTEgMjYuOTMgMTEuOTEiLz48cGF0aCBjbGFzcz0iY3EtcWIiIHN0eWxlPSItLXU6MC41ODt0cmFuc2Zvcm0tb3JpZ2luOjI2LjgxcHggMTcuOTRweCIgZD0iTTI2LjgxIDE3Ljk0IFEyNi41MyAxNC4yOCAyNy43MCAxMS4zMiIvPjxwYXRoIGNsYXNzPSJjcS1xYiIgc3R5bGU9Ii0tdTowLjYwO3RyYW5zZm9ybS1vcmlnaW46MjcuNDhweCAxNy4zMHB4IiBkPSJNMjcuNDggMTcuMzAgUTI3LjI2IDEzLjY2IDI4LjQ3IDEwLjc0Ii8+PHBhdGggY2xhc3M9ImNxLXFiIiBzdHlsZT0iLS11OjAuNjI7dHJhbnNmb3JtLW9yaWdpbjoyOC4xNXB4IDE2LjY1cHgiIGQ9Ik0yOC4xNSAxNi42NSBRMjguMDAgMTMuMDUgMjkuMjQgMTAuMTgiLz48cGF0aCBjbGFzcz0iY3EtcWIiIHN0eWxlPSItLXU6MC42NDt0cmFuc2Zvcm0tb3JpZ2luOjI4Ljg0cHggMTYuMDFweCIgZD0iTTI4Ljg0IDE2LjAxIFEyOC43NCAxMi40NSAzMC4wMSA5LjY0Ii8+PHBhdGggY2xhc3M9ImNxLXFiIiBzdHlsZT0iLS11OjAuNjc7dHJhbnNmb3JtLW9yaWdpbjoyOS41M3B4IDE1LjM2cHgiIGQ9Ik0yOS41MyAxNS4zNiBRMjkuNTAgMTEuODYgMzAuNzkgOS4xMiIvPjxwYXRoIGNsYXNzPSJjcS1xYiIgc3R5bGU9Ii0tdTowLjY5O3RyYW5zZm9ybS1vcmlnaW46MzAuMjRweCAxNC43MnB4IiBkPSJNMzAuMjQgMTQuNzIgUTMwLjI2IDExLjI4IDMxLjU3IDguNjIiLz48cGF0aCBjbGFzcz0iY3EtcWIiIHN0eWxlPSItLXU6MC43MTt0cmFuc2Zvcm0tb3JpZ2luOjMwLjk1cHggMTQuMDhweCIgZD0iTTMwLjk1IDE0LjA4IFEzMS4wMiAxMC43MiAzMi4zNSA4LjE0Ii8+PHBhdGggY2xhc3M9ImNxLXFiIiBzdHlsZT0iLS11OjAuNzM7dHJhbnNmb3JtLW9yaWdpbjozMS42N3B4IDEzLjQ0cHgiIGQ9Ik0zMS42NyAxMy40NCBRMzEuNzkgMTAuMTcgMzMuMTIgNy42OCIvPjxwYXRoIGNsYXNzPSJjcS1xYiIgc3R5bGU9Ii0tdTowLjc2O3RyYW5zZm9ybS1vcmlnaW46MzIuNDBweCAxMi43OXB4IiBkPSJNMzIuNDAgMTIuNzkgUTMyLjU3IDkuNjMgMzMuOTAgNy4yNCIvPjxwYXRoIGNsYXNzPSJjcS1xYiIgc3R5bGU9Ii0tdTowLjc4O3RyYW5zZm9ybS1vcmlnaW46MzMuMTVweCAxMi4xNXB4IiBkPSJNMzMuMTUgMTIuMTUgUTMzLjM2IDkuMTEgMzQuNjcgNi44MiIvPjxwYXRoIGNsYXNzPSJjcS1xYiIgc3R5bGU9Ii0tdTowLjgwO3RyYW5zZm9ybS1vcmlnaW46MzMuOTBweCAxMS41MXB4IiBkPSJNMzMuOTAgMTEuNTEgUTM0LjE0IDguNjAgMzUuNDMgNi40NCIvPjxwYXRoIGNsYXNzPSJjcS1xYiIgc3R5bGU9Ii0tdTowLjgyO3RyYW5zZm9ybS1vcmlnaW46MzQuNjZweCAxMC44N3B4IiBkPSJNMzQuNjYgMTAuODcgUTM0LjkzIDguMTEgMzYuMTkgNi4wNyIvPjxwYXRoIGNsYXNzPSJjcS1xYiIgc3R5bGU9Ii0tdTowLjg0O3RyYW5zZm9ybS1vcmlnaW46MzUuNDNweCAxMC4yM3B4IiBkPSJNMzUuNDMgMTAuMjMgUTM1LjczIDcuNjQgMzYuOTQgNS43NCIvPjxwYXRoIGNsYXNzPSJjcS1xYiIgc3R5bGU9Ii0tdTowLjg3O3RyYW5zZm9ybS1vcmlnaW46MzYuMjBweCA5LjU5cHgiIGQ9Ik0zNi4yMCA5LjU5IFEzNi41MiA3LjE5IDM3LjY3IDUuNDUiLz48cGF0aCBjbGFzcz0iY3EtcWIiIHN0eWxlPSItLXU6MC44OTt0cmFuc2Zvcm0tb3JpZ2luOjM2Ljk5cHggOC45NXB4IiBkPSJNMzYuOTkgOC45NSBRMzcuMzIgNi43NyAzOC4zOSA1LjE5Ii8+PHBhdGggY2xhc3M9ImNxLXFiIiBzdHlsZT0iLS11OjAuOTE7dHJhbnNmb3JtLW9yaWdpbjozNy43OXB4IDguMzFweCIgZD0iTTM3Ljc5IDguMzEgUTM4LjExIDYuMzcgMzkuMDkgNC45OCIvPjxwYXRoIGNsYXNzPSJjcS1xYiIgc3R5bGU9Ii0tdTowLjkzO3RyYW5zZm9ybS1vcmlnaW46MzguNjBweCA3LjY3cHgiIGQ9Ik0zOC42MCA3LjY3IFEzOC44OSA2LjAxIDM5Ljc1IDQuODQiLz48cGF0aCBjbGFzcz0iY3EtcWIiIHN0eWxlPSItLXU6MC45Njt0cmFuc2Zvcm0tb3JpZ2luOjM5LjQxcHggNy4wM3B4IiBkPSJNMzkuNDEgNy4wMyBRMzkuNjcgNS43MSA0MC4zNyA0Ljc5Ii8+PHBhdGggY2xhc3M9ImNxLXFiIiBzdHlsZT0iLS11OjAuOTg7dHJhbnNmb3JtLW9yaWdpbjo0MC4yNHB4IDYuMzlweCIgZD0iTTQwLjI0IDYuMzkgUTQwLjQyIDUuNTEgNDAuOTAgNC44OSIvPjxwYXRoIGNsYXNzPSJjcS1xcyIgZD0iTTkuNDYgNDIuNzEgTDkuODkgNDEuNzcgTDEwLjM0IDQwLjg0IEwxMC44MSAzOS45MCBMMTEuMzAgMzguOTcgTDExLjgwIDM4LjAzIEwxMi4zMyAzNy4xMCBMMTIuODggMzYuMTYgTDEzLjQ0IDM1LjIzIEwxNC4wMyAzNC4yOSBMMTQuNjQgMzMuMzYgTDE1LjI2IDMyLjQyIEwxNS45MSAzMS40OSBMMTYuNTcgMzAuNTUgTDE3LjI1IDI5LjYxIEwxNy45NiAyOC42OCBMMTguNjggMjcuNzQgTDE5LjQyIDI2LjgxIEwyMC4xOCAyNS44NyBMMjAuOTcgMjQuOTMgTDIxLjc3IDI0LjAwIEwyMi41OSAyMy4wNiBMMjMuNDMgMjIuMTMgTDI0LjI5IDIxLjE5IEwyNS4xNyAyMC4yNiBMMjYuMDcgMTkuMzIgTDI2Ljk5IDE4LjM5IEwyNy45MiAxNy40NSBMMjguODggMTYuNTIgTDI5Ljg2IDE1LjU5IEwzMC44NiAxNC42NSBMMzEuODcgMTMuNzIgTDMyLjkxIDEyLjc5IEwzMy45NyAxMS44NSBMMzUuMDQgMTAuOTIgTDM2LjE0IDkuOTkgTDM3LjI1IDkuMDYgTDM4LjM4IDguMTMgTDM5LjU0IDcuMjAgTDQwLjcxIDYuMjcgTDQxLjkwIDUuMzQgTDQxLjcwIDUuMDYgTDQwLjQ4IDUuOTYgTDM5LjI4IDYuODcgTDM4LjEwIDcuNzcgTDM2Ljk0IDguNjcgTDM1LjgwIDkuNTggTDM0LjY3IDEwLjQ4IEwzMy41NyAxMS4zOSBMMzIuNDggMTIuMjkgTDMxLjQyIDEzLjIwIEwzMC4zNyAxNC4xMSBMMjkuMzQgMTUuMDIgTDI4LjMzIDE1LjkzIEwyNy4zNCAxNi44NCBMMjYuMzcgMTcuNzUgTDI1LjQxIDE4LjY3IEwyNC40OCAxOS41OCBMMjMuNTYgMjAuNTAgTDIyLjY3IDIxLjQxIEwyMS43OSAyMi4zMyBMMjAuOTMgMjMuMjUgTDIwLjA5IDI0LjE3IEwxOS4yNyAyNS4wOSBMMTguNDcgMjYuMDIgTDE3LjY5IDI2Ljk0IEwxNi45MiAyNy44NiBMMTYuMTggMjguNzkgTDE1LjQ1IDI5LjcyIEwxNC43NSAzMC42NCBMMTQuMDYgMzEuNTcgTDEzLjM5IDMyLjUxIEwxMi43NCAzMy40NCBMMTIuMTEgMzQuMzcgTDExLjUwIDM1LjMxIEwxMC45MCAzNi4yNCBMMTAuMzMgMzcuMTggTDkuNzcgMzguMTIgTDkuMjQgMzkuMDYgTDguNzIgNDAuMDAgTDguMjIgNDAuOTUgTDcuNzQgNDEuODlaIi8+PHBhdGggY2xhc3M9ImNxLXFuIiBkPSJNOS41MCA0Mi43MyBMNi44MCA0Ni4xMCBMNy43MCA0MS44NyBaIi8+PGxpbmUgY2xhc3M9ImNxLXNsaXQiIHgxPSI3LjEwIiB5MT0iNDUuNDYiIHgyPSI3LjkyIiB5Mj0iNDMuNzUiLz48L2c+PC9nPjwvc3ZnPgo=';
function renderDone(T) {
  var q = S.queue, k = counts(T), v = 0, n = 0;
  Object.keys(q.res).forEach(function (i) { var x = q.res[i]; if (x === 'v' || x === 'edit' || x === 'pick') v++; else if (x === 'nic') n++; });
  var left = q.list.filter(function (it) { return T.cells[it.r][it.c].state === 'tc'; }).length;
  return '<section class="done" aria-label="Review finished"><div class="done-in"><img class="done-q" alt="" src="' + DONE_QUILL + '">'
    + '<h2>You went through all ' + q.list.length + ' cells</h2><p>' + k.v + ' of ' + k.total + ' cells in ' + esc(T.name) + ' are now verified.</p>'
    + '<p class="done-line tnum">' + v + ' verified · ' + left + ' still to check · ' + n + ' not in contract</p>'
    + (left ? '<p>' + (left === 1 ? 'One cell stays' : left + ' cells stay') + ' To check. Where a contract gives two different answers, someone has to settle it with the counterparty.</p>' : '')
    + '<div style="display:flex;gap:8px;margin-top:6px"><button class="btn btn-p" data-act="doneBack">Back to table</button>' + (left ? '<button class="btn" data-act="doneShow">Show the ' + left + ' still To check</button>' : '') + '</div></div></section>';
}

/* ---------- actions ---------- */
function snapRow(T, id) { return JSON.parse(JSON.stringify(T.cells[id])); }
function withUndo(T, id, label, fn) { var snap = snapRow(T, id); var extra = fn(); toast(label + (extra ? ' ' + extra : ''), function () { T.cells[id] = snap; }); }
/* an edited answer has to fit its column: a real date for a Date column (written the table's way), a number for a Number column */
function checkAns(T, key, val) {
  var ty = (colDef(T, key) || {}).type;
  if (ty === 'Date') {
    var d = parseDay(val.replace(/,/g, '').replace(/\s+/g, ' '));
    var m = !d && val.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})$/), m2 = !d && val.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
    if (m && +m[2] >= 1 && +m[2] <= 12) d = D(+m[3], +m[2], +m[1]); else if (m2) d = D(+m2[1], +m2[2], +m2[3]);
    if (!d || isNaN(d) || d.getUTCDate() !== +(val.match(/\d{1,2}/) || [0])[0] && !m2) return { ok: false, msg: 'Enter a real date, for example 30 Jun 2027.' };
    return { ok: true, val: fmt(d) };
  }
  if (key === 'notice') {
    var nm = val.trim().toLowerCase().match(/^(\d+)\s*(day|days|d|week|weeks|wk|wks|month|months|mo|mos)?$/);
    if (!nm || +nm[1] <= 0) return { ok: false, msg: 'Enter a notice period such as 60 days, 6 weeks or 3 months.' };
    var u = /^w/.test(nm[2] || '') ? 'week' : /^m/.test(nm[2] || '') ? 'month' : 'day';
    return { ok: true, val: nm[1] + ' ' + u + (+nm[1] === 1 ? '' : 's') };
  }
  if (ty === 'Number' && !/\d/.test(val)) return { ok: false, msg: 'Enter a number, for example 60 days.' };
  return { ok: true, val: val };
}
/* who changed an answer, and what Clavia had read, replace Clavia's own reasoning */
function editedWhy(cell, was) {
  if (cell.orig === undefined) cell.orig = was || null;
  if (cell.origWhy === undefined) cell.origWhy = cell.why;
  cell.why = 'Edited by ' + PEOPLE[S.viewer].name + ' on ' + NOW.label + '. Clavia read “' + (cell.orig || 'Not in contract') + '”.';
}
/* any calculated column: editing it gets a short warning naming what it is worked out from */
function calcWarn(T, key) {
  var d = colDef(T, key); if (!d || !d.calc) return '';
  var from = (d.from || []).map(function (k) { return colName(T, k); });
  return '<p class="cp-warn">' + I('info', 'ico-14') + '<span>Calculated from ' + (from.length ? listNames(from) : 'other columns') + '. A ' + (d.type === 'Date' ? 'date' : 'value') + ' set here stops following ' + (from.length === 1 ? 'it' : 'them') + '.</span></p>';
}
function doVerify(T, id, key) {
  var cell = T.cells[id][key];
  cell.state = 'v'; cell.by = S.viewer; cell.on = NOW.label; cell.changed = false;
  cell.hist.push({ who: PEOPLE[S.viewer].name, what: 'verified it', when: clock() });
  return recalcDead(T, id);
}
/* the calculated column worked out from k, when the table has it (Notice deadline from Renewal date and Notice period) */
function depOf(T, k) { return T.cols.filter(function (c) { var d = colDef(T, c); return c !== k && d && d.calc && (d.from || []).indexOf(k) >= 0; })[0] || null; }
/* an input of the deadline left the table: its answers are cleared rather than left stale; gives back an undo */
function clearDead(T, k) {
  var was = {};
  liveDocs(T).forEach(function (id) { var x = T.cells[id] && T.cells[id].dead; if (!x) return; was[id] = Object.assign({}, x); x.ans = null; x.state = 'nic'; x.cleared = true; x.why = colName(T, k) + ' was removed, so the notice deadline can’t be worked out.'; });
  return function () { Object.keys(was).forEach(function (id) { T.cells[id].dead = was[id]; }); };
}
function addColumns(T, keys, custom) {
  keys = keys.filter(function (k) { return T.cols.indexOf(k) < 0; });
  if (!keys.length) { toast('Those columns are already in the table.'); return; }
  if (T.cols.length + keys.length > 25) { toast('A table can have up to 25 columns. Remove one first.'); return; }
  if (custom) Object.assign(T.custom, custom);
  var at = T.cols.indexOf('pb'); keys.forEach(function (k) { if (k === 'pb' || at < 0) T.cols.push(k); else T.cols.splice(T.cols.indexOf('pb'), 0, k); });
  var ids = liveDocs(T).filter(function (id) { return T.cells[id]; });
  var job = { keys: keys, ids: ids, p: 0, done: function () { toast(keys.length === 1 ? colName(T, keys[0]) + ' is filled in: ' + pl(ids.length, 'answer') + '.' : keys.length + ' columns are filled in.'); } };
  /* one reading at a time: a second request waits its turn instead of replacing the first */
  if (T.colRun) (T.colQ = T.colQ || []).push(job); else T.colRun = job;
  tick();
  return job;
}
function nextQ() {
  var q = S.queue; if (!q || q.done) return;
  var n = -1; for (var j = q.i + 1; j < q.list.length; j++) if (!q.res[j]) { n = j; break; }
  if (n < 0) for (j = 0; j < q.i; j++) if (!q.res[j]) { n = j; break; }
  if (n < 0) { q.done = true; render(); return; }
  q.i = n; render();
}
function qDecide(kind, fn) { var q = S.queue, it = q.list[q.i], T = getT(q.tableId); q.snap[q.i] = snapRow(T, it.r); fn(); q.res[q.i] = kind; render(); setTimeout(nextQ, 260); }
function queueKey(e) {
  if (S.queue.done) return false;
  var T = getT(S.queue.tableId), it = S.queue.list[S.queue.i], cell = T.cells[it.r][it.c], k = e.key.toLowerCase();
  if (k === 'j') { ACT.qStep({ dataset: { arg: 1 } }); return true; }
  if (k === 'k') { ACT.qStep({ dataset: { arg: -1 } }); return true; }
  if (k === 'v' && cell.state === 'tc' && !cell.two) { ACT.verify(); return true; }
  if (k === 'e' && cell.state === 'tc' && it.c !== 'pb') { ACT.edit(); return true; }
  return false;
}
function gridKey(e) {
  var T = curT(); var r = +e.target.dataset.r, c = e.target.dataset.c, ids = rowOrder(T), cols = visibleCols(T);
  var ri = ids.indexOf(r), ci = cols.indexOf(c);
  if (e.key === 'ArrowRight') ci = Math.min(cols.length - 1, ci + 1); else if (e.key === 'ArrowLeft') ci = Math.max(0, ci - 1);
  else if (e.key === 'ArrowDown') ri = Math.min(ids.length - 1, ri + 1); else if (e.key === 'ArrowUp') ri = Math.max(0, ri - 1);
  else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ACT.cell(e.target); return; } else return;
  e.preventDefault();
  var nx = $('td.cell[data-r="' + ids[ri] + '"][data-c="' + cols[ci] + '"]');
  if (nx) { $$('td.cell[tabindex="0"]').forEach(function (t) { t.tabIndex = -1; }); nx.tabIndex = 0; nx.focus(); }
}
function srcPid(T, id, key) {
  var row = T.cells[id] || {}, cell = row[key];
  if (S.doc && S.doc.pid && S.doc.r === id && S.doc.c === key) return S.doc.pid;
  if (cell && cell.src) return cell.src.pid;
  if (cell && cell.refs && cell.refs.length) return cell.refs[0].pid;
  if (key === 'dead') return (row.notice && row.notice.src && row.notice.src.pid) || (row.ren && row.ren.src && row.ren.src.pid) || null;
  if (key === 'pb') { var pq = PB(T, id), rx = pq.pid ? ruleFor(DOCS[id], pq.pid, pq.why) : null; return rx && rx.src ? rx.src.pid : null; }
  return null;
}
/* opening a document collapses the chat (the navigation collapses by itself); closing it puts both back */
function openDocAt(id, key, pid) { var T = curT(), v = V(T), d0 = S.doc; if (S.panel && v.panelPrevMin != null && !v.full) { v.chatMin = v.panelPrevMin; v.panelPrevMin = null; } var keepMin = d0 ? d0.prevMin : v.chatMin; S.panel = false; S.pop = false; S.doc = { r: id, c: key, pid: pid || null, zoom: d0 ? d0.zoom : 1, ansW: d0 ? d0.ansW : 360, ansManual: d0 ? d0.ansManual : false, jump: true, prevMin: keepMin, railOpen: d0 ? d0.railOpen : false, more: d0 ? d0.more : null }; S.sel = { r: id, c: key }; render(); }
function selIds(T) { var v = V(T); return Object.keys(v.rowsSel).filter(function (id) { return v.rowsSel[id]; }).map(Number); }
function cellCtx() { var T = curT(); var it = S.queue && !S.queue.done ? S.queue.list[S.queue.i] : S.sel; return { T: T, id: it.r, key: it.c, cell: T.cells[it.r][it.c] }; }

CHANGE.grpSet = function (el) { var v = V(); v.group = el.value || null; v.collapsed = {}; render(); };
ACTS({
  chatMin: function () { var T = curT(), v = V(T); if (S.doc) S.doc.fs = false; if (v.chatMin && v.full) { v.full = false; v.prevMin = null; } v.chatMin = !v.chatMin; render(); },
  docPick: function (el) { openDocAt(+el.dataset.arg, S.doc.c); },
  full: function () { var T = curT(); setFull(T, !V(T).full); render(); },
  closeTable: function () { S.panel = false; S.pop = false; S.sel = null; S.doc = null; if (S.page === 'table' || (getC(S.chatId) || {}).shared) { S.page = 'home'; S.tableId = null; S.tableOpen = false; render(); return; } var C = getC(S.chatId); if (C) C._wasOpen = false; S.tableOpen = false; render(); },
  filter: function (el) { var v = V(), k = el.dataset.arg; v.filter = v.filter === k ? null : k; v.sort = null; render(); },
  clearFilters: function () { var v = V(); v.filter = null; v.colFilter = {}; v.assignedMe = false; v.adv = null; render(); },
  filterMenu: function (el) {
    var T = curT(), v = V(T), mode = modeOf(T), items = [{ head: 'Show rows with' }];
    if (mode !== 'view') items.push({ t: 'Needs review cells', act: 'filter', arg: 'nr', check: v.filter === 'nr', keep: 1 }, { t: 'Flagged cells', act: 'filter', arg: 'fl', check: v.filter === 'fl' }, { t: 'Not yet verified cells', act: 'filter', arg: 'nyv', check: v.filter === 'nyv' }, { t: 'Not in contract cells', act: 'filter', arg: 'nic', check: v.filter === 'nic' });
    if (T.cols.indexOf('pb') >= 0) items.push({ t: 'Outside playbook', act: 'filter', arg: 'out', check: v.filter === 'out' }, { t: 'Exceptions', sub: String(Object.keys(T.exceptions).length), act: 'filter', arg: 'exc', check: v.filter === 'exc' });
    if (mode !== 'view') items.push('-', { t: 'Assigned to me', sub: String(Object.keys(T.assigned).filter(function (id) { return T.assigned[id].who === S.viewer; }).length), act: 'assignedMe', check: v.assignedMe });
    items.push('-', { t: 'Filter a column…', act: 'stubColFilter', icon: 'filter' });
    if (v.filter || v.assignedMe || Object.keys(v.colFilter).some(function (c) { return v.colFilter[c] && v.colFilter[c].length; })) items.push({ t: 'Clear all filters', act: 'clearFilters', icon: 'x' });
    openMenu(el, items, 'filter', null, { w: 260 });
  },
  stubColFilter: function () { toast('Open any column’s menu and choose Filter.'); },
  assignedMe: function () { var v = V(); v.assignedMe = !v.assignedMe; render(); },
  moreMenu: function (el) {
    var T = curT(), v = V(T), hid = Object.keys(v.hidden).filter(function (k) { return v.hidden[k]; }).length, mode = modeOf(T);
    var items = [{ t: 'Group', sub: v.group ? GLABEL[v.group] : '', act: 'groupFromMore', icon: 'table' }];
    if (mode === 'owner') items.push({ t: 'Assign rows', act: 'assignMenu', arg: 'all', icon: 'userPlus' });
    if (hid) items.push({ t: 'Show hidden columns', sub: String(hid), act: 'showCols', icon: 'eyeOff' });
    if (v.sort) items.push({ t: 'Clear sort', act: 'clearSort', icon: 'sortA' });
    openMenu(el, items, 'more', null, { w: 260 });
  },
  wrap: function () { var v = V(); v.wrap = !v.wrap; render(); },
  wrapSet: function (el) { var v = V(); v.wrap = el.dataset.arg === '1'; render(); },
  labels: function () { var v = V(); v.labels = !v.labels; render(); },
  group: function (el) { var v = V(), g = el.dataset.arg; v.group = v.group === g ? null : g; v.collapsed = {}; render(); },
  groupMenu: function (el) {
    openMenu(el, function () {
      var v = V();
      return '<div class="gm" role="dialog" aria-label="Group rows"><div class="gm-h">Group rows by</div><div class="gm-r"><span class="gm-s"><select aria-label="Group by" data-change="grpSet">' + (v.group ? '' : '<option value="" selected>Choose…</option>') + ['cp', 't', 's'].map(function (k) { return '<option value="' + k + '"' + (v.group === k ? ' selected' : '') + '>' + GLABEL[k] + '</option>'; }).join('') + '</select></span>'
        + (v.group ? '<button class="ib gm-x" data-act="grpClear" aria-label="Remove grouping" data-tip="Remove">' + I('x', 'ico-14') + '</button>' : '<span class="gm-x"></span>') + '</div>'
        + '<div class="gm-sep"></div><div class="gm-f"><span></span><button class="gm-clear" data-act="grpClear"' + (v.group ? '' : ' disabled') + '>Clear</button></div></div>';
    }, 'group', null, { w: 300, h: 150, cls: 'gmm', noFocus: true });
  },
  groupFromMore: function () { S.menu = null; render(); var b = $('.tbar [data-act=moreMenu]'); if (b) ACT.groupMenu(b); },
  grpClear: function () { var v = V(); v.group = null; v.collapsed = {}; S.menu = null; render(); },
  toggleGroup: function (el) { var v = V(), g = el.dataset.arg; v.collapsed[g] = !v.collapsed[g]; render(); },
  showCols: function () { V().hidden = {}; render(); },
  showCol: function (el) { V().hidden[el.dataset.arg] = false; render(); },
  hiddenMenu: function (el) {
    var T = curT(), v = V(T), hid = T.cols.filter(function (c) { return c !== 'pb' && v.hidden[c]; });
    var items = hid.map(function (c) { return { t: colName(T, c), icon: 'eye', act: 'showCol', arg: c }; });
    if (hid.length > 1) items.push('-', { t: 'Show all', icon: 'eye', act: 'showCols' });
    openMenu(el, items, 'hid', null, { w: 240 });
  },
  clearSort: function () { V().sort = null; render(); },
  renameTable: function () { var T = curT(); modal('rename', { name: T.name }); },
  colSort: function (el) { var v = V(), k = el.dataset.arg, s0 = v.sort; v.sort = !s0 || s0.c !== k ? { c: k, dir: 1 } : s0.dir > 0 ? { c: k, dir: -1 } : null; render(); },
  colSortDir: function (el) { var a = el.dataset.arg.split(':'); S.menu = null; V().sort = { c: a[0], dir: +a[1] }; render(); },
  colMenu: function (el) {
    var T = curT(), k = el.dataset.arg, d = colDef(T, k), mode = modeOf(T), owner = mode === 'owner';
    var so = V(T).sort, items = [];
    if (owner && !d.calc && !d.playbook) items.push({ t: 'Edit column', icon: 'pencil', act: 'editQuestion', arg: k });
    if (items.length) items.push('-');
    items.push({ t: 'Sort ascending', icon: 'arrowUp', act: 'colSortDir', arg: k + ':1' }, { t: 'Sort descending', icon: 'arrowDown', act: 'colSortDir', arg: k + ':-1' });
    if (so && so.c === k) items.push({ t: 'Clear sort', icon: 'x', act: 'clearSort' });
    items.push({ t: 'Filter', icon: 'filter', act: 'colFilterHere', arg: k, sub: (V(T).adv && V(T).adv.items || []).some(function (x) { return x.f === 'c:' + k; }) ? 'On' : '' });
    var nh = T.cols.filter(function (c) { return c !== 'pb' && V(T).hidden[c]; }).length;
    if (nh) items.push({ t: 'Show hidden columns', sub: String(nh), icon: 'eye', act: 'showCols' });
    /* hiding and removing take the column out of view, so they sit together under the divider */
    items.push('-', { t: 'Hide', icon: 'eyeOff', act: 'hideCol', arg: k });
    if (owner && k !== 'pb') items.push({ t: 'Remove', icon: 'trash', act: 'removeCol', arg: k, danger: true });
    openMenu(el, items, 'col', k, { w: 240 });
  },
  colFilterMenu: function (el) {
    var T = curT(), k = el.dataset.arg, v = V(T), vals = {};
    liveDocs(T).forEach(function (id) { if (T.cells[id] && T.cells[id][k]) { var t = cellText(T, id, k); vals[t] = (vals[t] || 0) + 1; } });
    var list = Object.keys(vals).sort(function (a, b) { return vals[b] - vals[a]; }).slice(0, 14), cur = v.colFilter[k] || [];
    var anchor = $('.thb[data-arg="' + k + '"]') || el;
    openMenu(anchor, function () {
      return '<div class="mh">Show ' + esc(colName(T, k)) + '</div>' + list.map(function (t) { var on = cur.indexOf(t) >= 0; return '<button class="mi" role="menuitemcheckbox" aria-checked="' + on + '" data-act="colFilterToggle" data-arg="' + esc(k + '|' + t) + '" data-keep-menu="1"><span class="chk" style="opacity:1;margin:0" aria-hidden="true">' + (on ? I('check', 'ico-12') : '') + '</span><span class="mt">' + esc(t) + '</span><span class="sub">' + vals[t] + '</span></button>'; }).join('')
        + '<div class="msep"></div><button class="mi" data-act="colFilterClear" data-arg="' + k + '">' + I('x') + '<span class="mt">Clear</span></button>';
    }, 'colf', k, { w: 280, h: list.length * 36 + 90 });
  },
  colFilterToggle: function (el) { var T = curT(), a = el.dataset.arg.split('|'), k = a[0], t = a.slice(1).join('|'), v = V(T); var cur = v.colFilter[k] || (v.colFilter[k] = []); var i = cur.indexOf(t); if (i >= 0) cur.splice(i, 1); else cur.push(t); var m = S.menu; render(); S.menu = m; $('#over').innerHTML = renderOver(); },
  colFilterClear: function (el) { V().colFilter[el.dataset.arg] = []; S.menu = null; render(); },
  sort: function (el) { var a = el.dataset.arg.split('|'); V().sort = { c: a[0], dir: +a[1] }; render(); },
  hideCol: function (el) { var k = el.dataset.arg, T = curT(); V(T).hidden[k] = true; if (S.sel && S.sel.c === k) { S.sel = null; S.panel = false; S.pop = false; } toast('Column hidden. Show it again from the toolbar.', function () { V(T).hidden[k] = false; }); },
  removeCol: function (el) {
    var T = curT(), k = el.dataset.arg, name = colName(T, k);
    var dep = depOf(T, k);
    confirmBox('Remove ' + name + '?', 'This removes the column and its ' + liveDocs(T).length + ' answers from this table, verified ones included. The contracts are not changed.', 'Remove column', function () {
      var i = T.cols.indexOf(k); T.cols.splice(i, 1); if (S.sel && S.sel.c === k) { S.sel = null; S.panel = false; S.pop = false; }
      var back = dep ? clearDead(T, k) : null;
      toast(name + ' removed' + (dep ? ', and ' + colName(T, dep) + ' cleared' : ''), function () { T.cols.splice(i, 0, k); if (back) back(); });
    }, dep ? colName(T, dep) + ' is worked out from this column. It will be cleared too.' : '');
  },
  rerunCol: function (el) {
    var T = curT(), k = el.dataset.arg, force = !!el.dataset.force; T._changed = 0; T._cleared = 0;
    var ids = liveDocs(T).filter(function (id) { return T.cells[id]; });
    T.colRun = { keys: [k], ids: ids, p: 0, rerun: true, force: force, done: function () { var n = T._changed || 0; if (force) { var m = T._cleared || 0; toast('Re-ran ' + colName(T, k) + '. ' + (m ? m + ' verified answer' + (m === 1 ? ' was' : 's were') + ' replaced and need' + (m === 1 ? 's' : '') + ' checking again.' : 'There were no verified answers to replace.')); return; } toast('Re-ran ' + colName(T, k) + '. Verified answers were kept' + (n ? '; ' + n + (n === 1 ? ' now reads' : ' now read') + ' differently. Open ' + (n === 1 ? 'it' : 'them') + ' to choose.' : ', and none changed.')); } };
    tick(); render();
  },
  rowMenu: function (el) { var T = curT(), id = +el.dataset.arg, owner = modeOf(T) === 'owner'; openMenu(el, [{ t: 'Open document', icon: 'ext', act: 'rowDoc', arg: id }, { t: 'Assign', icon: 'userPlus', act: 'assignMenu', arg: String(id) }].concat(owner ? [{ t: 'Re-run row', icon: 'refresh', act: 'rerunRow', arg: id }, '-', { t: 'Remove from table', icon: 'trash', act: 'removeRow', arg: id, danger: true }] : []), 'row', id); },
  pbChip: function (el) { var id = +el.dataset.arg; S.sel = { r: id, c: 'pb' }; S.pop = false; S.panel = true; S.editing = false; render(); },
  openSel: function () { var T = curT(), v = V(T), id = rowOrder(T).filter(function (x) { return v.rowsSel[x]; })[0]; if (id != null) openDocAt(id, T.cols[0]); },
  rowDoc: function (el) { openDocAt(+el.dataset.arg, curT().cols[0]); },
  rerunOne: function () {
    var T = curT(), id = S.sel.r, k = S.sel.c, was = T.cells[id][k], before = was.ans; T._changed = 0;
    T.cells[id][k] = rerunCell(T, id, k); recalcDead(T, id); var x = T.cells[id][k];
    toast(x.newer ? 'Re-ran it. Clavia now reads ' + x.newer + '; the verified answer stays until you choose.' : x.ans !== before ? 'Re-ran it. Clavia now reads ' + (x.ans || 'Not in contract') + '.' : 'Re-ran it. Same answer.');
    if (S.pop) placePop();
  },
  rerunRow: function (el) { var T = curT(), id = +el.dataset.arg; T._changed = 0; T.cols.forEach(function (k) { T.cells[id][k] = rerunCell(T, id, k); }); recalcDead(T, id); toast('Re-ran ' + DOCS[id].n + '. Verified answers were kept.'); },
  removeRow: function (el) { var T = curT(), id = +el.dataset.arg; confirmBox('Remove this contract from the table?', DOCS[id].n + ' and its ' + T.cols.length + ' answers leave this table. The contract stays in Vault.', 'Remove', function () { T.removed[id] = true; if (S.sel && S.sel.r === id) { S.sel = null; S.panel = false; S.pop = false; } toast('Removed from the table.', function () { delete T.removed[id]; }); }); },
  selRow: function (el, e) {
    var T = curT(), v = V(T), id = +el.dataset.arg, on = !v.rowsSel[id];
    if (e && e.shiftKey && v.lastSel != null) { var ids = rowOrder(T), a = ids.indexOf(v.lastSel), b = ids.indexOf(id); if (a >= 0 && b >= 0) { on = !!v.rowsSel[v.lastSel]; ids.slice(Math.min(a, b), Math.max(a, b) + 1).forEach(function (x) { if (on) v.rowsSel[x] = true; else delete v.rowsSel[x]; }); render(); return; } }
    if (on) v.rowsSel[id] = true; else delete v.rowsSel[id]; v.lastSel = id; render();
  },
  selAll: function () { var T = curT(), v = V(T), ids = rowOrder(T), all = ids.every(function (id) { return v.rowsSel[id]; }); v.rowsSel = {}; if (!all) ids.forEach(function (id) { v.rowsSel[id] = true; }); render(); },
  clearSel: function () { V().rowsSel = {}; render(); },
  /* Run all: every row read again for every column; verified answers are kept */
  runAll: function () { var T = curT(); if (!T.cols.length || T.run.active || T.colRun) return; var ids = liveDocs(T).filter(function (id) { return T.cells[id]; }); ids.forEach(function (id) { T.cols.forEach(function (k) { T.cells[id][k] = rerunCell(T, id, k); }); recalcDead(T, id); }); render(); toast('Re-ran all ' + ids.length + ' rows. Verified answers were kept.'); },
  useNewer: function () { var T = curT(), c = T.cells[S.sel.r][S.sel.c], was = c.ans; c.hist.push({ who: PEOPLE[S.viewer].name, what: 'used the new reading “' + c.newer + '” instead of “' + was + '”', when: clock() }); c.prevAns = was; c.ans = c.newer; if (c.newerSrc) c.src = c.newerSrc; c.state = 'nyv'; c.by = null; delete c.newer; delete c.newerSrc; recalcDead(T, S.sel.r); render(); toast('Now showing ' + c.ans + '. Verify it when you have checked the clause', { undo: function () { c.newer = c.ans; c.ans = was; c.state = 'v'; render(); } }); },
  keepOld: function () { var T = curT(), c = T.cells[S.sel.r][S.sel.c], nw = c.newer; c.hist.push({ who: PEOPLE[S.viewer].name, what: 'kept the verified answer “' + c.ans + '” over the new reading “' + nw + '”', when: clock() }); delete c.newer; delete c.newerSrc; render(); toast('Kept ' + c.ans); },
  rerunRows: function () { var T = curT(), ids = selIds(T); ids.forEach(function (id) { T.cols.forEach(function (k) { T.cells[id][k] = rerunCell(T, id, k); }); recalcDead(T, id); }); toast('Re-ran ' + pl(ids.length, 'row') + '. Verified answers were kept.'); },
  removeRows: function () { var T = curT(), ids = selIds(T); confirmBox('Remove ' + (ids.length === 1 ? 'this document' : pl(ids.length, 'document')) + ' from the table?', 'Their answers leave this table. The contracts stay in Vault.', 'Remove', function () { ids.forEach(function (i) { T.removed[i] = true; }); V(T).rowsSel = {}; toast(pl(ids.length, 'document') + ' removed.', function () { ids.forEach(function (i) { delete T.removed[i]; }); }); }); },
  downloadRows: function () { var T = curT(), ids = selIds(T); if (!ids.length) return; toast(ids.length === 1 ? DOCS[ids[0]].file + ' is ready to download. Downloads are turned off in this prototype.' : ids.length + ' contracts are ready to download as one .zip file. Downloads are turned off in this prototype.'); },
  cell: function (el) {
    var T = curT(), id = +el.dataset.r, k = el.dataset.c;
    if (!T.cells[id] || (T.colRun && T.colRun.keys.indexOf(k) >= 0 && T.colRun.ids.indexOf(id) >= T.colRun.p)) { toast('Still reading this contract.'); return; }
    if (S.pop && S.sel && S.sel.r === id && S.sel.c === k) { S.pop = false; render(); return; }
    S.sel = { r: id, c: k }; S.pop = true; S.panel = false; S.editing = false;
    S.focus = 'td.cell[data-r="' + id + '"][data-c="' + k + '"]'; render();
  },
  closePop: function () { S.pop = false; S.editing = false; render(); },
  copyAns: function () { var x = cellCtx(), t = x.cell.ans || ''; var fail = function () { toast('Couldn’t copy. Your browser blocked it.'); }; try { navigator.clipboard.writeText(t).then(function () { toast('Answer copied'); }, fail); } catch (e) { fail(); } },
  details: function () { var T = curT(), v = V(T); S.pop = false; if (!S.panel && S.page === 'chat' && !v.full) { v.panelPrevMin = v.chatMin; v.chatMin = true; } S.panel = true; S.editing = false; render(); },
  closePanel: function () { var s = S.sel, v = V(); if (v.panelPrevMin != null && !v.full && !S.doc) { v.chatMin = v.panelPrevMin; v.panelPrevMin = null; } S.panel = false; S.pop = false; S.editing = false; if (s) S.focus = 'td.cell[data-r="' + s.r + '"][data-c="' + s.c + '"]'; render(); },
  stepCell: function (el) { var T = curT(), ids = rowOrder(T), i = ids.indexOf(S.sel.r) + (+el.dataset.arg); if (i < 0 || i >= ids.length) return; S.sel = { r: ids[i], c: S.sel.c }; S.editing = false; S.flash = S.sel; render(); },
  goCell: function (el) { S.sel = { r: S.sel.r, c: el.dataset.arg }; S.flash = S.sel; render(); },
  verify: function () { var x = cellCtx(); if (S.queue && !S.queue.done) { qDecide('v', function () { doVerify(x.T, x.id, x.key); }); return; } withUndo(x.T, x.id, 'Verified.', function () { return doVerify(x.T, x.id, x.key) ? 'Notice deadline is verified too, because both answers it’s worked out from are verified.' : ''; }); },
  unverify: function () { var x = cellCtx(); withUndo(x.T, x.id, 'Verification removed.', function () { x.cell.state = 'nyv'; x.cell.hist.push({ who: PEOPLE[S.viewer].name, what: 'removed the verification', when: clock() }); recalcDead(x.T, x.id); }); },
  quickVerify: function (el, e) { e.stopPropagation(); var T = curT(), id = S.doc.r, k = el.dataset.arg; withUndo(T, id, 'Verified.', function () { return doVerify(T, id, k) ? 'Notice deadline is verified too.' : ''; }); },
  choose: function (el) { var x = cellCtx(); var was = x.cell.ans; withUndo(x.T, x.id, 'Decision recorded: ' + el.dataset.arg + '.', function () { x.cell.ans = el.dataset.arg; x.cell.state = 'v'; x.cell.by = S.viewer; x.cell.on = NOW.label; x.cell.hist.push({ who: PEOPLE[S.viewer].name, what: 'chose “' + el.dataset.arg + '”' + (was ? ' instead of “' + was + '”' : ''), when: clock() }); }); },
  edit: function () { S.editing = true; S.focus = '#edit-ans'; render(); },
  cancelEdit: function () { S.editing = false; render(); },
  inlineSave: function (el) {
    var at = S.inline; if (!at) return; S.inline = null;
    var T = curT(), cell = T.cells[at.r][at.c], val = (el && el.value || '').trim();
    if (!val || val === cell.ans) { render(); return; }
    var ok = checkAns(T, at.c, val); if (!ok.ok) { toast(ok.msg); render(); return; } val = ok.val;
    S.sel = { r: at.r, c: at.c };
    withUndo(T, at.r, 'Answer changed.', function () { var was = cell.ans; cell.ans = val; editedWhy(cell, was); cell.edited = true; if (colDef(T, at.c).calc) cell.handset = true; cell.state = 'v'; cell.by = S.viewer; cell.on = NOW.label; cell.hist.push({ who: PEOPLE[S.viewer].name, what: 'changed it to ' + val + ' and verified it', val: val, from: was || null, when: clock() }); recalcDead(T, at.r); });
  },
  saveEdit: function () {
    var x = cellCtx(), val = $('#edit-ans').value.trim();
    if (!val || val === x.cell.ans) { S.editing = false; render(); return; }
    var ok = checkAns(x.T, x.key, val); if (!ok.ok) { toast(ok.msg); var i = $('#edit-ans'); if (i) { i.value = val; i.focus(); i.select(); } return; } val = ok.val; if (val === x.cell.ans) { S.editing = false; render(); return; }
    var fn = function () { var was = x.cell.ans; x.cell.ans = val; editedWhy(x.cell, was); x.cell.edited = true; if (colDef(x.T, x.key).calc) x.cell.handset = true; x.cell.state = 'v'; x.cell.by = S.viewer; x.cell.on = NOW.label; x.cell.hist.push({ who: PEOPLE[S.viewer].name, what: 'changed it to ' + val + ' and verified it', val: val, from: was || null, when: clock() }); recalcDead(x.T, x.id); };
    S.editing = false;
    if (S.queue && !S.queue.done) { qDecide('edit', fn); return; }
    withUndo(x.T, x.id, 'Answer changed.', fn);
  },
  markNic: function () {
    var x = cellCtx();
    var fn = function () { x.cell.state = 'nic'; x.cell.ans = null; x.cell.by = S.viewer; x.cell.on = NOW.label; x.cell.hist.push({ who: PEOPLE[S.viewer].name, what: 'marked it Not in contract', when: clock() }); if (x.key === 'notice') recalcDead(x.T, x.id); };
    if (S.queue && !S.queue.done) { qDecide('nic', fn); return; }
    withUndo(x.T, x.id, 'Marked Not in contract.', fn);
  },
  pickTwo: function (el) {
    var x = cellCtx(), o = x.cell.two[+el.dataset.arg];
    var fn = function () { x.cell.ans = o.ans; x.cell.src = o.src; x.cell.state = 'v'; x.cell.by = S.viewer; x.cell.on = NOW.label; x.cell.hist.push({ who: PEOPLE[S.viewer].name, what: 'chose ' + o.ans + ' from ' + o.src.cl + ', and verified it', when: clock() }); recalcDead(x.T, x.id); };
    if (S.queue && !S.queue.done) { qDecide('pick', fn); return; }
    withUndo(x.T, x.id, 'Answer chosen and verified.', fn);
  },
  comment: function () { var inp = $('#cm-in'), t = inp && inp.value.trim(); if (!t) return; inp.value = ''; var x = cellCtx(); x.cell.comments.push({ who: S.viewer, t: t, when: clock() }); x.cell.hist.push({ who: PEOPLE[S.viewer].name, what: 'commented', when: clock() }); S.focus = '#cm-in'; render(); },
  openDoc: function () { openDocAt(S.sel.r, S.sel.c); },
  openDocCell: function (el) { openDocAt(S.sel.r, el.dataset.arg); },
  openDocPid: function (el) { openDocAt(S.sel.r, S.sel.c, el.dataset.arg); },
  docStep: function (el) { var T = curT(), ids = rowOrder(T), i = ids.indexOf(S.doc.r) + (+el.dataset.arg); if (i < 0 || i >= ids.length) return; openDocAt(ids[i], S.doc.c); },
  docMore: function (el, e) { if (e) e.stopPropagation(); var c = el.dataset.arg, m = S.doc.more || (S.doc.more = {}), cur = m[c] != null ? m[c] : c === S.doc.c; m[c] = !cur; render(); },
  docEdit: function (el, e) { if (e) e.stopPropagation(); S.doc.c = el.dataset.arg; S.sel = { r: S.doc.r, c: S.doc.c }; S.editing = true; S.doc.jump = true; S.focus = '#edit-ans'; render(); },
  verifyRow: function () {
    var T = curT(), id = S.doc.r, mode = modeOf(T);
    var ks = visibleCols(T).filter(function (c) { var x = T.cells[id] && T.cells[id][c]; return x && x.state !== 'v' && x.state !== 'nic' && x.state !== 'ur' && !x.manual && !(x.two && x.state === 'tc') && !(c === 'pb' && PB(T, id).res === 'None'); });
    if (!ks.length || mode === 'view') return;
    var skipped = visibleCols(T).filter(function (c) { var x = T.cells[id] && T.cells[id][c]; return x && x.two && x.state === 'tc'; }).length;
    withUndo(T, id, ks.length + ' answer' + (ks.length === 1 ? '' : 's') + ' verified.' + (skipped ? ' One cell has two answers; pick one first.' : ''), function () { ks.forEach(function (c) { doVerify(T, id, c); }); return ''; });
  },
  docCell: function (el, e) { if (e && e.target && e.target.closest && e.target.closest('.dva-edit, .dva-more')) return; if (S.doc.more) delete S.doc.more[el.dataset.arg]; if (S.editing && S.sel && S.sel.c !== el.dataset.arg) S.editing = false; S.doc.c = el.dataset.arg; S.doc.page = null; S.doc.jump = true; S.sel = { r: S.doc.r, c: S.doc.c }; render(); },
  zoom: function (el) { S.doc.zoom = Math.max(.5, Math.min(1.6, Math.round(((S.doc.zoom || 1) + (+el.dataset.arg) * .1) * 20) / 20)); render(); },
  download: function () { toast(DOCS[S.doc.r].file + ' is ready to download. Downloads are turned off in this prototype.'); },
  docFull: function () { var d = S.doc, v = V(); if (!d.fs) { d.fsPrev = v.chatMin; v.chatMin = true; d.fs = true; } else { d.fs = false; if (!v.full) v.chatMin = !!d.fsPrev; } render(); },
  closeDoc: function () { var d = S.doc; S.doc = null; if (curT() && d.prevMin != null) V().chatMin = V().full ? true : d.prevMin; if (S.queue && !S.queue.done) { render(); return; } S.sel = { r: d.r, c: d.c }; S.flash = S.sel; render(); },
  queue: function () { var T = curT(); S.queue = buildQueue(T); S.panel = false; S.pop = false; S.editing = false; render(); },
  exitQueue: function () { S.queue = null; S.editing = false; render(); },
  toggleHint: function () { S.hint = !S.hint; render(); },
  qStep: function (el) { var q = S.queue, n = q.i + (+el.dataset.arg); S.editing = false; if (n >= q.list.length) { q.done = true; render(); return; } q.i = Math.max(0, n); render(); },
  qSkip: function () { var q = S.queue; q.res[q.i] = 'skip'; nextQ(); },
  undoQ: function () { var q = S.queue, it = q.list[q.i], T = getT(q.tableId); if (q.snap[q.i]) { T.cells[it.r] = q.snap[q.i]; delete q.res[q.i]; } render(); },
  queueDoc: function () { var it = S.queue.list[S.queue.i]; openDocAt(it.r, it.c); },
  doneBack: function () { S.queue = null; V().filter = null; render(); },
  doneShow: function () { S.queue = null; V().filter = 'tc'; render(); },
  betterCopy: function (el) { var T = curT(), id = +el.dataset.arg, d = DOCS[id]; modal('betterCopy', { id: id }); },
  openPlaybook: function (el) { S.pbBack = { page: S.page, chatId: S.chatId, tableId: S.tableId }; S.page = 'playbook'; S.pbId = el.dataset.arg; S.panel = false; S.pop = false; render(); }
});
CHANGE.page = function (el) { S.doc.page = +el.value; var pg = $('#pg-' + S.doc.page); if (pg) pg.scrollIntoView({ block: 'start' }); };
/* the page picker follows the page you are reading as you scroll */
document.addEventListener('scroll', function (e) {
  var dv = e.target; if (!dv.classList || !dv.classList.contains('dv-doc') || !S.doc) return;
  var top = dv.getBoundingClientRect().top + dv.clientHeight * 0.3, cur = null;
  dv.querySelectorAll('[id^="pg-"]').forEach(function (pg) { if (pg.getBoundingClientRect().top <= top) cur = pg; });
  if (!cur) cur = dv.querySelector('[id^="pg-"]'); if (!cur) return;
  var n = +cur.id.slice(3), sel = $('#pgsel'); S.doc.page = n; if (sel && +sel.value !== n) sel.value = String(n);
}, true);

CHANGE.pbRow = function (el) {
  var T = curT(), id = S.sel.r; T.pbRow[id] = el.value;
  T._changed = 0; T.cells[id].pb = rerunCell(T, id, 'pb');
  T.cells[id].pb.hist.push({ who: PEOPLE[S.viewer].name, what: el.value ? 'checked it against ' + pbName(el.value) : 'stopped checking it against a playbook', when: clock() });
  render(); toast(el.value ? 'Checked against ' + pbName(el.value) + '.' : 'Not checked.');
};

/* full screen collapses only the chat, to its rail, and gives it back on exit;
   the navigation is never touched */
function setFull(T, on) {
  var v = V(T); if (!!v.full === on) return;
  if (on) { v.prevMin = v.chatMin; v.chatMin = true; v.full = true; }
  else { v.full = false; if (!S.doc) v.chatMin = v.prevMin == null ? false : v.prevMin; v.prevMin = null; }
}

/* Every pane can be resized, each down to a minimum that keeps it readable:
   chat at least 360px; table at least 480px (the document view at least 728px, so the page
   and its answers both fit); answer panel 320 to 640px; document answers 280 to 640px.
   With a document or an answer panel open, the chat comes back at its minimum, and a
   width you drag there is remembered separately from the everyday one. */
S.chatW = S.chatW || { base: null, focus: null };
var MIN_CHAT = 360, MIN_TABLE = 480, MIN_DOC = 728, MIN_SP = 320, MAX_SP = 640;
function chatMax(sp) { var W = sp.getBoundingClientRect().width - 16 - 8; return W - (sp.classList.contains('doc') ? MIN_DOC : MIN_TABLE); }
function setChatW(sp, w) { w = Math.round(Math.max(MIN_CHAT, Math.min(w, chatMax(sp)))); S.chatW[sp.classList.contains('focus') ? 'focus' : 'base'] = w; sp.style.setProperty('--chat-w', w + 'px'); if (typeof fitPapers === 'function') fitPapers(); }
function dragX(e, move) {
  e.preventDefault(); document.body.classList.add('resizing');
  var mv = function (ev) { move(ev.clientX); };
  var up = function () { document.body.classList.remove('resizing'); removeEventListener('pointermove', mv); removeEventListener('pointerup', up); };
  addEventListener('pointermove', mv); addEventListener('pointerup', up);
}
document.addEventListener('pointerdown', function (e) {
  if (!e.target.closest) return;
  var bar = e.target.closest('[data-splitbar]');
  if (bar) { var sp = bar.parentNode, left = sp.getBoundingClientRect().left + 8; dragX(e, function (x) { setChatW(sp, x - left); }); return; }
  var dv = e.target.closest('[data-drag="sp"]');
  if (dv) { var tpw = dv.parentNode; dragX(e, function (x) { var r = tpw.getBoundingClientRect(), w = Math.round(Math.max(MIN_SP, Math.min(MAX_SP, r.right - x, r.width - MIN_TABLE - 8))); S.spW = w; tpw.style.setProperty('--sp-w', w + 'px'); }); }
});
document.addEventListener('keydown', function (e) {
  if (!e.target.matches) return;
  if (e.target.matches('[data-splitbar]') && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { e.preventDefault(); var sp = e.target.parentNode, cur = sp.querySelector('.chat').getBoundingClientRect().width; setChatW(sp, cur + (e.key === 'ArrowRight' ? 24 : -24)); }
  if (e.target.matches('[data-drag="sp"]') && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { e.preventDefault(); var tpw = e.target.parentNode, w0 = S.spW || tpw.querySelector('.sp').getBoundingClientRect().width; S.spW = Math.max(MIN_SP, Math.min(MAX_SP, w0 + (e.key === 'ArrowLeft' ? 24 : -24))); tpw.style.setProperty('--sp-w', S.spW + 'px'); }
});

/* why an answer is To check, minus the low-confidence line: the confidence figure beside it already says that */
function shownWhy(T, r, key) { var w = tcWhy(T, r, key); return w === 'Confidence is below High.' ? '' : w; }
/* the folded chat comes back from one icon at the start of the work area's title row */
function chatShow(T) { return S.page === 'chat' && S.tableOpen && V(T).chatMin ? '<button class="ib chat-show" data-act="chatMin" aria-label="Show chat" data-tip="Show chat">' + I('msg') + '</button>' : ''; }
/* the table behind an open document is context only; documents change with this stepper */
function docStep(T) {
  return ''; /* switching documents from the document view is not allowed */
  var ids = rowOrder(T), i = ids.indexOf(S.doc.r); if (i < 0 || ids.length < 2) return '';
  return '<span class="dv-step"><button class="ib" data-act="docStep" data-arg="-1"' + (i ? '' : ' disabled') + ' aria-label="Previous document" data-tip="Previous document">' + I('chevL', 'ico-14') + '</button><span class="dv-pos">' + (i + 1) + ' of ' + ids.length + '</span><button class="ib" data-act="docStep" data-arg="1"' + (i < ids.length - 1 ? '' : ' disabled') + ' aria-label="Next document" data-tip="Next document">' + I('chevR', 'ico-14') + '</button></span>';
}
ACTS({ docStep: function (el) { var T = curT(), ids = rowOrder(T), i = ids.indexOf(S.doc.r) + (+el.dataset.arg); if (ids[i] != null) openDocAt(ids[i], S.doc.c); } });
document.addEventListener('pointerdown', function (e) {
  var dv = e.target.closest && e.target.closest('[data-drag="dvt"]'); if (!dv) return;
  var dva = dv.parentNode; dragX(e, function (x) { var w = Math.round(Math.max(220, Math.min(480, x - dva.getBoundingClientRect().left))); S.nameW = w; dva.style.setProperty('--name-w', w + 'px'); });
});

/* the outline icon for a column's answer type, shown before its name in the header */
var TYPE_ICO = { 'Free text': 'tyText', 'Date': 'calendar', 'Number': 'tyNum', 'Money': 'tyMoney', 'Pick list': 'tyPick', 'Clause text': 'tyClause', 'Calculated': 'tyCalc' };
function colTypeIco(d) { var t = d && (d.calc ? 'Calculated' : d.type), k = TYPE_ICO[t]; return k ? '<span class="cti" data-tip="' + esc(t) + '" aria-hidden="true">' + I(k, 'ico-14') + '</span>' : ''; }
