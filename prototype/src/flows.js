/* ------------------------------------------------------------------
   Every flow, in one list.

   A prototype is only worth what somebody can be shown in it, and the
   addresses that reach each piece are written in the comments at the
   top of a dozen files. This is that knowledge as a control: one
   dropdown above your own name in the rail, grouped the way the app is
   grouped, each line landing on a thing worth looking at rather than
   on an empty list.

   Two kinds of line:
     · a `go` lands somewhere, by address or by opening a record
     · a `run` sets something up first, because a journey that starts
       with attaching two things cannot be reached by an address

   It is a demo aid, so it says so: FLOWS_ON is the one switch.
------------------------------------------------------------------ */

const FLOWS_ON = true;

const FLOWS = [
  { group: 'The chat', items: [
    { n: 'New chat', go: () => go('home') },
    { n: 'Redline a document against a playbook', run: () => flowRedline(),
      note: 'Attaches a contract and a playbook, then asks' },
    { n: 'A finished conversation', go: () => (location.hash = '#chat/ses-red') },
    { n: 'A conversation with colleagues in it', go: () => (location.hash = '#chat/ses-team') },
    { n: 'One that wrote a document', go: () => (location.hash = '#chat/ses-mail-inline') },
    { n: 'One that built a deck', go: () => (location.hash = '#chat/ses-deck') },
  ] },

  { group: 'Redlines and reviews', items: [
    { n: 'Acme — their redline of our MSA', go: () => mxOpen('requests', 'REQ-149') },
    { n: 'Acme — the implementation SOW', go: () => mxOpen('requests', 'REQ-152') },
    { n: 'Birch Labs — NDA on their paper', go: () => mxOpen('requests', 'REQ-151') },
    { n: 'Kestrel — supplier agreement', go: () => mxOpen('requests', 'REQ-150') },
    { n: 'Harbor Retail — their changes to our DPA', go: () => mxOpen('requests', 'REQ-146') },
    { n: 'A playbook that covers none of it', note: 'The empty case',
      go: () => (location.search = '?review=unmatched') },
  ] },

  { group: 'Playbooks and templates', items: [
    { n: 'Playbooks', go: () => go('playbooks') },
    { n: 'Build a playbook with AI', go: () => (location.hash = '#playbooks/new') },
    { n: 'Templates', go: () => go('templates') },
  ] },

  { group: 'The work', items: [
    { n: 'Requests', go: () => go('intake') },
    { n: 'Contracts', go: () => go('requests') },
    { n: 'Repository', go: () => go('repository') },
    { n: 'Projects', go: () => go('projects') },
  ] },

  { group: 'Agents', items: [
    { n: 'Agents', go: () => go('agents') },
    { n: 'Build an agent', go: () => (location.hash = '#agents/new') },
  ] },

  { group: 'Elsewhere', items: [
    { n: 'Horizon — the standing watch', note: 'Hidden from the rail',
      go: () => (location.hash = '#horizon') },
    { n: 'Settings', go: () => (location.hash = '#settings/general') },
    { n: 'Connectors', go: () => (location.hash = '#settings/connectors') },
  ] },
];

/* ── the one journey an address cannot reach ──────────────────────
   It begins with two things attached, so the line attaches them and
   asks, exactly as a person would. */
function flowRedline() {
  const doc = (typeof RP_ROWS !== 'undefined' && RP_ROWS[0] && RP_ROWS[0][1])
    || 'Alpen Bank Master Services Agreement';
  const pb = (typeof rdPlaybooks === 'function' ? rdPlaybooks() : [])
    .find(b => /saas/i.test(b.id)) || { name: 'SaaS subscription agreement' };
  if (typeof PK_SRC_ON !== 'undefined') PK_SRC_ON = [];
  go('home');
  setTimeout(() => startThread('Redline this against our playbook', {
    pills: [
      { kind: 'file', icon: 'doc', label: doc },
      { kind: 'source', icon: 'playbooks', label: pb.name },
    ],
  }), 60);
}

/* ── the control ─────────────────────────────────────────────── */
function flowsButton() {
  const b = h('button', {
    class: 'flows-btn', type: 'button', 'aria-haspopup': 'menu',
    title: 'Every flow in the prototype',
    onclick: (e) => { e.stopPropagation(); flowsMenu(e.currentTarget); },
  },
    h('span', { class: 'flows-ic', 'aria-hidden': 'true',
      html: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" '
          + 'stroke-linecap="round" stroke-linejoin="round">'
          + '<circle cx="6" cy="6" r="2.4"/><circle cx="18" cy="12" r="2.4"/>'
          + '<circle cx="6" cy="18" r="2.4"/>'
          + '<path d="M8.4 6h4.2a3 3 0 0 1 3 3v.6M8.4 18h4.2a3 3 0 0 0 3-3v-.6"/></svg>' }),
    h('span', { class: 'flows-t' }, 'Flows'),
    h('span', { class: 'caret', 'aria-hidden': 'true' }));
  return b;
}

function flowsMenu(anchor) {
  document.querySelector('.flows-menu')?.remove();
  const menu = h('div', { class: 'flows-menu', role: 'menu' });

  for (const sec of FLOWS) {
    menu.append(h('p', { class: 'flows-sec' }, sec.group));
    for (const it of sec.items) {
      menu.append(h('button', {
        class: 'flows-row', type: 'button', role: 'menuitem',
        onclick: (e) => {
          e.stopPropagation();
          shut();
          /* a run sets something up and then lands; a go only lands */
          (it.run || it.go)();
        },
      },
        h('span', { class: 'flows-n' }, it.n),
        it.note ? h('span', { class: 'flows-note' }, it.note) : null));
    }
  }

  const shut = () => {
    menu.remove();
    document.removeEventListener('click', shut);
    document.removeEventListener('keydown', onKey, true);
  };
  const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); shut(); } };

  document.body.append(menu);
  /* it hangs off the rail, upward, because the rail's foot is where it
     lives and there is never room below it */
  const r = anchor.getBoundingClientRect();
  /* tall enough to read, never the whole window: a menu that runs edge
     to edge stops looking like a menu. It hangs down from the control,
     which sits at the top of the rail, and is pinned to a place that
     fits if the window is short. */
  const h2 = Math.min(menu.offsetHeight, innerHeight - 28, 560);
  menu.style.maxHeight = h2 + 'px';
  menu.style.left = Math.round(r.left) + 'px';
  menu.style.top = Math.round(Math.min(r.bottom + 6, innerHeight - 14 - h2)) + 'px';

  menu.addEventListener('click', (e) => e.stopPropagation());
  setTimeout(() => {
    document.addEventListener('click', shut);
    document.addEventListener('keydown', onKey, true);
  }, 0);
}
