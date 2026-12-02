/* ================================================================
   Shell: state, render loop, rail, menus, toasts, events.
 ================================================================ */
var TABLE = 'Renewals Jan–Jun 2027';
var CHAT_TITLE = 'Contracts renewing Jan–Jun 2027';
var QUESTION = 'Which contracts renew between January and June 2027, and what do we need to decide?';
var S = {
  viewer: 'matt', page: 'home', chatId: null, tableId: null, tableOpen: false, railMin: false,
  sel: null, panel: false, editing: false, doc: null, queue: null, hint: true,
  menu: null, modal: null, toast: null, notes: false, hot: null, homeText: '', tplTab: 'docs', pbId: null, vaultId: null, focus: null, flash: null
};
/* per table and per person: what they had open, so reopening restores it exactly */
var TV = {};
function V(T) { T = T || curT(); if (!T) return {}; var k = T.id + ':' + S.viewer; if (!TV[k]) TV[k] = { filter: null, colFilter: {}, sort: null, group: null, collapsed: {}, hidden: {}, wrap: false, chatMin: false, full: false, rowsSel: {}, assignedMe: false, excOnly: false }; return TV[k]; }
function curT() { return S.tableId ? getT(S.tableId) : null; }
function ACTS(o) { for (var k in o) ACT[k] = o[k]; }
var ACT = {};
var $ = function (s, r) { return (r || document).querySelector(s); };
var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
/* counts read the way people write them: "1 document", "1,286 documents" */
function nf(n) { return Number(n).toLocaleString('en-GB'); }
function pl(n, one, many) { return nf(n) + ' ' + (n === 1 ? one : (many || one + 's')); }
/* "a" or "an" by how the word sounds: an Annual value, a Unilateral termination, an Uncapped cap */
function aOrAn(w) { return /^(?:[aei]|o(?!ne)|u(?:n(?!i)|[^n][^aeiou])|hour|honest)/i.test(String(w || '')) ? 'an' : 'a'; }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

/* ---------- render: patch only what changed, so nothing blinks ---------- */
var SVGNS = 'http://www.w3.org/2000/svg';
function morph(el, html) { var tpl = document.createElement('div'); tpl.innerHTML = html; morphKids(el, tpl); }
function morphKids(a, b) {
  var bk = Array.prototype.slice.call(b.childNodes);
  for (var i = 0; i < bk.length; i++) {
    var bn = bk[i], an = a.childNodes[i];
    if (!an) { a.appendChild(bn); continue; }
    if (an.nodeType !== bn.nodeType || an.nodeName !== bn.nodeName || (an.nodeType === 1 && an.id !== bn.id)) { a.replaceChild(bn, an); continue; }
    if (an.nodeType !== 1) { if (an.nodeValue !== bn.nodeValue) an.nodeValue = bn.nodeValue; continue; }
    morphEl(an, bn);
  }
  while (a.childNodes.length > bk.length) a.removeChild(a.lastChild);
}
function morphEl(a, b) {
  var i, at, ba = b.attributes, aa = a.attributes;
  for (i = 0; i < ba.length; i++) { at = ba[i]; if (a.getAttribute(at.name) !== at.value) a.setAttribute(at.name, at.value); }
  for (i = aa.length - 1; i >= 0; i--) if (!b.hasAttribute(aa[i].name)) a.removeAttribute(aa[i].name);
  var tag = a.tagName;
  if (tag === 'INPUT') {
    if (a.type === 'checkbox' || a.type === 'radio') a.checked = b.hasAttribute('checked');
    else if (a.type !== 'file' && a !== document.activeElement) { var v = b.getAttribute('value') || ''; if (a.value !== v) a.value = v; }
    return;
  }
  if (tag === 'TEXTAREA') { if (a !== document.activeElement && a.value !== b.value) a.value = b.value; return; }
  if (a.namespaceURI === SVGNS) { if (a.innerHTML !== b.innerHTML) a.innerHTML = b.innerHTML; return; }
  morphKids(a, b);
  if (tag === 'SELECT') { var o = b.querySelector('option[selected]'); var want = o ? o.value : (a.options[0] ? a.options[0].value : ''); if (a.value !== want) a.value = want; }
}
var keep = {}, renderQueued = false;
function saveScroll() { $$('[data-keep]').forEach(function (el) { keep[el.dataset.keep] = [el.scrollTop, el.scrollLeft]; }); }
function restoreScroll() { $$('[data-keep]').forEach(function (el) { var k = keep[el.dataset.keep]; if (k) { el.scrollTop = k[0]; el.scrollLeft = k[1]; } }); }
function softRender() { if (S.menu || S.modal || (isTyping() && !inComposer())) { S.dirty = true; return; } render(); }
function inComposer() { var a = document.activeElement; return !!(a && a.id && /^cmp-/.test(a.id)); }
function isTyping() { var a = document.activeElement; return a && (a.tagName === 'TEXTAREA' || (a.tagName === 'INPUT' && a.type !== 'checkbox')); }
function render() {
  saveScroll();
  /* typing in the composer while Clavia replies: the text and the cursor stay where they were */
  var ae = document.activeElement, keepF = ae && ae.id && /^cmp-/.test(ae.id) ? { id: ae.id, v: ae.value, s: ae.selectionStart, e: ae.selectionEnd } : null;
  var T = curT();
  /* the navigation collapses itself only for the document preview, the details panel and the check queue; never for the table and chat split */
  /* the navigation folds when a review table is created; otherwise it opens and closes only by its own button */
  var app = $('#app');
  app.className = 'app' + (S.railMin ? ' rail-min' : '') + (S.notes ? ' notes-open' : '');
  /* dialogs centre in the working area, to the right of the navigation */
  document.documentElement.style.setProperty('--nav-w', S.railMin ? '56px' : '280px');
  morph($('#pbar'), renderPbar());
  morph($('#rail'), renderRail());
  morph($('#main'), renderMain());
  /* while rows are selected, messages sit centred above the selection bar */
  var bk = $('#main .bulk'), bb = bk && bk.getBoundingClientRect(); document.body.classList.toggle('has-bulk', !!bk); document.body.style.setProperty('--bulk-x', bb ? Math.round(bb.left + bb.width / 2) + 'px' : '50%');
  morph($('#over'), renderOver());
  restoreScroll(); unscrollGrid();
  if (keepF) { var ne = document.getElementById(keepF.id); if (ne && (ne !== document.activeElement || ne.value !== keepF.v)) { ne.value = keepF.v; ne.focus({ preventScroll: true }); try { ne.setSelectionRange(keepF.s, keepF.e); } catch (err) {} } }
  afterRender();
}
/* document pages are laid out at A4 width (720px) and scaled to fit the pane, like a PDF viewer */
function fitPapers() {
  var dv = $('.dv-doc'); if (!dv || !S.doc) return;
  /* As in Clavia's intake document view: the page fills its pane (up to 720px) and the text
     reflows at a constant size, so panes can grow or shrink without scaling anything. The
     zoom buttons change only the text size. */
  if (S.doc.zoom == null) S.doc.zoom = 1;
  if (!dv.classList.contains('flow')) dv.classList.add('flow');
  var narrow = dv.clientWidth < 560; if (dv.classList.contains('narrow') !== narrow) dv.classList.toggle('narrow', narrow);
  var z = '';
  $$('.dv-doc .paper').forEach(function (p) { if (String(p.style.zoom) !== String(z)) p.style.zoom = z; });
}
window.addEventListener('resize', function () { fitPapers(); });
/* the page also follows its own pane as the dividers around it move */
var dvRO = typeof ResizeObserver === 'function' ? new ResizeObserver(function (ents) {
  fitPapers();
  /* when the page reflows to a new width, keep the cited clause in view */
  ents.forEach(function (en) { var dv = en.target, w = Math.round(en.contentRect.width); if (!S.doc || !w) return; var last = S.doc._w; S.doc._w = w; if (last == null || Math.abs(w - last) < 40) return; if (S.doc.still && Date.now() < S.doc.still) return; var hl = dv.querySelector('#hl'); if (!hl) return; var r = hl.getBoundingClientRect(), rd = dv.getBoundingClientRect(); dv.scrollTop += (r.top - rd.top) - (dv.clientHeight - r.height) / 2; });
}) : null;
/* a one-line answer too long for its cell ends at the last whole word that fits, not mid-word; the full answer is its tooltip.
   Everything is measured first and written after, so the table lays out once */
function fitWords() {
  var cuts = [], r = document.createRange();
  document.querySelectorAll('table.g td.cell .ans').forEach(function (el) {
    var tn = el.firstChild;
    if (el.children.length || !tn || tn.nodeType !== 3 || tn !== el.lastChild || el.scrollHeight <= el.clientHeight + 1) return;
    var txt = tn.data, right = el.getBoundingClientRect().right - parseFloat(getComputedStyle(el).fontSize) * 1.1, re = /\s+/g, m, best = 0, top;
    r.setStart(tn, 0); r.setEnd(tn, 1); top = r.getBoundingClientRect().top;
    while ((m = re.exec(txt))) { r.setEnd(tn, m.index); var rs = r.getClientRects(), last = rs[rs.length - 1]; if (!last || last.top > top + 2 || last.right > right) break; best = m.index; }
    if (best) cuts.push([el, txt.slice(0, best).replace(/[\s,;:.–-]+$/, '') + '…', txt]);
  });
  cuts.forEach(function (c) { c[0].textContent = c[1]; c[0].title = c[2]; });
}
function afterRender() {
  fitWords();
  var ge = $('.g-empty'), gsx = $('.gs'); if (ge && gsx) ge.style.width = gsx.clientWidth + 'px';
  var dvd = $('.dv-doc'); if (dvRO && dvd && !dvd._ro) { dvd._ro = true; dvRO.observe(dvd); }
  fitPapers(); if (S.doc) { var jumped = !!S.doc.jump; setTimeout(function () { var p = $('.dv-doc .paper'), z0 = p && p.style.zoom, f0 = $('.dv-doc.flow'); fitPapers(); var p2 = $('.dv-doc .paper'); if (jumped && p2 && (p2.style.zoom !== z0 || !!$('.dv-doc.flow') !== !!f0)) { var t = $('#hl'); if (t) t.scrollIntoView({ block: 'center' }); } }, 400); }
  if (S.doc && S.doc.jump) { var cur = $('.dvl-i.on'); if (cur) cur.scrollIntoView({ block: 'nearest' }); }
  if (S.doc && S.doc.jump) { var t = $('#hl'), dvw = $('.dv-doc'); if (t) { var far = dvw && Math.abs(t.getBoundingClientRect().top - dvw.getBoundingClientRect().top) > dvw.clientHeight * 1.5; glideTo(dvw, t); t.classList.remove('pulse'); void t.offsetWidth; t.classList.add('pulse'); } S.doc.jump = false; S.doc.smooth = true; }
  if (S.flash) { var f = $('td.cell[data-r="' + S.flash.r + '"][data-c="' + S.flash.c + '"]'); if (f) { f.scrollIntoView({ block: 'center', inline: 'center' }); unscrollGrid(); f.classList.add('flash'); } S.flash = null; }
  if (S.scrollChat) { var sc = $('.chat .t-scroll, .thread .t-scroll'); if (sc) sc.scrollTop = sc.scrollHeight; S.scrollChat = false; }
  if (S.focus) { var el = $(S.focus); if (el) { if (el.matches('td.cell')) { el.focus({ preventScroll: true }); revealCell(el); } else el.focus({ preventScroll: false }); } S.focus = null; }
  var rr = $('table.g tbody tr[data-row]'); if (rr && rr.offsetHeight > 30) ROWH = rr.offsetHeight;
  $$('.cb-t:not(.am-list) textarea').forEach(function (t) { t.style.height = 'auto'; t.style.height = t.scrollHeight + 2 + 'px'; });
  placePop();
  placePins();
}
function renderPbar() {
  var p = PEOPLE[S.viewer];
  return '<span class="tag">PROTOTYPE</span><span class="pb-t">Review tables · ' + esc(NOW.day) + '</span><span class="grow"></span>'
    + '<button class="pbb" data-act="protoMenu" aria-haspopup="menu">Viewing as ' + esc(p.name) + ' ' + I('chevD', 'ico-12') + '</button>';
}
function renderMain() {
  switch (S.page) {
    case 'home': return renderHome();
    case 'chat': return renderChatPage();
    case 'table': return renderSharedTable();
    case 'templates': return renderTemplates();
    case 'playbooks': return renderPlaybooks();
    case 'playbook': return renderPlaybook();
    case 'vault': return renderVault();
    case 'stub': return renderStub();
  }
  return '';
}

/* ---------- rail ---------- */
var NAV = [['Playbooks', 'i-playbooks', 'playbooks'], ['Templates', 'i-templates', 'templates'], ['Intake', 'i-intake', 'stub'], ['Agents', 'i-agents', 'stub'], ['Vault', 'i-vault', 'vault'], ['Contracts', 'i-requests', 'stub'], ['Projects', 'i-projects', 'stub']];
function tableChip(T) {
  var k = counts(T);
  if (T.run.active) return '<span class="h-chip"><span class="dot"></span>' + I('table', 'ico-12') + '<span class="h-chip-t">' + esc(T.name) + '</span></span>';
  return '<span class="h-chip">' + I('table', 'ico-12') + '<span class="h-chip-t">' + esc(T.name) + '</span></span>';
}
function renderRail() {
  var min = $('#app').classList.contains('rail-min');
  var h = '<div class="rail-head"><span class="brand" role="img" aria-label="Clavia"' + (min ? ' data-act="railOpen" data-tip="Open sidebar"' : '') + '><svg class="brand-q" viewBox="0 0 48 48" aria-hidden="true"><use href="#q-rail"/></svg><span class="brand-w">Clavia</span></span>'
    + '<button class="icon-btn" data-act="railMin" aria-label="Collapse sidebar"><svg class="ico-20" viewBox="0 0 20 20"><use href="#i-collapse"/></svg></button></div>';
  h += '<nav class="rail-nav" aria-label="Main"><button class="rail-item" data-act="newChat"' + (S.page === 'home' ? ' aria-current="page"' : '') + '><svg viewBox="0 0 16 16"><use href="#i-plus"/></svg><span class="lbl">New chat</span></button>';
  NAV.forEach(function (n) { var cur = S.page === n[2] && (n[2] !== 'stub' || S.stub === n[0]) || (n[2] === 'playbooks' && S.page === 'playbook'); h += '<button class="rail-item" data-act="nav" data-arg="' + n[2] + '|' + n[0] + '"' + (cur ? ' aria-current="page"' : '') + '><svg viewBox="0 0 16 16"><use href="#' + n[1] + '"/></svg><span class="lbl">' + n[0] + '</span></button>'; });
  h += '</nav><div class="rail-sec"><div class="rail-sec-h"><span>History</span><span class="rail-sec-t"><button data-act="stub" data-arg="See all">See all</button><button class="rail-fold" data-act="histFold" aria-expanded="' + !S.histFold + '" aria-label="' + (S.histFold ? 'Show history' : 'Hide history') + '">' + I(S.histFold ? 'chevR' : 'chevD', 'ico-12') + '</button></span></div><div class="rail-hist" data-keep="hist"' + (S.histFold ? ' hidden' : '') + '>';
  var shared = TABLES.filter(function (T) { var a = access(T, S.viewer); return a && a !== 'owner'; });
  if (shared.length) {
    h += '<div class="rail-sub">Shared with you</div>';
    shared.forEach(function (T) {
      var cur = (S.page === 'table' || S.page === 'chat' && (getC(S.chatId) || {}).shared) && S.tableId === T.id, waiting = Object.keys(T.exceptions).some(function (id) { var e = T.exceptions[id]; return e.status === 'waiting' && e.approver === S.viewer; });
      h += '<button class="h-item" data-act="openShared" data-arg="' + T.id + '"' + (cur ? ' aria-current="page"' : '') + '><span class="t">' + esc(T.name) + '</span><span class="ago">' + (waiting || T.unseen[S.viewer] ? '<span class="h-new" role="img" aria-label="New"></span>' : av(T.owner, 'av-20')) + '</span>' + (T.run.active ? tableChip(T) : '') + (waiting ? '<span class="h-chip" style="color:var(--sand)">1 exception to approve</span>' : '') + '</button>';
    });
    h += '<div class="rail-sub">Your chats</div>';
  }
  CHATS.filter(function (c) { return c.owner === S.viewer && !c.shared; }).forEach(function (C) {
    var T = C.tableId && getT(C.tableId), cur = S.page === 'chat' && S.chatId === C.id;
    h += '<button class="h-item" data-act="openChatId" data-arg="' + C.id + '"' + (cur ? ' aria-current="page"' : '') + '><span class="t">' + esc(C.title) + '</span><span class="ago">' + (C.unseen ? '<span class="h-new" role="img" aria-label="Ready"></span>' : (C.created === NOW.label ? 'now' : '2d')) + '</span>' + (T && (C.title !== T.name || T.run.active) ? tableChip(T) : '') + '</button>';
  });
  (OLDCHATS[S.viewer] || []).forEach(function (x) { var p = x.split('|'); h += '<button class="h-item" data-act="stub" data-arg="That chat"><span class="t">' + p[0] + '</span><span class="ago">' + p[1] + '</span></button>'; });
  h += '</div></div><button class="rail-user" data-act="userMenu" aria-haspopup="menu">' + av(S.viewer, 'av-28') + '<span class="nm">' + esc(PEOPLE[S.viewer].name) + '</span></button>';
  return h;
}
var OLDCHATS = {
  matt: ['Kestrel renewal position brief|6h', 'Renewal season – what is at risk|1d', 'Where the Brightpath sign-off is stuck|1d', 'Vantage – the residency answer|2d', 'Redwood – who owns it now|3d'],
  grace: ['Acme redline – liability position|1h', 'Harbor Retail’s changes to our DPA|5h', 'NDA on Birch Labs’ paper|1d', 'Mutual NDA with Gulf Trading|2d'],
  roger: ['Board update on legal spend|3h', 'Approvals waiting this week|1d'],
  sofia: ['Column set for supplier reviews|2h', 'Intake routing rules|1d', 'Template clean-up plan|3d'],
  priya: ['Brightline price increase|4h', 'Supplier onboarding checklist|2d']
};

/* ---------- menus, dialogs, toasts ---------- */
function renderOver() {
  /* every overlay keeps its own slot, so one appearing or going never rebuilds another (a rebuilt dialog replayed its opening animation: a blink) */
  var slot = function (k, h) { return '<div class="ov-slot" id="ov-' + k + '">' + h + '</div>'; };
  return slot('modal', S.modal ? '<div class="scrim" data-act="scrim"><div class="dlg ' + (S.modal.cls || '') + '" role="dialog" aria-modal="true" aria-labelledby="dlg-t" data-stop>' + (MODALS[S.modal.kind] ? MODALS[S.modal.kind]() : S.modal.html) + '</div></div>' : '')
    + slot('pop', showPop() ? renderPop() : '')
    + slot('menu', S.menu ? renderMenu() : '')
    + slot('toast', S.toast ? '<div class="toast" role="status"><span>' + esc(S.toast.t) + '</span>' + (S.toast.undo ? '<button data-act="undo">Undo</button>' : '') + (S.toast.go ? '<button data-act="' + S.toast.go.act + '" data-arg="' + esc(S.toast.go.arg) + '">' + esc(S.toast.go.label) + '</button>' : '') + '</div>' : '')
    + slot('notes', S.notes ? renderNotes() : '');
}
var MODALS = {};
function renderMenu() {
  var m = S.menu, h = '<div class="menu ' + (m.cls || '') + '" role="menu" style="left:' + m.x + 'px;' + (m.up != null ? 'bottom:' + m.up + 'px' : 'top:' + m.y + 'px') + (m.maxH ? ';max-height:' + m.maxH + 'px;overflow-y:auto' : '') + '" data-stop>';
  if (m.html) return h + m.html() + '</div>';
  m.items.forEach(function (it) {
    if (it === '-') { h += '<div class="msep"></div>'; return; }
    if (it.head) { h += '<div class="mh">' + esc(it.head) + '</div>'; return; }
    h += '<button class="mi' + (it.danger ? ' danger' : '') + (it.on ? ' on' : '') + '" role="menuitem' + (it.check != null ? 'checkbox" aria-checked="' + !!it.check : '') + '" data-act="' + it.act + '" data-arg="' + esc(it.arg == null ? '' : it.arg) + '"' + (it.disabled ? ' disabled' : '') + '>'
      + (it.check != null ? '<span class="chk" aria-hidden="true" style="opacity:1;margin:0">' + (it.check ? I('check', 'ico-12') : '') + '</span>' : it.avatar ? av(it.avatar, 'av-20') : it.icon ? I(it.icon) : '') + '<span class="mt">' + esc(it.t) + '</span>' + (it.sub ? '<span class="sub">' + esc(it.sub) + '</span>' : '') + '</button>';
  });
  return h + '</div>';
}
function openMenu(anchor, items, kind, data, opts) {
  opts = opts || {};
  var w = opts.w || 250, hgt = opts.h || (Array.isArray(items) ? items.length * 36 + 12 : 300);
  S.menu = { items: Array.isArray(items) ? items : null, html: Array.isArray(items) ? null : items, kind: kind, data: data, cls: opts.cls };
  menuPlace(anchor.getBoundingClientRect(), w, hgt, opts);
  render();
  /* the redraw can move the button (a dialog that grows, a list that scrolls): find it again and place the menu against it */
  var key = anchor.dataset && anchor.dataset.act, b1 = S.menu.anchor, again = null, best = 1e9;
  if (key && opts.x == null && opts.y == null) [].forEach.call(document.querySelectorAll('[data-act="' + key + '"]'), function (e) {
    if (e.closest('.menu') || (e.dataset.arg || '') !== (anchor.dataset.arg || '')) return;
    var r = e.getBoundingClientRect(), d = Math.abs(r.top - b1.top) + Math.abs(r.left - b1.left); if (r.width && d < best) { best = d; again = e; }
  });
  if (again && best > 1) { menuPlace(again.getBoundingClientRect(), w, hgt, opts); render(); }
  var f = $('.menu .mi:not([disabled]), .menu input'); if (f && !opts.noFocus) f.focus();
}
/* below the button if it fits; else above it, pinned by its bottom edge so it stays against the button when it
   gets shorter (a search that narrows the list); if neither fits, the roomier side, with the menu scrolling inside */
function menuPlace(b, w, hgt, opts) {
  var m = S.menu, below = innerHeight - b.bottom - 12, above = b.top - 12;
  m.anchor = { top: b.top, left: b.left }; m.x = Math.max(8, Math.min(b.left, innerWidth - w - 8)); m.up = null; m.maxH = null; m.y = b.bottom + 4;
  if (hgt > below) {
    if (hgt <= above || above > below) { m.up = Math.round(innerHeight - b.top + 4); if (hgt > above) m.maxH = Math.floor(above); }
    else m.maxH = Math.floor(below);
  }
  if (opts.x != null) m.x = opts.x; if (opts.y != null) { m.y = opts.y; m.up = null; m.maxH = null; }
}
var toastTimer = null, UNDO = null;
function toast(t, undo, go) {
  /* short confirmations (three words or fewer) carry no full stop: Copied, Verified, Column saved */
  if (typeof t === 'string' && /^[^.]+\.$/.test(t) && t.split(/\s+/).length <= 3) t = t.slice(0, -1);
  S.toast = { t: t, undo: !!undo, go: go }; UNDO = undo || null;
  clearTimeout(toastTimer); toastTimer = setTimeout(function () { S.toast = null; UNDO = null; softRender(); }, undo || go ? 6500 : 3800);
  render();
}
function notify(t, go) { toast(t, null, go); }
function modal(kind, data, cls) { S.modal = Object.assign({ kind: kind, cls: cls }, data || {}); S.menu = null; render(); var f = $('.dlg [autofocus]') || $('.dlg input:not([type=checkbox]):not([type=file]), .dlg textarea') || $('.dlg .btn'); if (f) f.focus(); }
function closeModal() {
  if (S.modal && S.modal.kind === 'saveSet' && typeof ssBack === 'function' && ssBack()) return;
  /* Add columns with work in it asks before throwing the work away */
  if (S.modal && S.modal.kind === 'cols' && S.cols && !S.cols.discarding && colsPending() > 0) { S.cols.askDiscard = true; render(); return; }
  S.modal = null; render();
}
function colsPending() { var c = S.cols; if (!c || c.o.mode === 'proposal') return 0; return workOn().filter(function (k) { return c.orig.indexOf(k) < 0; }).length + c.rows.filter(function (d) { return d.q.trim() || d.name.trim(); }).length; }
function confirmBox(title, body, okLabel, onOk, note) {
  S.modal = { kind: '', html: '<h3 id="dlg-t">' + esc(title) + '</h3><p>' + esc(body) + '</p>' + (note ? '<p class="dep-note">' + esc(note) + '</p>' : '') + '<div class="f"><button class="btn" data-act="closeModal">Cancel</button><button class="btn btn-d" data-act="modalOk">' + esc(okLabel) + '</button></div>', ok: onOk };
  render(); var b = $('.dlg .btn-d'); if (b) b.focus();
}

/* ---------- person menu: switch person, skip ahead, notes ---------- */
ACTS({
  userMenu: function (el) {
    var p = PEOPLE[S.viewer];
    openMenu(el, [{ head: p.name + ' · ' + p.role }, '-', { t: 'Settings', act: 'stub', arg: 'Settings', icon: 'gear' }, { t: 'Connectors', act: 'stub', arg: 'Connectors', icon: 'link' }, '-', { t: 'Sign out', act: 'stub', arg: 'Signing out', icon: 'logout' }], 'acct', null, { w: 312, h: 200, cls: 'acct', x: ($('#app').classList.contains('rail-min') ? 56 : 280) + 8, y: Math.max(8, innerHeight - 212) });
  },
  protoMenu: function (el) {
    var items = [{ head: 'View as' }];
    ['matt', 'grace', 'roger', 'sofia', 'priya'].forEach(function (id) { items.push({ t: PEOPLE[id].name, sub: PEOPLE[id].role, act: 'viewAs', arg: id, avatar: id, on: S.viewer === id }); });
    items.push('-', { head: 'Time and notes' });
    if (NOW.label === '26 Oct') items.push({ t: 'Skip to Wednesday 28 Oct', sub: 'Grace has verified 512', act: 'skipAhead', icon: 'fastfwd' });
    items.push({ t: S.notes ? 'Hide design notes' : 'Show design notes', act: 'notes', icon: 'note' }, { t: 'Start again', act: 'resetAll', icon: 'reset' });
    openMenu(el, items, 'user', null, { w: 300, h: 420 });
  },
  viewAs: function (el) { var v = el.dataset.arg; S.menu = null; S.viewer = v; S.page = 'home'; S.chatId = null; S.tableId = null; S.tableOpen = false; S.panel = false; S.pop = false; S.sel = null; S.doc = null; S.queue = null; render(); toast('You are now ' + PEOPLE[v].name + ', ' + PEOPLE[v].role.toLowerCase() + '.'); },
  skipAhead: function () { S.menu = null; var T = jumpToWednesday(); render(); toast('It is now Wednesday 28 Oct. Grace has verified 512 of 672 answers in ' + T.name + '.'); },
  resetAll: function () { S.menu = null; confirmBox('Start again?', 'This clears every chat, table and change made in this prototype, and goes back to Monday 26 Oct.', 'Start again', function () { location.reload(); }); },
  notes: function () { S.menu = null; S.notes = !S.notes; S.hot = null; render(); },
  hotNote: function (el) { S.hot = +el.dataset.arg; render(); var n = $('.note[data-note="' + S.hot + '"]'); if (n) n.scrollIntoView({ block: 'nearest' }); },
  railMin: function () { S.railMin = !S.railMin; render(); },
  railOpen: function () { S.railMin = false; render(); },
  newChat: function () { S.page = 'home'; S.chatId = null; S.tableId = null; S.tableOpen = false; S.panel = false; S.pop = false; S.sel = null; S.doc = null; S.queue = null; render(); var t = $('#cmp-home'); if (t) t.focus(); },
  nav: function (el) { var a = el.dataset.arg.split('|'); S.page = a[0]; S.stub = a[1]; S.tableId = null; S.tableOpen = false; S.panel = false; S.pop = false; S.doc = null; S.queue = null; if (a[0] === 'vault') S.vaultId = null; render(); },
  stub: function (el) { toast((el.dataset.arg || 'That') + ' works as it does in Clavia today. It is not part of this prototype.'); },
  closeModal: function () { closeModal(); },
  scrim: function (el, e) { if (e.target === el) closeModal(); },
  modalOk: function () { var f = S.modal.ok; S.modal = null; f(); render(); },
  undo: function () { if (UNDO) { var u = UNDO; UNDO = null; S.toast = null; u(); render(); } }
});

/* ---------- events ---------- */
document.addEventListener('click', function (e) {
  if (e.target.closest('.pk-pop label')) { e.stopPropagation(); return; }
  if (S.pick && S.pick.openF && !e.target.closest('.pkfw')) { S.pick.openF = null; if (!e.target.closest('[data-act]:not(.scrim),[data-change],[data-in],label,input,select')) { render(); return; } }
}, true);
/* double-click a cell to edit its answer in place: Enter or leaving the cell saves, Esc cancels */
function inlineOk(T, r, c) { var x = T && T.cells[r] && T.cells[r][c]; return !!(x && modeOf(T) !== 'view' && c !== 'pb' && c !== 'dead' && !x.manual && x.state !== 'ur'); }
document.addEventListener('dblclick', function (e) {
  var td = e.target.closest && e.target.closest('td.cell'); if (!td || e.target.closest('.cell-inp')) return;
  var T = curT(), r = +td.dataset.r, c = td.dataset.c; if (!inlineOk(T, r, c)) return;
  S.sel = { r: r, c: c }; S.pop = false; S.panel = false; S.inline = { r: r, c: c }; render();
  var i = $('#cell-inp'); if (i) { i.focus(); i.select(); }
});
document.addEventListener('keydown', function (e) { if (e.target.id === 'cell-inp' && e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); S.inline = null; render(); } }, true);
document.addEventListener('focusout', function (e) { if (e.target.id === 'cell-inp' && S.inline) ACT.inlineSave(e.target); });
document.addEventListener('click', function (e) {
  var el = e.target.closest('[data-act]');
  if (S.menu && !e.target.closest('.menu') && !(el && /Menu$/.test(el.dataset.act))) { S.menu = null; if (!el) { render(); return; } }
  if (!el || el.disabled || el.getAttribute('aria-disabled') === 'true') return;
  var fn = ACT[el.dataset.act]; if (!fn) return;
  if (el.closest('.menu') && !el.dataset.keepMenu) S.menu = null;
  S.kbClick = e.detail === 0;
  if (el.tagName !== 'INPUT' && el.tagName !== 'LABEL' && el.tagName !== 'SELECT' && !(el.dataset.act === 'scrim' && e.target.closest('label, input, select, textarea'))) e.preventDefault();
  fn(el, e);
});
document.addEventListener('input', function (e) { var k = e.target.dataset.in; if (k && INPUT[k]) INPUT[k](e.target, e); });
document.addEventListener('change', function (e) { var k = e.target.dataset.change; if (k && CHANGE[k]) CHANGE[k](e.target, e); });
var INPUT = {}, CHANGE = {};
document.addEventListener('submit', function (e) { e.preventDefault(); });
document.addEventListener('keydown', function (e) {
  var tag = (e.target.tagName || '').toLowerCase(), typing = tag === 'input' || tag === 'textarea' || tag === 'select';
  if (e.key === 'Enter' && e.target.dataset && e.target.dataset.enter && !e.shiftKey) { e.preventDefault(); var f = ACT[e.target.dataset.enter]; if (f) f(e.target, e); return; }
  if (e.key === 'Escape') { escTop(); e.preventDefault(); return; }
  if (S.queue && !typing && !e.metaKey && !e.ctrlKey && !S.modal) { if (queueKey(e)) { e.preventDefault(); return; } }
  if (e.target.matches && e.target.matches('td.cell')) { gridKey(e); return; }
  if (e.target.matches && e.target.matches('.ai') && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); ACT.docCell(e.target); return; }
  if (e.target.matches && e.target.matches('.divider') && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { S.doc.ansW = Math.max(280, Math.min(640, S.doc.ansW + (e.key === 'ArrowLeft' ? 20 : -20))); S.doc.ansManual = true; S.focus = '.divider'; render(); e.preventDefault(); }
  if (e.target.closest && e.target.closest('.menu') && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
    var its = $$('.menu .mi:not([disabled])'), i = its.indexOf(document.activeElement); i = (i + (e.key === 'ArrowDown' ? 1 : -1) + its.length) % its.length; its[i].focus(); e.preventDefault();
  }
});
function escTop() {
  if (S.menu) { S.menu = null; render(); return; }
  if (S.modal) { closeModal(); return; }
  if (S.editing) { S.editing = false; render(); return; }
  if (S.doc) { ACT.closeDoc(); return; }
  if (S.queue) { ACT.exitQueue(); return; }
  if (S.pop) { ACT.closePop(); return; }
  if (S.panel) { ACT.closePanel(); return; }
  var T = curT(); if (T && V(T).full) { setFull(T, false); render(); return; }
  if (S.notes) { S.notes = false; render(); return; }
  if (T && Object.keys(V(T).rowsSel).some(function (id) { return V(T).rowsSel[id]; })) { V(T).rowsSel = {}; render(); return; }
}
/* B27: drag a column header's right edge to set its width (120–480px) */
document.addEventListener('pointerdown', function (e) {
  var h = e.target.closest && e.target.closest('.col-rs'); if (!h) return;
  e.preventDefault(); e.stopPropagation();
  var T = curT(), k = h.dataset.rs, th = h.closest('th'), x0 = e.clientX, w0 = th.getBoundingClientRect().width, v = V(T), raf = 0;
  function mv(ev) { var w = Math.round(Math.max(120, Math.min(480, w0 + ev.clientX - x0))); v.colW = Object.assign({}, v.colW || {}); v.colW[k] = w; if (!raf) raf = requestAnimationFrame(function () { raf = 0; render(); }); }
  function up() { document.removeEventListener('pointermove', mv); document.removeEventListener('pointerup', up); document.body.classList.remove('col-drag'); render(); }
  document.body.classList.add('col-drag'); document.addEventListener('pointermove', mv); document.addEventListener('pointerup', up);
}, true);
document.addEventListener('pointerdown', function (e) {
  var d = e.target.closest('[data-drag="ans"]'); if (!d) return;
  e.preventDefault(); var body = d.parentElement, right = body.getBoundingClientRect().right;
  function mv(ev) { var lst = body.querySelector('.dv-list'), room = body.getBoundingClientRect().width - (lst ? lst.getBoundingClientRect().width : 0) - 380 - 8; var w = Math.round(Math.max(280, Math.min(640, room, right - ev.clientX))); S.doc.ansW = w; S.doc.ansManual = true; body.style.setProperty('--ans-w', w + 'px'); d.setAttribute('aria-valuenow', Math.round(w)); fitPapers(); }
  function up() { document.removeEventListener('pointermove', mv); document.removeEventListener('pointerup', up); }
  document.addEventListener('pointermove', mv); document.addEventListener('pointerup', up);
});
/* scroll the grid only as far as needed to show a cell, keeping it clear of the fixed Name column */
function revealCell(td) {
  var g = td.closest('.gs'); if (!g) return;
  var gb = g.getBoundingClientRect(), b = td.getBoundingClientRect(), rh = g.querySelector('td.rh'), left = gb.left + (rh ? rh.getBoundingClientRect().width : 0);
  if (b.left < left) g.scrollLeft -= left - b.left + 8; else if (b.right > gb.right) g.scrollLeft += Math.min(b.right - gb.right + 8, b.left - left);
}
/* the grid never stays scrolled sideways once everything fits */
function unscrollGrid() {
  var g = $('.gs'); if (!g || !g.scrollLeft) return;
  if (g.scrollWidth <= g.clientWidth + 1) { g.scrollLeft = 0; return; }
  /* never leave a column half hidden under the fixed Name column: snap to the start of that column */
  var rh = g.querySelector('th.rh'), rw = rh ? rh.offsetWidth : 0, sl = g.scrollLeft;
  g.querySelectorAll('thead th:not(.rh)').forEach(function (th) { var x = th.offsetLeft - rw; if (x < sl - 1 && x + th.offsetWidth > sl + 1) g.scrollLeft = Math.max(0, x); });
}
var tipEl = null, tipOff = null;
/* a tooltip goes as soon as its button is pressed (its menu or dialog takes over), and stays away until the pointer leaves that button */
document.addEventListener('pointerdown', function (e) { if (tipEl) { tipEl.remove(); tipEl = null; } tipOff = e.target.closest && e.target.closest('[data-tip]'); }, true);
document.addEventListener('mouseover', function (e) {
  var t = e.target.closest('[data-tip]');
  if (t && t === tipOff) return;
  tipOff = null;
  if (!t) { if (tipEl) { tipEl.remove(); tipEl = null; } return; }
  if (!tipEl) { tipEl = document.createElement('div'); tipEl.className = 'tipx'; tipEl.setAttribute('role', 'tooltip'); document.body.appendChild(tipEl); }
  tipEl.textContent = t.dataset.tip; var b = t.getBoundingClientRect();
  tipEl.style.left = Math.min(innerWidth - 220, Math.max(6, b.left + b.width / 2 - 40)) + 'px'; tipEl.style.top = (b.bottom + 6) + 'px';
});
window.addEventListener('resize', placePins);
document.addEventListener('scroll', function () { if (S.notes) placePins(); }, true);

document.addEventListener('focusout', function () { setTimeout(function () { if (S.dirty && !isTyping() && !S.menu && !S.modal) { S.dirty = false; render(); } }, 50); });

/* the document glides to the clause, however far it is, as a comment does on the request page */
function glideTo(box, t) {
  if (!box || !t) { if (t) t.scrollIntoView({ block: 'center' }); return; }
  var from = box.scrollTop, to = from + t.getBoundingClientRect().top - box.getBoundingClientRect().top - (box.clientHeight - t.offsetHeight) / 2;
  to = Math.max(0, Math.min(to, box.scrollHeight - box.clientHeight));
  var d = to - from; if (Math.abs(d) < 2) return;
  var ms = Math.min(900, 380 + Math.abs(d) / 12), t0 = null; box._glide = (box._glide || 0) + 1; var me = box._glide;
  var step = function (now) { if (box._glide !== me) return; if (t0 == null) t0 = now; var k = Math.min(1, (now - t0) / ms), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; box.scrollTop = from + d * e; if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
