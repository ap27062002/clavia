/* ------------------------------------------------------------------
   The one file that knows both sides of the editor enhancement.

   xeditor.js is the prototype's file, kept word for word, so it looks
   for the names the prototype used: a pane classed .fl-pane with a
   .fl-art inside it, a .xe-tb toolbar, and a mode button. This app's
   panes are named doc-*, rq-* and mx-tpl-*. Nothing is renamed on
   either side — this file puts the names the layer looks for onto the
   elements that already play those parts, inserts the furniture, and
   hands the pane to xeKit.bind.

   Two differences between the two are real work rather than renaming,
   and both are handled here:

   1. The prototype's document is one contenteditable <article>. This
      app makes each block editable on its own, because renderDoc keeps
      every block's markup back in the artifact (the oninput handlers
      in artifacts.js). So Viewing mode cannot just clear one attribute
      — the blocks would stay editable under it. The layer publishes
      __onMode for exactly this, and syncBlocks below rides it.

   2. The layer's sync() finds its pane with a hardcoded .fl-pane, so
      that class has to be on the pane itself, not only the hooks
      xeEnhance documents.

   xeEnhance is deliberately not used. It expects five hooks in a fixed
   arrangement (.fl-ph holding [data-fl="exp"], .fl-paper, .fl-art,
   .fl-side, .fl-pg) and returns early without them, so satisfying it
   would mean building a prototype-shaped header into three of this
   app's panes. xeKit.tb/mode/bind is the published way in for "a pane
   that already has both", which is what these are.
   ------------------------------------------------------------------ */


(function () {
  if (!window.xeKit) return;

  /* ---- the blocks this app makes editable one by one ------------- */

  const EDITABLE = '.doc-p, .doc-h1, .doc-h2, .doc-meta, .doc-quote, .doc-ul li,'
                 + ' .mx-tpl-doc [contenteditable], .rq-paper [contenteditable]';

  const syncBlocks = (pane) => {
    const on = !(window.xeMode && xeMode() === 'view');
    pane.querySelectorAll(EDITABLE).forEach((el) => {
      /* only the ones this app had already made editable; a heading it
         chose to leave alone stays alone */
      if (!el.dataset.xeEd && el.getAttribute('contenteditable') === null) return;
      el.dataset.xeEd = '1';
      el.setAttribute('contenteditable', String(on));
    });
  };

  /* ---- the side panel, as xeEnhance draws it for a redlined doc -- */

  const sidePanel = () => {
    const el = document.createElement('aside');
    el.className = 'fl-side xe-side xe-host-side';
    el.setAttribute('aria-label', 'Playbook, changes and comments');
    el.innerHTML =
      '<div class="xe-tabs" role="tablist">'
      + '<button class="xe-t" role="tab" data-xt="pb">Playbook</button>'
      + '<button class="xe-t" role="tab" data-xt="chg">Changes <em class="xe-nc"></em></button>'
      + '<button class="xe-t" role="tab" data-xt="cmt">Comments <em></em></button>'
      + '</div>'
      + '<div class="xe-pv" data-v="pb"></div>'
      + '<div class="xe-pv" data-v="chg"></div>'
      + '<div class="xe-pv" data-v="cmt"></div>';
    return el;
  };

  /* ---- mount ----------------------------------------------------- */

  /**
   * pane      what the layer treats as the pane. Everything it listens
   *           for is delegated from here, so the mode button has to be
   *           inside it — which is why this is the whole view and not
   *           just the scroller.
   * art       the element holding the prose
   * tbHost    the toolbar goes immediately before this
   * header    where the mode button goes; the toolbar if there is none
   * sideHost  what the side panel is positioned against
   *
   * The mode button is deliberately kept out of the toolbar. The
   * toolbar folds whatever does not fit into a ⋮ menu, and the pane
   * beside a chat is always narrower than the toolbar is wide, so the
   * mode button would be the first thing hidden. Whether you are
   * Suggesting or Editing is the last thing that should be. The
   * prototype puts it in the pane header for the same reason.
   */
  function mount(opts) {
    const { pane, art, tbHost, header, sideHost } = opts;
    if (!pane || !art || pane.dataset.xeOn) return;
    pane.dataset.xeOn = '1';

    pane.classList.add('fl-pane', 'fl-pg', 'xe-host');
    art.classList.add('fl-art');

    (tbHost || art).insertAdjacentHTML('beforebegin', xeKit.tb());
    const tb = pane.querySelector('.xe-tb');
    if (!tb) { delete pane.dataset.xeOn; return; }

    if (header) header.insertAdjacentHTML('afterbegin', xeKit.mode());
    else tb.insertAdjacentHTML('beforeend', xeKit.mode());

    const host = sideHost || pane;
    host.classList.add('xe-side-host');
    host.appendChild(sidePanel());

    /* The prototype's panes are wide enough to keep the side panel open
       as a column of its own. These are not — the artifact panel beside
       a chat is about the width of the panel alone — so it slides over
       the page instead, and something has to open it. The prototype's
       own answer for its narrow case is a rail of icons that is always
       visible; this is that, folded into the pane header where there is
       already a row of controls.

       The count is the layer's, read back from the Changes tab it keeps
       up to date, rather than a second tally that could disagree. */
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'xe-b xe-host-toggle';
    toggle.setAttribute('aria-label', 'Changes and comments');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.innerHTML =
      '<svg class="xe-i" viewBox="0 0 24 24" fill="none" stroke="currentColor"'
      + ' stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">'
      + '<path d="M5 6.5h9M5 11h6M5 15.5h4"/><path d="m13.5 17.5 1.8 1.8 3.7-4.3"/></svg>'
      + '<em class="xe-rn"></em>';
    toggle.addEventListener('click', () => {
      const open = host.classList.toggle('xe-side-open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.classList.toggle('on', open);
    });
    (header || tb).appendChild(toggle);

    /* keep the toggle's count the same number the Changes tab shows */
    const nc = host.querySelector('.xe-nc');
    const em = toggle.querySelector('.xe-rn');
    if (nc) {
      const copy = () => {
        const v = nc.textContent.trim();
        if (em.textContent !== v) em.textContent = v;
        em.classList.toggle('z', !v || v === '0');
      };
      new MutationObserver(copy).observe(nc, { subtree: true, childList: true, characterData: true });
      copy();
    }

    /* the toolbar's Comment button opens the panel on Comments */
    pane.__onComment = () => {
      host.classList.add('xe-side-open');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.classList.add('on');
      const t = host.querySelector('.xe-t[data-xt="cmt"]');
      if (t) t.click();
    };

    try { xeKit.bind(pane); } catch (err) { console.warn('[xeditor] bind', err); }

    /* Fill the panel. bind() wires the tabs but draws nothing — in the
       prototype xeEnhance does the first draw, and it is xeEnhance we
       are not using. Without this the Changes list is blank until the
       next mode switch and Comments is blank for good. */
    const draw = () => {
      if (!window.xeDraw) return;
      try { xeDraw.chg(pane); xeDraw.cmt(pane); } catch (err) { console.warn('[xeditor] draw', err); }
    };
    draw();

    /* Settle on a tab. bind() wires the tab row but never picks one, so
       until something is pressed no tab reads as current and the panel
       opens on whichever view happens to be showing. The layer's own
       default is Playbook, which here holds the playbook list the pane
       came with — a document artifact has none, so Changes is the one
       worth landing on, and Playbook is left to the panes that fill it. */
    const first = host.querySelector('.xe-pv[data-v="pb"]')?.children.length
      ? 'pb' : 'chg';
    host.querySelector('.xe-t[data-xt="' + first + '"]')?.click();

    /* and again whenever a tab is taken, so a list is never stale */
    pane.addEventListener('click', (e) => {
      if (e.target.closest('.xe-t[data-xt]')) setTimeout(draw, 0);
    });

    pane.__onMode = () => syncBlocks(pane);
    pane.__redrawPanel = draw;
    syncBlocks(pane);
    return pane;
  }

  /* ---- the three surfaces ---------------------------------------- */

  /* The three surfaces differ only in which element holds the prose and
     which one the side panel is measured against. Everything else is
     the same question twice: what does the layer get to listen to, and
     where does the mode button go.

     The pane is the whole view rather than the scroller, because the
     layer delegates every click from the pane it is handed and the
     mode button sits in the view's header. Documents and templates
     both open into the artifact panel, so both find their header at
     .deck-top-actions; the request page carries its own. */

  const paneFor = (el) =>
    el.closest('.deck-view') || el.closest('.rq-pg') || el.closest('.rq-wrap') || el.parentElement;

  const headerFor = (pane) =>
    pane.querySelector('.deck-top-actions') || pane.querySelector('.rq-top');

  const surface = (root, sel, sideSel) => root.querySelectorAll(sel).forEach((art) => {
    const pane = paneFor(art);
    if (!pane) return;
    mount({
      pane,
      art,
      tbHost: art,
      header: headerFor(pane),
      sideHost: (sideSel && art.closest(sideSel)) || art.parentElement,
    });
  });

  const scan = (root) => {
    /* 1 · the document artifact (renderDoc in artifacts.js) */
    surface(root, '.doc-page', '.doc-scroll');
    /* 2 · intake — the request read as a page */
    surface(root, '.rq-paper, .rq-reading', '.rq-pg');
    /* 3 · templates — the template document (modules.js) */
    surface(root, '.mx-tpl-doc', '.mx-tpl-main');
  };

  /* panes arrive when an artifact opens or a view renders, so watch
     rather than run once */
  const run = () => scan(document);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
  new MutationObserver(run).observe(document.documentElement, { subtree: true, childList: true });
})();
