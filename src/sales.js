/* ==================================================================
   Sales · Clavia inside Salesforce, the way a rep already works (#sales).

   Salesforce looks and behaves as it does: an Opportunities page, and an
   opportunity's own page with its tabs. What changes is what is behind it.
   The Opportunities page IS Clavia's Intake list (the requests this rep
   raised, one per deal). Creating an opportunity creates the Clavia
   request. The opportunity's page reads that request: its Activity
   (only genuine deal updates), its Details, its Documents and its Team.
   Anything that is legal's work, a rep opens in Clavia ("Use Clavia"),
   which is the running Clavia app in a frame, not a copy of it.

   Demo data. The rep is whoever raised the showcase request.
   ================================================================== */

const SFX = { opps: (() => { try { return JSON.parse(localStorage.getItem('sfx-opps') || '[]'); } catch (e) { return []; } })(), view: 'list', id: null, tab: 'activity', prev: 'list', find: '', frame: null, timer: 0, sig: '', wsize: (() => { try { return sessionStorage.getItem('sfx-wsize') || ''; } catch (e) { return ''; } })(), bot: (() => { try { return sessionStorage.getItem('sfx-bot-place') || 'float'; } catch (e) { return 'float'; } })() };
const sfxCloud = '<svg viewBox="0 0 64 44" width="34" height="24" aria-hidden="true"><path fill="#1B96FF" d="M26.600 5.400a12 12 0 0 1 19.300 3.700 9.600 9.600 0 0 1 11.200 14.700 8.200 8.200 0 0 1-8.600 12.700 11 11 0 0 1-14.300 2.700 12.800 12.800 0 0 1-23.200-6.100 10.200 10.200 0 0 1 .8-18.400A13.700 13.700 0 0 1 26.600 5.400z"/></svg>';
const sfxDate = (t) => { const d = new Date(t); return d.toLocaleDateString('en-GB', d.getFullYear() === new Date().getFullYear() ? { day: 'numeric', month: 'short' } : { day: 'numeric', month: 'short', year: 'numeric' }); };
const sfxWhen = (t) => { const d = new Date(t); return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) + ', ' + d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }); };

const sfxOppSave = () => { try { localStorage.setItem('sfx-opps', JSON.stringify(SFX.opps)); } catch (e) { /* storage is full */ } };
/* the running Clavia is the source: read through its frame, fall back to this page's own copy until it loads */
const sfxW = () => { try { const w = SFX.frame && SFX.frame.contentWindow; return w && w.mxData ? w : null; } catch (e) { return null; } };
const sfxFx = (expr, fb) => { const w = sfxW(); try { return w ? w.eval(expr) : fb; } catch (e) { return fb; } };
const sfxRep = () => { mxIntake(); const d = mxData(); return (d.intake.find(r => r.id === d.showcaseId) || {}).submitter || USER.name; };
/* the Contract Requests tab comes in two versions: Salesforce's own related list, or Clavia's intake list, tightened (sessionStorage 'sfx-requi') */
/* #sales opens on Salesforce's own list; #sales2 opens on Clavia's, tightened */
SFX.reqUi = () => SFX.v2 ? 'clavia' : 'native';
const sfxReqs = () => { const rep = sfxRep(); const w = sfxW(); const list = (w ? w.mxData() : (mxIntake(), mxData())).intake; const mine = list.filter(r => r.submitter === rep), linked = new Set(list.map(r => r.sfOpp).filter(Boolean)); return [...mine, ...SFX.opps.filter(o => !linked.has(o.id))].sort((a, b) => String(b.updated).localeCompare(String(a.updated))); };
const sfxAllReqs = () => { const w = sfxW(); try { return (w ? w.mxData() : (mxIntake(), mxData())).intake; } catch (e) { return []; } };
const sfxById = (id) => sfxReqs().find(r => r.id === id || r.sfOpp === id);
const sfxStage = (r) => r.opp ? 'Not started' : sfxFx("(MX_ST.req['" + r.status + "'] || {}).label", r.status) || r.status;
const sfxMove = (r) => { if (r.opp) return '—'; const m = sfxFx("mxWhoseMove(mxData().intake.find(x => x.id === '" + r.id + "'))", 'Legal'); return m === 'Requester' ? 'Sales' : m === 'Counterparty' ? 'Their side' : 'Legal'; };
const sfxDeal = (r) => r.opp ? (r.dealInfo || {}) : sfxFx("({ ...(MX_DEALS[mxData().intake.find(x => x.id === '" + r.id + "').deal] || {}), ...(mxData().intake.find(x => x.id === '" + r.id + "').dealInfo || {}) })", {}) || {};
const sfxDocs = (r) => { if (r.opp) return []; const w = sfxW(); try { return (w ? w.mxDocuments(w.mxData().intake.find(x => x.id === r.id)) : []) || []; } catch (e) { return []; } };
const sfxSig = () => sfxReqs().map(r => r.id + r.status + (r.activity || []).length + (r.documents || []).length + (r.attorney || '') + (r.updated || '')).join('|');

/* ── the page ── */
function salesView() {
  const page = h('div', { class: 'sfx' + (SFX.v2 ? ' is-v2' : '') });
  const bot = sfxBot();
  const host = h('div', { class: 'sfx-host' });
  const frame = h('iframe', { class: 'sfx-frame', title: 'Clavia', src: location.pathname + '?embed=1&as=' + encodeURIComponent(sfxRep()) + '#intake' });
  SFX.frame = frame;
  const wrap = h('div', { class: 'sfx-frame-wrap' }, frame);
  /* Clavia is always running; when a rep opens it, its frame is laid over the slot the page leaves for it */
  /* Contract Requests: the white under the tabs runs to the bottom of the window */
  const fill = () => { const c = page.querySelector('.sfx-tabs.is-fill'); if (c && !c.classList.contains('is-region')) c.style.minHeight = Math.max(240, innerHeight - c.getBoundingClientRect().top - 10) + 'px'; };
  /* Ask Clavia: a tab of its own in the Salesforce bar, right behind Opportunities. Its frame is the whole Clavia app with two items in the rail, and stays running while the rep goes back to the deal. */
  let askWrap = null;
  SFX.openAsk = () => { if (SFX.view !== 'ask') SFX.askFrom = SFX.view; SFX.ask = true; SFX.view = 'ask';
    if (!askWrap) { askWrap = h('div', { class: 'sfx-frame-wrap' }, h('iframe', { class: 'sfx-frame', title: 'Ask Clavia', src: location.pathname + '?app=sales&as=' + encodeURIComponent(sfxRep()) + '#home' })); page.append(askWrap); }
    paint(); };
  SFX.closeAsk = () => { SFX.ask = false; if (SFX.view === 'ask') SFX.view = SFX.askFrom || 'list'; if (askWrap) { askWrap.remove(); askWrap = null; } paint(); };
  const placeAsk = () => { if (!askWrap) return; const slot = SFX.view === 'ask' ? page.querySelector('.sfx-ask-slot') : null;
    if (slot) { const r = slot.getBoundingClientRect(); Object.assign(askWrap.style, { display: 'block', left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' }); } else askWrap.style.display = 'none'; };
  const place = () => { placeAsk(); fill(); const onReqs = SFX.view === 'record' && SFX.tab === 'requests' && SFX.reqUi() === 'clavia' && !SFX.modal; const slot = page.querySelector(onReqs ? '.sfx-req-slot' : '.sfx-slot');
    /* the create-request form opens over the opportunity: the frame covers the page, transparent, and only Clavia's own modal shows */
    frame.style.background = SFX.modal ? 'transparent' : '';
    if (SFX.modal) Object.assign(wrap.style, { display: 'block', left: '0px', top: '0px', width: '100vw', height: '100vh', zIndex: '300', background: 'transparent', borderRadius: '0' });
    else if ((SFX.view === 'clavia' || onReqs) && slot) { const r = slot.getBoundingClientRect(); Object.assign(wrap.style, { display: 'block', left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', zIndex: '', background: '', borderRadius: '' }); } else wrap.style.display = 'none'; };
  const paint = () => { SFX.sig = sfxSig(); paintNav(); bot.home(); host.replaceChildren(SFX.view === 'ask' ? h('div', { class: 'sfx-ask-slot' }) : SFX.view === 'clavia' ? sfxClavia(frame, paint) : SFX.view === 'record' ? sfxRecord(paint) : sfxList(paint)); bot.el.classList.toggle('is-off', !(SFX.view === 'record' && SFX.tab === 'requests' && !SFX.modal)); bot.apply(); place(); bot.anchor(); requestAnimationFrame(() => { place(); bot.anchor(); }); };
  addEventListener('resize', place); addEventListener('scroll', place, true);
  SFX.paint = paint;
  const frameCls = (on) => { try { frame.contentWindow.document.documentElement.classList.toggle('is-modal', on); } catch (e) { /* loading */ } };
  /* Clavia's create-request form, over this page. Closed without submitting: back to the opportunity. Submitted: the request opens (modules-work.js requestForm) */
  SFX.closeModal = () => { SFX.modal = false; frameCls(false); paint(); };
  /* submitted from the Contract Requests tab: it stays there, with the new request in the list; from anywhere else the request opens */
  SFX.opened = () => { SFX.modal = false; frameCls(false); if (SFX.tab === 'requests') SFX.view = 'record'; else { SFX.prev = 'record'; SFX.view = 'clavia'; } paint(); };
  frame.addEventListener('load', () => { if (SFX.view !== 'clavia') paint(); });
  clearInterval(SFX.timer);
  SFX.timer = setInterval(() => { if (!document.body.contains(page)) return clearInterval(SFX.timer); if (sfxSig() !== SFX.sig && SFX.view !== 'clavia' && SFX.view !== 'ask' && !document.querySelector('.sfx-dim')) paint(); }, 1500);
  const nav = h('nav', { class: 'sfx-nav' });
  const paintNav = () => { const onAsk = SFX.view === 'ask';
    const item = (t) => t === 'Opportunities' ? h('span', { class: 'sfx-nav-i' + (onAsk ? '' : ' is-on'), onclick: () => { SFX.view = onAsk ? (SFX.askFrom || 'list') : 'list'; paint(); } }, t) : h('span', { class: 'sfx-nav-i' }, t);
    const tab = SFX.ask ? h('span', { class: 'sfx-nav-i sfx-nav-tab' + (onAsk ? ' is-on' : ''), onclick: () => { if (SFX.view !== 'ask') { SFX.askFrom = SFX.view; SFX.view = 'ask'; paint(); } } }, 'Ask Clavia',
      h('button', { class: 'sfx-nav-x', type: 'button', 'aria-label': 'Close Ask Clavia', onclick: (e) => { e.stopPropagation(); SFX.closeAsk(); } }, '×')) : null;
    nav.replaceChildren(...[h('b', { class: 'sfx-app' }, 'Sales'), item('Home'), item('Opportunities'), tab, item('Accounts'), item('Contacts'), item('Reports')].filter(Boolean)); };
  page.append(
    h('div', { class: 'sfx-head' }, h('span', { html: sfxCloud }), h('div', { class: 'sfx-search' }, h('input', { type: 'search', placeholder: 'Search…', 'aria-label': 'Search' })), h('span', { class: 'sfx-av' }, sfxRep().split(' ').map(x => x[0]).join(''))),
    nav,
    sfxPlaceSwitch(bot), host, wrap, bot.el);
  paint();
  return page;
}

/* the Opportunities page: Clavia's Intake list, one row per deal */
function sfxList(paint) {
  const rows = sfxReqs().filter(r => !SFX.find || (r.title + ' ' + r.counterparty + ' ' + r.deal).toLowerCase().includes(SFX.find.toLowerCase()));
  const find = h('input', { class: 'sfx-find', type: 'search', placeholder: 'Search this list…', value: SFX.find, 'aria-label': 'Search this list',
    oninput: (e) => { SFX.find = e.target.value; const c = e.target.selectionStart; paint(); const n = document.querySelector('.sfx-find'); n?.focus(); n?.setSelectionRange(c, c); } });
  return h('div', { class: 'sfx-page' }, h('div', { class: 'sfx-card sfx-lv' },
    h('div', { class: 'sfx-lv-h' }, h('span', { class: 'sfx-ico' }), h('div', {}, h('small', {}, 'Opportunities'), h('h1', {}, 'My Opportunities')),
      h('span', { class: 'jv-grow' }), h('button', { class: 'sfx-btn', type: 'button', onclick: () => sfxNew(paint) }, 'New')),
    h('div', { class: 'sfx-lv-t' }, h('small', {}, `${rows.length} ${rows.length === 1 ? 'item' : 'items'} · Sorted by last updated`), h('span', { class: 'jv-grow' }), find),
    h('div', { class: 'sfx-table' },
      h('div', { class: 'sfx-tr sfx-th' }, ...['Opportunity Name', 'Account Name', 'Amount', 'Stage', 'Contract Status', 'Whose Move', 'Lawyer', 'Close Date'].map(t => h('span', {}, t))),
      ...rows.map(r => { const d = sfxDeal(r);
        return h('div', { class: 'sfx-tr', tabindex: '0', onclick: () => { SFX.id = r.id; SFX.view = 'record'; SFX.tab = 'activity'; paint(); }, onkeydown: (e) => { if (e.key === 'Enter') e.currentTarget.click(); } },
          h('span', { class: 'sfx-a' }, d.name || r.deal || r.title), h('span', { class: 'sfx-a' }, r.counterparty || '—'), h('span', {}, d.value || '—'), h('span', {}, d.stage || '—'),
          h('span', {}, sfxStage(r)), h('span', {}, sfxMove(r)), h('span', {}, r.opp ? '—' : (r.attorney || 'Unassigned')), h('span', {}, d.close || sfxDate(r.due))); }),
      rows.length ? null : h('p', { class: 'sfx-note sfx-pad' }, 'No opportunities match.'))));
}

/* a new opportunity, as Salesforce does it: pick a record type, then the form (sections, required fields, a validation rule, a field that appears only for renewals) */
const SFX_STAGES = [['Prospecting', 10], ['Qualification', 10], ['Needs Analysis', 20], ['Proposal', 50], ['Negotiation', 75], ['Closed Won', 100]];
const SFX_TYPES = [['New Business', 'Create an opportunity for a new customer or a new product line.'], ['Renewal', 'Create an opportunity to renew an existing customer contract.']];
function sfxNew(paint) {
  const dim = h('div', { class: 'sfx-dim', onclick: (e) => { if (e.target === dim) dim.remove(); } });
  const modal = h('div', { class: 'sfx-modal sfx-modal--w', role: 'dialog', 'aria-label': 'New Opportunity' });
  dim.append(modal); document.body.append(dim);
  const accounts = [...new Set(sfxReqs().map(r => r.counterparty).filter(Boolean))];

  const pick = () => {
    let type = SFX_TYPES[0][0];
    const rows = SFX_TYPES.map(([t, d]) => { const rb = h('input', { type: 'radio', name: 'sfx-rt', checked: t === type, onchange: () => { type = t; } });
      return h('label', { class: 'sfx-rt' }, rb, h('span', {}, h('b', {}, t), h('small', {}, d))); });
    modal.replaceChildren(h('h2', {}, 'New Opportunity'), h('p', { class: 'sfx-sub' }, 'Select a record type'), h('div', { class: 'sfx-rts' }, ...rows),
      h('div', { class: 'sfx-modal-f' }, h('button', { class: 'sfx-btn', type: 'button', onclick: () => dim.remove() }, 'Cancel'),
        h('button', { class: 'sfx-btn sfx-btn--pri', type: 'button', onclick: () => form(type) }, 'Next')));
  };

  const form = (type) => {
    const err = (el, m) => { const f = el.closest('.sfx-f'); f.classList.toggle('is-bad', !!m); f.querySelector('.sfx-err').textContent = m || ''; return !m; };
    const fld = (label, node, req, hint) => h('label', { class: 'sfx-f' }, h('span', {}, req ? h('abbr', { title: 'required' }, '*') : null, label), node, h('em', { class: 'sfx-err' }), hint ? h('small', {}, hint) : null);
    const name = h('input', { placeholder: type === 'Renewal' ? 'e.g. Brightwell — 2027 renewal' : 'e.g. Brightwell — enterprise rollout' });
    const acct = h('input', { placeholder: 'Search Accounts…', list: 'sfx-accts', autocomplete: 'off' }), dl = h('datalist', { id: 'sfx-accts' }, ...accounts.map(a => h('option', { value: a })));
    const stage = h('select', {}, ...SFX_STAGES.map(([n]) => h('option', { value: n }, n))); stage.value = type === 'Renewal' ? 'Proposal' : 'Prospecting';
    const close = h('input', { type: 'date' }); close.value = new Date(Date.now() + 30 * 864e5).toISOString().slice(0, 10);
    const amt = h('input', { placeholder: '£240,000', inputmode: 'text' });
    const prob = h('input', { readonly: true, tabindex: '-1' });
    const next = h('input', { placeholder: 'e.g. Send proposal' }), src = h('select', {}, ...['', 'Web', 'Phone Inquiry', 'Partner Referral', 'Purchased List', 'Other'].map(o => h('option', { value: o }, o || '--None--')));
    const prior = h('input', { placeholder: 'Search Contracts…' });
    const priorF = fld('Contract being renewed', prior, false, 'Shown for the Renewal record type.');
    const desc = h('textarea', { rows: '3' });
    const sync = () => { prob.value = SFX_STAGES.find(x => x[0] === stage.value)[1] + '%'; }; stage.onchange = sync; sync();
    const checks = {
      name: () => err(name, name.value.trim() ? '' : 'Complete this field.'),
      acct: () => err(acct, acct.value.trim() ? '' : 'Complete this field.'),
      close: () => err(close, close.value ? '' : 'Complete this field.'),
      amt: () => err(amt, (['Proposal', 'Negotiation', 'Closed Won'].includes(stage.value) && !amt.value.trim()) ? 'Amount is required once the stage is Proposal or later.' : ''),
    };
    const fields = { name, acct, close, amt }; Object.keys(fields).forEach(k => fields[k].addEventListener('blur', checks[k]));
    stage.addEventListener('change', () => { if (amt.value || amt.closest('.sfx-f').classList.contains('is-bad')) checks.amt(); });
    const save = () => {
      const ok = Object.keys(checks).map(k => checks[k]()).every(Boolean);
      if (!ok) { const bad = modal.querySelector('.is-bad input'); if (bad) bad.focus(); return; }
      const pr = { name: name.value.trim(), acct: acct.value.trim(), amt: amt.value.trim() || '—', close: new Date(close.value + 'T17:00:00').toISOString(), rep: sfxRep(), stage: stage.value, type };
      /* only the opportunity is made. The Clavia request does not exist until the rep starts it (Launch Clavia) */
      /* never an id a request already carries: requests are kept in the browser, so an old one can still name OPP-1 */
      const taken = [...SFX.opps.map(o => o.id), ...sfxAllReqs().map(r => r.sfOpp).filter(Boolean)];
      const id = 'OPP-' + (Math.max(0, ...taken.map(x => +String(x).split('-')[1] || 0)) + 1), now = new Date().toISOString();
      SFX.opps.unshift({ id, opp: true, title: pr.name, deal: pr.name, counterparty: pr.acct, submitter: pr.rep, status: 'none', due: pr.close, created: now, updated: mxNow(), type: pr.type,
        dealInfo: { name: pr.name, value: pr.amt, stage: pr.stage, close: sfxDate(pr.close), owner: pr.rep, type: pr.type, prob: prob.value, next: next.value.trim(), source: src.value, desc: desc.value.trim(), prior: type === 'Renewal' ? prior.value.trim() : '' }, documents: [], people: [], activity: [] });
      sfxOppSave();
      dim.remove(); SFX.id = id; SFX.view = 'record'; SFX.tab = 'activity'; paint(); pbToast('Opportunity "' + pr.name + '" was created.');
    };
    const sec = (t, ...kids) => h('section', { class: 'sfx-sec' }, h('h3', {}, t), h('div', { class: 'sfx-form2' }, ...kids));
    const upd = () => { priorF.style.display = type === 'Renewal' ? '' : 'none'; }; upd();
    modal.replaceChildren(h('h2', {}, 'New Opportunity: ' + type), h('p', { class: 'sfx-sub' }, h('abbr', {}, '*'), ' = Required Information'),
      h('div', { class: 'sfx-fbody' },
        sec('Opportunity Information', fld('Opportunity Name', name, true), fld('Account Name', acct, true), dl, fld('Stage', stage, true), fld('Close Date', close, true), fld('Amount', amt, false), fld('Probability (%)', prob), priorF, fld('Next Step', next), fld('Lead Source', src)),
        sec('Additional Information', h('div', { class: 'sfx-wide' }, fld('Description', desc)))),
      h('div', { class: 'sfx-modal-f' }, h('button', { class: 'sfx-btn', type: 'button', onclick: () => pick() }, 'Back'), h('span', { class: 'jv-grow' }),
        h('button', { class: 'sfx-btn', type: 'button', onclick: () => dim.remove() }, 'Cancel'), h('button', { class: 'sfx-btn sfx-btn--pri', type: 'button', onclick: save }, 'Save')));
    name.focus();
  };
  pick();
}

/* an opportunity's own page, as Salesforce draws it, reading the Clavia request */
function sfxRecord(paint) {
  const r = sfxById(SFX.id); if (!r) { SFX.view = 'list'; return sfxList(paint); }
  const d = sfxDeal(r), w = sfxW();
  const fields = [['Account Name', r.counterparty, 1], ['Close Date', d.close || sfxDate(r.due)], ['Amount', d.value || '—'], ['Owner', r.submitter, 1]];   /* only what Salesforce itself has: the contract's status, whose move and the lawyer are Clavia's, and are read there */
  const stages = ['Qualification', 'Needs Analysis', 'Proposal', 'Negotiation', 'Closed']; const at = Math.max(0, stages.findIndex(s => s.toLowerCase() === String(d.stage || 'Negotiation').toLowerCase())); const cur = at < 0 ? 3 : at;
  const tabs = [['activity', 'Activity'], ['details', 'Details'], ['requests', 'Contract Requests']];
  /* the opportunity's requests: its own, and the ones raised from it */
  const reqIds = () => { const key = r.sfOpp || r.id; return sfxAllReqs().filter(x => x.id === r.id || x.sfOpp === key).map(x => x.id); };
  /* Clavia's own form, as a modal over this page, filled from the deal; the request is made when it is submitted */
  const newRequest = () => { const pre = { modal: true, title: d.name || r.title, counterparty: r.counterparty, extra: { submitter: r.submitter, team: 'Sales', deal: d.name || r.title, source: 'salesforce', sfOpp: r.sfOpp || r.id, dealInfo: d } };
    SFX.prev = 'record'; SFX.view = 'record'; SFX.modal = true;
    try { w.eval("MX.intake.oppList = null; MX.intake.open = null; go('intake'); document.documentElement.classList.add('is-modal'); document.querySelector('.mx-rqf-dim')?.remove(); setTimeout(() => requestForm(" + JSON.stringify(pre) + "), 60)"); } catch (e) { /* the frame is still loading */ }
    paint(); };
  SFX.newRequest = newRequest;
  const useClavia = (tab) => { SFX.prev = 'record'; SFX.view = 'clavia';
    try {
      if (tab === 'requests') { w.eval("MX.intake.open = null; MX.intake.oppList = " + JSON.stringify(reqIds()) + "; go('intake')"); paint(); return; }
      if (r.opp) { /* no request yet: Clavia's own form opens over this page, filled from the deal; the request is made when it is submitted */
        const pre = { modal: true, title: d.name || r.title, counterparty: r.counterparty, extra: { submitter: r.submitter, team: 'Sales', deal: d.name || r.title, source: 'salesforce', sfOpp: r.id, dealInfo: d } };
        SFX.view = 'record'; SFX.modal = true;
        w.eval("document.documentElement.classList.add('is-modal'); document.querySelector('.mx-rqf-dim')?.remove(); MX.intake.oppList = null; MX.intake.open = null; go('intake'); setTimeout(() => requestForm(" + JSON.stringify(pre) + "), 60)");
      } else w.eval("MX.intake.oppList = null; MX.intake.open = '" + r.id + "'; MX.intake.tab = '" + (tab || 'details') + "'; go('intake')");
    } catch (e) { /* the frame is still loading */ } paint(); };
  /* the Contract Requests tab shows Clavia's own intake list, narrowed to this opportunity, in the tab */
  const showList = () => { try { w.eval("MX.intake.open = null; MX.intake.oppList = " + JSON.stringify(reqIds()) + "; go('intake')"); } catch (e) { /* loading */ } };
  /* one of this opportunity's requests, opened in Clavia */
  /* a request opens on its document (the L2 page: document, Ask Clavia, Comments), or on its overview when it has none yet */
  const openReq = SFX.openReq = (id) => { SFX.prev = 'record'; SFX.view = 'clavia'; try { w.eval("MX.intake.oppList = null; const hasDoc = mxDocuments(mxIntake().find(x => x.id === '" + id + "')).length > 0; MX.intake.open = hasDoc ? '" + id + "/comments' : '" + id + "'; MX.intake.tab = 'summary'; go('intake')"); } catch (e) { /* loading */ } paint(); };
  if (SFX.tab === 'requests' && SFX.reqUi() === 'clavia' && !SFX.modal) showList();
  const body = SFX.tab === 'details' ? sfxDetails(r, d, useClavia) : SFX.tab === 'requests' ? (SFX.reqUi() === 'clavia' ? sfxRequestsClavia() : sfxRequests(reqIds(), openReq, newRequest)) : sfxActivity(r, d);
  return h('div', { class: 'sfx-page' },
    h('button', { class: 'sfx-crumb', type: 'button', onclick: () => { SFX.view = 'list'; paint(); } }, '‹ Opportunities'),
    h('div', { class: 'sfx-card sfx-opp' }, h('div', { class: 'sfx-opp-t' }, h('span', { class: 'sfx-ico' }), h('div', {}, h('small', {}, 'Opportunity'), h('h1', {}, d.name || r.deal || r.title)),
      h('span', { class: 'jv-grow' }), ...['Follow', 'Edit'].map(b => h('button', { class: 'sfx-btn', type: 'button' }, b))),
      h('div', { class: 'sfx-opp-f' }, ...fields.map(([k, v, l]) => h('div', {}, h('small', {}, k), h('span', { class: l ? 'sfx-a' : '' }, v))))),
    h('div', { class: 'sfx-card' }, h('div', { class: 'sfx-path' }, ...stages.map((s, i) => h('span', { class: 'sfx-path-s' + (i < cur ? ' is-done' : i === cur ? ' is-on' : '') }, s)))),
    h('div', { class: 'sfx-card sfx-tabs' + (SFX.tab === 'requests' ? ' is-fill' : '') }, h('div', { class: 'sfx-tabbar' }, ...tabs.map(([k, t]) => h('button', { class: 'sfx-tab' + (SFX.tab === k ? ' is-on' : ''), type: 'button', onclick: () => { SFX.tab = k; paint(); } }, t))), h('div', { class: 'sfx-pane' }, body)));
}

/* Contract Requests: the opportunity's requests in Clavia, as a related list in the tab; a row opens in Clavia, New Request is Clavia's own form */
function sfxRequests(ids, openReq, newRequest) {
  const all = sfxAllReqs(), mine = ids.map(id => all.find(x => x.id === id)).filter(Boolean);
  const ST = { new: 'New', progress: 'In progress', waiting: 'Waiting', done: 'Completed', cancelled: 'Cancelled' };
  const f = SFX.rq || (SFX.rq = { view: 'open', find: '', status: '', who: '', due: '', src: '' });
  const srcOf = (x) => ({ slack: 'Slack', outlook: 'Outlook', gmail: 'Gmail', salesforce: 'Salesforce' }[x.source] || (x.source ? String(x.source).replace(/^\w/, c => c.toUpperCase()) : 'Manual'));
  const closed = (x) => ['done', 'cancelled'].includes(x.status);
  const day = 864e5, now = Date.now();
  const list = mine.filter(x => (f.view === 'all' || !closed(x)) && (!f.src || srcOf(x) === f.src) && (!f.status || x.status === f.status) && (!f.who || (x.attorney || 'Unassigned') === f.who)
    && (!f.due || (f.due === 'overdue' ? (x.due && Date.parse(x.due) < now && !['done', 'cancelled'].includes(x.status)) : (x.due && Date.parse(x.due) >= now && Date.parse(x.due) < now + 7 * day)))
    && (!f.find.trim() || [x.id, x.title, x.attorney, x.submitter, ST[x.status]].join(' ').toLowerCase().includes(f.find.trim().toLowerCase())))
    .sort((a, b) => String(b.created).localeCompare(String(a.created)));
  const repaint = () => SFX.paint();
  /* the row's three dots: open it, or delete it */
  const rowMenu = (x) => {
    const b = h('button', { class: 'sfx-dots', type: 'button', 'aria-label': `Actions for ${x.id}`, title: `Actions for ${x.id}`, onclick: (e) => { e.stopPropagation(); mxGlyphs();
      menu(b, [{ label: 'Open', icon: 'files', run: () => openReq(x.id) }, { rule: true },
        { label: 'Delete', icon: 'trash', danger: true, run: () => pbConfirm({ title: `Delete ${x.id}?`, lead: 'The request and its documents are removed.', action: 'Delete', run: () => {
          const w = sfxW(); try { w.eval("(() => { const l = mxIntake(), i = l.findIndex(x => x.id === '" + x.id + "'); if (i >= 0) { l.splice(i, 1); save(); } })()"); } catch (er) { /* loading */ }
          pbToast(`${x.id} deleted`); repaint(); } }) }]); },
      html: '<svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor"><circle cx="3" cy="8" r="1.300"/><circle cx="8" cy="8" r="1.300"/><circle cx="13" cy="8" r="1.300"/></svg>' });
    return b;
  };
  /* a filter is a button that says what it is set to, and opens the choices below it */
  const dd = (key, label, opts) => {
    const cur = opts.find(([v]) => v === f[key]) || opts[0];
    const b = h('button', { class: 'sfx-dd' + (f[key] && key !== 'view' ? ' is-set' : ''), type: 'button', 'aria-haspopup': 'menu',
      onclick: (e) => { e.stopPropagation(); menu(b, opts.map(([v, t]) => ({ label: t, tick: f[key] === v, run: () => { f[key] = v; repaint(); } }))); } },
      h('span', {}, key === 'view' ? cur[1] : f[key] ? `${label}: ${cur[1]}` : label), h('span', { class: 'sfx-dd-c', html: '<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6.500 8 10.500l4-4"/></svg>' }));
    return b;
  };
  const people = [...new Set(mine.map(x => x.attorney || 'Unassigned'))];
  const find = h('input', { class: 'sfx-find', type: 'search', placeholder: 'Search this list…', value: f.find, 'aria-label': 'Search this list',
    oninput: (e) => { f.find = e.target.value; const c = e.target.selectionStart; repaint(); const n = document.querySelector('.sfx-dh--bar .sfx-find'); n?.focus(); n?.setSelectionRange(c, c); } });
  const bar = h('div', { class: 'sfx-reqs-bar' },
    dd('view', 'View', [['open', `Open (${mine.filter(x => !closed(x)).length})`], ['all', `All (${mine.length})`]]),
    dd('status', 'Status', [['', 'All statuses'], ...Object.entries(ST).filter(([k]) => mine.some(x => x.status === k)).map(([k, t]) => [k, t])]),
    dd('who', 'Assigned to', [['', 'All assignees'], ...people.map(n => [n, n])]),
    dd('due', 'Due date', [['', 'Any due date'], ['overdue', 'Overdue'], ['week', 'Next 7 days']]));
  return h('div', { class: 'sfx-pad sfx-pad--req' }, h('div', { class: 'sfx-dh sfx-dh--bar' }, bar, h('span', { class: 'jv-grow' }), find, h('button', { class: 'sfx-btn', type: 'button', onclick: newRequest }, 'New Request')),
    list.length ? h('div', { class: 'sfx-table sfx-reqs' }, h('div', { class: 'sfx-tr sfx-th' }, ...['Request #', 'Request', 'Status', 'Assigned to', 'Submitted by', 'Created on', 'Due date', ''].map(t => h('span', {}, t))),
      ...list.map(x => h('div', { class: 'sfx-tr', tabindex: '0', onclick: () => openReq(x.id), onkeydown: (e) => { if (e.key === 'Enter' && e.target === e.currentTarget) e.currentTarget.click(); } },
        h('span', { class: 'sfx-a' }, x.id), h('span', { class: 'sfx-a' }, x.title), h('span', {}, ST[x.status] || 'In Progress'), h('span', {}, x.attorney || 'Unassigned'), h('span', {}, x.submitter || '—'),
        h('span', {}, x.created ? sfxDate(x.created) : '—'), h('span', {}, x.due ? sfxDate(x.due) : '—'), rowMenu(x))))
      : h('p', { class: 'sfx-note' }, mine.length ? 'No contract requests match these filters.' : 'No contract requests yet. Click New Request to create one.'));
}

/* #sales2: Clavia's own intake list, as it is, in the tab */
function sfxRequestsClavia() {
  return h('div', { class: 'sfx-pad sfx-pad--req' }, h('div', { class: 'sfx-req-slot' }));
}

/* Activity: Salesforce's own, as it was: what happened to the opportunity itself */
function sfxActivity(r, d) {
  const items = [{ t: `${r.submitter} created this opportunity`, w: r.created }, { t: `Stage set to ${(d && d.stage) || 'Negotiation'}`, w: r.updated || r.created }, { t: `Close date set to ${(d && d.close) || sfxDate(r.due)}`, w: r.created }];
  return h('div', { class: 'sfx-pad' }, h('h3', {}, 'Activity'), h('div', { class: 'sfx-tl' }, ...items.map(a => h('div', { class: 'sfx-ev' }, h('span', { class: 'sfx-dot' }), h('div', {}, a.t), h('small', {}, a.w ? sfxWhen(a.w) : '')))));
}

/* Details: Salesforce's own opportunity fields, as they were, and one point: contracts are launched in Clavia */
function sfxDetails(r, d, useClavia) {
  const kv = (list) => h('div', { class: 'sfx-grid' }, ...list.map(([k, v]) => h('div', { class: 'sfx-kv' }, h('small', {}, k), h('span', {}, v || '—'))));
  const stage = (d && d.stage) || 'Negotiation', pct = d.prob || { Prospecting: '10%', Qualification: '10%', 'Needs Analysis': '20%', Discovery: '20%', Proposal: '50%', Negotiation: '75%', Closing: '90%', Renewal: '60%', 'Closed Won': '100%' }[stage] || '50%';
  const name = d.name || r.deal || r.title, type = d.type || (/renew/i.test(name || '') ? 'Renewal' : 'New Business');
  return h('div', { class: 'sfx-pad' },
    h('h3', {}, 'Opportunity Information'),
    kv([['Opportunity Owner', r.submitter], ['Opportunity Name', name], ['Account Name', r.counterparty], ['Type', type],
      ['Stage', stage], ['Probability (%)', pct], ['Amount', d.value && d.value !== '—' ? d.value : ''], ['Close Date', d.close || sfxDate(r.due)],
      ['Next Step', d.next], ['Lead Source', d.source], ...(type === 'Renewal' ? [['Contract being renewed', d.prior]] : [])]),
    h('h3', { class: 'sfx-h3' }, 'Description Information'),
    kv([['Description', d.desc]]),
    h('h3', { class: 'sfx-h3' }, 'System Information'),
    kv([['Created By', `${r.submitter}, ${sfxWhen(r.created || new Date())}`], ['Last Modified By', `${r.submitter}, ${sfxWhen(r.updated || r.created || new Date())}`]]));
}

/* Documents: Clavia's documents for the deal, as a related list */
function sfxDocuments(r, useClavia) {
  const docs = sfxDocs(r).filter(x => !/ v\d+ vs v\d+/.test(x.title));
  return h('div', { class: 'sfx-pad' }, h('div', { class: 'sfx-dh' }, h('h3', {}, `Documents (${docs.length})`), h('span', { class: 'jv-grow' }), h('button', { class: 'sfx-btn', type: 'button', onclick: () => useClavia('docs') }, 'Use Clavia')),
    docs.length ? h('div', { class: 'sfx-table sfx-docs' }, h('div', { class: 'sfx-tr sfx-th' }, ...['Document', 'Version', 'Last updated by', 'Updated'].map(t => h('span', {}, t))),
      ...docs.map(x => { const v = x.versions[x.versions.length - 1];
        return h('div', { class: 'sfx-tr', tabindex: '0', onclick: () => useClavia('docs'), onkeydown: (e) => { if (e.key === 'Enter') e.currentTarget.click(); } },
          h('span', { class: 'sfx-a' }, x.title.replace(/\.docx?$/i, '')), h('span', {}, 'v' + x.versions.length), h('span', {}, v.by || '—'), h('span', {}, v.when ? sfxDate(v.when) : '—')); }))
      : h('p', { class: 'sfx-note' }, 'No documents yet. Legal adds them in Clavia.'));
}

/* Team: the deal team, business and legal */
function sfxTeam(r) {
  const people = r.people || [];
  return h('div', { class: 'sfx-pad' }, h('h3', {}, `Deal team (${people.length})`), people.length ? h('div', { class: 'sfx-table sfx-team' }, h('div', { class: 'sfx-tr sfx-th' }, ...['Name', 'Role', 'Side'].map(t => h('span', {}, t))),
    ...people.map(p => h('div', { class: 'sfx-tr' }, h('span', { class: 'sfx-a' }, p.name), h('span', {}, p.role || '—'), h('span', {}, p.side === 'legal' ? 'Legal' : 'Business')))) : h('p', { class: 'sfx-note' }, 'No one yet.'));
}

/* Clavia itself, for legal's work: the running app, with a way back */
function sfxClavia(frame, paint) {
  return h('div', { class: 'sfx-page sfx-cl' }, h('div', { class: 'sfx-card sfx-clavia' },
    h('div', { class: 'sfx-clbar' }, h('button', { class: 'sfx-back', type: 'button', onclick: () => { SFX.view = SFX.prev || 'list'; paint(); } }, '‹ Back to Salesforce'), h('span', { class: 'sfx-in' }, 'Clavia')),
    h('div', { class: 'sfx-slot' })));
}

/* The floating Clavia: a small chat in the corner, from any page. It answers from the playbook, about the opportunity you are on. */
function sfxBot() {
  const msgs = h('div', { class: 'sfx-bot-msgs' });
  const inp = h('input', { class: 'sfx-bot-in', type: 'text', placeholder: 'Ask about this deal…', 'aria-label': 'Ask Clavia', autocomplete: 'off' });
  const ask = (text) => {
    text = String(text || '').trim(); if (!text) return;
    sugg.remove();
    msgs.append(h('div', { class: 'sfx-bot-m is-me' }, text));
    const r = sfxById(SFX.id) || { counterparty: '' };
    let ans; try { ans = mxSalesAnswer(r, text); } catch (e) { ans = 'I answer from the playbook. Try “Can I offer net-60?”'; }
    const [say, paste] = String(ans).split(/\n\nPaste: /);
    const m = h('div', { class: 'sfx-bot-m' }, h('span', {}, say));
    if (paste) m.append(h('div', { class: 'sfx-bot-paste' }, paste.replace(/^“|”$/g, '')));
    setTimeout(() => { msgs.append(m); msgs.scrollTop = msgs.scrollHeight; }, 350);
    inp.value = ''; msgs.scrollTop = msgs.scrollHeight;
  };
  const sugg = h('div', { class: 'sfx-bot-sg' }, ...['Can I offer net-60?', 'What is our liability cap?', 'What if they want Scots law?'].map(t => h('button', { type: 'button', onclick: () => ask(t) }, t)));
  msgs.append(h('div', { class: 'sfx-bot-m' }, 'Hi. I answer from the legal playbook, so you know what you can say yes to.'), sugg);
  const side = h('div', { class: 'sfx-side' });
  const closeIt = () => { if (root.dataset.place === 'sidebar') { side.classList.remove('is-open'); root.classList.remove('is-side-open'); } else card.hidden = true; };
  const card = h('div', { class: 'sfx-bot-card', role: 'dialog', 'aria-label': 'Ask Clavia', hidden: true, onkeydown: (e) => { if (e.key === 'Escape' && !card.hidden && (root.dataset.place !== 'sidebar' || side.classList.contains('is-open'))) { closeIt(); fab.focus(); } } },
    h('div', { class: 'sfx-bot-hd' }, quillEl('static', { cls: 'sfx-bot-q' }), h('b', {}, 'Ask Clavia'), h('span', { class: 'jv-grow' }),
      h('button', { class: 'sfx-bot-x', type: 'button', 'aria-label': 'Close', onclick: () => closeIt(), html: '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M4 4l8 8M12 4l-8 8"/></svg>' })),
    msgs,
    h('form', { class: 'sfx-bot-f', onsubmit: (e) => { e.preventDefault(); ask(inp.value); } }, inp, h('button', { class: 'sfx-bot-go', type: 'submit', 'aria-label': 'Send', html: '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 13V3M3.500 7.500 8 3l4.500 4.500"/></svg>' })));
  const fab = h('button', { class: 'sfx-bot-fab', type: 'button', 'aria-label': 'Ask Clavia', title: 'Ask Clavia', onclick: () => SFX.botToggle() }, quillEl('static', { cls: 'sfx-bot-fq' }));
  const root = h('div', { class: 'sfx-bot' }, card, fab);
  const api = { el: root, card, fab,
    /* the card goes back to its corner before the page repaints, so a repaint never throws it away */
    home: () => { if (card.parentElement !== root) root.insertBefore(card, fab); },
    /* where Ask Clavia sits: float (today), inline (under the list), modal, dock (a utility-bar tab), drawer (slides in from the right), sidebar (a column of the record page), popover (hangs under the button). #sales2 keeps the list in Clavia's frame, so the three in-tab ones fall back to float there. */
    apply: () => { const inTab = ['inline', 'sidebar', 'popover'].includes(SFX.bot); const p = SFX.v2 && inTab ? 'float' : SFX.bot; root.dataset.place = p; card.classList.toggle('is-inline', p === 'inline'); card.classList.toggle('is-pop', p === 'popover');
      if (p !== 'popover') card.style.cssText = ''; api.home();
      const onReqs = SFX.view === 'record' && SFX.tab === 'requests';
      api.region(p);
      if (p === 'inline') { const pane = document.querySelector('.sfx-pane'); if (pane && onReqs) pane.append(card); }
      if (p !== 'sidebar') { side.classList.remove('is-open'); root.classList.remove('is-side-open'); }
      if (p === 'sidebar') { const pane = document.querySelector('.sfx-pane'); if (pane && onReqs) { pane.classList.add('has-side'); card.hidden = false; side.append(card); pane.append(side); api.fit(); } }
      if (p === 'popover') api.pop(); },
    /* the widget: the room Salesforce gives our component. A size picked in the switch strip limits the Contract Requests tab (or, for the sidebar, the sidebar slot) to that width and height. */
    region: (p) => { const [w, h] = (SFX.wsize || '').split('x').map(Number); const tabs = document.querySelector('.sfx-tabs');
      if (tabs) { tabs.classList.toggle('is-region', !!w); tabs.style.width = w ? w + 'px' : ''; tabs.style.height = h ? h + 'px' : ''; tabs.style.minHeight = h ? '0' : ''; tabs.style.overflow = w ? 'auto' : ''; } },
    /* the feather is part of the widget: it sits in the bottom-right corner of the Contract Requests tab, inside what is visible of it, and nowhere else */
    anchor: () => { const t = document.querySelector('.sfx-tabs'); if (!t || root.classList.contains('is-off')) return; const r = t.getBoundingClientRect();
      root.style.right = Math.max(8, innerWidth - Math.min(r.right, innerWidth) + 16) + 'px'; root.style.bottom = Math.max(8, innerHeight - Math.min(r.bottom, innerHeight) + 16) + 'px'; api.pop(); },
    /* a wide widget splits (the list gives way); a small one (under 700 px) slides the chat over the table, by stacking both in one grid cell */
    fit: () => { const pane = document.querySelector('.sfx-pane.has-side'); if (pane) pane.classList.toggle('is-over', pane.clientWidth < 700); },
    /* the popover hangs under the Ask Clavia button, and stays inside the window */
    pop: () => { if (SFX.bot !== 'popover' || card.hidden) return; const f = fab.getBoundingClientRect(), w = Math.min(320, innerWidth - 16), h2 = Math.max(160, Math.min(300, f.top - 16));
      Object.assign(card.style, { position: 'fixed', width: w + 'px', height: h2 + 'px', maxHeight: 'none', top: Math.max(8, f.top - 8 - h2) + 'px', left: Math.max(8, Math.min(f.right - w, innerWidth - w - 8)) + 'px', right: 'auto', bottom: 'auto', zIndex: 2 }); } };
  SFX.botToggle = () => {
    /* the sidebar opens inside the widget: the list gives way and the chat grows in beside it */
    if (root.dataset.place === 'sidebar') { const on = side.classList.toggle('is-open'); root.classList.toggle('is-side-open', on); if (on) setTimeout(() => inp.focus(), 300); return; }
    card.hidden = !card.hidden; if (!card.hidden) { api.pop(); inp.focus(); if (SFX.bot === 'inline') card.scrollIntoView({ block: 'nearest' }); } };
  addEventListener('resize', () => { api.fit(); api.anchor(); }); addEventListener('scroll', () => api.anchor(), true);
  return api;
}

/* A prototype-only switch, outside the Salesforce page: try each place Ask Clavia could open, and resize the window to see it fit */
function sfxPlaceSwitch(bot) {
  const opts = [['float', 'Floating (today)'], ['inline', 'Inline panel'], ['modal', 'Modal'], ['dock', 'Utility bar'], ['drawer', 'Slide-over'], ['sidebar', 'Page sidebar'], ['popover', 'Popover']];
  const btns = opts.map(([k, t]) => h('button', { type: 'button', class: SFX.bot === k ? 'is-on' : '', onclick: () => {
    SFX.bot = k; try { sessionStorage.setItem('sfx-bot-place', k); } catch (e) { /* kept for this tab only */ }
    bot.card.hidden = true; btns.forEach((b, i) => b.classList.toggle('is-on', opts[i][0] === k)); SFX.paint && SFX.paint(); } }, t));
  const sizes = [['', 'Whole page'], ['600x520', '600 x 520'], ['480x420', '480 x 420'], ['360x360', '360 x 360'], ['300x300', '300 x 300'], ['260x240', '260 x 240']];
  const sel = h('select', { class: 'sfx-wsize', 'aria-label': 'Widget size', onchange: (e) => { SFX.wsize = e.target.value; try { sessionStorage.setItem('sfx-wsize', SFX.wsize); } catch (x) { /* this tab only */ } SFX.paint && SFX.paint(); } }, ...sizes.map(([v, t]) => h('option', { value: v, selected: SFX.wsize === v ? true : null }, t)));
  return h('div', { class: 'sfx-place', 'aria-label': 'Prototype: where Ask Clavia opens' }, h('span', {}, 'Ask Clavia opens as'), ...btns, h('span', { class: 'sfx-place-sp' }, 'Widget size'), sel);
}

register('sales', () => { SFX.v2 = false; return salesView(); });
register('sales2', () => { SFX.v2 = true; return salesView(); });
