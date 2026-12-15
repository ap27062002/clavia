/* ── Settings › Skills ─────────────────────────────────────────────
   A skill is how we do one piece of legal work, written down once. It
   is something the workspace is set up with, like its members and its
   connectors, not a thing you browse between chats: you run one from a
   chat, and you decide here what there is to run.

   This replaces the shared table `skillList({ settings: true })` drew.
   The table answered "which skills are there"; the two questions this
   page is actually asked are **what can be run** and **who can run it**,
   so both are answered in the row and both change from it, without
   opening the skill.

   What it does not change: a row still opens the skill as the file it
   is, full screen (skOpenFile, skill-new.js), and New Skill still offers
   the three ways skills.js defines. Those are skills.js's to decide, and
   this page only lists.

   Loaded after skills.js and skill-new.js, whose skOpenNew, skCopy,
   skUpload, skRun and skDownload it calls.
──────────────────────────────────────────────────────────────────── */

MX.settings.skills ||= { tab: 'all', find: '' };

const SKX_TABS = [
  ['all', 'All', () => true],
  ['live', 'Published', (s) => s.status === 'live'],
  ['draft', 'Drafts', (s) => s.status !== 'live'],
];

/* the skills worth showing: one started from New Skill and never written
   in is not a skill, it is an accident, and skills.js drops it too */
function skxList() {
  const all = skAll();
  for (const s of [...all]) {
    if (!s.versions.length && !s.name?.trim() && !s.about?.trim() && !s.steps.some(t => t.trim())) all.splice(all.indexOf(s), 1);
  }
  return all;
}

/* opening a skill is skills.js's business: #skills/<id> lands on
   skillsView, which opens it as its own file, full screen */
const skxOpen = (id) => mxOpen('skills', id);

function stSkillsPage() {
  const all = skxList();
  const st = MX.settings.skills;
  const page = h('div', { class: 'sx-page sx-page--sk' });
  const paint = () => page.replaceChildren(...build());
  const toastUndo = (msg, undo) => { save(); paint(); pbToast(msg, { label: 'Undo', run: () => { undo(); save(); paint(); } }); };

  /* Who can use it, changed from the row. A skill everyone may run but
     only legal may read is the whole point of the setting, so the button
     says so rather than leaving it inside the skill. */
  const accessBtn = (s) => {
    const b = h('button', { class: 'sx-role sx-sk-acc', type: 'button', 'aria-haspopup': 'menu',
      'data-tip': SK_ACCESS[s.access]?.note ? 'Anyone can run it; the steps stay with legal' : 'Who Can Use It',
      onclick: (e) => {
        e.stopPropagation();
        menu(b, Object.entries(SK_ACCESS).map(([k, a]) => ({
          label: a.note ? `${a.label} — ${a.note}` : a.label, tick: s.access === k,
          run: () => {
            if (s.access === k) return;
            const was = s.access;
            s.access = k; skTouch(s, 'access');
            toastUndo(`“${s.name || 'Untitled skill'}” — ${a.label.toLowerCase()}`, () => { s.access = was; skTouch(s, 'access'); });
          },
        })));
      } },
      (SK_ACCESS[s.access] || SK_ACCESS.legal).label, h('span', { class: 'mx-rule-pick-c', html: SK_CHEV }));
    return b;
  };

  /* what it hands back, with the mark of the thing it actually produces —
     the same mark that artifact carries in Artifacts */
  const handsBack = (s) => {
    const kind = SK_OUT_KIND[s.output];
    return h('span', { class: 'sx-sk-out' + (kind ? '' : ' is-plain'), 'data-tip': kind ? `Hands back a ${NOUN[kind]}` : 'Answers in the chat' },
      kind ? h('span', { class: 'sx-sk-out-ic', html: kindMark(kind) }) : null,
      s.output || 'Not set');
  };

  const del = (s) => {
    const list = skxList();
    const i = list.indexOf(s);
    pbConfirm({
      title: `Delete “${s.name || 'Untitled skill'}”?`,
      lead: s.runs.length
        ? `It has been run ${mxPlural(s.runs.length, 'time')}. Nobody will be able to run it again, and the ${mxPlural(s.runs.length, 'run')} it has already done stay where they are.`
        : 'It has never been run. Nothing else changes.',
      action: 'Delete',
      run: () => { list.splice(i, 1); skSync(); toastUndo(`“${s.name || 'Untitled skill'}” deleted`, () => list.splice(i, 0, s)); },
    });
  };

  const rowMenu = (s, btn) => {
    mxGlyphs(); skGlyphs();
    menu(btn, [
      { label: s.status === 'live' ? 'Run Skill' : 'Try Skill', icon: 'run', run: () => skRun(s) },
      { label: 'Open', icon: 'files', run: () => skxOpen(s.id) },
      { label: 'Duplicate', icon: 'copy', run: () => { const c = skCopy(s); MX.flash = c.id; paint(); pbToast(`Copied as “${c.name}”, a draft`); } },
      { label: 'Download as Markdown', icon: 'md', run: () => skDownload(s) },
      s.status === 'live' && { label: 'Unpublish', icon: 'archive', run: () => {
        s.status = 'draft'; skSync();
        toastUndo(`“${s.name}” is unpublished. Nobody can run it until you publish it again.`, () => { s.status = 'live'; skSync(); });
      } },
      { rule: true },
      { label: 'Delete', icon: 'trash', danger: true, run: () => del(s) },
    ].filter(Boolean));
  };

  const row = (s) => {
    const dots = h('button', { class: 'br-dots sx-sk-dots', type: 'button', 'aria-label': 'More actions', 'data-tip': 'More Actions',
      html: PB_SVG.dots, onclick: (e) => { e.stopPropagation(); rowMenu(s, dots); } });
    const live = s.status === 'live';
    const el = h('div', { class: 'sx-row sx-sk' + (live ? '' : ' is-draft') + (MX.flash === s.id ? ' is-flash' : ''), 'data-id': s.id,
      role: 'button', tabindex: '0',
      onclick: () => skxOpen(s.id),
      onkeydown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); skxOpen(s.id); } } },
      skTile(),
      /* the name is its own element so it can be the thing that clips:
         a bare text node beside a pill wraps instead of ellipsising */
      h('span', { class: 'sx-row-m sx-sk-m' },
        h('span', { class: 'sx-row-n' }, h('span', { class: 'sx-sk-n' }, s.name || 'Untitled skill'),
          live ? null : h('span', { class: 'sx-sk-pill' }, h('span', { class: 'sx-sk-pill-d' }), 'Draft'),
          /* a published skill with edits waiting gets the same amber dot
             the header's Publish Changes carries, and nothing more: the
             words for it are four long and ate the name they sat beside */
          live && s.changes?.length ? h('span', { class: 'sx-sk-dot', 'aria-label': 'Changes not published',
            'data-tip': `Version ${skVer(s)} stays live until the changes are published` }) : null),
        h('span', { class: 'sx-row-s' }, s.about || 'No description yet')),
      handsBack(s),
      h('span', { class: 'sx-sk-acc-c' }, accessBtn(s)),
      h('span', { class: 'sx-sk-runs', 'data-tip': s.runs.length ? `Last run ${pbWhen(s.runs[0].at)}` : null },
        s.runs.length ? mxPlural(s.runs.length, 'run') : h('span', { class: 'sk-faint' }, 'Never run')),
      h('span', { class: 'sx-sk-when' }, pbWhen(s.updated)),
      dots);
    if (MX.flash === s.id) { MX.flash = null; setTimeout(() => el.classList.remove('is-flash'), 1400); }
    return el;
  };

  /* the three ways skills.js defines, taken from it rather than restated:
     Build with AI opens the create page, Upload takes a SKILL.md */
  const newSkill = (btn, keyboard) => pbWaysMenu(btn, 'sk-new', SK_WAYS, (k) => {
    if (k === 'ai') return mxOpen('skills', 'new');
    if (k === 'upload') return skUpload();
    const s = skOpenNew({ name: '', about: '', area: 'Commercial', output: 'Redline', access: 'me', asks: [], steps: [''], uses: [] });
    MX.flash = s?.id;
  }, { keyboard });

  function build() {
    const q = st.find.trim().toLowerCase();
    const tab = SKX_TABS.find(t => t[0] === st.tab) || SKX_TABS[0];
    const list = all.filter(tab[2])
      .filter(s => !q || [s.name, s.about, s.owner, s.output, s.area, ...s.steps].join(' ').toLowerCase().includes(q))
      .sort((a, b) => (b.updated || '').localeCompare(a.updated || ''));
    const liveN = all.filter(s => s.status === 'live').length;

    const tabs = h('div', { class: 'pb-tabs', role: 'tablist' },
      ...SKX_TABS.filter(([k, , f]) => k !== 'draft' || all.some(f)).map(([k, label, f]) =>
        h('button', { class: 'pb-tab', type: 'button', role: 'tab', 'aria-selected': String(st.tab === k),
          onclick: () => { st.tab = k; paint(); } }, label, h('span', { class: 'pb-tab-n' }, String(all.filter(f).length)))));

    /* the search keeps the caret where it was: repainting the page around
       an input it owns is what loses it */
    const qIn = h('input', { type: 'search', placeholder: 'Search skills', 'aria-label': 'Search skills', value: st.find,
      oninput: (e) => { st.find = e.target.value; const at = e.target.selectionStart; paint();
        const n = page.querySelector('.pb-find input'); n.focus(); n.setSelectionRange(at, at); } });

    const none = q
      ? h('p', { class: 'sx-flow-s sx-sk-none' }, `No skill matches “${st.find.trim()}”.`)
      : st.tab === 'draft'
        ? h('p', { class: 'sx-flow-s sx-sk-none' }, 'Nothing in draft. Every skill here is published.')
        : st.tab === 'live'
          ? h('p', { class: 'sx-flow-s sx-sk-none' }, 'Nothing is published yet, so there is nothing to run. Open a draft and publish it.')
          : h('div', { class: 'sx-sk-empty' },
              h('b', {}, 'No skills yet'),
              h('p', {}, 'A skill is one piece of legal work written down once: when to use it, what it needs from you, the steps, and what it hands back. Describe one and Clavia writes the steps.'),
              h('button', { class: 'btn btn--primary', type: 'button', onclick: () => mxOpen('skills', 'new') }, 'Build one with AI'));

    return [
      stHead('Skills', liveN
        ? `${liveN} of ${all.length} are published, which is what anyone can run. A skill is run from a chat; what there is to run, and who it is open to, is set here.`
        : 'How we do one piece of legal work, written down once, so Clavia does it the same way every time. Nothing is published yet, so there is nothing to run.',
        mxCta('New Skill', newSkill, true)),
      h('div', { class: 'pb-bar-list sx-sk-bar' }, tabs,
        h('div', { class: 'pb-find pb-list-find is-open' }, h('span', { class: 'pb-find-btn', html: PB_SVG.search }), qIn)),
      all.length ? h('div', { class: 'sx-list sx-sk-list' },
        /* each head carries the class of the cell it labels, so a column
           that drops out at a narrow width takes its own heading with it;
           and with nothing to label, the headings go too */
        list.length ? h('div', { class: 'sx-sk-head' },
          h('span', { class: 'sx-sk-h-n' }, 'Skill'),
          h('span', { class: 'sx-sk-h-out' }, 'Hands back'),
          h('span', { class: 'sx-sk-h-acc' }, 'Who can use it'),
          h('span', { class: 'sx-sk-h-runs' }, 'Runs'),
          h('span', { class: 'sx-sk-h-when' }, 'Last updated'),
          h('span', { class: 'sx-sk-h-x' })) : null,
        ...(list.length ? list.map(row) : [none])) : none,
    ];
  }

  paint();
  return page;
}
