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
  { id: 'slack', name: 'Slack', kind: 'chat', tint: '#4A154B',
    blurb: 'Let your team send requests to Clavia from Slack.',
    offNote: 'Connect Slack to choose how people reach Clavia: direct messages, @mentions or dedicated channels.' },
  { id: 'gmail', name: 'Gmail', kind: 'mail', tint: '#C5221F',
    blurb: 'Clavia picks up intake requests sent to your team inbox in Gmail.',
    offNote: 'Connect Gmail to set the intake inbox and choose who is always copied on replies.' },
];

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

/* the bot scopes the Slack app needs, from the platform's setup notes */
const DP_SCOPES = ['app_mentions:read', 'chat:write', 'channels:history', 'groups:history', 'im:history',
  'users:read', 'users:read.email', 'files:read', 'reactions:write', 'channels:read', 'groups:read'];
const DP_EVENTS = ['app_mention', 'message.channels', 'message.groups', 'message.im'];

const DP_STEPS = ['Download the Clavia app', 'Create an app in your Slack workspace', 'Add your tokens',
  'Choose how people reach Clavia', 'Connect Slack to Clavia'];

const dpFresh = (id) => id === 'slack'
  ? { st: 'off', step: 0, bot: '', user: '', tried: false, methods: { dm: true, mention: true, channel: false }, chans: [], custom: false }
  : { st: 'off', inbox: '', cc: [], custom: false, customErr: false };

const DP = { tab: 'slack', menu: null, signIn: false, timer: 0, el: null, slack: dpFresh('slack'), gmail: dpFresh('gmail') };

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
  pause: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9.5 7v10M14.5 7v10"/></svg>',
};

/* the tag on anything the design shows that no backend does yet */
const dpUndecided = () => h('span', { class: 'dp-nd', tabindex: '0',
  'data-tip': 'A proposal. Nothing in Clavia supports this yet; the PM team decides.' }, 'Not decided');

const dpSpin = () => h('span', { class: 'sx-spin', 'aria-hidden': 'true' });

/* the coarse state the preview control shows for a channel */
function dpCoarse(id) {
  const st = DP[id].st;
  if (st === 'deploying') return 'deploying';
  if (st === 'live' || st === 'paused' || st === 'failed') return st;
  return 'off';
}

/* ── open and close ── */
function dpOpen(tab) {
  if (DP.el) return;
  if (tab) DP.tab = tab;
  const dim = h('div', { class: 'pb-dim dp-dim', onclick: (e) => { if (e.target === dim) dpClose(); } });
  DP.el = dim;
  dim.append(h('div', { class: 'dp', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Deployments',
    onclick: (e) => {
      /* a click outside an open picker closes it */
      if (DP.menu && !e.target.closest('.dp-pick')) { DP.menu = null; dpPaint(); }
    } }));
  document.body.append(dim);
  addEventListener('keydown', dpKey, true);
  dpPaint();
}

function dpClose() {
  if (!DP.el) return;
  clearTimeout(DP.timer);
  /* a deploy that never finished is not left half done in the prototype */
  for (const id of ['slack', 'gmail']) if (DP[id].st === 'deploying') DP[id].st = id === 'slack' ? 'setup' : 'off';
  DP.menu = null; DP.signIn = false;
  removeEventListener('keydown', dpKey, true);
  const dim = DP.el; DP.el = null;
  dim.classList.add('is-closing');
  setTimeout(() => dim.remove(), 150);
}

function dpKey(e) {
  if (e.key !== 'Escape') return;
  e.stopPropagation(); e.preventDefault();
  if (DP.menu) { DP.menu = null; dpPaint(); }
  else if (DP.signIn) { DP.signIn = false; dpPaint(); }
  else dpClose();
}

/* ── paint: the whole dialog, keeping the reader's place ── */
function dpPaint() {
  if (!DP.el) return;
  const box = DP.el.querySelector('.dp');
  const keep = box.querySelector('.dp-main')?.scrollTop || 0;
  const c = DP_CHANNELS.find(x => x.id === DP.tab);
  const main = h('div', { class: 'dp-main' },
    dpPreview(c),
    h('button', { class: 'dp-x', type: 'button', 'aria-label': 'Close deployments', html: DP_SVG.x, onclick: dpClose }),
    h('div', { class: 'dp-body' }, dpHead(c), ...(c.id === 'slack' ? dpSlack() : dpGmail())));
  box.replaceChildren(...[dpTabs(), main, DP.signIn ? dpSignIn() : null].filter(Boolean));
  main.scrollTop = keep;
}

function dpTabs() {
  return h('nav', { class: 'dp-tabs', 'aria-label': 'Channels' },
    h('div', { class: 'dp-tabs-l' }, 'Deployments'),
    ...DP_CHANNELS.map(c => {
      const st = dpCoarse(c.id);
      return h('button', { class: 'dp-tab' + (DP.tab === c.id ? ' is-on' : ''), type: 'button', 'aria-current': DP.tab === c.id ? 'page' : null,
        onclick: () => { DP.tab = c.id; DP.menu = null; dpPaint(); } },
        h('span', { class: 'dp-tile is-sm', style: `background:${c.tint}`, 'aria-hidden': 'true' }),
        h('span', { class: 'dp-tab-n' }, c.name),
        st === 'off' ? null : h('span', { class: 'dp-dot is-' + st, role: 'img', 'aria-label': DP_STATES.find(s => s[0] === st)[1] }));
    }));
}

/* prototype only: jump the channel to any state */
function dpPreview(c) {
  const now = dpCoarse(c.id);
  return h('div', { class: 'dp-pv', role: 'group', 'aria-label': 'Preview state (prototype only)' },
    h('span', { class: 'dp-pv-l' }, 'Preview state'),
    ...DP_STATES.map(([k, label]) => h('button', { class: 'dp-pv-b' + (now === k ? ' is-on' : ''), type: 'button', 'aria-pressed': String(now === k),
      onclick: () => dpSetState(c.id, k) }, label)));
}

function dpSetState(id, k) {
  clearTimeout(DP.timer);
  DP.menu = null; DP.signIn = false;
  const x = DP[id];
  if (k === 'off') { DP[id] = dpFresh(id); return dpPaint(); }
  if (id === 'slack') {
    if (!x.bot) Object.assign(x, { bot: 'xoxb-sample-bot-token', user: 'xoxp-sample-user-token' });
    x.step = k === 'deploying' || k === 'failed' ? 4 : 5;
    if (k === 'deploying') return dpSlackDeploy();
  } else {
    x.inbox ||= DP_SAMPLE.inbox;
    if (k === 'deploying') return dpGmailDeploy();
  }
  x.st = k;
  dpPaint();
}

/* ── the channel's header: tile, name, what it is for, and its controls ── */
function dpHead(c) {
  const x = DP[c.id];
  const acts = [];
  if (c.id === 'slack') {
    const on = x.st !== 'off' && x.st !== 'paused' && x.st !== 'failed';
    acts.push(h('button', { class: 'dp-sw' + (on ? ' is-on' : ''), type: 'button', role: 'switch', 'aria-checked': String(on),
      'aria-label': 'Enable Slack', onclick: dpSlackSwitch }, h('span', { class: 'dp-sw-k' })));
    if (['live', 'paused', 'failed'].includes(x.st)) acts.push(dpDisconnectBtn(c));
  } else {
    if (x.st === 'off') acts.push(h('button', { class: 'dp-btn', type: 'button', 'aria-label': 'Connect Gmail', onclick: () => { DP.signIn = true; dpPaint(); } }, 'Connect'));
    else if (x.st === 'deploying') acts.push(h('span', { class: 'dp-conn is-busy' }, dpSpin(), 'Connecting…'));
    else if (x.st === 'live' || x.st === 'paused') acts.push(h('span', { class: 'dp-conn', html: DP_SVG.check }, 'Connected'), dpDisconnectBtn(c));
    else if (x.st === 'failed') acts.push(dpDisconnectBtn(c));
  }
  return h('header', { class: 'dp-head' },
    h('span', { class: 'dp-tile', style: `background:${c.tint}`, 'aria-hidden': 'true', html: DP_SVG[c.kind] }),
    h('div', { class: 'dp-head-m' }, h('h2', { class: 'dp-name' }, c.name), h('p', { class: 'dp-blurb' }, c.blurb)),
    h('div', { class: 'dp-head-a' }, ...acts));
}

function dpDisconnectBtn(c) {
  return h('button', { class: 'dp-btn is-quiet', type: 'button', onclick: () => pbConfirm({
    title: `Disconnect ${c.name}?`,
    lead: c.id === 'slack' ? 'Clavia stops picking up messages in Slack.' : 'Clavia stops picking up requests sent to the intake inbox.',
    action: 'Disconnect',
    run: () => { clearTimeout(DP.timer); DP[c.id] = dpFresh(c.id); dpPaint(); pbToast(`${c.name} is disconnected`); },
  }) }, 'Disconnect');
}

/* a line across the top of the body: live, paused, failed */
function dpBanner(kind, text, act) {
  return h('div', { class: 'dp-ban is-' + kind, role: kind === 'failed' ? 'alert' : 'status' },
    h('span', { class: 'dp-ban-ic', 'aria-hidden': 'true', html: kind === 'live' ? DP_SVG.check : kind === 'paused' ? DP_SVG.pause : DP_SVG.warn }),
    h('span', { class: 'dp-ban-t' }, text),
    act ? h('button', { class: 'dp-btn is-sm', type: 'button', onclick: act.run }, act.label) : null);
}

/* ═══ Slack ═══ */

function dpSlackSwitch() {
  const x = DP.slack;
  clearTimeout(DP.timer);
  if (x.st === 'off') x.st = 'setup';
  else if (x.st === 'live') x.st = 'paused';
  else if (x.st === 'paused') x.st = 'live';
  else if (x.st === 'failed') { DP.slack = dpFresh('slack'); }
  else x.st = 'off';                       // setup, deploying or waiting on the webhook: put it away
  DP.menu = null;
  dpPaint();
}

function dpSlackDeploy() {
  const x = DP.slack;
  x.st = 'deploying'; x.step = 4;
  dpPaint();
  clearTimeout(DP.timer);
  DP.timer = setTimeout(() => { if (x === DP.slack && x.st === 'deploying') { x.st = 'webhook'; dpPaint(); } }, 2200);
}

function dpSlack() {
  const x = DP.slack;
  if (x.st === 'off') return [h('div', { class: 'dp-off' }, DP_CHANNELS[0].offNote)];
  const total = DP_STEPS.length;
  const settled = ['live', 'paused', 'failed'].includes(x.st);
  const out = [];
  if (x.st === 'live') out.push(dpBanner('live', 'Clavia is live in Slack'));
  if (x.st === 'paused') out.push(dpBanner('paused', 'Clavia isn’t answering. Turn it back on', { label: 'Resume', run: () => { x.st = 'live'; dpPaint(); pbToast('Clavia is answering in Slack again'); } }));
  if (x.st === 'failed') out.push(dpBanner('failed', DP_SAMPLE.slackFail, { label: 'Try again', run: () => { Object.assign(x, { st: 'setup', step: 2, bot: '', user: '', tried: false }); dpPaint(); } }));

  const rows = DP_STEPS.map((title, i) => {
    const done = i < x.step, current = i === x.step && !settled;
    return h('li', { class: 'dp-step' + (done ? ' is-done' : current ? ' is-current' : '') },
      h('div', { class: 'dp-step-rail' },
        h('span', { class: 'dp-step-c', 'aria-hidden': 'true', html: done ? DP_SVG.check : null }, done ? null : String(i + 1)),
        i < total - 1 ? h('span', { class: 'dp-step-line', 'aria-hidden': 'true' }) : null),
      h('div', { class: 'dp-step-m' },
        h('div', { class: 'dp-step-h' },
          h('span', { class: 'dp-step-t' }, title),
          i === 3 ? dpUndecided() : null,
          done && !settled && x.st !== 'deploying' && x.st !== 'webhook'
            ? h('button', { class: 'dp-edit', type: 'button', onclick: () => { x.step = i; DP.menu = null; dpPaint(); } }, 'Edit') : null),
        h('span', { class: 'dp-step-s' }, DP_SLACK_LINES[i]),
        current ? DP_SLACK_BODY[i](x) : null));
  });
  out.push(h('section', { class: 'dp-setup' },
    h('div', { class: 'dp-setup-h' }, h('span', { class: 'dp-h3' }, 'Set up Slack'), h('span', { class: 'dp-prog' }, `${Math.min(x.step, total)} of ${total} done`)),
    h('ol', { class: 'dp-steps' }, ...rows)));
  return out;
}

const DP_SLACK_LINES = [
  'Install it from Settings › Get App & Extension.',
  'Follow the setup guide to create the Clavia app in Slack and install it to your workspace.',
  'Paste the bot token and user token from the Slack app you created.',
  'Pick one or more ways your team can send requests in Slack.',
  'Clavia is deployed to your Slack app, then Slack needs the address to send messages to.',
];

const dpNext = () => { DP.slack.step += 1; DP.menu = null; dpPaint(); };

const DP_SLACK_BODY = [
  /* 1: still an open question what this app is; kept as the design has it */
  () => h('div', { class: 'dp-acts' },
    h('button', { class: 'dp-btn', type: 'button', onclick: () => pbToast('Get App & Extension is not in this prototype yet') }, 'Open Get App & Extension'),
    h('button', { class: 'dp-btn is-primary', type: 'button', onclick: dpNext }, 'I’ve installed it')),

  /* 2: the app in Slack, with the scopes its bot needs */
  () => h('div', { class: 'dp-stack' },
    h('div', { class: 'dp-scopes' },
      h('span', { class: 'dp-scopes-l' }, 'Under OAuth & Permissions, give the bot these scopes'),
      h('ul', { class: 'dp-chips' }, ...DP_SCOPES.map(s => h('li', { class: 'dp-code' }, h('span', { 'aria-hidden': 'true', html: DP_SVG.check }), s)))),
    h('div', { class: 'dp-acts' },
      h('a', { class: 'dp-btn', href: '#', onclick: (e) => { e.preventDefault(); pbToast('The setup guide is not written yet'); } }, 'Read the setup guide', h('span', { html: DP_SVG.out, 'aria-hidden': 'true' })),
      h('button', { class: 'dp-btn is-primary', type: 'button', onclick: dpNext }, 'I’ve created the app'))),

  /* 3: both tokens, both required */
  (x) => {
    const err = h('span', { class: 'dp-err', role: 'alert' });
    const save = h('button', { class: 'dp-btn is-primary', type: 'button' }, 'Save tokens');
    const problem = () => {
      const b = x.bot.trim(), u = x.user.trim();
      if (b && !/^xoxb-/.test(b)) return 'The bot token should start with xoxb-';
      if (u && !/^xoxp-/.test(u)) return 'The user token should start with xoxp-';
      return '';
    };
    /* typing does not repaint, so the field keeps its focus */
    const sync = () => {
      save.disabled = !x.bot.trim() || !x.user.trim();
      const p = problem();
      err.textContent = x.tried ? p : '';
      err.hidden = !(x.tried && p);
    };
    save.onclick = () => { if (problem()) { x.tried = true; sync(); return; } x.tried = false; dpNext(); };
    const field = (id, label, key, ph, hint) => h('div', { class: 'dp-field' },
      h('label', { class: 'dp-label', for: id }, label),
      h('input', { class: 'dp-in', id, type: 'password', autocomplete: 'off', spellcheck: 'false', placeholder: ph, value: x[key],
        oninput: (e) => { x[key] = e.target.value; x.tried = false; sync(); } }),
      h('span', { class: 'dp-hint' }, hint));
    const el = h('div', { class: 'dp-stack is-form' },
      field('dp-bot', 'Bot token', 'bot', 'xoxb-…', 'Starts with xoxb-. Found under OAuth & Permissions in your Slack app.'),
      field('dp-user', 'User token', 'user', 'xoxp-…', 'Starts with xoxp-. Found on the same page.'),
      err, h('div', { class: 'dp-acts' }, save));
    sync();
    return el;
  },

  /* 4: the design's ways in, shown as a proposal */
  (x) => {
    const m = x.methods;
    const any = m.dm || m.mention || m.channel;
    const defs = [
      ['dm', 'Direct messages', 'People message Clavia one-to-one'],
      ['mention', '@Mentions', '@Clavia replies when someone tags @Clavia in a channel it has been added to'],
      ['channel', 'Dedicated channels', 'Clavia picks up every new message in the channels you choose, no tag needed'],
    ];
    return h('div', { class: 'dp-stack' },
      h('div', { class: 'dp-ways', role: 'group', 'aria-label': 'Ways to reach Clavia in Slack' },
        ...defs.map(([k, t, d]) => h('div', { class: 'dp-way' },
          h('button', { class: 'dp-way-b', type: 'button', role: 'checkbox', 'aria-checked': String(!!m[k]),
            onclick: () => { m[k] = !m[k]; DP.menu = null; dpPaint(); } },
            h('span', { class: 'dp-box' + (m[k] ? ' is-on' : ''), 'aria-hidden': 'true', html: m[k] ? DP_SVG.check : null }),
            h('span', { class: 'dp-way-m' }, h('span', { class: 'dp-way-t' }, t), h('span', { class: 'dp-way-s' }, d))),
          k === 'channel' && m.channel ? dpChanPicker(x) : null))),
      any ? null : h('span', { class: 'dp-err' }, 'Pick at least one way, or Clavia won’t receive anything in Slack'),
      h('div', { class: 'dp-acts' }, h('button', { class: 'dp-btn is-primary', type: 'button', disabled: !any, onclick: () => { if (any) dpSlackDeploy(); } }, 'Continue')));
  },

  /* 5: deploy, then the webhook URL to paste into Slack */
  (x) => {
    if (x.st === 'deploying') return h('div', { class: 'dp-deploying', role: 'status' }, dpSpin(), 'Deploying Clavia to your Slack app…');
    const url = DP_SAMPLE.webhook;
    return h('div', { class: 'dp-stack' },
      h('div', { class: 'dp-field' },
        h('span', { class: 'dp-label' }, 'Webhook URL'),
        h('div', { class: 'dp-url' },
          h('code', { class: 'dp-url-t' }, url),
          h('button', { class: 'dp-btn is-sm', type: 'button', html: MI(GLYPHS.copy),
            onclick: () => { navigator.clipboard?.writeText(url).catch(() => {}); pbToast('Webhook URL copied'); } }, 'Copy'))),
      h('ol', { class: 'dp-how' },
        h('li', {}, 'In your Slack app, open ', h('b', {}, 'Event Subscriptions'), ' and turn ', h('b', {}, 'Enable Events'), ' on.'),
        h('li', {}, 'Paste the URL as the ', h('b', {}, 'Request URL'), '. Wait until Slack shows ', h('b', {}, 'Verified'), '.'),
        h('li', {}, 'Under ', h('b', {}, 'Subscribe to bot events'), ', add ',
          ...DP_EVENTS.flatMap((ev, i) => [i ? (i === DP_EVENTS.length - 1 ? ' and ' : ', ') : null, h('code', { class: 'dp-code is-inline' }, ev)]),
          '. Save, and reinstall the app if Slack asks.'),
        h('li', {}, 'In each channel Clavia should hear, type ', h('code', { class: 'dp-code is-inline' }, '/invite @Clavia'), '.')),
      h('div', { class: 'dp-acts' }, h('button', { class: 'dp-btn is-primary', type: 'button',
        onclick: () => { x.step = 5; x.st = 'live'; dpPaint(); } }, 'I’ve pasted it')));
  },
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

/* ═══ Gmail ═══ */

function dpGmailDeploy() {
  const x = DP.gmail;
  x.st = 'deploying'; DP.signIn = false;
  dpPaint();
  clearTimeout(DP.timer);
  DP.timer = setTimeout(() => { if (x === DP.gmail && x.st === 'deploying') { x.st = 'live'; dpPaint(); } }, 2200);
}

function dpGmail() {
  const x = DP.gmail;
  const c = DP_CHANNELS[1];
  if (x.st === 'off') return [h('div', { class: 'dp-off' }, c.offNote)];
  if (x.st === 'deploying') return [h('div', { class: 'dp-deploying is-box', role: 'status' }, dpSpin(),
    h('span', {}, 'Deploying Clavia to Gmail…', h('span', { class: 'dp-deploying-s' }, `Signed in as ${x.inbox}`)))];
  if (x.st === 'failed') return [dpBanner('failed', DP_SAMPLE.gmailFail, { label: 'Try again', run: () => { DP.signIn = true; dpPaint(); } })];
  const out = [];
  if (x.st === 'paused') out.push(dpBanner('paused', 'Clavia isn’t answering. Turn it back on', { label: 'Resume', run: () => { x.st = 'live'; dpPaint(); pbToast('Clavia is listening to the inbox again'); } }));
  out.push(h('section', { class: 'dp-mail' },
    h('div', { class: 'dp-mail-r' },
      h('div', { class: 'dp-sec-h' }, h('span', { class: 'dp-h3' }, 'Intake inbox'), h('span', { class: 'dp-sec-s' }, 'Requests sent here are picked up by Clavia')),
      h('div', { class: 'dp-inbox' },
        h('span', { class: 'dp-listen is-' + x.st }, h('span', { class: 'dp-dot is-' + x.st, 'aria-hidden': 'true' }), x.st === 'live' ? 'Listening' : 'Paused'),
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
      h('span', { class: 'dp-h3-row' }, h('label', { class: 'dp-h3', for: 'dp-cc' }, 'Always CC'), dpUndecided()),
      h('span', { class: 'dp-sec-s' }, 'These people are copied on every reply Clavia sends to a requester')),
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

/* a stand-in for Google's sign-in window */
function dpSignIn() {
  const x = DP.gmail;
  const input = h('input', { class: 'dp-in', id: 'dp-g-mail', type: 'email', autocomplete: 'off', value: x.inbox || DP_SAMPLE.inbox,
    onkeydown: (e) => { if (e.key === 'Enter') { e.preventDefault(); go(); } } });
  const err = h('span', { class: 'dp-err', hidden: true }, 'Enter a valid email address');
  const go = () => {
    const v = input.value.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { err.hidden = false; return; }
    x.inbox = v; dpGmailDeploy();
  };
  setTimeout(() => { input.focus(); input.select(); }, 0);
  return h('div', { class: 'dp-si-dim', onclick: (e) => { if (e.target.classList.contains('dp-si-dim')) { DP.signIn = false; dpPaint(); } } },
    h('div', { class: 'dp-si', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'dp-si-t' },
      h('div', { class: 'dp-si-top' }, h('img', { src: brandSrc('google'), alt: '', class: 'dp-si-g' }), h('span', {}, 'Sign in with Google'),
        h('span', { class: 'dp-si-sample' }, 'Sample')),
      h('h3', { class: 'dp-si-t', id: 'dp-si-t' }, 'Sign in as your team’s legal mailbox'),
      h('p', { class: 'dp-si-s' }, 'Use the shared inbox people send legal requests to, not your own account.'),
      h('div', { class: 'dp-field' }, h('label', { class: 'dp-label', for: 'dp-g-mail' }, 'Email'), input, err),
      h('div', { class: 'dp-si-f' },
        h('button', { class: 'dp-btn', type: 'button', onclick: () => { DP.signIn = false; dpPaint(); } }, 'Cancel'),
        h('button', { class: 'dp-btn is-primary', type: 'button', onclick: go }, 'Continue'))));
}
