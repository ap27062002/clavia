/* ==================================================================
   Vault, Templates, Requests, Projects — the shared parts, then Vault
   and Templates. (Requests and Projects are in modules-work.js.)

   Each module is the Playbooks page again: a title and the one thing
   you came to do, then everything as rows in one bordered table, with
   words for filters and a glass for search. Opening a row gives it the
   page. Nothing is on screen that is not needed until it is asked for.

   What each one is, in the terms the tools lawyers already use:
     Vault      — a set of documents, and a review table read out of them
                  (one row a document, one column a question)
     Templates  — our paper with its blanks named, filled by hand or
                  from a document that already has the answers
     Requests   — what the business asks legal for, read and triaged
                  on arrival
     Projects   — one matter: its chats, vaults, playbooks and requests,
                  and an ask box that knows all of them

   Loaded before app.js, so everything here runs at call time: h(),
   icon(), menu(), go(), state and save() all live there.
   ================================================================== */

const MX = {
  vault:     { open: null, list: { tab: 'all', find: '', sort: { key: 'updated', dir: -1 } }, files: {} },
  templates: { open: null, list: { tab: 'all', find: '', sort: { key: 'updated', dir: -1 } }, values: {} },
  requests:  { open: null, list: { tab: 'all', find: '', sort: { key: 'updated', dir: -1 } } },
  projects:  { open: null, list: { tab: 'all', find: '', sort: { key: 'updated', dir: -1 } }, items: {} },
  agents:    { open: null },   // 'new', 'build', 'build/done', or an agent's id
  intake:    { open: null, list: { tab: 'all', find: '', sort: { key: null, dir: 1 } } },   // as they came in, newest first; no column claims the sort until one is clicked
  flash: null,      // a row that has just arrived
  pills: null,      // what the next New Chat should start with attached
};

/* Seeded once, then the saved copy is the only copy. */
function mxData() {
  if (!state.mx || state.mxSeedV !== MX_SEED_V) { state.mx = structuredClone(MX_SEED); state.mxSeedV = MX_SEED_V; save(); }
  /* saved before In Approval existed (16 Nov): the seeded templates take the statuses the seed now has,
     so the list mixes drafts, ones waiting for sign-off and published ones */
  if (state.mxTplApproval !== 3) {
    for (const s of MX_SEED.templates) {
      const t = state.mx.templates.find(x => x.id === s.id);
      if (t) { t.status = s.status; if (s.id === 'reseller') t.updated = s.updated; }
    }
    state.mxTplApproval = 3; save();
  }
  /* templates added to the seed later (20 Nov: the enterprise MSA) join a saved copy once, at the top; one deleted stays gone */
  for (const id of ['msa-enterprise']) {
    if ((state.mxAdded ||= []).includes(id)) continue;
    const s = MX_SEED.templates.find(x => x.id === id);
    if (s && !state.mx.templates.some(x => x.id === id)) state.mx.templates.unshift(structuredClone(s));
    state.mxAdded.push(id); save();
  }
  return state.mx;
}
const mxNow = () => new Date().toISOString();
const mxPlural = (n, one, many = one + 's') => `${n} ${n === 1 ? one : many}`;

/* ── routing ──────────────────────────────────────────────────
   #vault is the list and #vault/<id> one vault; the same for the
   other three. go() asks mxHash for the address of what is showing. */
function mxHash(view) { const o = MX[view]?.open; return o ? `${view}/${encodeURIComponent(o).replace(/%2F/g, '/')}` : null; }
function mxRoute(hash) {
  const m = /^(vault|templates|obligations|requests|projects|intake|settings|horizon|skills|agents)(?:\/(.+))?$/.exec(hash);
  if (!m) return false;
  const v = m[1], want = m[2] ? decodeURIComponent(m[2]) : null;
  if (state.view === v && MX[v].open === want) return !!want;
  if (!want && !MX[v].open) return false;
  MX[v].open = want; go(v);
  return true;
}
function mxClose(view) { if (MX[view]) MX[view].open = null; }
function mxOpen(view, id) { MX[view].open = id; go(view); }

/* a New Chat that starts with something already attached */
function mxAsk(pills) { MX.pills = pills; go('home'); }
function mxTakePills() { const p = MX.pills || []; MX.pills = null; return p; }

/* glyphs for the row menus, in the family the rest of the menus use */
function mxGlyphs() {
  if (GLYPHS.ask) return;
  GLYPHS.ask = '<path d="M20.5 12a7.5 7.5 0 0 1-10.9 6.7L4.5 20l1.3-5.1A7.5 7.5 0 1 1 20.5 12z"/>';
  GLYPHS.open = '<path d="M14 5h5v5"/><path d="M19 5l-8 8"/><path d="M18 14v3.5a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 5 17.5v-10A1.5 1.5 0 0 1 6.5 6H10"/>';
  GLYPHS.look = '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>';
  GLYPHS.unlink = '<path d="M9.5 14.5l5-5"/><path d="M13.5 6.5l1-1a3.5 3.5 0 0 1 5 5l-1 1"/><path d="M10.5 17.5l-1 1a3.5 3.5 0 0 1-5-5l1-1"/>';
  GLYPHS.use = '<path d="M5 12.5l4.5 4.5L19 7.5"/>';
  GLYPHS.compare = '<path d="M7 4v16M7 20l-3-3M7 20l3-3M17 20V4M17 4l-3 3M17 4l3 3"/>';
  GLYPHS.download = '<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5"/><path d="M4.5 17v1.5A1.5 1.5 0 0 0 6 20h12a1.5 1.5 0 0 0 1.5-1.5V17"/>';
  /* a page with a pen on it: a document being filled in from a template */
  GLYPHS.fillin = '<path d="M13.5 3.5H7A1.5 1.5 0 0 0 5.5 5v14A1.5 1.5 0 0 0 7 20.5h3.5"/><path d="M13.5 3.5 18.5 8.5v2"/><path d="M13.5 3.5v5h5"/><path d="m14 20 .6-2.6 5-5a1.4 1.4 0 0 1 2 2l-5 5z"/>';
}

/* ── the marks ────────────────────────────────────────────────
   The paper tile from the Playbooks list, in four cuts: a stack of
   sheets for a vault, a sheet with blanks for a template, a folder for
   a project, and a sheet with its type on it for a file. */
/* every brand mark, as plain paths so the build inlines them; a path built at run time
   (`assets/brand/${id}.svg`) is never seen by the build and 404s once deployed */
const BRAND_SRC = {
  'apple': 'assets/brand/apple.svg',
  'box': 'assets/brand/box.svg',
  'chrome': 'assets/brand/chrome.svg',
  'claude': 'assets/brand/claude.svg',
  'drive': 'assets/brand/drive.svg',
  'dropbox': 'assets/brand/dropbox.svg',
  'excel': 'assets/brand/excel.svg',
  'gcal': 'assets/brand/gcal.svg',
  'gdocs': 'assets/brand/gdocs.svg',
  'gemini': 'assets/brand/gemini.svg',
  'gmail': 'assets/brand/gmail.svg',
  'google': 'assets/brand/google.svg',
  'imanage': 'assets/brand/imanage.svg',
  'linkedin': 'assets/brand/linkedin.svg',
  'meet': 'assets/brand/meet.svg',
  'microsoft': 'assets/brand/microsoft.svg',
  'mistral': 'assets/brand/mistral.svg',
  'onedrive': 'assets/brand/onedrive.svg',
  'openai': 'assets/brand/openai.svg',
  'outlook': 'assets/brand/outlook.svg',
  'powerpoint': 'assets/brand/powerpoint.svg',
  'qwen': 'assets/brand/qwen.svg',
  'salesforce': 'assets/brand/salesforce.svg',
  'sharepoint': 'assets/brand/sharepoint.svg',
  'slack': 'assets/brand/slack.svg',
  'snowflake-data-cloud-icon': 'assets/brand/snowflake-data-cloud-icon.svg',
  'teams': 'assets/brand/teams.svg',
  'word': 'assets/brand/word.svg',
  'zoom': 'assets/brand/zoom.svg',
};
const brandSrc = (id) => BRAND_SRC[id] || `assets/brand/${id}.svg`;
const mxTile = (kind, ext) => h('span', { class: 'mx-tile mx-tile--' + kind, 'aria-hidden': 'true' },
  ext ? h('span', { class: 'mx-tile-ext' }, ext) : null);
const mxExt = (name) => (/\.([a-z0-9]{2,4})$/i.exec(name)?.[1] || 'doc').toLowerCase().replace('docx', 'doc').replace('xlsx', 'xls');

/* Linear's circles again: a ring while nothing has happened, filling
   as it is worked, two bars while it waits on someone, full with a tick
   once it is done. */
const MX_RING = '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5.9" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>';
const MX_HALF = '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5.9" fill="none" stroke="currentColor" stroke-width="1.5"/>'
  + '<path d="M8 4.6a3.4 3.4 0 0 1 0 6.8z" fill="currentColor"/></svg>';
const MX_PAUSE = '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5.9" fill="none" stroke="currentColor" stroke-width="1.5"/>'
  + '<path d="M6.6 5.9v4.2M9.4 5.9v4.2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
const MX_DONE = '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.5" fill="currentColor"/>'
  + '<path d="M5.4 8.2l1.8 1.8 3.5-3.7" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const MX_CANCEL = '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5.9" fill="none" stroke="currentColor" stroke-width="1.5"/>'
  + '<path d="M5.9 5.9l4.2 4.2M10.1 5.9l-4.2 4.2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
const MX_ST = {
  req: {
    /* a request's status is a task's (15 Oct): picked up, being worked, waiting on someone, finished — or dropped */
    new:       { label: 'New',         color: '#9A968E', svg: MX_RING },
    progress:  { label: 'In progress', color: '#C28A1E', svg: MX_HALF },
    waiting:   { label: 'Waiting',     color: '#7C8AA0', svg: MX_PAUSE },
    done:      { label: 'Completed',   color: '#3A8457', svg: MX_DONE },
    cancelled: { label: 'Cancelled',   color: '#B5B0A7', svg: MX_CANCEL },
  },
  proj: {
    active: { label: 'Active',  color: '#3A8457', svg: MX_HALF },
    hold:   { label: 'On Hold', color: '#7C8AA0', svg: MX_PAUSE },
    closed: { label: 'Closed',  color: '#B5B0A7', svg: MX_DONE },
  },
};
/* a template's statuses as a set mxStatusBtn can change in the list (19 Nov): the playbook marks, their colours */
MX_ST.tpl = Object.fromEntries([['draft', '#C28A1E'], ['approval', '#4F78C4'], ['live', '#3A8457'], ['archived', '#B5B0A7']]
  .map(([k, color]) => [k, { label: PB_STATUS[k].label, color, svg: PB_STATUS[k].svg }]));
const mxStatus = (set, k) => h('span', { class: 'pb-st mx-st', style: `--st:${MX_ST[set][k].color}` },
  h('span', { class: 'pb-st-ic', html: MX_ST[set][k].svg }), MX_ST[set][k].label);
/* a status you can change where you see it */
function mxStatusBtn(set, item, after) {
  const paint = () => btn.replaceChildren(...mxStatus(set, item.status).childNodes);
  const btn = h('button', { class: 'pb-st mx-st mx-st-btn', type: 'button', 'data-tip': 'Change Status',
    'aria-haspopup': 'menu', 'aria-expanded': 'false',
    onclick: (e) => {
      e.stopPropagation();
      pbWaysMenu(btn, 'mx-st', Object.entries(MX_ST[set]).map(([k, v]) => ({
        key: k, name: v.label, on: k === item.status,
        icon: () => h('span', { class: 'mx-st-mi', style: `color:${v.color}`, html: v.svg }) })),
      (k) => {
        if (k === item.status) return;
        item.status = k; item.updated = mxNow(); save();
        btn.style.setProperty('--st', MX_ST[set][k].color);
        paint(); btn.classList.remove('is-set'); void btn.offsetWidth; btn.classList.add('is-set');
        after?.(k);
      }, { keyboard: e.detail === 0, small: true });
    } });
  btn.style.setProperty('--st', MX_ST[set][item.status].color);
  paint();
  return btn;
}
const mxPerson = (name) => [faceEl(name, 'pb-av'), h('span', { class: 'pb-owner-n' }, name)];

/* ── the table ────────────────────────────────────────────────
   The Playbooks table, for anything: words along the top edge to
   filter, a glass to search, column names you can sort by, and rows.
   A tab can bring a body of its own in place of the rows. */
/* ── a document as a cover ────────────────────────────────────────
   The same sheet the playbooks shelf uses: the thing's own title and
   the first few lines of what is in it, set small, over a backing
   page. Given what to read off the item, any list can draw one. */
function mxDocCard({ name, desc, lines, meta, open, menu }) {
  const more = menu ? h('button', { class: 'pb-card-more', type: 'button',
    'aria-label': `Actions for ${name}`, 'data-tip': 'More Actions', html: PB_SVG.dots,
    onclick: (e) => { e.stopPropagation(); mxGlyphs(); menu(more, card); } }) : null;
  const card = h('button', { class: 'pb-card-it', type: 'button', onclick: open },
    h('span', { class: 'pb-cover', 'aria-hidden': 'true' },
      h('span', { class: 'pb-cover-back' }),
      h('span', { class: 'pb-sheet' },
        h('span', { class: 'pb-sheet-t' }, name),
        desc ? h('span', { class: 'pb-sheet-d' }, desc) : null,
        ...(lines || []).slice(0, 7).map(l => h('span', { class: 'pb-sheet-cl' },
          h('i', {}, l), h('u', {}), h('u', { class: 'is-short' }))))),
    h('span', { class: 'pb-card-m' },
      h('span', { class: 'pb-card-n' }, name),
      h('span', { class: 'pb-card-s' }, ...meta)),
    more);
  return card;
}

function mxTable(cfg) {
  const st = cfg.st;
  const rows = h('div', { class: 'pb-tbody', role: 'rowgroup' });
  const empty = h('div', { class: 'pb-empty' });
  const head = h('div', { class: 'pb-tr pb-thead', role: 'row' });
  const table = h('div', { class: 'pb-table', role: 'table', 'aria-label': cfg.label, style: `--pb-cols:${cfg.grid}` }, head, rows, empty);
  const alt = h('div', { class: 'mx-alt', hidden: true });
  /* columns a person can add, hide and drag into order (cfg.columns; 19 Nov). The first column is locked.
     Kept per list in state.cols[cfg.columnsKey]; cfg.cols follows them on every paint. */
  const colDef = cfg.columns ? cfg.columns.filter(c => !c.off).map(c => c.key) : null;
  const colKeys = () => {
    const saved = state.cols?.[cfg.columnsKey];
    const keys = (saved || colDef).filter(k => cfg.columns.some(c => c.key === k));
    const lock = cfg.columns[0].key;
    return [lock, ...keys.filter(k => k !== lock)];
  };
  const syncCols = () => {
    if (!cfg.columns) return;
    cfg.cols = colKeys().map(k => cfg.columns.find(c => c.key === k));
    table.style.setProperty('--pb-cols', cfg.cols.map(c => c.track).join(' ') + ' 32px');
  };
  const tabList = () => { const own = typeof cfg.tabs === 'function' ? cfg.tabs() : cfg.tabs || [], all = { k: 'all', label: cfg.allLabel || 'All' };
    return cfg.allLast ? [...own, all] : [all, ...own]; };

  const paintHead = () => head.replaceChildren(
    ...cfg.cols.map(c => {
      const on = st.sort.key === c.key;
      return h('button', { class: 'pb-th' + (on ? ' is-on' : '') + (c.num ? ' pb-th-num' : ''), type: 'button', role: 'columnheader',
        /* fit hints (1 Dec): the column that leads, and how far a column may give way before it */
        'data-fit-lead': c.fitLead ? '' : null, 'data-fit-min': c.fitMin || null,
        'aria-sort': on ? (st.sort.dir < 0 ? 'descending' : 'ascending') : 'none',
        onclick: () => { st.sort = on ? { key: c.key, dir: -st.sort.dir } : { key: c.key, dir: c.desc || c.num ? -1 : 1 }; paint(); } },
        c.label, h('span', { class: 'pb-th-ar', 'data-dir': on ? st.sort.dir : 0, html: PB_SVG.chev }));
    }),
    h('span', { class: 'pb-th pb-th-act', role: 'columnheader', 'aria-label': 'Actions' }));

  const bar = h('span', { class: 'pb-tab-bar', 'aria-hidden': 'true' });
  const tabs = h('div', { class: 'pb-tabs', role: 'tablist' });
  const placeBar = () => {
    const on = [...tabs.querySelectorAll('.pb-tab')].find(b => b.dataset.k === st.tab);
    if (!on?.offsetWidth) return;
    bar.style.width = on.offsetWidth + 'px';
    bar.style.transform = `translateX(${on.offsetLeft}px)`;
    bar.classList.add('is-placed');
  };
  const paintTabs = (all) => {
    const list = tabList();
    if (!list.some(t => t.k === st.tab)) st.tab = 'all';
    tabs.replaceChildren(...list.map(t => h('button', { class: 'pb-tab', type: 'button', role: 'tab', 'data-k': t.k,
      'aria-selected': String(t.k === st.tab), onclick: () => { st.tab = t.k; paint(); } },
      t.label,
      t.body && !t.n ? null : h('span', { class: 'pb-tab-n' },
        String(t.n ? t.n() : t.k === 'all' ? all.length : all.filter(x => t.in ? t.in(x) : cfg.tabOf(x) === t.k).length)))), bar);
    placeBar();
    if (!bar.classList.contains('is-placed')) requestAnimationFrame(placeBar);
  };

  const rowEl = (item) => {
    const more = cfg.menu ? h('button', { class: 'pb-row-more', type: 'button', 'aria-label': 'More actions', 'data-tip': 'More Actions',
      html: PB_SVG.dots, onclick: (e) => { e.stopPropagation(); mxGlyphs(); menu(more, cfg.menu(item, row).filter(Boolean)); } }) : null;
    const cells = cfg.columns ? cfg.cols.map(c => c.cell(item)) : cfg.cells(item);
    const row = h('div', { class: 'pb-tr pb-row' + ([].concat(MX.flash).includes(item.id) ? ' is-new' : ''), role: 'row', tabindex: '0', 'data-id': item.id,
      onclick: () => cfg.open(item, row),
      onkeydown: (e) => { if (e.key === 'Enter' && e.target === row) cfg.open(item, row); } },
      ...cells.map((c, i) => h('span', { class: 'pb-td' + (i === 0 ? ' pb-td-name' : '') + (cfg.cols[i]?.num ? ' pb-td-num' : '')
        + (cfg.cols[i]?.cls ? ' ' + cfg.cols[i].cls : ''), role: 'cell' }, c)),
      h('span', { class: 'pb-td pb-td-act', role: 'cell' }, cfg.rowAct?.(item), more));
    return row;
  };

  /* ── rows or covers ───────────────────────────────────────────
     The same list read two ways. Only tables that can draw a cover
     get the switch; the rest are rows, as they were. */
  if (cfg.cards) st.view = st.view || 'list';
  const cards = cfg.cards ? h('div', { class: 'pb-cards', hidden: st.view !== 'grid' }) : null;
  const glide = h('span', { class: 'pb-seg-glide', 'aria-hidden': 'true' });
  const segBtns = !cfg.cards ? [] : [['grid', 'Grid view', PB_SVG.grid], ['list', 'List view', PB_SVG.list]]
    .map(([k, label, svg]) => h('button', { class: 'pb-seg-b', type: 'button', role: 'radio', 'data-k': k,
      'aria-label': label, 'data-tip': label, html: svg,
      onclick: () => { st.view = k; paint(); } }));
  const seg = cfg.cards ? h('div', { class: 'pb-seg', role: 'radiogroup', 'aria-label': 'View' }, ...segBtns, glide) : null;
  const placeGlide = () => {
    const on = segBtns.find(b => b.dataset.k === st.view);
    if (!on?.offsetWidth) return;
    glide.style.width = on.offsetWidth + 'px';
    glide.style.transform = `translateX(${on.offsetLeft}px)`;
    glide.classList.add('is-placed');
  };

  /* filters: any number of values per field; a row stays if it has one of them */
  const fval = (f, x) => f.of(x) ?? '';
  const passes = (x) => (cfg.filters || []).every(f => !(st.filters?.[f.key]?.length) || (f.test ? st.filters[f.key].some(v => f.test(v, x)) : st.filters[f.key].includes(fval(f, x))));
  function paint() {
    syncCols();
    const q = st.find.trim().toLowerCase();
    const all = cfg.items().filter(passes);
    const grid = !!cfg.cards && st.view === 'grid';
    paintTabs(all);
    paintChips?.();
    paintDrops?.();
    const tab = tabList().find(t => t.k === st.tab);
    if (tab?.body) {
      table.hidden = true; alt.hidden = false;
      alt.replaceChildren(tab.body(q));
    } else {
      table.hidden = false; alt.hidden = true;
      const { key, dir } = st.sort;
      /* a tab can have its own test, so one row can sit under two tabs (yours, and waiting on your approval) */
      const tabDef = tabList().find(t => t.k === st.tab);
      const list = all.filter(x => st.tab === 'all' || (tabDef?.in ? tabDef.in(x) : cfg.tabOf(x) === st.tab))
        .filter(x => !q || cfg.text(x).toLowerCase().includes(q))
        .sort((a, b) => { const x = cfg.val(a, key), y = cfg.val(b, key); return (x < y ? -1 : x > y ? 1 : 0) * dir; });
      /* grouped (19 Nov): a quiet heading per value, its mark, name and count; a click folds it */
      const g = grid ? null : cfg.groups?.find(x => x.key === st.group);
      if (g) {
        const buckets = new Map();
        list.forEach(x => { const v = g.of(x) ?? ''; if (!buckets.has(v)) buckets.set(v, []); buckets.get(v).push(x); });
        const keys = [...buckets.keys()].sort((a, b) => (g.order ? g.order(a) - g.order(b) : 0) || String(a).localeCompare(String(b)));
        st.folded ||= {};
        rows.replaceChildren(...keys.flatMap(v => {
          const fk = g.key + ':' + v, shut = !!st.folded[fk];
          return [h('button', { class: 'pb-grp' + (shut ? ' is-shut' : ''), type: 'button', 'aria-expanded': String(!shut),
            onclick: () => { st.folded[fk] = !shut; paint(); } },
            h('span', { class: 'pb-grp-c', html: PB_SVG.chev }), g.mark ? g.mark(v) : null,
            h('span', { class: 'pb-grp-t' }, (g.label_of ? g.label_of(v) : v) || 'None'), h('span', { class: 'pb-grp-n' }, String(buckets.get(v).length))),
            ...(shut ? [] : buckets.get(v).map(rowEl))];
        }));
      } else rows.replaceChildren(...(grid ? [] : list.map(rowEl)));
      rows.classList.toggle('is-grouped', !!g);
      if (cards) {
        cards.replaceChildren(...(grid ? list.map(cfg.cards) : []));
        cards.hidden = !grid;
        table.hidden = grid;
        for (const b of segBtns) b.setAttribute('aria-checked', String(b.dataset.k === st.view));
        placeGlide();
        if (!glide.classList.contains('is-placed')) requestAnimationFrame(placeGlide);
      }
      empty.replaceChildren(q ? `Nothing matches “${st.find.trim()}”.`
        : st.tab === 'all' ? (cfg.empty || 'Nothing here yet.') : `Nothing under ${tab.label}.`);
      empty.hidden = list.length > 0;
      paintHead();
      pbFitWatch(table);
    }
    MX.flash = null;
  }

  const qIn = h('input', { type: 'search', placeholder: 'Search ' + cfg.label.toLowerCase(), 'aria-label': 'Search ' + cfg.label.toLowerCase(),
    value: st.find, oninput: (e) => { st.find = e.target.value; paint(); },
    onkeydown: (e) => {
      if (e.key !== 'Escape') return;
      e.stopPropagation(); e.target.value = ''; st.find = ''; paint(); search.classList.remove('is-open'); e.target.blur();
    },
    onblur: () => { if (!st.find) search.classList.remove('is-open'); } });
  const search = h('div', { class: 'pb-find pb-list-find' + (st.find ? ' is-open' : '') },
    h('button', { class: 'pb-find-btn', type: 'button', 'aria-label': 'Search ' + cfg.label.toLowerCase(), 'data-tip': 'Search ' + cfg.label,
      html: PB_SVG.search, onclick: () => { search.classList.add('is-open'); qIn.focus(); } }),
    qIn);

  /* ── filters: a quiet funnel beside the glass; its count says how many are on, and the panel clears them ── */
  let fbtn = null, paintChips = null, dropsEl = null, paintDrops = null;
  if (cfg.filters) {
    st.filters ||= {};
    const active = () => cfg.filters.filter(f => st.filters[f.key]?.length);
    const nameOf = (f, v) => (f.label_of ? f.label_of(v) : v) || f.none || '—';
    fbtn = h('button', { class: 'pb-find-btn mx-fbtn', type: 'button', 'aria-label': 'Filter', 'data-tip': 'Filter', 'aria-haspopup': 'true',
      html: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"><path d="M2.5 4.5h11M4.5 8h7M6.5 11.5h3"/></svg>',
      onclick: (e) => { e.stopPropagation(); openFilters(); } });
    const n = h('span', { class: 'mx-fbtn-n' });
    fbtn.append(n);
    paintChips = () => {
      const on = active();
      n.textContent = on.length ? String(on.reduce((s, f) => s + st.filters[f.key].length, 0)) : '';
      fbtn.classList.toggle('is-on', on.length > 0);
    };
    function openFilters(anchor = fbtn, only = null, onClose) {
      mxFilterPop({ anchor, filters: cfg.filters, items: cfg.items(), st, only, onChange: paint, onClose, counts: cfg.counts !== false });
    }
    /* one field's dropdown; an added field closed with nothing chosen leaves the bar again */
    const openFilter = (anchor, k) => openFilters(anchor, k, () => {
      if (!st.extra?.includes(k) || st.filters[k]?.length) return;
      st.extra = st.extra.filter(x => x !== k); paintDrops();
    });
    /* the critical fields as quiet dropdowns in place of tabs: a view, then one per field (cfg.drops) */
    if (cfg.drops) {
      const CHEV = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 6.5 8 10l3.5-3.5"/></svg>';
      dropsEl = h('div', { class: 'mx-drops' });
      paintDrops = () => {
        const all = cfg.items().filter(passes);
        const tl = tabList(), cur = tl.find(t => t.k === st.tab) || tl[0];
        const count = (t) => t.k === 'all' ? all.length : all.filter(x => t.in ? t.in(x) : cfg.tabOf(x) === t.k).length;
        const view = h('button', { class: 'mx-dd is-view', type: 'button', 'aria-haspopup': 'menu',
          onclick: (e) => { e.stopPropagation(); mxViewPop({ anchor: e.currentTarget, find: !!cfg.viewFind, counts: cfg.counts !== false, views: tl.map(t => ({ label: t.label, mark: t.mark, n: count(t), on: t.k === st.tab, run: () => { st.tab = t.k; paint(); } })) }); } },
          cur.label, cfg.viewCount === false ? null : h('span', { class: 'mx-dd-n' }, (document.documentElement.classList.contains('is-embed') ? '(' + count(cur) + ')' : String(count(cur)))), h('span', { class: 'mx-dd-c', html: CHEV }));
        /* filters added with + (cfg.more) sit after the fixed ones and look the same; one left empty goes again */
        st.extra = (st.extra || []).filter(k => cfg.more?.includes(k));
        const fields = [...cfg.drops, ...st.extra].map(k => cfg.filters.find(f => f.key === k)).filter(Boolean).map(f => {
          const on = st.filters[f.key] || [];
          const say = on.length ? `${f.label}: ${nameOf(f, on[0])}${on.length > 1 ? ' +' + (on.length - 1) : ''}` : f.label;
          const btn = h('button', { class: 'mx-dd' + (on.length ? ' is-on' : ''), type: 'button', 'aria-haspopup': 'true',
            onclick: (e) => { e.stopPropagation(); openFilter(btn, f.key); } }, say, h('span', { class: 'mx-dd-c', html: CHEV }));
          btn.dataset.k = f.key;
          return btn;
        });
        const left = (cfg.more || []).filter(k => !st.extra.includes(k)).map(k => cfg.filters.find(f => f.key === k)).filter(Boolean);
        const add = left.length ? h('button', { class: 'mx-dd mx-dd-add', type: 'button', 'aria-haspopup': 'menu',
          /* "+ Add", not a bare plus (20 Nov): it says what it does without a tooltip */
          html: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M8 3.5v9M3.5 8h9"/></svg><span>Add</span>',
          onclick: (e) => { e.stopPropagation(); menu(e.currentTarget, left.map(f => ({ label: f.label, run: () => {
            st.extra.push(f.key); paintDrops();
            const b = dropsEl.querySelector(`.mx-dd[data-k="${f.key}"]`);
            if (b) { b.classList.add('is-new'); openFilter(b, f.key); }
          } })));
          /* the menu opens from the left edge of "+ Add", under its plus (20 Nov) */
          const a = e.currentTarget.getBoundingClientRect();
          if (openMenu) openMenu.style.left = Math.min(a.left, innerWidth - openMenu.offsetWidth - 12) + 'px'; } }) : null;
        dropsEl.replaceChildren(...[view, h('span', { class: 'mx-drops-sep' }), ...fields, add].filter(Boolean));   // no "+ Add" when nothing is left to add: a null here printed as text (20 Nov)
      };
    }
  }

  /* group by: a quiet icon, the list of fields it can group on; on while a grouping is set */
  /* the three right-hand icons share the search glyph's drawing: 24 grid, 1.7 stroke, round ends (19 Nov) */
  const GRP_IC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4.5" width="17" height="6" rx="1.8"/><rect x="3.5" y="13.5" width="17" height="6" rx="1.8"/></svg>';
  const grpBtn = cfg.groups ? h('button', { class: 'mx-barbtn mx-grpbtn', type: 'button', 'aria-label': 'Group By', 'data-tip': 'Group By', 'aria-haspopup': 'dialog', html: GRP_IC,
    onclick: (e) => { e.stopPropagation(); mxGroupPop(grpBtn, [
      { key: null, label: 'No grouping' },
      ...cfg.groups.map(g => ({ key: g.key, label: g.label }))], st.group,
      (k) => { st.group = k; paint(); paintGrp(); }); } }) : null;
  const paintGrp = () => grpBtn?.classList.toggle('is-on', !!st.group);
  paintGrp();
  /* a column added, hidden or moved (20 Nov): the columns that stay slide to their new place, a new one fades in */
  const colFlip = (change) => {
    const was = new Map(cfg.cols.map((c, i) => [c.key, head.children[i]?.getBoundingClientRect().left]));
    change();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ease = 'cubic-bezier(.2,0,0,1)';
    cfg.cols.forEach((c, i) => {
      const cells = [head.children[i], ...rows.querySelectorAll(`.pb-tr > :nth-child(${i + 1})`)].filter(Boolean);
      const x0 = was.get(c.key);
      if (x0 == null) return cells.forEach(el => el.animate([{ opacity: 0, transform: 'translateX(-8px)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: ease, delay: 60, fill: 'backwards' }));
      const dx = x0 - head.children[i].getBoundingClientRect().left;
      if (Math.abs(dx) > 0.5) cells.forEach(el => el.animate([{ transform: `translateX(${dx}px)` }, { transform: 'none' }], { duration: 320, easing: ease }));
    });
  };
  /* the columns button, just before search */
  const colBtn = cfg.columns ? h('button', { class: 'mx-barbtn mx-colbtn', type: 'button', 'aria-label': 'Columns', 'data-tip': 'Columns', 'aria-haspopup': 'dialog',
    html: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 7.5h9M17.5 7.5H20M4 16.5h2.5M11 16.5h9"/><circle cx="15.2" cy="7.5" r="2.2"/><circle cx="8.8" cy="16.5" r="2.2"/></svg>',
    onclick: (e) => { e.stopPropagation(); mxColsPop({ anchor: colBtn, columns: cfg.columns, def: colDef, get: colKeys,
      set: (keys) => colFlip(() => { (state.cols ||= {})[cfg.columnsKey] = keys; save(); paint(); }),
      reset: () => colFlip(() => { if (state.cols) delete state.cols[cfg.columnsKey]; save(); paint(); }) }); } }) : null;

  paint();
  return { el: h('div', { class: 'pb-card' + (cfg.filters ? ' has-filters' : '') },
    h('div', { class: 'pb-bar-list' + (dropsEl ? ' has-drops' : '') + (colBtn || grpBtn ? ' has-cols' : '') }, dropsEl || tabs, fbtn && !cfg.noFunnel ? h('span', { class: 'mx-fwrap' }, fbtn) : null,
      colBtn || grpBtn ? h('span', { class: 'mx-bartools' }, grpBtn, colBtn) : null, search, seg), table, cards, alt), paint };
}

/* Group by (20 Nov): a list of names only, since any list can group on any field. The character is in the motion:
   a soft highlight rests on the one chosen and glides to whichever row the pointer is on. Three takes on marking the
   chosen one; V flips between them while the menu is open: 1 a tick at the end, 2 an ink rail on the highlight, 3 a radio dot */
let MX_GRP_V = 1;
function mxGroupPop(anchor, rows, now, done) {
  if (openMenu && openMenu.dataset.for === 'mx-grp') return closeMenu();
  closeMenu();
  const list = h('div', { class: 'mx-grp-list' });
  const glide = h('span', { class: 'mx-grp-glide', 'aria-hidden': 'true' });
  const el = h('div', { class: 'menu mx-grp-pop is-v' + MX_GRP_V, role: 'menu', 'data-for': 'mx-grp' }, list);
  let onRow = null;
  const btns = rows.map((r, i) => {
    const on = (r.key || null) === (now || null);
    const b = h('button', { class: 'mx-grp-r' + (on ? ' is-on' : '') + (r.key ? '' : ' is-none'), type: 'button', role: 'menuitemradio', 'aria-checked': String(on),
      onclick: () => { closeMenu(); if (!on) done(r.key); },
      onpointerenter: () => moveTo(b), onfocus: () => moveTo(b) },
      h('span', { class: 'mx-grp-dot', 'aria-hidden': 'true' }),
      h('span', { class: 'mx-grp-l' }, r.label),
      h('span', { class: 'mx-grp-tick', html: on ? TICK_IC : '' }));
    return b;
  });
  const chosen = btns.find(b => b.classList.contains('is-on')) || btns[0];
  const moveTo = (b, still) => {
    onRow = b;
    glide.classList.toggle('is-still', !!still);
    glide.classList.toggle('on-chosen', b === chosen);
    glide.style.transform = `translateY(${b.offsetTop}px)`; glide.style.height = b.offsetHeight + 'px';
  };
  list.append(glide, btns[0], h('div', { class: 'mx-grp-rule' }), ...btns.slice(1));
  list.addEventListener('pointerleave', () => moveTo(chosen));
  el.addEventListener('keydown', (e) => {
    if (e.key.toLowerCase() !== 'v' || e.metaKey || e.ctrlKey) return;
    e.preventDefault(); el.classList.remove('is-v' + MX_GRP_V); MX_GRP_V = MX_GRP_V % 3 + 1; el.classList.add('is-v' + MX_GRP_V);
  });
  document.body.append(el);
  openMenu = el;
  const r = anchor.getBoundingClientRect();
  el.style.top = (r.bottom + 6) + 'px';
  el.style.left = Math.max(12, Math.min(r.right - el.offsetWidth, innerWidth - el.offsetWidth - 12)) + 'px';
  moveTo(chosen, true); requestAnimationFrame(() => glide.classList.remove('is-still')); chosen.focus({ preventScroll: true });
  el.classList.add('opening');
  el.addEventListener('click', e => e.stopPropagation());
  anchor.setAttribute('aria-expanded', 'true');
  const watch = new MutationObserver(() => { if (!el.isConnected) { anchor.setAttribute('aria-expanded', 'false'); watch.disconnect(); } });
  watch.observe(document.body, { childList: true });
}

/* Columns (19 Nov): what the table shows, in its order. Drag a row by its grip to move it (the table follows as it
   lands), × hides it, and the fields below add one at the end. The first column stays put. Alt+↑/↓ moves a row too. */
function mxColsPop({ anchor, columns, def, get, set, reset }) {
  const open = document.querySelector('.mx-cols');
  if (open) { open.__shut?.(); if (open.__anchor === anchor) return; }
  const byKey = (k) => columns.find(c => c.key === k);
  const GRIP = '<svg viewBox="0 0 16 16" fill="currentColor"><circle cx="6" cy="4" r="1.1"/><circle cx="10" cy="4" r="1.1"/><circle cx="6" cy="8" r="1.1"/><circle cx="10" cy="8" r="1.1"/><circle cx="6" cy="12" r="1.1"/><circle cx="10" cy="12" r="1.1"/></svg>';
  const X = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M4.5 4.5l7 7M11.5 4.5l-7 7"/></svg>';
  const PLUS = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M8 3.5v9M3.5 8h9"/></svg>';
  const LOCK = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"><rect x="3.5" y="7" width="9" height="6.5" rx="1.5"/><path d="M5.5 7V5.2a2.5 2.5 0 0 1 5 0V7"/></svg>';
  const pop = h('div', { class: 'mx-cols', role: 'dialog', 'aria-label': 'Columns' });
  const shown = h('div', { class: 'mx-cols-list', role: 'list' });
  const rest = h('div', { class: 'mx-cols-rest' });
  const foot = h('div', { class: 'mx-cols-foot' });
  pop.append(shown, rest, foot);
  let fresh = null;   // a column just added: it slides in

  /* every change re-lays the popover out with a FLIP: a column moving between the list and "Add a column" glides
     there, the rest close up, and the popover's height follows (20 Nov, "too jerky") */
  const paintPop = () => {
    const from = new Map([...pop.querySelectorAll('[data-k]')].map(el => [el.dataset.k, el.getBoundingClientRect().top]));
    const h0 = pop.isConnected ? pop.offsetHeight : 0;
    layPop();
    if (!h0 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ease = 'cubic-bezier(.2,0,0,1)';
    pop.querySelectorAll('[data-k]').forEach(el => {
      const y0 = from.get(el.dataset.k);
      if (y0 == null) return el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: ease });
      const dy = y0 - el.getBoundingClientRect().top;
      if (Math.abs(dy) > 0.5) el.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], { duration: 300, easing: ease });
    });
    const h1 = pop.offsetHeight;
    if (h1 !== h0) pop.animate([{ height: h0 + 'px' }, { height: h1 + 'px' }], { duration: 300, easing: ease });
  };
  const layPop = () => {
    const keys = get();
    shown.replaceChildren(...keys.map((k, i) => {
      const c = byKey(k), lock = i === 0;
      const row = h('div', { class: 'mx-cols-row' + (lock ? ' is-lock' : '') + (k === fresh ? ' is-new' : ''), role: 'listitem', tabindex: lock ? '-1' : '0', 'data-k': k,
        'aria-label': c.label + (lock ? ' (always shown)' : ', Alt+arrow keys to move'),
        onkeydown: (e) => {
          if (lock || !e.altKey || !['ArrowUp', 'ArrowDown'].includes(e.key)) return;
          e.preventDefault();
          const to = i + (e.key === 'ArrowUp' ? -1 : 1);
          if (to < 1 || to >= keys.length) return;
          const next = keys.slice(); next.splice(i, 1); next.splice(to, 0, k);
          set(next.slice(1)); paintPop(); shown.querySelector(`[data-k="${k}"]`)?.focus();
        } },
        h('span', { class: 'mx-cols-grip', html: lock ? LOCK : GRIP, 'aria-hidden': 'true' }),
        h('span', { class: 'mx-cols-t' }, c.label),
        lock ? null : h('button', { class: 'mx-cols-x', type: 'button', 'aria-label': 'Hide ' + c.label, 'data-tip': 'Hide Column', html: X,
          onclick: (e) => { e.stopPropagation(); set(get().filter(x => x !== k).slice(1)); paintPop(); } }));
      if (!lock) row.addEventListener('pointerdown', (e) => drag(e, row, i));
      return row;
    }));
    fresh = null;
    const hidden = columns.filter(c => !keys.includes(c.key));
    rest.hidden = !hidden.length;
    rest.replaceChildren(h('div', { class: 'mx-cols-h' }, 'Add a column'),
      ...hidden.map(c => h('button', { class: 'mx-cols-add', type: 'button', 'data-k': c.key,
        onclick: () => { fresh = c.key; set([...get().slice(1), c.key]); paintPop(); } },
        h('span', { class: 'mx-cols-grip', html: PLUS, 'aria-hidden': 'true' }), h('span', { class: 'mx-cols-t' }, c.label))));
    const same = keys.slice(1).join() === def.filter(k => k !== columns[0].key).join();
    foot.hidden = same;
    foot.replaceChildren(h('button', { class: 'mx-fclear', type: 'button', onclick: () => { reset(); paintPop(); } }, 'Reset to default'));
  };

  /* drag: the row lifts and follows the pointer; the others make room; the table takes the order as it lands */
  function drag(e, row, from) {
    if (e.button !== 0 || e.target.closest('.mx-cols-x')) return;
    const rows = [...shown.children], y0 = e.clientY;
    const step = row.offsetHeight + 2;
    let to = from, live = false;
    const move = (ev) => {
      const dy = ev.clientY - y0;
      if (!live) { if (Math.abs(dy) < 3) return; live = true; pop.classList.add('is-dragging'); row.classList.add('is-lift'); row.setPointerCapture?.(e.pointerId); }
      const lim = Math.max((1 - from) * step - 6, Math.min((rows.length - 1 - from) * step + 6, dy));
      row.style.transform = `translateY(${lim}px)`;
      to = Math.max(1, Math.min(rows.length - 1, from + Math.round(dy / step)));
      rows.forEach((r, j) => { if (r === row) return;
        const s = from < j && j <= to ? -step : to <= j && j < from ? step : 0;
        r.style.transform = s ? `translateY(${s}px)` : ''; });
    };
    const up = () => {
      removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up);
      if (!live) return;
      row.classList.add('is-settle');
      row.style.transform = `translateY(${(to - from) * step}px)`;
      setTimeout(() => {
        pop.classList.remove('is-dragging');
        const keys = get(); const [k] = keys.splice(from, 1); keys.splice(to, 0, k);
        if (to !== from) { fresh = null; set(keys.slice(1)); }
        paintPop();
        const landed = shown.querySelector(`[data-k="${k}"]`);
        landed?.classList.add('is-landed'); setTimeout(() => landed?.classList.remove('is-landed'), 600);
      }, 170);
    };
    addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
  }

  paintPop();
  document.body.append(pop);
  const r = anchor.getBoundingClientRect();
  pop.style.top = (r.bottom + 6) + 'px';
  pop.style.left = Math.max(12, Math.min(r.left, innerWidth - pop.offsetWidth - 12)) + 'px';
  anchor.setAttribute('aria-expanded', 'true');
  pop.__anchor = anchor;
  const shut = (e) => {
    if (e && (e.type === 'keydown' ? e.key !== 'Escape' : pop.contains(e.target) || anchor.contains(e.target))) return;
    pop.remove(); anchor.setAttribute('aria-expanded', 'false');
    removeEventListener('mousedown', shut, true); removeEventListener('keydown', shut, true);
  };
  pop.__shut = () => shut();
  addEventListener('mousedown', shut, true); addEventListener('keydown', shut, true);
}

/* the view picker, drawn exactly like a field dropdown: a box, the name, its count; one view at a time */
function mxViewPop({ anchor, views, find = false, title = null, counts = true }) {
  document.querySelector('.mx-fpop')?.remove();
  const TICK = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m4 8.3 2.6 2.6L12 5.4"/></svg>';
  /* with find (19 Nov): Search on top, ↑/↓ and Enter, as the Details pickers have it */
  const sec = h('div', { class: 'mx-fpop-sec' });
  let at = Math.max(0, views.findIndex(v => v.on)), shown = views;
  const paint = () => {
    const k = q ? q.value.trim().toLowerCase() : '';
    shown = views.filter(v => !k || v.label.toLowerCase().includes(k));
    at = Math.min(at, Math.max(shown.length - 1, 0));
    sec.replaceChildren(...shown.map((v, i) => h('button', { class: 'mx-fpop-opt' + (v.on ? ' is-on' : '') + (v.n === 0 && !v.on ? ' is-zero' : '') + (find && i === at ? ' is-at' : ''), type: 'button', role: 'menuitemradio', 'aria-checked': String(!!v.on),
      onclick: () => { close(); v.run(); } },
      h('span', { class: 'mx-fpop-box', html: TICK }), v.mark ? v.mark() : null, h('span', { class: 'mx-fpop-t' }, v.label),
      counts ? h('span', { class: 'mx-fpop-n' }, String(v.n)) : null)));   /* Templates: no count at the end (20 Nov); other lists keep theirs */
  };
  const q = find ? h('input', { class: 'mx-fpop-q', type: 'text', placeholder: 'Search', 'aria-label': 'Search', autocomplete: 'off',
    oninput: () => { at = 0; paint(); },
    onkeydown: (e) => {
      if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && shown.length) { e.preventDefault(); at = (at + (e.key === 'ArrowDown' ? 1 : -1) + shown.length) % shown.length; paint(); }
      else if (e.key === 'Enter' && shown[at]) { e.preventDefault(); close(); shown[at].run(); }
    } }) : null;
  const pop = h('div', { class: 'mx-fpop is-one', role: 'dialog', 'aria-label': title || 'View' },
    title ? h('div', { class: 'mx-fpop-h mx-fpop-title' }, title) : null,
    q ? h('div', { class: 'mx-fpop-head' }, h('span', { class: 'mx-ap-glass', html: PB_SVG.search }), q) : null,
    h('div', { class: 'mx-fpop-secs' }, sec));
  paint();
  document.body.append(pop);
  if (q) setTimeout(() => q.focus(), 0);
  const r = anchor.getBoundingClientRect();
  pop.style.top = (r.bottom + 6) + 'px';
  pop.style.left = Math.min(r.left, innerWidth - pop.offsetWidth - 12) + 'px';
  anchor.setAttribute('aria-expanded', 'true');
  const close = () => { pop.remove(); anchor.setAttribute('aria-expanded', 'false'); removeEventListener('mousedown', shut, true); removeEventListener('keydown', shut, true); };
  const shut = (e) => { if (e.type === 'keydown' ? e.key !== 'Escape' : pop.contains(e.target) || anchor.contains(e.target)) return; close(); };
  addEventListener('mousedown', shut, true); addEventListener('keydown', shut, true);
}

/* the filter panel, for every field or for one (a dropdown in the list's head). Any number of values per
   field; a row stays if it has one of them. Typing finds a field or a value. Escape or a click outside closes. */
function mxFilterPop({ anchor, filters, items, st, only = null, onChange, onClose, find = true, counts = true }) {
  document.querySelector('.mx-fpop')?.remove();
  st.filters ||= {};
  const fval = (f, x) => f.of(x) ?? '';
  const nameOf = (f, v) => (f.label_of ? f.label_of(v) : v) || f.none || '—';
  const list = only ? filters.filter(f => f.key === only) : filters;
  const pop = h('div', { class: 'mx-fpop' + (only ? ' is-one' : ''), role: 'dialog', 'aria-label': only ? list[0]?.label : 'Filter' });
  /* ↑/↓ walk the choices and Enter ticks one, as the Details pickers do (19 Nov) */
  let at = -1;
  const opts = () => [...secs.querySelectorAll('.mx-fpop-opt')];
  const markAt = () => opts().forEach((o, i) => o.classList.toggle('is-at', i === at));
  /* the Templates list (counts: false) says 'Search' (19 Nov); other lists keep their own words */
  const fq = h('input', { class: 'mx-fpop-q', type: 'text',
    placeholder: !counts ? 'Search' : only ? `Find ${list[0]?.label.toLowerCase()}…` : 'Filter by…',
    'aria-label': only ? 'Search ' + list[0]?.label.toLowerCase() : 'Search filters', autocomplete: 'off',
    oninput: () => { at = fq.value.trim() ? 0 : -1; paintPop(); },
    onkeydown: (e) => {
      const o = opts();
      if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && o.length) { e.preventDefault(); at = (at + (e.key === 'ArrowDown' ? 1 : -1) + o.length) % o.length; markAt(); o[at].scrollIntoView({ block: 'nearest' }); }
      else if (e.key === 'Enter' && o[at]) { e.preventDefault(); o[at].click(); }
    } });
  const secs = h('div', { class: 'mx-fpop-secs' });
  const ffoot = h('div', { class: 'mx-fpop-foot' });
  /* a search box only where there is something to search: the whole panel, or a long list */
  const longest = Math.max(...list.map(f => f.fixed ? f.fixed.length : new Set(items.map(x => fval(f, x))).size));
  const needFind = find && (!only || longest > 7 || !!list[0]?.find);   // find: false for a list whose chips have no search box (Repository)
  /* a custom date range, for a field that has one */
  const rf = only && list[0]?.range ? list[0] : null;
  const rangeRow = rf ? h('button', { class: 'mx-fpop-opt mx-fpop-cal-go', type: 'button', onclick: () => openCal() },
    h('span', { class: 'mx-fpop-cal-ic', html: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3.8" y="5" width="16.4" height="14.5" rx="2.2"/><path d="M3.8 9.6h16.4M8.5 3.4v3.2M15.5 3.4v3.2"/></svg>' }),
    h('span', { class: 'mx-fpop-t' }, 'Custom range…'), h('span', { class: 'mx-fpop-n', html: '<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5 10.5 8 6 12.5"/></svg>' })) : null;
  /* the range picker: a month, click a start and an end; the days between shade in */
  const openCal = () => {
    const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const cur = (st.filters[rf.key] || []).find(v => String(v).startsWith('range:'));
    let a = cur ? cur.split(':')[1] : null, b = cur ? cur.split(':')[2] : null, hover = null;
    const t0 = new Date(); t0.setHours(0, 0, 0, 0);
    let month = new Date((a ? new Date(a + 'T12:00:00') : t0).getFullYear(), (a ? new Date(a + 'T12:00:00') : t0).getMonth(), 1);
    const short = (x) => new Date(x + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
    const cal = h('div', { class: 'mx-cal' });
    const paintCal = () => {
      const first = new Date(month), lead = (first.getDay() + 6) % 7;
      const start = new Date(first); start.setDate(1 - lead);
      const lo = a && (b || hover) ? (a < (b || hover) ? a : (b || hover)) : a, hi = a && (b || hover) ? (a < (b || hover) ? (b || hover) : a) : null;
      const days = Array.from({ length: 42 }, (_, i) => { const d = new Date(start); d.setDate(start.getDate() + i); return d; });
      const say = !a ? 'Pick a start date' : !b ? `${short(a)} – pick an end` : `${short(lo)} – ${short(hi)}`;
      cal.replaceChildren(
        h('div', { class: 'mx-cal-h' },
          h('button', { class: 'mx-cal-nav', type: 'button', 'aria-label': 'Previous month', onclick: () => { month = new Date(month.getFullYear(), month.getMonth() - 1, 1); paintCal(); },
            html: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3.5 5.5 8l4.5 4.5"/></svg>' }),
          h('span', { class: 'mx-cal-m' }, month.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })),
          h('button', { class: 'mx-cal-nav', type: 'button', 'aria-label': 'Next month', onclick: () => { month = new Date(month.getFullYear(), month.getMonth() + 1, 1); paintCal(); },
            html: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5 10.5 8 6 12.5"/></svg>' })),
        h('div', { class: 'mx-cal-g' }, ...['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(x => h('span', { class: 'mx-cal-dow' }, x)),
          ...days.map(d => { const k = iso(d), out = d.getMonth() !== month.getMonth();
            const edge = k === lo || k === hi || (k === a && !hi), mid = lo && hi && k > lo && k < hi;
            return h('button', { class: 'mx-cal-d' + (out ? ' is-out' : '') + (edge ? ' is-edge' : '') + (mid ? ' is-mid' : '') + (k === lo && hi ? ' is-lo' : '') + (k === hi && lo !== hi ? ' is-hi' : '') + (d.getTime() === t0.getTime() ? ' is-today' : ''),
              type: 'button', onmouseenter: () => { if (a && !b) { hover = k; paintCal(); } },
              onclick: () => { if (!a || b) { a = k; b = null; } else { b = k; if (b < a) [a, b] = [b, a]; } hover = null; paintCal(); } }, h('span', {}, String(d.getDate()))); })),
        h('div', { class: 'mx-cal-f' }, h('span', { class: 'mx-cal-say' }, say),
          h('button', { class: 'mx-fclear', type: 'button', onclick: () => { paintBack(); } }, 'Back'),
          h('button', { class: 'pb-btn pb-btn--primary mx-cal-ok', type: 'button', disabled: !(a && b), onclick: () => {
            const arr = (st.filters[rf.key] || []).filter(v => !String(v).startsWith('range:')); arr.push(`range:${a}:${b}`); st.filters[rf.key] = arr; onChange(); paintBack(); } }, 'Apply')));
    };
    const paintBack = () => { pop.classList.remove('is-cal'); cal.remove(); [secs, rangeRow, ffoot].forEach(x => { if (x) x.hidden = false; }); paintPop(); };
    pop.classList.add('is-cal'); [secs, rangeRow, ffoot].forEach(x => { if (x) x.hidden = true; });
    pop.append(cal); paintCal();
  };
  pop.append(...[needFind ? h('div', { class: 'mx-fpop-head' }, h('span', { class: 'mx-ap-glass', html: PB_SVG.search }), fq) : null, secs, rangeRow, ffoot].filter(Boolean));
  const onCount = () => list.reduce((n, f) => n + (st.filters[f.key]?.length || 0), 0);
  const paintFoot = () => { const n = onCount(); ffoot.hidden = !n;
    ffoot.replaceChildren(h('span', { class: 'mx-fpop-on' }, `${n} selected`),
      h('button', { class: 'mx-fclear', type: 'button', onclick: () => { list.forEach(f => { delete st.filters[f.key]; }); onChange(); paintPop(); } }, 'Clear')); };
  const paintPop = () => { paintFoot(); paintSecs(); markAt(); };
  const paintSecs = () => secs.replaceChildren(...list.map(f => {
    const t = fq.value.trim().toLowerCase();
    const custom = (st.filters[f.key] || []).filter(v => String(v).startsWith('range:'));
    const vals = (f.fixed ? [...f.fixed, ...custom] : [...new Set(items.map(x => fval(f, x)))].sort((a, b) => (f.order ? (f.order(a) - f.order(b)) || String(a).localeCompare(String(b)) : String(a).localeCompare(String(b)))))
      .filter(v => !t || (!only && f.label.toLowerCase().includes(t)) || String(nameOf(f, v)).toLowerCase().includes(t));
    const countOf = (v) => items.filter(x => f.test ? f.test(v, x) : fval(f, x) === v).length;
    if (!vals.length) return '';
    return h('div', { class: 'mx-fpop-sec' }, only ? null : h('div', { class: 'mx-fpop-h' }, f.label),
      ...vals.map(v => {
        const on = st.filters[f.key]?.includes(v);
        const n = countOf(v);
        return h('button', { class: 'mx-fpop-opt' + (on ? ' is-on' : '') + (!n && !on ? ' is-zero' : ''), type: 'button', role: 'menuitemcheckbox', 'aria-checked': String(!!on),
          onclick: () => { const a = st.filters[f.key] ||= []; on ? a.splice(a.indexOf(v), 1) : a.push(v); onChange(); paintPop(); } },
          h('span', { class: 'mx-fpop-box', html: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m4 8.3 2.6 2.6L12 5.4"/></svg>' }),
          f.mark ? f.mark(v) : null,
          h('span', { class: 'mx-fpop-t' }, nameOf(f, v)),
          counts ? h('span', { class: 'mx-fpop-n' }, String(n)) : null);   /* Templates: no count at the end (20 Nov); other lists keep theirs */
      }));
  }));
  paintPop();
  document.body.append(pop);
  if (needFind) setTimeout(() => fq.focus(), 0);
  const r = anchor.getBoundingClientRect();
  pop.style.top = (r.bottom + 6) + 'px';
  pop.style.left = (only ? Math.min(r.left, innerWidth - pop.offsetWidth - 12) : Math.max(12, r.right - pop.offsetWidth)) + 'px';
  anchor.setAttribute('aria-expanded', 'true');
  const shut = (e) => {
    if (e.type === 'keydown' ? e.key !== 'Escape' : pop.contains(e.target) || anchor.contains(e.target)) return;
    pop.remove(); anchor.setAttribute('aria-expanded', 'false');
    removeEventListener('mousedown', shut, true); removeEventListener('keydown', shut, true);
    onClose?.();
  };
  addEventListener('mousedown', shut, true); addEventListener('keydown', shut, true);
}

/* the page a list sits on: its name, and the one thing you came to do */
function mxListPage(title, cta, body) {
  return h('div', { class: 'pb mx' },
    h('header', { class: 'lib-head pb-head' }, h('h1', { class: 'view-title' }, title), cta), body);
}
const mxCta = (label, run, popup) => h('button', { class: 'btn btn--primary pb-new', type: 'button',
  ...(popup ? { 'aria-haspopup': 'menu', 'aria-expanded': 'false' } : {}),
  onclick: (e) => { e.stopPropagation(); run(e.currentTarget, e.detail === 0); } }, icon('plus', 'ico ico-14'), label);

/* the page one thing sits on: the way back, its mark and name (typed
   straight onto the page, no box), what can be done with it, and a line
   about it */
function mxDetailPage({ view, back, tile, item, key = 'name', placeholder, sub, actions, desc, onName }, ...body) {
  const title = h('input', { class: 'mx-title', value: item[key] || '', placeholder, 'aria-label': 'Name',
    oninput: (e) => { item[key] = e.target.value; item.updated = mxNow(); save(); onName?.(); } });
  const about = desc === false ? null : h('textarea', { class: 'mx-desc', rows: '1', placeholder: 'Add a description',
    'aria-label': 'Description', oninput: (e) => { item.description = e.target.value; save(); } });
  if (about) about.value = item.description || '';
  const page = h('div', { class: 'pb mx mx-page' },
    h('button', { class: 'mx-back', type: 'button', onclick: () => { mxClose(view); go(view); } },
      h('span', { class: 'mx-back-ar', html: PB_SVG.chev }), back),
    h('header', { class: 'mx-head' },
      h('div', { class: 'mx-head-main' }, tile, title),
      h('div', { class: 'mx-head-acts' }, ...(actions || []))),
    sub ? h('div', { class: 'mx-sub' }, ...[].concat(sub)) : null,
    about, ...body);
  page.titleEl = title;
  return page;
}

/* something deleted leaves with a way back */
function mxRemove(list, item, row, noun, after) {
  const at = list.indexOf(item);
  if (at < 0) return;
  list.splice(at, 1); save();
  const done = () => after?.();
  if (row?.isConnected) pbLeave(row, done); else done();
  pbToast(`Deleted “${item.name || item.title || 'Untitled'}”`, { label: 'Undo', run: () => {
    list.splice(Math.min(at, list.length), 0, item); save(); MX.flash = item.id; after?.(true);
  } });
}

/* ── choosing from a list ─────────────────────────────────────
   Tick the ones you want. Groups are named; one tick or many. */
function mxPick({ title, sub, groups, one, action = 'Add', onDone }) {
  const chosen = new Set();
  const dim = h('div', { class: 'pb-dim', onclick: (e) => { if (e.target === dim) close(); } });
  const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); close(); } };
  const close = () => { removeEventListener('keydown', onKey, true); dim.classList.add('is-closing'); setTimeout(() => dim.remove(), 150); };
  const add = h('button', { class: 'btn btn--primary', type: 'button', disabled: true,
    onclick: () => { close(); onDone([...chosen]); } }, action);
  const rows = [];
  const list = h('div', { class: 'pb-src-list mx-pick-list' }, ...groups.filter(g => g.items.length).flatMap(g => [
    g.label ? h('div', { class: 'mx-pick-sec' }, g.label) : null,
    ...g.items.map(it => {
      const b = h('button', { class: 'pb-src-f', type: 'button', role: one ? 'radio' : 'checkbox', 'aria-checked': 'false',
        onclick: () => {
          if (one) { chosen.clear(); rows.forEach(r => r.setAttribute('aria-checked', 'false')); }
          chosen.has(it.id) ? chosen.delete(it.id) : chosen.add(it.id);
          b.setAttribute('aria-checked', String(chosen.has(it.id)));
          add.disabled = !chosen.size;
          if (!one) add.textContent = chosen.size > 1 ? `${action} ${chosen.size}` : action;
        } },
        h('span', { class: 'pb-src-box', html: PB_SVG.check }),
        h('span', { class: 'pb-src-n' }, it.label),
        it.sub ? h('span', { class: 'mx-pick-sub' }, it.sub) : null);
      rows.push(b);
      return b;
    })].filter(Boolean)));
  dim.append(h('div', { class: 'pb-dlg pb-src', role: 'dialog', 'aria-modal': 'true', 'aria-label': title },
    h('header', { class: 'pb-dlg-head' },
      h('div', { class: 'pb-src-head' }, h('span', {},
        h('h2', { class: 'pb-dlg-t pb-src-t' }, title), sub ? h('span', { class: 'pb-src-where' }, sub) : null)),
      h('button', { class: 'pb-icon-btn', type: 'button', 'aria-label': 'Close', 'data-tip': 'Close', onclick: close,
        html: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M4 4l8 8M12 4l-8 8"/></svg>' })),
    rows.length ? list : h('p', { class: 'mx-pick-none' }, 'Nothing left to add.'),
    h('footer', { class: 'pb-src-foot' }, h('button', { class: 'btn btn-quiet', type: 'button', onclick: close }, 'Cancel'), add)));
  document.body.append(dim);
  addEventListener('keydown', onKey, true);
  requestAnimationFrame(() => rows[0]?.focus());
}

/* ── a page that asks ─────────────────────────────────────────
   The New Chat page with a different question over the box — the same
   composer, the same + for files. What Build with AI is to a playbook. */
function mxCreatePage({ view, back, title, placeholder, run }) {
  const glyph = quillEl('greet', { cls: 'home-glyph', then: 'idle' });
  const ta = h('textarea', { rows: '2', 'aria-label': title, placeholder });
  const send = h('button', { class: 'send', type: 'button', disabled: true, 'aria-label': 'Send', html: ARROW });
  const box = h('div', { class: 'ask pb-create-ask' }, ta, h('div', { class: 'askbar' }, send));
  const status = h('div', { class: 'pb-create-status', 'aria-live': 'polite' });
  let composer = null;
  const addFile = (name, mark) => composer?.addPill({ kind: 'file', label: name, mark });
  const file = h('input', { type: 'file', multiple: true, hidden: true, accept: '.docx,.doc,.pdf,.txt,.md,.rtf,.msg,.xlsx',
    onchange: (e) => { for (const f of e.target.files) { (MX.files ||= new Map()).set(f.name, f); addFile(f.name, PB_UPLOAD); } e.target.value = ''; } });
  box.append(file);
  const attach = [
    { label: 'Upload files', mark: PB_UPLOAD, run: () => file.click() },
    ...Object.entries(PB_SOURCES).map(([id, src]) => ({ label: src.name, mark: pbBrand(id),
      run: () => sourcePicker(id, (names) => names.forEach(n => addFile(n, pbBrand(id)))) })),
  ];
  for (const t of ['dragenter', 'dragover']) box.addEventListener(t, (e) => { e.preventDefault(); box.classList.add('is-over'); });
  box.addEventListener('dragleave', () => box.classList.remove('is-over'));
  box.addEventListener('drop', (e) => { e.preventDefault(); box.classList.remove('is-over'); for (const f of e.dataTransfer.files) { (MX.files ||= new Map()).set(f.name, f); addFile(f.name, PB_UPLOAD); } });
  const syncSend = () => { send.disabled = !(ta.value.trim() || composer?.pills.some(p => p.kind === 'file')) || box.classList.contains('is-busy'); };
  ta.addEventListener('input', syncSend);
  new MutationObserver(syncSend).observe(box, { childList: true, subtree: true });

  const page = h('div', { class: 'home pb-create' },
    h('button', { class: 'pb-create-back', type: 'button', onclick: () => { mxClose(view); go(view); } },
      h('span', { class: 'pb-create-back-ar', html: PB_SVG.chev }), back),
    h('div', { class: 'home-head' }, glyph, h('h1', { class: 'display' }, title)),
    h('div', { class: 'askwrap' }, box, status));
  queueMicrotask(() => {
    composer = initComposer(box, { noModel: true, noTokens: true, attach,
      onSend: (_, { pills }) => {
        const text = ta.value.trim();
        const files = pills.filter(p => p.kind === 'file').map(p => p.label);
        box.classList.add('is-busy'); ta.disabled = true;
        setTimeout(() => { ta.value = text; pills.forEach(p => composer.addPill(p)); syncSend(); }, 0);
        quillState(glyph, 'work');
        run(text, files, (step) => status.replaceChildren(h('span', { class: 'pb-step' }, step)));
      } });
    syncSend();
  });
  const focus = () => { if (page.isConnected && !ta.disabled) ta.focus({ preventScroll: true }); };
  setTimeout(focus, 0); setTimeout(focus, 120);
  return page;
}

/* ==================================================================
   Vault
   A vault is a set of documents kept together, and what has been read
   out of them. The list is every vault; a vault is its files and a
   review table — one row a document, one column a question.
   ================================================================== */
const MX_SRC_NAME = { upload: 'Uploaded', sharepoint: 'SharePoint', onedrive: 'OneDrive', drive: 'Google Drive',
  imanage: 'iManage', dropbox: 'Dropbox', box: 'Box' };
const mxSource = (v) => h('span', { class: 'mx-src' },
  h('span', { class: 'mx-src-ic', html: v.source === 'upload' ? PB_UPLOAD : pbBrand(v.source) }), MX_SRC_NAME[v.source]);
const mxVault = (id) => mxData().vaults.find(v => v.id === id) || null;
const mxVaultEmpty = (v) => !v.name?.trim() && !v.files.length;

function vaultView() {
  const d = mxData();
  /* one that was started and never given a name or a file is not kept */
  if (!MX.vault.open) { const kept = d.vaults.filter(v => !mxVaultEmpty(v)); if (kept.length !== d.vaults.length) { d.vaults = kept; save(); } }
  const v = MX.vault.open && mxVault(MX.vault.open);
  if (MX.vault.open && !v) MX.vault.open = null;
  return v ? vaultPage(v) : vaultList();
}

function vaultList() {
  const d = mxData();
  const t = mxTable({
    label: 'Vaults', st: MX.vault.list, empty: 'No vaults yet.',
    grid: 'minmax(220px, 2.2fr) minmax(112px, 1fr) minmax(64px, 1fr) minmax(140px, 1fr) minmax(112px, 1fr) 32px',
    cols: [{ key: 'name', label: 'Name' }, { key: 'source', label: 'Source' }, { key: 'files', label: 'Files', num: true },
      { key: 'owner', label: 'Owner' }, { key: 'updated', label: 'Last updated', desc: true, cls: 'pb-td-when' }],
    tabs: [{ k: 'upload', label: 'Uploaded' }, { k: 'linked', label: 'Connected' }],
    tabOf: (v) => v.source === 'upload' ? 'upload' : 'linked',
    items: () => d.vaults,
    text: (v) => [v.name, v.owner, v.description, MX_SRC_NAME[v.source], ...v.files.map(f => f.name)].join(' '),
    val: (v, k) => k === 'files' ? v.files.length : k === 'source' ? MX_SRC_NAME[v.source] : k === 'updated' ? v.updated : (v[k] || '').toLowerCase(),
    cells: (v) => [[mxTile('vault'), h('span', { class: 'pb-row-name' }, v.name || 'Untitled vault')],
      mxSource(v), String(v.files.length), mxPerson(v.owner), pbWhen(v.updated)],
    open: (v) => mxOpen('vault', v.id),
    /* no covers here: the 'vault' route redirects to the Repository
       (app.js), so nothing in this function reaches a screen. The
       Repository has the grid, wired into its own renderer. */
    menu: (v, row) => [
      { label: 'Open', icon: 'files', run: () => mxOpen('vault', v.id) },
      { label: 'Ask Clavia', icon: 'ask', run: () => vaultAsk(v) },
      { rule: true },
      { label: 'Delete', icon: 'trash', danger: true, run: () => mxRemove(d.vaults, v, row, 'vault', (back) => back && t.paint()) },
    ],
  });
  return mxListPage('Vault', mxCta('New Vault', (btn, keyboard) => newVaultMenu(btn, keyboard), true), t.el);
}

const vaultAsk = (v, f) => mxAsk([{ kind: 'file', label: f ? f.name : v.name || 'Untitled vault',
  mark: f ? PB_UPLOAD : MX_VAULT_MARK }]);
const MX_VAULT_MARK = '<svg class="ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" '
  + 'stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="6.5" width="13" height="14" rx="2"/><path d="M8 3.5h10.5a2 2 0 0 1 2 2V17"/></svg>';

/* Upload, or bring a folder in from where the files already live */
function newVaultMenu(anchor, keyboard) {
  const make = (source, names, where) => {
    const v = { id: pbUid('vault'), name: '', description: '', source, where, owner: USER.name, updated: mxNow(), files: [] };
    mxData().vaults.unshift(v); save();
    MX.vault.add = names || 'pick';      // the page adds these, or opens the file chooser, once it is up
    mxOpen('vault', v.id);
  };
  pbWaysMenu(anchor, 'mx-vault-new', [
    { key: 'upload', name: 'Upload Files', icon: () => h('span', { html: PB_UPLOAD }) },
    { sec: 'Add from' },
    ...Object.entries(PB_SOURCES).map(([id, src]) => ({ key: id, name: src.name, icon: () => h('span', { html: pbBrand(id) }) })),
  ], (k) => k === 'upload' ? make('upload') : sourcePicker(k, (names) => make(k, names, PB_SOURCES[k].where)),
  { keyboard, small: true });
}

/* what a file probably is, from what it is called */
const mxKindOf = (name) => /\.msg$|^(re|fw):|email|notes|memo|letter/i.test(name) ? 'Correspondence'
  : /amend|addend|dpa\b|schedule|annex/i.test(name) ? 'Addendum'
  : /order form|order #|sow\b|statement of work/i.test(name) ? 'Order form'
  : /policy|code of conduct|handbook|guidance/i.test(name) ? 'Policy'
  : /agreement|msa\b|nda\b|contract|lease|terms|redline/i.test(name) ? 'Agreement' : 'Other';

function vaultPage(v) {
  const st = (MX.vault.files[v.id] ||= { tab: 'all', find: '', sort: { key: 'added', dir: -1 } });
  const count = h('span', {});
  const paintCount = () => { count.textContent = mxPlural(v.files.length, 'file'); };

  /* new files arrive at the top, are read, and then say how long they are */
  const addFiles = (names) => {
    const fresh = names.map(name => ({ id: pbUid('f'), name, kind: mxKindOf(name), size: null, by: USER.name,
      added: mxNow(), summary: null, facts: null, reading: true }));
    v.files.unshift(...fresh); v.updated = mxNow();
    /* an unnamed vault takes the name of the folder it came from, or of its first file */
    if (!v.name.trim()) { v.name = v.where ? v.where.split(' · ').pop() : names[0].replace(/\.[a-z0-9]+$/i, ''); page.titleEl.value = v.name; }
    save(); MX.flash = fresh[0].id; t.paint(); paintCount(); paintDrop();
    fresh.forEach((f, i) => setTimeout(() => {
      f.reading = false;
      const ext = mxExt(f.name);
      f.size = ext === 'xls' ? '2 sheets' : ext === 'msg' ? '1 message' : `${6 + Math.floor(Math.random() * 22)} pages`;
      f.summary = 'Read just now. Ask Clavia about it, or add a column in Review to pull a term out of it.';
      save();
      const cell = page.querySelector(`.pb-row[data-id="${f.id}"] .mx-size`);
      if (cell) { cell.textContent = f.size; cell.classList.remove('is-reading'); cell.classList.add('is-read'); }
    }, 1100 + i * 420));
  };
  const picker = h('input', { type: 'file', multiple: true, hidden: true,
    onchange: (e) => { if (e.target.files.length) addFiles([...e.target.files].map(f => f.name)); e.target.value = ''; } });
  const addMenu = (anchor, keyboard) => pbWaysMenu(anchor, 'mx-vault-add', [
    { key: 'upload', name: 'Upload Files', icon: () => h('span', { html: PB_UPLOAD }) },
    { sec: 'Add from' },
    ...Object.entries(PB_SOURCES).map(([id, src]) => ({ key: id, name: src.name, icon: () => h('span', { html: pbBrand(id) }) })),
  ], (k) => k === 'upload' ? picker.click() : sourcePicker(k, addFiles), { keyboard, small: true });

  const t = mxTable({
    label: 'Files', st, allLabel: 'Files', empty: '',
    grid: 'minmax(232px, 2.2fr) minmax(104px, 1fr) minmax(84px, 1fr) minmax(140px, 1fr) minmax(112px, 1fr) 32px',
    cols: [{ key: 'name', label: 'Name' }, { key: 'kind', label: 'Type' }, { key: 'size', label: 'Length' },
      { key: 'by', label: 'Added by' }, { key: 'added', label: 'Added', desc: true, cls: 'pb-td-when' }],
    /* the second way to look at a vault: what was read out of every file */
    tabs: () => [{ k: 'review', label: 'Review', body: (q) => vaultReview(v, q) }],
    tabOf: () => 'all',
    items: () => v.files,
    text: (f) => [f.name, f.kind, f.by, f.summary, ...Object.values(f.facts || {})].join(' '),
    val: (f, k) => k === 'added' ? f.added : k === 'size' ? (parseInt(f.size) || 0) : (f[k] || '').toLowerCase(),
    cells: (f) => [[mxTile('file', mxExt(f.name)), h('span', { class: 'pb-row-name' }, f.name)], f.kind,
      h('span', { class: 'mx-size' + (f.reading ? ' is-reading' : '') }, f.reading ? 'Reading…' : f.size),
      mxPerson(f.by), pbWhen(f.added)],
    open: (f) => fileLook(v, f),
    menu: (f, row) => [
      { label: 'Quick Look', icon: 'look', run: () => fileLook(v, f) },
      { label: 'Ask Clavia', icon: 'ask', run: () => vaultAsk(v, f) },
      { rule: true },
      { label: 'Remove', icon: 'trash', danger: true, run: () => {
        const at = v.files.indexOf(f); v.files.splice(at, 1); save();
        pbLeave(row, () => { paintCount(); paintDrop(); t.paint(); });
        pbToast(`Removed “${f.name}”`, { label: 'Undo', run: () => { v.files.splice(at, 0, f); save(); MX.flash = f.id; t.paint(); paintCount(); paintDrop(); } });
      } },
    ],
  });

  /* an empty vault is an invitation, not a table with nothing in it */
  const drop = h('button', { class: 'mx-dd', type: 'button', onclick: (e) => addMenu(e.currentTarget, e.detail === 0) },
    h('span', { class: 'mx-dd-ic', html: PB_UPLOAD }),
    h('span', { class: 'mx-dd-t' }, 'Drop files here'),
    h('span', { class: 'mx-dd-s' }, 'or choose where to add them from'));
  const paintDrop = () => { drop.hidden = v.files.length > 0; t.el.hidden = !v.files.length; };

  const page = mxDetailPage({
    view: 'vault', back: 'Vault', tile: mxTile('vault'), item: v, placeholder: 'Untitled vault',
    sub: [mxSource(v), v.where ? h('span', { class: 'mx-dot' }, v.where) : null, h('span', { class: 'mx-dot' }, count)].filter(Boolean),
    actions: [
      h('button', { class: 'btn', type: 'button', 'aria-haspopup': 'menu', 'aria-expanded': 'false',
        onclick: (e) => { e.stopPropagation(); addMenu(e.currentTarget, e.detail === 0); } }, icon('plus', 'ico ico-14'), 'Add Files'),
      h('button', { class: 'btn btn--primary', type: 'button', onclick: () => vaultAsk(v) }, 'Ask Clavia'),
    ],
  }, picker, drop, t.el, h('div', { class: 'mx-over', 'aria-hidden': 'true' }, h('span', {}, 'Drop to add to this vault')));
  paintCount(); paintDrop();

  /* files dragged from the desktop land in the vault, wherever they are let go */
  let depth = 0;
  page.addEventListener('dragenter', (e) => { if (e.dataTransfer?.types.includes('Files')) { e.preventDefault(); depth++; page.classList.add('is-over'); } });
  page.addEventListener('dragover', (e) => { if (e.dataTransfer?.types.includes('Files')) e.preventDefault(); });
  page.addEventListener('dragleave', () => { if (--depth <= 0) { depth = 0; page.classList.remove('is-over'); } });
  page.addEventListener('drop', (e) => {
    if (!e.dataTransfer?.files.length) return;
    e.preventDefault(); depth = 0; page.classList.remove('is-over');
    addFiles([...e.dataTransfer.files].map(f => f.name));
  });

  /* arriving from New Vault: the files that were chosen, or the chooser */
  const add = MX.vault.add; MX.vault.add = null;
  if (Array.isArray(add)) setTimeout(() => addFiles(add), 260);
  else if (!v.name) setTimeout(() => page.titleEl.focus({ preventScroll: true }), 80);
  return page;
}

/* ── Review ───────────────────────────────────────────────────
   One row a document, one column a question. The columns a vault
   starts with are the terms most of its documents state; a new one is
   a question in your own words, answered file by file as you watch. */
function vaultReview(v, q) {
  const all = v.files.filter(f => f.facts);
  if (!v.review) {
    const n = {};
    for (const f of all) for (const k of Object.keys(f.facts)) n[k] = (n[k] || 0) + 1;
    v.review = { cols: Object.keys(n).sort((a, b) => n[b] - n[a]).slice(0, 4).map(k => ({ id: pbUid('col'), label: k.replace(/_/g, ' ') })) };
  }
  const cols = v.review.cols;
  const wrap = h('div', { class: 'mx-rev' });
  /* the answer to a question, for one file: the term whose name shares a word with it */
  const answer = (f, col) => {
    if (!f.facts) return null;
    if (col.answers?.[f.id] !== undefined) return col.answers[f.id];
    const words = col.label.toLowerCase().split(/[^a-z]+/).filter(w => w.length > 3);
    const hit = Object.keys(f.facts).find(k => k.replace(/_/g, ' ').toLowerCase() === col.label.toLowerCase())
      || Object.keys(f.facts).find(k => words.some(w => k.toLowerCase().includes(w.slice(0, 5))));
    return hit ? f.facts[hit] : null;
  };
  const paint = (fresh) => {
    const files = v.files.filter(f => !q || (f.name + ' ' + Object.values(f.facts || {}).join(' ')).toLowerCase().includes(q));
    const head = h('div', { class: 'mx-rev-tr mx-rev-head' },
      h('span', { class: 'mx-rev-th' }, 'Document'),
      ...cols.map(c => h('span', { class: 'mx-rev-th' }, h('span', { class: 'mx-rev-th-t' }, c.label),
        h('button', { class: 'mx-rev-x', type: 'button', 'aria-label': 'Remove column', 'data-tip': 'Remove Column', html: PBV_X,
          onclick: () => { cols.splice(cols.indexOf(c), 1); save(); paint(); } }))),
      h('span', { class: 'mx-rev-th mx-rev-th-add' }, addBtn));
    wrap.style.setProperty('--mx-rev-cols', `minmax(230px, 1.5fr) repeat(${cols.length}, minmax(132px, 1fr)) 44px`);
    wrap.style.setProperty('--mx-rev-n', cols.length);
    wrap.replaceChildren(head, ...files.map((f, i) => h('div', { class: 'mx-rev-tr mx-rev-row', onclick: () => fileLook(v, f) },
      h('span', { class: 'mx-rev-td mx-rev-doc' }, mxTile('file', mxExt(f.name)), h('span', { class: 'pb-row-name' }, f.name)),
      ...cols.map(c => {
        const a = answer(f, c);
        const td = h('span', { class: 'mx-rev-td' + (a ? '' : ' is-none') }, a || '—');
        /* a new column is answered down the page, one file after another */
        if (fresh === c.id) {
          td.textContent = ''; td.classList.add('is-reading');
          setTimeout(() => { td.classList.remove('is-reading'); td.textContent = a || '—'; td.classList.add('is-read'); }, 500 + i * 190);
        }
        return td;
      }),
      h('span', { class: 'mx-rev-td' }))),
      files.length ? '' : h('div', { class: 'pb-empty' }, q ? 'Nothing matches that search.' : 'Add files and Clavia will read them into this table.'));
  };
  const addCol = (label) => {
    label = label.trim().replace(/\?+$/, '');
    if (!label) return;
    const c = { id: pbUid('col'), label: label[0].toUpperCase() + label.slice(1) };
    cols.push(c); save(); paint(c.id);
  };
  const addBtn = h('button', { class: 'mx-rev-add', type: 'button', 'aria-label': 'Add column', 'data-tip': 'Add Column',
    'aria-haspopup': 'menu', 'aria-expanded': 'false',
    onclick: (e) => {
      e.stopPropagation();
      /* what the documents state that is not yet a column, then your own question */
      const have = new Set(cols.map(c => c.label.toLowerCase()));
      const more = [...new Set(all.flatMap(f => Object.keys(f.facts)))].map(k => k.replace(/_/g, ' ')).filter(k => !have.has(k.toLowerCase())).slice(0, 6);
      pbWaysMenu(addBtn, 'mx-rev-add', [
        { key: '?', name: 'Ask a Question…', icon: () => h('span', { html: MX_ASK_IC }) },
        ...(more.length ? [{ sec: 'Suggested' }] : []),
        ...more.map(k => ({ key: k, name: k, icon: () => h('span', { html: MX_COL_IC }) })),
      ], (k) => k === '?' ? askCol() : addCol(k), { keyboard: e.detail === 0, small: true });
    } }, icon('plus', 'ico ico-14'));
  /* the question is typed where the column will be */
  const askCol = () => {
    const input = h('input', { class: 'mx-rev-q', placeholder: 'What do you want to know?', 'aria-label': 'Column question',
      onkeydown: (e) => {
        e.stopPropagation();
        if (e.key === 'Enter') { const t = input.value; cell.remove(); addCol(t); }
        if (e.key === 'Escape') cell.remove();
      }, onblur: () => setTimeout(() => cell.remove(), 120) });
    const cell = h('div', { class: 'mx-rev-ask' }, input);
    wrap.querySelector('.mx-rev-head').after(cell);
    input.focus();
  };
  paint();
  return h('div', { class: 'mx-rev-scroll' }, wrap);
}
const MX_ASK_IC = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">'
  + '<path d="M13.5 8a5.5 5.5 0 0 1-8 4.9L2.5 13.5l.8-2.9A5.5 5.5 0 1 1 13.5 8z"/></svg>';
const MX_COL_IC = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">'
  + '<rect x="2.5" y="3" width="11" height="10" rx="2"/><path d="M8 3v10"/></svg>';

/* ── Quick Look ───────────────────────────────────────────────
   What a file is and what was read out of it, without leaving the list. */
function fileLook(v, f) {
  const dim = h('div', { class: 'pb-dim', onclick: (e) => { if (e.target === dim) close(); } });
  const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); close(); } };
  const close = () => { removeEventListener('keydown', onKey, true); dim.classList.add('is-closing'); setTimeout(() => dim.remove(), 150); };
  dim.append(h('div', { class: 'pb-dlg mx-look', role: 'dialog', 'aria-modal': 'true', 'aria-label': f.name },
    h('header', { class: 'mx-look-head' },
      mxTile('file', mxExt(f.name)),
      h('div', { class: 'mx-look-id' },
        h('h2', { class: 'pb-dlg-t' }, f.name.replace(/\.[a-z0-9]+$/i, '')),
        h('span', { class: 'mx-look-meta' }, [f.kind, f.size, `Added by ${f.by}`, pbWhen(f.added)].filter(Boolean).join(' · '))),
      h('button', { class: 'pb-icon-btn', type: 'button', 'aria-label': 'Close', 'data-tip': 'Close', onclick: close,
        html: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M4 4l8 8M12 4l-8 8"/></svg>' })),
    f.summary ? h('p', { class: 'mx-look-sum' }, f.summary) : null,
    f.facts ? h('dl', { class: 'mx-facts' }, ...Object.entries(f.facts).flatMap(([k, val]) =>
      [h('dt', {}, k.replace(/_/g, ' ')), h('dd', {}, val)])) : null,
    h('footer', { class: 'pb-confirm-foot' },
      h('button', { class: 'pb-btn', type: 'button', onclick: close }, 'Close'),
      h('button', { class: 'btn btn--primary mx-look-ask', type: 'button', onclick: () => { close(); vaultAsk(v, f); } }, 'Ask Clavia'))));
  document.body.append(dim);
  addEventListener('keydown', onKey, true);
  requestAnimationFrame(() => dim.querySelector('.mx-look-ask')?.focus());
}

/* ==================================================================
   Templates
   Our paper, with its blanks named. A template opens as the document
   itself beside its fields: type into a field and the document fills
   as you go, or hand it a document that already has the answers.
   ================================================================== */
const mxTemplate = (id) => mxData().templates.find(t => t.id === id) || null;
/* the seeded templates have been revised a few times; anything made here starts at 1 */
const MX_TPL_VER = { 'msa-enterprise': 6, 'mutual-nda': 4, 'one-way-nda': 2, 'msa-short': 3, dpa: 2, 'order-form': 5, 'non-renewal': 1, reseller: 1 };
const mxTplVer = (t) => t.version || MX_TPL_VER[t.id] || 1;
/* a template's statuses, in the order it moves through them (16 Nov). Archived (19 Nov): kept for the record,
   offered to no one. Only a published template is offered when someone picks one (Intake, a request's first pass). */
const MX_TPL_ST = ['draft', 'approval', 'live', 'archived'];
const mxTplOffered = (t) => !!t && t.status === 'live';
const MX_TPL_TABS = { Agreement: 'Agreements', Addendum: 'Addenda', 'Order form': 'Order Forms', Letter: 'Letters' };
/* a template's language: its own field once it has one; the seed has none yet, so a few are named here */
const MX_TPL_LANG = { dpa: 'German', 'non-renewal': 'French' };
const mxTplLang = (t) => t.language || MX_TPL_LANG[t.id] || 'English';
/* a template's type (19 Nov): the contract types an in-house team keeps (TPL_TYPE_GROUPS, template-chat.js).
   The seeds were filed under broad kinds (Agreement, Letter…); they read as what they are until someone sets one. */
const MX_TPL_TYPE_SEED = { 'msa-enterprise': 'Master Services Agreement', 'mutual-nda': 'Non-Disclosure Agreement', 'one-way-nda': 'Non-Disclosure Agreement', 'msa-short': 'Master Services Agreement',
  dpa: 'Data Processing Addendum', 'order-form': 'Order Form', 'non-renewal': 'Notice of Non-renewal', reseller: 'Reseller Agreement' };
const MX_TPL_BROAD = ['Agreement', 'Addendum', 'Order form', 'Letter', 'Policy'];
const mxTplType = (t) => !t.kind || MX_TPL_BROAD.includes(t.kind) ? (MX_TPL_TYPE_SEED[t.id] || t.kind || 'Agreement') : t.kind;

function templatesView() {
  const o = MX.templates.open;
  if (o === 'new') return mxCreatePage({ view: 'templates', back: 'Templates', title: 'Create New Template',
    placeholder: 'Describe the document you want a template for, or add one of your own',
    /* sent, it carries on in the chat: questions, then the draft beside it (template-new.js, 19 Nov) */
    run: typeof TPN_FLOWS !== 'undefined' && TPN_FLOWS ? tpnFromCreate : buildTemplate });
  /* #templates/<id> is the template itself; #templates/<id>/use is a document being made from it */
  const [id, sub] = (o || '').split('/');
  const t = id && mxTemplate(id);
  if (o && !t) MX.templates.open = null;
  /* the template itself opens full screen with the Playbooks header (19 Nov): name and versions,
     Edit with Chat, Publish. The list stays behind it. The Use page is still its own page. */
  if (t && sub !== 'use' && typeof tplView === 'function') {
    MX.templates.open = null;
    queueMicrotask(() => tplView(t));
    return templateList();
  }
  return t ? templatePage(t, sub === 'use') : templateList();
}

/* a template as a file Word opens: filled where vals fill it, the rest as blanks in the template's brackets.
   Open in Word on the template page comes here. */
function mxTplWord(t, vals = {}) {
  const esc = (x) => x.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const txt = (x) => esc(x).replace(/\{\{([a-z0-9_]+)\}\}/gi, (_, k) => esc(vals[k]?.trim() || mxBlankOut(t, k)));
  const body = t.body.filter(b => (b.h ?? b.p).trim() || b.page || b.orig).map(b => typeof tplWordPara === 'function' ? tplWordPara(t, b, vals, esc)
    : b.h !== undefined ? `<h2>${txt(b.h)}</h2>` : `<p>${txt(b.p)}</p>`).join('');
  const html = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8">`
    + `<title>${esc(t.name || 'Untitled template')}</title><style>body{font-family:Georgia,serif;font-size:12pt;line-height:1.5}`
    + `h1{font-size:20pt;font-weight:normal;margin:0 0 18pt}h2{font-size:12pt;margin:18pt 0 6pt}p{margin:0 0 10pt}</style></head>`
    + `<body><h1>${esc(t.name || 'Untitled template')}</h1>${body}</body></html>`;
  const a = h('a', { href: URL.createObjectURL(new Blob(['﻿' + html], { type: 'application/msword' })),
    download: `${(t.name || 'Untitled template').replace(/[\\/:*?"<>|]+/g, ' ').trim()}.doc` });
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  pbToast(`“${t.name || 'Untitled template'}” is downloading for Word`);
}

/* a date as a filter: fixed spans back from today (empty ones dimmed), and a custom range ("range:<from>:<to>") */
const MX_WHEN_BUCKETS = ['This week', 'This month', 'Past 3 months', 'Older'];
function mxWhenFilter(key, label) {
  const bucket = (iso) => { const d = (Date.now() - new Date(iso)) / 864e5; return d <= 7 ? 'This week' : d <= 31 ? 'This month' : d <= 92 ? 'Past 3 months' : 'Older'; };
  const day = (iso) => new Date(iso + 'T12:00:00');
  const fmt = (a, b) => { const A = day(a), B = day(b), m = (x) => x.toLocaleDateString('en-GB', { month: 'short' });
    return A.getMonth() === B.getMonth() ? `${A.getDate()}–${B.getDate()} ${m(B)}` : `${A.getDate()} ${m(A)} – ${B.getDate()} ${m(B)}`; };
  return { key, label, of: (x) => bucket(x[key]), fixed: MX_WHEN_BUCKETS, range: true, order: (v) => MX_WHEN_BUCKETS.indexOf(v),
    test: (v, x) => { if (!String(v).startsWith('range:')) return bucket(x[key]) === v;
      const [, a, b] = v.split(':'); const t = new Date(x[key]); return t >= day(a).setHours(0, 0, 0, 0) && t <= day(b).setHours(23, 59, 59, 999); },
    label_of: (v) => String(v).startsWith('range:') ? fmt(v.split(':')[1], v.split(':')[2]) : v };
}

function templateList() {
  const d = mxData();
  const t = mxTable({
    label: 'Templates', st: MX.templates.list, empty: 'No templates yet.',
    /* Used is off for now (16 Nov); put the column, its 48px track and its cell back together.
       Type is off too (17 Nov): its column was a minmax(84px, 1fr) track after Name, cell x.kind.
       The Type filter dropdown stays. */
    /* every column a person can show (19 Nov); off ones wait under Columns → Add a column */
    columnsKey: 'templates',
    columns: [
      { key: 'name', label: 'Name', track: 'minmax(190px, 2.2fr)', cell: (x) => [mxTile('tpl'), h('span', { class: 'pb-row-name' }, x.name || 'Untitled template')] },
      /* changed where it is seen (19 Nov), as the template's own Details change it */
      { key: 'status', label: 'Status', track: 'minmax(118px, 1fr)', cell: (x) => typeof tpnBusy === 'function' && tpnBusy(x) ? tpnBusyStatus() : mxStatusBtn('tpl', x, (k) => {
        if (k === 'live') { if (typeof tplEnsureVersions === 'function') tplEnsureVersions(x); x.published = x.versions ? x.versions.length - 1 : null; }
        else x.published = null;
        save();
        if (typeof tplLog === 'function') tplLog(x, { ev: 'detail', what: `changed status to ${PB_STATUS[k].label}` });
        setTimeout(() => t.paint(), 420);
      }) },
      /* shown by default, after Status (LB-2987) */
      { key: 'kind', label: 'Type', track: 'minmax(150px, 1.4fr)', cell: (x) => mxTplType(x) },
      { key: 'version', label: 'Version', num: true, track: 'minmax(60px, .8fr)', cell: (x) => 'v' + mxTplVer(x) },
      { key: 'owner', label: 'Owner', track: 'minmax(132px, 1fr)', cell: (x) => mxPerson(x.owner) },
      { key: 'updated', label: 'Last updated', desc: true, cls: 'pb-td-when', track: 'minmax(112px, 1fr)', cell: (x) => pbWhen(x.updated) },
      /* with its flag, as the filter and Details show it (20 Nov); a region such as EMEA has its globe */
      { key: 'jurisdiction', label: 'Jurisdiction', off: true, track: 'minmax(130px, 1.1fr)', cell: (x) => { const v = typeof tplProp === 'function' ? tplProp(x, 'jurisdiction') || '' : '';
        if (!v) return ''; const f = typeof TPL_JURIS !== 'undefined' && TPL_JURIS.find(([n]) => n === v)?.[1];
        return h('span', { class: 'mx-juris' }, h('span', { class: 'tpl-flag', 'aria-hidden': 'true' }, f || '🌐'), h('span', { class: 'mx-juris-t' }, v)); } },
      { key: 'language', label: 'Language', off: true, track: 'minmax(96px, 1fr)', cell: (x) => mxTplLang(x) },
      { key: 'fields', label: 'Fields', num: true, off: true, track: 'minmax(56px, .7fr)', cell: (x) => String(x.fields?.length || 0) },
    ],
    /* dropdowns in place of tabs, as Intake has them: Status as the view, then Type, Owner and Language */
    tabs: () => MX_TPL_ST.map(k => ({ k, label: PB_STATUS[k].label,
      mark: () => h('span', { class: 'pb-st mx-fpop-st', 'data-st': k }, h('span', { class: 'pb-st-ic', html: PB_STATUS[k].svg })) })),
    tabOf: (x) => x.status, allLabel: 'All Status', viewCount: false, viewFind: true, counts: false,   // no count on the button (16 Nov), nor in the menus (20 Nov)
    drops: ['kind', 'owner', 'language'],
    filters: [
      /* each with Search and the marks the Details pickers use (19 Nov): faces, language codes, flags */
      { key: 'kind', label: 'Type', find: true, of: (x) => mxTplType(x) },
      { key: 'owner', label: 'Owner', find: true, of: (x) => x.owner || '',
        mark: (v) => mxFace(v, 'pb-av mx-fpop-av'), label_of: (v) => v && v === USER.name ? `${v} (You)` : v,
        order: (v) => v === USER.name ? -1 : 0 },
      { key: 'language', label: 'Language', find: true, of: (x) => mxTplLang(x), order: (v) => v === 'English' ? -1 : 0,
        mark: (v) => { const c = typeof TPL_LANGS !== 'undefined' && TPL_LANGS.find(([n]) => n === v)?.[1]; return c ? h('span', { class: 'tpl-lang' }, c) : null; } },
      /* added with + (19 Nov): the rest of a template's details, one dropdown each once chosen */
      { key: 'jurisdiction', label: 'Jurisdiction', find: true,
        mark: (v) => { const f = typeof TPL_JURIS !== 'undefined' && TPL_JURIS.find(([n]) => n === v)?.[1]; return f ? h('span', { class: 'tpl-flag' }, f) : null; }, of: (x) => typeof tplProp === 'function' ? tplProp(x, 'jurisdiction') || '' : '' },
      mxWhenFilter('updated', 'Last updated'),
    ],
    more: ['jurisdiction', 'updated'],
    /* group by (19 Nov): the fields a legal team sorts its templates by, each heading with the mark its picker uses */
    groups: [
      { key: 'status', label: 'Status', of: (x) => x.status, label_of: (k) => PB_STATUS[k]?.label, order: (k) => MX_TPL_ST.indexOf(k),
        mark: (k) => h('span', { class: 'pb-st', 'data-st': k }, h('span', { class: 'pb-st-ic', html: PB_STATUS[k]?.svg || '' })) },
      { key: 'kind', label: 'Type', of: (x) => mxTplType(x) },
      { key: 'owner', label: 'Owner', of: (x) => x.owner || '', mark: (v) => mxFace(v, 'pb-av mx-fpop-av') },
      { key: 'language', label: 'Language', of: (x) => mxTplLang(x), order: (v) => v === 'English' ? -1 : 0,
        mark: (v) => { const c = typeof TPL_LANGS !== 'undefined' && TPL_LANGS.find(([n]) => n === v)?.[1]; return c ? h('span', { class: 'tpl-lang' }, c) : null; } },
      { key: 'jurisdiction', label: 'Jurisdiction', of: (x) => typeof tplProp === 'function' ? tplProp(x, 'jurisdiction') || '' : '',
        mark: (v) => { const f = typeof TPL_JURIS !== 'undefined' && TPL_JURIS.find(([n]) => n === v)?.[1]; return f ? h('span', { class: 'tpl-flag' }, f) : null; } },
    ],
    items: () => d.templates,
    text: (x) => [x.name, mxTplType(x), x.owner, x.description, mxTplLang(x)].join(' '),
    val: (x, k) => k === 'used' ? (x.used || 0) : k === 'updated' ? x.updated : k === 'version' ? mxTplVer(x)
      : k === 'status' ? MX_TPL_ST.indexOf(x.status) : k === 'fields' ? (x.fields?.length || 0)
      : k === 'kind' ? mxTplType(x).toLowerCase() : k === 'language' ? mxTplLang(x).toLowerCase()
      : k === 'jurisdiction' ? String(typeof tplProp === 'function' ? tplProp(x, 'jurisdiction') || '' : '').toLowerCase()
      : (x[k] || '').toLowerCase(),
    /* straight over the list, as a playbook opens: no second paint of the list underneath (19 Nov) */
    open: (x) => tplView(x),
    /* a template read as its own first page: the name, what it is for,
       and the blanks it asks for */
    cards: (x) => mxDocCard({
      name: x.name || 'Untitled template',
      desc: x.description || '',
      lines: (x.fields || []).map(f => f.label),
      meta: [pbStatus(x.status), h('span', { class: 'pb-card-dot' }, '\u00b7'), mxTplType(x),
        h('span', { class: 'pb-card-dot' }, '\u00b7'), 'v' + mxTplVer(x)],
      open: () => tplView(x),
    }),
    menu: (x, row) => [
      { label: 'Use Template', icon: 'fillin', run: () => mxOpen('templates', x.id + '/use') },
      { label: 'Open', icon: 'files', run: () => tplView(x) },
      /* Clone (19 Nov, was Duplicate): asks for the new one's name first, one already filled in to keep or change.
         The clone starts its own life: a draft at v1, its own trail, nothing used yet; its wording, fields and details come along. */
      { label: 'Clone', icon: 'copy', run: () => tplCloneDialog(x, (name) => {
        const c = structuredClone(x);
        for (const k of ['versions', 'activity', 'published', 'synced']) delete c[k];
        Object.assign(c, { id: pbUid('tpl'), name, kind: mxTplType(x), status: 'draft', used: 0, version: 1, owner: USER.name, updated: mxNow(), language: mxTplLang(x) });
        c.activity = [{ who: USER.name, when: mxNow(), ev: 'create', what: `cloned this from ${x.name || 'Untitled template'}`, v: 1 }];
        d.templates.splice(d.templates.indexOf(x) + 1, 0, c); save(); MX.flash = c.id; t.paint();
        pbToast(`Cloned as “${name}”`);
      }) },
      { rule: true },
      { label: 'Delete', icon: 'trash', danger: true, run: () => mxRemove(d.templates, x, row, 'template', (back) => back && t.paint()) },
    ],
  });
  /* a template that finishes being read repaints the list where it stands (20 Nov) */
  MX.templates.repaint = () => t.paint();
  /* the ways to start a template (16 Nov): describe it, upload your own, build it from past
     contracts, or turn a signed contract into one */
  /* the menu's marks are the list's own paper tiles (20 Nov), each with a small sign of the way in at its corner */
  const wayTile = (cls, badge) => () => h('span', { class: 'mx-way-tile' }, h('span', { class: 'mx-tile ' + cls }), h('span', { class: 'mx-way-badge' }, badge()));
  const svg = (d) => () => h('span', { html: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>' }).firstChild;
  const pickFiles = (multiple, done, accept = '.doc,.docx,.pdf,.rtf,.txt,.odt') => {
    const pick = h('input', { type: 'file', multiple, accept, style: 'display:none' });
    pick.onchange = () => { const files = [...(pick.files || [])]; pick.remove(); if (files.length) done(files); };
    document.body.append(pick); pick.click();
  };
  return mxListPage('Templates', mxCta('New template', (btn, keyboard) => pbWaysMenu(btn, 'mx-tpl-new', [
    { key: 'ai', name: 'Describe a template', desc: 'AI drafts the template from your description.',
      icon: wayTile('mx-tile--tpl', () => quillEl('static', { cls: 'pb-way-quill' })) },
    { key: 'upload', name: 'Upload templates', desc: 'Upload one or more of your existing templates as Word files.',
      icon: wayTile('mx-tile--file', () => h('span', { html: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M8 12.5V4M4.5 7.5 8 4l3.5 3.5"/></svg>' }).firstChild) },
    { key: 'signed', name: 'Extract from signed contracts', desc: 'AI builds a template from one or more signed contracts.',
      icon: wayTile('mx-tile--vault', () => h('span', { html: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12.5c1.5-.2 2.2-2.5 3.2-2.5S7 12 8.2 12s1.8-3.4 3-3.4c.8 0 1 .9 1.8.9"/></svg>' }).firstChild) },
  ], (k) => {
    /* the three ways in, redesigned end to end (19 Nov, template-new.js); TPN_FLOWS = false goes back to the menus below */
    if (typeof TPN_FLOWS !== 'undefined' && TPN_FLOWS) return tpnStart(k);
    if (k === 'ai') return mxOpen('templates', 'new');
    /* the two that need files ask where they are first: this computer opens the system dialog, a
       connected source opens its own picker (16 Nov). Whatever the source, what happens next is the same. */
    const fromUpload = (files) => {
      /* each file becomes a draft template; one opens, several stay in the list */
      if (files.length === 1) { newTemplate(templateFrom(files[0].name, files[0].name), true); return pbToast(`Made a template from “${files[0].name}”`); }
      const made = files.map(f => { const t = { id: pbUid('tpl'), status: 'draft', owner: USER.name, updated: mxNow(), used: 0, version: 1, language: 'English', ...templateFrom(f.name, f.name) }; mxData().templates.unshift(t); return t; });
      save(); MX.flash = made[0].id; mxClose('templates'); go('templates');
      pbToast(`Added ${made.length} templates`);
    };
    /* one signed contract or several (scripted for now: the template starts from the first file) */
    const fromSigned = (files) => {
      newTemplate(templateFrom(files[0].name, files[0].name), true);
      pbToast(files.length === 1 ? `Made a template from “${files[0].name}”` : `Made a template from ${files.length} contracts`);
    };
    /* where the files come from (16 Nov): a second menu in the same shape as the first. This computer
       opens the system dialog, Vault lists what is already saved there, a connected source opens its own picker */
    const brand = (id) => () => h('span', { html: pbBrand(id, 18) }).firstChild;
    const FROM = {
      computer: { name: 'This computer', icon: svg('<rect x="3.5" y="5" width="17" height="11" rx="1.5"/><path d="M2 19h20"/>') },
      vault: { name: 'Vault', icon: () => h('span', { html: MX_VAULT_MARK }).firstChild },
      sharepoint: { name: 'SharePoint', icon: brand('sharepoint') },
      onedrive: { name: 'OneDrive', icon: brand('onedrive') },
      drive: { name: 'Google Drive', icon: brand('drive') },
      imanage: { name: 'iManage', icon: brand('imanage') },
      docusign: { name: 'DocuSign', icon: brand('docusign') },
    };
    const sourceMenu = (rows, accept, done) => setTimeout(() => pbWaysMenu(btn, 'mx-tpl-src',
      rows.map(([key, desc]) => ({ key, desc, ...FROM[key] })), (src) => {
      if (src === 'computer') return pickFiles(true, done, accept);
      if (src === 'vault') return mxPick({ title: 'From Vault', sub: 'Choose one or more documents', action: 'Add',
        groups: mxData().vaults.map(v => ({ label: v.name, items: v.files.map(f => ({ id: f.name, label: f.name, sub: f.size })) })),
        onDone: (names) => done(names.map(n => ({ name: n, src }))) });
      sourcePicker(src, (names) => done(names.map(n => ({ name: n, src }))));
    }, { keyboard }), 0);
    if (k === 'upload') return sourceMenu([
      ['computer', 'Choose Word files saved on your computer.'],
      ['vault', 'Use documents already saved in a vault.'],
      ['sharepoint', 'Choose files from your SharePoint sites.'],
      ['onedrive', 'Choose files from your OneDrive.'],
      ['drive', 'Choose files from your Google Drive.'],
      ['imanage', 'Choose files from your iManage workspaces.'],
    ], '.doc,.docx', fromUpload);
    if (k === 'signed') return sourceMenu([
      ['computer', 'Choose contracts saved on your computer.'],
      ['vault', 'Use contracts already saved in a vault.'],
      ['docusign', 'Choose completed envelopes from DocuSign.'],
      ['sharepoint', 'Choose contracts from your SharePoint sites.'],
      ['imanage', 'Choose contracts from iManage workspaces.'],
    ], undefined, fromSigned);
  }, { keyboard }), true), t.el);
}

function newTemplate(fields, flash) {
  const t = { id: pbUid('tpl'), status: 'draft', owner: USER.name, updated: mxNow(), used: 0, version: 1, ...fields };
  mxData().templates.unshift(t); save();
  if (flash) MX.flash = t.id;
  mxOpen('templates', t.id);
  return t;
}
/* Scripted for now: the nearest template we have, under the name you gave it. */
const MX_TPL_KINDS = [[/\bone[- ]way|unilateral/i, 'one-way-nda'], [/\b(nda|non-?disclosure|confidential)/i, 'mutual-nda'],
  [/\b(dpa|data processing|privacy)/i, 'dpa'], [/\border form\b/i, 'order-form'], [/\b(notice|non-?renewal|terminate)/i, 'non-renewal'],
  [/\breseller|channel|distribut/i, 'reseller'], [/./, 'msa-short']];
function templateFrom(text, name) {
  const seed = MX_SEED.templates.find(t => t.id === MX_TPL_KINDS.find(([re]) => re.test(text))[1]);
  /* described, it is named for what it is: "a mutual NDA for early partnership talks" is a Mutual NDA */
  const said = !name && text.replace(/^\s*(?:i need |we need |create |draft |make |build )?(?:a|an|the|our)\s+/i, '')
    .split(/\s+(?:for|to|so|about|where|when|that|which|with|between)\s+|[.,;:\n]/i)[0].trim().replace(/\s+template$/i, '');
  const named = said && said.split(/\s+/).length <= 5 ? said.replace(/\b[a-z]/, c => c.toUpperCase()) : seed.name;
  const clean = name ? name.replace(/\.[a-z0-9]+$/i, '').replace(/\s*\((signed|their paper|completed)\)/i, '') : named;
  return { name: clean || seed.name, kind: mxTplType(seed), description: seed.description,
    fields: structuredClone(seed.fields), body: structuredClone(seed.body) };
}
/* Describe a template (16 Nov): the same journey as a playbook. The steps run on the create page,
   then the conversation opens with the draft beside it, to change in chat and publish from there. */
function buildTemplate(text, files, step) {
  const from = text || files.join(' ');
  const draft = templateFrom(from, text ? null : files[0]);
  const sections = draft.body.filter(b => b.h !== undefined).length;
  const steps = [
    files.length ? `Reading ${files.length === 1 ? files[0] : files.length + ' files'}` : 'Reading your description',
    `Choosing ${sections} sections`,
    `Marking ${draft.fields.length} fields to fill in`,
  ];
  let i = 0;
  const tick = () => {
    step(steps[i]);
    if (++i < steps.length) return setTimeout(tick, 800);
    setTimeout(() => {
      if (state.view !== 'templates' || MX.templates.open !== 'new') return;   // left while it was writing
      const t = { id: pbUid('tpl'), status: 'draft', owner: USER.name, updated: mxNow(), used: 0, version: 1, ...draft };
      mxData().templates.unshift(t); save();
      MX.flash = t.id;
      MX.templates.open = null;
      tplEditInChat(t, tplBuiltIntro(t, text, files));
    }, 800);
  };
  tick();
}

const mxFieldLabel = (t, key) => t.fields.find(f => f.key === key)?.label || key;
/* the standard ways a blank is written in a template */
/* the ways a blank is written in a template: the standard brackets (16 Nov). Square brackets are the default. */
const MX_BLANK = {
  square: { label: 'Square brackets', l: '[', r: ']' },
  round: { label: 'Parentheses', l: '(', r: ')' },
  curly: { label: 'Curly braces', l: '{', r: '}' },
  double: { label: 'Double braces', l: '{{', r: '}}' },
  merge: { label: 'Merge fields', l: '«', r: '»' },
};
const mxBlankKey = (t) => MX_BLANK[t.blank] ? t.blank : 'square';
const mxBlankFmt = (k, label) => MX_BLANK[k].l + label + MX_BLANK[k].r;
const mxBlankText = (t, key) => mxBlankFmt(mxBlankKey(t), mxFieldLabel(t, key));
const mxBlankOut = mxBlankText;

/* ── a sentence about the deal, read into a template's blanks ─────────
   Scripted for now: the kinds of thing people say when they ask for an
   NDA or an order form ("with Northwind Ltd of 14 Calder Street, Leeds,
   English law, three years, signed by Roger Bennett"). Only what the
   sentence really says is filled; the rest stays blank. */
const MX_NUM_W = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, twelve: 12, eighteen: 18, twenty: 20, 'twenty-four': 24, thirty: 30, 'thirty-six': 36 };
const MX_LAW = [[/\b(english|england(?: and wales)?|uk|british)\b/i, 'England and Wales'], [/\b(scottish|scots|scotland)\b/i, 'Scotland'],
  [/\bnew york\b/i, 'New York'], [/\bdelaware\b/i, 'Delaware'], [/\bcaliforni/i, 'California'], [/\b(irish|ireland)\b/i, 'Ireland'],
  [/\b(german|germany)\b/i, 'Germany'], [/\bsingapore\b/i, 'Singapore'], [/\b(dubai|uae|emirates)\b/i, 'the United Arab Emirates']];
function mxReadDeal(t, text) {
  const got = {}, has = (k) => t.fields.some(f => f.key === k);
  const put = (k, v) => { if (v && has(k)) got[k] = v.trim().replace(/[.,;]+$/, ''); };
  const today = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  /* who it is with: a name in capitals after "with", "for" or "and" */
  const who = /\b(?:with|for|between us and|counterparty(?: is)?:?)\s+((?:[A-Z][\w&'.-]*)(?:\s+(?:[A-Z][\w&'.-]*|&|of(?= [A-Z])|Ltd|Limited|Inc\.?|LLC|plc|GmbH|Corp\.?))*)/.exec(text);
  if (who) put('counterparty', who[1].replace(/\s+(?:of|on|in)$/, ''));
  /* where they are: an address after their name, "of" or "at" a street */
  const at = /\b(?:of|at|based at|address(?: is)?:?)\s+(\d+[\w\s]*?(?:Street|St|Road|Rd|Avenue|Ave|Lane|Way|Square|Place|Park|House)\b[^.;]*?)(?=,?\s+(?:under|governed|for|with|to|from|signed|starting|effective|on|and the|;|\.)|$)/i.exec(text);
  if (at) put('counterparty_address', at[1]);
  /* the law */
  const lawBit = /([\w\s]{0,30})\b(?:law|laws)\b|governed by ([^,.;]+)/i.exec(text);
  if (lawBit) { const m = MX_LAW.find(([re]) => re.test(lawBit[0])); if (m) put('governing_law', m[1]); }
  /* when it starts */
  const date = /\b(?:from|starting|effective(?: from| on)?|dated|on)\s+((?:\d{1,2}\s+[A-Z][a-z]+(?:\s+\d{4})?)|today|tomorrow)/i.exec(text);
  if (date) {
    const d = /today/i.test(date[1]) ? today : /tomorrow/i.test(date[1])
      ? new Date(Date.now() + 864e5).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
      : /\d{4}$/.test(date[1]) ? date[1] : `${date[1]} ${new Date().getFullYear()}`;
    for (const f of t.fields) if (/(^|_)date$/.test(f.key) && f.key !== 'end_date') put(f.key, d);
  }
  /* how long: years for a confidentiality period, months for a term */
  const len = /\b(\d+|one|two|three|four|five|six|seven|eight|nine|ten|twelve|eighteen|twenty|twenty-four|thirty-six)[\s-]*(years?|months?)\b/i.exec(text);
  if (len) {
    const n = /^\d+$/.test(len[1]) ? +len[1] : MX_NUM_W[len[1].toLowerCase()], unit = len[2].toLowerCase().replace(/s$/, '');
    const words = (k) => `${Object.keys(MX_NUM_W).find(w => MX_NUM_W[w] === k) || k} ${unit}${k === 1 ? '' : 's'}`;
    put('term_years', words(n));
    for (const k of ['initial_term', 'term']) put(k, `${unit === 'year' ? n * 12 : n} months`);
  }
  /* what for */
  const why = /\b(?:to|for|so (?:we|they) can)\s+((?:evaluat|explor|discuss|assess|review|consider|test|pilot)\w*\b[^,.;]*)/i.exec(text);
  if (why) put('purpose', why[1].replace(/^evaluate\b/i, 'evaluating').replace(/^explore\b/i, 'exploring').replace(/^discuss\b/i, 'discussing').replace(/^assess\b/i, 'assessing'));
  /* who signs for us */
  const sig = /\bsign(?:ed|s|atory(?: is)?)?(?: by)?:?\s+([A-Z][a-z]+ [A-Z][a-z]+(?:,\s*[A-Z][\w ]+?)?)(?=[.;]|$|,\s*(?:under|governed|for|with))/.exec(text);
  if (sig) put('signatory', sig[1]);
  /* the commercial numbers */
  const seats = /\b(\d[\d,]*)\s*(?:seats|users|licen[cs]es)\b/i.exec(text); if (seats) put('seats', seats[1]);
  const pay = /\b(?:net\s*(\d+)|(\d+)\s*days?\s*(?:to pay|payment|from invoice))/i.exec(text); if (pay) put('payment_days', pay[1] || pay[2]);
  const cap = /\bcap(?:ped)?(?: at| of)?\s*(\d+|twelve|six|eighteen|twenty-four)\s*months?/i.exec(text); if (cap) put('cap_months', String(/^\d+$/.test(cap[1]) ? cap[1] : MX_NUM_W[cap[1].toLowerCase()]));
  const fee = /([£$€]\s?[\d,]+(?:\.\d+)?(?:\s?(?:k|m))?)/i.exec(text); if (fee) put('annual_fee', fee[1].replace(/\s/g, ''));
  const disc = /\b(\d+)\s*%\s*(?:discount|off)?/i.exec(text); if (disc && has('discount')) put('discount', disc[1] + '%');
  return got;
}

/* Two pages from one: the template itself, where its wording and its blanks
   are written and kept (use = false), and a document being made from it,
   where the blanks are filled by hand, from a document, or from a sentence
   about the deal (use = true). Only the second has values. */
/* the playbook's bar across the top of the sheet (Fields · count · search · plus): built 19 Nov, then off the
   same day ("not needed in the template"). True puts it back. */
const TPL_SHEET_BAR = false;
/* ── the document as Word lays it out: Letter pages, one under the next, with the canvas between (20 Nov) ──
   The sheet stays one element, so editing is untouched; a break is a spacer between two blocks that fills the
   rest of its page, shows the gap, and starts the next page at its top margin. A paragraph that would not fit
   moves to the next page whole. Repaints on resize and on any change to the text. */
const MX_PAGE_GAP = 20;
function mxPaginate(sheet, body) {
  let busy = false, tm = 0, w0 = 0, last = '';
  sheet.classList.add('is-paged');
  const run = () => {
    if (!sheet.isConnected || busy) return;
    /* typing that leaves every block the same height moves no page; only a new line, block or width does (20 Nov) */
    const blocks = [...body.children].filter(x => !x.classList.contains('mx-pg'));
    const sig = sheet.offsetWidth + ':' + blocks.map(x => x.offsetHeight).join(',');
    if (sig === last) return;
    busy = true;
    const sc = sheet.closest('.mx-tpl-doc'), y = sc?.scrollTop;
    body.querySelectorAll(':scope > .mx-pg').forEach(x => x.remove());
    body.style.paddingBottom = '';
    const w = sheet.offsetWidth;
    (sheet.parentElement || sheet).style.setProperty('--pz', (w / 816).toFixed(4));   // type and margins at Word's size for this page's width; the strip above the sheet reads it too
    const cs = getComputedStyle(sheet);
    const padT = parseFloat(cs.paddingLeft) || 0, padB = parseFloat(cs.paddingBottom) || 0;   // a page's top margin is its side margin; the first page's may hold the sheet's bar
    const pageH = Math.round(w * 11 / 8.5), step = pageH + MX_PAGE_GAP;
    const top = (el) => el.getBoundingClientRect().top - sheet.getBoundingClientRect().top;
    const bot = (el) => el.getBoundingClientRect().bottom - sheet.getBoundingClientRect().top;
    let k = 0;
    for (const el of blocks) {
      const limit = k * step + pageH - padB;
      if (bot(el) <= limit || top(el) <= k * step + padT + 1) continue;   // fits, or is already first on its page
      const br = h('div', { class: 'mx-pg', contenteditable: 'false', 'aria-hidden': 'true' }, h('span', { class: 'mx-pg-gap' }));
      el.before(br);
      const at = top(br);
      br.style.height = ((k + 1) * step + padT - at) + 'px';
      br.firstChild.style.top = (k * step + pageH - sheet.clientTop) + 'px';
      k++;
      while (bot(el) > k * step + pageH - padB) k++;   // a block taller than a page runs on; the next page starts after it
    }
    /* the last page is a whole page */
    const end = (k + 1) * step - MX_PAGE_GAP;
    const short = end - sheet.offsetHeight;
    if (short > 0) body.style.paddingBottom = short + 'px';
    if (sc && sc.scrollTop !== y) sc.scrollTop = y;
    last = sheet.offsetWidth + ':' + blocks.map(x => x.offsetHeight).join(',');
    mo.takeRecords();
    busy = false;
  };
  const later = () => { clearTimeout(tm); tm = setTimeout(run, 140); };
  const mo = new MutationObserver(later);
  mo.observe(body, { childList: true, subtree: true, characterData: true });
  const ro = new ResizeObserver(() => { if (!sheet.isConnected) return ro.disconnect(), mo.disconnect();
    if (sheet.offsetWidth && sheet.offsetWidth !== w0) { w0 = sheet.offsetWidth; later(); } });
  ro.observe(sheet);
  document.fonts?.ready.then(later);
}

function templatePage(t, use = false, opt = {}) {
  /* opt.pane: drawn in the artifact pane beside its chat (no way back, no bar: the pane's header has
     the name, versions and Publish). opt.ro: an older version, which reads only. opt.onEdit: a hand
     edit, so the pane can keep the current version in step. */
  const ro = !!opt.ro, pane = !!opt.pane;
  const keep = () => { t.updated = mxNow(); opt.onEdit?.(); save(); };
  const vals = use ? (MX.templates.values[t.id] ||= {}) : {};
  const filled = () => t.fields.filter(f => vals[f.key]?.trim()).length;
  const prog = h('span', { class: 'mx-fill-n' });
  const paintProg = () => { prog.textContent = !t.fields.length ? '' : use ? `${filled()} of ${t.fields.length} filled` : mxPlural(t.fields.length, 'field'); };

  /* ── the document: every blank a chip that fills as its field is typed ── */
  const chip = (key) => h('span', { class: 'mx-chip', 'data-key': key, contenteditable: 'false', tabindex: '-1' });
  const paintChips = (only, flash) => {
    for (const el of sheet.querySelectorAll('.mx-chip')) {
      const k = el.dataset.key;
      if (only && k !== only) continue;
      const val = vals[k]?.trim();
      el.textContent = val || mxBlankText(t, k);
      el.classList.toggle('is-set', !!val);
      if (flash && val) { el.classList.remove('is-hit'); void el.offsetWidth; el.classList.add('is-hit'); }
    }
  };
  const fill = (el, text) => {
    el.replaceChildren(...text.split(/(\{\{[a-z0-9_]+\}\})/i).filter(Boolean).map(part => {
      const m = /^\{\{([a-z0-9_]+)\}\}$/i.exec(part);
      return m ? chip(m[1]) : part;
    }));
  };
  /* reading a paragraph back off the page: its words, and its blanks by name */
  const read = (el) => [...el.childNodes].map(n => n.nodeType === 3 ? n.data
    : n.classList?.contains('mx-chip') ? `{{${n.dataset.key}}}` : n.tagName === 'BR' || (n.tagName === 'DEL' && n.dataset.c) ? '' : read(n)).join('');
  /* a paragraph's words stay plain text (everything else reads them); how they look is kept beside them */
  const put = (el, b) => { const k = b.h !== undefined ? 'h' : 'p'; fill(el, b[k]); tplLook(el, b, b[k], chip, read); if (b.page) el.dataset.page = ''; };
  const store = (el, b) => { b[b.h !== undefined ? 'h' : 'p'] = read(el); tplKeepLook(el, b); };
  let last = null;       // where the caret last was, for a new blank
  const block = (b) => {
    const isH = b.h !== undefined;
    if (use || ro) { const el = h(isH ? 'h2' : 'p', { class: isH ? 'mx-doc-h' : 'mx-doc-p' }); put(el, b); return el; }
    const el = h(isH ? 'h2' : 'p', { class: isH ? 'mx-doc-h' : 'mx-doc-p', contenteditable: 'true', 'data-block': '', spellcheck: 'false',
      onpaste: (e) => { e.preventDefault(); document.execCommand('insertText', false, e.clipboardData.getData('text/plain').replace(/\s*\n\s*/g, ' ')); },
      'data-ph': isH ? 'Heading' : 'Write here',
      oninput: () => {
        /* a blank typed in the template's own brackets becomes a placeholder, and its field joins the list (19 Nov) */
        const n0 = t.fields.length, got = autoBlank(el);
        store(el, b); keep();
        if (t.fields.length > n0) tplLog(t, { ev: 'field', what: `added the field ${got.label}` });
        if (got) {
          paintChips(); paintFields(); paintProg();
          const row = fieldsEl.querySelector(`.mx-fi[data-key="${got.key}"]`);
          if (row) { row.classList.remove('is-flash'); void row.offsetWidth; row.classList.add('is-flash'); row.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
          const c = el.querySelector(`.mx-chip[data-key="${got.key}"]`);
          c?.classList.add('is-hit');
        }
      },
      onkeydown: (e) => {
        if (e.key !== 'Enter') return;
        /* Enter starts the next paragraph rather than breaking this one */
        e.preventDefault();
        const nb = { p: '' };
        t.body.splice(t.body.indexOf(b) + 1, 0, nb); keep();
        const ne = block(nb); el.after(ne); ne.focus();
      },
      onblur: () => { const s = getSelection(); if (s.rangeCount && el.contains(s.anchorNode)) last = s.getRangeAt(0).cloneRange(); } });
    put(el, b);
    el.addEventListener('keyup', () => { const s = getSelection(); if (s.rangeCount) last = s.getRangeAt(0).cloneRange(); });
    el.addEventListener('mouseup', () => { const s = getSelection(); if (s.rangeCount) last = s.getRangeAt(0).cloneRange(); });
    el.__b = b;
    return el;
  };
  /* a long name takes a second line rather than being cut off */
  const title = h('textarea', { class: 'mx-doc-title', rows: '1', placeholder: 'Untitled template', 'aria-label': 'Template name',
    oninput: (e) => { t.name = e.target.value.replace(/\n/g, ' '); keep(); },
    onkeydown: (e) => { if (e.key === 'Enter') { e.preventDefault(); docBody.firstElementChild?.focus(); } } });
  title.value = t.name;
  const docBody = h('div', { class: 'mx-doc-body' }, ...t.body.filter(b => !(use || ro) || (b.h ?? b.p).trim()).map(block));
  /* the one tip a template keeps (19 Nov): a placeholder can be typed anywhere, in the template's own brackets.
     It sits above the sheet, on the canvas.
     It follows the chosen style (square when the style is parentheses, which are not converted), and its x hides
     it for good. Only while the template is being kept, never on a draft or an older version. */
  const hintChip = h('span', { class: 'mx-hint-chip' });
  const paintHint = () => { const k = mxBlankKey(t), v = MX_BLANK[k === 'round' ? 'square' : k]; hintChip.textContent = v.l + 'Field name' + v.r; };
  /* the strip is the tip, or, while a field is chosen, the way through its places (paintStrip, below) */
  const hint = use || ro ? null : h('div', { class: 'mx-doc-hint' });
  const hintTip = () => ['Type ', hintChip, ' anywhere to add a placeholder.',
    h('button', { class: 'mx-hint-x', type: 'button', 'aria-label': 'Hide this tip', 'data-tip': 'Hide Tip', html: PBV_X,
      onclick: () => { state.tplHintOff = true; save(); paintStrip(); } })];
  paintHint();
  const sheet = h('article', { class: 'mx-doc' + (use || ro ? ' is-use' : '') },
    use || ro ? h('h1', { class: 'mx-doc-title' }, t.name || 'Untitled template') : title, docBody);
  /* a blank in the document and its field find each other */
  sheet.addEventListener('click', (e) => {
    const c = e.target.closest('.mx-chip');
    if (!c) return;
    if (use) return fieldsEl.querySelector(`input[data-key="${c.dataset.key}"]`)?.focus();
    /* keeping the template: a placeholder opens where it is, to rename or delete (19 Nov) */
    if (!ro) {
      if (curField === c.dataset.key) { curAt = placesOf(curField).indexOf(c); paintPlaces(false); }
      chipPop(c);
    }
  });
  /* pressing a placeholder must not drop the caret beside it first */
  sheet.addEventListener('mousedown', (e) => { if (!use && !ro && e.target.closest('.mx-chip')) e.preventDefault(); });

  /* ── a placeholder, clicked in the document: its field's name to edit, and delete ──
     The name is the field's, so a rename shows in every place that field is and in the list.
     Delete takes this placeholder out of the wording; the last one of a field takes the field too. Undo puts both back. */
  let chipPopEl = null;
  function chipPop(c) {
    chipPopEl?.__close();
    const key = c.dataset.key, f = t.fields.find(x => x.key === key);
    if (!f) return;
    const was = f.label;
    c.classList.add('is-on');
    const name = h('input', { class: 'doc-pop-field mx-cp-in', value: f.label, 'aria-label': 'Field name', placeholder: 'Field name', spellcheck: 'false',
      oninput: () => { const v = name.value.replace(/\s+/g, ' ').trim(); if (!v) return; f.label = v; keep(); paintChips(key); paintFields(); },
      onkeydown: (e) => {
        if (e.key === 'Enter') { e.preventDefault(); close(); }
        if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); name.value = was; f.label = was; keep(); paintChips(key); paintFields(); close(); }
      } });
    const del = h('button', { class: 'pbv-icon mx-cp-del', type: 'button', 'aria-label': 'Delete placeholder', 'data-tip': 'Delete Placeholder',
      onclick: () => { close(); removeChip(c); },
      html: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + GLYPHS.trash + '</svg>' });
    const pop = h('div', { class: 'doc-pop mx-cp', role: 'dialog', 'aria-label': 'Placeholder' }, name, del);
    document.body.append(pop);
    const place = () => {
      if (!c.isConnected) return close();
      const r = c.getBoundingClientRect();
      pop.style.left = Math.max(8, Math.min(innerWidth - pop.offsetWidth - 8, r.left - 4)) + 'px';
      pop.style.top = (r.bottom + 6) + 'px';
    };
    const away = (e) => { if (!pop.contains(e.target) && !c.contains(e.target)) close(); };
    const close = () => {
      if (!f.label.trim()) f.label = was;
      if (f.label !== was && !pop.__logged) { pop.__logged = true; tplLog(t, { ev: 'field', what: `renamed ${was} to ${f.label}` }); }
      pop.remove(); c.classList.remove('is-on');
      document.removeEventListener('mousedown', away, true);
      docScroll.removeEventListener('scroll', place);
      if (chipPopEl === pop) chipPopEl = null;
    };
    pop.__close = close; chipPopEl = pop;
    place();
    document.addEventListener('mousedown', away, true);
    docScroll.addEventListener('scroll', place, { passive: true });
    name.focus(); name.select();
  }
  function removeChip(c) {
    /* the paragraph or heading it sits in: the chip itself is contenteditable="false", so it must not match */
    const key = c.dataset.key, host = c.parentElement?.closest('[data-block]');
    if (!host?.__b) return;
    const snap = { body: structuredClone(t.body), fields: structuredClone(t.fields) };
    c.remove();
    /* the sentence closes up around where it was */
    const txt = read(host).replace(/ {2,}/g, ' ').replace(/ ([,.;:)\u201D\u2019])/g, '$1').replace(/\( /g, '(');
    host.__b[host.tagName === 'H2' ? 'h' : 'p'] = txt; fill(host, txt);
    const gone = !sheet.querySelector(`.mx-chip[data-key="${key}"]`);
    if (gone) t.fields.splice(t.fields.findIndex(x => x.key === key), 1);
    keep(); paintChips(); paintFields(); paintProg();
    const label = snap.fields.find(x => x.key === key)?.label || key;
    tplLog(t, { ev: 'field', what: gone ? `deleted the field ${label}` : `deleted a ${label} placeholder` });
    pbToast(gone ? 'Placeholder and its field deleted' : 'Placeholder deleted', { label: 'Undo', run: () => {
      t.activity?.pop();
      t.body.splice(0, t.body.length, ...snap.body); t.fields.splice(0, t.fields.length, ...snap.fields); keep();
      docBody.replaceChildren(...t.body.map(block)); paintChips(); paintFields(); paintProg();
    } });
  }
  /* a blank typed in brackets: the template's own style, and square brackets always (what lawyers type).
     Parentheses are left alone: legal wording is full of them. Returns the field it went to, if any. */
  function autoBlank(el) {
    const k = mxBlankKey(t), styles = [MX_BLANK.square];
    if (k !== 'square' && k !== 'round') styles.unshift(MX_BLANK[k]);
    const rx = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    for (const n of [...el.childNodes]) {
      if (n.nodeType !== 3) continue;
      for (const st of styles) {
        const m = new RegExp(rx(st.l) + '([^' + rx(st.l + st.r) + '\\n]{1,60}?)' + rx(st.r)).exec(n.data);
        if (!m || !m[1].trim()) continue;
        const f = fieldFor(m[1]);
        const rest = n.splitText(m.index);
        rest.data = rest.data.slice(m[0].length);
        const c = chip(f.key);
        rest.before(c);
        /* the caret carries on just after it */
        const r = document.createRange(); r.setStart(rest, 0); r.collapse(true);
        const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
        return f;
      }
    }
    return null;
  }
  /* the field a name belongs to: the one already called that, or a new one */
  function fieldFor(name) {
    const label = name.trim().replace(/\s+/g, ' ');
    let f = t.fields.find(x => (x.label || '').toLowerCase() === label.toLowerCase());
    if (!f) {
      const base = label.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '') || 'field';
      let key = base, i = 2;
      while (t.fields.some(x => x.key === key)) key = base + '_' + i++;
      f = { key, label: label.replace(/^[a-z]/, (ch) => ch.toUpperCase()), hint: '' };
      t.fields.push(f);
    }
    return f;
  }

  /* ── an opened bracket offers the fields there are (19 Nov) ──
     Type {{, {, [ or « and the template's fields open at the caret; what you type after it narrows them.
     Up and down move, Enter or Tab puts the field in as a placeholder, Escape closes. When the words are not a
     field yet, the last line makes one. Closing the bracket yourself still works as before. */
  const AC_OPEN = /(\{\{|\[|\{|«)([^\[\]{}«»\n]{0,40})$/;
  let ac = null;
  const acClose = () => { ac?.el.remove(); ac = null; };
  const acRows = (q) => {
    const k = q.trim().toLowerCase();
    const rows = t.fields.filter(f => !k || (f.label || '').toLowerCase().includes(k)).map(f => ({ f, label: f.label }));
    if (k && !t.fields.some(f => (f.label || '').toLowerCase() === k)) rows.push({ make: true, label: q.trim().replace(/\s+/g, ' ') });
    return rows;
  };
  const acPaint = () => {
    const v = MX_BLANK[mxBlankKey(t) === 'round' ? 'square' : mxBlankKey(t)];
    ac.el.replaceChildren(...ac.rows.map((row, i) => h('button', { class: 'menu-item tpl-ac-it' + (i === ac.at ? ' is-at' : '') + (row.make ? ' is-make' : ''),
      type: 'button', role: 'option', 'aria-selected': String(i === ac.at),
      onmousedown: (e) => e.preventDefault(),        // the caret stays in the sentence
      onmousemove: () => { if (ac.at !== i) { ac.at = i; acPaint(); } },
      onclick: () => acPick(i) },
      row.make ? h('span', { class: 'tpl-ac-ic', html: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M8 3.5v9M3.5 8h9"/></svg>' })
        : h('span', { class: 'mx-fi-ic tpl-ac-ic' }, h('span', {}, v.l), h('span', {}, v.r)),
      h('span', { class: 'menu-label' }, row.make ? h('span', {}, 'Create ', h('b', {}, '“' + row.label + '”')) : row.label))));
    ac.el.querySelector('.is-at')?.scrollIntoView({ block: 'nearest' });
  };
  const acPlace = () => {
    if (!ac) return;
    const r = document.createRange(); r.setStart(ac.node, ac.start); r.setEnd(ac.node, Math.min(ac.node.length, ac.start + 1));
    const box = r.getBoundingClientRect();
    if (!box.height) return acClose();
    ac.el.style.left = Math.max(8, Math.min(innerWidth - ac.el.offsetWidth - 8, box.left - 6)) + 'px';
    const below = box.bottom + 6, h0 = ac.el.offsetHeight;
    ac.el.style.top = (below + h0 > innerHeight - 8 ? Math.max(8, box.top - h0 - 6) : below) + 'px';
  };
  function acCheck() {
    const sel = getSelection();
    if (!sel.rangeCount || !sel.isCollapsed) return acClose();
    const n = sel.anchorNode;
    if (!n || n.nodeType !== 3 || !docBody.contains(n)) return acClose();
    const host = n.parentElement?.closest('[data-block]');
    const m = host && AC_OPEN.exec(n.data.slice(0, sel.anchorOffset));
    if (!m) return acClose();
    const rows = acRows(m[2]);
    if (!rows.length) return acClose();
    if (!ac) { ac = { el: h('div', { class: 'menu tpl-ac', role: 'listbox', 'aria-label': 'Fields' }), at: 0 }; document.body.append(ac.el);
      docScroll.addEventListener('scroll', acPlace, { passive: true }); }   // added once; the same function is not added twice
    const same = ac.query === m[2];
    Object.assign(ac, { host, node: n, start: m.index, end: sel.anchorOffset, query: m[2], rows, at: same ? Math.min(ac.at, rows.length - 1) : 0 });
    acPaint(); acPlace();
  }
  function acPick(i) {
    const row = ac?.rows[i];
    if (!row) return acClose();
    const { host, node, start, end } = ac;
    const made = !row.f, f = row.f || fieldFor(row.label);
    const rest = node.splitText(start);
    rest.data = rest.data.slice(end - start);
    const c = chip(f.key);
    rest.before(c);
    acClose();
    const r = document.createRange(); r.setStart(rest, 0); r.collapse(true);
    const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
    host.__b[host.tagName === 'H2' ? 'h' : 'p'] = read(host); keep();
    paintChips(); paintFields(); paintProg();
    c.classList.add('is-hit');
    const row2 = fieldsEl.querySelector(`.mx-fi[data-key="${f.key}"]`);
    if (row2) { row2.classList.remove('is-flash'); void row2.offsetWidth; row2.classList.add('is-flash'); row2.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
    if (made) tplLog(t, { ev: 'field', what: `added the field ${f.label}` });
  }
  if (!use && !ro) {
    docBody.addEventListener('input', acCheck);
    docBody.addEventListener('keyup', (e) => { if (!/^(ArrowUp|ArrowDown|Enter|Tab|Escape)$/.test(e.key)) acCheck(); });
    docBody.addEventListener('mouseup', () => setTimeout(acCheck, 0));
    docBody.addEventListener('focusout', () => setTimeout(() => { if (!docBody.contains(document.activeElement)) acClose(); }, 0));
    /* caught first, so the paragraph's own Enter (a new paragraph) and the panel's Escape never see these */
    docBody.addEventListener('keydown', (e) => {
      if (!ac) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); e.stopPropagation(); ac.at = (ac.at + (e.key === 'ArrowDown' ? 1 : -1) + ac.rows.length) % ac.rows.length; acPaint(); }
      else if (e.key === 'Enter' || e.key === 'Tab') { e.preventDefault(); e.stopPropagation(); acPick(ac.at); }
      else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); acClose(); }
    }, true);
  }

  const lit = (key, on) => {
    for (const el of sheet.querySelectorAll('.mx-chip')) el.classList.toggle('is-lit', on && el.dataset.key === key);
  };

  /* ── the fields ── */
  const focusChip = (key) => {
    lit(key, true);
    const first = sheet.querySelector(`.mx-chip[data-key="${key}"]`);
    if (first) { const r = first.getBoundingClientRect(), box = docScroll.getBoundingClientRect();
      if (r.top < box.top + 40 || r.bottom > box.bottom - 40) first.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
  };
  const fieldRow = (f) => {
    if (use) {
      /* filling: the field's name, and its value */
      const input = h('input', { class: 'mx-f-in', 'data-key': f.key, value: vals[f.key] || '', placeholder: f.hint ? 'e.g. ' + f.hint : '',
        'aria-label': f.label,
        oninput: (e) => { vals[f.key] = e.target.value; paintChips(f.key, true); paintProg(); },
        onfocus: () => focusChip(f.key), onblur: () => lit(f.key, false) });
      return h('label', { class: 'mx-f' }, h('div', { class: 'mx-f-top' }, h('span', { class: 'mx-f-l' }, f.label || 'Untitled field')), input);
    }
    /* keeping the template (16 Nov): the fields as an outline, the way a playbook lists its clauses.
       A row is the field mark and its name; clicking one shows where it is in the
       document. Rename and the menu come on hover. An older version shows the same list, reading only. */
    const name = h('span', { class: 'mx-fi-t', spellcheck: 'false' }, f.label || 'Untitled field');
    const rename = () => {
      if (ro) return;
      const was = f.label;
      name.contentEditable = 'plaintext-only'; name.focus();
      const r = document.createRange(); r.selectNodeContents(name); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
      const done = (ok) => {
        name.contentEditable = 'false';
        f.label = ok && name.textContent.trim() ? name.textContent.replace(/\s+/g, ' ').trim() : was;
        name.textContent = f.label;
        if (f.label !== was) { keep(); paintChips(f.key); if (was !== 'New field') tplLog(t, { ev: 'field', what: `renamed ${was} to ${f.label}` }); else tplLog(t, { ev: 'field', what: `added the field ${f.label}` }); }
      };
      name.onkeydown = (e) => { e.stopPropagation(); if (e.key === 'Enter') { e.preventDefault(); name.blur(); } if (e.key === 'Escape') { name.textContent = was; name.blur(); } };
      name.onblur = () => { name.onblur = null; done(true); };
    };
    const del = () => {
      t.fields.splice(t.fields.indexOf(f), 1);
      /* its blanks go back to being plain words */
      for (const el of [...sheet.querySelectorAll(`.mx-chip[data-key="${f.key}"]`)]) {
        const host = el.parentElement.closest('[data-block]'); el.replaceWith(f.label); host.__b[host.tagName === 'H2' ? 'h' : 'p'] = read(host);
      }
      keep(); paintFields(); paintProg();
      tplLog(t, { ev: 'field', what: `deleted the field ${f.label}` });
    };
    const sug = !ro && t.suggested?.includes(f.key);
    const row = h('div', { class: 'mx-fi' + (curField === f.key ? ' is-on' : '') + (sug ? ' is-sug' : ''), 'data-key': f.key, role: 'button', tabindex: '0',
      onclick: (e) => { if (name.isContentEditable || e.target.closest('.pbv-icon')) return; showField(f.key); },
      onkeydown: (e) => { if (e.key === 'Enter' && !name.isContentEditable) showField(f.key); },
      ondblclick: () => rename(),
      onmouseenter: () => lit(f.key, true), onmouseleave: () => lit(f.key, curField === f.key) },
      h('span', { class: 'mx-fi-ic' }, h('span', {}, MX_BLANK[mxBlankKey(t)].l), h('span', {}, MX_BLANK[mxBlankKey(t)].r)),
      name,
      /* how many times it is used, quietly at the end of every row, 1 included (19 Nov) */
      ((n) => h('span', { class: 'mx-fi-n', 'data-tip': n === 0 ? 'Not in the document yet' : n === 1 ? 'Used once' : `Used in ${n} places` }, String(n)))(sheet.querySelectorAll(`.mx-chip[data-key="${f.key}"]`).length),
      ro ? null : h('span', { class: 'mx-fi-acts' },
        h('button', { class: 'pbv-icon', type: 'button', 'aria-label': 'Rename ' + f.label, 'data-tip': 'Rename Field', html: PBV_PENCIL,
          onclick: (e) => { e.stopPropagation(); rename(); } }),
        h('button', { class: 'pbv-icon', type: 'button', 'aria-label': 'Field options', 'data-tip': 'More', html: PB_SVG.dots,
          onclick: (e) => { e.stopPropagation(); menu(e.currentTarget, [
            { label: 'Rename', run: rename },
            { rule: true },
            { label: 'Delete', danger: true, run: del },
          ]); } })));
    row.__rename = rename;
    return row;
  };
  /* the field you clicked: its row stays marked, its blanks stay lit, and the document goes to the first one */
  /* ── a field and its places (19 Nov) ──
     Clicking a field lights every placeholder of it, takes you to the first, and the strip at the top of the sheet
     becomes the way through them: "used in 2 places · 1 of 2", up and down. Clicking the field again, or the arrows,
     or ↑/↓, goes to the next; marks on the canvas's right edge show where each one is. Escape or × lets go. */
  let curField = null, curAt = 0;
  const placesOf = (key) => key ? [...sheet.querySelectorAll(`.mx-chip[data-key="${key}"]`)] : [];
  const showField = (key) => {
    if (key === curField) curAt = (curAt + 1) % Math.max(1, placesOf(key).length);
    else { curField = key; curAt = 0; }
    for (const r of fieldsEl.querySelectorAll('.mx-fi')) r.classList.toggle('is-on', r.dataset.key === key);
    paintPlaces(true);
  };
  const stepPlace = (d) => { const n = placesOf(curField).length; if (!n) return; curAt = (curAt + d + n) % n; paintPlaces(true); };
  const letGo = () => {
    curField = null; curAt = 0;
    for (const r of fieldsEl.querySelectorAll('.mx-fi')) r.classList.remove('is-on');
    for (const el of sheet.querySelectorAll('.mx-chip')) el.classList.remove('is-lit', 'is-cur');
    paintStrip(); paintRail();
  };
  function paintPlaces(go) {
    const all = placesOf(curField);
    if (curAt >= all.length) curAt = 0;
    for (const el of sheet.querySelectorAll('.mx-chip')) {
      const mine = el.dataset.key === curField;
      el.classList.toggle('is-lit', mine);
      el.classList.toggle('is-cur', mine && el === all[curAt]);
    }
    const c = all[curAt];
    if (c && go) {
      c.classList.remove('is-hit'); void c.offsetWidth; c.classList.add('is-hit');
      const r = c.getBoundingClientRect(), box = docScroll.getBoundingClientRect();
      if (r.top < box.top + 70 || r.bottom > box.bottom - 40) docScroll.scrollBy({ top: r.top - box.top - box.height * .4, behavior: 'smooth' });
    }
    paintStrip(); paintRail();
  }
  /* the strip: the field's way through its places, or the tip, or nothing */
  function paintStrip() {
    if (!hint) return;
    const f = curField && t.fields.find(x => x.key === curField);
    if (f) {
      const n = placesOf(curField).length, v = MX_BLANK[mxBlankKey(t) === 'round' ? 'square' : mxBlankKey(t)];
      const arrow = (d, tip, path) => h('button', { class: 'pbv-icon mx-nav-btn', type: 'button', 'aria-label': tip, 'data-tip': tip, disabled: n < 2,
        html: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`,
        onclick: () => stepPlace(d) });
      hint.hidden = false; hint.classList.add('is-nav');
      hint.replaceChildren(
        h('span', { class: 'mx-hint-chip is-field' }, v.l + f.label + v.r),
        h('span', {}, n === 0 ? 'is not in the document yet' : n === 1 ? 'is used once' : `is used in ${n} places`),
        h('span', { class: 'mx-nav-r' },
          n > 1 ? h('span', { class: 'mx-nav-n' }, `${curAt + 1} of ${n}`) : null,
          n > 1 ? arrow(-1, 'Previous Place', 'M4 10l4-4 4 4') : null,
          n > 1 ? arrow(1, 'Next Place', 'M4 6l4 4 4-4') : null,
          h('button', { class: 'pbv-icon mx-nav-btn', type: 'button', 'aria-label': 'Done', 'data-tip': 'Done  (Esc)', html: PBV_X, onclick: letGo })));
      return;
    }
    hint.classList.remove('is-nav', 'is-sug');
    /* fields Clavia suggested when the template came from a file (19 Nov): marked until someone keeps or removes them */
    const sug = (t.suggested || []).filter(k => t.fields.some(x => x.key === k));
    for (const el of sheet.querySelectorAll('.mx-chip')) el.classList.toggle('is-sug', sug.includes(el.dataset.key));
    if (sug.length && !ro) {
      const v = MX_BLANK[mxBlankKey(t) === 'round' ? 'square' : mxBlankKey(t)];
      hint.hidden = false; hint.classList.add('is-sug');
      hint.replaceChildren(
        h('span', { class: 'mx-sug-n' }, sug.length === 1 ? '1 suggested field' : `${sug.length} suggested fields`),
        ...sug.slice(0, 3).map(k => h('button', { class: 'mx-hint-chip is-field mx-sug-chip', type: 'button', onclick: () => showField(k) }, v.l + t.fields.find(x => x.key === k).label + v.r)),
        ...(sug.length > 3 ? [h('span', { class: 'mx-sug-more' }, `+${sug.length - 3}`)] : []),
        h('span', { class: 'mx-nav-r' },
          h('button', { class: 'mx-sug-btn', type: 'button', onclick: () => {
            const was = t.suggested; t.suggested = []; save(); paintFields(); paintStrip();
            tplLog(t, { ev: 'field', what: `kept ${mxPlural(sug.length, 'suggested field')}` });
            pbToast(sug.length === 1 ? 'Field kept' : `${sug.length} fields kept`, { label: 'Undo', run: () => { t.suggested = was; (t.activity || []).pop(); save(); paintFields(); paintStrip(); } });
          } }, 'Keep All')));
      return;
    }
    hint.hidden = !!state.tplHintOff;
    if (!state.tplHintOff) hint.replaceChildren(...hintTip());
  }
  /* the canvas's right edge: a mark for each place, where it sits in the whole document; the current one in ink */
  const rail = use || ro ? null : h('div', { class: 'mx-tpl-rail', 'aria-hidden': 'true' });
  function paintRail() {
    if (!rail) return;
    const all = placesOf(curField);
    if (!all.length || !docScroll.isConnected) return rail.replaceChildren();
    const box = docScroll.getBoundingClientRect(), H = docScroll.scrollHeight;
    rail.replaceChildren(...all.map((c, i) => {
      const y = c.getBoundingClientRect().top - box.top + docScroll.scrollTop;
      return h('button', { class: 'mx-tpl-tick' + (i === curAt ? ' is-cur' : ''), type: 'button', tabindex: '-1', style: `top:${(y / H * 100).toFixed(2)}%`,
        onclick: () => { curAt = i; paintPlaces(true); } });
    }));
  }
  if (rail) {
    new ResizeObserver(() => { if (curField) paintRail(); }).observe(sheet);
    /* the strip knows when it is pinned */
    queueMicrotask(() => docScroll.addEventListener('scroll', () => hint?.classList.toggle('is-stuck', docScroll.scrollTop > 0), { passive: true }));
    /* ↑/↓ walk the places while a field is chosen and nothing is being typed; Escape lets go */
    const keys = (e) => {
      if (!sheet.isConnected) return removeEventListener('keydown', keys, true);
      if (!curField || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.target.closest?.('input, textarea, [contenteditable="plaintext-only"], [contenteditable="true"]')) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); e.stopPropagation(); stepPlace(e.key === 'ArrowDown' ? 1 : -1); }
      else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); letGo(); }
    };
    addEventListener('keydown', keys, true);
  }
  const fieldsEl = h('div', { class: 'mx-fs' });
  let paintCount = null;   // the sheet's bar counts the fields, in the pane (19 Nov)
  const paintFields = () => { fieldsEl.replaceChildren(...t.fields.map(fieldRow)); paintCount?.(); };
  /* a new blank goes where the caret last was in the document */
  const addField = () => {
    let n = t.fields.length + 1, key;
    do { key = 'field_' + n++; } while (t.fields.some(f => f.key === key));
    const f = { key, label: 'New field', hint: '' };
    t.fields.push(f);
    const c = chip(key);
    const host = last && sheet.contains(last.startContainer) ? (last.startContainer.nodeType === 1 ? last.startContainer : last.startContainer.parentElement)?.closest('[data-block]') || null : null;
    if (host && last) { last.collapse(false); last.insertNode(c); }
    else { const p = docBody.querySelector('.mx-doc-p:last-of-type') || docBody.lastElementChild; p.append(' ', c); }
    const el = c.parentElement.closest('[data-block]'); el.__b[el.tagName === 'H2' ? 'h' : 'p'] = read(el);
    keep(); paintFields(); paintChips(); paintProg();
    fieldsEl.querySelector('.mx-fi:last-child')?.__rename();
  };

  /* values arrive one after another, so you can see where each one went */
  const putVals = (got) => {
    let n = 0;
    for (const fd of t.fields) {
      const val = got[fd.key];
      if (!val) continue;
      setTimeout(() => {
        vals[fd.key] = val;
        const input = fieldsEl.querySelector(`input.mx-f-in[data-key="${fd.key}"]`);
        if (input) { input.value = val; input.classList.remove('is-hit'); void input.offsetWidth; input.classList.add('is-hit'); }
        paintChips(fd.key, true); paintProg();
      }, 260 + (n++) * 240);
    }
    return n;
  };

  /* ── fill it from a document that already has the answers ── */
  const fillFrom = () => mxPick({ title: 'Fill from a document', sub: 'Clavia reads it and fills what it can', one: true, action: 'Fill',
    groups: mxData().vaults.map(v => ({ label: v.name, items: v.files.filter(f => f.facts).map(f => ({ id: v.id + '|' + f.id, label: f.name, sub: f.size })) })),
    onDone: ([id]) => {
      const [vid, fid] = id.split('|'); const f = mxVault(vid).files.find(x => x.id === fid);
      const F = f.facts;
      const today = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
      /* only what the document really states for that blank: a wrong guess
         in a contract is worse than a blank */
      const READ = [
        [/^(counterparty|customer|supplier|recipient|reseller)$/, () => F.Counterparty],
        [/^governing_law$/, () => F['Governing law']],
        [/^(initial_term|term)$/, () => /^\d+ months$/.test(F.Term || '') ? F.Term : null],
        [/^cap_months$/, () => (/^(\d+) months/.exec(F['Liability cap'] || '') || [])[1]],
        [/^payment_days$/, () => (/(\d+)/.exec(F.Payment || '') || [])[1]],
        [/^seats$/, () => F.Seats],
        [/(^|_)date$/, () => today],
      ];
      const got = {};
      for (const fd of t.fields) { const val = READ.find(([re]) => re.test(fd.key))?.[1]() || null; if (val) got[fd.key] = val; }
      const n = putVals(got);
      pbToast(n ? `Filled ${mxPlural(n, 'field')} from “${f.name}”` : `Nothing in “${f.name}” matched these fields`);
    } });

  /* ── fill it from a sentence about the deal ── */
  function fillAsk() {
    const ta = h('textarea', { class: 'mx-fa-in', rows: '2', placeholder: 'Describe the deal, or attach a document',
      'aria-label': 'Describe the deal',
      oninput: () => { send.disabled = !ta.value.trim(); },
      onkeydown: (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); go1(); } } });
    const go1 = () => {
      const text = ta.value.trim();
      if (!text) return;
      const n = putVals(mxReadDeal(t, text));
      if (n) { ta.value = ''; send.disabled = true; }
      else { box.classList.remove('is-miss'); void box.offsetWidth; box.classList.add('is-miss'); }
    };
    const clip = h('button', { class: 'mx-fa-clip', type: 'button', onclick: fillFrom, 'aria-label': 'Attach a document',
      'data-tip': 'Fill from a document in your Vault', html: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m20.5 11.5-8.2 8.2a5 5 0 0 1-7.1-7.1l8.6-8.6a3.4 3.4 0 0 1 4.8 4.8l-8.6 8.6a1.7 1.7 0 0 1-2.4-2.4l7.9-7.9"/></svg>' });
    const send = h('button', { class: 'mx-fa-send', type: 'button', onclick: go1, disabled: true, 'aria-label': 'Fill', 'data-tip': 'Fill',
      html: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/></svg>' });
    const box = h('div', { class: 'mx-fa' }, ta, h('div', { class: 'mx-fa-row' }, clip, h('span', { class: 'pb-grow' }), send));
    return box;
  }

  /* ── the draft: the template with what you filled in, as a document in a chat ── */
  const draft = () => {
    const txt = (s) => s.replace(/\{\{([a-z0-9_]+)\}\}/gi, (_, k) => vals[k]?.trim() || mxBlankOut(t, k));
    const blocks = [{ t: 'h1', v: t.name || 'Untitled' },
      ...t.body.filter(b => (b.h ?? b.p).trim()).map(b => b.h !== undefined ? { t: 'h2', v: txt(b.h) } : { t: 'p', v: txt(b.p) })];
    const who = vals.counterparty?.trim();
    const id = pbUid('draft'), n = filled(), left = t.fields.filter(f => !vals[f.key]?.trim());
    const now = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
    const a = defineArtifact({ id, kind: 'doc', name: `${t.name || 'Draft'}${who ? ' — ' + who : ''}`, ext: 'docx',
      sub: 'From template', versions: [{ name: 'First draft', when: 'Today · ' + now, by: 'Assistant', blocks }] });
    t.used++; t.updated = mxNow(); save();
    tplLog(t, { ev: 'draft', what: `made a draft${who ? ' for ' + who : ''}`, v: mxTplVer(t) });
    /* the request it was made for hears about it */
    const req = from && typeof mxIntake === 'function' && mxIntake().find(x => x.id === from.id);
    if (req) {
      /* a draft made for a request becomes that request's next version, and you go back to it */
      const esc = (x) => String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      const prev = mxDocuments(req).find(d => d.source === t.id);
      const v = { name: prev ? 'Revised draft' : 'First draft', by: USER.name, when: mxNow(),
        file: `${who || req.counterparty || 'Draft'} — ${t.name}.docx`, blocks: blocks.map(b => ({ ...b, v: esc(b.v) })) };
      const d = mxAddVersion(req, v, prev?.id);
      d.source = t.id;
      mxLog(req, { ev: 'version', what: `drafted v${d.versions.length} from ${t.name}`, ref: { doc: d.id, v: d.versions.length } });
      MX.intake.focus = { doc: d.id, v: d.versions.length };
      if (mxStage(req) === 0) { mxSetStage(req, 1); mxLog(req, { ev: 'status', what: `moved this to ${mxStages(req)[1]}` }); }
      save();
      MX.templates.open = null; MX.templates.from = null;
      mxOpen('intake', req.id);
      pbToast(`v${d.versions.length} is on ${req.id}`);
      return;
    }
    openSession({ id: 'tpl-ses-' + id, artifact: a.id, label: a.name, meta: 'now',
      people: [{ name: USER.name, online: true, owner: true }],
      messages: [
        { role: 'user', text: `Draft ${/^[aeiou]/i.test(t.name) ? 'an' : 'a'} ${t.name}${who ? ' for ' + who : ''}.` },
        { role: 'bot', cites: null,
          steps: [{ source: 'template', query: 'Filled the ' + (t.name || 'template'), count: `${n} of ${t.fields.length} fields` }],
          answer: `Here is the draft, from the ${t.name} template with ${n} of ${t.fields.length} fields filled.`
            + (left.length ? `\n\nStill to fill: ${left.map(f => f.label).join(', ')}. They are in square brackets in the draft.` : '\n\nNothing is left blank.')
            + '\n\nTell me what to change and I will make it a new version.',
          artifact: a.id,
          suggest: [who ? `Check this against our playbook before it goes to ${who}` : 'Check this against our playbook',
            left.length ? `What should ${left[0].label} be?` : 'Read it through for anything that looks unusual',
            'Write a short cover note to send with it'] },
      ] });
    queueMicrotask(() => openArtifact(a));
  };

  /* ── Open in Word: the template as it stands, filled where it is filled, as a file Word opens ── */
  const toWord = () => mxTplWord(t, vals);


  /* the tip sits on the canvas above the sheet, not in the document (19 Nov) */
  const docScroll = h('div', { class: 'mx-tpl-doc' }, hint, sheet);
  /* the editor's own toolbar over the template, while it is being kept */
  const docCol = use || ro || typeof tplDesk !== 'function' ? docScroll
    : tplDesk({ t, sheet, docBody, block, keep, store, read, chip, paint: () => { paintChips(); paintFields(); paintProg(); } }, docScroll);
  mxPaginate(sheet, docBody);
  /* a draft started from a request goes back to that request */
  const from = use && MX.templates.from?.tpl === t.id ? MX.templates.from : null;
  const back = use
    ? h('button', { class: 'mx-back', type: 'button', onclick: () => from ? (MX.templates.open = null, mxOpen('intake', from.id)) : mxOpen('templates', t.id) },
        h('span', { class: 'mx-back-ar', html: PB_SVG.chev }), from ? from.id : t.name || 'Untitled template')
    : h('button', { class: 'mx-back', type: 'button', onclick: () => { mxClose('templates'); go('templates'); } },
        h('span', { class: 'mx-back-ar', html: PB_SVG.chev }), 'Templates');
  const word = h('button', { class: 'btn mx-word', type: 'button', onclick: toWord },
    h('img', { src: 'assets/brand/word.svg', alt: '', 'aria-hidden': 'true' }), 'Open in Word');
  /* how a blank is written in the document (16 Nov): one tile per kind of bracket, the chosen one marked.
     The field list shows the same brackets, so the two always agree. */
  const blankCur = () => mxBlankKey(t);
  sheet.dataset.blank = blankCur();
  /* 17 Nov: one dropdown, the chosen brackets and their name on the button; the menu lists the five */
  const bkGlyph = (v) => h('span', { class: 'mx-bk-g' }, v.l + ' ' + v.r);
  const blankBtn = use || ro ? null : h('button', { class: 'mx-bk-dd', type: 'button', 'aria-haspopup': 'true', 'aria-label': 'Placeholder Style',
    onclick: (e) => { e.stopPropagation();
      pbWaysMenu(blankBtn, 'tpl-blank-' + t.id, Object.entries(MX_BLANK).map(([k, v]) => ({ key: k, name: v.label, on: k === blankCur(), icon: () => bkGlyph(v) })),
        (k) => { if (k === blankCur()) return; t.blank = k; keep(); sheet.dataset.blank = k; paintChips(); paintBlank(); paintFields();
          tplLog(t, { ev: 'field', what: `changed placeholders to ${MX_BLANK[k].label.toLowerCase()}` }); },
        { small: true });
      /* the menu lines up under the dropdown, the same width */
      if (openMenu?.dataset.for === 'tpl-blank-' + t.id) { const r = blankBtn.getBoundingClientRect(); openMenu.style.width = r.width + 'px'; openMenu.style.left = r.left + 'px';
        /* from the footer it opens upward */
        openMenu.style.top = Math.max(12, r.top - openMenu.offsetHeight - 6) + 'px'; } } });
  const paintBlank = () => { const v = MX_BLANK[blankCur()]; paintHint();
    blankBtn?.replaceChildren(bkGlyph(v), h('span', { class: 'mx-bk-n' }, v.label), h('span', { class: 'mx-bk-chev', html: PB_SVG.chev })); };
  paintBlank();
  /* the field list folds away, as a playbook's clause list does (16 Nov) */
  const showSide = (on) => {
    MX.templates.sideHidden = !on;
    const pg = sheet.closest('.mx-tpl');
    pg?.classList.toggle('is-side-hidden', !on);
    if (pg) pg.querySelector('.mx-tpl-side').inert = !on;
  };
  const hideBtn = use ? null : h('button', { class: 'pbv-icon', type: 'button', 'aria-label': 'Hide the field list',
    'data-tip': 'Hide Field List', html: PBV_PANEL, onclick: () => showSide(false) });
  const showBtn = use ? null : h('button', { class: 'pbv-icon mx-show-side', type: 'button', 'aria-label': 'Show the field list',
    'data-tip': 'Show Field List', html: PBV_PANEL, onclick: () => showSide(true) });
  const sideHead = h('div', { class: 'mx-tpl-side-head' },
    h('span', { class: 'mx-tpl-side-t' }, h('span', { class: 'pbv-cap' }, use ? 'Fill in' : 'Fields'), use ? prog : null),
    h('span', { class: 'pb-grow' }), hideBtn);
  const hidden = !use && MX.templates.sideHidden ? ' is-side-hidden' : '';
  /* the field style sits in a footer at the bottom of the fields list (17 Nov) */
  const blankRow = blankBtn ? h('div', { class: 'mx-blank-row' }, h('span', { class: 'mx-blank-lab' }, 'Placeholder Style'), blankBtn) : null;
  if (pane) {
    /* the side's three tabs (19 Nov): Fields as it was, the template's Details, and its Activity.
       An older version shows the template's own details and trail, reading only. */
    const rec = opt.tpl || t;
    let sideTab = MX.templates.sideTab || 'fields';
    const aside = h('aside', { class: 'mx-tpl-side has-tabs', inert: !!hidden });
    /* words only (19 Nov), with how many where a number means something: fields, and things that happened */
    const counts = { fields: h('span', { class: 'tpl-tab-n' }), activity: h('span', { class: 'tpl-tab-n' }) };
    const paintCounts = () => { counts.fields.textContent = t.fields.length; counts.activity.textContent = tplTrail(rec).length; };
    paintCount = paintCounts; TPL.paintTabCounts = () => { if (counts.fields.isConnected) paintCounts(); };
    const tabBtn = (k, label) => h('button', { class: 'tpl-tab', type: 'button', role: 'tab', 'data-k': k, 'aria-selected': String(k === sideTab),
      onclick: () => { sideTab = MX.templates.sideTab = k; paintSide(); } }, h('span', {}, label), counts[k] || null);
    /* three looks for the same three tabs, to choose between (19 Nov): T flips them on any template */
    const tabsEl = h('div', { class: 'tpl-tabs', 'data-style': tplTabsStyle() },
      h('div', { class: 'tpl-seg', role: 'tablist' }, tabBtn('fields', 'Fields'), tabBtn('details', 'Details'), tabBtn('activity', 'Activity')));
    /* the list's fold button lives in the header now (19 Nov), beside the way back, so the tabs have the side's width */
    const paintSide = () => {
      for (const b of tabsEl.querySelectorAll('.tpl-tab')) b.setAttribute('aria-selected', String(b.dataset.k === sideTab));
      aside.replaceChildren(tabsEl, ...(sideTab === 'details' ? [h('div', { class: 'tpl-side-scroll' }, tplDetails(rec, { ro, onChange: () => opt.onEdit?.() }))]
        : sideTab === 'activity' ? [h('div', { class: 'tpl-side-scroll' }, tplActivity(rec))]
        : [fieldsEl, blankRow].filter(Boolean)));
    };
    paintSide(); paintCounts();
    const page = h('div', { class: 'mx-tpl is-pane has-head-toggle' + (ro ? ' is-ro' : '') + hidden }, aside,
      h('div', { class: 'mx-tpl-main' }, showBtn, docCol, rail));
    paintStrip();
    page.__sideShown = () => !page.classList.contains('is-side-hidden');
    page.__toggleSide = () => showSide(!page.__sideShown());
    /* the fold handle on the side's edge (19 Nov): a small round button that shows when the side or its edge is
       hovered, ‹ to fold the side away; folded, it waits at the canvas's left edge, › to bring it back. It rides
       the edge as the side is dragged wider or narrower. */
    const knob = h('button', { class: 'tpl-knob', type: 'button' });
    const paintKnob = () => {
      const on = page.__sideShown();
      knob.dataset.tip = on ? 'Hide Side Panel' : 'Show Side Panel';
      knob.setAttribute('aria-label', knob.dataset.tip);
      knob.innerHTML = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
        + (on ? '<path d="M9.5 4 5.5 8l4 4"/>' : '<path d="M6.5 4l4 4-4 4"/>') + '</svg>';
    };
    /* one side at a time (19 Nov): bringing the fields back closes the comments, and opening the comments folds the fields */
    page.__setSide = (on) => { showSide(on); paintKnob(); };
    knob.onclick = () => { page.__toggleSide(); paintKnob(); if (page.__sideShown() && page.__cmts?.on()) page.__cmts.show(false, { keepSide: true }); };
    paintKnob();
    page.append(knob);
    if (TPL_SHEET_BAR) { tplSheetBar(page); page.classList.add('has-sbar'); }
    tplSideResize(page);
    paintFields(); paintChips(); paintProg();
    return page;
  }

  /* ── the sheet's bar, as a playbook's (19 Nov): what it holds and how many, search, and one plus ──
     Fields and its count; the glass searches the wording (`/` opens it, Enter walks the matches);
     the plus adds a field where the caret was, or a new section. No fold-all: a template has nothing to fold. */
  function tplSheetBar(page) {
    const count = h('span', { class: 'pbv-count' });
    paintCount = () => { count.textContent = t.fields.length; };
    const hits = { list: [], cur: -1 };
    const findCt = h('span', { class: 'pbv-find-ct', 'aria-live': 'polite' });
    const paintHits = () => {
      CSS.highlights?.delete('pbv-find'); CSS.highlights?.delete('tpl-find-cur');
      const q = qIn.value.trim().toLowerCase();
      hits.list = [];
      if (q) {
        const walk = document.createTreeWalker(docBody, NodeFilter.SHOW_TEXT);
        for (let n; (n = walk.nextNode());) {
          const low = n.data.toLowerCase();
          for (let i = 0, at; (at = low.indexOf(q, i)) >= 0; i = at + q.length) {
            const r = new Range(); r.setStart(n, at); r.setEnd(n, at + q.length); hits.list.push(r);
          }
        }
        if (hits.list.length && window.Highlight) CSS.highlights.set('pbv-find', new Highlight(...hits.list));
      }
      if (hits.cur >= hits.list.length) hits.cur = -1;
      if (hits.cur >= 0 && window.Highlight) CSS.highlights.set('tpl-find-cur', new Highlight(hits.list[hits.cur]));
      const n = hits.list.length;
      findCt.textContent = !q ? '' : !n ? 'No matches' : hits.cur >= 0 ? `${hits.cur + 1} of ${n}` : `${n} ${n === 1 ? 'match' : 'matches'}`;
      find.classList.toggle('has-q', !!q);
    };
    const stepHit = (d) => {
      const n = hits.list.length; if (!n) return;
      hits.cur = (hits.cur + d + n) % n; paintHits();
      const r = hits.list[hits.cur].getBoundingClientRect(), box = docScroll.getBoundingClientRect();
      if (r.top < box.top + 80 || r.bottom > box.bottom - 40) docScroll.scrollBy({ top: r.top - box.top - box.height / 3, behavior: 'smooth' });
    };
    const closeFind = () => { qIn.value = ''; hits.cur = -1; paintHits(); find.classList.remove('is-open'); qIn.blur(); };
    const qIn = h('input', { type: 'search', placeholder: 'Search the template', 'aria-label': 'Search the template',
      oninput: () => { hits.cur = -1; paintHits(); },
      onkeydown: (e) => {
        if (e.key === 'Escape') { e.stopPropagation(); closeFind(); }
        if (e.key === 'Enter') { e.preventDefault(); stepHit(e.shiftKey ? -1 : 1); }
      },
      onblur: () => { if (!qIn.value) find.classList.remove('is-open'); } });
    const find = h('div', { class: 'pb-find pbv-find' },
      h('button', { class: 'pb-find-btn', type: 'button', 'aria-label': 'Search the template', 'data-tip': 'Search Template  ( / )',
        html: PB_SVG.search, onclick: () => { find.classList.add('is-open'); qIn.focus(); } }),
      qIn, findCt,
      h('button', { class: 'pbv-find-x', type: 'button', 'aria-label': 'Clear search', 'data-tip': 'Clear Search', html: PBV_X,
        onmousedown: (e) => e.preventDefault(),
        onclick: () => { qIn.value = ''; hits.cur = -1; paintHits(); qIn.focus(); } }));
    /* typing in the document moves the words under the marks, so they are found again */
    let rehit = 0;
    docBody.addEventListener('input', () => { if (!qIn.value) return; clearTimeout(rehit); rehit = setTimeout(paintHits, 120); });
    const add = ro ? null : h('button', { class: 'pbv-add', type: 'button', 'aria-label': 'Add', 'data-tip': 'Add Field or Section',
      'aria-haspopup': 'menu', 'aria-expanded': 'false',
      onmousedown: (e) => e.preventDefault(),         // the caret stays where the field is to go
      onclick: (e) => { e.stopPropagation(); pbWaysMenu(e.currentTarget, 'tpl-add', [
        { key: 'field', name: 'Add New Field', icon: () => bkGlyph(MX_BLANK[blankCur()]) },
        { key: 'section', name: 'Add New Section', icon: () => h('span', { html: PBV_ADD_SECTION }) },
      ], (k) => k === 'field' ? addField() : addSection(), { keyboard: e.detail === 0, small: true }); } },
      icon('plus', 'ico ico-14'));
    const bar = h('div', { class: 'pbv-bar mx-tpl-sbar' },
      h('span', { class: 'pbv-bar-t' }, 'Fields'), count, h('span', { class: 'pb-grow' }), find, add);
    sheet.prepend(bar);
    docScroll.addEventListener('scroll', () => bar.classList.toggle('is-stuck', docScroll.scrollTop > 24), { passive: true });
    /* `/` anywhere (but not while typing) starts a search, while this template is on screen */
    const slash = (e) => {
      if (!page.isConnected) return removeEventListener('keydown', slash);
      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.target.closest?.('input, textarea, [contenteditable="plaintext-only"], [contenteditable="true"]')) return;
      e.preventDefault(); find.classList.add('is-open'); qIn.focus();
    };
    addEventListener('keydown', slash);
  }
  /* a new section: a heading and an empty paragraph after the one the caret was in, or at the end */
  function addSection() {
    const at = last && sheet.contains(last.startContainer) ? (last.startContainer.nodeType === 1 ? last.startContainer : last.startContainer.parentElement)?.closest('[data-block]') : null;
    const hb = { h: '' }, pb2 = { p: '' };
    const i = at?.__b ? t.body.indexOf(at.__b) + 1 : t.body.length;
    t.body.splice(i, 0, hb, pb2); keep();
    const he = block(hb), pe = block(pb2);
    if (at) at.after(he, pe); else docBody.append(he, pe);
    he.scrollIntoView({ block: 'center', behavior: 'smooth' }); he.focus({ preventScroll: true });
  }

  /* ── the field list's edge can be dragged, as a playbook's clause list can (19 Nov) ──
     Wider for long field names, narrower to give the document room; kept for next time. */
  function tplSideResize(page) {
    const W = { min: 220, max: 460, base: 335 };
    const setW = (w) => {
      const v = Math.round(Math.max(W.min, Math.min(W.max, w)));
      page.style.setProperty('--tpl-side-w', v + 'px'); handle.setAttribute('aria-valuenow', String(v));
      return v;
    };
    const handle = h('div', { class: 'pbv-resize mx-tpl-resize', role: 'separator', tabindex: '0',
      'aria-orientation': 'vertical', 'aria-label': 'Resize the field list',
      'aria-valuemin': String(W.min), 'aria-valuemax': String(W.max),
      title: 'Drag to resize · double-click to reset',
      ondblclick: () => { state.tplSideW = setW(W.base); save(); },
      onkeydown: (e) => {
        const step = e.key === 'ArrowLeft' ? -16 : e.key === 'ArrowRight' ? 16 : 0;
        if (!step) return;
        e.preventDefault(); state.tplSideW = setW((state.tplSideW || W.base) + step); save();
      },
      onpointerdown: (e) => {
        if (e.button !== 0) return;
        e.preventDefault();
        const x0 = e.clientX, w0 = page.querySelector('.mx-tpl-side').getBoundingClientRect().width;
        let w = w0;
        page.classList.add('is-resizing');
        const move = (ev) => { w = setW(w0 + ev.clientX - x0); };
        const up = () => {
          removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up);
          page.classList.remove('is-resizing'); state.tplSideW = w; save();
        };
        addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
      } });
    setW(state.tplSideW || W.base);
    page.append(handle);
  }
  const page = h('div', { class: 'mx-tpl' + (use ? ' is-use' : '') + hidden },
    h('aside', { class: 'mx-tpl-side', inert: !!hidden }, back,
      use ? fillAsk() : null,
      sideHead,
      fieldsEl,
      blankRow),
    h('div', { class: 'mx-tpl-main' },
      h('div', { class: 'mx-tpl-bar' }, showBtn,
        use
          ? h('span', { class: 'mx-tpl-kind' }, h('span', { class: 'mx-tpl-new' }, `New ${t.name || 'document'}`),
              h('span', { class: 'mx-dot' }, 'from the template'))
          /* the status · type · version · used line is off (19 Nov): the list already says all four */
          : null,
        h('span', { class: 'pb-grow' }),
        !use && t.status === 'draft' ? h('button', { class: 'btn', type: 'button',
          onclick: () => { t.status = 'live'; t.updated = mxNow(); save(); go('templates'); pbToast(`“${t.name || 'Untitled template'}” is published`); } }, 'Publish') : null,
        word,
        use
          ? h('button', { class: 'btn btn--primary', type: 'button', onclick: draft }, 'Create Draft')
          : h('button', { class: 'btn btn--primary', type: 'button', onclick: () => mxOpen('templates', t.id + '/use') }, 'Use Template')),
      docCol));
  paintFields(); paintChips(); paintProg();
  if (!t.name && !use) setTimeout(() => title.focus({ preventScroll: true }), 80);
  return page;
}

/* what the trace says it read, for the steps these modules add */
SOURCES.template = { label: 'the template', verb: 'Used',
  icon: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8.5 8h7M8.5 12h3.5M14 12h1.5M8.5 16h2M12.5 16h3"/>' };
SOURCES.request = { label: 'the request', verb: 'Read',
  icon: '<path d="M4 13.5 6 5h12l2 8.5V18a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18z"/><path d="M4 13.5h4.5l1 2h5l1-2H20"/>' };
SOURCES.project = { label: 'the project', verb: 'Read',
  icon: '<path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2.2h7a2 2 0 0 1 2 2v7.8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/>' };
