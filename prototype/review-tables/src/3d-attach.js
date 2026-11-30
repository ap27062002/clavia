/* ================================================================
   Documents come in through the + menu, as in Ask Unify:
   · Upload files opens your computer's own file dialog
   · SharePoint opens a SharePoint file browser
   · Vault opens the Vault table
   (the table toolbar's Add files names only the source; the chat's + keeps “Add …”, 19 Nov)
   What you pick waits in the composer as attachments. Send, with or
   without a question, and Clavia makes the review table from them.
 ================================================================ */
S.att = S.att || {};
var VAULT_IC = '<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="12" cy="12" r="3.2"/><path d="M12 8.8V7M12 17v-1.2M15.2 12H17M7 12h1.8"/>';
var FILE_IC = '<path d="M14.5 2.5H7A2.5 2.5 0 0 0 4.5 5v14A2.5 2.5 0 0 0 7 21.5h10a2.5 2.5 0 0 0 2.5-2.5V7.5z"/><path d="M14 2.5V8h5.5M8.5 13h7M8.5 17h5"/>';
var GD_LOGO = '<svg class="pm-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.6 3h6.8l6.9 11.9h-6.8z" fill="#FFBA00"/><path d="M8.6 3 1.7 14.9l3.4 5.9 6.9-11.9z" fill="#0F9D58"/><path d="M5.1 20.8 8.5 14.9h13.8l-3.4 5.9z" fill="#4285F4"/></svg>';
function srcIcon(src) { if (src === 'gd') return GD_LOGO.replace('pm-ic', 'att-svg'); return src === 'sp' ? MS_LOGO.replace('pm-ic', 'att-svg') : '<svg class="att-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (src === 'vault' ? VAULT_IC : FILE_IC) + '</svg>'; }
function attLabel(g) {
  var n = g.ids.length, d = DOCS[g.ids[0]];
  var name = g.label || (n === 1 ? (d.file || d.n) : n.toLocaleString('en-GB') + ' documents');
  var ext = n === 1 && /\.([a-z0-9]+)$/i.test(d.file || '') ? (d.file.match(/\.([a-z0-9]+)$/i)[1]).toUpperCase() : 'PDF';
  return { name: name, meta: g.src === 'vault' ? 'From Vault' : g.src === 'sp' ? 'From SharePoint' : g.src === 'gd' ? 'From Google Drive' : n === 1 ? ext : 'Uploaded files' };
}
/* Files in a message (approved 10 Nov): up to 10 files get a card each; 11 or more get one card per source, showing the source's icon.
   Every card is 200 × 48, the size of Clavia's attachment card. In the composer they can be removed and scroll
   sideways in one row; in your sent message they are a record and wrap. */
var ATT_MAX = 10;
function attSrcName(src) { return src === 'vault' ? 'Vault' : src === 'sp' ? 'SharePoint' : src === 'gd' ? 'Google Drive' : 'Uploaded'; }
function attDocs(groups) {
  var out = [], seen = {};
  groups.forEach(function (g) { g.ids.forEach(function (id) { if (!seen[id]) { seen[id] = 1; out.push({ id: id, src: g.src }); } }); });
  return out;
}
function attBadge(src) { return src === 'vault' || src === 'sp' || src === 'gd' ? '<span class="att-bdg">' + srcIcon(src) + '</span>' : ''; }
function attFileName(id) { var d = DOCS[id]; return d.file || d.n; }
function attCard(ic, name, meta, x, open) {
  return '<div class="att' + (open ? ' att-grp' : '') + '"' + (open ? ' title="' + esc(name) + ' from ' + esc(meta) + '"' : ' title="' + esc(name) + '"') + '>'
    + (open ? '<button type="button" class="att-open" ' + open + '><span class="att-ic">' + ic + '</span><span class="att-t"><b>' + esc(name) + '</b><span>' + esc(meta) + '</span></span></button>'
      : '<span class="att-ic">' + ic + '</span><span class="att-t"><b>' + esc(name) + '</b><span>' + esc(meta) + '</span></span>')
    + x + '</div>';
}
function attChips(groups, kind) {
  var docs = attDocs(groups), h;
  var xb = function (attr, label) { return kind ? '<button type="button" class="att-x" data-act="attDel" data-kind="' + kind + '" ' + attr + ' aria-label="Remove ' + esc(label) + '">' + I('x', 'ico-12') + '</button>' : ''; };
  if (docs.length <= ATT_MAX) {
    h = docs.map(function (x) {
      var nm = attFileName(x.id), m = /\.([a-z0-9]+)$/i.exec(DOCS[x.id].file || ''), ext = m ? m[1].toUpperCase() : 'PDF';
      return attCard(srcIcon('upload') + attBadge(x.src), nm, ext + ' · ' + attSrcName(x.src), xb('data-id="' + x.id + '"', nm));
    }).join('');
  } else {
    var by = {}, order = [];
    docs.forEach(function (x) { if (!by[x.src]) { by[x.src] = 0; order.push(x.src); } by[x.src]++; });
    h = order.map(function (src) {
      var n = by[src], nm = nf(n) + ' file' + (n === 1 ? '' : 's');
      return attCard(srcIcon(src), nm, attSrcName(src),
        xb('data-src="' + src + '"', nm + ' from ' + attSrcName(src)), kind ? 'data-act="attListMenu" data-kind="' + kind + '" data-src="' + src + '" aria-haspopup="menu" aria-label="Show the ' + esc(nm) + ' from ' + esc(attSrcName(src)) + '"' : '');
    }).join('');
  }
  return '<div class="att-row' + (kind ? ' att-scroll' : '') + '">' + h + '</div>';
}
/* the list behind a group card: every document, each removable, and Remove all */
function attListHtml(kind, src) {
  var ids = attDocs((S.att[kind] || []).filter(function (g) { return g.src === src; })).map(function (x) { return x.id; });
  return '<div class="att-lh">' + nf(ids.length) + ' file' + (ids.length === 1 ? '' : 's') + ' from ' + esc(attSrcName(src)) + '</div><div class="att-ls">'
    + ids.map(function (id) { var nm = attFileName(id); return '<div class="att-li">' + I('file', 'ico-14') + '<span title="' + esc(nm) + '">' + esc(nm) + '</span><button type="button" class="mi att-lx" data-act="attDel" data-keep-menu="1" data-kind="' + kind + '" data-id="' + id + '" aria-label="Remove ' + esc(nm) + '">' + I('x', 'ico-12') + '</button></div>'; }).join('')
    + '</div><button type="button" class="mi att-rm" data-act="attDel" data-kind="' + kind + '" data-src="' + src + '">Remove all ' + nf(ids.length) + '</button>';
}
function attachTo(kind) {
  return function (ids, src) {
    if (!ids || !ids.length) return;
    (S.att[kind] = S.att[kind] || []).push({ src: src, ids: ids });
    render(); var t = $('#cmp-' + kind); if (t) t.focus();
  };
}
/* the three places documents come from */
function addDocsFrom(src, cb, tableId) {
  if (src === 'upload') return pickFiles(cb);
  if (src === 'sp') return spOpen(cb);
  if (src === 'gd') return gdOpen(cb);
  openPicker({ mode: 'attach', cb: cb, tableId: tableId || null });
}
function pickFiles(cb) {
  var inp = document.createElement('input');
  inp.type = 'file'; inp.multiple = true; inp.accept = '.pdf,.doc,.docx,.txt,.rtf,.png,.jpg,.jpeg'; inp.style.display = 'none';
  inp.addEventListener('change', function () {
    var ids = [], bad = 0;
    [].forEach.call(inp.files || [], function (f) {
      var low = f.name.toLowerCase(), dup = DOCS.find(function (d) { return (d.file || '').toLowerCase() === low || d.n.toLowerCase() + '.pdf' === low; }), img = /\.(tif|tiff|png|jpg|jpeg)$/.test(low);
      if (dup) { if (ids.indexOf(dup.id) < 0) ids.push(dup.id); return; }
      if (img) bad++; ids.push(makeUploadDoc(f.name, img).id);
    });
    if (bad) setTimeout(function () { toast(bad === 1 ? 'One file is an image, so it can’t be read. It’s added as an unreadable row.' : nf(bad) + ' files are images, so they can’t be read. They’re added as unreadable rows.'); }, 400);
    inp.remove(); if (ids.length) cb(ids, 'upload');
  });
  document.body.appendChild(inp); window.__fileInput = inp; inp.click();
}

/* Add files in the table toolbar: the same sources as the chat + menu */
function addFilesHtml() {
  var row = function (arg, ico, t) { return '<button class="mi pm-i" role="menuitem" data-act="addFilesFrom" data-arg="' + arg + '">' + ico + '<span class="mt">' + esc(t) + '</span></button>'; };
  var vault = '<svg class="pm-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + VAULT_IC + '</svg>';
  return row('upload', pmIco('clip'), 'Upload files') + row('sp', MS_LOGO, 'SharePoint') + row('gd', GD_LOGO, 'Google Drive') + row('vault', vault, 'Vault');
}
/* the + menu */
function plusMenuHtml() {
  var kind = S.menu && S.menu.data, ta = kind && $('#cmp-' + kind), empty = !ta || !ta.value.trim();
  var row = function (act, arg, ico, t, more, off) { return '<button class="mi pm-i' + (off ? ' off' : '') + '" role="menuitem" data-act="' + act + '" data-arg="' + esc(arg) + '" data-kind="' + (kind || 'home') + '"' + (off ? ' aria-disabled="true"' : '') + '>' + ico + '<span class="mt">' + esc(t) + '</span>' + (more ? '<svg class="pm-more" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>' : '') + '</button>'; };
  var vault = '<svg class="pm-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + VAULT_IC + '</svg>';
  return row('plusAdd', 'upload', pmIco('clip'), 'Add photos and files') + row('plusAdd', 'sp', MS_LOGO, 'Add from SharePoint') + row('plusAdd', 'gd', GD_LOGO, 'Add from Google Drive') + row('plusAdd', 'vault', vault, 'Add from Vault')
    + '<div class="msep"></div>' + row('stub', 'Deep research', pmIco('scope'), 'Deep research') + row('stub', 'Creating images', pmIco('image'), 'Create image')
    + '<div class="msep"></div>' + row('stub', 'Skills', pmIco('book'), 'Skills', true) + row('stub', 'Connectors', pmIco('plug'), 'Connectors', true)
    + '<div class="msep"></div>' + row(empty ? 'noop' : 'stub', 'Enhancing a prompt', pmIco('sparkle'), 'Enhance prompt', false, empty);
}
ACTS({
  addFilesMenu: function (el) { var b = el.getBoundingClientRect(); openMenu(el, addFilesHtml, 'addf', null, { w: 240, h: 150, cls: 'pm', y: b.bottom + 6, noFocus: true }); },
  addFilesFrom: function (el) { var src = el.dataset.arg, T = curT(); S.menu = null; render(); addDocsFrom(src, function (ids) { if (!ids.length) return; var before = liveDocs(T).length; addRows(T, ids); var n = liveDocs(T).length - before; toast(n ? 'Added ' + pl(n, 'document') + '. I’m filling in every column for ' + (n === 1 ? 'it' : 'them') + ' now.' : (ids.length === 1 ? 'That document is' : 'Those documents are') + ' already in the table.'); }, T.id); },
  plusAdd: function (el) { var kind = el.dataset.kind || 'home'; S.menu = null; render(); addDocsFrom(el.dataset.arg, attachTo(kind)); },
  attDel: function (el) {
    var k = el.dataset.kind, a = S.att[k] || [];
    if (el.dataset.id != null) { var id = +el.dataset.id; a.forEach(function (g) { g.ids = g.ids.filter(function (x) { return x !== id; }); }); }
    else if (el.dataset.src) a.forEach(function (g) { if (g.src === el.dataset.src) g.ids = []; });
    else a.splice(+el.dataset.i, 1);
    S.att[k] = a.filter(function (g) { return g.ids.length; });
    /* the open list follows: it shrinks, and closes once the group is gone or the cards split back into single documents */
    if (S.menu && S.menu.kind === 'attList') {
      var src = S.menu.data, left = attDocs(S.att[k]), still = left.some(function (x) { return x.src === src; });
      if (!still || left.length <= ATT_MAX) S.menu = null;
    }
    render(); var t = $('#cmp-' + k); if (t && !S.menu) t.focus();
  },
  attListMenu: function (el) {
    var k = el.dataset.kind, src = el.dataset.src;
    if (S.menu && S.menu.kind === 'attList' && S.menu.data === src) { S.menu = null; render(); return; }
    openMenu(el.closest('.att'), function () { return attListHtml(k, src); }, 'attList', src, { w: 320, h: 320, cls: 'att-menu', noFocus: !S.kbClick });
  },
  noop: function () {}
});

/* sending with attachments: the documents become a review table, or rows in the open one */
function asksSomething(t) {
  if (!t) return false;
  var low = t.toLowerCase().trim();
  if (/^(please )?(review|put|add|create|make|start|set up|build|load|use|here are|these are|analy[sz]e|go through)\b/.test(low) && !/\?$/.test(low)) return false;
  return !!(colsForQuestion(t).length || beforeDate(t) || /\?$/.test(low) || isQuery(t) || plainColumnAsk(t));
}
function sendWithDocs(C, t, att) {
  var ids = []; att.forEach(function (g) { g.ids.forEach(function (id) { if (ids.indexOf(id) < 0) ids.push(id); }); });
  if (!C) {
    C = newChat(S.viewer, t ? (t.length > 46 ? t.slice(0, 44).replace(/\s+\S*$/, '') + '…' : t) : 'New review table');
    S.page = 'chat'; S.chatId = C.id; S.tableOpen = false; S.tableId = null;
  }
  C.msgs.push({ k: 'u', t: t, files: att });
  if (C.awaitDocs && !C.tableId) {
    C.msgs.forEach(function (m) { if (m.k === 'ask' && !m.answer) m.answer = 'Added ' + ids.length + ' other document' + (ids.length === 1 ? '' : 's'); });
    var q = t || C.pendingQ, nm = C.pendingName; C.awaitDocs = false; C.nudge = false;
    startTable(C, ids, { q: q, name: nm }); S.scrollChat = true; render(); return;
  }
  if (C.tableId) {
    var T = getT(C.tableId), n = ids.length;
    respond(C, [{ src: 'rows', q: n + ' document' + (n === 1 ? '' : 's') + ' to ' + T.name, rows: docRows(ids.slice(0, 6)), count: n + ' row' + (n === 1 ? '' : 's') }, 'Filling in every column for the new rows.'], function () {
      addRows(T, ids);
      C.msgs.push({ k: 'c', t: 'Added ' + n + ' document' + (n === 1 ? '' : 's') + ' to ' + T.name + '. I’m filling in every column for ' + (n === 1 ? 'it' : 'them') + ' now.' });
      if (asksSomething(t)) planFor(C, T, t, { direct: true }).run();
    });
  } else startTable(C, ids, { q: t });
  S.scrollChat = true; render();
}
/* thoughts, then the table card, then the reply, as Ask Unify orders a turn */
/* "Show me the DPAs", "List all our contracts": a request for documents, not a question for a column */
function isDocRequest(t) { return /^(please )?(can you |could you )?(show|list|find|get|give|pull up|bring up|open|fetch)( me)?\b/i.test(t.trim()) && !colsForQuestion(t).length && !isAbout(t) && !isDraft(t); }
/* a table of one counterparty's documents, or of one type, is named for them */
function docsName(ids) {
  if (!ids.length) return null;
  var cps = ids.map(function (id) { return DOCS[id].cp; }).filter(function (x, i, a) { return a.indexOf(x) === i; });
  if (cps.length === 1) return cps[0] + ' contracts';
  var tys = ids.map(function (id) { return DOCS[id].t; }).filter(function (x, i, a) { return a.indexOf(x) === i; });
  return tys.length === 1 ? (/^[A-Z]{2,}/.test(tys[0]) ? tys[0] : tys[0].charAt(0).toUpperCase() + tys[0].slice(1)) + ' review' : null;
}
function startTable(C, ids, o) {
  o = o || {};
  /* the first request becomes columns straight away, whether it is a question or "review these for X" */
  var n = ids.length, q = o.q && !isDocRequest(o.q) && (asksSomething(o.q) || colsForQuestion(o.q).length || isAbout(o.q) || isDraft(o.q)) ? o.q : null;
  var steps = [{ src: 'docs', q: n.toLocaleString('en-GB') + ' document' + (n === 1 ? '' : 's'), rows: docRows(ids.slice(0, 6)) }, { src: 'setup', q: 'one row per document' }];
  if (q) {
    /* the same names the table will show, so Thoughts and the table agree */
    var pl = beforeDate(q) ? { keys: ['ren', 'notice', 'dead'], custom: null } : colPlan(q);
    var names = pl.keys.map(function (c) { var d = pl.custom && pl.custom[c] ? pl.custom[c] : COLDEF[c]; return { t: d.name, m: d.type }; });
    if (S.ver === 3 || isDraft(q)) steps.push({ src: 'cols', q: listNames(names.map(function (x) { return x.t; })), rows: names, count: names.length + ' column' + (names.length === 1 ? '' : 's') });
    else steps.push(S.ver === 2 ? 'Suggested columns for your request.' : 'Picked questions that suit your request.');
  } else steps.push(S.ver === 2 ? 'Suggested columns that suit these documents.' : 'Picked three questions that suit these documents.');
  respond(C, steps, function () {
    /* a chat Clavia has already named gives the table its name; a chat still called by the words typed takes the table's */
    var T = createTable({ name: C.named ? C.title : o.name || docsName(ids) || tableNameFor(C, {}), chatId: C.id, owner: C.owner || S.viewer, docs: ids, cols: [] });
    T.run = { p: n, active: false, failed: {}, err: null };
    T.pbMap = Object.assign({}, PB_DEFAULT); T.pbAll = ''; T.pbRow = {};
    ids.forEach(function (id) { T.cells[id] = {}; });
    C.tableId = T.id; if (!C.named) { C.title = T.name; C.named = true; }
    C.msgs.push({ k: 'table', tableId: T.id });
    if (S.chatId === C.id) { S.tableId = T.id; S.tableOpen = true; }
    S.railMin = true; /* a new table folds the navigation: the table and its documents need the width */
    C._wasOpen = true; var v = V(T); v.chatMin = false; v.full = false;
    firstColumns(C, T, q, ids);
  });
}

/* the question card, as Ask Unify asks one: what it would use, then two choices */
function askCard(C, m, i) {
  /* answered: the choice, and the documents it used as file cards */
  if (m.answer) return '<div class="qcard answered"><p class="qc-q">' + esc(m.q) + '</p><p class="qc-a">' + esc(m.answer) + '</p>' + (m.used && m.chips ? '<div class="qc-files">' + attChips(m.chips) + '</div>' : '') + '</div>';
  /* the set found (approved 21 Nov): no title row, the table keeps its name. The top line is the count, the line under it says where
     from; documents from several places add one row per source or folder, each with its own count */
  var gs = m.chips || [], seen = {}, tot = 0;
  gs.forEach(function (g) { g.ids.forEach(function (id) { if (!seen[id]) { seen[id] = 1; tot++; } }); });
  var whereOf = function (g) { return (g.src === 'vault' ? 'Vault' : g.src === 'sp' ? 'SharePoint' : g.src === 'gd' ? 'Google Drive' : 'Your computer') + (g.folder ? ' · ' + g.folder : ''); };
  var docsN = function (n) { return n.toLocaleString('en-GB') + ' document' + (n === 1 ? '' : 's'); };
  var set = '';
  if (gs.length === 1) {
    var g = gs[0], l = attLabel(g);
    set = '<div class="qc-set"><span class="qc-si">' + srcIcon(g.src) + '</span><span class="qc-st"><b>' + esc(g.ids.length > 1 ? docsN(g.ids.length) : l.name) + '</b><span>' + esc(g.ids.length > 1 ? whereOf(g) : l.meta) + '</span></span></div>';
  } else if (gs.length > 1) {
    var srcs = []; gs.forEach(function (g) { var w = whereOf({ src: g.src }); if (srcs.indexOf(w) < 0) srcs.push(w); });
    set = '<div class="qc-set"><span class="qc-si">' + I('layers', 'att-svg') + '</span><span class="qc-st"><b>' + esc(docsN(tot)) + '</b><span>' + esc(listNames(srcs)) + '</span></span></div>'
      + '<div class="qc-src">' + gs.map(function (g) { return '<div class="qc-sr"><span class="qc-sri">' + srcIcon(g.src) + '</span><span class="qc-srt"><b>' + esc(whereOf(g)) + '</b><span>' + esc(docsN(g.ids.length)) + '</span></span></div>'; }).join('') + '</div>';
  }
  return '<div class="qcard qc2"><p class="qc-q">' + esc(m.q) + '</p>' + set + '<div class="qc-opts">' + m.opts.map(function (o, j) {
    return '<button class="qc-o' + (j === 0 ? ' pri' : '') + '" data-act="askPick" data-chat="' + C.id + '" data-i="' + i + '" data-arg="' + j + '"><span class="qc-n">' + (j + 1) + '</span><span class="grow">' + esc(o.label) + '</span>' + I('chevR', 'ico-14 qc-go') + '</button>';
  }).join('') + '</div></div>';
}
function openPlusFor(C) {
  var b = $('.chat .plus-b') || $('.thread .plus-b'); if (b) ACT.plusMenu(b);
}
ACTS({
  askPick: function (el) {
    var C = getC(el.dataset.chat), m = C.msgs[+el.dataset.i], o = m.opts[+el.dataset.arg];
    if (o.k === 'use') {
      var ids = []; m.chips.forEach(function (g) { g.ids.forEach(function (id) { if (ids.indexOf(id) < 0 && (!m.okIds || g.src === 'vault' || m.okIds.indexOf(id) >= 0)) ids.push(id); }); }); /* documents from SharePoint or Drive are checked: only the ones that match are kept */
      m.answer = o.label; m.used = true; C.awaitDocs = false; C.nudge = false;
      startTable(C, ids, { q: C.pendingQ, name: m.name }); S.scrollChat = true; render(); return;
    }
    C.pendingName = null; C.named = false; C.title = 'New chat'; C.window = null;
    C.nudge = true; render(); openPlusFor(C);
  }
});

/* ---------- SharePoint: Microsoft's own "Pick files" dialog ---------- */
function spFolders() {
  var f = cloudFolders('sp').map(function (x) { return { n: x.n.split(' › ').pop(), ids: x.ids }; });
  return f.concat([{ n: 'Board papers', ids: [] }, { n: 'Templates', ids: [] }]);
}
function spOpen(cb) { S.sp = { cb: cb, folder: null, sel: {}, q: '' }; modal('sp', null, 'mpdlg'); var i = $('.mp-search input'); if (i) i.blur(); var d = $('.dlg.mpdlg'); if (d) { d.setAttribute('tabindex', '-1'); d.focus(); } }
var MP_PEOPLE = ['Grace Lin', 'Roger Bennett', 'Matt Rivera', 'Sofia Alvarez', 'Priya Shah'];
function mpDate(dt) { return ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][dt.getMonth()] + ' ' + dt.getDate() + ', ' + dt.getFullYear(); }
function spMeta(id) {
  var d = DOCS[id], dt = addDays(TODAY, -((id * 29) % 400) - 2);
  return { mod: mpDate(dt), who: MP_PEOPLE[id % 5], file: (d.file || d.n) + (/\.[a-z]+$/i.test(d.file || '') ? '' : (id % 3 ? '.pdf' : '.docx')) };
}
function mpIco(p) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; }
var MP_FOLDER = '<svg class="mp-fi" viewBox="0 0 32 32" aria-hidden="true"><path d="M3 8.5A2.5 2.5 0 0 1 5.5 6h6.4l2.6 2.8h12A2.5 2.5 0 0 1 29 11.3V24a2.5 2.5 0 0 1-2.5 2.5h-21A2.5 2.5 0 0 1 3 24z" fill="#FFB900"/><path d="M3 12h26v12a2.5 2.5 0 0 1-2.5 2.5h-21A2.5 2.5 0 0 1 3 24z" fill="#FFD75E"/></svg>';
function mpFileIc(name) {
  var word = /\.docx?$/i.test(name), c = word ? '#185ABD' : '#D13438', t = word ? 'W' : 'PDF';
  return '<svg class="mp-fi" viewBox="0 0 32 32" aria-hidden="true"><path d="M8 3h12l7 7v18a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 7 28V4.5A1.5 1.5 0 0 1 8.5 3z" fill="#fff" stroke="#C8C6C4"/><path d="M20 3v5.5A1.5 1.5 0 0 0 21.5 10H27" fill="none" stroke="#C8C6C4"/><rect x="3" y="14" width="' + (word ? 12 : 17) + '" height="10" rx="1.5" fill="' + c + '"/><text x="' + (word ? 9 : 11.5) + '" y="21.6" font-size="' + (word ? 7.5 : 6.4) + '" font-weight="700" fill="#fff" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif">' + t + '</text></svg>';
}
function mpCheck(on, mixed) { return '<span class="mp-ck' + (on ? ' on' : mixed ? ' mixed' : '') + '" aria-hidden="true">' + (on ? '<svg viewBox="0 0 12 12"><path d="m2.6 6.2 2.2 2.2 4.6-4.9" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>' : '') + '</span>'; }
var MP_SITES = [['Clavia Legal', '#036C70', 'CL'], ['Procurement', '#8764B8', 'P'], ['Commercial', '#498205', 'C'], ['Data protection', '#0F6CBD', 'DP'], ['Board', '#CA5010', 'B'], ['Finance', '#986F0B', 'F']];
MODALS.sp = function () {
  var sp = S.sp, folders = spFolders(), f = sp.folder != null ? folders[sp.folder] : null;
  var nSel = Object.keys(sp.sel).filter(function (k) { return sp.sel[k]; }).length;
  var navI = function (t, ic, act) { return '<button class="mp-nav-i" data-act="' + (act || 'spOther') + '">' + mpIco(ic) + '<span>' + t + '</span></button>'; };
  var h = '<div class="mp"><aside class="mp-side"><h3 class="mp-title" id="dlg-t">Pick files</h3>'
    + navI('Shared', '<circle cx="8.5" cy="8" r="3"/><path d="M3 18.5a5.5 5.5 0 0 1 11 0M15.5 6a2.6 2.6 0 1 1 0 5.2M17 13.5a4.8 4.8 0 0 1 4 5"/>')
    + navI('Favorites', '<path d="m12 3.5 2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.8z"/>')
    + '<div class="mp-sh">Browse by</div>'
    + navI('People', '<circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/>')
    + navI('Meetings', '<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 9.5h17M8 13h.01M12 13h.01M16 13h.01M8 16.5h.01M12 16.5h.01"/>')
    + navI('Media', '<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="9.5" r="1.8"/><path d="m20.5 15-4.5-4-9 8.5"/>')
    + '<div class="mp-sh">Quick access <span class="mp-info" title="Sites you visit often">' + mpIco('<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8h.01"/>') + '</span></div>'
    + MP_SITES.map(function (x, i) { return '<button class="mp-nav-i mp-site' + (i === 0 ? ' on' : '') + '" data-act="' + (i === 0 ? 'spRoot' : 'spOther') + '"><span class="mp-badge" style="background:' + x[1] + '">' + x[2] + '</span><span>' + x[0] + '</span></button>'; }).join('')
    + '<button class="mp-more" data-act="spOther">More places…</button></aside>';
  h += '<section class="mp-main"><div class="mp-top"><div class="mp-crumb"><span class="mp-badge mp-badge-lg" style="background:#036C70">CL</span>' + (f ? '' : '<button class="mp-cr" data-act="spRoot">Clavia Legal</button><span class="mp-sep">›</span>')
    + (f ? '<button class="mp-cr" data-act="spRoot">Documents</button><span class="mp-sep">›</span><span class="mp-cr cur">' + esc(f.n) + '</span>' : '<span class="mp-cr cur">Documents</span><button class="mp-lib" data-act="spOther" aria-label="Switch library">' + mpIco('<path d="M5 4v16M9.5 4v16M14 4.5l4.5 15"/>') + mpIco('<path d="m7 10 5 5 5-5"/>') + '</button>')
    + '</div><div class="mp-search">' + mpIco('<circle cx="10.5" cy="10.5" r="6"/><path d="m20 20-5-5"/>') + '<input placeholder="Search in current library" value="' + esc(sp.q) + '" data-in="spq" aria-label="Search in current library"></div>'
    + '<span class="mp-div"></span><button class="mp-tool" data-act="spOther">' + mpIco('<path d="M3.5 7.5A2 2 0 0 1 5.5 5.5h4.3l2 2.2h6.7a2 2 0 0 1 2 2v7.8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/><path d="M15.5 12.5v4M13.5 14.5h4"/>') + 'New folder</button>'
    + '<button class="mp-tool" data-act="spOther">' + mpIco('<path d="M12 19V7M7 11.5 12 6.5l5 5M5 4h14"/>') + 'Upload' + mpIco('<path d="m8 10 4 4 4-4"/>') + '</button>'
    + '<span class="mp-div"></span><button class="mp-tool mp-icon" data-act="spOther" aria-label="View options">' + mpIco('<path d="M4 7h16M4 12h11M4 17h16"/>') + mpIco('<path d="m8 10 4 4 4-4"/>') + '</button></div>';
  h += '<div class="mp-card" role="table"><div class="mp-tr mp-th" role="row"><span></span><span class="mp-hic">' + mpIco('<path d="M14 3.5H7.5A2 2 0 0 0 5.5 5.5v13a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V8z"/><path d="M13.5 3.5V8.5h5"/>') + '</span><span>Name ' + mpIco('<path d="m8 10 4 4 4-4"/>') + '</span><span>Modified ' + mpIco('<path d="m8 10 4 4 4-4"/>') + '</span><span>Modified By ' + mpIco('<path d="m8 10 4 4 4-4"/>') + '</span></div><div class="mp-rows" data-keep="sp">';
  var q = sp.q.toLowerCase();
  if (!f) folders.forEach(function (fo, i) {
    if (q && fo.n.toLowerCase().indexOf(q) < 0) return;
    var on = fo.ids.length && fo.ids.every(function (id) { return sp.sel[id]; }), some = !on && fo.ids.some(function (id) { return sp.sel[id]; }), m = spMeta(fo.ids[0] || (i * 7 + 3));
    h += '<div class="mp-tr' + (on ? ' sel' : '') + '" role="row">' + (fo.ids.length ? '<button class="mp-cb" data-act="spTickFolder" data-arg="' + i + '" aria-label="Select everything in ' + esc(fo.n) + '">' + mpCheck(on, some) + '</button>' : '<span></span>')
      + '<button class="mp-ic" data-act="spOpenFolder" data-arg="' + i + '" tabindex="-1" aria-hidden="true">' + MP_FOLDER + '</button><button class="mp-name" data-act="spOpenFolder" data-arg="' + i + '"><b>' + esc(fo.n) + '</b><small>' + fo.ids.length + ' item' + (fo.ids.length === 1 ? '' : 's') + '</small></button><span>' + m.mod + '</span><span>' + m.who + '</span></div>';
  });
  else {
    var list = f.ids.filter(function (id) { return !q || spMeta(id).file.toLowerCase().indexOf(q) >= 0; });
    list.forEach(function (id) {
      var m = spMeta(id), on = !!sp.sel[id];
      h += '<div class="mp-tr' + (on ? ' sel' : '') + '" role="row" data-act="spTick" data-arg="' + id + '"><span class="mp-cb">' + mpCheck(on) + '</span><span class="mp-ic">' + mpFileIc(m.file) + '</span><span class="mp-name"><b>' + esc(m.file) + '</b></span><span>' + m.mod + '</span><span>' + m.who + '</span></div>';
    });
    if (!list.length) h += '<div class="mp-empty">' + (q ? 'Nothing in this folder matches “' + esc(sp.q) + '”.' : 'This folder is empty.') + '</div>';
  }
  h += '</div></div><div class="mp-foot"><span class="mp-n">' + (nSel ? nSel + ' selected' : '') + '</span><button class="mp-btn mp-pri" data-act="spUse"' + (nSel ? '' : ' disabled') + '>Select</button><button class="mp-btn" data-act="closeModal">Cancel</button></div></section></div>';
  return h;
};
INPUT.spq = function (el) { S.sp.q = el.value; var pos = el.selectionStart; render(); var i = $('.mp-search input'); if (i) { i.focus(); i.setSelectionRange(pos, pos); } };
ACTS({
  spRoot: function () { S.sp.folder = null; S.sp.q = ''; render(); },
  spOther: function () { toast('Only the Clavia Legal document library is connected in this prototype.'); },
  spOpenFolder: function (el) { var fo = spFolders()[+el.dataset.arg]; S.sp.folder = +el.dataset.arg; S.sp.q = ''; render(); },
  spTickFolder: function (el) { var fo = spFolders()[+el.dataset.arg], on = fo.ids.every(function (id) { return S.sp.sel[id]; }); fo.ids.forEach(function (id) { S.sp.sel[id] = !on; }); render(); },
  spTick: function (el) { var id = el.dataset.arg; S.sp.sel[id] = !S.sp.sel[id]; render(); },
  spUse: function () { var sp = S.sp, ids = Object.keys(sp.sel).filter(function (k) { return sp.sel[k]; }).map(Number); S.modal = null; render(); sp.cb(ids, 'sp'); }
});

function clip(t, n) { if (t.length <= n) return t; var c = t.slice(0, n), sp = c.lastIndexOf(' '); return (sp > n * .6 ? c.slice(0, sp) : c) + '…'; }
function summarise(C, T, k, ids) {
  /* every document is counted: the most common answers, then each outlier named (they are usually why someone asked) */
  var cnt = {}, nic = 0, who = {};
  ids.forEach(function (id) { var x = T.cells[id][k]; if (!x || !x.ans || x.state === 'nic') { nic++; return; } var v = String(x.ans).split(/[.;]/)[0].slice(0, 60); cnt[v] = (cnt[v] || 0) + 1; (who[v] = who[v] || []).push(id); });
  var vals = Object.keys(cnt).sort(function (a, b) { return cnt[b] - cnt[a]; });
  if (!vals.length) { C.msgs.push(unreadNote(T, k, { k: 'c', html: 'None of the ' + pl(ids.length, 'document') + ' answers that.' }, liveDocs(T).length - ids.length)); return; }
  var common = vals.filter(function (v) { return cnt[v] > 1; }).slice(0, 3), rest = vals.filter(function (v) { return common.indexOf(v) < 0; });
  var restIds = []; rest.forEach(function (v) { restIds = restIds.concat(who[v]); });
  var parts = common.map(function (v) { return esc(v) + ' in ' + nf(cnt[v]); });
  var h = '<b>' + esc(colName(T, k)) + '</b> across ' + pl(ids.length, 'document') + ': ' + parts.join(', ');
  if (restIds.length) h += (parts.length ? ', and ' : '') + nf(restIds.length) + (restIds.length === 1 ? ' other' : ' others') + (restIds.length > 5 ? ', for example' : '') + ': ' + restIds.slice(0, 5).map(function (id) { return chip(T, id, k, DOCS[id].cp + ' · ' + clip(String(T.cells[id][k].ans).split(/[.;]/)[0], 34)); }).join(' ');
  h += nic ? '. Not in the contract for ' + nf(nic) + '.' : (restIds.length ? '' : '.');
  C.msgs.push(unreadNote(T, k, { k: 'c', html: h }, liveDocs(T).length - ids.length));
}


/* ---------- answers from the table: counted from the cells, never from the words of the question ---------- */
/* the rows whose cell in column k has been read (a reading that was stopped leaves the rest empty) */
function readIds(T, k) { return liveDocs(T).filter(function (id) { return T.cells[id] && T.cells[id][k]; }); }
function ansText(T, id, k) { var x = T.cells[id] && T.cells[id][k]; return x && x.ans && x.state !== 'nic' && x.state !== 'ur' ? String(x.ans) : ''; }
function shortVal(s) { return String(s).split(/[.;]/)[0].trim(); }
/* chip names that tell documents apart: the counterparty, plus the document when it has more than one in the list */
function chipNames(ids) {
  var seen = {}; ids.forEach(function (id) { seen[DOCS[id].cp] = (seen[DOCS[id].cp] || 0) + 1; });
  var out = {}; ids.forEach(function (id) { var d = DOCS[id]; out[id] = seen[d.cp] > 1 ? d.cp + ' · ' + (d.n.split(' – ')[1] || d.t) : d.cp; });
  return out;
}
function chipRun(T, ids, k, withVal, max) {
  max = max || 5; var nm = chipNames(ids.slice(0, max));
  return ids.slice(0, max).map(function (id) { return chip(T, id, k, nm[id] + (withVal ? ' · ' + clip(shortVal(ansText(T, id, k) || 'Not in contract'), 30) : '')); }).join(' ') + (ids.length > max ? ' and ' + nf(ids.length - max) + ' more.' : '');
}
/* the column a question is about: one it names, else the first of the columns it needs */
function pickCol(T, t, keys) {
  var low = t.toLowerCase(), has = function (k) { return T.cols.indexOf(k) >= 0; };
  var named = T.cols.filter(function (k) { return k !== 'pb' && low.indexOf(colName(T, k).toLowerCase().replace(/\?$/, '')) >= 0; });
  if (named.length) return named[0];
  if (has('notice') && /notice periods?|days?'? notice|day notice/.test(low)) return 'notice';
  if (has('dead') && /deadline/.test(low)) return 'dead';
  return (keys || []).filter(has)[0] || null;
}
/* a value the question names: an amount, a number of months or days, with over or under */
function askedValue(t) {
  var low = t.toLowerCase(), m, cmp = /\b(over|above|more than|greater than|exceeds?|exceeding|at least|higher than)\b/.test(low) ? '>' : /\b(under|below|less than|at most|lower than|up to)\b/.test(low) ? '<' : '=';
  if ((m = low.match(/\$\s?([\d,.]+)\s*(m|mn|million|k|thousand)?\b|\b([\d.]+)\s*(m|mn|million)\b/))) {
    var v = parseFloat((m[1] || m[3]).replace(/,/g, '')), u = m[2] || m[4] || '';
    if (/^m/.test(u)) v *= 1e6; else if (/^(k|thousand)/.test(u)) v *= 1e3;
    return { unit: '$', v: v, cmp: cmp, label: (cmp === '>' ? 'over ' : cmp === '<' ? 'under ' : '') + '$' + nf(v) };
  }
  if ((m = low.match(/\b(\d+)[- ]?(month|day|year)s?\b/))) return { unit: m[2], v: +m[1], cmp: cmp, label: (cmp === '>' ? 'over ' : cmp === '<' ? 'under ' : '') + m[1] + ' ' + m[2] + (+m[1] === 1 ? '' : 's') };
  return null;
}
function numsIn(s, unit) {
  if (unit === '$') return (s.match(/\$\s?[\d,]+(?:\.\d+)?/g) || []).map(function (x) { return parseFloat(x.replace(/[$,\s]/g, '')); });
  var re = new RegExp('(\\d+)\\s*' + unit + 's?\\b', 'gi'), out = [], m; while ((m = re.exec(s))) out.push(+m[1]); return out;
}
/* words people use for an answer that the documents write another way */
var VAL_SYN = [[/\benglish\b|\bengland\b|\buk law\b/, ' england'], [/\bscottish\b|\bscots\b/, ' scotland'], [/\bny\b/, ' new york'], [/\buncapped\b|\bunlimited\b|\bno cap\b|without a cap|not capped/, ' uncapped unlimited']];
var VAL_STOP = /^(with|from|that|this|have|their|after|before|days?|months?|years?|fees?|either|party|parties|contract|agreement|notice|written|paid|payable|claim|which|where|when|there|under|ones?)$/;
function listAsk(t) { return isQuery(t) || /^(are|is|do|does|have|has) (any|there)\b/i.test(t.trim()); }
function negAsk(t) { return /\b(don'?t|doesn'?t|do not|does not|not|without|never|cannot|can'?t|isn'?t|aren'?t|no)\b/i.test(t.replace(/\bnotice\b/ig, '')); }
/* "Which ones are uncapped?", "How many renew automatically?", "Which are governed by English law?": the matching rows, counted */
function listAnswer(C, T, t, k) {
  var all = liveDocs(T), ids = readIds(T, k), N = ids.length, low = t.toLowerCase(), col = colName(T, k).replace(/\?$/, '');
  var vals = {}; ids.forEach(function (id) { var a = ansText(T, id, k); if (a) (vals[shortVal(a)] = vals[shortVal(a)] || []).push(id); });
  var keysV = Object.keys(vals), pred = null, label = '', withVal = false, other = '';
  var yesNo = keysV.length && keysV.every(function (v) { return /^(yes|no)\b/i.test(v); });
  var av = askedValue(t), q = low; VAL_SYN.forEach(function (x) { if (x[0].test(low)) q += x[1]; });
  if (yesNo) {
    var want = negAsk(t) ? 'No' : 'Yes';
    pred = function (a) { return a.indexOf(want) === 0; }; label = 'is ' + want;
    var rest = ids.filter(function (id) { var a = ansText(T, id, k); return a && a.indexOf(want) !== 0; }).length;
    if (rest) other = ' The other ' + nf(rest) + ' ' + (rest === 1 ? 'is ' : 'are ') + (want === 'Yes' ? 'No' : 'Yes') + '.';
  } else if (av && ids.some(function (id) { return numsIn(ansText(T, id, k), av.unit).length; })) {
    pred = function (a) { return numsIn(a, av.unit).some(function (n) { return av.cmp === '>' ? n > av.v : av.cmp === '<' ? n < av.v : n === av.v; }); };
    label = 'is ' + av.label; withVal = av.cmp !== '=';
  } else if (/uncapped/.test(q) && k === 'cap') {
    pred = function (a) { return /uncapped|unlimited|no cap/i.test(a); }; label = 'is uncapped or unlimited'; withVal = true;
  } else {
    var hit = keysV.filter(function (v) { return v.toLowerCase().split(/[^a-z0-9]+/).some(function (w) { return w.length > 3 && !VAL_STOP.test(w) && new RegExp('\\b' + w + '\\b').test(q); }); });
    if (hit.length) { pred = function (a) { return hit.indexOf(shortVal(a)) >= 0; }; label = 'is ' + listNames(hit); withVal = hit.length > 1; }
    else if (/^x/.test(k) || /\b(have|has|include|includes|contain|contains|mention|mentions)\b|\bis there\b|\bare there\b|\bany\b/.test(low)) {
      pred = function (a) { return !!a; }; label = 'presence';
    }
  }
  if (!pred) { summarise(C, T, k, ids); return; }
  var yes = ids.filter(function (id) { var a = ansText(T, id, k); return a && pred(a); });
  /* when every match says the same thing, the answer is named in full: "12 months of fees", not "12 months" */
  if (av && av.cmp === '=' && yes.length) { var one = shortVal(ansText(T, yes[0], k)); if (yes.every(function (id) { return shortVal(ansText(T, id, k)) === one; })) label = 'is ' + one; }
  var h;
  if (label === 'presence') h = yes.length ? nf(yes.length) + ' of the ' + pl(N, 'document') + ' have an answer for <b>' + esc(col) + '</b>: ' + chipRun(T, yes, k, true) + (yes.length <= 5 ? '.' : '') + (N - yes.length ? ' The other ' + nf(N - yes.length) + ' don’t mention it.' : '') : 'None of the ' + pl(N, 'document') + ' mentions <b>' + esc(col) + '</b>.';
  /* "which ones…" when only some match: the count, then a choice between listing them here and filtering the table (8f-agent.js) */
  else if (yes.length > 1 && yes.length < N && /^(which|what|show|list|find|any)\b/i.test(String(q).trim())) h = askListOrFilter(C, T, k, yes, '<b>' + esc(col) + '</b> ' + esc(label) + ' for ' + nf(yes.length) + ' of the ' + pl(N, 'document') + '.');
  else if (yes.length) h = '<b>' + esc(col) + '</b> ' + esc(label) + ' for ' + nf(yes.length) + ' of the ' + pl(N, 'document') + ': ' + chipRun(T, yes, k, withVal) + (yes.length <= 5 ? '.' : '') + other;
  else h = N === 1 ? 'No. Its <b>' + esc(col) + '</b> is ' + esc(shortVal(ansText(T, ids[0], k) || 'not in the contract')) + '.' : 'None of the ' + pl(N, 'document') + ' has ' + aOrAn(col) + ' <b>' + esc(col) + '</b> that ' + esc(label) + '.';
  C.msgs.push(unreadNote(T, k, { k: 'c', html: h }, all.length - N));
}
/* answers say when part of the table is still unread, with a way to read the rest */
function unreadNote(T, k, m, u) {
  if (u > 0) { m.html += ' I’ve read ' + nf(liveDocs(T).length - u) + ' of ' + nf(liveDocs(T).length) + ' so far.'; m.btn = { act: 'readRest', arg: T.id, label: 'Read the other ' + nf(u), icon: 'refresh' }; }
  return m;
}
/* two questions in one message ("…and what are their liability caps?") are answered one after the other */
function splitAsks(t) { return t.split(/\s*,?\s+and\s+(?=(?:what|which|how|when|who|where|is|are|do|does|can)\b)/i).filter(Boolean); }
function orderAsk(t) { return /\b(first|soonest|earliest|in order|order of|priorit\w*|most urgent|urgent|coming up|come up|next (?:deadline|notice|renewal)s?)\b/i.test(t); }
/* in a chat that searched a window of time, "which renew in that window?" */
function windowAsk(t) { return /renew|expir|\bend\b|that window|this window/i.test(t) && !/notice periods?|days?'? notice|day notice|cap|law|value|fee|automatic/i.test(t) && !colsForQuestion(t).some(function (k) { return ['ren', 'notice', 'dead'].indexOf(k) < 0; }); }
answerQ = (function (orig) {
  return function (C, T, t, keys) {
    keys = keys || [];
    var parts = splitAsks(t);
    if (parts.length > 1) {
      parts.forEach(function (p) {
        var want = colsForQuestion(p), ks = want.filter(function (k) { return T.cols.indexOf(k) >= 0; });
        /* a part whose column isn't in the table yet is offered, never answered from another column */
        if (want.length && !ks.length) { if (modeOf(T) === 'owner') C.msgs.push({ k: 'offer', keys: want, q: p, state: 'open' }); return; }
        answerQ(C, T, p, ks.length ? ks : keys);
      });
      return;
    }
    /* before a date: the notice deadlines that fall before it */
    if (beforeDate(t) && T.cols.indexOf('dead') >= 0) { orig(C, T, t, keys); return; }
    /* order: the soonest ones from the cells read, and the table sorted to match */
    var ok = (keys.indexOf('dead') >= 0 || /notice|deadline/i.test(t)) && T.cols.indexOf('dead') >= 0 ? 'dead' : keys.indexOf('ren') >= 0 && T.cols.indexOf('ren') >= 0 ? 'ren' : null;
    if (ok && orderAsk(t)) {
      var at = function (id) { return parseDay(ansText(T, id, ok)); }, now = TODAY0(), rd = readIds(T, ok).filter(at);
      var ahead = rd.filter(function (id) { return at(id) >= now; }).sort(function (a, b) { return at(a) - at(b); }), gone = rd.length - ahead.length;
      V(T).sort = { c: ok, dir: 1 };
      var what = ok === 'dead' ? 'notice deadline' : 'renewal date';
      var m = !ahead.length ? { k: 'c', t: 'No ' + what + 's are still ahead' + (gone ? '; ' + (gone === 1 ? 'the one there is has passed.' : 'all ' + nf(gone) + ' have passed.') : '.') }
        : { k: 'c', html: 'The first ' + (Math.min(5, ahead.length) === 1 ? what : nf(Math.min(5, ahead.length)) + ' ' + what + 's') + ': ' + ahead.slice(0, 5).map(function (id, i, a) { return chip(T, id, ok, chipNames(a)[id] + ' · ' + fmt(at(id))); }).join(' ') + '. I’ve sorted the table by ' + esc(colName(T, ok)) + ', soonest first.' + (gone ? ' ' + nf(gone) + (gone === 1 ? ' has' : ' have') + ' already passed.' : '') };
      if (m.t) m.html = esc(m.t), delete m.t;
      C.msgs.push(unreadNote(T, ok, m, liveDocs(T).length - readIds(T, ok).length)); return;
    }
    /* a question with its own window of time ("Which end in March?"): the rows whose date falls in it */
    var qW = /renew|expir|\bend\b|\bdue\b/i.test(t) ? windowOf(t) : null;
    if (qW && C.window && +qW.from === +C.window.from && +qW.to === +C.window.to) qW = null; /* the window the chat searched: answered below */
    if (qW && T.cols.indexOf('ren') >= 0) {
      var rdW = readIds(T, 'ren'), atW = function (id) { return parseDay(ansText(T, id, 'ren')); };
      var inQ = rdW.filter(function (id) { var d = atW(id); return d && d >= qW.from && d <= qW.to; }).sort(function (a, b) { return atW(a) - atW(b); });
      V(T).sort = { c: 'ren', dir: 1 };
      C.msgs.push(unreadNote(T, 'ren', { k: 'c', html: inQ.length ? (inQ.length === rdW.length ? (rdW.length === 1 ? 'It ends or renews ' : 'All ' + nf(rdW.length) + ' end or renew ') : nf(inQ.length) + ' of the ' + pl(rdW.length, 'document') + ' end or renew ') + windowWords(qW) + ': ' + chipRun(T, inQ, 'ren', true) + (inQ.length <= 5 ? '.' : '') : 'None of the ' + pl(rdW.length, 'document') + ' ends or renews ' + windowWords(qW) + '.' }, liveDocs(T).length - rdW.length));
      return;
    }
    /* "which renew in that window?" in a chat that searched a window: all of them, named when there are few */
    if (C.window && T.cols.indexOf('ren') >= 0 && (keys.indexOf('ren') >= 0 || /\brenew/i.test(t)) && windowAsk(t) && !beforeDate(t)) {
      var allR = liveDocs(T), W = C.window, inW = allR.filter(function (id) { var r = DOCS[id].r; return r && r >= W.from && r <= W.to; });
      var by = T.cols.indexOf('dead') >= 0 ? 'dead' : 'ren'; V(T).sort = { c: by, dir: 1 };
      var sorted = ' I’ve sorted the table by ' + (by === 'dead' ? 'notice deadline, so the ones that need a decision soonest' : 'renewal date, so the soonest') + ' are at the top.';
      var ends = inW.filter(function (id) { return !DOCS[id].a; }).length, verb = ends ? 'end or renew' : 'renew';
      var head = inW.length === allR.length ? (allR.length === 1 ? 'It ' + (ends ? 'ends' : 'renews') + ' in that window' : 'All ' + nf(allR.length) + ' ' + verb + ' in that window') : nf(inW.length) + ' of the ' + nf(allR.length) + ' ' + verb + ' in that window';
      if (ends && inW.length > 1) head += ': ' + nf(inW.length - ends) + ' renew automatically and ' + nf(ends) + ' simply end' + (ends === 1 ? 's' : '');
      C.msgs.push({ k: 'c', html: head + (inW.length <= 8 && !ends ? ': ' + chipRun(T, inW.slice().sort(function (a, b) { return DOCS[a].r - DOCS[b].r; }), 'ren', true, 8) + '.' : '.') + sorted }); return;
    }
    var k = pickCol(T, t, keys);
    if (k && listAsk(t)) { listAnswer(C, T, t, k); return; }
    if (k && keys.length) { summarise(C, T, k, readIds(T, k)); return; }
    orig(C, T, t, keys);
  };
})(answerQ);
ACTS({
  /* after a reading was stopped: read the rows still empty, for every column */
  readRest: function (el) {
    var T = getT(el.dataset.arg), C = getC(T.chatId), m = msgOf(el).P; if (m) m.btn = null;
    readUnread(C, T, T.cols.filter(function (k) { return k !== 'pb'; }), null); render();
  }
});
function readUnread(C, T, keys, then) {
  var ids = liveDocs(T).filter(function (id) { return T.cells[id] && keys.some(function (k) { return !T.cells[id][k]; }); });
  if (!ids.length) { if (then) then(); return null; }
  var run = { k: 'run', tableId: T.id, keys: keys, total: ids.length };
  var job = { keys: keys, ids: ids, p: 0, onlyMissing: true, done: function () { run.finished = true; if (then) then(); S.scrollChat = true; } };
  run.job = job; if (C) C.msgs.push(run);
  if (T.colRun) (T.colQ = T.colQ || []).push(job); else T.colRun = job;
  tick(); return job;
}

/* ---------- Google Drive: the Google Picker, as Google draws it ---------- */
function gdFolders() { return cloudFolders('gd').map(function (f) { return { n: f.n.split(' › ').pop(), ids: f.ids }; }).concat([{ n: 'Board packs', ids: [] }]); }
function gdOpen(cb) { S.gd = { cb: cb, tab: 'my', folder: null, sel: {}, q: '' }; modal('gd', null, 'gpdlg'); var i = $('.gp-search input'); if (i) i.blur(); }
var GD_PEOPLE = ['me', 'Grace Lin', 'Roger Bennett', 'Sofia Alvarez', 'Priya Shah'];
function gdMeta(id) { var d = DOCS[id], dt = addDays(TODAY, -((id * 17) % 300) - 1); return { file: (d.file || d.n) + (/\.[a-z]+$/i.test(d.file || '') ? '' : (id % 4 ? '.pdf' : '.docx')), owner: GD_PEOPLE[id % 5], mod: MONTHS[dt.getMonth()] + ' ' + dt.getDate() + ', ' + dt.getFullYear() }; }
function gdIco(name) { if (!name) return '<svg class="gp-fi" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h5l2 2h8A1.5 1.5 0 0 1 21 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z" fill="#5F6368"/></svg>'; var word = /\.docx?$/i.test(name); return '<svg class="gp-fi" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2" fill="' + (word ? '#4285F4' : '#EA4335') + '"/><path d="M8 9h8M8 12.5h8M8 16h5" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/></svg>'; }
MODALS.gd = function () {
  var g = S.gd, folders = gdFolders(), f = g.folder != null ? folders[g.folder] : null, nSel = Object.keys(g.sel).filter(function (k) { return g.sel[k]; }).length, q = g.q.toLowerCase();
  var tab = function (k, t) { return '<button class="gp-tab' + (g.tab === k ? ' on' : '') + '" data-act="gdTab" data-arg="' + k + '">' + t + '</button>'; };
  var h = '<div class="gp"><div class="gp-h">' + GD_LOGO.replace('pm-ic', 'gp-logo') + '<h3 id="dlg-t">Select files</h3><span class="grow"></span><button class="gp-x" data-act="closeModal" aria-label="Close">' + I('x', 'ico-14') + '</button></div>'
    + '<div class="gp-tabs" role="tablist">' + tab('recent', 'Recent') + tab('my', 'My Drive') + tab('shared', 'Shared with me') + tab('starred', 'Starred') + '</div>'
    + '<div class="gp-top"><div class="gp-crumb">' + (g.tab === 'my' ? '<button class="gp-cr' + (f ? '' : ' cur') + '" data-act="gdRoot">My Drive</button>' + (f ? '<span class="gp-sep">›</span><span class="gp-cr cur">' + esc(f.n) + '</span>' : '') : '<span class="gp-cr cur">' + ({ recent: 'Recent', shared: 'Shared with me', starred: 'Starred' })[g.tab] + '</span>') + '</div>'
    + '<div class="gp-search">' + I('search', 'ico-14') + '<input placeholder="Search in Drive or paste URL" value="' + esc(g.q) + '" data-in="gdq" aria-label="Search in Drive"></div></div>';
  h += '<div class="gp-list" role="table"><div class="gp-tr gp-th" role="row"><span></span><span>Name</span><span>Owner</span><span>Last modified</span></div><div class="gp-rows" data-keep="gd">';
  var files = null;
  if (g.tab === 'my' && !f) folders.forEach(function (fo, i) { if (q && fo.n.toLowerCase().indexOf(q) < 0) return; h += '<div class="gp-tr" role="row" data-act="gdOpenFolder" data-arg="' + i + '"><span></span><span class="gp-name">' + gdIco() + '<b>' + esc(fo.n) + '</b></span><span>me</span><span>' + gdMeta(fo.ids[0] || i + 3).mod + '</span></div>'; });
  else files = g.tab === 'my' ? f.ids : g.tab === 'recent' ? folders[0].ids.slice(0, 14) : g.tab === 'shared' ? folders[1].ids : [];
  if (files) {
    var list = files.filter(function (id) { return !q || gdMeta(id).file.toLowerCase().indexOf(q) >= 0; });
    list.forEach(function (id) { var m = gdMeta(id), on = !!g.sel[id]; h += '<div class="gp-tr' + (on ? ' sel' : '') + '" role="row" data-act="gdTick" data-arg="' + id + '"><span class="gp-ck' + (on ? ' on' : '') + '" aria-hidden="true">' + (on ? '<svg viewBox="0 0 12 12"><path d="m2.6 6.2 2.2 2.2 4.6-4.9" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>' : '') + '</span><span class="gp-name">' + gdIco(m.file) + '<b>' + esc(m.file) + '</b></span><span>' + m.owner + '</span><span>' + m.mod + '</span></div>'; });
    if (!list.length) h += '<div class="gp-empty">' + (q ? 'No files match “' + esc(g.q) + '”.' : g.tab === 'starred' ? 'Nothing starred yet.' : 'This folder is empty.') + '</div>';
  }
  h += '</div></div><div class="gp-foot"><span class="gp-n">' + (nSel ? nSel + ' selected' : '') + '</span><button class="gp-btn" data-act="closeModal">Cancel</button><button class="gp-btn gp-pri" data-act="gdUse"' + (nSel ? '' : ' disabled') + '>Select</button></div></div>';
  return h;
};
INPUT.gdq = function (el) { S.gd.q = el.value; var pos = el.selectionStart; render(); var i = $('.gp-search input'); if (i) { i.focus(); i.setSelectionRange(pos, pos); } };
ACTS({
  gdTab: function (el) { S.gd.tab = el.dataset.arg; S.gd.folder = null; S.gd.q = ''; render(); },
  gdRoot: function () { S.gd.folder = null; S.gd.q = ''; render(); },
  gdOpenFolder: function (el) { S.gd.folder = +el.dataset.arg; S.gd.q = ''; render(); },
  gdTick: function (el) { var id = el.dataset.arg; S.gd.sel[id] = !S.gd.sel[id]; render(); },
  gdUse: function () { var g = S.gd, ids = Object.keys(g.sel).filter(function (k) { return g.sel[k]; }).map(Number); S.modal = null; render(); g.cb(ids, 'gd'); }
});
