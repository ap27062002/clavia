/* ------------------------------------------------------------------
   Composer — ported from ashford/app.html.

   Two kinds of row in the + menu: sources the assistant may draw on
   (which stay ticked), and things it can make (one step in, under
   Create). Skills, Agents and Projects cascade into their own panel
   with a search, rather than spilling into the root list.

   initComposer(root, opts) wires an .ask element that already holds a
   textarea and an .askbar.
------------------------------------------------------------------ */

function initComposer(askEl, opts = {}) {
  const $  = (s, r = askEl) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ── the box, however it is built ───────────────────────────
     A textarea cannot hold a chip: text is text, and a reference to
     a playbook inside a sentence is a thing with a mark on it. So
     the composer also accepts a contenteditable box, and everything
     below goes on talking to it as though it were a textarea \u2014
     value, selectionStart, setSelectionRange. A chip reads as its
     own label, so the sentence a journey parses is the sentence on
     the screen.
  ------------------------------------------------------------ */
  const raw = $('textarea') || $('[contenteditable]');
  const RICH = !!raw && raw.tagName !== 'TEXTAREA';
  const box = RICH ? richBox(raw) : raw;
  const bar  = $('.askbar');
  const send = $('.send');

  const AGENTS   = opts.agents   || [];
  /* The humans in this conversation. Read at open time, not at init: people
     arrive after the composer is built, and a list captured once is a list
     that is wrong the moment somebody joins. */
  const PEOPLE = () => (typeof opts.people === 'function' ? opts.people() : (opts.people || []));
  const IN_THREAD = !!opts.inThread;
  const SKILLS   = opts.skills   || [];
  const PROJECTS = opts.projects || [];
  const onSend   = opts.onSend   || (() => {});
  /* A box that only takes files swaps the whole + menu for its own rows —
     [{ label, mark, run }] — and leaves the rest of the composer as it is.
     { sep: true } draws a hairline; { src: 'web' | 'deep' } is the same
     source toggle New Chat has, chip and all. */
  const ATTACH   = opts.attach   || null;

  /* ── icons in the house style — 24 grid, 1.7 stroke, round caps ── */
  const I = (d) => `<svg class="ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const PI = {
    upload:  '<path d="M12 15.5V3.5M8 7.5l4-4 4 4"/><path d="M4 14v5a1.5 1.5 0 0 0 1.5 1.5h13A1.5 1.5 0 0 0 20 19v-5"/>',
    folder:  '<path d="M3.5 7.5A2.5 2.5 0 0 1 6 5h3.4a2 2 0 0 1 1.6.8l1 1.35a2 2 0 0 0 1.6.8H18a2.5 2.5 0 0 1 2.5 2.5V18a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18z"/><path d="M12 11.3v5.2M9.6 13.4L12 11l2.4 2.4"/>',
    vault:   '<path d="M3.8 9.7L12 5.1l8.2 4.6"/><path d="M6.5 11.4v5.9M10.2 11.4v5.9M13.8 11.4v5.9M17.5 11.4v5.9"/><path d="M4.2 19.4h15.6"/>',
    skills:  '<rect x="4" y="4" width="16" height="16" rx="2.5"/><path d="M8 9.5h8M8 13.5h5"/>',
    web:     '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17"/><path d="M12 3.5c2.4 2.7 2.4 14.3 0 17M12 3.5c-2.4 2.7-2.4 14.3 0 17"/>',
    deep:    '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/><path d="M8.5 11.5l1.8 1.8 3.2-3.6"/>',
    doc:     '<path d="M6 3.5h8l4.5 4.5v12a1.5 1.5 0 0 1-1.5 1.5H6a1.5 1.5 0 0 1-1.5-1.5v-15A1.5 1.5 0 0 1 6 3.5z"/><path d="M13.5 3.5V9h5"/>',
    deck:    '<rect x="3" y="4.5" width="18" height="13" rx="2"/><path d="M12 17.5V21M8 21h8"/>',
    sheet:   '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M3.5 9.5h17M9 9.5v10M15 9.5v10"/>',
    artifact:'<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>',
    agents:  '<path d="M12 4.5c.57 4.2 3.28 6.93 7.5 7.5-4.22.57-6.93 3.28-7.5 7.5-.57-4.2-3.28-6.93-7.5-7.5 4.22-.57 6.93-3.28 7.5-7.5z"/>',
    project: '<path d="M3.5 7.5A2.5 2.5 0 0 1 6 5h3.4a2 2 0 0 1 1.6.8l1 1.35a2 2 0 0 0 1.6.8H18a2.5 2.5 0 0 1 2.5 2.5V18a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18z"/>',
    routine: '<circle cx="12" cy="12" r="8.4"/><path d="M12 7.1V12l3.3 2"/>',
    apps:    '<rect x="3.5" y="3.5" width="7.5" height="7.5" rx="2"/><rect x="13" y="3.5" width="7.5" height="7.5" rx="2"/>'
           + '<rect x="3.5" y="13" width="7.5" height="7.5" rx="2"/><path d="M16.75 13.75v6M13.75 16.75h6"/>',
  };
  /* ── the ways a file gets in ──────────────────────────────────
     The first three are ours or the machine's: the two uploads open
     the operating system's own picker, the one window we must not
     draw ourselves because every person on this laptop already knows
     it, and the repository is the vault we keep. Below the line are
     the four services, where a document is still somewhere else and
     each answers with its own window — see picker.js. */
  const FSRC = [
    { k: 'device',     label: 'Upload files',        ic: 'upload' },
    { k: 'folder',     label: 'Upload folder',       ic: 'folder' },
    { k: 'repository', label: 'Add from Repository', ic: 'vault' },
    { k: 'sharepoint', label: 'Add from SharePoint', ic: 'sharepoint' },
    { k: 'gdrive',     label: 'Add from Google Drive', ic: 'gdrive' },
    { k: 'onedrive',   label: 'Add from OneDrive',   ic: 'onedrive' },
    { k: 'dropbox',    label: 'Add from Dropbox',    ic: 'dropbox' },
  ];
  /* a service is recognised by its own mark, so the four below the
     line carry theirs rather than a grey outline of a cloud */
  const FMARK = (f) => (typeof PK_MARKS !== 'undefined' && PK_MARKS[f.k])
    ? '<span class="pmk">' + PK_MARKS[f.k] + '</span>' : I(PI[f.ic]);
  const FILE_ROWS = FSRC.map((f, i) =>
    (i === 3 ? '<div class="sep" role="separator"></div>' : '')
    + '<button type="button" data-f="' + f.k + '">' + FMARK(f)
    + '<span class="lbl"><span class="nmm">' + f.label + '</span></span></button>').join('');

  const ARW2 = '<svg class="arw" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>';
  const TICK = '<svg class="tick" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg>';
  const FIND = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>';
  const XSVG = '<svg class="off" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg>';

  /* Under the box, outside it: the two choices that are not about
     the words. What you start from and who answers belong to the
     question's edges, not to its paper. */
  const footBar = document.createElement('div');
  footBar.className = 'askfoot';
  askEl.parentNode?.insertBefore(footBar, askEl.nextSibling);

  /* ── the bar's own controls ── */
  const modeBar = document.createElement('div');
  modeBar.className = 'modebar'; modeBar.hidden = true;
  askEl.insertBefore(modeBar, askEl.firstElementChild);


  /* ── Files and Sources ───────────────────────────────────────
     A + is what every box on every machine uses for "put something
     in", and an @ is what every box uses for "bring something else
     into this" — read faster than the words were, and leaving the
     room to the question. Each still names itself to a screen reader
     and in the tooltip.

     Files opens a menu; Sources opens a window of its own, because
     what it is choosing from is everything the person has rather
     than seven ways in. Making something lives at the top of the
     chat now — see createButton below. */
  const plusWrap = document.createElement('span'); plusWrap.className = 'plus';
  /* Two marks and no words. A + is what every box on every machine
     uses for "put something in", and an @ is what every box uses for
     "bring something else into this" — they are read faster than the
     words were, and the words were taking the room the question
     should have. Each still names itself to a screen reader and in
     the tooltip. */
  /* ── the marks, measured against each other ─────────────
     Every one of them is drawn to the same cap of about 15 of the
     24 units, so none looks bigger than its neighbour. The ring is
     the exception on weight rather than size: a closed round shape
     reads heavier than a cross at the same width, so it is drawn a
     hair thinner.

     The @ is a true circle — r 7.7 about the centre, with the tail
     leaving it at 25° and the ring closing again at 65°. It used to
     be an arc of r 9 whose ends did not sit on any one circle, which
     is why it read as a slightly dented oval sitting high. */
  const PMARKS = {
    files: '<path d="M12 4.5v15M4.5 12h15"/>',
    sources: '<circle cx="11.7" cy="12" r="3.3"/>'
      + '<path d="M15 8.7v4.3a2.9 2.9 0 0 0 4 2.3"/>'
      + '<path d="M19 15.3A7.7 7.7 0 1 0 15.3 19"/>',
    /* a shelf: three books standing and one leaning on them, which is
       what a library looks like from across a room */
    prompts: '<rect x="4.4" y="5.2" width="4" height="13.6" rx="1.2"/>'
      + '<rect x="10" y="5.2" width="4" height="13.6" rx="1.2"/>'
      + '<rect x="15.6" y="6.9" width="3.9" height="11.9" rx="1.2" transform="rotate(16 17.5 12.8)"/>'
      + '<path d="M3.4 20.3h17.2"/>',
  };
  const PWEIGHT = { sources: 1.6 };
  const plusBtn = (kind, label, bare) => {
    const b = document.createElement('button');
    b.className = 'plusbtn' + (bare ? ' bare' : '');
    b.type = 'button';
    b.dataset.plus = kind;
    b.setAttribute('aria-haspopup', 'menu');
    b.setAttribute('aria-expanded', 'false');
    b.setAttribute('aria-label', label);
    if (bare) b.setAttribute('data-tip', label);
    /* a kind with no mark is a word on its own — under the box, where
       there is room for the word, that reads better than a glyph */
    const w = PWEIGHT[kind] || 1.7;
    b.innerHTML = (PMARKS[kind]
      ? '<svg width="' + (bare ? 19 : 17) + '" height="' + (bare ? 19 : 17) + '" viewBox="0 0 24 24" '
        + 'fill="none" stroke="currentColor" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round">'
        + PMARKS[kind] + '</svg>'
      : '')
      + (bare && PMARKS[kind] ? '' : '<span class="plbl">' + label + '</span>');
    return b;
  };
  const plus = plusBtn('files', 'Files', true);
  /* a composer given its own attach list is attaching, not sourcing —
     it gets the one button and keeps the caller's items under it */
  const plusSrc = opts.attach ? null : plusBtn('sources', 'Sources', true);
  const menu = document.createElement('div'); menu.className = 'plusmenu'; menu.hidden = true;
  plusWrap.append(plus);
  if (plusSrc) plusWrap.append(plusSrc);
  plusWrap.append(menu);
  bar.insertBefore(plusWrap, bar.firstElementChild);

  let plusKind = 'files';     // which button the open menu belongs to
  let plusAt = plus;

  const chips = document.createElement('span'); chips.className = 'srcchips';
  plusWrap.after(chips);

  /* ── the prompt library, beside Send ──────────────────────────
     The pencil rewrites what you typed; this is the shelf of things
     already written, in the same five-part structure the pencil is
     aiming at. It stands at the far end of the bar with Send because
     both of them are about the whole question rather than a piece of
     it — one finishes it, the other starts it for you. A shelf of
     books with one leaning on the rest, and no word: the mark says
     library on its own, and the tooltip says the rest. */
  const libWrap = document.createElement('span');
  libWrap.className = 'plus asklib';
  /* On the empty page the line under the box holds two things and has
     room for the word; in a conversation it holds five and the mark
     is what keeps that line a row of controls rather than a sentence. */
  const DOCKED = askEl.classList.contains('ask-mini');
  const libBtn = (typeof PROMPT_LIB !== 'undefined' && !opts.attach)
    ? plusBtn('prompts', 'Prompts', DOCKED) : null;
  if (libBtn && !DOCKED) {
    libBtn.querySelector('svg')?.remove();
    /* the word says what it is, the chevron says it opens — the same
       pair the model makes on the other end of this line */
    libBtn.insertAdjacentHTML('beforeend',
      '<svg class="pl-chev" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" '
      + 'stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>');
  }

  const libMenu = document.createElement('div');
  libMenu.className = 'plusmenu promptmenu'; libMenu.hidden = true;
  /* which prompts this person keeps at the top, kept with the rest of
     their state so the shelf is the same tomorrow */
  const libPinned = (n) => {
    try { return (typeof state !== 'undefined' && state.pinnedPrompts || []).includes(n); }
    catch { return false; }
  };
  const libPin = (n) => {
    try {
      if (typeof state === 'undefined' || !state) return;
      const on = state.pinnedPrompts || [];
      state.pinnedPrompts = on.includes(n) ? on.filter(x => x !== n) : [...on, n];
      if (typeof save === 'function') save();
      if (typeof toast === 'function') toast(on.includes(n) ? 'Unpinned.' : 'Pinned to the top.');
    } catch {}
  };
  if (libBtn) {
    libWrap.append(libBtn, libMenu);
    footBar.append(libWrap);
    const openLib = (on) => {
      libMenu.hidden = !on;
      libBtn.classList.toggle('on', on);
      libBtn.setAttribute('aria-expanded', String(on));
      if (!on) return;
      /* It hangs from the mark, downward, the way the + menu does —
         and like that one it is pinned to a place that fits when the
         window runs out underneath, rather than flipping over the box
         or opening into a 20-pixel slot at the bottom of the screen.
         Measured after it is laid out, since its height is its rows. */
      libMenu.style.top = ''; libMenu.style.maxHeight = '';
      requestAnimationFrame(() => {
        const r = libBtn.getBoundingClientRect();
        const wrap = libWrap.getBoundingClientRect();
        const room = innerHeight - r.bottom - 20;
        if (room >= 220) {
          /* the usual case: straight down from the mark, scrolling
             inside whatever room is there */
          libMenu.style.maxHeight = room + 'px';
          libMenu.style.top = Math.round(r.bottom + 8 - wrap.top) + 'px';
          return;
        }
        /* docked at the foot of the window there is no room below, so
           it is pinned to a place that fits rather than opening into
           a slot too small to read */
        const h = Math.min(libMenu.offsetHeight, Math.round(innerHeight * 0.6));
        libMenu.style.maxHeight = h + 'px';
        libMenu.style.top = Math.round(Math.max(12, innerHeight - 12 - h) - wrap.top) + 'px';
      });
      /* a search over the shelf, the way every list of this length in
         the app is searched — eight today, and a library people add
         to is a library that outgrows a glance */
      libMenu.innerHTML = '<div class="pl-find">'
        + '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" '
        + 'stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/>'
        + '<path d="M16 16l4.5 4.5"/></svg>'
        + '<input type="search" class="pl-q" placeholder="Search prompts" aria-label="Search prompts">'
        + '</div><div class="pl-list"></div>'
        /* ── the foot ────────────────────────────────
           One line of small grey words under the shelf. Not a row
           and not a mark: a mark the size of a prompt's own would
           make it read as one more prompt, and this is the
           once-in-a-while press. Saving what is in the box is not
           here — that is offered after it is sent, under the message
           itself, where the question answers itself. */
        + '<div class="pl-foot">'
        + '<button type="button" class="pl-fa pl-new">New prompt</button>'
        + '</div>';
      const listEl = libMenu.querySelector('.pl-list');
      const qEl = libMenu.querySelector('.pl-q');
      const RIC = (d) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" '
        + 'stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>';
      const PIN_IC = RIC('<path d="M9.2 3.8h5.6l-.7 5.1 3.1 3.1H6.8l3.1-3.1z"/><path d="M12 12v7.5"/>');
      /* a page with lines on it: what a written prompt looks like */
      const PROMPT_IC = '<svg class="pl-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" '
        + 'stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'
        + '<path d="M6.5 3.6h7.3l4.2 4.2v12.6H6.5z"/><path d="M13.6 3.6v4.4h4.4"/>'
        + '<path d="M9.2 12.4h5.6M9.2 16h3.4"/></svg>';
      const EDIT_IC = RIC('<path d="M4.6 19.4l3.1-.8 9.6-9.6a1.9 1.9 0 0 0-2.7-2.7l-9.6 9.6z"/>'
        + '<path d="M13.4 7.4l3.2 3.2"/>');
      const DEL_IC = RIC('<path d="M4.8 6.6h14.4"/><path d="M9.4 6.6V4.9h5.2v1.7"/>'
        + '<path d="M6.6 6.6l.9 12.1a1.4 1.4 0 0 0 1.4 1.3h6.2a1.4 1.4 0 0 0 1.4-1.3l.9-12.1"/>');

      const paintLib = (q) => {
        /* Pinned first, under their own heading. Everyone works on two
           or three kinds of paper in a given month, and a library you
           have to read past to reach the one you always use is a
           library you stop opening. */
        const LIB = typeof promptLib === 'function' ? promptLib() : PROMPT_LIB;
        const hits = LIB.map((p, i) => [p, i]).filter(([p]) =>
          !q || (p.n + ' ' + p.d).toLowerCase().includes(q.toLowerCase()));
        const on = hits.filter(([p]) => libPinned(p.n));
        const off = hits.filter(([p]) => !libPinned(p.n));
        const rows = (list) => list.map(([p, i]) =>
          '<span class="pl-row' + (libPinned(p.n) ? ' pinned' : '') + '">'
          + '<button type="button" class="pl-pick" data-lib="' + i + '">'
          + PROMPT_IC
          + '<span class="lbl"><span class="nmm">' + p.n + '</span></span></button>'
          + '<span class="pl-acts">'
          + '<button type="button" class="pl-act" data-edit="' + i + '" '
          + 'aria-label="Edit ' + p.n + '" data-tip="Edit">' + EDIT_IC + '</button>'
          + '<button type="button" class="pl-act" data-del="' + i + '" '
          + 'aria-label="Delete ' + p.n + '" data-tip="Delete">' + DEL_IC + '</button>'
          + '<button type="button" class="pl-act pl-pin" data-pin="' + i + '" '
          + 'aria-label="' + (libPinned(p.n) ? 'Unpin' : 'Pin') + ' ' + p.n + '" '
          + 'data-tip="' + (libPinned(p.n) ? 'Unpin' : 'Pin') + '">' + PIN_IC + '</button>'
          + '</span></span>').join('');
        /* Pinned above a rule, the rest under it. A heading over the
           second group would be naming the obvious; the rule is
           enough to say the ones above it were put there. */
        listEl.innerHTML = hits.length
          ? (on.length
              ? '<p class="pl-sec">Pinned</p>' + rows(on) + (off.length ? '<hr class="pl-rule">' : '')
              : '') + rows(off)
          : '<p class="pl-empty">Nothing in the library matches that.</p>';

        /* The whole row picks. Binding this to the label alone left a
           strip down the right-hand side — the pin's column, and the
           pin is invisible until the pointer is over it — where a
           click did nothing at all and read as a prompt that would
           not open. The pin takes its own press out of the row's. */
        $$('.pl-row', listEl).forEach(r => r.addEventListener('click', (e) => {
          e.stopPropagation();
          const pin = e.target.closest('[data-pin]');
          if (pin) {
            libPin(LIB[+pin.dataset.pin].n);
            paintLib(qEl.value.trim());
            return;
          }
          const del = e.target.closest('[data-del]');
          if (del) {
            const p = LIB[+del.dataset.del];
            /* the menu gets out of the way, and the question stands
               on its own rather than over the row it is about */
            openLib(false);
            openConfirm({
              title: 'Delete “' + p.n + '”?',
              body: p.mine
                ? 'It goes off your shelf for good. This cannot be undone.'
                : 'This one ships with Clavia. Deleting it takes it off your shelf; '
                  + 'it stays with everyone else.',
              confirm: 'Delete prompt',
              onYes: () => {
                promptDelete(p.n);
                if (typeof toast === 'function') toast('“' + p.n + '” removed from your prompts.');
              },
            });
            return;
          }
          const ed = e.target.closest('[data-edit]');
          if (ed) {
            const p = LIB[+ed.dataset.edit];
            openLib(false);
            openPromptEditor(p, (next) => {
              promptUpdate(p.n, next);
              if (typeof toast === 'function') toast('Saved to your prompts.');
            });
            return;
          }
          const hit = r.querySelector('[data-lib]');
          if (!hit) return;
          openLib(false);
          const p = LIB[+hit.dataset.lib];
          box.value = p.t;
          box.dispatchEvent(new Event('input', { bubbles: true }));
          box.focus();
          /* the caret lands on the first thing only they can fill in */
          const at = p.t.indexOf('[');
          if (at >= 0) box.setSelectionRange(at, p.t.indexOf(']', at) + 1);
          box.scrollTop = 0;
        }));
      };
      paintLib('');

      /* ── the one at the foot ── */
      libMenu.querySelector('.pl-new').addEventListener('click', (e) => {
        e.stopPropagation();
        openLib(false);
        openPromptEditor({ n: '', t: '', mine: true }, (p) => {
          promptUpdate(p.n, p);
          if (typeof toast === 'function') toast('“' + p.n + '” is on your shelf.');
        }, { create: true });
      });

      qEl.addEventListener('input', () => paintLib(qEl.value.trim()));
      qEl.addEventListener('keydown', (e) => {
        e.stopPropagation();
        if (e.key === 'Escape') openLib(false);
      });
      qEl.focus({ preventScroll: true });
    };
    libBtn.addEventListener('click', (e) => { e.stopPropagation(); openLib(libMenu.hidden); });
    libMenu.addEventListener('click', (e) => e.stopPropagation());
    document.addEventListener('click', () => { if (!libMenu.hidden) openLib(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !libMenu.hidden) openLib(false); });
  }

  /* ── what sits in the box: pills ── */
  let PILLS = [];
  const PLACEHOLDER = box.placeholder;
  const SRC_LABEL = { web: 'Web search', deep: 'Deep research' };
  /* company knowledge is a given — it never appears as a choice */
  const SRCS = { web: false, deep: false };

  const fileMark = (name) => {
    const n = String(name);
    if (/\.pdf$/i.test(n) || /\(signed/i.test(n)) {
      return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2.5h8.5L20 8v12a1.5 1.5 0 0 1-1.5 1.5h-12A1.5 1.5 0 0 1 4.5 20V4A1.5 1.5 0 0 1 6 2.5z" fill="#E5484D"/>'
        + '<path d="M14.5 2.5V8H20" fill="#F7A5A7"/><text x="12" y="17.6" text-anchor="middle" '
        + 'font-family="Geist, sans-serif" font-size="5.6" font-weight="700" fill="#fff">PDF</text></svg>';
    }
    const src = typeof brandSrc === 'function'
      ? brandSrc(/\.xlsx?$/i.test(n) ? 'excel' : 'word') : '';
    return `<img src="${src}" alt="">`;
  };

  const pillMark = (p) => {
    const m = (p.mark || I(PI[p.icon] || PI.skills))
      .replace('class="ic"', 'class="ic on"').replace('class="av2"', 'class="av2 on"');
    return `<span class="sw">${m}${XSVG}</span>`;
  };
  /* a fixed reading order, so the row does not reshuffle as you pick things */
  const ORDER = { what: 0, who: 1, skill: 2, where: 3, src: 4, source: 4, file: 5 };

  /* set once the bar is built; the improve button hides itself whenever
     the box is empty, so it has to hear about every change too */
  let improver = null;
  const sync = () => {
    if (send) send.disabled = !box.value.trim() && !PILLS.length;
    improver?.sync();
  };

  function paintMode() {
    PILLS.sort((a, b) => (ORDER[a.kind] ?? 9) - (ORDER[b.kind] ?? 9));
    const on = PILLS.length > 0;
    modeBar.hidden = !on;
    askEl.classList.toggle('hasmode', on);
    const hinted = [...PILLS].reverse().find(x => x.hint);
    box.placeholder = hinted ? hinted.hint : PLACEHOLDER;
    /* ── an attachment is a card, not a pill ────────────────────
       A document you handed over is the biggest thing in the
       message: its own mark, its name, and a cross to take it off
       again. The rest \u2014 a mode, a skill, a source that did not go
       into the sentence \u2014 stay as the small pills they were. */
    /* a reference typed into the sentence is not drawn above it */
    const shownPills = PILLS.map((p, i) => ({ p, i }))
      .filter(({ p }) => !(p.inline && String(box.value).includes(p.label)));
    modeBar.hidden = !shownPills.length;
    askEl.classList.toggle('hasmode', shownPills.length > 0);
    modeBar.innerHTML = shownPills.map(({ p, i }) => p.kind === 'file'
      ? `<span class="filecard" data-pill="${i}" title="Remove ${p.label}">`
        + `<span class="filecard-ic">${fileMark(p.label)}</span>`
        + `<span class="filecard-t"><span class="filecard-n">${attName(p.label)}</span>`
        + `<span class="filecard-m">${attWhere(p.label)}</span></span>`
        + `<span class="filecard-x" aria-hidden="true">${XSVG}</span></span>`
      : `<span class="modechip" data-pill="${i}" title="Remove ${p.label}">${pillMark(p)}${p.label}</span>`)
      .join('');
    /* the mark a file carries: its own application's, as everywhere
       else a document is named in this app */
    modeBar.querySelectorAll('[data-pill]').forEach(c => c.addEventListener('click', () => {
      const p = PILLS[+c.dataset.pill];
      if (p.kind === 'src') {                 // a source is a toggle, so untick it too
        SRCS[p.key] = false;
        menu.querySelector(`button[data-t="${p.key}"]`)?.classList.remove('on');
      }
      /* taking the tag off stops the conversation reading it */
      if (p.kind === 'source' && typeof PK_SRC_ON !== 'undefined') {
        PK_SRC_ON = PK_SRC_ON.filter(x => x.n !== p.label);
      }
      PILLS.splice(+c.dataset.pill, 1); paintMode(); box.focus();
    }));
    sync();
  }

  /* what is switched on rides in the box with everything else — a source and a
     skill are both context for the same message, so they look the same */
  function paintChips() {
    PILLS = PILLS.filter(p => p.kind !== 'src').concat(
      Object.keys(SRCS).filter(k => SRCS[k]).map(k => ({ kind: 'src', key: k, icon: k, label: SRC_LABEL[k] })));
    paintMode();
  }

  /* you can brief several colleagues, or stack several skills, in one go —
     but only one thing can be under construction, so 'what' still replaces */
  function addPill(p) {
    PILLS = PILLS.filter(x => !(x.kind === p.kind && (p.kind === 'what' || x.label === p.label))).concat(p);
    paintMode(); box.focus(); box.setSelectionRange(box.value.length, box.value.length);
  }
  const setMode = (icon, label, hint) => addPill({ kind: 'what', icon, label, hint });

  /* backspace at the very start eats the last pill — no close button needed */
  box.addEventListener('keydown', e => {
    if (e.key === 'Backspace' && PILLS.length && box.selectionStart === 0 && box.selectionEnd === 0) {
      e.preventDefault(); PILLS.pop(); paintMode();
    }
  });
  box.addEventListener('input', sync);

  /* the field is one line until it is not — grow it to fit, up to the cap
     the stylesheet sets, then let it scroll */
  const grow = () => {
    box.style.height = 'auto';
    box.style.height = box.scrollHeight + 'px';
  };
  if (askEl.classList.contains('ask-mini')) {
    box.addEventListener('input', grow);
    requestAnimationFrame(grow);
  }

  /* ── the root menu ── */
  const row = (icon, label, right, attrs = '') =>
    `<button type="button" ${attrs}>${I(PI[icon])}<span class="lbl"><span class="nmm">${label}</span></span>${right}</button>`;
  const sec = (t) => `<div class="sec">${t}</div>`;

  function plusRoot() {
    if (ATTACH) {
      menu.innerHTML = ATTACH.map((a, i) => a.sec ? sec(a.sec)
        : a.sep ? '<div class="sep" role="separator"></div>'
        : a.src ? row(a.src, SRC_LABEL[a.src], TICK, `data-t="${a.src}" class="${SRCS[a.src] ? 'on' : ''}"`)
        : `<button type="button" data-x="${i}">${a.mark}`
          + `<span class="lbl"><span class="nmm">${a.label}</span></span></button>`).join('');
      $$('button[data-x]', menu).forEach(b => b.addEventListener('click', e => {
        e.stopPropagation(); openPlus(false); ATTACH[+b.dataset.x].run();
      }));
      wire();
      return;
    }
    /* the seven ways a file gets in, and under them the four things
       the box can make — both end up as something in the conversation,
       which is the only test that matters for whether they belong in
       one menu */
    menu.innerHTML = FILE_ROWS + (opts.noCreate ? '' : sec('Create')
      + row('doc', 'Document', '', 'data-c="Document"')
      + row('deck', 'Presentation', '', 'data-c="Presentation"')
      + row('sheet', 'Sheet', '', 'data-c="Sheet"')
      + row('artifact', 'App', '', 'data-c="App"'));
    wire(); wireCascades();
  }

  /* ── the connected apps, and the ones you have not connected yet ──
     The first-run card is the place you meet these, and it can be
     dismissed. This is where they live afterwards, so nothing is lost by
     putting that card down — the state is shared, and either surface can
     change it. */
  const APPS = () => (typeof CONNECTORS !== 'undefined' ? CONNECTORS : []);
  const isOn = (id) => typeof CONNECTED !== 'undefined' && CONNECTED.has(id);
  const appCount = () => {
    const n = APPS().filter(a => isOn(a.id)).length;
    return n ? `${n} connected` : '';
  };
  const appRows = () => APPS().map(a => {
    const on = isOn(a.id);
    return `<button type="button" data-app="${a.id}" class="approw${on ? ' on' : ''}" `
      + `title="${on ? 'Disconnect' : 'Connect'} ${a.name}">`
      + `<svg class="ic ic-brand" width="18" height="18" viewBox="0 0 24 24"><use href="#b-${a.id}"></use></svg>`
      + `<span class="lbl"><span class="nmm">${a.name}</span></span>`
      /* Connected is a tick, the same tick Web search and Deep research
         use two rows up — a thing that is on, and can be turned off.
         Spelling out "Connected" said the same thing in more words and
         made the state look like it could not be changed. */
      + (on ? TICK : `<span class="appstate">Connect</span>`) + `</button>`;
  }).join('');
  const appCascade = () =>
    `<div class="pmc pmc-apps" data-appmenu hidden><div class="pmc-list">${appRows()}</div></div>`;

  /* ── Skills, Agents and Projects cascade, with a search at the top ── */
  function cascade(kind) {
    /* skills carry no mark — one repeated glyph down a list of verbs says nothing */
    const items = kind === 'skills'
      ? SKILLS.map(n => ({ n, icon: '' }))
      : kind === 'projects'
      ? PROJECTS.map(n => ({ n, icon: I(PI.project) }))
      : AGENTS.map(a => ({ n: a.label, icon: a.mark || I(PI.agents) }));
    const rows = items.map(it =>
      `<button type="button" data-pick="${it.n}" data-kind="${kind}">${it.icon}<span class="lbl"><span class="nmm">${it.n}</span></span></button>`).join('');
    return `<div class="pmc" hidden>
      <div class="pmc-find">${FIND}<input type="text" placeholder="Search ${kind}…" spellcheck="false"></div>
      <div class="pmc-list">${rows}</div>
    </div>`;
  }

  const HINTS = {
    skill: 'On what? Attach the document, or describe it.',
    where: 'What about it?',
    who:   'What do you need from them?',
  };
  function pick(kind, name) {
    if (kind === 'skills')        addPill({ kind: 'skill', icon: 'skills',  label: name, hint: HINTS.skill });
    else if (kind === 'projects') addPill({ kind: 'where', icon: 'project', label: name, hint: HINTS.where });
    else {
      const p = PEOPLE().find(x => x.label === name);
      const a = AGENTS.find(x => x.label === name);
      addPill({ kind: 'who', label: name, hint: HINTS.who,
                mark: p?.mark || a?.mark || I(PI.agents) });
    }
  }

  function wireCascades() {
    $$('.cascwrap', menu).forEach(wrap => {
      const btn = wrap.querySelector('button[data-casc]'), pan = wrap.querySelector('.pmc');
      let t;
      const open = (on) => {
        if (on && !pan.hidden) return;         // already up — don't replay the entrance
        /* only an OPENING panel clears the others. Closing used to clear them too,
           so moving Skills → Agents let the Skills close timer, firing 260ms later,
           take the Agents panel down with it. */
        if (on) $$('.pmc', menu).forEach(p => { if (p !== pan) p.hidden = true; });
        pan.hidden = !on;
        if (on) {
          pan.classList.remove('opening', 'left'); pan.style.top = ''; void pan.offsetWidth;
          // no room to the right? hang it on the other side
          if (pan.getBoundingClientRect().right > innerWidth - 12) pan.classList.add('left');
          /* and slide it up off the bottom edge rather than let it clip */
          const r = pan.getBoundingClientRect();
          let d = 0;
          if (r.bottom > innerHeight - 12) d = innerHeight - 12 - r.bottom;
          if (r.top + d < 12) d = 12 - r.top;
          if (d) pan.style.top = (-5 + d) + 'px';
          pan.classList.add('opening');
        }
      };
      wrap.addEventListener('mouseenter', () => { clearTimeout(t); open(true); });
      wrap.addEventListener('mouseleave', () => { t = setTimeout(() => open(false), 260); });
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const wasOpen = !pan.hidden; open(!wasOpen);
        if (!wasOpen) pan.querySelector('input')?.focus();
      });
      pan.addEventListener('click', e => e.stopPropagation());

      const input = pan.querySelector('input'), list = pan.querySelector('.pmc-list');
      /* Four apps do not need a search field, so the apps panel has none —
         and everything below here assumes one. */
      if (!input) { wireApps(pan); return; }
      input.addEventListener('input', () => {
        const q = input.value.trim().toLowerCase();
        let shown = 0;
        $$('button[data-pick]', list).forEach(b => {
          const hit = b.textContent.toLowerCase().includes(q);
          b.style.display = hit ? '' : 'none'; if (hit) shown++;
        });
        const none = list.querySelector('.none');
        if (!shown && !none) list.insertAdjacentHTML('beforeend', '<div class="none">Nothing matches.</div>');
        if (shown && none) none.remove();
      });
      input.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); open(false); } });

      $$('button[data-pick]', pan).forEach(b => b.addEventListener('click', () => {
        openPlus(false); pick(b.dataset.kind, b.dataset.pick);
      }));
    });
  }

  /* Connecting from here has to land on the first-run card too, and the
     other way round — one set, repainted on both. */
  function wireApps(pan) {
    const paint = () => {
      pan.querySelector('.pmc-list').innerHTML = appRows();
      bind();
      const cnt = menu.querySelector('button[data-casc="apps"] .cnt');
      if (cnt) cnt.textContent = appCount();
    };
    const bind = () => $$('button[data-app]', pan).forEach(b =>
      b.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = b.dataset.app;
        if (isOn(id)) CONNECTED.delete(id); else CONNECTED.add(id);
        if (typeof paintConnections === 'function') paintConnections(); else paint();
      }));
    bind();
    pan.addEventListener('repaint', paint);
  }

  function wire() {
    $$('button[data-t]', menu).forEach(b => b.addEventListener('click', e => {
      e.stopPropagation();                     // toggles keep the menu open
      const k = b.dataset.t; SRCS[k] = !SRCS[k]; b.classList.toggle('on', SRCS[k]); paintChips();
    }));
    /* every one of the seven opens a window and comes back with files;
       what lands in the box is the same chip either way, so where it
       came from stops mattering the moment it is in */
    $$('button[data-f]', menu).forEach(b => b.addEventListener('click', e => {
      e.stopPropagation(); openPlus(false);
      const k = b.dataset.f;
      const land = (files) => {
        files.forEach(f => addPill({ kind: 'file', icon: 'doc', label: f.name }));
        if (files.length > 1 && typeof toast === 'function') toast(files.length + ' files attached.');
      };
      if (k === 'device' || k === 'folder') {
        if (typeof pickLocalFiles === 'function') pickLocalFiles(k === 'folder', land);
        return;
      }
      if (typeof openFilePicker === 'function') openFilePicker(k, land);
    }));
    $$('button[data-c]', menu).forEach(b => b.addEventListener('click', (e) => {
      e.stopPropagation(); openPlus(false); make(b.dataset.c);
    }));
  }

  /* ── what the box can be asked to make ────────────────────────
     The chip names the verb, so the placeholder can ask the rest of
     the question. Create itself sits at the top of the chat now, and
     reaches back in here through the composer's own api. */
  const MAKE_HINT = {
    Document:     'A document about what? Say the subject and who reads it.',
    Presentation: 'A deck about what? Say the subject and who is in the room.',
    Sheet:        'A sheet of what? Say the numbers and the period they cover.',
    App:          'An app that does what? Say who uses it and what they need from it.',
  };
  const MAKE_ICON = { Document: 'doc', Presentation: 'deck', Sheet: 'sheet', App: 'artifact' };
  const make = (what) => {
    if (!MAKE_HINT[what]) return;
    setMode(MAKE_ICON[what], 'Create ' + what.toLowerCase(), MAKE_HINT[what]);
  };


  /* What this conversation is reading, said in the box rather than
     counted on the mark that chose it. A number told you three things
     were on and made you open the window to find out which three;
     the tags say so where everything else attached to the message is
     already said, and come off the same way. */
  const SRC_ICON = {
    web: 'web', playbook: 'doc', template: 'doc', review: 'sheet', doc: 'doc',
    deck: 'deck', sheet: 'sheet', app: 'artifact', skill: 'skills',
    agent: 'agents', project: 'project',
  };
  function paintSrcCount() {
    if (!plusSrc) return;
    const on = (typeof PK_SRC_ON !== 'undefined' && PK_SRC_ON) ? PK_SRC_ON : [];
    PILLS = PILLS.filter(p => p.kind !== 'source')
      .concat(on.map(s => ({ kind: 'source', icon: SRC_ICON[s.k] || 'skills', label: s.n })));
    paintMode();
  }

  function openPlus(on, which) {
    if (on && which) { plusKind = which.dataset.plus; plusAt = which; }
    menu.hidden = !on;
    for (const b of [plus, plusSrc]) {
      if (!b) continue;
      const lit = on && b === plusAt;
      b.classList.toggle('on', lit);
      b.setAttribute('aria-expanded', String(lit));
    }
    if (!on) return;
    plusRoot();
    menu.classList.remove('opening', 'up');
    menu.style.top = menu.style.bottom = menu.style.maxHeight = ''; void menu.offsetWidth;
    const r = plusAt.getBoundingClientRect();
    const wrap = plusWrap.getBoundingClientRect();
    /* it hangs under the button that was pressed, not under the pair */
    menu.style.left = Math.round(r.left - wrap.left) + 'px';
    /* Always downward, from the button. A menu that flips over the top
       of the composer when the room runs out is a menu that opens in a
       different place depending on where the window happens to end,
       and the hand learns the place before it learns the list. When
       the room is short the menu scrolls instead of moving. */
    menu.style.bottom = 'auto';
    menu.style.top = Math.round(r.bottom + 8 - wrap.top) + 'px';
    menu.style.maxHeight = Math.max(140, innerHeight - r.bottom - 20) + 'px';
    menu.classList.add('opening');
  }

  for (const b of [plus, plusSrc]) {
    if (!b) continue;
    b.addEventListener('click', e => {
      e.stopPropagation();
      if (b === plusSrc) {
        /* not a menu: everything the person has is a window's worth */
        openPlus(false);
        if (typeof openSourcePicker === 'function') openSourcePicker(() => paintSrcCount());
        return;
      }
      openPlus(menu.hidden || plusAt !== b, b);
    });
  }
  menu.addEventListener('click', e => e.stopPropagation());
  document.addEventListener('click', () => { if (!menu.hidden) openPlus(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) openPlus(false); });

  /* ── @ for a colleague, / for a skill ──────────────────────────
     Type the character in the box and the list comes up under the
     caret's line; pick one and it lands as a pill, trigger text gone. */
  const tok = document.createElement('div');
  tok.className = 'tokmenu'; tok.hidden = true;
  askEl.append(tok);
  let tokKind = null, tokFrom = 0, tokAct = 0;

  /* the assistant gets a face too — same circle as everyone else in the
     list, because in that column it is another party you can address */
  const SPARK = '<span class="tokface tokbot">'
    + '<svg viewBox="0 0 24 24" fill="currentColor">'
    + '<path d="M12 4.5c.57 4.2 3.28 6.93 7.5 7.5-4.22.57-6.93 3.28-7.5 7.5'
    + '-.57-4.2-3.28-6.93-7.5-7.5 4.22-.57 6.93-3.28 7.5-7.5z"/></svg></span>';

  /* @ reaches whoever can answer and whatever can be read: the
     assistant, the people in the conversation, the agents — and the
     company's own playbooks, templates, documents and the rest. One
     key for "bring something into this message", because from where
     the person sits that is one thing, not two. / stays a verb list
     and reads better bare. */
  const TOK_PER_KIND = 2;                  // of each kind, before you type
  const tokItems = (kind, q) => {
    const s = q.trim().toLowerCase();
    if (kind !== 'who') {
      return SKILLS.map(n => ({ n, mark: '', g: 'Skills' }))
        .filter(x => !s || x.n.toLowerCase().includes(s));
    }
    /* The assistant is who you are already talking to, and an agent
       is picked from Agents when you want one to run — neither is
       something you bring into a sentence. So @ is the people in the
       conversation, and the things the company holds. */
    const who = (IN_THREAD
      ? PEOPLE().map(p => ({ n: p.label, mark: p.mark || '', g: 'People' }))
      : [])
      .filter(x => !s || x.n.toLowerCase().includes(s));

    const rows = typeof pkSourceRows === 'function' ? pkSourceRows() : [];
    /* agents are already up there under their own heading, and skills
       are what / is for — listing either again would be the same name
       twice in one menu */
    const SKIP = new Set(['agent', 'skill']);
    const kinds = (typeof PK_SRC_KINDS !== 'undefined' ? PK_SRC_KINDS : [])
      .filter(k => !SKIP.has(k.k));
    const src = [];
    for (const k of kinds) {
      let of = rows.filter(r => r.k === k.k && (!s || (r.n + ' ' + r.m).toLowerCase().includes(s)));
      if (!s) of = of.slice(0, TOK_PER_KIND);   // the most recent few of each
      /* each row wears its kind's mark, so a list that mixes a
         playbook, a template and a project can be read down the left
         edge rather than by its headings alone */
      const ic = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" '
        + 'stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + (k.i || '') + '</svg>';
      for (const r of of) src.push({ n: r.n, mark: ic, g: k.label, src: r });
    }
    return [...who, ...src];
  };

  /* where a character sits inside the box, measured on a copy of the
     box that is laid out the same way and never shown */
  function caretAt(i) {
    if (box.rich) {
      const sel = getSelection();
      const r = sel.rangeCount ? sel.getRangeAt(0).getBoundingClientRect() : null;
      const b = box.getBoundingClientRect();
      if (r && (r.width || r.height || r.top)) {
        return { x: r.left - b.left, y: r.bottom - b.top };
      }
      return { x: 12, y: 24 };
    }
    const cs = getComputedStyle(box);
    const mir = document.createElement('div');
    mir.style.cssText = 'position:absolute;visibility:hidden;white-space:pre-wrap;word-wrap:break-word;top:0;left:-9999px';
    for (const k of ['fontFamily', 'fontSize', 'fontWeight', 'letterSpacing', 'lineHeight',
      'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft',
      'borderTopWidth', 'borderLeftWidth', 'width', 'boxSizing']) mir.style[k] = cs[k];
    mir.textContent = box.value.slice(0, i);
    const mark = document.createElement('span');
    mark.textContent = '@';
    mir.append(mark);
    document.body.append(mir);
    const m = mir.getBoundingClientRect(), p = mark.getBoundingClientRect();
    const out = { x: p.left - m.left, y: p.top - m.top + p.height - box.scrollTop };
    mir.remove();
    return out;
  }

  let TOK_NOW = [];                        // what the list is showing
  function tokPaint(kind, q) {
    const items = tokItems(kind, q);
    TOK_NOW = items;
    tokAct = 0;
    /* One list, in the order you would reach for them: the assistant,
       then the people, then each kind of thing under its own name —
       a heading only where the rows below it stop being obvious. */
    let last = null;
    const rows = items.map((x, i) => {
      const head = x.g && x.g !== last ? `<div class="hd">${x.g}</div>` : '';
      last = x.g;
      return head + `<button type="button" data-tp="${i}" class="${i ? '' : 'act'}">${x.mark}`
        + `<span class="lbl"><span class="nmm">${x.n}</span></span></button>`;
    }).join('');
    /* What is being typed after the @, shown as the search it is.
       The caret is already in the box, so this is a mirror and a
       reminder rather than a second place to type — pressing it puts
       you back where you were. And one way through to everything, at
       the foot, rather than the same link over every heading. */
    tok.innerHTML = '<div class="tok-find">'
      + '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" '
      + 'stroke-width="1.9" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/>'
      + '<path d="M16 16l4.5 4.5"/></svg>'
      + `<span class="${q ? '' : 'ph'}">${q || 'Search'}</span></div>`
      + (items.length ? rows : '<div class="none">Nothing matches.</div>')
      + '<button type="button" class="tok-all" data-kind="">View all</button>';
    tok.querySelectorAll('[data-tp]').forEach(b => b.addEventListener('mousedown', e => {
      e.preventDefault(); tokChoose(b.dataset.tp);
    }));
    tok.querySelectorAll('[data-kind]').forEach(b => b.addEventListener('mousedown', e => {
      e.preventDefault(); e.stopPropagation();
      /* the @ and whatever was typed after it come back out — the
         window is the other way of doing the same thing */
      const at = box.selectionStart;
      if (box.rich) box.cut(tokFrom, at);
      else {
        const before = box.value.slice(0, tokFrom), after = box.value.slice(at);
        box.value = before + after;
        box.setSelectionRange(before.length, before.length);
      }
      tokClose(); sync();
      if (typeof openSourcePicker === 'function') openSourcePicker(() => paintSrcCount());
    }));
    tok.querySelector('.tok-find')?.addEventListener('mousedown', (e) => {
      e.preventDefault(); box.focus();
    });
  }
  function tokOpen(kind, from, q) {
    tokKind = kind; tokFrom = from;
    tokPaint(kind, q);
    tok.hidden = false; tok.classList.remove('opening'); void tok.offsetWidth; tok.classList.add('opening');
    /* It opens at the @ itself rather than at the corner of the box:
       the list is about the word being typed, so it belongs under the
       word. Where the window runs out underneath — the docked
       composer at the foot of a thread — it is pinned to a place that
       fits rather than flipping over the conversation. */
    tok.style.top = tok.style.left = tok.style.maxHeight = '';
    requestAnimationFrame(() => {
      const at = caretAt(tokFrom);
      const r = askEl.getBoundingClientRect();
      const bx = box.getBoundingClientRect();
      const w = tok.offsetWidth;
      /* it never hangs off either edge of the box */
      const left = Math.max(10, Math.min(at.x - 10, r.width - w - 10));
      tok.style.left = Math.round(left) + 'px';

      const under = bx.top - r.top + at.y + 6;      // just under that line
      const room = innerHeight - (r.top + under) - 16;
      if (room >= 200) {
        tok.style.top = Math.round(under) + 'px';
        tok.style.maxHeight = Math.min(room, 380) + 'px';
        return;
      }
      const h = Math.min(tok.offsetHeight, Math.round(innerHeight * 0.52));
      tok.style.maxHeight = h + 'px';
      tok.style.top = Math.round(Math.max(12, innerHeight - 12 - h) - r.top) + 'px';
    });
  }
  function tokClose() { tok.hidden = true; tokKind = null; }
  function tokChoose(at) {
    const item = TOK_NOW[+at];
    if (!item) return tokClose();
    const name = item.n;
    const before = box.value.slice(0, tokFrom), after = box.value.slice(box.selectionStart);

    /* a thing rather than a person: it comes in as a source the
       message reads, which is what the tags in the box already say */
    if (item.src) {
      /* ── a reference lands in the sentence ───────────────────
         A playbook named mid-sentence belongs where it was typed:
         "use this playbook [Mutual NDA] for the analysis" reads as
         the instruction it is. In a plain box it still rides above
         as a tag, because text cannot hold a chip. */
      if (box.rich) {
        box.cut(tokFrom, box.selectionStart);
        box.chip(item.n, item.mark);
      } else {
        box.value = before + after;
        box.setSelectionRange(before.length, before.length);
      }
      if (box.rich) {
        /* the chip in the sentence is the reference; the pill behind
           it is only how the journeys are told which playbook */
        addPill({ kind: 'source', icon: 'playbooks', label: item.n, inline: true });
      } else if (typeof PK_SRC_ON !== 'undefined' && !PK_SRC_ON.some(x => x.n === item.src.n)) {
        PK_SRC_ON = [...PK_SRC_ON, item.src];
        paintSrcCount();
      }
      box.focus();
      tokClose(); sync();
      return;
    }

    /* In a conversation an @ is part of the sentence — "@Matt what do you
       make of this" — so it goes in as text and you keep typing. A pill
       would lift the name out of the sentence it belongs to and then ask
       what you want from them, which is the thing you were already saying.
       Agents on the home page still become pills: those are a mode, not a
       word in a sentence. */
    if (tokKind === 'who' && IN_THREAD) {
      const ins = '@' + name + ' ';
      if (box.rich) { box.cut(tokFrom, box.selectionStart); box.value = box.value; }
      box.value = box.rich ? (box.value + ins) : (before + ins + after);
      const at = box.rich ? box.value.length : before.length + ins.length;
      box.setSelectionRange(at, at);
      box.focus();
      tokClose(); sync();
      return;
    }

    if (box.rich) box.cut(tokFrom, box.selectionStart);
    else box.value = before + after;
    pick(tokKind === 'who' ? 'agents' : 'skills', name);
    tokClose(); sync();
  }
  /* the trigger only counts at the start of a word */
  function tokScan() {
    if (opts.noTokens) return tokClose();
    const upto = box.value.slice(0, box.selectionStart);
    const m = /(^|\s)([@\/])([^@\/\s]{0,24})$/.exec(upto);
    if (!m) return tokClose();
    tokOpen(m[2] === '@' ? 'who' : 'skill', upto.length - m[2].length - m[3].length, m[3]);
  }
  box.addEventListener('input', tokScan);
  box.addEventListener('blur', () => setTimeout(tokClose, 120));
  box.addEventListener('keydown', e => {
    if (tok.hidden) return;
    const rows = [...tok.querySelectorAll('[data-tp]')];
    if (e.key === 'Escape') { e.stopPropagation(); return tokClose(); }
    if (!rows.length) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      tokAct = (tokAct + (e.key === 'ArrowDown' ? 1 : rows.length - 1)) % rows.length;
      rows.forEach((r, i) => r.classList.toggle('act', i === tokAct));
      rows[tokAct].scrollIntoView({ block: 'nearest' });
    }
    if (e.key === 'Enter' || e.key === 'Tab') { e.preventDefault(); tokChoose(rows[tokAct].dataset.tp); }
  }, true);

  /* ── model switcher ──────────────────────────────────────────
     The platform is model-agnostic, so the composer says who is
     answering. Auto is the default and picks per request. It sits at
     the right-hand end with Send, because it is about the answer
     rather than about the question. */
  const MODELS = [
    { id: 'auto',   n: 'Auto',            d: 'Picks the right one for each request' },
    { id: 'fable',  n: 'Claude Fable 5',  d: 'For your hardest thinking' },
    { id: 'sonnet', n: 'Claude Sonnet 5', d: 'Best balance for everyday work' },
    { id: 'gpt',    n: 'GPT-5',           d: 'Strong all-rounder, widely trusted' },
    { id: 'qwen',   n: 'Qwen 3',          d: 'Stays inside your own network' },
    { id: 'luna',   n: 'Luna',            d: 'Fastest and cheapest at high volume' },
  ];
  let sel = 'auto';
  const MTICK = '<svg class="tick" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg>';
  const MCHEV = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';

  /* Some composers are not choosing a model — the meetings box asks
     about a day, and there is one thing answering. */
  const mwrap = document.createElement('div'); mwrap.className = 'mdl';
  if (!opts.noModel && send) {
    mwrap.innerHTML = `
      <button class="mdlbtn" type="button" aria-haspopup="menu" aria-expanded="false">
        <span class="mdlname">Auto</span>${MCHEV}
      </button>
      <div class="mdlmenu" role="menu" hidden>
        ${MODELS.map(m => `<button type="button" data-m="${m.id}" role="menuitemradio">
          <span><span class="nmm">${m.n}</span><span class="dsc">${m.d}</span></span>${MTICK}</button>`).join('')}
      </div>`;
    footBar.append(mwrap);
    const mbtn = $('.mdlbtn', mwrap), mmenu = $('.mdlmenu', mwrap);
    const mpaint = () => {
      $('.mdlname', mwrap).textContent = MODELS.find(m => m.id === sel).n;
      $$('button[data-m]', mmenu).forEach(b => b.classList.toggle('on', b.dataset.m === sel));
    };
    const mopen = (on) => {
      mbtn.setAttribute('aria-expanded', String(on));
      mbtn.classList.toggle('on', on);
      mmenu.hidden = !on;
      if (!on) return;
      /* downward, like everything else in this bar, pinned to a place
         that fits when the window runs out underneath */
      mmenu.classList.remove('opening'); void mmenu.offsetWidth;
      mmenu.style.top = mmenu.style.maxHeight = '';
      requestAnimationFrame(() => {
        const r = mbtn.getBoundingClientRect(), w = mwrap.getBoundingClientRect();
        const room = innerHeight - r.bottom - 20;
        const h = Math.min(mmenu.offsetHeight, Math.round(innerHeight * 0.6));
        mmenu.style.maxHeight = (room >= 200 ? room : h) + 'px';
        const fit = room >= 200 ? r.bottom + 8 : Math.max(12, innerHeight - 12 - h);
        mmenu.style.top = Math.round(fit - w.top) + 'px';
      });
      mmenu.classList.add('opening');
    };
    mbtn.addEventListener('click', e => { e.stopPropagation(); mopen(mmenu.hidden); });
    mmenu.addEventListener('click', e => e.stopPropagation());
    document.addEventListener('click', () => { if (!mmenu.hidden) mopen(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !mmenu.hidden) mopen(false); });
    $$('button[data-m]', mmenu).forEach(b => b.addEventListener('click', () => {
      sel = b.dataset.m; mpaint(); mopen(false);
    }));
    mpaint();
  }

  /* ── improve prompt ──────────────────────────────────────────
     With the marks at the left-hand end: + and @ and the pencil are
     the three things you do to the question before it goes, and they
     read as one group. Send stays alone at the other end, where the
     one irreversible press should be. */
  if (typeof initImprove === 'function' && send) {
    improver = initImprove(askEl, box, bar, chips);
  }

  /* ── dictation ───────────────────────────────────────────────
     Beside Send, because it is the other way of putting words in the
     box. It only listens while it is on, and the mark says which it
     is doing — a prototype, so what it hears is a line of sample
     words rather than anything from the room. */
  const MIC_IC = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" '
    + 'stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'
    + '<rect x="9.3" y="4.4" width="5.4" height="9.8" rx="2.7"/>'
    + '<path d="M6.3 11.7a5.7 5.7 0 0 0 11.4 0"/><path d="M12 17.4v2.2"/></svg>';
  const micBtn = document.createElement('button');
  micBtn.type = 'button';
  micBtn.className = 'iconbtn mic';
  micBtn.innerHTML = MIC_IC;
  micBtn.setAttribute('aria-label', 'Dictate');
  micBtn.dataset.tip = 'Dictate';
  if (send) {
    bar.insertBefore(micBtn, send);
    let hear = false;
    micBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      hear = !hear;
      micBtn.classList.toggle('on', hear);
      micBtn.setAttribute('aria-pressed', String(hear));
      micBtn.dataset.tip = hear ? 'Stop' : 'Dictate';
      if (typeof toast === 'function') toast(hear ? 'Listening…' : 'Stopped listening.');
      box.focus();
    });
  }

  /* ── send ── */
  function submit() {
    const t = box.value.trim();
    if (!t && !PILLS.length) return;
    /* ── a reference said once ──────────────────────────────
       The tags above the box were prefixed onto the message,
       because in a plain box that was the only way the sentence
       could carry them. A chip is already in the sentence, so
       prefixing it again sends the name twice. */
    const left = PILLS.filter(p => !t.includes(p.label));
    const m = left.length ? left.map(p => p.label).join(' · ') : null;
    onSend(m ? `${m} — ${t}` : t, { model: sel, pills: [...PILLS] });
    box.value = ''; PILLS = []; paintMode(); sync();
  }
  send?.addEventListener('click', submit);
  box.addEventListener('keydown', e => {
    if (e.key !== 'Enter' || e.shiftKey) return;
    e.preventDefault(); submit();
  });

  /* ── once the conversation has started ───────────────────────
     The docked box is one line in a page of answers, and a line of
     controls inside it crowds the one thing it is for — writing the
     next message. So everything that is not the words moves to the
     line underneath, where the library and the model already sit,
     and the box keeps the question and Send. */
  if (askEl.classList.contains('ask-mini')) {
    const improveBtn = bar.querySelector('.improve');
    const below = [plusWrap, improveBtn].filter(Boolean);
    /* the mic stays in the box with Send: both are about the message
       you are writing now, not about what it may draw on */
    const first = footBar.firstElementChild;
    for (const el of below) footBar.insertBefore(el, first);
    footBar.classList.add('askfoot-mini');
  }

  paintChips();
  paintSrcCount();
  sync();
  return { get model() { return sel; }, get pills() { return [...PILLS]; }, addPill, make };
}

/* ── a tooltip ──
   For the marks that carry no word of their own. The platform's own is
   a grey slab that arrives a second and a half late and lands wherever
   the pointer happens to be; this one is the workspace's ink, centred
   over the thing it names. */
let tipEl, tipFor, tipT;
function hideTip() {
  clearTimeout(tipT); tipT = null;
  tipEl?.remove(); tipEl = null; tipFor = null;
}
function showTip(el) {
  const text = el.getAttribute('data-tip');
  if (!text || tipFor === el) return;
  hideTip();
  tipFor = el;
  tipEl = document.createElement('div');
  /* a citation's tip is a sentence about a source, not a two-word label */
  tipEl.className = 'tip'
    + (el.classList.contains('cite') || el.hasAttribute('data-tip-wide') ? ' is-wide' : '');
  tipEl.setAttribute('role', 'tooltip');
  tipEl.textContent = text;
  document.body.append(tipEl);
  const r = el.getBoundingClientRect();
  const w = tipEl.offsetWidth, hgt = tipEl.offsetHeight;
  tipEl.style.left = Math.round(Math.max(8,
    Math.min(r.left + r.width / 2 - w / 2, innerWidth - w - 8))) + 'px';
  /* above by default, and under it only when there is no room over it */
  const above = r.top - hgt - 8 > 8;
  tipEl.style.top = Math.round(above ? r.top - hgt - 8 : r.bottom + 8) + 'px';
  tipEl.dataset.side = above ? 'top' : 'bottom';
  requestAnimationFrame(() => tipEl?.setAttribute('data-on', 'true'));
}
document.addEventListener('pointerover', (e) => {
  const el = e.target.closest?.('[data-tip]');
  if (!el) { if (tipFor) hideTip(); return; }
  if (el === tipFor) return;
  clearTimeout(tipT);
  /* long enough that running the pointer across a row does not trail a
     line of them behind it */
  tipT = setTimeout(() => showTip(el), 240);
});
document.addEventListener('pointerdown', hideTip, true);
document.addEventListener('focusin', (e) => {
  const el = e.target.closest?.('[data-tip]');
  /* only for focus that came from the keyboard: a button just clicked
     should not label itself all over again */
  if (el && e.target.matches?.(':focus-visible')) showTip(el); else hideTip();
});
window.addEventListener('scroll', hideTip, true);
window.addEventListener('blur', hideTip);

/* ── a short-lived note, for what is not built yet ── */
let toastEl;
function toast(msg) {
  toastEl?.remove();
  toastEl = document.createElement('div');
  toastEl.className = 'toast';
  toastEl.setAttribute('role', 'status');
  toastEl.textContent = msg;
  document.body.append(toastEl);
  setTimeout(() => { toastEl?.remove(); toastEl = null; }, 3200);
}


/* ── a contenteditable that answers like a textarea ──────────────
   Only what the composer actually uses: the text, where the caret
   is, how to put the caret somewhere, focus, placeholder and the
   events. A chip (an element with data-chip) counts as its label,
   so "Use this playbook [Mutual NDA]" is read as "Use this playbook
   Mutual NDA" by everything downstream.
------------------------------------------------------------------ */
function richBox(el) {
  const walk = (stop, stopOff) => {
    /* the text up to a point, chips counted as their label */
    let out = '';
    let done = false;
    const rec = (n) => {
      if (done) return;
      if (n === stop && stopOff != null && n.nodeType !== 3) {
        /* an element boundary: take its first stopOff children */
        for (let i = 0; i < stopOff && i < n.childNodes.length; i++) rec(n.childNodes[i]);
        done = true; return;
      }
      if (n.nodeType === 3) {
        if (n === stop) { out += n.data.slice(0, stopOff); done = true; return; }
        out += n.data; return;
      }
      if (n.dataset && n.dataset.chip) { out += n.dataset.chip; return; }
      if (n.tagName === 'BR') { out += '\n'; return; }
      for (const c of n.childNodes) { rec(c); if (done) return; }
    };
    for (const c of el.childNodes) { rec(c); if (done) break; }
    return out;
  };
  const place = (i) => {
    /* put the caret i characters in, counting chips as their label */
    let left = i;
    const sel = getSelection();
    const put = (node, off) => {
      const r = document.createRange();
      r.setStart(node, off); r.collapse(true);
      sel.removeAllRanges(); sel.addRange(r);
    };
    const rec = (n) => {
      if (n.nodeType === 3) {
        if (left <= n.data.length) { put(n, left); return true; }
        left -= n.data.length; return false;
      }
      if (n.dataset && n.dataset.chip) {
        if (left <= n.dataset.chip.length) {
          put(n.parentNode, [...n.parentNode.childNodes].indexOf(n) + 1); return true;
        }
        left -= n.dataset.chip.length; return false;
      }
      for (const c of [...n.childNodes]) if (rec(c)) return true;
      return false;
    };
    for (const c of [...el.childNodes]) if (rec(c)) return;
    /* past the end: the end */
    const r = document.createRange();
    r.selectNodeContents(el); r.collapse(false);
    sel.removeAllRanges(); sel.addRange(r);
  };
  const api = {
    el, rich: true,
    get value() { return walk(null, null); },
    set value(v) { el.textContent = v; },
    get selectionStart() {
      const sel = getSelection();
      if (!sel.rangeCount || !el.contains(sel.anchorNode)) return api.value.length;
      return walk(sel.anchorNode, sel.anchorOffset).length;
    },
    get selectionEnd() { return api.selectionStart; },
    get placeholder() { return el.dataset.ph || ''; },
    set placeholder(v) { el.dataset.ph = v; },
    get scrollTop() { return el.scrollTop; },
    get style() { return el.style; },
    get classList() { return el.classList; },
    setSelectionRange(a) { place(a); },
    focus(o) { el.focus(o); },
    blur() { el.blur(); },
    addEventListener(...a) { el.addEventListener(...a); },
    removeEventListener(...a) { el.removeEventListener(...a); },
    getBoundingClientRect() { return el.getBoundingClientRect(); },
    closest(s) { return el.closest(s); },
    /* a reference, dropped in where the caret is */
    chip(label, mark) {
      const c = document.createElement('span');
      c.className = 'cp-chip';
      c.contentEditable = 'false';
      c.dataset.chip = label;
      if (mark) c.insertAdjacentHTML('beforeend', mark);
      c.append(document.createTextNode(label));
      const sel = getSelection();
      let r;
      if (sel.rangeCount && el.contains(sel.anchorNode)) r = sel.getRangeAt(0);
      else { r = document.createRange(); r.selectNodeContents(el); r.collapse(false); }
      r.deleteContents();
      r.insertNode(c);
      const sp = document.createTextNode('\u00a0');
      c.after(sp);
      const after = document.createRange();
      after.setStart(sp, 1); after.collapse(true);
      sel.removeAllRanges(); sel.addRange(after);
      el.dispatchEvent(new Event('input', { bubbles: true }));
    },
    /* take out the text between two offsets — what the @ menu does */
    cut(from, to) {
      const v = api.value;
      api.value = v.slice(0, from) + v.slice(to);
      place(from);
    },
  };
  return api;
}
