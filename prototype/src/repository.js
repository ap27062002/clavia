/* ==================================================================
   Repository
   Every signed document the company keeps, in one list, in place of
   the Vault. What it does comes from the book, prd/part-6-vault:
   feat.repository-list, feat.repository-add, feat.repository-details
   and feat.repository-download-and-delete. The flow follows the PM's
   Repository board (claude.ai/artifact/GfeqU2oHL3dD9dk2T2Jesz, 12 Nov);
   the look is this app's own, built from parts it already has:

     the list      Intake's table, its chips and their menus, its range
                   calendar (mxFilterPop), its row ⋯ menu
     a document    Intake's request page: details on the left, the file
                   on the right, the same divider, the same field rows
     an upload     the one working card, with a line per file
     a delete      the shared confirm, then the message with Undo

   Loaded after modules.js and before app.js, so everything here runs at
   call time: h(), icon(), menu(), go(), state and save() live in app.js.
   ================================================================== */

const RP = {
  open: null,          // the document whose details page is showing
  list: { find: '', sort: { key: 'created', dir: -1 }, filters: {}, group: null, closed: {}, view: 'list' },
  imports: [],         // this person's files still being checked: the In process rows
  up: null,            // the newest upload, shown in the corner
  files: new Map(),    // the real files uploaded in this session, so Download gives them back
  pending: null,       // a delete still waiting out its Undo
  flash: null,         // a row that has just come back
  scroll: 0,           // where the list was, to come back to it
  hl: null,            // the custom field whose words are highlighted
  paint: null,         // repaints the list while it is on screen
};

function rpData() {
  if (!state.rp || state.rpSeedV !== RP_SEED_V) { state.rp = structuredClone(RP_SEED); state.rpSeedV = RP_SEED_V; save(); }
  return state.rp;
}
const rpDocs = () => rpData().docs;
const rpDoc = (id) => rpDocs().find(d => d.id === id) || null;

/* ── dates: every date reads "D Mon YYYY"; "today" is the browser's own ── */
const RP_MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const rpDay = (iso) => { if (String(iso).length > 10) { const t = new Date(iso); return new Date(t.getFullYear(), t.getMonth(), t.getDate()); }
  const [y, m, d] = String(iso).split('-').map(Number); return new Date(y, m - 1, d); };
const rpISO = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const rpToday = () => { const t = new Date(); t.setHours(0, 0, 0, 0); return t; };
const rpDate = (iso) => { if (!iso) return ''; const d = rpDay(iso); return `${d.getDate()} ${RP_MON[d.getMonth()]} ${d.getFullYear()}`; };

/* ── what is worked out each time a document is read ── */
/* Terminated while it has a termination date; Expired from the day after its End date unless it renews
   by itself; else Active. A document with no End date is never Expired. */
function rpStatus(d) {
  if (d.terminated) return 'Terminated';
  if (d.end && d.renewal !== 'Auto' && rpDay(d.end) < rpToday()) return 'Expired';
  return 'Active';
}
const rpWorkedOut = (d) => rpStatus({ ...d, terminated: null });
/* an auto-renewing document past its End date keeps that date, and says when it last rolled over */
function rpLastRenewal(d) {
  if (d.terminated || d.renewal !== 'Auto' || !d.end) return '';
  const t = rpToday(), e = rpDay(d.end);
  if (e >= t) return '';
  let k = e;
  for (let y = 1; ; y++) { const n = new Date(e.getFullYear() + y, e.getMonth(), e.getDate()); if (n >= t) break; k = n; }
  return `Auto-renewed on ${rpDate(rpISO(k))}`;
}
/* kept 7 years from its end: its termination date when ended early, else its End date (or the day Auto was switched off) */
function rpPastKeep(d) {
  let from = null;
  if (d.terminated) from = !d.end || d.renewal === 'Auto' || rpDay(d.terminated) <= rpDay(d.end) ? d.terminated : d.end;
  else if (d.end && d.renewal !== 'Auto') from = d.offAuto && rpDay(d.offAuto) > rpDay(d.end) ? d.offAuto : d.end;
  if (!from) return false;
  const f = rpDay(from);
  return new Date(f.getFullYear() + 7, f.getMonth(), f.getDate()) <= rpToday();
}
const RP_END = ['In the next 90 days', 'Later', 'Already passed', 'No end date of its own'];
function rpEndBucket(d) {
  if (!d.end) return RP_END[3];
  const n = Math.round((rpDay(d.end) - rpToday()) / 864e5);
  return n < 0 ? RP_END[2] : n <= 90 ? RP_END[0] : RP_END[1];
}

/* ── the marks: a status and a source each show an icon beside their word ── */
/* the Repository's own status marks (LB-854): three filled discs, each with a white sign. Intake keeps MX_HALF, MX_DONE and MX_CANCEL */
const RP_ST_ACTIVE = '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.5" fill="currentColor"/><path d="M5.4 8.2l1.8 1.8 3.5-3.7" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const RP_ST_EXPIRED = '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.5" fill="currentColor"/><path d="M5.3 8h5.4" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/></svg>';
const RP_ST_TERMINATED = '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.5" fill="currentColor"/><path d="M5.9 5.9l4.2 4.2M10.1 5.9l-4.2 4.2" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/></svg>';
const rpSt = (k) => ({ Active: { color: '#3A8457', svg: RP_ST_ACTIVE }, Expired: { color: '#9A968E', svg: RP_ST_EXPIRED }, Terminated: { color: '#B4472F', svg: RP_ST_TERMINATED } })[k];
const rpStatusEl = (k) => h('span', { class: 'pb-st mx-st', style: `--st:${rpSt(k).color}` }, h('span', { class: 'pb-st-ic', html: rpSt(k).svg }), k);
const RP_UP_IC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5" width="16" height="11" rx="1.8"/><path d="M2.5 19.5h19"/></svg>';
function rpSourceMark(k) {
  if (k === 'sharepoint') return h('img', { src: brandSrc('sharepoint'), alt: '' });
  if (k === 'google-drive') return h('img', { src: brandSrc('drive'), alt: '' });
  if (k === 'clavia') return h('span', { class: 'mx-dlg-q' }, quillEl('static', { cls: 'mx-dlg-qi' }));
  return h('span', { class: 'rp-src-up', html: RP_UP_IC });
}
const rpSource = (k) => h('span', { class: 'mx-srcc' }, rpSourceMark(k), RP_SOURCES[k]);
const rpTile = (ext) => mxTile('file', mxExt('x.' + (ext || 'pdf')));
const rpCut = (text) => h('span', { class: 'rp-cut', title: text }, text);
const rpNone = () => h('span', { class: 'mx-none' }, '—');
const RP_CHEV = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 6.5 8 10l3.5-3.5"/></svg>';
const RP_X = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M4 4l8 8M12 4l-8 8"/></svg>';
const RP_TICK = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m4 8.3 2.6 2.6L12 5.4"/></svg>';
/* the Group button's picture, as the design draws it: two rounded boxes, one over the other (LB-851) */
const RP_GROUP_ROWS = '<rect x="3.75" y="4.1" width="16.5" height="6.75" rx="1.9"/><rect x="3.75" y="13.1" width="16.5" height="6.75" rx="1.9"/>';
const RP_IC = (p, w = 16) => `<svg viewBox="0 0 24 24" width="${w}" height="${w}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
/* a group header's chevron and pictures, as the design draws them (LB-853): a small V, a building or layers on a 20px grid */
const RP_GRP_CHEV = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 4.5 10 8l-3.5 3.5"/></svg>';
const RP_GRP_PIC = (by) => `<svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="${by === 'counterparty'
  ? 'M1 18.8h18M2.2 18.8V2.6a1 1 0 0 1 1-1h7.2a1 1 0 0 1 1 1v16.2M11.4 7.2h5.2a1 1 0 0 1 1 1v10.6M5.8 5.5h3M5.8 9.5h3M5.8 13.5h3'
  : 'M10 2.5 18.5 6.25 10 10 1.5 6.25zM1.5 10.25 10 14l8.5-3.75M1.5 14.25 10 18l8.5-3.75'}"/></svg>`;
const RP_DL = '<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5"/><path d="M4.5 17v1.5A1.5 1.5 0 0 0 6 20h12a1.5 1.5 0 0 0 1.5-1.5V17"/>';

/* ── a small menu of our own, under its button: closes on a click outside or Escape ── */
function rpPop(anchor, pop, { align = 'left', width } = {}) {
  document.querySelectorAll('.rp-pop').forEach(p => p._close?.());
  pop.classList.add('rp-pop');
  document.body.append(pop);
  const r = anchor.getBoundingClientRect();
  if (width) pop.style.width = width + 'px';
  pop.style.top = (r.bottom + 6) + 'px';
  pop.style.left = (align === 'right' ? Math.max(12, r.right - pop.offsetWidth) : Math.max(12, Math.min(r.left, innerWidth - pop.offsetWidth - 12))) + 'px';
  anchor.setAttribute('aria-expanded', 'true');
  /* a click outside closes it, or hands it to the menu's own way of leaving (the Counterparty box keeps what was typed) */
  const out = (e) => { if (!pop.isConnected) return close(); if (!pop.contains(e.target) && !anchor.contains(e.target)) { if (pop._onOutside) pop._onOutside(); else close(); } };
  const esc = (e) => { if (!pop.isConnected) return close(); if (e.key === 'Escape') { e.stopPropagation(); e.preventDefault(); close(); anchor.focus?.(); } };
  function close() { removeEventListener('mousedown', out, true); removeEventListener('keydown', esc, true); if (!pop.isConnected) return; pop.remove(); anchor.setAttribute('aria-expanded', 'false'); }
  pop._close = close;
  addEventListener('mousedown', out, true); addEventListener('keydown', esc, true);
  return close;
}

/* ==================================================================
   The view: the list, or one document's details page in its place
   ================================================================== */
function repositoryView() {
  const d = RP.open && rpDoc(RP.open);
  if (RP.open && !d) RP.open = null;
  rpUpPaint();
  if (d) { const pg = rpPage(d); pg.append(RP.upEl); return pg; }
  const el = rpList();
  el.append(RP.upEl);
  const back = RP.scroll; RP.scroll = 0;
  if (back) requestAnimationFrame(() => { const v = document.getElementById('view'); if (v) v.scrollTop = back; });
  return el;
}
function rpOpen(id) {
  const x = RP.imports.find(i => i.id === id);
  if (x) { pbToast(`${x.name} is still being imported.`); return; }
  rpSettle();
  if (!RP.open) RP.scroll = document.getElementById('view')?.scrollTop || 0;
  RP.hl = null; RP.open = id; go('repository');
}
function rpBack() { RP.open = null; RP.hl = null; go('repository'); }
/* leaving the Repository, or opening a document, while "deleted." shows makes the delete final */
function rpSettle() {
  if (!RP.pending) return;
  clearTimeout(RP.pending.t);
  RP.files.delete(RP.pending.d.id);
  RP.pending = null;
  document.querySelector('.pb-toast')?.remove();
}
addEventListener('hashchange', () => { if (location.hash.slice(1) !== 'repository') { rpSettle(); RP.open = null; } });

/* ==================================================================
   The list
   ================================================================== */
const RP_COLS = [
  { key: 'name', label: 'Name', min: 'minmax(220px, 2.4fr)' },
  { key: 'counterparty', label: 'Counterparty', min: 'minmax(140px, 1.4fr)' },
  { key: 'type', label: 'Type', min: 'minmax(110px, 1fr)' },
  { key: 'status', label: 'Status', min: 'minmax(100px, 0.9fr)' },
  { key: 'end', label: 'End date', min: 'minmax(96px, 0.9fr)' },
  { key: 'source', label: 'Source', min: 'minmax(124px, 1fr)' },
];
const RP_FILTERS = [
  { key: 'counterparty', label: 'Counterparty', of: (d) => d.counterparty || '', none: 'No counterparty', order: (v) => v ? 0 : 1 },
  { key: 'type', label: 'Type', of: (d) => d.type },
  { key: 'status', label: 'Status', of: (d) => rpStatus(d), order: (v) => ['Active', 'Expired', 'Terminated'].indexOf(v),
    mark: (v) => h('span', { class: 'mx-st-mi mx-fpop-st', style: `color:${rpSt(v).color}`, html: rpSt(v).svg }) },
  { key: 'end', label: 'End date', of: (d) => rpEndBucket(d), fixed: RP_END, range: true, order: (v) => RP_END.indexOf(v),
    test: (v, d) => { if (!String(v).startsWith('range:')) return rpEndBucket(d) === v;
      const [, a, b] = v.split(':'); if (!d.end) return false; const e = rpDay(d.end); return e >= rpDay(a) && e <= rpDay(b); },
    label_of: (v) => String(v).startsWith('range:') ? `${rpDate(v.split(':')[1])} – ${rpDate(v.split(':')[2])}` : v },
  { key: 'source', label: 'Source', of: (d) => RP_SOURCES[d.source],
    mark: (v) => h('span', { class: 'mx-fpop-av rp-fpop-src' }, rpSourceMark(Object.keys(RP_SOURCES).find(k => RP_SOURCES[k] === v))) },
];

function rpList() {
  const st = RP.list;
  st.filters ||= {};
  const nameOf = (f, v) => (f.label_of ? f.label_of(v) : v) || f.none || '—';
  const passes = (d) => RP_FILTERS.every(f => !(st.filters[f.key]?.length) || (f.test ? st.filters[f.key].some(v => f.test(v, d)) : st.filters[f.key].includes(f.of(d))));
  const anyOn = () => RP_FILTERS.some(f => st.filters[f.key]?.length);
  const clearAll = () => { st.filters = {}; paint(); };
  const val = (d, k) => k === 'name' ? d.name.toLowerCase() : k === 'counterparty' ? (d.counterparty || '').toLowerCase() : k === 'type' ? d.type.toLowerCase()
    : k === 'status' ? ['Active', 'Expired', 'Terminated'].indexOf(rpStatus(d)) : k === 'end' ? (d.end || '') : k === 'source' ? RP_SOURCES[d.source].toLowerCase() : d.created;
  /* every heading sorts; an empty value stays at the bottom both ways */
  const cmp = (a, b) => { const { key, dir } = st.sort, x = val(a, key), y = val(b, key), bx = x === '', by = y === '';
    if (bx || by) return bx === by ? 0 : bx ? 1 : -1; return (x < y ? -1 : x > y ? 1 : 0) * dir; };

  /* ── the toolbar: All N, the five chips, Clear filters; Group and search on the right ── */
  const all = h('button', { class: 'mx-dd is-view rp-all', type: 'button', onclick: clearAll }, 'All', h('span', { class: 'mx-dd-n' }));
  const chips = RP_FILTERS.map(f => {
    const b = h('button', { class: 'mx-dd', type: 'button', 'aria-haspopup': 'true', 'aria-expanded': 'false',
      onclick: (e) => {
        e.stopPropagation();
        const open = document.querySelector('.mx-fpop');
        if (open && b.getAttribute('aria-expanded') === 'true') { open.remove(); b.setAttribute('aria-expanded', 'false'); return; }
        chips.forEach(c => c.setAttribute('aria-expanded', 'false'));
        mxFilterPop({ anchor: b, filters: RP_FILTERS, items: rpDocs(), st, only: f.key, onChange: paint, find: false });
      } });
    b._f = f;
    return b;
  });
  const clear = h('button', { class: 'mx-fclear rp-clear', type: 'button', onclick: clearAll }, 'Clear filters');
  const paintChips = () => {
    all.lastChild.textContent = String(rpDocs().length);
    for (const b of chips) {
      const f = b._f, on = st.filters[f.key] || [];
      b.classList.toggle('is-on', on.length > 0);
      b.replaceChildren(on.length ? `${f.label}: ${nameOf(f, on[0])}${on.length > 1 ? ' +' + (on.length - 1) : ''}` : f.label, h('span', { class: 'mx-dd-c', html: RP_CHEV }));
    }
    clear.hidden = !anyOn();
  };

  const GROUPS = { counterparty: 'Counterparty', type: 'Type' };
  const groupBtn = h('button', { class: 'mx-dd rp-group', type: 'button', 'aria-haspopup': 'menu', 'aria-expanded': 'false', onclick: (e) => { e.stopPropagation(); openGroup(); } });
  const openGroup = () => {
    const opt = (k) => {
      const on = st.group === k;
      return h('div', { class: 'rp-gopt' + (on ? ' is-on' : '') },
        h('button', { class: 'mx-fpop-opt' + (on ? ' is-on' : ''), type: 'button', role: 'menuitemradio', 'aria-checked': String(on),
          onclick: () => { close(); if (!on) { st.group = k; st.closed = {}; paint(); } } },
          h('span', { class: 'mx-fpop-t' }, GROUPS[k])),
        on ? h('button', { class: 'rp-gx', type: 'button', 'aria-label': 'Remove grouping', 'data-tip': 'Remove grouping', html: RP_X,
          onclick: () => { close(); st.group = null; paint(); } }) : null);
    };
    const pop = h('div', { class: 'mx-fpop is-one rp-gpop', role: 'menu', 'aria-label': 'Group' },
      h('div', { class: 'mx-fpop-secs' }, h('div', { class: 'mx-fpop-sec' }, opt('counterparty'), opt('type'))));
    const close = rpPop(groupBtn, pop, { align: 'right' });
  };
  const fold = h('button', { class: 'pbv-icon rp-fold', type: 'button', onclick: () => {
    const keys = groupsNow.map(g => g.key), anyShut = keys.some(k => st.closed[k]);
    st.closed = anyShut ? {} : Object.fromEntries(keys.map(k => [k, true])); paint(); } });
  let groupsNow = [];
  const paintGroupBtn = () => {
    groupBtn.classList.toggle('is-on', !!st.group);
    groupBtn.replaceChildren(h('span', { class: 'rp-group-ic', html: RP_IC(RP_GROUP_ROWS, 15) }), st.group ? `Group: ${GROUPS[st.group]}` : 'Group', h('span', { class: 'mx-dd-c', html: RP_CHEV }));
    fold.hidden = !st.group;
    const anyShut = groupsNow.some(g => st.closed[g.key]), say = anyShut ? 'Expand all' : 'Collapse all';
    fold.setAttribute('aria-label', say); fold.dataset.tip = say;
    fold.innerHTML = anyShut ? RP_IC('<path d="m7 9 5-5 5 5M7 15l5 5 5-5"/>', 15) : RP_IC('<path d="m7 4 5 5 5-5M7 20l5-5 5 5"/>', 15);
  };

  let qT = 0;
  const qIn = h('input', { type: 'search', placeholder: 'Search documents', 'aria-label': 'Search documents', value: st.find,
    oninput: (e) => { clearTimeout(qT); const v = e.target.value; qT = setTimeout(() => { st.find = v; paint(); }, 250); },
    onkeydown: (e) => { if (e.key === 'Escape' && e.target.value) { e.stopPropagation(); clearTimeout(qT); e.target.value = ''; st.find = ''; paint(); } } });
  const search = h('div', { class: 'pb-find pb-list-find is-open' },
    h('button', { class: 'pb-find-btn', type: 'button', tabindex: '-1', 'aria-hidden': 'true', html: PB_SVG.search, onclick: () => qIn.focus() }), qIn);
  /* ── the same two views the other libraries have ────────────
     The Repository was the one library left in rows only, because it
     renders its own table rather than going through mxTable — so the
     switch and the grid are wired here by hand, off the same state
     and the same classes, which is what keeps the two screens looking
     like one product. */
  const glide = h('span', { class: 'pb-seg-glide', 'aria-hidden': 'true' });
  const segBtns = [['grid', 'Grid view', PB_SVG.grid], ['list', 'List view', PB_SVG.list]]
    .map(([k, label, svg]) => h('button', { class: 'pb-seg-b', type: 'button', role: 'radio',
      'data-k': k, 'aria-label': label, 'data-tip': label, html: svg,
      onclick: () => { st.view = k; paint(); } }));
  const seg = h('div', { class: 'pb-seg', role: 'radiogroup', 'aria-label': 'View' }, ...segBtns, glide);
  const placeGlide = () => {
    const on = segBtns.find(b => b.dataset.k === st.view);
    if (!on?.offsetWidth) return;
    glide.style.width = on.offsetWidth + 'px';
    glide.style.transform = `translateX(${on.offsetLeft}px)`;
    glide.classList.add('is-placed');
  };
  const cards = h('div', { class: 'pb-cards rp-cards', hidden: true });

  const bar = h('div', { class: 'pb-bar-list rp-bar' },
    h('div', { class: 'mx-drops' }, all, h('span', { class: 'mx-drops-sep' }), ...chips, clear),
    h('div', { class: 'rp-bar-r' }, groupBtn, fold, search, seg));

  /* ── the table ── */
  const head = h('div', { class: 'pb-tr pb-thead', role: 'row' });
  const rows = h('div', { class: 'pb-tbody', role: 'rowgroup' });
  const empty = h('div', { class: 'pb-empty rp-empty' });
  const table = h('div', { class: 'pb-table', role: 'table', 'aria-label': 'Repository' }, head, rows, empty);
  let cols = RP_COLS;

  const rowMenu = (d, row) => (e) => {
    e.stopPropagation(); mxGlyphs();
    menu(e.currentTarget, [
      { label: 'View details', icon: 'files', run: () => rpOpen(d.id) },
      { label: 'Share', icon: 'share', run: () => rpShare(d) },
      { label: 'Download', icon: 'download', run: () => rpDownload(d) },
      { rule: true },
      { label: 'Delete', icon: 'trash', danger: true, run: () => rpDelete(d, row) },
    ]);
  };
  /* ── a signed agreement, as its own title page ─────────────
     The other libraries' covers are miniatures of something we hold
     the text of — a playbook's clause topics, a template's body. A
     document in the Repository is a signed PDF whose text we do not
     keep, so inventing clause headings for the cover would be putting
     words into an agreement. What a first page actually carries is
     what we do know: the agreement's title, what kind of agreement it
     is in full, and the record — who it is with, when it was signed,
     when it ends. So the cover is the title page, and every line on
     it is true. */
  const cardEl = (d) => mxDocCard({
    name: d.name,
    desc: RP_TYPE_LONG[d.type] || d.type,
    /* the lines are the fields the reading actually found in this
       document — Effective date, Governing law, Term — so the cover
       is a miniature of what we hold rather than a guess at what the
       agreement says. A scan nothing could be read out of gets the
       record's own four, which is the honest answer for it. */
    lines: (d.fields || []).length
      ? d.fields.map(f => f.key)
      : [d.counterparty ? 'Between' : null, d.signed ? 'Signed' : null,
         d.end ? 'Term' : null].filter(Boolean),
    meta: [
      h('span', { class: 'rp-card-st' }, rpStatusEl(rpStatus(d))),
      h('span', {}, d.counterparty || 'No counterparty'),
      d.end ? h('span', {}, rpDate(d.end)) : null,
    ].filter(Boolean),
    open: () => rpOpen(d.id),
    menu: (btn, card) => menu(btn, [
      { label: 'View details', icon: 'files', run: () => rpOpen(d.id) },
      { label: 'Share', icon: 'share', run: () => rpShare(d) },
      { label: 'Download', icon: 'download', run: () => rpDownload(d) },
      { rule: true },
      { label: 'Delete', icon: 'trash', danger: true, run: () => rpDelete(d, card) },
    ]),
  });

  const cellOf = (k, d) => k === 'name' ? [rpTile(d.ext), h('span', { class: 'pb-row-name', title: d.name }, d.name)]
    : k === 'counterparty' ? (d.counterparty ? rpCut(d.counterparty) : rpNone())
    : k === 'type' ? rpCut(d.type)
    : k === 'status' ? rpStatusEl(rpStatus(d))
    : k === 'end' ? (d.end ? h('span', { class: 'mx-due' }, rpDate(d.end)) : rpNone())
    : rpSource(d.source);
  const line = (cells, act) => [...cells.map((c, i) => h('span', { class: 'pb-td rp-c-' + cols[i].key + (i === 0 ? ' pb-td-name' : ''), role: 'cell' }, c)),
    h('span', { class: 'pb-td pb-td-act', role: 'cell' }, act)];
  const rowEl = (d, inGrp = false) => {
    const more = h('button', { class: 'pb-row-more', type: 'button', 'aria-label': `Actions for ${d.name}`, 'aria-haspopup': 'menu', 'data-tip': 'More Actions', html: PB_SVG.dots });
    const row = h('div', { class: 'pb-tr pb-row' + (inGrp ? ' is-in-grp' : '') + (RP.flash === d.id ? ' is-new' : ''), role: 'row', tabindex: '0', 'data-id': d.id,
      onclick: () => rpOpen(d.id), onkeydown: (e) => { if (e.key === 'Enter' && e.target === row) rpOpen(d.id); } },
      ...line(cols.map(c => cellOf(c.key, d)), more));
    more.onclick = rowMenu(d, row);
    return row;
  };
  /* a file of yours still being checked: at the top, its name and In process, nothing else, and it does not open */
  const procEl = (x) => {
    const say = () => pbToast(`${x.name} is still being imported.`);
    const more = h('button', { class: 'pb-row-more', type: 'button', 'aria-label': `Actions for ${x.name}`, 'aria-haspopup': 'menu', 'data-tip': 'More Actions', html: PB_SVG.dots,
      onclick: (e) => { e.stopPropagation(); mxGlyphs(); menu(more, [
        { label: 'View details', icon: 'files', run: say }, { label: 'Share', icon: 'share', run: say }, { label: 'Download', icon: 'download', run: say },
        { rule: true }, { label: 'Delete', icon: 'trash', danger: true, run: say }]); } });
    return h('div', { class: 'pb-tr pb-row is-proc', role: 'row', tabindex: '0', 'aria-disabled': 'true', onclick: say, onkeydown: (e) => { if (e.key === 'Enter') say(); } },
      ...line(cols.map((c, i) => i === 0 ? [rpTile(x.ext), h('span', { class: 'pb-row-name', title: x.name }, x.name),
        h('span', { class: 'rp-proc', role: 'status' }, h('span', { class: 'rp-proc-ic', html: WC_ICON.active }), 'In process')] : ''), more));
  };
  /* a group: its chevron, name and count, and Download ZIP under its ⋯ */
  const groupEl = (g, list) => {
    const open = !st.closed[g.key];
    const toggle = (to = !open) => { if (to) delete st.closed[g.key]; else st.closed[g.key] = true; paint(); requestAnimationFrame(() => rows.querySelector(`[data-g="${CSS.escape(g.key)}"]`)?.focus()); };
    const more = h('button', { class: 'pb-row-more', type: 'button', 'aria-label': `Actions for ${g.label}`, 'aria-haspopup': 'menu', 'data-tip': 'More Actions', html: PB_SVG.dots,
      onclick: (e) => { e.stopPropagation(); mxGlyphs(); menu(more, [{ label: 'Download ZIP', icon: 'download', run: () => rpZip(g.label, list) }]); } });
    return h('div', { class: 'pb-tr rp-grp' + (open ? '' : ' is-shut'), role: 'row', tabindex: '0', 'data-g': g.key, 'aria-expanded': String(open),
      'aria-label': `${g.label}, ${mxPlural(list.length, 'document')}`, onclick: () => toggle(),
      onkeydown: (e) => { if (e.target !== e.currentTarget) return;
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
        else if (e.key === 'ArrowLeft' && open) toggle(false); else if (e.key === 'ArrowRight' && !open) toggle(true); } },
      h('span', { class: 'rp-grp-in', role: 'cell' },
        h('span', { class: 'rp-grp-chev', html: RP_GRP_CHEV }), h('span', { class: 'rp-grp-ic', html: RP_GRP_PIC(st.group) }), h('span', { class: 'rp-grp-t' }, g.label),
        h('span', { class: 'rp-grp-n', 'aria-hidden': 'true' }, String(list.length)),
        h('span', { class: 'rp-grp-act' }, more)));
  };

  function paint() {
    paintChips();
    const q = st.find.trim().toLowerCase();
    const kept = rpDocs().filter(passes);
    const list = kept.filter(d => !q || [d.name, d.counterparty || '', d.type].join(' ').toLowerCase().includes(q)).sort(cmp);
    /* the column you group by is the group's name; it leaves the table */
    cols = RP_COLS.filter(c => c.key !== st.group);
    table.style.setProperty('--pb-cols', cols.map(c => c.min).join(' ') + ' 32px');
    head.replaceChildren(...cols.map(c => {
      const on = st.sort.key === c.key;
      return h('button', { class: 'pb-th rp-c-' + c.key + (on ? ' is-on' : ''), type: 'button', role: 'columnheader', 'aria-sort': on ? (st.sort.dir < 0 ? 'descending' : 'ascending') : 'none',
        onclick: () => { st.sort = on ? { key: c.key, dir: -st.sort.dir } : { key: c.key, dir: 1 }; paint(); } },
        c.label, h('span', { class: 'pb-th-ar', 'data-dir': on ? st.sort.dir : 0, html: PB_SVG.chev }));
    }), h('span', { class: 'pb-th pb-th-act', role: 'columnheader', 'aria-label': 'Actions' }));
    const mine = RP.imports.filter(x => x.state === 'process').map(procEl);
    let body = [];
    groupsNow = [];
    if (st.group) {
      const by = new Map();
      for (const d of list) { const k = (st.group === 'counterparty' ? d.counterparty : d.type) || ''; (by.get(k) || by.set(k, []).get(k)).push(d); }
      groupsNow = [...by.keys()].sort((a, b) => (!a) - (!b) || a.localeCompare(b)).map(k => ({ key: k || '~none', label: k || 'No counterparty', list: by.get(k) }));
      body = groupsNow.flatMap(g => [groupEl(g, g.list), ...(st.closed[g.key] ? [] : g.list.map(d => rowEl(d, true)))]);
    } else body = list.map(d => rowEl(d));   // map passes the index too, which read as "in a group"
    rows.replaceChildren(...mine, ...body);
    /* ── grid: the same list, the same groups ───────────────
       Grouping is this screen's own, and dropping it in grid view
       would make the switch lose you your place. So a group keeps its
       heading over its own block of covers, and a group you shut
       stays shut in both views. */
    const grid = st.view === 'grid';
    if (grid) {
      cards.replaceChildren(...(groupsNow.length
        ? groupsNow.flatMap(g => [
            h('div', { class: 'rp-cards-h' },
              h('span', { class: 'rp-grp-ic', html: RP_GRP_PIC(st.group) }),
              h('span', { class: 'rp-grp-t' }, g.label),
              h('span', { class: 'rp-grp-n' }, String(g.list.length))),
            st.closed[g.key] ? null : h('div', { class: 'rp-cards-g' }, ...g.list.map(cardEl)),
          ]).filter(Boolean)
        : list.map(cardEl)));
    } else cards.replaceChildren();
    cards.hidden = !grid;
    /* in rows the table is the whole surface; in covers it is kept only
       for the empty state, which is the one thing a grid cannot say */
    table.hidden = grid && list.length > 0;
    head.hidden = grid;
    rows.hidden = grid;
    for (const b of segBtns) b.setAttribute('aria-checked', String(b.dataset.k === st.view));
    placeGlide();
    if (!glide.classList.contains('is-placed')) requestAnimationFrame(placeGlide);
    paintGroupBtn();
    empty.hidden = list.length > 0;
    empty.replaceChildren(...(list.length ? [] : !rpDocs().length ? [h('p', { class: 'rp-empty-t' }, 'No documents yet.')]
      : !kept.length ? [h('p', { class: 'rp-empty-t' }, 'No documents match these filters'),
          h('p', { class: 'rp-empty-s' }, 'Take a filter off, or clear them all to see every document in this view.'),
          h('button', { class: 'pb-btn', type: 'button', onclick: clearAll }, 'Clear filters')]
      : [h('p', { class: 'rp-empty-t' }, `Nothing matches “${st.find.trim()}”`), h('p', { class: 'rp-empty-s' }, 'Try another word, or clear the search.')]));
    pbFitWatch(table);
    RP.flash = null;
  }

  const upload = mxCta('Upload', (btn) => rpUploadMenu(btn), true);
  const page = h('div', { class: 'pb mx rp' },
    h('header', { class: 'lib-head pb-head' }, h('h1', { class: 'view-title' }, 'Repository'), upload),
    h('div', { class: 'pb-card has-filters rp-card' }, bar, table, cards));
  RP.paint = () => { if (page.isConnected) paint(); };
  paint();
  return page;
}

/* ── download: the stored file, in the format it came in; a group as one .zip ── */
function rpDownload(d) {
  const f = RP.files.get(d.id), name = `${d.name}.${d.ext}`;
  if (f) {
    const url = URL.createObjectURL(f), a = h('a', { href: url, download: name });
    document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000);
  }
  pbToast(`Downloading ${name}`);
}
function rpZip(label, list) {
  RP.zipping ||= new Set();
  if (RP.zipping.has(label)) return;   // that group's .zip is still being built
  const n = list.filter(d => rpDoc(d.id)).length;
  if (!n) { pbToast('Nothing to download yet.'); return; }
  RP.zipping.add(label); setTimeout(() => RP.zipping.delete(label), 2500);
  pbToast(`Downloading ${mxPlural(n, 'document')} from ${label} as one .zip file`);
}

/* ── delete: asked first; the row goes at once, and Undo stays while the message does ── */
function rpDelete(d, row) {
  pbConfirm({ title: `Delete “${d.name}”?`, lead: 'It is removed from the repository for everyone.', action: 'Delete', run: () => {
    rpSettle();
    const list = rpDocs(), at = list.indexOf(d);
    if (at < 0) return;
    list.splice(at, 1); save();
    if (row?.isConnected) pbLeave(row, () => RP.paint?.()); else RP.paint?.();
    pbToast(`${d.name} deleted.`, { label: 'Undo', run: () => {
      if (RP.pending?.d !== d) return;
      clearTimeout(RP.pending.t); RP.pending = null;
      list.splice(Math.min(at, list.length), 0, d); save(); RP.flash = d.id; RP.paint?.();
    } });
    RP.pending = { d, t: setTimeout(() => { if (RP.pending?.d === d) rpSettle(); }, 6000) };
  } });
}

/* ==================================================================
   Adding documents: Upload Files, or a pick from SharePoint or Google Drive
   ================================================================== */
function rpUploadMenu(btn) {
  GLYPHS.rpUpload ||= '<path d="M12 15.5V3.5M8 7.5l4-4 4 4"/><path d="M4 14v5a1.5 1.5 0 0 0 1.5 1.5h13A1.5 1.5 0 0 0 20 19v-5"/>';
  menu(btn, [
    { label: 'Upload Files', icon: 'rpUpload', run: rpChooseFiles },
    { rule: true },
    /* only the sources the platform has connected for the company */
    { label: 'SharePoint', html: pbBrand('sharepoint', 14), run: () => rpPicker('sharepoint') },
    { label: 'Google Drive', html: pbBrand('drive', 14), run: () => rpPicker('google-drive') },
  ]);
  openMenu?.querySelector('.menu-rule')?.replaceWith(h('div', { class: 'rp-menu-h' }, 'Add from'));
}
function rpChooseFiles() {
  const inp = h('input', { type: 'file', multiple: true, style: 'display:none',
    accept: '.pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    onchange: () => { const fs = [...inp.files]; inp.remove(); if (fs.length) rpStartBatch(fs.map(f => ({ name: f.name, raw: f })), 'device-upload'); } });
  document.body.append(inp); inp.click();
}
const rpAccepted = (n) => /\.(pdf|docx?)$/i.test(n);

/* the source's own picker, on the company account: tick files or a folder, then Add */
function rpPicker(src) {
  const p = RP_PICK[src], brand = src === 'sharepoint' ? 'sharepoint' : 'drive';
  const chosen = new Set();
  const dim = h('div', { class: 'pb-dim', onclick: (e) => { if (e.target === dim) close(); } });
  const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); close(); } };
  const close = () => { removeEventListener('keydown', onKey, true); dim.classList.add('is-closing'); setTimeout(() => dim.remove(), 150); };
  const add = h('button', { class: 'btn btn--primary', type: 'button', disabled: true, onclick: () => {
    close();
    const picked = p.items.filter((_, i) => chosen.has(i));
    const files = picked.flatMap(it => it.folder ? it.folder.filter(rpAccepted) : [it.name]);
    const skipped = picked.reduce((n, it) => n + (it.folder ? it.folder.filter(f => !rpAccepted(f)).length : 0), 0);
    rpStartBatch(files.map(name => ({ name })), src, { skipped });
  } }, 'Add');
  const rows = p.items.map((it, i) => {
    const b = h('button', { class: 'pb-src-f', type: 'button', role: 'checkbox', 'aria-checked': 'false',
      onclick: () => { chosen.has(i) ? chosen.delete(i) : chosen.add(i); b.setAttribute('aria-checked', String(chosen.has(i)));
        add.disabled = !chosen.size; add.textContent = chosen.size > 1 ? `Add ${chosen.size}` : 'Add'; } },
      h('span', { class: 'pb-src-box', html: PB_SVG.check }),
      it.folder ? h('span', { class: 'rp-pk-folder', html: RP_IC('<path d="M3.5 7.5A1.5 1.5 0 0 1 5 6h4l2 2h8a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 19H5a1.5 1.5 0 0 1-1.5-1.5z"/>', 16) }) : null,
      h('span', { class: 'pb-src-n' }, it.name),
      it.folder ? h('span', { class: 'mx-pick-sub' }, mxPlural(it.folder.length, 'item')) : null);
    return b;
  });
  dim.append(h('div', { class: 'pb-dlg pb-src', role: 'dialog', 'aria-modal': 'true', 'aria-label': RP_SOURCES[src] },
    h('header', { class: 'pb-dlg-head' },
      h('div', { class: 'pb-src-head' }, h('span', { class: 'pb-src-logo', html: pbBrand(brand, 22) }),
        h('span', {}, h('h2', { class: 'pb-dlg-t pb-src-t' }, RP_SOURCES[src]), h('span', { class: 'pb-src-where' }, p.where))),
      h('button', { class: 'pb-icon-btn', type: 'button', 'aria-label': 'Close', 'data-tip': 'Close', onclick: close, html: RP_X })),
    h('div', { class: 'pb-src-list' }, ...rows),
    h('footer', { class: 'pb-src-foot' }, h('button', { class: 'btn btn-quiet', type: 'button', onclick: close }, 'Cancel'), add)));
  document.body.append(dim);
  addEventListener('keydown', onKey, true);
  requestAnimationFrame(() => rows[0]?.focus());
}

/* ── every file is checked in six steps; files finish a few at a time, an added one is a row at once,
   a failed one waits in Upload details. Nothing shows in the list while it is still in process. ── */
const RP_STEPS = ['Reading files', 'Recognising text in scans', 'Checking signatures', 'Checking for duplicates', 'Matching type and counterparty', 'Extracting fields'];
const RP_WHY = [['unsigned', 'Not signed by all parties'], ['unread', 'Could not be read']];
/* the sample's way of failing: "draft" is not signed by every party; "damaged" or "corrupt" cannot be read, and only "corrupt" fails again */
const rpWhy = (x, again) => again ? (/corrupt/i.test(x.file) ? 'unread' : null)
  : x.raw && x.raw.size === 0 ? 'unread' : /draft|unsigned|redline/i.test(x.file) ? 'unsigned' : /damaged|corrupt/i.test(x.file) ? 'unread' : null;
function rpStartBatch(files, source, { skipped = 0, again = false } = {}) {
  const n = files.length;
  if (!n) { if (skipped) pbToast(`Nothing to upload: ${mxPlural(skipped, 'file')} skipped as ${skipped === 1 ? 'it was' : 'they were'} not PDF, DOC or DOCX.`); return; }
  const batch = { n, source, skipped, again, step: 0, done: 0, items: [], fails: [], retry: {} };
  for (const f of files) {
    const ext = (/\.(pdf|docx?)$/i.exec(f.name)?.[1] || 'pdf').toLowerCase();
    batch.items.push({ id: pbUid('imp'), file: f.name, name: f.name.replace(/\.(pdf|docx?)$/i, ''), ext, source, raw: f.raw || null, state: 'process', reason: null, batch });
  }
  RP.up = batch;   // the corner shows the newest upload
  rpUpPaint();
  const tick = (i) => {
    if (batch.cancelled) return;
    const upTo = Math.min(n, Math.round(n * i / RP_STEPS.length));
    for (const x of batch.items.slice(batch.done, upTo)) {
      const why = rpWhy(x, again);
      if (why) { x.state = 'failed'; x.reason = why; batch.fails.push(x); }   // kept while the corner shows it, so it can be tried again
      else { x.state = 'added'; x.doc = rpAddFrom(x); x.raw = null; }
    }
    batch.done = upTo; batch.step = Math.min(i, RP_STEPS.length - 1);
    if (i >= RP_STEPS.length) batch.over = true;
    RP.paint?.(); rpUpPaint(); batch.detPaint?.();
    if (!batch.over) setTimeout(() => tick(i + 1), 900);
  };
  setTimeout(() => tick(1), 700);
}
/* Cancel stops the upload and takes back what it already added, so nothing of it is added */
function rpCancel(b) {
  b.cancelled = true;
  const gone = new Set(b.items.map(x => x.doc?.id).filter(Boolean));
  const data = rpData(); data.docs = data.docs.filter(d => !gone.has(d.id)); gone.forEach(id => RP.files.delete(id)); save();
  if (RP.up === b) RP.up = null;
  b.detClose?.();
  rpUpPaint(); RP.paint?.();
  pbToast('Upload cancelled. Nothing was added.');
}
/* what the reading found, the way the AI would: the type, the counterparty already in use, the dates and terms */
function rpAddFrom(x) {
  const data = rpData(), f = x.file;
  const type = /non-?renewal/i.test(f) ? 'Notice of Non-renewal' : /one-?way/i.test(f) ? 'One-way NDA' : /\bnda\b|non-?disclosure/i.test(f) ? 'Mutual NDA'
    : /data processing|\bdpa\b/i.test(f) ? 'DPA' : /statement of work|\bsow\b/i.test(f) ? 'SoW' : /order form/i.test(f) ? 'Order Form'
    : /\bmsa\b|master|supplier|services agreement/i.test(f) ? 'MSA' : 'Other';
  const lead = /^(.+?)\s+[–—-]\s+/.exec(f)?.[1]?.trim();
  const first = (lead || f).split(/\s+/)[0].toLowerCase();
  const cp = data.names.find(n => n.toLowerCase().split(/\s+/)[0] === first) || lead || null;
  const t = rpToday(), signed = new Date(t); signed.setDate(t.getDate() - 21);
  const end = type === 'Notice of Non-renewal' || type === 'DPA' ? null : new Date(signed.getFullYear() + (/nda/i.test(type) ? 2 : 3), signed.getMonth(), signed.getDate() - 1);
  const say = (iso) => { const d = rpDay(iso); return `${d.getDate()} ${['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][d.getMonth()]} ${d.getFullYear()}`; };
  const r = { signed: rpISO(signed), law: 'England and Wales', value: '£120,000' };
  const fields = (RP_FIELDS_OF[type] || []).map(([key, kind, get, line]) => { const value = get(r); return { key, kind, value, read: value, quote: line(kind === 'date' ? say(value) : value) }; });
  /* the same name, counterparty and type as one already there: still added, numbered as a computer numbers a copy */
  let name = x.name, k = 1;
  while (data.docs.some(o => o.name === name && o.counterparty === cp && o.type === type)) name = `${x.name} (${k++})`;
  const doc = { id: pbUid('d'), name, ext: x.ext, counterparty: cp, type, signed: rpISO(signed), end: end ? rpISO(end) : null,
    renewal: end ? (type === 'MSA' || type === 'Order Form' ? 'Auto' : 'None') : null, source: x.source, terminated: null,
    created: mxNow(), updated: mxNow(), fields, uploader: USER.name };
  data.docs.push(doc);
  if (cp && !data.names.includes(cp)) data.names.push(cp);
  save();
  if (x.raw) RP.files.set(doc.id, x.raw);
  return doc;
}

/* the upload, in the corner: how long is left while it runs, then what came of it */
function rpUpPaint() {
  const b = RP.up, el = (RP.upEl ||= h('section', { class: 'rp-up', 'aria-label': 'Upload' }));
  el.hidden = !b;
  if (!b) { el.replaceChildren(); return; }
  const title = b.source === 'device-upload' ? `Uploading ${mxPlural(b.n, 'file')}` : `Importing ${mxPlural(b.n, 'file')} from ${RP_SOURCES[b.source]}`;
  const skipped = b.skipped ? h('p', { class: 'rp-up-warn' }, `${mxPlural(b.skipped, 'file')} ${b.skipped === 1 ? 'was' : 'were'} skipped because ${b.skipped === 1 ? 'it was' : 'they were'} not PDF, DOC or DOCX.`) : '';
  if (!b.over) {
    /* a rough time left, from the files still in process */
    const left = b.n - b.done, secs = left * 15;
    const eta = (secs < 60 ? 'Less than a minute left' : `About ${Math.ceil(secs / 60)} min left`) + ' · We’ll notify you when it’s done';
    b.mark ||= quillEl('work', { cls: 'rp-up-mark' });
    el.replaceChildren(h('div', { class: 'rp-up-row', role: 'status', 'aria-live': 'polite' }, b.mark,
      h('div', { class: 'rp-up-main' },
        h('div', { class: 'rp-up-top' }, h('span', { class: 'rp-up-t', title }, title),
          h('button', { class: 'pb-btn rp-up-btn', type: 'button', onclick: () => rpCancel(b) }, 'Cancel')),
        h('span', { class: 'rp-up-sum' }, eta),
        h('span', { class: 'rp-up-bar', 'aria-hidden': 'true' }, h('span', { class: 'rp-up-fill', style: `width:${Math.round(b.done / b.n * 100)}%` })),
        h('div', { class: 'rp-up-step' }, h('span', {}, RP_STEPS[b.step]),
          h('button', { class: 'mx-link rp-up-link', type: 'button', onclick: () => rpUpDetails(b) }, 'Show progress')),
        skipped)));
    return;
  }
  const left = b.fails.filter(x => b.retry[x.id] !== 'ok').length;
  el.replaceChildren(h('div', { class: 'rp-up-row', role: 'status', 'aria-live': 'polite' },
    left ? h('span', { class: 'rp-up-ic is-warn', 'aria-hidden': 'true' }, '!') : h('span', { class: 'rp-up-ic is-ok', html: WC_ICON.done }),
    h('div', { class: 'rp-up-main' },
      h('span', { class: 'rp-up-t' }, 'Processing completed'),
      h('span', { class: 'rp-up-sum' }, left ? `${b.n - left} of ${mxPlural(b.n, 'file')} added · ${left} failed` : `All ${mxPlural(b.n, 'file')} added`),
      skipped)),
    h('div', { class: 'rp-up-acts' },
      b.fails.length ? h('button', { class: 'pb-btn rp-up-btn', type: 'button', onclick: () => rpUpDetails(b) }, 'View details') : null,
      /* Close drops the files that failed; nothing can be retried after */
      h('button', { class: 'pb-btn rp-up-btn', type: 'button', onclick: () => { if (RP.up === b) RP.up = null; b.fails.forEach(x => { x.raw = null; }); rpUpPaint(); } }, 'Close')));
}

/* Upload details: while it runs, the files still in process; then the files that failed, by reason.
   One that could not be read can be tried again; one not signed by every party cannot. */
function rpUpDetails(b) {
  b.detClose?.();
  const open = {};
  const dim = h('div', { class: 'pb-dim', onclick: (e) => { if (e.target === dim) close(); } });
  const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); close(); } };
  const close = () => { removeEventListener('keydown', onKey, true); b.detPaint = b.detClose = null; dim.classList.add('is-closing'); setTimeout(() => dim.remove(), 150); };
  const idleOf = () => b.fails.filter(x => !b.retry[x.id] && x.reason !== 'unsigned');
  const sub = h('p', { class: 'rp-ud-sub' });
  const body = h('div', { class: 'rp-ud-body' });
  /* Retry closes the window and runs every file that can be tried again through the upload, in the corner */
  const all = h('button', { class: 'btn btn--primary', type: 'button', onclick: () => {
    const idle = idleOf(); if (!b.over || !idle.length) return;
    close(); rpStartBatch(idle.map(x => ({ name: x.file, raw: x.raw })), b.source, { again: true });
  } }, 'Retry');
  const allWrap = h('span', { class: 'rp-ud-all' }, all);
  const run = (list) => {
    list.forEach(x => { b.retry[x.id] = 'busy'; }); paint();
    setTimeout(() => {
      list.forEach(x => { const ok = !rpWhy(x, true); b.retry[x.id] = ok ? 'ok' : 'fail'; if (ok) { x.state = 'added'; x.doc = rpAddFrom(x); x.raw = null; } });
      const okN = list.filter(x => b.retry[x.id] === 'ok').length, bad = list.length - okN;
      RP.paint?.(); rpUpPaint(); if (dim.isConnected) paint();
      pbToast(bad ? `${mxPlural(okN, 'file')} uploaded successfully, ${mxPlural(bad, 'file')} failed again on retry.` : `${mxPlural(okN, 'file')} uploaded successfully.`);
    }, 900);
  };
  const RETRY = RP_IC('<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>', 15);
  const paint = () => {
    const queue = b.over ? [] : b.items.slice(b.done), left = b.fails.filter(x => b.retry[x.id] !== 'ok').length;
    sub.textContent = !b.over ? `${mxPlural(b.n - b.done, 'file')} upload in process`
      : left ? `${left} of ${mxPlural(b.n, 'file')} could not be added.` : 'Every file that failed has now been added.';
    body.replaceChildren(
      queue.length ? h('ul', { class: 'rp-ud-list rp-ud-queue', 'aria-label': 'Files in process' }, ...queue.map(x =>
        h('li', { class: 'rp-ud-row' }, rpTile(x.ext), h('span', { class: 'rp-ud-n', title: x.file }, x.file),
          h('span', { class: 'rp-ud-st', role: 'img', 'aria-label': 'Uploading', title: 'Uploading', html: WC_ICON.active })))) : '',
      ...RP_WHY.map(([k, label]) => {
        const list = b.fails.filter(x => x.reason === k);
        if (!list.length) return '';
        const isOpen = !!open[k];
        return h('div', { class: 'rp-ud-grp' },
          h('div', { class: 'rp-ud-h' },
            h('button', { class: 'rp-ud-tog', type: 'button', 'aria-expanded': String(isOpen), onclick: () => { open[k] = !isOpen; paint(); } },
              h('span', {}, `${label} · ${mxPlural(list.length, 'document')} failed`), h('span', { class: 'rp-ud-chev', html: RP_CHEV }))),
          isOpen ? h('ul', { class: 'rp-ud-list' }, ...list.map(x => {
            const r = b.retry[x.id];
            return h('li', { class: 'rp-ud-row' }, rpTile(x.ext), h('span', { class: 'rp-ud-n', title: x.file }, x.file),
              !r && k !== 'unsigned' ? h('button', { class: 'pbv-icon', type: 'button', 'aria-label': `Retry ${x.file}`, 'data-tip': 'Retry', html: RETRY, onclick: () => run([x]) })
              : r === 'busy' ? h('span', { class: 'rp-ud-st', role: 'img', 'aria-label': 'Refreshing', html: WC_ICON.active })
              : r === 'ok' ? h('span', { class: 'rp-ud-st is-ok', role: 'img', 'aria-label': 'Added', title: 'Added', html: WC_ICON.done })
              : r === 'fail' ? h('span', { class: 'rp-ud-st is-bad', role: 'img', 'aria-label': 'Failed again', title: 'Failed again', html: WC_ICON.failed }) : h('span', {}));
          })) : '');
      }));
    all.disabled = !b.over || !idleOf().length;
    /* a file not signed by every party is not tried again; the button says why when pointed at */
    if (b.fails.some(x => x.reason === 'unsigned')) allWrap.dataset.tip = 'Documents with signing errors cannot be retried. Re-upload with all signs.';
    else delete allWrap.dataset.tip;
  };
  b.detPaint = () => { if (dim.isConnected) paint(); };
  b.detClose = close;
  paint();
  dim.append(h('div', { class: 'pb-dlg rp-ud', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Upload details' },
    h('header', { class: 'rp-ud-head' }, h('h2', { class: 'pb-dlg-t' }, 'Upload details'), sub),
    body,
    h('footer', { class: 'pb-src-foot' }, h('button', { class: 'btn btn-quiet', type: 'button', onclick: close }, 'Close'), allWrap)));
  document.body.append(dim);
  addEventListener('keydown', onKey, true);
  requestAnimationFrame(() => dim.querySelector('.rp-ud-tog, .btn-quiet')?.focus());
}

/* Share: the Playbooks share, for one document — invite people, who has access, general access, Copy Link */
function rpShare(d) {
  d.share ||= { people: [{ name: d.uploader || USER.name, role: 'owner' }], general: 'me', generalRole: 'view', published: false };
  publishDialog({ id: 'repository:' + d.id, name: d.name, kind: 'chat', url: `clavia.app/repository/${d.id}`, publish: d.share }, save);
}

/* ==================================================================
   One document: its details on the left, the signed file on the right
   ================================================================== */
function rpPage(d) {
  const data = rpData();
  const touch = (say) => { d.updated = mxNow(); save(); paintLeft(); pbToast(say); };
  const by = ` by ${USER.name}.`;

  /* ── the left: back, the name, "<Counterparty> · <Status>", then the fields ── */
  const meta = h('div', { class: 'br-meta rqp-meta' });
  const fieldsHost = h('div', { class: 'rp-fields' });
  const paintLeft = () => {
    meta.replaceChildren(...[d.counterparty, rpStatus(d)].filter(Boolean).flatMap((x, i) => i ? [h('span', { class: 'mt-sep' }, '·'), h('span', {}, x)] : [h('span', {}, x)]));
    fieldsHost.replaceChildren(docFields(), customFields() || '');
  };
  /* a field's list opens as wide as the value it changes, as on an Intake request */
  const span = (anchor) => { const m = openMenu, r = anchor.getBoundingClientRect(); if (!m) return; m.style.minWidth = '0'; m.style.width = Math.max(r.width, 200) + 'px'; m.style.left = r.left + 'px'; };
  const choose = (anchor, options, now, set) => { menu(anchor, options.map(o => ({ label: o, tick: o === now, run: () => { if (o !== now) set(o); } }))); span(anchor); };
  const pickDate = (v, now, set) => {
    const inp = h('input', { type: 'date', class: 'rqv-date', tabindex: '-1' });
    if (now) inp.value = String(now).slice(0, 10);
    inp.onchange = () => { const x = inp.value; inp.remove(); set(x || null); };
    inp.onblur = () => setTimeout(() => inp.remove(), 200);
    v.append(inp);
    try { inp.showPicker(); } catch { inp.focus(); }
  };
  /* an edit that puts the document past its 7-year keep asks first: it would be erased in 24 hours */
  const guard = (next, apply) => {
    if (!rpPastKeep(d) && rpPastKeep({ ...d, ...next })) pbConfirm({ title: 'Erase this document in 24 hours?',
      lead: `With this change, “${d.name}” is past the 7-year keep, so it will be erased in 24 hours.`, action: 'Save', run: apply });
    else apply();
  };
  const row = (label, val, pick) => {
    const v = h('span', { class: 'rqd-v' }, val ?? '');
    if (pick) {
      v.classList.add('is-act'); v.tabIndex = 0; v.setAttribute('role', 'button'); v.setAttribute('aria-haspopup', 'menu'); v.setAttribute('aria-label', label);
      v.append(h('span', { class: 'rqv-chev', html: RP_IC('<path d="m7 10 5 5 5-5"/>', 13) }));
      v.onclick = (e) => { e.stopPropagation(); pick(v); };
      v.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(v); } };
    }
    return h('div', { class: 'rqd-c' }, h('span', { class: 'rqd-l' }, label), v);
  };
  const stVal = () => { const s = rpStatus(d);
    return h('span', { class: 'rqv-who' }, h('span', { class: 'rqv-ring mx-st-mi', style: `color:${rpSt(s).color}`, html: rpSt(s).svg }), s === 'Terminated' ? `Terminated · ${rpDate(d.terminated)}` : s); };

  const docFields = () => h('section', { class: 'rqv' }, h('h3', { class: 'rqv-h' }, 'Document Fields'), h('div', { class: 'rqv-rows' },
    row('Counterparty', d.counterparty || '', pickCounterparty),
    row('Type', d.type, (v) => choose(v, RP_TYPES, d.type, (o) => { d.type = o; touch(`Type set to ${o}${by}`); })),
    row('Status', stVal(), (v) => { const w = rpWorkedOut(d);
      choose(v, [w, 'Terminated'], rpStatus(d), (o) => {
        if (o === 'Terminated') guard({ terminated: rpISO(rpToday()) }, () => { d.terminated = rpISO(rpToday()); touch(`Status set to Terminated${by}`); });
        else { d.terminated = null; touch(`Status set to ${rpStatus(d)}${by}`); } }); }),
    row('End date', rpDate(d.end), (v) => pickDate(v, d.end, (iso) => {
      if (iso === d.end) return;
      guard({ end: iso }, () => { d.end = iso; touch(iso ? `End date set to ${rpDate(iso)}${by}` : `End date cleared${by}`); }); })),
    row('Renewal', d.renewal || '', (v) => choose(v, ['Auto', 'Manual', 'None'], d.renewal, (o) => {
      const off = d.renewal === 'Auto' && d.end && rpDay(d.end) < rpToday() ? rpISO(rpToday()) : d.offAuto || null;
      guard({ renewal: o, offAuto: off }, () => { d.renewal = o; d.offAuto = off; touch(`Renewal set to ${o}${by}`); }); })),
    row('Signed date', rpDate(d.signed)),
    row('Last renewal', rpLastRenewal(d)),
    row('Last updated', rpDate(d.updated)),
    row('Source', rpSource(d.source))));

  /* the Counterparty dropdown: the stored names A to Z, and a box to type one that is not there yet */
  function pickCounterparty(v) {
    const inp = h('input', { class: 'mx-fpop-q', type: 'text', value: d.counterparty || '', placeholder: 'Type a name', 'aria-label': 'Counterparty', autocomplete: 'off' });
    const list = h('div', { class: 'mx-fpop-secs' });
    const pop = h('div', { class: 'mx-fpop is-one rp-cp', role: 'dialog', 'aria-label': 'Choose Counterparty' },
      h('div', { class: 'mx-fpop-head' }, h('span', { class: 'mx-ap-glass', html: PB_SVG.search }), inp), list);
    let shown = 25, done = false;
    const commit = (name) => {
      if (done) return; done = true; close();
      name = (name || '').trim();
      if (!name || name === d.counterparty) return;   // an empty name is never saved
      const exact = data.names.find(n => n.toLowerCase() === name.toLowerCase());
      if (!exact) data.names.push(name);
      d.counterparty = exact || name;
      touch(`Counterparty set to ${d.counterparty}${by}`);
    };
    const paintL = () => {
      const t = inp.value.trim().toLowerCase(), typed = inp.value.trim() !== (d.counterparty || '');
      const names = [...data.names].sort((a, b) => a.localeCompare(b)).filter(n => !typed || !t || n.toLowerCase().includes(t));
      list.replaceChildren(h('div', { class: 'mx-fpop-sec' }, ...names.slice(0, shown).map(n => h('button', { class: 'mx-fpop-opt' + (n === d.counterparty ? ' is-on' : ''), type: 'button', role: 'menuitemradio', 'aria-checked': String(n === d.counterparty),
        onclick: () => commit(n) }, h('span', { class: 'mx-fpop-t' }, n), n === d.counterparty ? h('span', { class: 'rp-cp-tick', html: RP_TICK }) : null))));
      list.onscroll = () => { if (shown < names.length && list.scrollTop + list.clientHeight > list.scrollHeight - 40) { shown += 25; paintL(); } };
    };
    inp.oninput = () => { shown = 25; paintL(); };
    inp.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); commit(inp.value); } };
    paintL();
    /* a click outside the box keeps what was typed; Escape keeps nothing */
    pop._onOutside = () => commit(inp.value);
    const close = rpPop(v, pop, { width: Math.max(260, v.getBoundingClientRect().width) });
    requestAnimationFrame(() => { inp.focus(); inp.select(); });
  }

  /* ── custom fields: only those with a value, in the order the document gives them ── */
  let editing = null;
  const closeEdit = () => { editing?.remove(); editing = null; };
  const customFields = () => {
    const shown = (d.fields || []).filter(f => f.value);
    if (!shown.length) return null;
    return h('section', { class: 'rqv rp-cfs' }, h('h3', { class: 'rqv-h' }, 'Custom Fields'), h('div', { class: 'rqv-rows' }, ...shown.map(f => {
      const val = h('button', { class: 'rp-cf-v', type: 'button' }, f.kind === 'date' ? rpDate(f.value) : f.value);
      const r = h('div', { class: 'rqd-c rp-cf' + (RP.hl === f.key ? ' is-hl' : ''), onclick: () => highlight(f) },
        h('span', { class: 'rqd-l' }, f.key), h('span', { class: 'rqd-v' }, val));
      val.onclick = (e) => { e.stopPropagation(); highlight(f); if (f.kind === 'date') { closeEdit(); pickDate(val, f.value, (iso) => { if (!iso || iso === f.value) return; f.value = iso; touch(`${f.key} set to ${rpDate(iso)}${by}`); }); } else editText(f, r); };
      return r;
    })));
  };
  const editText = (f, r) => {
    closeEdit();
    const inp = h('input', { class: 'rp-cf-in', type: 'text', value: f.value, 'aria-label': f.key });
    const ok = h('button', { class: 'pb-btn pb-btn--primary', type: 'button', disabled: true, onclick: () => keep() }, 'Save');
    const keep = () => { const x = inp.value.trim(); if (!x || x === f.value) return; closeEdit(); f.value = x; touch(`${f.key} set to ${x}${by}`); };
    inp.oninput = () => { ok.disabled = !inp.value.trim() || inp.value.trim() === f.value; };
    inp.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); keep(); } if (e.key === 'Escape') { e.stopPropagation(); closeEdit(); } };
    editing = h('div', { class: 'rp-cf-edit' }, inp, h('div', { class: 'rp-cf-acts' }, h('button', { class: 'pb-btn', type: 'button', onclick: closeEdit }, 'Cancel'), ok));
    r.after(editing);
    const out = (e) => { if (!editing || editing.contains(e.target)) return; removeEventListener('mousedown', out, true); closeEdit(); };
    addEventListener('mousedown', out, true);
    requestAnimationFrame(() => { inp.focus(); inp.select(); });
  };

  /* a click on a custom field shows the words it was read from, while its value is still close to them */
  const near = (a, b) => { const n = (x) => String(x).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); return n(a) === n(b) || n(b).includes(n(a)) || n(a).includes(n(b)); };
  const highlight = (f) => {
    RP.hl = f.key;
    fieldsHost.querySelectorAll('.rp-cf').forEach(x => x.classList.toggle('is-hl', x.querySelector('.rqd-l')?.textContent === f.key));
    paper.querySelectorAll('.rp-src.is-hl').forEach(x => x.classList.remove('is-hl'));
    const at = near(f.value, f.read) && paper.querySelector(`.rp-src[data-k="${CSS.escape(f.key)}"]`);
    if (at) { at.classList.add('is-hl'); at.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
  };

  const back = h('button', { class: 'br-back', type: 'button', onclick: rpBack },
    h('span', { class: 'br-back-a', html: RP_IC('<path d="M19 12H5M11 6l-6 6 6 6"/>', 15) }), 'Repository');
  /* on a narrow page the document is a button away and opens over the details, as on an Intake request */
  const docOpen = h('button', { class: 'br-pane rqp-doc-open', type: 'button', 'data-tip': 'Show document', 'aria-label': 'Show document', onclick: () => grid.classList.add('show-doc') },
    h('span', { class: 'br-pane-ic', html: RP_IC('<path d="M14 3.5H7A1.5 1.5 0 0 0 5.5 5v14A1.5 1.5 0 0 0 7 20.5h10a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 3.5V8h4.5"/><path d="M8.5 13h7M8.5 16.5h4.5"/>') }));
  const left = h('div', { class: 'rqp-left' }, h('div', { class: 'br-panes rqp-panes' }, docOpen), h('div', { class: 'rqp-left-in' },
    h('div', { class: 'br-top' }, back), h('h1', { class: 'br-title rp-title' }, d.name), meta, fieldsHost));

  /* ── the right: the signed file exactly as it is, read-only ── */
  const paper = h('div', { class: 'doc-page rqp-page rp-paper' });
  const raw = RP.files.get(d.id);
  if (raw && d.ext === 'pdf') {
    const url = URL.createObjectURL(raw);
    paper.classList.add('rp-paper-pdf');
    paper.append(h('iframe', { class: 'rqp-pdf', src: url, title: d.name }));
  } else if (raw) {
    paper.append(h('div', { class: 'rqp-nopv' }, rpTile(d.ext), h('b', {}, `${d.name}.${d.ext}`), h('span', {}, 'There is no preview for this kind of file. Download it to read it.')));
  } else paper.append(...rpBody(d));
  const sw = h('button', { class: 'rqp-docsw', type: 'button', 'aria-haspopup': 'dialog', 'aria-expanded': 'false', 'data-tip': d.name, onclick: (e) => { e.stopPropagation(); rpSwitcher(sw, d); } },
    rpTile(d.ext), h('span', { class: 'rqp-doc-n' }, d.name), h('span', { class: 'rqp-ver-c', html: RP_IC('<path d="m7 10 5 5 5-5"/>', 13) }));
  const right = h('section', { class: 'rqp-right' },
    h('header', { class: 'rqp-bar' },
      h('div', { class: 'rqp-bar-l' }, h('button', { class: 'rqp-doc-back', type: 'button', onclick: () => grid.classList.remove('show-doc') },
        h('span', { html: RP_IC('<path d="M19 12H5M11 6l-6 6 6 6"/>', 15) }), 'Details'), sw),
      h('div', { class: 'rqp-bar-r' },
        h('button', { class: 'rqp-tool rqp-tool--icon', type: 'button', 'aria-label': 'Download', 'data-tip': 'Download', html: RP_IC(RP_DL), onclick: () => rpDownload(d) }),
        h('button', { class: 'rqp-fold', type: 'button', 'aria-label': 'Close document', 'data-tip': 'Close', html: RP_IC('<path d="M6 6l12 12M18 6 6 18"/>', 16), onclick: rpBack }))),
    h('div', { class: 'rqp-docbody' }, h('div', { class: 'rqp-scroll' + (raw && d.ext === 'pdf' ? ' is-pdf' : '') }, paper)));

  /* ── the divider: dragged, or moved with the arrows, Home and End; 25% to 75%; a double-click resets it ── */
  const grid = h('div', { class: 'rqp rp-rqp' }, left, right);
  const split = h('div', { class: 'rqp-split', role: 'separator', 'aria-orientation': 'vertical', 'aria-label': 'Resize the panes', tabindex: '0', 'aria-valuemin': '25', 'aria-valuemax': '75' });
  const setPct = (p) => { p = Math.round(Math.max(25, Math.min(75, p))); RP.split = p; grid.style.gridTemplateColumns = `minmax(0, ${p}%) minmax(0, 1fr)`; split.style.left = p + '%'; split.setAttribute('aria-valuenow', String(p)); };
  const pctNow = () => RP.split || Math.round(left.getBoundingClientRect().width / grid.getBoundingClientRect().width * 100);
  split.addEventListener('pointerdown', (e) => {
    e.preventDefault(); split.setPointerCapture(e.pointerId); grid.classList.add('is-dragging');
    const g = grid.getBoundingClientRect();
    const move = (ev) => setPct((ev.clientX - g.left) / g.width * 100);
    const up = () => { grid.classList.remove('is-dragging'); split.removeEventListener('pointermove', move); split.removeEventListener('pointerup', up); };
    split.addEventListener('pointermove', move); split.addEventListener('pointerup', up);
  });
  split.addEventListener('keydown', (e) => {
    const k = { ArrowLeft: pctNow() - 2, ArrowRight: pctNow() + 2, Home: 25, End: 75 }[e.key];
    if (k != null) { e.preventDefault(); setPct(k); }
  });
  split.addEventListener('dblclick', () => { RP.split = null; grid.style.gridTemplateColumns = ''; split.style.left = ''; split.removeAttribute('aria-valuenow'); });
  grid.append(split);
  if (RP.split) setPct(RP.split);

  /* Escape closes whatever is open first; the next one goes back to the list */
  const onEsc = (e) => {
    if (!grid.isConnected) { removeEventListener('keydown', onEsc, true); return; }
    if (e.key !== 'Escape' || document.querySelector('.menu, .mx-tpk, .mx-fpop, .pb-dim, .rp-cf-edit, .rqv-date')) return;
    e.preventDefault(); rpBack();
  };
  addEventListener('keydown', onEsc, true);

  paintLeft();
  if (RP.hl) { const f = (d.fields || []).find(x => x.key === RP.hl); if (f) requestAnimationFrame(() => highlight(f)); }
  return h('div', { class: 'rqp-host rp-host' }, grid);
}

/* the switcher: every added document by name, 25 at a time as it scrolls, with a search */
function rpSwitcher(btn, cur) {
  const q = h('input', { class: 'mx-fpop-q', type: 'text', placeholder: 'Search documents', 'aria-label': 'Search documents', autocomplete: 'off' });
  const list = h('div', { class: 'rp-sw-list', role: 'listbox' });
  const pop = h('div', { class: 'mx-tpk rqp-vers rp-sw', role: 'dialog', 'aria-label': 'Open another document' },
    h('div', { class: 'mx-fpop-head' }, h('span', { class: 'mx-ap-glass', html: PB_SVG.search }), q), list);
  let shown = 25;
  const paintL = () => {
    const t = q.value.trim().toLowerCase();
    const all = rpDocs().filter(x => !t || [x.name, x.counterparty || '', x.type].join(' ').toLowerCase().includes(t)).sort((a, b) => a.name.localeCompare(b.name));
    list.replaceChildren(...(all.length ? all.slice(0, shown).map(x => h('button', { class: 'mx-tpk-row' + (x.id === cur.id ? ' is-on' : ''), type: 'button', role: 'option', 'aria-selected': String(x.id === cur.id),
      onclick: () => { close(); if (x.id !== cur.id) rpOpen(x.id); } },
      rpTile(x.ext), h('span', { class: 'mx-rqf-pick-t' }, h('span', { class: 'mx-rqf-pick-n' }, x.name), h('span', { class: 'mx-rqf-pick-s' }, [x.counterparty, x.type].filter(Boolean).join(' · '))),
      h('span', { class: 'mx-tpk-tick', html: x.id === cur.id ? RP_IC('<path d="m5 12.5 4.5 4.5L19 7.5"/>', 15) : '' })))
      : [h('div', { class: 'rp-sw-none' }, 'No documents match.')]));
    list.onscroll = () => { if (shown < all.length && list.scrollTop + list.clientHeight > list.scrollHeight - 40) { shown += 25; paintL(); } };
  };
  q.oninput = () => { shown = 25; paintL(); };
  paintL();
  const close = rpPop(btn, pop, { width: 360 });
  requestAnimationFrame(() => q.focus());
}

/* the signed file, for the sample documents: its clauses, with the words each custom field was read from marked */
function rpBody(d) {
  const long = RP_TYPE_LONG[d.type] || 'Agreement', cp = d.counterparty || 'the Counterparty';
  const esc = (x) => String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const day = (iso) => { const t = rpDay(iso); return `${t.getDate()} ${['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][t.getMonth()]} ${t.getFullYear()}`; };
  const src = (f) => `<span class="rp-src" data-k="${esc(f.key)}">${esc(f.quote)}</span>`;
  const term = d.end ? `This ${long} continues until ${day(d.end)}${d.renewal === 'Auto' ? ', and then renews by itself for further terms of one year' : d.renewal === 'Manual' ? ', and may be renewed only by written agreement of both parties' : ', and then ends'}.` : '';
  const out = [
    h('h1', { class: 'doc-h1' }, d.name),
    h('p', { class: 'doc-p rp-parties' }, `${long} between UnifyApps Inc. (“UnifyApps”) and ${cp}${d.counterparty ? ' (the “Counterparty”)' : ''}.`),
  ];
  let n = 0;
  const clause = (title, html) => { out.push(h('h2', { class: 'doc-h2' }, `${++n}. ${title}`), h('p', { class: 'doc-p', html })); };
  for (const f of d.fields || []) {
    const title = { 'Effective date': 'Commencement', 'Governing law': 'Governing law', 'Notice period': 'Term and renewal' }[f.key] || f.key;
    clause(title, src(f) + (f.key === 'Effective date' && term ? ' ' + esc(term) : ''));
  }
  if (!(d.fields || []).some(f => f.key === 'Effective date') && term) clause('Term', esc(term));
  clause('Entire agreement', 'This document is the whole agreement between the parties on its subject and replaces anything said or written before it.');
  out.push(h('h2', { class: 'doc-h2' }, 'Signatures'),
    h('p', { class: 'doc-p rp-sign' }, `Signed for UnifyApps Inc. by Roger Bennett, General Counsel, on ${day(d.signed)}.`),
    h('p', { class: 'doc-p rp-sign' }, `Signed for ${cp} by its authorised signatory on ${day(d.signed)}.`));
  return out;
}
