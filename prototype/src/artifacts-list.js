/* ==================================================================
   Artifacts · everything the main chat has made, in one place.

   The same page as Playbooks and Templates: tabs (All, Yours, Shared with
   you), a Type filter, search, and the list or the covers. Each one opens
   full screen; its row says what can be done with it: open it, go back to
   the conversation it came from, rename it, export it, delete it.
   Nothing here makes a new kind of thing: it reads the artifacts the chat
   has already made (ARTIFACTS) and the ones shared with this person (LIBRARY).
   ================================================================== */

const ART_HIDDEN = new Set(['playbook', 'template', 'skill']);   // these live in their own module
const ART = { pinned: new Set(), shares: {}, list: { tab: 'all', find: '', sort: { key: 'updated', dir: -1 }, view: 'grid', filters: {} }, gone: new Set(), names: {}, seen: {} };

/* what is on the page: the seeded library entries, then whatever else the chat has made this session */
function artItems() {
  const items = [], used = new Set();
  LIBRARY.forEach((e, i) => {
    const a = ARTIFACTS[e.id]; if (!a) return;
    const key = e.id + '#' + i; used.add(e.id);
    items.push({ key, id: e.id, a, owner: e.owner, by: e.by === 'You' ? USER.name : e.by, shared: e.shared || 0, when: e.when, order: LIBRARY.length - i, name: ART.names[key] || e.as || a.name });
  });
  Object.values(ARTIFACTS).forEach(a => {
    if (used.has(a.id) || ART_HIDDEN.has(a.kind) || !(a.name || a.d?.name)) return;
    const key = a.id + '#chat'; ART.seen[key] ||= Date.now();
    items.push({ key, id: a.id, a, owner: 'me', by: USER.name, shared: 0, when: new Date(ART.seen[key]).toISOString(), order: 1e6 + ART.seen[key] / 1e9, name: ART.names[key] || a.name || a.d?.name });
  });
  return items.filter(x => !ART.gone.has(x.key) && !x.a.deleted);
}

const ART_PIN_IC = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M14.900 2.900a1.300 1.300 0 0 1 1.800 0l4.400 4.400a1.300 1.300 0 0 1 0 1.800l-.9.900a1.300 1.300 0 0 1-1.300.3l-1.600-.5-3.300 3.300.7 3.300a1.300 1.300 0 0 1-.4 1.200l-.7.700a1.300 1.300 0 0 1-1.800 0l-2.800-2.800-5.300 5.300a.9.900 0 1 1-1.300-1.300l5.300-5.300-2.800-2.800a1.300 1.300 0 0 1 0-1.800l.7-.7a1.300 1.300 0 0 1 1.200-.4l3.300.7 3.300-3.300-.5-1.600a1.300 1.300 0 0 1 .3-1.300z"/></svg>';
const artLink = (x) => location.origin + location.pathname + '#artifact/' + x.id;
const artKind = (a) => KIND_LABEL[a.kind] || 'Artifact';
const artWhen = (x) => /^\d{4}-/.test(x.when) ? pbWhen(x.when) : x.when;
const artSession = (x) => (typeof SESSIONS !== 'undefined' ? SESSIONS : []).find(s => s.artifact === x.id || (s.messages || []).some(m => m.artifact === x.id));
const artOpen = (x) => { openArtifact(x.a, { full: true }); if (typeof setArtifactHash === 'function') setArtifactHash(x.a); };

/* the cover: what the thing looks like, small, on the same page behind the page the playbooks have */
function artCover(x) {
  let inner;
  try { inner = ['deck', 'sheet', 'doc', 'mail', 'app'].includes(x.a.kind) ? previewEl(x.a) : null; } catch (_) { inner = null; }
  return h('span', { class: 'pb-cover art-cover', 'aria-hidden': 'true' },
    h('span', { class: 'pb-cover-back' }),
    inner ? h('span', { class: 'art-prev' }, inner)
      : h('span', { class: 'pb-sheet' }, h('span', { class: 'pb-sheet-t' }, x.name), h('span', { class: 'pb-sheet-d' }, artKind(x.a))));
}

/* a small name box, since the table has no place to type into */
function artRename(x, done) {
  const dim = h('div', { class: 'pb-dim', onclick: (e) => { if (e.target === dim) close(); } });
  const input = h('input', { class: 'art-rn', type: 'text', value: x.name, 'aria-label': 'Name',
    onkeydown: (e) => { if (e.key === 'Enter') go_(); if (e.key === 'Escape') close(); } });
  const close = () => dim.remove();
  const go_ = () => { const v = input.value.trim(); if (v) { ART.names[x.key] = v; x.a.name = x.a.kind === 'skill' ? x.a.name : v; } close(); done(); };
  dim.append(h('div', { class: 'pb-confirm', role: 'dialog', 'aria-label': 'Rename' },
    h('h2', { class: 'pb-confirm-t' }, 'Rename'), input,
    h('div', { class: 'pb-confirm-f' }, h('button', { class: 'pb-btn', type: 'button', onclick: close }, 'Cancel'), h('button', { class: 'pb-btn pb-btn--primary', type: 'button', onclick: go_ }, 'Save'))));
  document.body.append(dim); input.focus(); input.select();
}

/* what can be made new: its mark (a file in its own colour), its word, and what the chat asks once it is picked */
const artFile = (c1, c2, glyph) => `<svg class="ic" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true"><path d="M8 3h11l7 7v17a2.5 2.5 0 0 1-2.500 2.500H8A2.500 2.500 0 0 1 5.500 27V5.500A2.500 2.500 0 0 1 8 3z" fill="${c1}"/><path d="M19 3l7 7h-4.500A2.500 2.500 0 0 1 19 7.500z" fill="${c2}"/>${glyph}</svg>`;
const ART_NEW = [
  { k: 'doc',   label: 'Document',     ask: 'What should the document say?',   mark: artFile('#1F4FB5', '#6E98E8', '<rect x="9.500" y="13" width="13" height="3" rx=".8" fill="#fff"/><rect x="9.500" y="18" width="13" height="2.600" rx=".8" fill="#9DB9F2"/><rect x="9.500" y="22.500" width="8" height="2.600" rx=".8" fill="#9DB9F2"/>') },
  { k: 'deck',  label: 'Presentation', ask: 'What is the presentation about?', mark: artFile('#E4502A', '#F59A7C', '<rect x="9.500" y="13" width="13" height="9.500" rx="1.500" fill="#fff"/><rect x="11.500" y="15.500" width="9" height="2.200" rx=".8" fill="#E4502A"/>') },
  { k: 'sheet', label: 'Spreadsheet',  ask: 'What should the spreadsheet hold?', mark: artFile('#2F8C45', '#7CC98E', '<rect x="9.500" y="13" width="6" height="5" rx="1" fill="#fff"/><rect x="16.500" y="13" width="6" height="5" rx="1" fill="#B7E2C1"/><rect x="9.500" y="19.500" width="6" height="5" rx="1" fill="#B7E2C1"/><rect x="16.500" y="19.500" width="6" height="5" rx="1" fill="#fff"/>') },
  { k: 'app',   label: 'Application',  ask: 'What should the application do?', mark: artFile('#5B3E8E', '#9A82C8', '<rect x="9.500" y="13" width="5.500" height="5.500" rx="1.200" fill="#fff"/><rect x="16.500" y="13" width="5.500" height="5.500" rx="1.200" fill="#C9BCE6"/><rect x="9.500" y="20" width="5.500" height="5.500" rx="1.200" fill="#C9BCE6"/><rect x="16.500" y="20" width="5.500" height="5.500" rx="1.200" fill="#fff"/>') },
  { k: 'image', label: 'Image',        ask: 'What should the image show?',     mark: artFile('#F08A33', '#F8BE86', '<circle cx="12.500" cy="16" r="2" fill="#fff"/><path d="M8.500 25.500l5-5.500 3.500 3.500 2.500-2.500 4 4.500z" fill="#8A3B12"/>') },
  { k: 'pdf',   label: 'PDF',          ask: 'What should the PDF contain?',    mark: artFile('#B8232B', '#E57B80', '<path d="M10 20c2-6 4-6 5 0s3 2 6-1" fill="none" stroke="#fff" stroke-width="1.800" stroke-linecap="round"/><rect x="10" y="24" width="12" height="2" rx=".8" fill="#fff"/>') },
  { k: 'mail',  label: 'Email',        ask: 'Who is the email to, and what is it about?', mark: artFile('#F2B01E', '#F9D57A', '<path d="M9.500 14a1.500 1.500 0 0 1 1.500-1.500h10a1.500 1.500 0 0 1 1.500 1.500v8a1.500 1.500 0 0 1-1.500 1.500H11A1.500 1.500 0 0 1 9.500 22z" fill="#fff"/><path d="M10 14.500l6 4.500 6-4.500" fill="none" stroke="#C98A0C" stroke-width="1.600" stroke-linecap="round" stroke-linejoin="round"/>') },
];
/* the cards under "Make something new": a soft, layered mark for each kind, a lighter page tucked behind a gradient one (the New artifact menu keeps the flat marks above) */
const artTile = (id, back, c1, c2, glyph) => `<svg class="ic art-tile" viewBox="0 0 48 48" width="46" height="46" aria-hidden="true"><defs><linearGradient id="at-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect x="6" y="9" width="26" height="32" rx="6" transform="rotate(-9 19 25)" fill="${back}"/><rect x="12" y="7" width="28" height="34" rx="6.500" fill="url(#at-${id})"/>${glyph}</svg>`;
const ART_TILE = {
  doc:   artTile('doc',   '#BCCBFA', '#86A2F7', '#5476E8', '<rect x="17" y="15" width="18" height="3" rx="1.500" fill="#fff"/><rect x="17" y="21.500" width="18" height="2.500" rx="1.250" fill="#fff" opacity=".7"/><rect x="17" y="27" width="12" height="2.500" rx="1.250" fill="#fff" opacity=".7"/>'),
  deck:  artTile('deck',  '#F9C9B6', '#F7A07B', '#EA6B45', '<rect x="17" y="26" width="4.500" height="9" rx="1.200" fill="#fff" opacity=".7"/><rect x="23.500" y="20" width="4.500" height="15" rx="1.200" fill="#fff"/><rect x="30" y="14" width="4.500" height="21" rx="1.200" fill="#fff" opacity=".85"/>'),
  sheet: artTile('sheet', '#BFE6D0', '#6BC795', '#36A06D', '<rect x="17" y="14" width="18" height="18" rx="2.500" fill="#fff" opacity=".92"/><path d="M26 14v18M17 23h18" stroke="#43AE7A" stroke-width="1.500"/>'),
  app:   artTile('app',   '#D3C8F6', '#A18BEC', '#7357D8', '<rect x="16.500" y="14" width="19" height="16" rx="3" fill="#fff" opacity=".92"/><path d="M20 19l3.500 3-3.500 3" fill="none" stroke="#7357D8" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"/><rect x="25.500" y="25" width="6" height="1.800" rx=".9" fill="#7357D8"/>'),
  image: artTile('image', '#FAE0AC', '#F8C867', '#EE9F2E', '<circle cx="21" cy="17.500" r="3" fill="#fff"/><path d="M15.500 33l7-8.500 4.500 5 3-3.500 5.500 7z" fill="#fff" opacity=".92"/>'),
  pdf:   artTile('pdf',   '#F6C3C7', '#F0848B', '#DB4C57', '<rect x="17" y="14" width="18" height="13" rx="2.500" fill="#fff" opacity=".93"/><path d="M19.500 23c1.800-5.500 3.600-5.500 4.500 0s2.700 1.800 5.400-.9" fill="none" stroke="#DB4C57" stroke-width="1.800" stroke-linecap="round"/><rect x="17" y="30.500" width="12" height="2.500" rx="1.250" fill="#fff" opacity=".7"/>'),
  mail:  artTile('mail',  '#C2E4EB', '#74C8D9', '#3FA6BC', '<rect x="16.500" y="15" width="19" height="14" rx="2.800" fill="#fff" opacity=".93"/><path d="M17.500 17l8.500 6.500 8.500-6.500" fill="none" stroke="#3FA6BC" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/>'),
};
/* Every kind wears its own mark, taken from the approved screens (one set, so
   nothing is half drawn and half real). They are the artifact's own vectors,
   saved into assets/brand as art-<kind>.svg. */
const ART_TILE_BRAND = { doc: 'art-doc', deck: 'art-deck', sheet: 'art-sheet', app: 'art-app', image: 'art-image', pdf: 'art-pdf', mail: 'art-mail' };
const artTileMark = (k) => ART_TILE_BRAND[k]
  ? `<img class="art-new-br" src="assets/brand/${ART_TILE_BRAND[k]}.svg" alt="" aria-hidden="true">`
  : ART_TILE[k];

/* picking one asks the chat for it: a pill, "Create document", in the message box of a new chat */
const artMake = (t) => mxAsk([{ kind: 'create', label: 'Create ' + t.label.toLowerCase(), hint: t.ask, mark: t.mark }]);

function artCopy(text) {
  const done = () => pbToast('Link copied');
  if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).then(done, done); else done();
}

/* who can open it: the people it is shared with, and whether anyone at the company can */
function artShare(x) {
  const S = ART.shares[x.key] ||= { people: [{ name: x.by, role: 'Owner' }], general: 'Restricted' };
  const dim = h('div', { class: 'pb-dim', onclick: (e) => { if (e.target === dim) close(); } });
  const close = () => dim.remove();
  const body = h('div', { class: 'art-sh' });
  const roleBtn = (p) => h('button', { class: 'art-sh-role', type: 'button', disabled: p.role === 'Owner', onclick: (e) => { e.stopPropagation();
    menu(e.currentTarget, [{ label: 'Viewer', run: () => { p.role = 'Viewer'; paint(); } }, { label: 'Editor', run: () => { p.role = 'Editor'; paint(); } }, { rule: true },
      { label: 'Remove', danger: true, run: () => { S.people.splice(S.people.indexOf(p), 1); paint(); } }]); } }, p.role);
  const input = h('input', { class: 'art-rn', type: 'text', placeholder: 'Add people by name or email', 'aria-label': 'Add people',
    onkeydown: (e) => { if (e.key === 'Enter' && input.value.trim()) { S.people.push({ name: input.value.trim(), role: 'Viewer' }); input.value = ''; paint(); } } });
  const paint = () => body.replaceChildren(input,
    h('div', { class: 'art-sh-l' }, 'People with access'),
    ...S.people.map(p => h('div', { class: 'art-sh-p' }, faceEl(p.name, 'pb-av'), h('span', { class: 'art-sh-n' }, p.name), roleBtn(p))),
    h('div', { class: 'art-sh-l' }, 'General access'),
    h('button', { class: 'art-sh-gen', type: 'button', onclick: (e) => { e.stopPropagation();
      menu(e.currentTarget, ['Restricted', 'Anyone at the company can view'].map(g => ({ label: g, tick: S.general === g, run: () => { S.general = g; paint(); } }))); } }, S.general));
  paint();
  dim.append(h('div', { class: 'pb-confirm art-share', role: 'dialog', 'aria-label': 'Share' },
    h('h2', { class: 'pb-confirm-t' }, `Share “${x.name}”`), body,
    h('div', { class: 'pb-confirm-f' }, h('button', { class: 'pb-btn', type: 'button', onclick: () => artCopy(artLink(x)) }, 'Copy link'),
      h('button', { class: 'pb-btn pb-btn--primary', type: 'button', onclick: close }, 'Done'))));
  document.body.append(dim);
}

/* ── one menu for an artifact, wherever it is listed ──────────
   The Artifacts page and the card in a chat are two sightings of the
   same thing, so the actions on them are the same five: the link,
   who can open it, whether it is pinned, a copy of it, and getting
   rid of it. Written once here, and the chat card asks for it by
   artifact (artifacts.js). `after` is what repaints whatever drew
   the menu. */
function artMenuFor(x, after) {
  const a = x.a;
  const done = () => after?.();
  return [
    { label: 'Copy link', icon: 'copy', run: () => artCopy(artLink(x)) },
    { label: 'Share', icon: 'share', run: () => artShare(x) },
    { label: ART.pinned.has(x.key) ? 'Unpin' : 'Pin', icon: 'pin', run: () => {
      ART.pinned.has(x.key) ? ART.pinned.delete(x.key) : ART.pinned.add(x.key); done();
      pbToast(ART.pinned.has(x.key) ? `Pinned \u201c${x.name}\u201d` : `Unpinned \u201c${x.name}\u201d`); } },
    a.versions && !['skill', 'playbook', 'template'].includes(a.kind)
      ? { label: 'Clone', icon: 'files', run: () => {
          const c = typeof cloneArtifact === 'function' && cloneArtifact(a);
          if (c) { openArtifact(c); pbToast(`Cloned as \u201c${c.name}\u201d`); } } }
      : null,
    { rule: true },
    { label: 'Delete', icon: 'trash', danger: true, run: () => {
      ART.gone.add(x.key); a.deleted = true; done();
      pbToast(`Deleted \u201c${x.name}\u201d`, { label: 'Undo', run: () => {
        ART.gone.delete(x.key); a.deleted = false; done(); } }); } },
  ].filter(Boolean);
}

/* the list row for an artifact, or one made up for something the chat
   has only just produced */
function artItemOf(a) {
  if (typeof a === 'string') a = ARTIFACTS[a];
  if (!a) return null;
  const found = artItems().find(x => x.id === a.id);
  return found || { key: a.id + '#chat', id: a.id, a, owner: 'me',
    by: USER.name, name: a.name || a.d?.name || 'Untitled' };
}

function artifactsListView() {
  let t;
  const menuFor = (x, row) => artMenuFor(x, () => t.paint());
  const menuWas = (x, row) => {
    const ses = artSession(x), cfg = typeof EXPORT === 'object' && EXPORT[x.a.kind];
    return [
      { label: 'Copy link', icon: 'copy', run: () => artCopy(artLink(x)) },
      { label: 'Share', icon: 'share', run: () => artShare(x) },
      { label: ART.pinned.has(x.key) ? 'Unpin' : 'Pin', icon: 'pin', run: () => { ART.pinned.has(x.key) ? ART.pinned.delete(x.key) : ART.pinned.add(x.key); t.paint();
        pbToast(ART.pinned.has(x.key) ? `Pinned “${x.name}”` : `Unpinned “${x.name}”`); } },
      { rule: true },
      { label: 'Delete', icon: 'trash', danger: true, run: () => {
        ART.gone.add(x.key); t.paint();
        pbToast(`Deleted “${x.name}”`, { label: 'Undo', run: () => { ART.gone.delete(x.key); t.paint(); } }); } },
    ];
  };
  t = mxTable({
    label: 'Artifacts', st: ART.list, empty: 'Nothing made in chat yet. Ask for a deck, a sheet or a document and it will be here.',
    grid: 'minmax(240px, 2.2fr) minmax(140px, 1fr) minmax(112px, 1fr) 32px',
    cols: [{ key: 'name', label: 'Name' }, { key: 'by', label: 'Created by' }, { key: 'updated', label: 'Last updated', desc: true, cls: 'pb-td-when' }],
    tabs: [{ k: 'me', label: 'Yours' }, { k: 'shared', label: 'Shared with you' }],
    /* the view and the fields as dropdowns, the way every table in the app has them: All / Yours / Shared with you, then Type and Created by */
    allLabel: 'All', viewCount: false, viewFind: true, counts: false,
    tabOf: (x) => x.owner, items: artItems,
    drops: ['kind', 'by'],
    filters: [
      { key: 'kind', label: 'Type', find: true, of: (x) => artKind(x.a) },
      { key: 'by', label: 'Created by', find: true, of: (x) => x.by || '', mark: (v) => mxFace(v, 'pb-av mx-fpop-av'),
        label_of: (v) => v && v === USER.name ? `${v} (You)` : v, order: (v) => v === USER.name ? -1 : 0 },
    ],
    text: (x) => [x.name, x.by, artKind(x.a)].join(' '),
    val: (x, k) => k === 'updated' ? x.order + (ART.pinned.has(x.key) ? 1e12 : 0) : k === 'kind' ? artKind(x.a) : (x[k] || '').toLowerCase(),
    cells: (x) => [[h('span', { class: 'art-ic', html: kindMark(x.a.kind) }), h('span', { class: 'pb-row-name' }, x.name), ART.pinned.has(x.key) ? h('span', { class: 'art-pin', 'aria-label': 'Pinned', title: 'Pinned', html: ART_PIN_IC }) : null], mxPerson(x.by), artWhen(x)],
    open: artOpen, menu: menuFor,
    cards: (x) => {
      const more = h('button', { class: 'pb-card-more', type: 'button', 'aria-label': `Actions for ${x.name}`, 'data-tip': 'More Actions', html: PB_SVG.dots,
        onclick: (e) => { e.stopPropagation(); menu(more, menuFor(x, card).filter(Boolean)); } });
      const card = h('button', { class: 'pb-card-it' + (ART.pinned.has(x.key) ? ' is-pinned' : ''), type: 'button', onclick: () => artOpen(x) },
        artCover(x),
        ART.pinned.has(x.key) ? h('span', { class: 'art-pin art-pin--card', 'aria-label': 'Pinned', title: 'Pinned', html: ART_PIN_IC }) : null,
        h('span', { class: 'pb-card-m' },
          h('span', { class: 'pb-card-n' }, x.name),
          h('span', { class: 'art-ty' }, h('span', { class: 'art-ty-ic', html: kindMark(x.a.kind) }), artKind(x.a))),
        h('span', { class: 'art-by' }, faceEl(x.by, 'pb-av'), h('span', { class: 'pb-owner-n' }, x.by), h('span', { class: 'jv-grow' }), h('span', { class: 'art-when' }, artWhen(x))),
        more);
      return card;
    },
  });
  const cta = mxCta('New artifact', (btn) => menu(btn, ART_NEW.map(k => ({ label: k.label, html: k.mark, run: () => artMake(k) }))), true);
  const page = mxListPage('Artifacts', cta, t.el);
  page.classList.add('art-l1');   /* the L1 page's own styles hang off this, and nothing else uses it */
  /* "Make something new": a card for each kind, on the same cover the artifacts have; under the filters, above the artifacts */
  page.querySelector('.pb-bar-list')?.after(h('section', { class: 'art-new', 'aria-label': 'Make something new' },
    h('h2', { class: 'art-new-h' }, 'Make something new'),
    h('div', { class: 'art-new-row' }, ...ART_NEW.map(k => h('button', { class: 'art-new-t', type: 'button', onclick: () => artMake(k) },
      h('span', { class: 'art-new-c', html: artTileMark(k.k) || k.mark }), h('span', { class: 'art-new-n' }, k.label))))));
  return page;
}
