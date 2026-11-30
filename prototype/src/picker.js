/* ------------------------------------------------------------------
   Where a file comes from.

   Five of the seven ways into the composer are not the operating
   system's picker: SharePoint, Google Drive, OneDrive, Dropbox and
   our own repository all answer with their own window. Each one is
   drawn the way that service draws it — its mark, its words for
   things ("My Drive", "Shared libraries"), its own folders — because
   the moment someone is looking for a file they are navigating from
   memory, and the memory is of that service, not of us.

   What they have in common is everything after the choosing: the
   same shape of window, the same search, the same multiple select,
   the same count in the footer. So one window takes a source and a
   tree, and the differences stay where they belong — in the words.

   openFilePicker(source, onAdd) puts it up. onAdd is handed an array of
   { name, meta, source }, one per file ticked.

   Nothing here uploads anything. The trees are sample data, like
   everything else in the prototype, except the repository, which
   reads the vault's own rows so that what you attach is a document
   this company actually holds.
------------------------------------------------------------------ */

/* The marks, simplified to their geometry and kept in their own
   colours — a grey outline of a brand is harder to recognise than no
   mark at all, and recognising it is the whole job. */
const PK_MARKS = {
  sharepoint: '<svg viewBox="0 0 24 24" aria-hidden="true">'
    + '<circle cx="9.3" cy="7.1" r="4.6" fill="#036C70"/>'
    + '<circle cx="15.1" cy="12.1" r="4.9" fill="#1A9BA1"/>'
    + '<circle cx="10.2" cy="17.6" r="3.9" fill="#37C6D0"/>'
    + '<path d="M4.2 8.4h7.2v9.9H4.2z" fill="#000" opacity=".12"/>'
    + '<rect x="1.6" y="7.4" width="9.6" height="9.6" rx="1.2" fill="#03787C"/>'
    + '<path d="M8.6 10.3a2.4 2.4 0 0 0-3.4.3c-.5.9.2 1.6 1.1 1.9 1 .4 1.9.9 1.6 1.9-.3.9-1.7 1.2-2.9.5" '
    + 'fill="none" stroke="#fff" stroke-width="1.05" stroke-linecap="round"/></svg>',
  gdrive: '<svg viewBox="0 0 24 24" aria-hidden="true">'
    + '<path d="M8.6 2.8h6.8l6.4 11.1h-6.8z" fill="#FFCF63"/>'
    + '<path d="M2.2 13.9L5.6 8l6.8 11.8H5.6z" fill="#11A861"/>'
    + '<path d="M8.6 2.8L2.2 13.9h6.8L12.4 8z" fill="#4688F1"/>'
    + '<path d="M12.4 19.8h9l-3.4-5.9h-9z" fill="#4688F1" opacity="0"/>'
    + '<path d="M5.6 19.8h12.4l3.4-5.9H9z" fill="#3C7DE0"/></svg>',
  onedrive: '<svg viewBox="0 0 24 24" aria-hidden="true">'
    + '<path d="M7.9 8.4a4.6 4.6 0 0 1 8.4-1.3 3.7 3.7 0 0 1 4.3 2.6 3.3 3.3 0 0 1-.9 6.5H7.2A4.2 4.2 0 0 1 7.9 8.4z" fill="#0364B8"/>'
    + '<path d="M7.2 16.2h11.5a3.3 3.3 0 0 0 2.6-5.3 10 10 0 0 0-6.6 1.1 9 9 0 0 0-5.4-1.4 4.2 4.2 0 0 0-2.1 5.6z" fill="#28A8EA"/></svg>',
  /* the places a document gets posted rather than sent */
  slack: '<svg viewBox="0 0 24 24" aria-hidden="true">'
    + '<rect x="9.4" y="2.6" width="4.1" height="11.4" rx="2" fill="#36C5F0"/>'
    + '<rect x="2.6" y="9.9" width="11.4" height="4.1" rx="2" fill="#2EB67D"/>'
    + '<rect x="10.5" y="10" width="4.1" height="11.4" rx="2" fill="#ECB22E"/>'
    + '<rect x="10" y="10" width="11.4" height="4.1" rx="2" fill="#E01E5A"/></svg>',
  teams: '<svg viewBox="0 0 24 24" aria-hidden="true">'
    + '<rect x="2.4" y="5.4" width="13" height="13.2" rx="2" fill="#5059C9"/>'
    + '<path d="M4.6 8.6h8.6v1.7H10v6.1H7.8v-6.1H4.6z" fill="#fff"/>'
    + '<circle cx="18.4" cy="7.4" r="2.6" fill="#7B83EB"/>'
    + '<path d="M15.6 11.2h5.8v5.2a2.9 2.9 0 0 1-2.9 2.9h0a2.9 2.9 0 0 1-2.9-2.9z" fill="#7B83EB"/></svg>',
  /* mail, for a document that arrives as an attachment */
  outlook: '<svg viewBox="0 0 24 24" aria-hidden="true">'
    + '<rect x="9.6" y="4.6" width="12" height="14.8" rx="1.1" fill="#0F6CBD"/>'
    + '<path d="M9.6 8.2h12v1.1l-6 3.8-6-3.8z" fill="#fff" opacity=".85"/>'
    + '<rect x="1.6" y="3.2" width="11.4" height="17.6" rx="1.6" fill="#0A5AA8"/>'
    + '<ellipse cx="7.3" cy="12" rx="3.1" ry="3.8" fill="none" stroke="#fff" stroke-width="1.5"/></svg>',
  dropbox: '<svg viewBox="0 0 24 24" aria-hidden="true">'
    + '<path d="M6.6 3.4L1.6 6.9l5 3.5 5.4-3.5zM17.4 3.4l5 3.5-5 3.5L12 6.9zM1.6 13.9l5-3.5 5.4 3.5-5.4 3.5zM22.4 13.9l-5-3.5-5.4 3.5 5.4 3.5z" fill="#0061FE"/>'
    + '<path d="M6.8 18.6l5.2-3.4 5.2 3.4-5.2 2.9z" fill="#0061FE" opacity=".85"/></svg>',
  repository: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#0E5B45" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'
    + '<path d="M3.8 9.7L12 5.1l8.2 4.6"/><path d="M6.5 11.4v5.9M10.2 11.4v5.9M13.8 11.4v5.9M17.5 11.4v5.9"/>'
    + '<path d="M4.2 19.4h15.6"/></svg>',
};

/* Each service's own words. `home` is what it calls the place you
   land, and the rails are the places it offers down the side. */
const PK_SOURCES = {
  sharepoint: {
    name: 'SharePoint',
    rails: ['Legal', 'Commercial', 'Recent', 'Followed'],
    tree: {
      Legal: [
        { f: 'Contracts' }, { f: 'Templates' }, { f: 'Board' },
        { n: 'Master Services Agreement v7.docx', t: 'docx', w: '2.1 MB', d: '12 Nov 2026', by: 'Priya Raman' },
        { n: 'TechNova renewal pack.pdf', t: 'pdf', w: '860 KB', d: '9 Nov 2026', by: 'Roger Bennett' },
        { n: 'Signature matrix 2026.xlsx', t: 'xlsx', w: '112 KB', d: '2 Nov 2026', by: 'Dan Okafor' },
      ],
      Commercial: [
        { n: 'Pricing schedule Q4.xlsx', t: 'xlsx', w: '240 KB', d: '21 Oct 2026', by: 'Mei Lin' },
        { n: 'Orion order form.pdf', t: 'pdf', w: '410 KB', d: '18 Oct 2026', by: 'Priya Raman' },
      ],
      Recent: [
        { n: 'Apex mNDA (counter).docx', t: 'docx', w: '96 KB', d: 'Yesterday', by: 'You' },
        { n: 'Nordic Grid DPA.pdf', t: 'pdf', w: '1.4 MB', d: 'Yesterday', by: 'Mei Lin' },
      ],
      Followed: [{ n: 'Legal playbook index.docx', t: 'docx', w: '78 KB', d: '4 Nov 2026', by: 'Roger Bennett' }],
    },
  },
  gdrive: {
    name: 'Google Drive',
    rails: ['My Drive', 'Shared with me', 'Recent', 'Starred'],
    tree: {
      'My Drive': [
        { f: 'Legal' }, { f: 'Deals 2026' },
        { n: 'NDA tracker.gsheet', t: 'xlsx', w: '—', d: '14 Nov 2026', by: 'me' },
        { n: 'Counsel notes.gdoc', t: 'docx', w: '—', d: '11 Nov 2026', by: 'me' },
      ],
      'Shared with me': [
        { n: 'Birch Labs mutual NDA.pdf', t: 'pdf', w: '320 KB', d: '13 Nov 2026', by: 'legal@birchlabs.com' },
        { n: 'Helvetia Re MSA redline.docx', t: 'docx', w: '1.1 MB', d: '7 Nov 2026', by: 'r.keller@helvetia-re.ch' },
      ],
      Recent: [{ n: 'Birch Labs mutual NDA.pdf', t: 'pdf', w: '320 KB', d: '13 Nov 2026', by: 'legal@birchlabs.com' }],
      Starred: [{ n: 'Clause bank.gdoc', t: 'docx', w: '—', d: '30 Oct 2026', by: 'me' }],
    },
  },
  onedrive: {
    name: 'OneDrive',
    rails: ['My files', 'Recent', 'Shared', 'Recycle bin'],
    tree: {
      'My files': [
        { f: 'Documents' }, { f: 'Desktop' },
        { n: 'Quanta MSA markup.docx', t: 'docx', w: '780 KB', d: '15 Nov 2026', by: 'You' },
        { n: 'Renewal calendar.xlsx', t: 'xlsx', w: '64 KB', d: '5 Nov 2026', by: 'You' },
      ],
      Recent: [{ n: 'Quanta MSA markup.docx', t: 'docx', w: '780 KB', d: '15 Nov 2026', by: 'You' }],
      Shared: [{ n: 'Falcon one-way NDA.pdf', t: 'pdf', w: '210 KB', d: '1 Nov 2026', by: 'Dan Okafor' }],
      'Recycle bin': [],
    },
  },
  dropbox: {
    name: 'Dropbox',
    rails: ['All files', 'Recent', 'Shared', 'File requests'],
    tree: {
      'All files': [
        { f: 'Signed' }, { f: 'In flight' },
        { n: 'Kestrel supplier agreement (signed).pdf', t: 'pdf', w: '2.8 MB', d: '30 Sep 2026', by: 'You' },
      ],
      Recent: [{ n: 'Kestrel supplier agreement (signed).pdf', t: 'pdf', w: '2.8 MB', d: '30 Sep 2026', by: 'You' }],
      Shared: [{ n: 'Meridian office lease.pdf', t: 'pdf', w: '4.2 MB', d: '12 Aug 2026', by: 'facilities@' }],
      'File requests': [],
    },
  },
};

/* The repository is ours, so it is the only one whose rows are real:
   the vault's own documents, read straight off the seed the rest of
   the app uses. Its columns are the ones the vault screen shows —
   counterparty and type, not size and owner. */
function pkRepoRows() {
  const rows = (typeof RP_ROWS !== 'undefined' && Array.isArray(RP_ROWS)) ? RP_ROWS : [];
  return rows.filter(r => !r[10]).map(r => ({
    n: r[1], t: r[2], w: r[4], d: r[3], by: r[5] ? r[5].split('-')[0] : '',
  }));
}

/* the kind of document, said in a word and in a small coloured mark */
const PK_FILE_IC = {
  pdf:  { c: '#B4483C', s: 'PDF', n: 'PDF' },
  docx: { c: '#3A6AA8', s: 'DOC', n: 'Document' },
  doc:  { c: '#3A6AA8', s: 'DOC', n: 'Document' },
  gdoc: { c: '#3A6AA8', s: 'DOC', n: 'Document' },
  xlsx: { c: '#1F6E46', s: 'XLS', n: 'Spreadsheet' },
  gsheet: { c: '#1F6E46', s: 'XLS', n: 'Spreadsheet' },
  pptx: { c: '#C0624A', s: 'PPT', n: 'Presentation' },
};
const pkKind = (t) => PK_FILE_IC[t] || { c: '#6B6862', s: (t || 'file').slice(0, 3).toUpperCase(), n: 'File' };
/* The kind of thing, in the same grey as everything else that is not
   the name. Coloured badges down the right-hand edge turned a list of
   documents into a bar chart of file formats, which is not the thing
   anyone is reading the list for. */
const pkFileMark = (t) => `<span class="pk-ft">${pkKind(t).s}</span>`;

const PK_FOLDER_IC = '<svg class="pk-fic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" '
  + 'stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 7.5A2.5 2.5 0 0 1 6 5h3.4a2 2 0 0 1 1.6.8l1 '
  + '1.35a2 2 0 0 0 1.6.8H18a2.5 2.5 0 0 1 2.5 2.5V18a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18z"/></svg>';
const PK_X_IC = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" '
  + 'stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
const PK_FIND_IC = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" '
  + 'stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>';

/* the shell both windows sit in: the scrim, the card, Escape, and the
   click outside. Everything else is what the two of them disagree on. */
function pkShell(cls, inner) {
  /* ── one window at a time ────────────────────────────────────
     Pressing the button twice opened a second window on top of the
     first, and closing the one you could see left the other over
     the app: a dim nobody can get past, which reads as the app
     having stopped. A picker that is already open is the picker
     you asked for, so the old one goes before the new one opens. */
  for (const old of document.querySelectorAll('.pk-dim')) old.remove();
  const dim = document.createElement('div');
  dim.className = 'pk-dim';
  dim.innerHTML = `<div class="pk-card ${cls}" role="dialog" aria-modal="true">${inner}</div>`;
  document.body.append(dim);
  const api = {
    dim,
    close() { dim.remove(); document.removeEventListener('keydown', api.key, true); },
    key: null,
  };
  dim.addEventListener('click', (e) => { if (e.target === dim) api.close(); });
  return api;
}

/* ── the four services ────────────────────────────────────────────
   Each one answers in its own window, drawn the way that service
   draws it: its mark, its words for its places, its account line.
   Someone looking for a file is navigating from memory, and the
   memory is of SharePoint or of Drive, not of us. */
function pkServiceWindow(source, onAdd) {
  const S = PK_SOURCES[source];
  let at = S.rails[0];
  let q = '';
  const chosen = new Map();

  const ui = pkShell('pk-svc', `
    <header class="pk-head">
      <span class="pk-mark">${PK_MARKS[source]}</span>
      <span class="pk-titles">
        <span class="pk-title">${S.name}</span>
        <span class="pk-sub">Signed in as roger.bennett@clavia.co</span>
      </span>
      <button type="button" class="pk-x" aria-label="Close">${PK_X_IC}</button>
    </header>
    <div class="pk-find">${PK_FIND_IC}
      <input type="search" class="pk-q" placeholder="Search ${S.name}" aria-label="Search ${S.name}">
    </div>
    <div class="pk-body">
      <nav class="pk-rail" aria-label="Places">${S.rails.map((r, i) =>
        `<button type="button" data-r="${r}" class="${i ? '' : 'on'}">${r}</button>`).join('')}</nav>
      <div class="pk-list" role="listbox" aria-multiselectable="true"></div>
    </div>
    <footer class="pk-foot">
      <span class="pk-count">Nothing selected</span>
      <span class="pk-acts">
        <button type="button" class="pk-cancel">Cancel</button>
        <button type="button" class="pk-add" disabled>Add</button>
      </span>
    </footer>`);

  const dim = ui.dim;
  const list = dim.querySelector('.pk-list');
  const count = dim.querySelector('.pk-count');
  const addBt = dim.querySelector('.pk-add');
  const qEl = dim.querySelector('.pk-q');

  const rows = () => {
    const all = S.tree[at] || [];
    if (!q) return all;
    const needle = q.toLowerCase();
    return all.filter(r => (r.n || r.f || '').toLowerCase().includes(needle));
  };

  function paint() {
    const rs = rows();
    if (!rs.length) {
      list.innerHTML = `<p class="pk-empty">${q ? 'Nothing here matches “' + q + '”.' : 'This folder is empty.'}</p>`;
      return;
    }
    list.innerHTML = rs.map((r, i) => r.f
      ? `<button type="button" class="pk-row pk-folder" data-f="${r.f}">
           ${PK_FOLDER_IC}<span class="pk-n">${r.f}</span><span class="pk-m">Folder</span></button>`
      : `<button type="button" role="option" data-i="${i}"
                 aria-selected="${chosen.has(r.n) ? 'true' : 'false'}"
                 class="pk-row${chosen.has(r.n) ? ' on' : ''}">
           <span class="pk-box${chosen.has(r.n) ? ' tick' : ''}" aria-hidden="true"></span>
           ${pkFileMark(r.t)}
           <span class="pk-n">${r.n}</span>
           <span class="pk-m">${[r.d, r.w].filter(Boolean).join(' · ')}</span>
         </button>`).join('');

    list.querySelectorAll('[data-f]').forEach(b => b.addEventListener('click', () => {
      at = b.dataset.f;
      if (!S.tree[at]) S.tree[at] = [];
      if (!S.rails.includes(at)) S.rails = [...S.rails, at];
      dim.querySelector('.pk-rail').innerHTML = S.rails.map(r =>
        `<button type="button" data-r="${r}" class="${r === at ? 'on' : ''}">${r}</button>`).join('');
      wireRail();
      paint();
    }));
    list.querySelectorAll('[data-i]').forEach(b => b.addEventListener('click', () => {
      const r = rs[+b.dataset.i];
      if (chosen.has(r.n)) chosen.delete(r.n);
      else chosen.set(r.n, { name: r.n, meta: [r.d, r.w].filter(Boolean).join(' · '), source });
      redraw(); tally();
    }));
  }

  function tally() {
    const n = chosen.size;
    count.textContent = n ? n + (n === 1 ? ' file selected' : ' files selected') : 'Nothing selected';
    addBt.disabled = !n;
    addBt.textContent = n > 1 ? 'Add ' + n + ' files' : 'Add';
  }

  function wireRail() {
    dim.querySelectorAll('.pk-rail button').forEach(b => b.addEventListener('click', () => {
      at = b.dataset.r; q = ''; qEl.value = '';
      dim.querySelectorAll('.pk-rail button').forEach(x => x.classList.toggle('on', x === b));
      paint();
    }));
  }

  ui.key = (e) => { if (e.key === 'Escape') { e.stopPropagation(); ui.close(); } };
  document.addEventListener('keydown', ui.key, true);
  dim.querySelector('.pk-x').addEventListener('click', ui.close);
  dim.querySelector('.pk-cancel').addEventListener('click', ui.close);
  qEl.addEventListener('input', () => { q = qEl.value.trim(); paint(); });
  addBt.addEventListener('click', () => { const got = [...chosen.values()]; ui.close(); onAdd(got); });

  wireRail(); paint(); tally();
  qEl.focus({ preventScroll: true });
}

/* ── the repository ───────────────────────────────────────────────
   Ours, so it is not anybody's product: it is the assistant's own way
   of finding a document. Search at the top where the hand lands, the
   filters under it, and the documents under those. The arrow keys,
   Enter and Escape all work; nothing on screen says so, because a row
   of key caps along the bottom is read once and then becomes
   furniture.
------------------------------------------------------------------ */

function pkRepoWindow(onAdd) {
  let q = '';
  let cur = 0;
  const chosen = new Map();

  const ui = pkShell('pk-repo', `
    <div class="pk-find">${PK_FIND_IC}
      <input type="search" class="pk-q" placeholder="Search the repository or paste a link" aria-label="Search the repository">
      <button type="button" class="pk-x" aria-label="Close">${PK_X_IC}</button>
    </div>
    <nav class="pk-bar" aria-label="Filters"></nav>
    <div class="pk-list" role="listbox" aria-multiselectable="true"></div>
    <footer class="pk-foot">
      <span class="pk-acts">
        <button type="button" class="pk-cancel">Cancel</button>
        <button type="button" class="pk-add" disabled>Add to chat</button>
      </span>
    </footer>`);

  const dim = ui.dim;
  const list = dim.querySelector('.pk-list');
  const addBt = dim.querySelector('.pk-add');
  const qEl = dim.querySelector('.pk-q');
  const barEl = dim.querySelector('.pk-bar');

  /* ── the tabs ─────────────────────────────────────────────
     All is a sample: a few of the counterparties you have been in
     lately, then a few of the kinds of paper, each under its own
     name. The two tabs beside it open the whole of one or the other,
     every counterparty or every type, still grouped. The same
     document can stand under both a counterparty and a type, which
     is what those two words are — two ways of asking for the same
     shelf, not two halves of it. */
  const ALL_GROUPS = 3;          // how many names All shows per tab
  const ALL_PER_GROUP = 3;       // and how many documents under each
  let TAB = null;                // null = All, else 'party' | 'type'

  const FACETS = [
    { key: 'party', label: 'Counterparty', of: (r) => r.d },
    { key: 'type', label: 'Type', of: (r) => r.w },
  ];

  /* the values of one facet, most-seen first, each with its rows */
  function shelves(key) {
    const f = FACETS.find(x => x.key === key);
    const m = new Map();
    for (const r of pkRepoRows()) {
      const v = f.of(r);
      if (!v) continue;
      if (!m.has(v)) m.set(v, []);
      m.get(v).push(r);
    }
    return [...m.entries()].map(([v, rs]) => ({ v, rs }))
      .sort((a, b) => b.rs.length - a.rs.length || a.v.localeCompare(b.v));
  }

  const bar = {
    paint() {
      const total = pkRepoRows().length;
      barEl.setAttribute('role', 'tablist');
      barEl.innerHTML = [{ key: null, label: 'All', n: total },
        ...FACETS.map(f => ({ key: f.key, label: f.label, n: shelves(f.key).length }))]
        .map(t => {
          const on = t.key === TAB;
          return `<button type="button" role="tab" aria-selected="${on}" `
            + `class="pk-tabb${on ? ' on' : ''}" data-t="${t.key || ''}">`
            + `${t.label}<span class="pk-alln">${t.n}</span></button>`;
        }).join('');
      barEl.querySelectorAll('[data-t]').forEach(b => b.addEventListener('click', (e) => {
        e.stopPropagation(); TAB = b.dataset.t || null; cur = 0; redraw();
      }));
    },
    shut() {},
  };

  /* what the list shows, as [{ head, rows }] */
  function groups() {
    if (q) {
      const needle = q.toLowerCase();
      const hit = pkRepoRows()
        .filter(r => (r.n + ' ' + r.d + ' ' + r.w).toLowerCase().includes(needle));
      return hit.length ? [{ head: null, rows: hit }] : [];
    }
    if (TAB) return shelves(TAB).map(g => ({ head: g.v, rows: g.rs }));
    return FACETS.flatMap(f => shelves(f.key).slice(0, ALL_GROUPS)
      .map(g => ({ head: g.v, rows: g.rs.slice(0, ALL_PER_GROUP) })));
  }
  /* the flat run of them, which is what the arrow keys walk */
  function rows() { return groups().flatMap(g => g.rows); }

  function redraw() { bar.paint(); paint(); }

  function paint() {
    const gs = groups();
    const rs = rows();
    cur = Math.max(0, Math.min(cur, rs.length - 1));
    if (!rs.length) {
      list.innerHTML = `<p class="pk-empty">${q
        ? 'Nothing in the repository matches “' + q + '”.'
        : 'Nothing in the repository yet.'}</p>`;
      return;
    }
    let i = -1;
    /* the whole shelf in one press. The box is on the left, in the
       same column as the documents' own, and it carries a dash
       rather than a tick: a dash says "these, as a group", where a
       tick would read as one more document. */
    const headBox = (g, gi) => {
      const on = g.rows.filter(r => chosen.has(r.n)).length;
      return `<button type="button" class="pk-ghead" data-g="${gi}" `
        + `aria-pressed="${on === g.rows.length}" `
        + `aria-label="Select everything under ${g.head || 'Results'}">`
        + `<span class="pk-box${on ? ' dash' : ''}" aria-hidden="true"></span>`
        + `<span class="pk-grp">${g.head || 'Results'}`
        + `<span class="pk-grpn">${g.rows.length}</span></span></button>`;
    };
    list.innerHTML = gs.map((g, gi) => headBox(g, gi)
      + g.rows.map((r) => {
        i += 1;
        return `<button type="button" role="option" data-i="${i}"
                 aria-selected="${chosen.has(r.n) ? 'true' : 'false'}"
                 class="pk-row${chosen.has(r.n) ? ' on' : ''}${i === cur ? ' at' : ''}">
           <span class="pk-box${chosen.has(r.n) ? ' tick' : ''}" aria-hidden="true"></span>
           <span class="pk-n">${r.n}</span>
           ${pkFileMark(r.t)}
         </button>`;
      }).join('')).join('');
    list.querySelectorAll('[data-i]').forEach(b => b.addEventListener('click', () => {
      cur = +b.dataset.i; pick(rows()[cur]); paint();
    }));
    /* press it once and the shelf is in; press it again and it is
       out, which is the only behaviour that makes a press undoable */
    list.querySelectorAll('[data-g]').forEach(b => b.addEventListener('click', (e) => {
      e.stopPropagation();
      const g = gs[+b.dataset.g];
      const all = g.rows.every(r => chosen.has(r.n));
      for (const r of g.rows) { if (all) chosen.delete(r.n); else take(r); }
      tally(); paint();
    }));
    list.querySelector('.at')?.scrollIntoView({ block: 'nearest' });
  }

  const take = (r) => chosen.set(r.n,
    { name: r.n, meta: [r.d, r.w].filter(Boolean).join(' · '), source: 'repository' });

  function tally() {
    const n = chosen.size;
    addBt.disabled = !n;
    addBt.textContent = n > 1 ? 'Add ' + n + ' to chat' : 'Add to chat';
  }

  function pick(r) {
    if (!r) return;
    if (chosen.has(r.n)) chosen.delete(r.n); else take(r);
    tally();
  }

  ui.key = (e) => {
    if (e.key === 'Escape') { e.stopPropagation(); return ui.close(); }
    const rs = rows();
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!rs.length) return;
      cur = (cur + (e.key === 'ArrowDown' ? 1 : -1) + rs.length) % rs.length;
      paint();
    } else if (e.key === 'Enter') {
      e.preventDefault(); pick(rs[cur]); paint();
    }
  };
  document.addEventListener('keydown', ui.key, true);
  dim.querySelector('.pk-x').addEventListener('click', ui.close);
  dim.querySelector('.pk-cancel').addEventListener('click', ui.close);
  dim.addEventListener('click', () => bar.shut());
  qEl.addEventListener('input', () => { q = qEl.value.trim(); cur = 0; paint(); });
  addBt.addEventListener('click', () => { const got = [...chosen.values()]; ui.close(); onAdd(got); });

  redraw();
  qEl.focus({ preventScroll: true });
}

function openFilePicker(source, onAdd) {
  if (source === 'repository') return pkRepoWindow(onAdd);
  if (PK_SOURCES[source]) return pkServiceWindow(source, onAdd);
}

/* The one window we must not draw ourselves: the operating system's
   own picker, which every person on this laptop already knows. */
function pickLocalFiles(folder, onAdd) {
  const inp = document.createElement('input');
  inp.type = 'file';
  inp.multiple = true;
  inp.style.display = 'none';
  if (folder) { inp.webkitdirectory = true; inp.directory = true; }
  document.body.append(inp);
  inp.addEventListener('change', () => {
    const files = [...inp.files].map(f => ({
      name: f.name,
      meta: f.size > 1048576 ? (f.size / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(f.size / 1024)) + ' KB',
      source: folder ? 'folder' : 'device',
    }));
    inp.remove();
    if (files.length) onAdd(files);
  }, { once: true });
  inp.click();
}

/* ------------------------------------------------------------------
   Sources — what the answer may draw on.

   A file is a thing you hand over for this one question. A source is
   standing permission: the playbook it measures against, the
   templates it drafts from, the review tables and the documents it
   may read, the skills and agents it may call, the projects whose
   papers belong together. That is a property of the conversation
   rather than of a message, which is why it is chosen at the top of
   the chat and not from the composer's bar.

   Everything here is the person's own work, read off the same seeds
   the rest of the app shows. Nothing is invented for this list.
------------------------------------------------------------------ */

/* `i` is the mark the kind wears on the shelf: eleven words across
   the top was a sentence to read before you could start looking, and
   the list underneath says what each one is anyway. */
const PK_SRC_KINDS = [
  { k: 'web', label: 'Web', c: '#3A6AA8', s: 'WEB',
    i: '<circle cx="12" cy="12" r="8.4"/><path d="M3.6 12h16.8"/><path d="M12 3.6c2.4 2.7 2.4 14.1 0 16.8M12 3.6c-2.4 2.7-2.4 14.1 0 16.8"/>' },
  { k: 'playbook', label: 'Playbooks', c: '#0E5B45', s: 'PB',
    i: '<path d="M12 6.6C10.4 5.3 8.2 4.7 5 4.8v12.6c3.2-.1 5.4.5 7 1.8 1.6-1.3 3.8-1.9 7-1.8V4.8c-3.2-.1-5.4.5-7 1.8z"/><path d="M12 6.6v12.6"/>' },
  { k: 'template', label: 'Templates', c: '#A19164', s: 'TPL',
    i: '<path d="M6.5 3.6h7.3l4.2 4.2v12.6H6.5z"/><path d="M13.6 3.6v4.4h4.4"/><path d="M9 12.6h6M9 16h4"/>' },
  { k: 'review', label: 'Review tables', c: '#B4483C', s: 'RVW',
    i: '<rect x="3.8" y="4.6" width="16.4" height="14.8" rx="2"/><path d="M3.8 9.4h16.4M9.6 9.4v10M3.8 14.4h16.4"/>' },
  { k: 'doc', label: 'Documents', c: '#3A6AA8', s: 'DOC',
    i: '<path d="M6.5 3.6h7.3l4.2 4.2v12.6H6.5z"/><path d="M13.6 3.6v4.4h4.4"/>' },
  { k: 'deck', label: 'Presentations', c: '#C0624A', s: 'PPT',
    i: '<rect x="3.6" y="4.8" width="16.8" height="11.4" rx="2"/><path d="M12 16.2v3.4M8.6 19.6h6.8"/>' },
  { k: 'sheet', label: 'Sheets', c: '#1F6E46', s: 'XLS',
    i: '<rect x="4" y="4.6" width="16" height="14.8" rx="2"/><path d="M4 9.6h16M9.4 9.6v9.8M14.8 9.6v9.8"/>' },
  { k: 'app', label: 'Apps', c: '#8D75A8', s: 'APP',
    i: '<rect x="4" y="4" width="7" height="7" rx="1.8"/><rect x="13" y="4" width="7" height="7" rx="1.8"/><rect x="4" y="13" width="7" height="7" rx="1.8"/><rect x="13" y="13" width="7" height="7" rx="1.8"/>' },
  { k: 'skill', label: 'Skills', c: '#6B6862', s: 'SKL',
    i: '<rect x="4.2" y="4.2" width="15.6" height="15.6" rx="2.4"/><path d="M8 9.6h8M8 14h5"/>' },
  { k: 'agent', label: 'Agents', c: '#8D75A8', s: 'AGT',
    i: '<path d="M12 4.2c.6 4.3 3.3 7 7.6 7.6-4.3.6-7 3.3-7.6 7.6-.6-4.3-3.3-7-7.6-7.6 4.3-.6 7-3.3 7.6-7.6z"/>' },
  { k: 'project', label: 'Projects', c: '#847347', s: 'PRJ',
    i: '<path d="M3.8 7.4A2.4 2.4 0 0 1 6.2 5h3.3a2 2 0 0 1 1.6.8l1 1.3a2 2 0 0 0 1.6.8h4.1a2.4 2.4 0 0 1 2.4 2.4v7.3a2.4 2.4 0 0 1-2.4 2.4H6.2a2.4 2.4 0 0 1-2.4-2.4z"/>' },
];
for (const k of PK_SRC_KINDS) k.one = k.label === 'Web' ? 'Web' : k.label.replace(/s$/, '');
const pkSrcKind = (k) => PK_SRC_KINDS.find(x => x.k === k) || PK_SRC_KINDS[0];

/* one row per thing the person has, from the seeds the app itself
   reads — so a playbook they write tomorrow is in this list tomorrow */
function pkSourceRows() {
  const out = [];
  const add = (k, n, m) => { if (n) out.push({ k, n, m: m || '' }); };
  const has = (x) => typeof x !== 'undefined' && x;

  add('web', 'Web search', 'The open web, cited');
  add('web', 'Deep research', 'Slower, and it reads around the question');

  if (has(typeof PLAYBOOK_SEED !== 'undefined' && PLAYBOOK_SEED)) {
    PLAYBOOK_SEED.filter(b => b.status !== 'archived')
      .forEach(b => add('playbook', b.name, 'v' + (b.version || 1) + ' · ' + b.status));
  }
  if (has(typeof MX_SEED !== 'undefined' && MX_SEED)) {
    (MX_SEED.templates || []).forEach(t => add('template', t.name, t.kind));
    (MX_SEED.projects || []).forEach(p => add('project', p.name, p.kind || 'Project'));
  }
  if (has(typeof JV_REVIEWS !== 'undefined' && JV_REVIEWS)) {
    Object.values(JV_REVIEWS).forEach(r => add('review', r.name, r.playbook && r.playbook.name));
  }
  if (has(typeof ARTIFACTS !== 'undefined' && ARTIFACTS)) {
    const map = { doc: 'doc', deck: 'deck', sheet: 'sheet', app: 'app' };
    Object.values(ARTIFACTS).forEach(a => { if (map[a.kind]) add(map[a.kind], a.name, a.sub || ''); });
  }
  if (has(typeof SK_SEED !== 'undefined' && SK_SEED)) {
    (Array.isArray(SK_SEED) ? SK_SEED : (SK_SEED.skills || []))
      .filter(s => !s.status || s.status === 'live')
      .forEach(s => add('skill', s.name, s.area || ''));
  }
  if (has(typeof LEGAL_AGENTS !== 'undefined' && LEGAL_AGENTS)) {
    LEGAL_AGENTS.forEach(a => add('agent', a.name || a.label, a.about || a.area || ''));
  }
  return out;
}

/* what this conversation is reading, by name */
let PK_SRC_ON = [];

function openSourcePicker(onDone, startKinds) {
  let all = pkSourceRows();
  let q = '';
  let cur = 0;
  const chosen = new Map(PK_SRC_ON.map(s => [s.n, s]));

  const ui = pkShell('pk-repo pk-src', `
    <div class="pk-find">${PK_FIND_IC}
      <input type="search" class="pk-q" placeholder="Search your playbooks, templates and documents" aria-label="Search sources">
      <button type="button" class="pk-x" aria-label="Close">${PK_X_IC}</button>
    </div>
    <nav class="pk-bar" aria-label="Filters"></nav>
    <div class="pk-list" role="listbox" aria-multiselectable="true"></div>
    <footer class="pk-foot">
      <span class="pk-acts">
        <button type="button" class="pk-cancel">Cancel</button>
        <button type="button" class="pk-add">Use these</button>
      </span>
    </footer>`);

  const dim = ui.dim;
  const list = dim.querySelector('.pk-list');
  const addBt = dim.querySelector('.pk-add');
  const qEl = dim.querySelector('.pk-q');
  const barEl = dim.querySelector('.pk-bar');

  /* ── the shelves ───────────────────────────────────────────
     Named the way people name them, and shown as themselves rather
     than hidden behind the word "Kind": a row that reads Playbooks,
     Templates, Artifacts tells you what is in the window before you
     press anything. The four artifact kinds are one shelf, because
     nobody asks for a presentation or a sheet — they ask what
     artifacts there are. */
  const GROUPS = [
    { label: 'Web', ks: ['web'] },
    { label: 'Playbooks', ks: ['playbook'] },
    { label: 'Templates', ks: ['template'] },
    { label: 'Review tables', ks: ['review'] },
    { label: 'Artifacts', ks: ['doc', 'deck', 'sheet', 'app'] },
  ].map(g => ({ ...g, n: all.filter(r => g.ks.includes(r.k)).length }))
    .filter(g => g.n);
  /* skills, agents and projects are reached by their own doors, not
     by this one: what the window offers is what it can read */
  const KS = new Set(GROUPS.flatMap(g => g.ks));
  all = all.filter(r => KS.has(r.k));
  for (const g of GROUPS) g.n = all.filter(r => g.ks.includes(r.k)).length;
  const groupOf = (r) => GROUPS.find(g => g.ks.includes(r.k)) || GROUPS[0];

  /* Tabs, not filters: one shelf at a time, and All is the first of
     them. Nobody wants Playbooks and Review tables at once — they
     want to be looking at one shelf, or at everything — and a tab
     says which one you are on without a count of how many ticks
     are up. */
  let TAB = (Array.isArray(startKinds) ? startKinds : [])
    .find(l => GROUPS.some(g => g.label === l)) || null;

  const bar = {
    any: () => !!TAB,
    shut: () => {},
    paint() {
      const tabs = [{ label: null, name: 'All', n: all.length },
        ...GROUPS.map(g => ({ label: g.label, name: g.label, n: g.n }))];
      barEl.setAttribute('role', 'tablist');
      barEl.innerHTML = tabs.map(t => {
        const on = t.label === TAB;
        return `<button type="button" role="tab" aria-selected="${on}" `
          + `class="pk-tabb${on ? ' on' : ''}" data-t="${t.label === null ? '' : t.label}">`
          + `${t.name}<span class="pk-alln">${t.n}</span></button>`;
      }).join('');
      barEl.querySelectorAll('[data-t]').forEach(b => b.addEventListener('click', (e) => {
        e.stopPropagation();
        TAB = b.dataset.t || null;
        cur = 0; redraw();
      }));
    },
  };

  /* All is a sample, not an inventory, and it is laid out the way the
     @ menu lays out the same things: each shelf under its own name, a
     few of each, every row wearing its kind's mark. Press a shelf and
     you get all of it; the search looks through everything either way. */
  const ALL_PER_KIND = 3;
  const grouped = () => !q;

  function rows() {
    const needle = q.toLowerCase();
    const match = (r) => !q || (r.n + ' ' + r.m).toLowerCase().includes(needle);
    if (q) return all.filter(match);
    const show = GROUPS.filter(g => !TAB || g.label === TAB);
    const out = [];
    for (const g of show) {
      const of = all.filter(r => g.ks.includes(r.k));
      out.push(...(TAB || g.label === 'Web' ? of : of.slice(0, ALL_PER_KIND)));
    }
    return out;
  }
  function redraw() { bar.paint(); paint(); }

  function paint() {
    const rs = rows();
    cur = Math.max(0, Math.min(cur, rs.length - 1));
    if (!rs.length) {
      list.innerHTML = `<p class="pk-empty">Nothing here matches \u201c${q}\u201d.</p>`;
      return;
    }
    const byKind = grouped();
    /* with a heading over every shelf, a count line on top of them
       would be a second heading saying less */
    let out = byKind ? ''
      : `<p class="pk-sec">Results<span class="pk-secn">${rs.length}</span></p>`;
    let last = null;
    out += rs.map((r, i) => {
      const K = pkSrcKind(r.k);
      const g = groupOf(r).label;
      /* on a tab, the tab is the heading */
      const hd = byKind && !TAB && g !== last ? `<p class="pk-grp">${g}</p>` : '';
      if (byKind) last = g;
      const mark = byKind
        ? `<svg class="pk-km" viewBox="0 0 24 24" fill="none" stroke="currentColor" `
          + `stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${K.i || ''}</svg>`
        : '';
      return hd + `<button type="button" role="option" data-i="${i}"
                 aria-selected="${chosen.has(r.n) ? 'true' : 'false'}"
                 class="pk-row${chosen.has(r.n) ? ' on' : ''}${i === cur ? ' at' : ''}">
           <span class="pk-box${chosen.has(r.n) ? ' tick' : ''}" aria-hidden="true"></span>
           ${mark}<span class="pk-n">${r.n}</span>
           ${byKind ? '' : `<span class="pk-ft">${K.one}</span>`}
         </button>`;
    }).join('');
    list.innerHTML = out;
    list.querySelectorAll('[data-i]').forEach(b => b.addEventListener('click', () => {
      cur = +b.dataset.i; pick(rows()[cur]); paint();
    }));
    list.querySelector('.at')?.scrollIntoView({ block: 'nearest' });
  }

  function pick(r) {
    if (!r) return;
    if (chosen.has(r.n)) chosen.delete(r.n); else chosen.set(r.n, r);
    tally();
  }
  function tally() {
    const n = chosen.size;
    addBt.textContent = n ? (n === 1 ? 'Use 1 source' : 'Use ' + n + ' sources') : 'Use none';
  }

  ui.key = (e) => {
    if (e.key === 'Escape') { e.stopPropagation(); return ui.close(); }
    const rs = rows();
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!rs.length) return;
      cur = (cur + (e.key === 'ArrowDown' ? 1 : -1) + rs.length) % rs.length;
      paint();
    } else if (e.key === 'Enter') { e.preventDefault(); pick(rs[cur]); paint(); }
  };
  document.addEventListener('keydown', ui.key, true);
  dim.querySelector('.pk-x').addEventListener('click', ui.close);
  dim.querySelector('.pk-cancel').addEventListener('click', ui.close);
  dim.addEventListener('click', () => bar.shut());
  qEl.addEventListener('input', () => { q = qEl.value.trim(); cur = 0; paint(); });
  addBt.addEventListener('click', () => {
    PK_SRC_ON = [...chosen.values()];
    ui.close();
    if (typeof onDone === 'function') onDone(PK_SRC_ON);
  });

  redraw(); tally();
  qEl.focus({ preventScroll: true });
}

/* the control itself, so the view that wants it only has to place it */
function pkSourcesButton() {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'src-btn';
  b.setAttribute('aria-haspopup', 'dialog');
  const paint = () => {
    const n = PK_SRC_ON.length;
    b.classList.toggle('on', !!n);
    b.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" '
      + 'stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'
      + '<path d="M3.8 9.7L12 5.1l8.2 4.6"/>'
      + '<path d="M6.5 11.4v5.9M10.2 11.4v5.9M13.8 11.4v5.9M17.5 11.4v5.9"/>'
      + '<path d="M4.2 19.4h15.6"/></svg><span>Sources</span>'
      + (n ? '<span class="src-n">' + n + '</span>' : '');
  };
  b.addEventListener('click', (e) => {
    e.stopPropagation();
    openSourcePicker((on) => {
      paint();
      if (typeof toast === 'function') {
        toast(on.length
          ? (on.length === 1 ? 'Reading ' + on[0].n + '.' : 'Reading ' + on.length + ' sources.')
          : 'Sources cleared.');
      }
    });
  });
  paint();
  return b;
}
