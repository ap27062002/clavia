/* ── Deployments: Clavia in Slack and Gmail ─────────────────────────
   Opened from the avatar popover, under Settings, or at #deployments.
   A dialog with the channels down the left (Slack and Gmail only; Teams
   and Outlook are out for now) and the chosen one on the right.

   Screens follow the design "Clavia Settings – Channels tab". The steps
   follow the platform's real flow (brief of 21 Nov 2026): tokens make a
   connection, Clavia is deployed to it, and Slack then needs its webhook
   URL pasted under Event Subscriptions. Gmail needs a sign-in only.

   Everything here is sample data, in memory, gone on reload. Nothing is
   saved and nothing is sent. "Not decided" marks parts of the design no
   backend supports yet; the PM team decides them. The "Preview state"
   control is for the prototype only: it jumps a channel to any state. */

const DP_CHANNELS = [
  { id: 'slack', name: 'Slack', logo: 'slack', by: 'Roger Bennett',
    blurb: 'Let your team send requests to Clavia from Slack.',
    offNote: 'Connect Slack to choose how people reach Clavia: direct messages, @mentions or dedicated channels.' },
  { id: 'teams', name: 'Microsoft Teams', logo: 'teams', by: 'Grace Coleman', soon: true,
    blurb: 'Let your team send requests to Clavia from Teams.',
    offNote: 'Teams is not open yet. The same ways in as Slack — direct messages, @mentions and dedicated channels — are being built.' },
  { id: 'word', name: 'Microsoft Word', logo: 'word', by: 'Matt Rivera',
    blurb: 'Review and redline in Word itself, beside the document.',
    offNote: 'Turn this on to publish the Clavia add-in to your organisation, so it appears in every lawyer’s Word.' },
  { id: 'gmail', name: 'Gmail', logo: 'gmail', by: 'Roger Bennett',
    blurb: 'Clavia picks up intake requests sent to your team inbox in Gmail.',
    offNote: 'Set the intake inbox and choose who is always copied on replies.' },
  { id: 'outlook', name: 'Outlook', logo: 'outlook', by: 'Grace Coleman',
    blurb: 'Clavia picks up intake requests sent to your team inbox in Outlook.',
    offNote: 'Set the intake inbox and choose who is always copied on replies.' },
];

const dpChan = (id) => DP_CHANNELS.find(c => c.id === id);
const dpLogo = (c, cls) => h('img', { class: cls, src: brandSrc(c.logo), alt: '', 'aria-hidden': 'true' });

const DP_STATES = [['off', 'Not connected'], ['deploying', 'Deploying'], ['live', 'Live'], ['paused', 'Paused'], ['failed', 'Failed']];

/* made up, every one of them */
const DP_SAMPLE = {
  webhook: 'https://webhooks.example/api/slack/workflow/connections/data/sample-id/1',
  inbox: 'legal@unifyapps.com',
  slackFail: 'The bot token was rejected by Slack',
  gmailFail: 'Google did not let Clavia read this inbox. A Google Workspace admin may need to allow the app.',
  channels: ['#legal-requests', '#contracts', '#procurement-legal', '#deal-desk'],
  people: [
    { name: 'Roger Bennett', email: 'roger.bennett@unifyapps.com' },
    { name: 'Grace Coleman', email: 'grace.coleman@unifyapps.com' },
    { name: 'Matt Rivera', email: 'matt.rivera@unifyapps.com' },
    { name: 'Legal ops', email: 'legal-ops@unifyapps.com' },
    { name: 'Contracts desk', email: 'contracts@unifyapps.com' },
  ],
};

/* connections already made on the tenant — the platform owns these, not Clavia.
   Making one opens the platform's own connection page, where the tokens are
   entered; Clavia only picks which connection to deploy to. */
const DP_CONNS = {
  slack: [
    { id: 'sl-1', name: 'Lumen workspace', st: 'ok' },
    { id: 'sl-2', name: 'Lumen sandbox', st: 'ok' },
    { id: 'sl-3', name: 'Legal ops (old)', st: 'bad' },
  ],
};

/* the events Slack must send to the webhook */
const DP_EVENTS = ['app_mention', 'message.channels', 'message.groups', 'message.im'];

const DP_STEPS = ['Download the Clavia app', 'Create an app in your Slack workspace', 'Choose a connection',
  'Connect Slack to Clavia'];

const dpFresh = (id) => id === 'gmail' || id === 'outlook'
  ? { st: 'off', step: 0, inbox: '', cc: [], custom: false, customErr: false, conn: null }
  : id === 'word'
  ? { st: 'off', step: 0 }
  : id === 'slack'
  ? { st: 'off', step: 0, conn: null, digest: false, digestAt: '9:00 am', mine: true, methods: { dm: true, mention: true, channel: false }, chans: [], custom: false }
  : { st: 'off', step: 0, conn: null, inbox: '', cc: [], custom: false, customErr: false };

const DP = { tab: 'slack', page: false, open: null, backTo: null, reconn: null, word: dpFresh('word'), menu: null, signIn: false, newConn: false, timer: 0, el: null, slack: dpFresh('slack'), gmail: dpFresh('gmail'), teams: { st: 'off' }, outlook: { st: 'off' } };

const DP_SVG = {
  chat: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.4A8 8 0 1 1 21 12z"/></svg>',
  mail: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 7l8.5 6 8.5-6"/></svg>',
  check: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>',
  x: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  xs: '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  chev: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
  plus: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  out: '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
  warn: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.5v.01"/></svg>',
  eye: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/></svg>',
  link: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 14.5a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1.2 1.2"/><path d="M14.5 9.5a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.2-1.2"/></svg>',
  dm: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a7.5 7.5 0 0 1-10.9 6.7L4 20l1.3-4.3A7.5 7.5 0 1 1 21 11.5z"/></svg>',
  at: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.6"/><path d="M15.6 12v1.6a2.7 2.7 0 0 0 5.4 0V12a9 9 0 1 0-3.6 7.2"/></svg>',
  hash: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M9.5 4L7.8 20M16.2 4l-1.7 16M4.5 9h15M3.8 15h15"/></svg>',
  clock: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 1.8"/></svg>',
  bell: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M18 9a6 6 0 1 0-12 0c0 5-2 6.5-2 6.5h16S18 14 18 9z"/><path d="M13.7 19a2 2 0 0 1-3.4 0"/></svg>',
  pause: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9.5 7v10M14.5 7v10"/></svg>',
};

const dpSpin = () => h('span', { class: 'sx-spin', 'aria-hidden': 'true' });

/* the coarse state a channel shows in the list */
function dpCoarse(id) {
  /* the Email page stands for both providers */
  if (id === 'email') return ['gmail', 'outlook'].map(dpCoarse).find(k => k !== 'off') || 'off';
  const st = DP[id]?.st;
  if (st === 'deploying') return 'deploying';
  if (st === 'live' || st === 'paused' || st === 'failed') return st;
  return 'off';
}

/* taking a connection away: anything deployed over it stops */
function dpConnDel(base, cn) {
  pbConfirm({
    title: `Delete “${cn.name}”?`,
    lead: 'Any plugin deployed over this connection stops working until it is pointed at another one.',
    action: 'Delete',
    run: () => {
      const list = dpConns(base);
      const i = list.indexOf(cn);
      if (i > -1) list.splice(i, 1);
      for (const k of Object.keys(DP)) if (DP[k] && DP[k].conn === cn.id) DP[k].conn = null;
      dpPaint();
      pbToast(`${cn.name} is deleted`);
    },
  });
}

const dpConnDelBtn = (base, cn) => h('button', { class: 'dp-conn-del', type: 'button', 'aria-label': 'Delete ' + cn.name,
  'data-tip': 'Delete connection', html: DP_SVG.xs,
  onclick: (e) => { e.stopPropagation(); dpConnDel(base, cn); } });

/* the connections a plugin can be deployed over, and the way to make one */
const dpConns = (base) => (DP_CONNS[base] ||= []);

function dpPickConn(c, x, next) {
  const base = c.base || c.id;
  const list = dpConns(base);
  const good = list.filter(cn => cn.st !== 'bad');
  if (!x.conn && good.length) x.conn = good[0].id;
  const oauth = base === 'gmail' || base === 'outlook';
  const add = h('button', { class: 'dp-btn', type: 'button',
    onclick: () => {
      DP.backTo = DP.open; DP.open = null;
      if (oauth) DP.signIn = c.id; else DP.newConn = c.id;
      dpPaint();
    } },
    h('span', { html: DP_SVG.plus, 'aria-hidden': 'true' }), 'Add a connection');

  if (!good.length) return h('div', { class: 'dp-stack' },
    h('div', { class: 'dp-empty' },
      h('p', {}, `There is no ${base === 'outlook' ? 'Outlook' : base === 'gmail' ? 'Gmail' : c.name} connection on this tenant yet.`), add));

  const row = (cn) => {
    const on = x.conn === cn.id;
    return h('button', { class: 'dp-conn-r' + (on ? ' is-on' : ''), type: 'button', role: 'radio', 'aria-checked': String(on),
      onclick: () => { x.conn = cn.id; if (oauth) x.inbox = cn.name; dpPaint(); } },
      h('span', { class: 'dp-radio' + (on ? ' is-on' : ''), 'aria-hidden': 'true' }),
      dpLogo(c, 'dp-conn-ic'),
      h('span', { class: 'dp-conn-n' }, cn.name),
      dpConnDelBtn(base, cn));
  };
  return h('div', { class: 'dp-stack' },
    h('div', { class: 'dp-conns', role: 'radiogroup', 'aria-label': `${c.name} connections` }, ...good.map(row)),
    h('div', { class: 'dp-acts' },
      h('button', { class: 'dp-btn is-primary', type: 'button', onclick: next }, 'Continue'), add));
}

/* a mailbox's setup: the connection, then on */
function dpMailSetup(c, x) {
  const steps = [
    ['Choose a connection', 'Pick the mailbox Clavia listens to, or add a new one.'],
    ['Turn it on', 'Clavia starts picking up requests sent to that inbox.'],
  ];
  const body = [
    () => dpPickConn(c, x, () => { x.step = 1; dpPaint(); }),
    () => h('div', { class: 'dp-acts' }, h('button', { class: 'dp-btn is-primary', type: 'button',
      onclick: () => { x.step = 2; x.st = 'live'; dpDone(`Clavia is listening to ${x.inbox || 'the inbox'}`); } }, 'Finish')),
  ];
  return [h('section', { class: 'dp-setup' },
    h('div', { class: 'dp-setup-h' }, h('span', { class: 'dp-h3' }, `Set up ${c.name}`)),
    h('ol', { class: 'dp-steps' }, ...steps.map(([title, line], i) => {
      const done = i < x.step, current = i === x.step;
      return h('li', { class: 'dp-step' + (done ? ' is-done' : current ? ' is-current' : '') },
        h('div', { class: 'dp-step-rail' },
          h('span', { class: 'dp-step-c', 'aria-hidden': 'true', html: done ? DP_SVG.check : null }, done ? null : String(i + 1)),
          i < steps.length - 1 ? h('span', { class: 'dp-step-line', 'aria-hidden': 'true' }) : null),
        h('div', { class: 'dp-step-m' },
          h('div', { class: 'dp-step-h' }, h('span', { class: 'dp-step-t' }, title)),
          h('span', { class: 'dp-step-s' }, line),
          current ? body[i]() : null));
    })))];
}

/* ══ a plugin added from the directory: the same three beats as the rest ══ */
const DP_GEN_STEPS = (c) => [
  ['Download the Clavia plugin', 'Get it from Settings › Get App & Extension.'],
  ['Choose a connection', `Pick the connection Clavia uses to reach ${c.name}, or make a new one.`],
  ['Turn it on', `Clavia starts working in ${c.name} for everyone you gave it to.`],
];

function dpGeneric(c) {
  const x = DP[c.id] ||= dpFresh(c.base || c.id);
  if (x.st === 'off') return [h('div', { class: 'dp-off' }, c.offNote || `Turn this on to set ${c.name} up.`)];
  const settled = ['live', 'paused'].includes(x.st);
  const steps = DP_GEN_STEPS(c);
  const out = [];
  if (x.st === 'paused') out.push(dpBanner('paused', `Clavia isn’t answering in ${c.name}`, { label: 'Resume', run: () => { x.st = 'live'; dpPaint(); } }));
  const body = [
    () => h('div', { class: 'dp-acts' },
      h('button', { class: 'dp-btn', type: 'button', onclick: () => stGo('apps') }, 'Open Get App & Extension'),
      h('button', { class: 'dp-btn is-primary', type: 'button', onclick: () => { x.step = 1; dpPaint(); } }, 'I’ve got it')),
    () => dpPickConn(c, x, () => { x.step = 2; dpPaint(); }),
    () => h('div', { class: 'dp-acts' },
      h('button', { class: 'dp-btn is-primary', type: 'button', onclick: () => { x.step = 3; x.st = 'live'; dpDone(`Clavia is live in ${c.name}`); } }, 'Finish')),
  ];
  out.push(h('section', { class: 'dp-setup' },
    h('div', { class: 'dp-setup-h' }, h('span', { class: 'dp-h3' }, `Set up ${c.name}`)),
    h('ol', { class: 'dp-steps' }, ...steps.map(([title, line], i) => {
      const done = i < x.step, current = i === x.step && !settled;
      return h('li', { class: 'dp-step' + (done ? ' is-done' : current ? ' is-current' : '') },
        h('div', { class: 'dp-step-rail' },
          h('span', { class: 'dp-step-c', 'aria-hidden': 'true', html: done ? DP_SVG.check : null }, done ? null : String(i + 1)),
          i < steps.length - 1 ? h('span', { class: 'dp-step-line', 'aria-hidden': 'true' }) : null),
        h('div', { class: 'dp-step-m' },
          h('div', { class: 'dp-step-h' }, h('span', { class: 'dp-step-t' }, title)),
          h('span', { class: 'dp-step-s' }, line),
          current ? body[i]() : null));
    }))));
  return out;
}

/* ══ one plugin's own page: what it is, what it runs over, how it behaves ══ */
function dpDetail(c) {
  const base = c.base || c.id;
  const x = dpState(c, base === 'outlook' ? 'gmail' : base);
  const live = ['live', 'paused'].includes(x.st);
  const v = { name: c.name, desc: c.blurb };

  const sec = (title, say, ...body) => h('section', { class: 'dpl-sec' },
    h('div', { class: 'dpl-sec-h' }, h('h3', { class: 'dpl-sec-t' }, title), null),
    h('div', { class: 'dpl-card' }, ...body.filter(Boolean)));

  const field = (label, say, el) => h('div', { class: 'dpl-f' },
    h('div', { class: 'dpl-f-m' }, h('span', { class: 'dpl-l' }, label), null), el);

  const acts = h('div', { class: 'dp-head-a' });
  const reconnect = () => {
    x.dirty = false;
    if (base === 'gmail' || base === 'outlook') { DP.reconn = c.id; DP.signIn = c.id; return dpPaint(); }
    const was = x.st;
    x.st = 'deploying'; dpPaint();
    clearTimeout(DP.timer);
    DP.timer = setTimeout(() => { x.st = was; dpPaint(); pbToast(`${c.name} is reconnected`); }, 1500);
  };
  const paintActs = () => acts.replaceChildren(...(x.dirty
    ? [h('button', { class: 'dp-btn is-primary', type: 'button', onclick: reconnect }, 'Reconnect')]
    : dpHeadActs(c).filter(a => !a.classList?.contains('dp-sw'))));
  const touch = () => { if (!x.dirty) { x.dirty = true; paintActs(); } };

  const title = h('h2', { class: 'dp-name' }, c.name);
  const sub = h('p', { class: 'dp-blurb' }, c.blurb);
  const out = [
    h('div', { class: 'dpl-bar' },
      h('span', { class: 'dp-tile' }, dpLogo(c, 'dp-logo')),
      h('div', { class: 'dp-head-m' }, title, sub),
      /* turning it on and off is the list's job; here you disconnect, or
         reconnect once something has been changed */
      acts),
    sec('Details', 'How this plugin is named, and what Clavia keeps in mind when it answers through it.',
      field('Display name', 'The name shown for this plugin. Use the workspace name if you have more than one.',
        h('input', { class: 'dpl-in', type: 'text', value: v.name,
          oninput: (e) => { c.name = e.target.value.trim() || v.name; title.textContent = c.name; touch(); } })),
      field('Description', 'What this plugin is for, in your own words.',
        h('textarea', { class: 'dpl-in dpl-ta', rows: '3',
          oninput: (e) => { c.blurb = e.target.value.trim() || v.desc; sub.textContent = c.blurb; touch(); } }, v.desc))),
  ];

  if (!live) out.push(h('section', { class: 'dpl-sec' },
    h('div', { class: 'dpl-sec-h' }, h('h3', { class: 'dpl-sec-t' }, 'Setup'),
      h('p', { class: 'dpl-sec-s' }, `${c.name} is not working yet. Walk the steps to finish it.`)),
    h('div', { class: 'dpl-card is-row' },
      h('span', { class: 'dp-set-s' }, c.soon ? 'This one is not open yet.' : 'A few steps, and Clavia starts answering here.'),
      c.soon ? h('span', { class: 'dp-soon' }, 'Coming soon')
        : h('button', { class: 'dp-btn is-primary', type: 'button', onclick: () => dpShow(c.id) }, 'Finish setup'))));

  if (base === 'gmail' || base === 'outlook') {
    if (live) out.push(sec('Intake inbox', 'The address Clavia receives on.',
      h('div', { class: 'dp-inbox' },
        h('span', { class: 'dp-inbox-a' }, x.inbox)),
      h('div', { class: 'dp-rule' }), dpCc(x)));
  } else if (base === 'slack') {
    out.push(h('section', { class: 'dpl-sec' },
      h('div', { class: 'dpl-sec-h' }, h('h3', { class: 'dpl-sec-t' }, 'Settings'),
        null),
      h('div', { class: 'dpl-card' }, dpSlackSettings(x, live))));
  }
  paintActs();
  return out;
}

/* ══ the directory: every plugin Clavia has, added one at a time ══ */
/* every application a plugin can be made from */
const DP_APPS = [
  { id: 'slack', name: 'Slack', logo: 'slack', blurb: 'Let your team send requests to Clavia from Slack.' },
  { id: 'teams', name: 'Microsoft Teams', logo: 'teams', blurb: 'Let your team send requests to Clavia from Teams.' },
  { id: 'word', name: 'Microsoft Word', logo: 'word', blurb: 'Review and redline in Word itself, beside the document.' },
  { id: 'gmail', name: 'Gmail', logo: 'gmail', blurb: 'Clavia picks up intake requests sent to your team inbox in Gmail.' },
  { id: 'outlook', name: 'Outlook', logo: 'outlook', blurb: 'Clavia picks up intake requests sent to your team inbox in Outlook.' },
  { id: 'gdocs', name: 'Google Docs', logo: 'gdocs', blurb: 'Review and redline in Google Docs.' },
];

const DP_MORE = [
  { id: 'gdocs', name: 'Google Docs', logo: 'gdocs', blurb: 'Review and redline in Google Docs.' },
];

function dpDirectory(then) {
  const list = h('div', { class: 'dpd-list' });
  const count = h('span', { class: 'dpd-n' });
  const find = h('input', { class: 'dpd-in', type: 'search', placeholder: 'Search', 'aria-label': 'Search plugins',
    oninput: () => paint(find.value.trim().toLowerCase()) });
  const all = () => DP_APPS;

  /* one application can be added more than once: each is its own plugin */
  const add = (p) => {
    const n = DP_CHANNELS.filter(c => (c.base || c.id) === p.id).length;
    const id = n ? `${p.id}-${Date.now().toString(36)}` : p.id;
    DP_CHANNELS.push({ ...p, id, base: p.id, name: n ? `${p.name} ${n + 1}` : p.name, by: USER?.name || 'You', soon: false, gen: true });
    DP[id] = Object.assign(dpFresh(p.id), { st: 'setup', step: 0 });
    close();
    pbToast(`${p.name} added`);
    dpShow(id);
  };
  const row = (p) => {
    return h('div', { class: 'dpd-r' },
      h('span', { class: 'dpd-ic' }, h('img', { src: brandSrc(p.logo), alt: '' })),
      h('span', { class: 'dpd-m' },
        h('span', { class: 'dpd-t' }, p.name),
        h('span', { class: 'dpd-s' }, p.blurb)),
      h('button', { class: 'dpd-add', type: 'button', 'aria-label': 'Add ' + p.name, html: DP_SVG.plus,
        onclick: (e) => { e.stopPropagation(); add(p); } }));
  };
  const paint = (q = '') => {
    const rows = all().filter(p => !q || (p.name + ' ' + p.blurb).toLowerCase().includes(q));
    count.textContent = String(rows.length);
    list.replaceChildren(...(rows.length ? rows.map(row) : [h('p', { class: 'dpd-none' }, 'Nothing by that name.')]));
  };
  paint();

  const close = () => { dim.classList.add('is-closing'); setTimeout(() => dim.remove(), 150); removeEventListener('keydown', key, true); };
  const key = (e) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); } };
  const dim = h('div', { class: 'dpd-dim', onclick: (e) => { if (e.target === dim) close(); } },
    h('div', { class: 'dpd', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Directory of plugins' },
      h('header', { class: 'dpd-head' },
        h('span', { class: 'dpd-head-ic', 'aria-hidden': 'true', html: DP_SVG.hash }),
        h('div', { class: 'dpd-head-m' }, h('h3', { class: 'dpd-head-t' }, 'Directory of plugins'),
          h('p', { class: 'dpd-head-s' }, 'Browse the places Clavia can work')),
        h('button', { class: 'dp-x is-flow', type: 'button', 'aria-label': 'Close', html: DP_SVG.x, onclick: close })),
      h('div', { class: 'dpd-b' },
        h('div', { class: 'dpd-bar' }, h('span', { class: 'dpd-bar-t' }, 'All applications'), count, h('span', { class: 'dpd-find' }, find)),
        list)));
  document.body.append(dim);
  addEventListener('keydown', key, true);
  setTimeout(() => find.focus(), 60);
}

/* ── the overlays: the platform's connection window, and Google's sign-in ── */
function dpOverlays() {
  for (const sel of ['.dps-dim', '.dpc-dim', '.dp-si-dim']) document.querySelector(sel)?.remove();
  if (DP.open) document.body.append(dpSetupModal(dpChan(DP.open)));
  if (DP.newConn) document.body.append(dpConnPage());
  else if (DP.signIn) document.body.append(dpSignIn());
}

/* the setup is finished: the window has nothing left to say */
function dpDone(msg) {
  const id = DP.open;
  DP.open = null;
  if (id) stGo('plugins/' + id); else dpPaint();
  dpOverlays();
  if (msg) pbToast(msg);
}

/* open one plugin's setup over whatever is on */
const dpLive = (id) => ['live', 'paused'].includes(DP[id]?.st);

/* a plugin opens its setup until that is finished; after that, its page */
function dpShow(id) {
  const c = dpChan(id);
  if (c && !c.soon) {
    const x = DP[id] ||= dpFresh(c.base || c.id);
    if (x.st === 'off') x.st = 'setup';
  }
  if (dpLive(id)) { DP.open = null; return stGo('plugins/' + id); }
  DP.open = id;
  MX.settings.open = 'plugins';
  go('settings');
  dpOverlays();
}

/* a plugin's setup, in a window of its own over the list */
function dpSetupModal(c) {
  if (!c) { DP.open = null; return h('span'); }
  const close = () => { DP.open = null; dpPaint(); };
  const key = (e) => { if (e.key === 'Escape' && !DP.newConn && !DP.signIn) { e.preventDefault(); e.stopPropagation(); close(); } };
  const dim = h('div', { class: 'dps-dim', onkeydown: key, onclick: (e) => { if (e.target === dim) close(); } },
    h('div', { class: 'dps', role: 'dialog', 'aria-modal': 'true', 'aria-label': c.name },
      h('div', { class: 'dps-bar' },
        h('span', { class: 'dp-tile' }, dpLogo(c, 'dp-logo')),
        h('div', { class: 'dp-head-m' }, h('h2', { class: 'dp-name' }, c.name), h('p', { class: 'dp-blurb' }, c.blurb)),
        /* the setup window says what it is; turning it on or off belongs to the list */
        h('div', { class: 'dp-head-a' }, ...dpHeadActs(c).filter(a => a.tagName !== 'BUTTON')),
        h('button', { class: 'dp-x is-flow', type: 'button', 'aria-label': 'Close', html: DP_SVG.x, onclick: close })),
      h('div', { class: 'dps-b' }, ...dpChannelBody(c))));
  setTimeout(() => dim.focus?.(), 0);
  dim.tabIndex = -1;
  return dim;
}

/* a channel is a page in Settings, so painting it is redrawing that page */
function dpPaint() {
  if (!DP.page) return;
  go('settings');
  dpOverlays();
}

/* what a channel shows under its header: the setup, or a note if it is not open yet */
function dpChannelBody(c) {
  const base = c.base || c.id;
  if (c.soon) return dpSoon(c);
  /* a mailbox is only ever a connection: no plugin to install first */
  if (base === 'gmail' || base === 'outlook') {
    const x = dpState(c, 'gmail');
    return ['live', 'paused'].includes(x.st) ? dpMailBody(c, x) : dpMailSetup(c, x);
  }
  /* Word is never a connection: it is an add-in an admin publishes */
  if (base === 'word') return dpWord(dpState(c, 'word'));
  if (c.gen) return dpGeneric(c);
  if (base === 'slack') return dpSlack(dpState(c, 'slack'));
  if (base === 'word') return dpWord(dpState(c, 'word'));
  if (base === 'gmail' || base === 'outlook') return dpMailBody(c, dpState(c, 'gmail'));
  return dpGeneric(c);
}

/* a duplicate plugin keeps its own state, made the same way as the first */
const dpState = (c, base) => (DP[c.id] ||= dpFresh(base));

/* ── the channel's header: tile, name, what it is for, and its controls ── */
function dpHead(c) {
  return h('header', { class: 'dp-head' },
    h('span', { class: 'dp-tile' }, dpLogo(c, 'dp-logo')),
    h('div', { class: 'dp-head-m' }, h('h2', { class: 'dp-name' }, c.name), h('p', { class: 'dp-blurb' }, c.blurb)),
    h('div', { class: 'dp-head-a' }, ...dpHeadActs(c)));
}

function dpHeadActs(c) {
  const x = DP[c.id] || {};
  const acts = [];
  if (c.soon) acts.push(h('span', { class: 'dp-soon' }, 'Coming soon'));
  else if (c.id === 'slack' || c.id === 'word' || c.gen) {
    const on = x.st !== 'off' && x.st !== 'paused' && x.st !== 'failed';
    acts.push(h('button', { class: 'dp-sw' + (on ? ' is-on' : ''), type: 'button', role: 'switch', 'aria-checked': String(on),
      /* spelled out for Slack: the book quotes this control by its words (part-9-settings,
         screen.deployments.channel-switch), so the label stays findable in the source */
      ...(c.id === 'slack' ? { 'aria-label': 'Enable Slack' } : { 'aria-label': 'Enable ' + c.name }),
      onclick: () => dpSwitch(c.id) }, h('span', { class: 'dp-sw-k' })));
    if (['live', 'paused', 'failed'].includes(x.st)) acts.push(dpDisconnectBtn(c));
  } else {
    /* a mailbox connects in its setup steps, not from the header */
    if (x.st === 'off' || x.st === 'setup') { /* nothing here */ }
    else if (x.st === 'deploying') acts.push(h('span', { class: 'dp-conn is-busy' }, dpSpin(), 'Connecting…'));
    else if (x.st === 'live' || x.st === 'paused') acts.push(h('span', { class: 'dp-conn', html: DP_SVG.check }, 'Connected'), dpDisconnectBtn(c));
    else if (x.st === 'failed') acts.push(dpDisconnectBtn(c));
  }
  return acts;
}

function dpDisconnectBtn(c) {
  return h('button', { class: 'dp-btn is-quiet', type: 'button', onclick: () => pbConfirm({
    title: `Disconnect ${c.name}?`,
    lead: c.id === 'slack' ? 'Clavia stops picking up messages in Slack.'
      : c.id === 'word' ? 'The add-in stays published, but Clavia stops answering inside Word.'
      : 'Clavia stops picking up requests sent to the intake inbox.',
    action: 'Disconnect',
    run: () => { clearTimeout(DP.timer); DP[c.id] = dpFresh(c.base || c.id); dpPaint(); pbToast(`${c.name} is disconnected`); },
  }) }, 'Disconnect');
}

/* a channel that is not open yet */
function dpSoon(c) {
  return [h('div', { class: 'dp-off' }, c.offNote)];
}

/* a line across the top of the body: live, paused, failed */
function dpBanner(kind, text, act) {
  return h('div', { class: 'dp-ban is-' + kind, role: kind === 'failed' ? 'alert' : 'status' },
    h('span', { class: 'dp-ban-ic', 'aria-hidden': 'true', html: kind === 'live' ? DP_SVG.check : kind === 'paused' ? DP_SVG.pause : DP_SVG.warn }),
    h('span', { class: 'dp-ban-t' }, text),
    act ? h('button', { class: 'dp-btn is-sm', type: 'button', onclick: act.run }, act.label) : null);
}

/* one setting: what it does, and the switch that turns it on */
function dpSetRow(ic, title, sub, on, set) {
  return h('div', { class: 'dp-set-r' },
    h('span', { class: 'dp-set-ic is-' + ic, 'aria-hidden': 'true', html: DP_SVG[ic] }),
    h('div', { class: 'dp-set-m' },
      h('span', { class: 'dp-set-t' }, title),
      h('span', { class: 'dp-set-s' }, sub)),
    h('button', { class: 'dp-sw' + (on ? ' is-on' : ''), type: 'button', role: 'switch', 'aria-checked': String(on),
      'aria-label': title, onclick: () => { set(!on); dpPaint(); } }, h('span', { class: 'dp-sw-k' })));
}

/* ═══ Slack ═══ */

function dpSwitch(id) {
  const c = dpChan(id), base = c?.base || id;
  if (base === 'word') return dpWordSwitch(dpState(c, 'word'));
  if (base !== 'slack') {
    const g = DP[id] ||= dpFresh(c?.base || id);
    clearTimeout(DP.timer);
    g.st = g.st === 'off' ? 'setup' : g.st === 'live' ? 'paused' : g.st === 'paused' ? 'live' : 'off';
    return dpPaint();
  }
  const x = dpState(c, 'slack');
  clearTimeout(DP.timer);
  if (x.st === 'off') x.st = 'setup';
  else if (x.st === 'live') x.st = 'paused';
  else if (x.st === 'paused') x.st = 'live';
  else if (x.st === 'failed') Object.assign(x, dpFresh('slack'));
  else x.st = 'off';                       // setup, deploying or waiting on the webhook: put it away
  DP.menu = null;
  dpPaint();
}

function dpSlackDeploy(x) {
  x.st = 'deploying'; x.step = 3;
  dpPaint();
  clearTimeout(DP.timer);
  DP.timer = setTimeout(() => { if (x.st === 'deploying') { x.st = 'live'; x.step = 4; dpDone('Clavia is live in Slack'); } }, 2200);
}

function dpSlack(x) {
  if (x.st === 'off') return [h('div', { class: 'dp-off' }, dpChan('slack').offNote)];
  const total = DP_STEPS.length;
  const settled = ['live', 'paused', 'failed'].includes(x.st);
  const out = [];
  if (x.st === 'paused') out.push(dpBanner('paused', 'Clavia isn’t answering. Turn it back on', { label: 'Resume', run: () => { x.st = 'live'; dpPaint(); pbToast('Clavia is answering in Slack again'); } }));
  if (x.st === 'failed') out.push(dpBanner('failed', DP_SAMPLE.slackFail, { label: 'Try again', run: () => { Object.assign(x, { st: 'setup', step: 2 }); dpPaint(); } }));

  const rows = DP_STEPS.map((title, i) => {
    const done = i < x.step, current = i === x.step && !settled;
    return h('li', { class: 'dp-step' + (done ? ' is-done' : current ? ' is-current' : '') },
      h('div', { class: 'dp-step-rail' },
        h('span', { class: 'dp-step-c', 'aria-hidden': 'true', html: done ? DP_SVG.check : null }, done ? null : String(i + 1)),
        i < total - 1 ? h('span', { class: 'dp-step-line', 'aria-hidden': 'true' }) : null),
      h('div', { class: 'dp-step-m' },
        h('div', { class: 'dp-step-h' },
          h('span', { class: 'dp-step-t' }, title),
          i === 2 && current && DP_CONNS.slack.some(cn => cn.st !== 'bad') ? h('button', { class: 'dp-addconn', type: 'button', onclick: () => { DP.backTo = DP.open; DP.open = null; DP.newConn = 'slack'; dpPaint(); } },
            h('span', { html: DP_SVG.plus, 'aria-hidden': 'true' }), 'Add connection') : null,
          ),
        h('span', { class: 'dp-step-s' }, done && i === 2 && x.conn
          ? 'Using ' + (DP_CONNS.slack.find(cn => cn.id === x.conn)?.name || 'a connection')
          : DP_SLACK_LINES[i]),
        current ? DP_SLACK_BODY[i](x) : null));
  });
  out.push(h('section', { class: 'dp-setup' },
    h('div', { class: 'dp-setup-h' }, h('span', { class: 'dp-h3' }, 'Set up Slack')),
    h('ol', { class: 'dp-steps' }, ...rows)));
  out.push(h('div', { class: 'dp-rule is-wide' }));
  out.push(dpSlackSettings(x, settled && !!x.conn));
  return out;
}

/* what to change once Slack is connected: the setup steps are done, these are not one-time */
function dpSlackSettings(x, live) {
  const m = x.methods;
  const w = (f) => (v) => { f(v); x.dirty = true; };
  return h('section', { class: 'dp-set' + (live ? '' : ' is-mute'), inert: live ? null : '' },
    h('div', { class: 'dp-setup-h' }, h('span', { class: 'dp-h3' }, 'Settings')),
    h('div', { class: 'dp-set-g' },
      h('div', { class: 'dp-set-l' }, 'How people reach Clavia'),
      h('div', { class: 'dp-set-list' },
      dpSetRow('dm', 'Direct messages', 'People message Clavia one-to-one', m.dm, w((v) => { m.dm = v; })),
      dpSetRow('at', '@Mentions', 'Clavia replies when someone tags it in a channel it has been added to', m.mention, w((v) => { m.mention = v; })),
      dpSetRow('hash', 'Dedicated channels', 'Clavia picks up every new message in the channels you choose', m.channel, w((v) => { m.channel = v; })),
      m.channel ? h('div', { class: 'dp-set-sub' }, dpChanPicker(x)) : null)),
    h('div', { class: 'dp-set-g' },
      h('div', { class: 'dp-set-l' }, 'What Clavia posts back'),
      h('div', { class: 'dp-set-list' },
      dpSetRow('clock', 'Daily digest', 'One message with what came in from Slack and where it stands', x.digest, w((v) => { x.digest = v; })),
      x.digest ? h('div', { class: 'dp-set-sub' },
        h('span', { class: 'dp-set-s' }, 'Sent at'), dpTimePick(x)) : null,
      dpSetRow('bell', 'Requests assigned to me', 'A message in Slack when a request is given to you, and when one you own is answered', x.mine, w((v) => { x.mine = v; })))));
}

/* when the digest arrives; the prototype offers the hours anyone would pick */
const DP_TIMES = ['7:00 am', '7:30 am', '8:00 am', '8:30 am', '9:00 am', '9:30 am', '10:00 am', '12:00 pm', '5:00 pm'];

function dpTimePick(x) {
  const btn = h('button', { class: 'dp-time', type: 'button', 'aria-haspopup': 'listbox' },
    h('span', {}, x.digestAt), h('span', { class: 'dp-time-c', html: DP_SVG.chev, 'aria-hidden': 'true' }));
  btn.onclick = () => menu(btn, DP_TIMES.map(t => ({ label: t, tick: x.digestAt === t, run: () => { x.digestAt = t; dpPaint(); } })));
  return btn;
}

const DP_SLACK_LINES = [
  'Install it from Settings › Get App & Extension.',
  'Follow the setup guide to create the Clavia app in Slack and install it to your workspace.',
  'Pick the connection Clavia uses to reach Slack, or make a new one.',
  'Clavia is deployed to your Slack app over the connection you chose.',
];

const dpNext = (x) => { x.step += 1; DP.menu = null; dpPaint(); };

const DP_SLACK_BODY = [
  /* 1: still an open question what this app is; kept as the design has it */
  () => h('div', { class: 'dp-acts' },
    h('button', { class: 'dp-btn', type: 'button', onclick: () => stGo('apps') }, 'Open Get App & Extension'),
    h('button', { class: 'dp-btn is-primary', type: 'button', onclick: () => dpNext(x) }, 'I’ve installed it')),

  /* 2: the app in Slack */
  (x) => h('div', { class: 'dp-acts' },
    h('a', { class: 'dp-btn', href: '#', onclick: (e) => { e.preventDefault(); pbToast('The setup guide is not written yet'); } }, 'Read the setup guide', h('span', { html: DP_SVG.out, 'aria-hidden': 'true' })),
    h('button', { class: 'dp-btn is-primary', type: 'button', onclick: () => dpNext(x) }, 'I’ve created the app')),

  /* 3: the connections the tenant has, and a way to make one.
     A working one is already chosen, so the usual path is one press. */
  (x) => {
    const list = DP_CONNS.slack;
    const good = list.filter(cn => cn.st !== 'bad');
    const bad = list.filter(cn => cn.st === 'bad');
    if (!x.conn && good.length) x.conn = good[0].id;

    const row = (cn) => {
      const on = x.conn === cn.id;
      return h('button', { class: 'dp-conn-r' + (on ? ' is-on' : ''), type: 'button', role: 'radio', 'aria-checked': String(on),
        onclick: () => { x.conn = cn.id; dpPaint(); } },
        h('span', { class: 'dp-radio' + (on ? ' is-on' : ''), 'aria-hidden': 'true' }),
        dpLogo(dpChan('slack'), 'dp-conn-ic'),
        h('span', { class: 'dp-conn-n' }, cn.name),
        dpConnDelBtn('slack', cn));
    };

    /* one that no longer works is not an option: it is a thing to fix */
    const dead = (cn) => h('div', { class: 'dp-conn-r is-dead' },
      dpLogo(dpChan('slack'), 'dp-conn-ic'),
      h('span', { class: 'dp-conn-n' }, cn.name),
      h('span', { class: 'dp-conn-bad' }, 'Needs reconnecting'),
      h('button', { class: 'dp-conn-fix', type: 'button', onclick: () => stGo('connectors/slack') }, 'Reconnect'),
      dpConnDelBtn('slack', cn));

    const add = h('button', { class: 'dp-btn', type: 'button', onclick: () => { DP.backTo = DP.open; DP.open = null; DP.newConn = 'slack'; dpPaint(); } },
      h('span', { html: DP_SVG.plus, 'aria-hidden': 'true' }), 'Add a connection');

    if (!good.length) return h('div', { class: 'dp-stack' },
      h('div', { class: 'dp-empty' },
        h('p', {}, bad.length ? 'The only Slack connection on this tenant has stopped working.' : 'There is no Slack connection on this tenant yet.'),
        add),
      ...bad.map(dead));

    return h('div', { class: 'dp-stack' },
      h('div', { class: 'dp-conns', role: 'radiogroup', 'aria-label': 'Slack connections' }, ...good.map(row), ...bad.map(dead)),
      h('div', { class: 'dp-acts' },
        h('button', { class: 'dp-btn is-primary', type: 'button', onclick: () => dpSlackDeploy(x) }, 'Continue')));
  },

  /* 4: the deploy itself; the webhook was settled when the connection was made */
  (x) => x.st === 'deploying'
    ? h('div', { class: 'dp-deploying', role: 'status' }, dpSpin(), 'Deploying Clavia to your Slack app…')
    : h('div', { class: 'dp-acts' }, h('button', { class: 'dp-btn is-primary', type: 'button',
        onclick: () => { x.step = 4; x.st = 'live'; dpDone('Clavia is live in Slack'); } }, 'Finish')),
];

/* the channel picker under Dedicated channels */
function dpChanPicker(x) {
  const open = DP.menu === 'chan';
  const all = DP_SAMPLE.channels.concat(x.chans.filter(c => !DP_SAMPLE.channels.includes(c)));
  const toggle = (c) => { x.chans = x.chans.includes(c) ? x.chans.filter(y => y !== c) : x.chans.concat(c); dpPaint(); };
  const add = (v) => {
    v = v.trim(); if (!v) return;
    if (v[0] !== '#') v = '#' + v.toLowerCase().replace(/\s+/g, '-');
    if (!x.chans.includes(v)) x.chans = x.chans.concat(v);
    x.custom = false; dpPaint();
  };
  return h('div', { class: 'dp-pick is-chan' },
    h('div', { class: 'dp-pick-box' },
      ...x.chans.map(c => h('span', { class: 'dp-chip' }, c,
        h('button', { class: 'dp-chip-x', type: 'button', 'aria-label': 'Remove ' + c, html: DP_SVG.xs, onclick: () => { x.chans = x.chans.filter(y => y !== c); dpPaint(); } }))),
      h('button', { class: 'dp-pick-go', type: 'button', 'aria-haspopup': 'listbox', 'aria-expanded': String(open),
        onclick: () => { DP.menu = open ? null : 'chan'; x.custom = false; dpPaint(); } },
        h('span', {}, x.chans.length ? 'Add more' : 'Select channels'), h('span', { html: DP_SVG.chev, 'aria-hidden': 'true' }))),
    open ? h('div', { class: 'dp-menu' },
      h('div', { class: 'dp-menu-l', role: 'listbox', 'aria-multiselectable': 'true', 'aria-label': 'Channels' },
        ...all.map(c => h('button', { class: 'dp-opt', type: 'button', role: 'option', 'aria-selected': String(x.chans.includes(c)), onclick: () => toggle(c) },
          h('span', { class: 'dp-box' + (x.chans.includes(c) ? ' is-on' : ''), 'aria-hidden': 'true', html: x.chans.includes(c) ? DP_SVG.check : null }),
          h('span', { class: 'dp-opt-n' }, c)))),
      h('div', { class: 'dp-menu-rule' }),
      x.custom ? dpAddRow('#channel-name', 'Channel name', 'text', add, () => { x.custom = false; dpPaint(); })
        : h('button', { class: 'dp-add', type: 'button', onclick: () => { x.custom = true; dpPaint(); } }, h('span', { html: DP_SVG.plus, 'aria-hidden': 'true' }), 'Add another channel')) : null);
}

/* one line to type a value of your own, Enter adds it, Escape gives up */
function dpAddRow(ph, label, type, add, cancel, errText) {
  const input = h('input', { class: 'dp-in is-sm', type, autocomplete: 'off', placeholder: ph, 'aria-label': label,
    onkeydown: (e) => {
      if (e.key === 'Enter') { e.preventDefault(); add(input.value); }
      else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); cancel(); }
    },
    oninput: () => { btn.disabled = !input.value.trim(); if (errEl) errEl.hidden = true; } });
  const btn = h('button', { class: 'dp-btn is-primary is-sm', type: 'button', disabled: true, onclick: () => add(input.value) }, 'Add');
  const errEl = errText ? h('span', { class: 'dp-err' }, errText) : null;
  setTimeout(() => input.focus(), 0);
  return h('div', { class: 'dp-add-row' }, h('div', { class: 'dp-add-in' }, input, btn), errEl);
}

/* ═══ Word ═══ */

const DP_WORD_STEPS = [
  ['Download the Clavia add-in', 'Get the manifest from Settings › Get App & Extension.'],
  ['Publish it to your organisation', 'A Microsoft 365 admin uploads it in the admin centre, under Settings › Integrated apps, and chooses who gets it.'],
  ['Open it in Word', 'It appears under the Home tab as Clavia. Everyone you gave it to sees it next time Word starts.'],
];

function dpWordSwitch(x) {
  clearTimeout(DP.timer);
  if (x.st === 'off') x.st = 'setup';
  else if (x.st === 'live') x.st = 'paused';
  else if (x.st === 'paused') x.st = 'live';
  else x.st = 'off';
  dpPaint();
}

function dpWord(x) {
  const c = dpChan('word');
  if (x.st === 'off') return [h('div', { class: 'dp-off' }, c.offNote)];
  const settled = ['live', 'paused'].includes(x.st);
  const out = [];
  if (x.st === 'paused') out.push(dpBanner('paused', 'The add-in is published but switched off', { label: 'Resume', run: () => { x.st = 'live'; dpPaint(); pbToast('Clavia is back in Word'); } }));

  const steps = DP_WORD_STEPS;
  const rows = steps.map(([title, line], i) => {
    const done = i < x.step, current = i === x.step && !settled;
    return h('li', { class: 'dp-step' + (done ? ' is-done' : current ? ' is-current' : '') },
      h('div', { class: 'dp-step-rail' },
        h('span', { class: 'dp-step-c', 'aria-hidden': 'true', html: done ? DP_SVG.check : null }, done ? null : String(i + 1)),
        i < steps.length - 1 ? h('span', { class: 'dp-step-line', 'aria-hidden': 'true' }) : null),
      h('div', { class: 'dp-step-m' },
        h('div', { class: 'dp-step-h' }, h('span', { class: 'dp-step-t' }, title)),
        h('span', { class: 'dp-step-s' }, line),
        current ? DP_WORD_BODY[i](x) : null));
  });
  out.push(h('section', { class: 'dp-setup' },
    h('div', { class: 'dp-setup-h' }, h('span', { class: 'dp-h3' }, 'Set up the Word add-in')),
    h('ol', { class: 'dp-steps' }, ...rows)));
  return out;
}

const dpWordNext = (x) => { x.step += 1; dpPaint(); };

const dpWordGet = (x) => h('div', { class: 'dp-acts' },
  h('button', { class: 'dp-btn', type: 'button', onclick: () => stGo('apps') }, 'Open Get App & Extension'),
  h('button', { class: 'dp-btn is-primary', type: 'button', onclick: () => dpWordNext(x) }, 'I’ve got the manifest'));

const dpWordDone = (x) => h('div', { class: 'dp-acts' },
  h('button', { class: 'dp-btn is-primary', type: 'button',
    onclick: () => { x.step = 3; x.st = 'live'; dpDone('Clavia is live in Word'); } }, 'Finish'));

const DP_WORD_BODY = [
  dpWordGet,
  (x) => h('div', { class: 'dp-acts' },
    h('a', { class: 'dp-btn', href: '#', onclick: (e) => { e.preventDefault(); pbToast('The admin guide is not written yet'); } },
      'Read the admin guide', h('span', { html: DP_SVG.out, 'aria-hidden': 'true' })),
    h('button', { class: 'dp-btn is-primary', type: 'button', onclick: () => dpWordNext(x) }, 'It’s published')),
  dpWordDone,
];

/* ═══ Gmail ═══ */

function dpGmailDeploy(x) {
  x.st = 'deploying'; DP.signIn = false;
  dpPaint();
  clearTimeout(DP.timer);
  DP.timer = setTimeout(() => { if (x.st === 'deploying') { x.st = 'live'; dpDone('Clavia is listening to the inbox'); } }, 2200);
}

function dpMailBody(c, x) {
  if (x.st === 'off' || x.st === 'setup') return [h('div', { class: 'dp-off' }, c.offNote),
    h('div', { class: 'dp-acts' }, h('button', { class: 'dp-btn is-primary', type: 'button',
      onclick: () => { DP.signIn = c.id; dpPaint(); } }, `Connect ${c.name}`))];
  if (x.st === 'deploying') return [h('div', { class: 'dp-deploying is-box', role: 'status' }, dpSpin(),
    h('span', {}, `Deploying Clavia to ${c.name}…`, h('span', { class: 'dp-deploying-s' }, `Signed in as ${x.inbox}`)))];
  if (x.st === 'failed') return [dpBanner('failed', DP_SAMPLE.gmailFail, { label: 'Try again', run: () => { DP.signIn = c.id; dpPaint(); } })];
  const out = [];
  if (x.st === 'paused') out.push(dpBanner('paused', 'Clavia isn’t answering. Turn it back on', { label: 'Resume', run: () => { x.st = 'live'; dpPaint(); pbToast('Clavia is listening to the inbox again'); } }));
  out.push(h('section', { class: 'dp-mail' },
    h('div', { class: 'dp-mail-r' },
      h('div', { class: 'dp-sec-h' }, h('span', { class: 'dp-h3' }, 'Intake inbox')),
      h('div', { class: 'dp-inbox' },
        h('span', { class: 'dp-inbox-a' }, x.inbox))),
    h('div', { class: 'dp-rule' }),
    dpCc(x)));
  return out;
}

function dpCc(x) {
  const open = DP.menu === 'cc';
  const dir = DP_SAMPLE.people;
  const nameOf = (e) => dir.find(p => p.email === e)?.name || e;
  const customs = x.cc.filter(e => !dir.some(p => p.email === e)).map(e => ({ name: e.split('@')[0], email: e }));
  const toggle = (e) => { x.cc = x.cc.includes(e) ? x.cc.filter(y => y !== e) : x.cc.concat(e); dpPaint(); };
  const add = (v) => {
    const e = v.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) { x.customErr = true; dpPaint(); return; }
    if (!x.cc.includes(e)) x.cc = x.cc.concat(e);
    x.custom = false; x.customErr = false; dpPaint();
  };
  return h('div', { class: 'dp-pick is-cc' },
    h('div', { class: 'dp-sec-h' },
      h('label', { class: 'dp-h3', for: 'dp-cc' }, 'Always CC')),
    h('div', { class: 'dp-pick-wrap' },
      h('div', { class: 'dp-pick-box' },
        ...x.cc.map(e => h('span', { class: 'dp-chip is-person' }, faceEl(nameOf(e), 'dp-chip-av'), nameOf(e),
          h('button', { class: 'dp-chip-x', type: 'button', 'aria-label': 'Remove ' + nameOf(e), html: DP_SVG.xs, onclick: () => { x.cc = x.cc.filter(y => y !== e); dpPaint(); } }))),
        h('button', { class: 'dp-pick-go', id: 'dp-cc', type: 'button', 'aria-haspopup': 'listbox', 'aria-expanded': String(open),
          onclick: () => { DP.menu = open ? null : 'cc'; x.custom = false; x.customErr = false; dpPaint(); } },
          h('span', {}, x.cc.length ? 'Add more' : 'Select people'), h('span', { html: DP_SVG.chev, 'aria-hidden': 'true' }))),
      open ? h('div', { class: 'dp-menu is-below' },
        h('div', { class: 'dp-menu-l', role: 'listbox', 'aria-multiselectable': 'true', 'aria-label': 'CC recipients' },
          ...dir.concat(customs).map(p => h('button', { class: 'dp-opt', type: 'button', role: 'option', 'aria-selected': String(x.cc.includes(p.email)), onclick: () => toggle(p.email) },
            h('span', { class: 'dp-box' + (x.cc.includes(p.email) ? ' is-on' : ''), 'aria-hidden': 'true', html: x.cc.includes(p.email) ? DP_SVG.check : null }),
            faceEl(p.name, 'dp-opt-av'),
            h('span', { class: 'dp-opt-m' }, h('span', { class: 'dp-opt-n' }, p.name), h('span', { class: 'dp-opt-e' }, p.email))))),
        h('div', { class: 'dp-menu-rule' }),
        x.custom ? dpAddRow('name@company.com', 'Custom email', 'email', add, () => { x.custom = false; x.customErr = false; dpPaint(); }, x.customErr ? 'Enter a valid email address' : null)
          : h('button', { class: 'dp-add', type: 'button', onclick: () => { x.custom = true; dpPaint(); } }, h('span', { html: DP_SVG.plus, 'aria-hidden': 'true' }), 'Add custom email')) : null),
    h('p', { class: 'dp-sum' }, x.inbox + (x.cc.length ? ` · CC ${x.cc.length} ${x.cc.length === 1 ? 'person' : 'people'}` : ' · No one on CC')));
}

/* the platform's own connection page: where a connection is made and the
   tokens live. Clavia opens it and takes back the connection that comes out. */
function dpConnPage() {
  const c = dpChan(typeof DP.newConn === 'string' ? DP.newConn : 'slack') || dpChan('slack');
  const base = c.base || c.id;
  /* the window itself: its pages are swapped inside it */
  const el = h('div', { class: 'dpc-dim', tabindex: '-1',
    onkeydown: (e) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); } },
    onclick: (e) => { if (e.target.classList.contains('dpc-dim')) close(); } });
  const v = { name: 'Clavia — Slack Connection', bot: '', user: '' };
  let tried = false;
  const err = h('span', { class: 'dpc-err', role: 'alert', hidden: true });
  const create = h('button', { class: 'dpc-btn is-primary', type: 'button' }, 'Create');
  const problem = () => {
    if (!v.name.trim()) return 'Give the connection a name.';
    if (!/^xoxb-/.test(v.bot.trim())) return 'The bot token should start with xoxb-';
    if (!/^xoxp-/.test(v.user.trim())) return 'The user token should start with xoxp-';
    return '';
  };
  const sync = () => { const p = tried ? problem() : ''; err.textContent = p; err.hidden = !p; };

  /* one labelled field, with the asterisk the platform puts on what it needs */
  const label = (text, need, forId) => h('label', { class: 'dpc-l', for: forId || null }, text, need ? h('span', { class: 'dpc-star' }, '*') : null);
  const hint = (t) => t ? h('p', { class: 'dpc-hint' }, t) : null;

  const text = (id, lab, key, need, note) => h('div', { class: 'dpc-f' }, label(lab, need, id),
    h('input', { class: 'dpc-in', id, type: 'text', autocomplete: 'off', spellcheck: 'false', value: v[key],
      oninput: (e) => { v[key] = e.target.value; tried = false; sync(); } }), hint(note));

  /* a token field, hidden behind dots with an eye to show it */
  const secret = (id, lab, key, need, note) => {
    const inp = h('input', { class: 'dpc-in', id, type: 'password', autocomplete: 'off', spellcheck: 'false',
      oninput: (e) => { v[key] = e.target.value; tried = false; sync(); } });
    const eye = h('button', { class: 'dpc-eye', type: 'button', 'aria-label': 'Show ' + lab.toLowerCase(), html: DP_SVG.eye,
      onclick: () => { const on = inp.type === 'password'; inp.type = on ? 'text' : 'password'; eye.classList.toggle('is-on', on); } });
    return h('div', { class: 'dpc-f' }, label(lab, need, id), h('div', { class: 'dpc-wrap' }, inp, eye), hint(note));
  };

  const back = () => { DP.newConn = false; if (DP.backTo) { DP.open = DP.backTo; DP.backTo = null; } dpPaint(); };
  const close = back;
  /* making the connection gives Slack an address to answer on, so the window
     hands that over before it closes: the second page of the same window */
  create.onclick = () => {
    tried = true; sync();
    if (problem()) return;
    const cn = { id: 'cn-' + Date.now(), name: v.name.trim(), st: 'ok', hook: DP_SAMPLE.webhook };
    dpConns(base).unshift(cn);
    if (DP.backTo && DP[DP.backTo]) DP[DP.backTo].conn = cn.id; else DP.slack.conn = cn.id;
    el.replaceChildren(...dpConnHook(cn, close));
    pbToast(`${cn.name} is connected`);
  };
  const form = h('div', { class: 'dpc-left' },
    h('header', { class: 'dpc-lhead' },
      h('span', { class: 'dpc-lic', 'aria-hidden': 'true', html: DP_SVG.link }),
      h('div', { class: 'dpc-lhm' }, h('h3', { class: 'dpc-lht' }, 'Connection Details'),
        h('p', { class: 'dpc-lhs' }, 'Configure authentication and settings for this connection')),
      h('div', { class: 'dpc-lha' },
        h('button', { class: 'dpc-btn', type: 'button', onclick: close }, 'Cancel'), create)),
    h('div', { class: 'dpc-scroll' },
      h('div', { class: 'dpc-sec-t' }, 'Details'),
      h('section', { class: 'dpc-card' },
        text('dpc-name', 'Connection name', 'name', true, 'A name for this connection. This name will be used to identify this connection in the UnifyApps platform.'),
        secret('dpc-bot', 'Bot Token', 'bot', true, 'Starts with xoxb-. In your Slack app, under OAuth & Permissions.'),
        secret('dpc-user', 'User Token', 'user', true, 'Starts with xoxp-. On the same page, under the bot token.'),
        err)));

  el.append(h('div', { class: 'dpc', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'New Slack connection' },
    h('div', { class: 'dpc-bar' },
      h('span', { class: 'dpc-bar-ic' }, dpLogo(c, 'dpc-bar-logo')),
      h('span', { class: 'dpc-bar-n' }, c.name),
      DP.backTo ? h('button', { class: 'dpc-back', type: 'button', onclick: back },
        h('span', { class: 'mx-back-ar', html: PB_SVG.chev }), 'Back to setup') : null,
      h('button', { class: 'dp-x is-flow', type: 'button', 'aria-label': 'Close', html: DP_SVG.x, onclick: close })),
    h('div', { class: 'dpc-cols' }, form)));
  return el;
}


/* page two of the connection window: the address Slack must send to */
function dpConnHook(cn, close, back = close) {
  const url = cn.hook;
  return [h('div', { class: 'dpc' },
    h('div', { class: 'dpc-bar' },
      h('span', { class: 'dpc-bar-ic' }, dpLogo(dpChan('slack'), 'dpc-bar-logo')),
      h('span', { class: 'dpc-bar-n' }, 'Slack'),
      DP.backTo ? h('button', { class: 'dpc-back', type: 'button', onclick: back },
        h('span', { class: 'mx-back-ar', html: PB_SVG.chev }), 'Back to setup') : null,
      h('button', { class: 'dp-x is-flow', type: 'button', 'aria-label': 'Close', html: DP_SVG.x, onclick: close })),
    h('div', { class: 'dpc-cols' },
      h('div', { class: 'dpc-left' },
        h('header', { class: 'dpc-lhead' },
          h('span', { class: 'dpc-lic', 'aria-hidden': 'true', html: DP_SVG.link }),
          h('div', { class: 'dpc-lhm' }, h('h3', { class: 'dpc-lht' }, 'Tell Slack where to send'),
            h('p', { class: 'dpc-lhs' }, `${cn.name} is made. Slack needs this address before it will answer.`)),
          h('div', { class: 'dpc-lha' }, h('button', { class: 'dpc-btn is-primary', type: 'button', onclick: close }, 'Done'))),
        h('div', { class: 'dpc-scroll' },
          h('div', { class: 'dpc-sec-t' }, 'Webhook URL'),
          h('section', { class: 'dpc-card' },
            h('div', { class: 'dp-url' },
              h('code', { class: 'dp-url-t' }, url),
              h('button', { class: 'dp-btn is-sm', type: 'button', html: MI(GLYPHS.copy),
                onclick: () => { navigator.clipboard?.writeText(url).catch(() => {}); pbToast('Webhook URL copied'); } }, 'Copy')),
            h('ol', { class: 'dp-how' },
              h('li', {}, 'In your Slack app, open ', h('b', {}, 'Event Subscriptions'), ' and turn ', h('b', {}, 'Enable Events'), ' on.'),
              h('li', {}, 'Paste the URL as the ', h('b', {}, 'Request URL'), '. Wait until Slack shows ', h('b', {}, 'Verified'), '.'),
              h('li', {}, 'Under ', h('b', {}, 'Subscribe to bot events'), ', add ',
                ...DP_EVENTS.flatMap((ev, i) => [i ? (i === DP_EVENTS.length - 1 ? ' and ' : ', ') : null, h('code', { class: 'dp-code is-inline' }, ev)]),
                '. Save, and reinstall the app if Slack asks.'),
              h('li', {}, 'In each channel Clavia should hear, type ', h('code', { class: 'dp-code is-inline' }, '/invite @Clavia'), '.')))))))];
}

/* a stand-in for Google's sign-in window */
function dpSignIn() {
  const c = dpChan(DP.signIn) || dpChan('gmail');
  const x = DP[c.id] ||= dpFresh('gmail');
  const ms = (c.base || c.id) === 'outlook';
  const input = h('input', { class: 'dp-in', id: 'dp-g-mail', type: 'email', autocomplete: 'off', value: x.inbox || DP_SAMPLE.inbox,
    onkeydown: (e) => { if (e.key === 'Enter') { e.preventDefault(); go(); } } });
  const err = h('span', { class: 'dp-err', hidden: true }, 'Enter a valid email address');
  const go = () => {
    const v = input.value.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { err.hidden = false; return; }
    x.inbox = v;
    /* signing in again swaps the mailbox under a plugin already running */
    if (DP.reconn) {
      const base = (c.base || c.id) === 'outlook' ? 'outlook' : 'gmail';
      const cn = { id: 'cn-' + Date.now(), name: v, st: 'ok' };
      dpConns(base).unshift(cn);
      x.conn = cn.id;
      DP.reconn = null; DP.signIn = false;
      dpPaint(); pbToast(`Now listening to ${v}`);
      return;
    }
    if (DP.backTo) {
      const base = (c.base || c.id) === 'outlook' ? 'outlook' : 'gmail';
      const cn = { id: 'cn-' + Date.now(), name: v, st: 'ok' };
      dpConns(base).unshift(cn);
      const owner = DP[DP.backTo];
      if (owner) { owner.conn = cn.id; owner.inbox = v; }
      DP.signIn = false; DP.open = DP.backTo; DP.backTo = null;
      dpPaint(); pbToast(`${v} is connected`);
      return;
    }
    dpGmailDeploy(x);
  };
  setTimeout(() => { input.focus(); input.select(); }, 0);
  const shut = () => { DP.signIn = false; DP.reconn = null; if (DP.backTo) { DP.open = DP.backTo; DP.backTo = null; } dpPaint(); };
  return h('div', { class: 'dp-si-dim', onclick: (e) => { if (e.target.classList.contains('dp-si-dim')) shut(); } },
    h('div', { class: 'dp-si', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'dp-si-t' },
      h('div', { class: 'dp-si-top' }, h('img', { src: brandSrc(ms ? 'microsoft' : 'google'), alt: '', class: 'dp-si-g' }), h('span', {}, ms ? 'Sign in with Microsoft' : 'Sign in with Google'),
        h('span', { class: 'dp-si-sample' }, 'Sample')),
      h('h3', { class: 'dp-si-t', id: 'dp-si-t' }, 'Sign in as your team’s legal mailbox'),
      h('p', { class: 'dp-si-s' }, 'Use the shared inbox people send legal requests to, not your own account.'),
      h('div', { class: 'dp-field' }, h('label', { class: 'dp-label', for: 'dp-g-mail' }, 'Email'), input, err),
      h('div', { class: 'dp-si-f' },
        h('button', { class: 'dp-btn', type: 'button', onclick: shut }, 'Cancel'),
        h('button', { class: 'dp-btn is-primary', type: 'button', onclick: go }, 'Continue'))));
}
