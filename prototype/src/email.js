/* ------------------------------------------------------------------
   email.js — the note itself as the job.

   The redline journey offers a covering note at the end, and that
   covers the case where the document is the work. This is the other
   half of a lawyer's correspondence: the reply to the counterparty
   that is the work, with no new analysis behind it. "Redraft this
   for Alpen, in my voice, the way I usually run these."

   Two things make it worth building rather than leaving to a blank
   compose window, and both are about honesty rather than fluency.

   · **Tone is observable or it is flattery.** "In your voice" means
     nothing unless it can be shown: these are the habits I can see
     in what you have sent, here is where I saw them, and you can
     turn any of them off. A model that claims to have captured
     somebody's voice without being able to name one habit has
     captured nothing and will produce an average of everyone.

   · **Structure is a negotiating choice, not a format.** Where you
     put the concession, whether you offer a call, whether you
     answer their points in their order or yours — each of those is
     a decision somebody made in the last three rounds, and copying
     it is copying the decision. So the structure is shown as the
     sequence it is, before a word is drafted.

   And the rule the whole file obeys: it drafts, it never sends.
------------------------------------------------------------------ */

const EM_WORDS = /\b(draft|redraft|re-?write|rewrite|write|reply to|respond to)\b[^.]*\b(email|e-mail|note|reply|response|message|letter)\b|\b(email|note|reply)\b[^.]*\b(to|for)\b[^.]*\b(counterparty|them|client|customer)\b/i;
const EM_TONE_ASK = /\b(my (tone|voice|style)|the way i (write|usually)|past (negotiation|emails)|how i usually|previous (emails|notes))\b/i;

/* ── what the person actually does, from what they have sent ─────
   Seven notes out of the sent folder, read for habits rather than
   for content. Each habit carries how often it holds and one place
   it can be checked, because a trait nobody can verify is a trait
   nobody should be asked to approve.
------------------------------------------------------------------ */
const EM_SENT = [
  { to: 'Acme', when: 'Oct', line: 'Thanks — comments attached. Two things matter: the cap and the audit right.' },
  { to: 'Harbor Retail', when: 'Sep', line: 'Attached. The only one I would push on is breach notification.' },
  { to: 'Kestrel', when: 'Sep', line: 'Comments attached. Happy to take the liability point on a call if easier.' },
  { to: 'Birch Labs', when: 'Aug', line: 'Thanks for turning this around. One substantive point, the rest drafting.' },
  { to: 'Orion', when: 'Aug', line: 'Attached, with two points flagged. Call Thursday if that is quicker.' },
];

const EM_TRAITS = [
  { k: 'short', label: 'Short paragraphs, no preamble',
    say: 'You open on the document, not on hoping they are well.',
    seen: '5 of 5 notes', on: true },
  { k: 'count', label: 'Name how many points there are',
    say: '"Two things matter", "one substantive point" — you tell them the size of the '
      + 'reply before they read it.', seen: '4 of 5 notes', on: true },
  { k: 'call', label: 'Offer a call when there is more than one point',
    say: 'Where two or more are open you offer the call in the same note rather than '
      + 'after another round.', seen: '3 of 5 notes', on: true },
  { k: 'we', label: 'We, not I',
    say: 'The position is the firm’s even when the email is yours.', seen: '5 of 5 notes',
    on: true },
  { k: 'noapol', label: 'No apology for the turnaround',
    say: 'You never open with sorry for the delay, even when there was one.',
    seen: '5 of 5 notes', on: true },
];

/* ── and how the notes are built ─────────────────────────────────
   The order is not a format. Putting the concession before the
   asks reads as goodwill; putting it after reads as a trade. Both
   are defensible and they are different negotiations, so the
   sequence is shown rather than assumed.
------------------------------------------------------------------ */
const EM_SHAPE = [
  { k: 'thanks', label: 'One line of thanks', say: 'Never more than a line.' },
  { k: 'state', label: 'What is attached, and its size',
    say: 'The marked-up document and how much of it moved.' },
  { k: 'points', label: 'The substantive points, worst first',
    say: 'Two or three, in our order rather than theirs — you have never answered a '
      + 'letter in the order it was written.' },
  { k: 'give', label: 'What we can live with, after the asks',
    say: 'Placed last of the substance, so it reads as a trade rather than an opening gift.' },
  { k: 'call', label: 'The offer of a call' },
  { k: 'sign', label: 'Best regards' },
];

function emIsAsk(prompt, pills) {
  const n = String(prompt || '');
  if (!EM_WORDS.test(n)) return null;
  /* a redline ask that happens to mention email is still a redline
     ask: this one is only for when the note is the work */
  if (typeof RD_WORDS !== 'undefined' && RD_WORDS.test(n) && !/email|note|reply/i.test(n.split(/\s+/)[0] || '')) {
    if (/redline|mark ?up/i.test(n)) return null;
  }
  /* ── nor is drafting a contract from something on an email ───
     "Draft an NDA for Apex from the template on this email" names
     the email as where the template is, not as the thing to write.
     What is being drafted is the agreement, so the drafting
     journey owns it \u2014 this one wrote a covering note instead and
     never made the document. */
  if (/\bdraft\b/i.test(n)
      && /\b(nda|agreement|msa|dpa|sow|contract|addendum|template)\b/i.test(n)
      && !/\b(email|note|reply|message)\b.*\b(to|for)\b/i.test(
        n.replace(/\b(on|in|from) (this|the|that) (email|thread|message)\b/i, ''))) {
    return null;
  }
  return { prompt: n, pills: pills || [], tone: EM_TONE_ASK.test(n) };
}

/* ── work out what you were already told ─────────────────────────
   The ask is "draft an email to Alpen Bank in my tone". It names
   the counterparty. Asking "which request is this about?" after
   that is the agent making the person say a thing they have just
   said — and it is the specific failure that makes an assistant
   feel like a form: every question it asks that the sentence
   already answered spends the person's patience and buys nothing.

   So the order is: what the sentence gave me, then what the record
   can settle from it, then — only for what is genuinely open — a
   question, narrowed to the thing that is actually ambiguous.

     · a request named outright                 → use it
     · a counterparty with one open request      → use it, say so
     · a counterparty with several               → ask, among theirs
     · a counterparty with none                  → write from the
       file, and say there is no request behind it
     · neither                                   → ask

   The fourth is the one worth having. "Nothing open with them" is
   not a reason to stop: we hold their agreements and their
   correspondence, and that is enough to write a note.
------------------------------------------------------------------ */
function emResolve(prompt) {
  const rows = (typeof rdIntakeRows === 'function' ? rdIntakeRows() : [])
    .filter(x => x.status !== 'done' && x.status !== 'closed');
  const id = (String(prompt).match(/\b(RQ-\d+)\b/i) || [])[1];
  if (id) {
    const r = rows.find(x => x.id.toLowerCase() === id.toLowerCase());
    if (r) return { r, how: `you named ${r.id}` };
  }
  const party = typeof tpWho === 'function' ? tpWho(prompt) : null;
  if (!party) return {};
  const first = rdNorm(party).split(' ')[0];
  const mine = rows.filter(x => x.counterparty
    && rdNorm(x.counterparty).split(' ')[0] === first);
  if (mine.length === 1) {
    return { r: mine[0], party,
      how: `you named ${party}, and ${mine[0].id} is the only thing open with them` };
  }
  if (mine.length > 1) return { many: mine, party };
  return { party, none: true };
}

function emTurn(ask) {
  const got = emResolve(ask.prompt);
  if (got.r) return emTone(ask, got.r, got.how);
  if (got.many) return emWhich(ask, got.many, got.party);
  if (got.none) {
    /* no request, but we know who: the file is enough */
    const file = typeof rdFile === 'function' ? rdFile(got.party) : null;
    return emTone(ask, { id: null, counterparty: file?.party || got.party,
      title: 'a note to ' + (file?.party || got.party), type: 'Correspondence' },
      `you named ${got.party}, and nothing is open with them \u2014 so this is written from `
      + 'the file rather than from a request');
  }
  return emWhich(ask);
}

function emWhich(ask, rows, party) {
  const all = rows || (typeof rdIntakeRows === 'function' ? rdIntakeRows() : [])
    .filter(x => x.counterparty).slice(0, 4);
  if (!all.length) return;
  rdPick({
    title: party ? `Which of the ${all.length} open with ${party}?`
      : 'Which request is the note about?',
    body: party
      ? 'You named them, so this is the only thing left open \u2014 they have more than one '
        + 'running and the note reads differently on each.'
      : 'The request tells me who it goes to and what has already been said, and both of '
        + 'those change the letter more than any instruction about tone.',
    options: all.slice(0, 4).map(x => ({ label: `${x.id} \u00b7 ${x.title}`,
      note: `${x.counterparty} \u00b7 ${x.type}` })),
    note: (i) => `Writing on ${all[i].id}.`,
    onPick: (i) => emTone(ask, all[i], `you picked ${all[i].id}`),
  });
}

/* ── and how the firm on the other side negotiates ───────────────
   Tone is half of it. A letter written the way you always write
   it, to a firm that answers point by point and pushes liability
   in every deal, is a letter that could have done more work.

   This comes out of the correspondence we hold with that firm —
   their notes to us — and what is read out of it is behaviour
   rather than character: what they come back on every time, how
   they answer, whether a call moves them, how long they take.

   Three rules, the same ones that keep our own tone honest. One
   thread is an anecdote and is named as one. Every trait carries
   where it was seen. And none of it is ever said to them: "you
   always push on liability" costs more than it buys, so it shapes
   the letter and stays out of it.
------------------------------------------------------------------ */
const EM_THEM = {
  'Acme Corp': { firm: 'Acme\u2019s in-house team', seen: 4, says: [
    { k: 'liability', what: 'comes back on liability every time',
      from: '4 of 4 rounds', use: 'say what we have already moved on it, before they ask' },
    { k: 'pointwise', what: 'answers point by point, in our numbering',
      from: '3 of 4 rounds', use: 'number the points so their reply lines up' },
    { k: 'calls', what: 'settles faster on a call than in writing',
      from: 'twice, both after one call', use: 'offer the call in this note rather than the next' },
  ] },
  'Harbor Retail plc': { firm: 'Harbor\u2019s counsel', seen: 2, says: [
    { k: 'slow', what: 'takes about three weeks to reply',
      from: '2 of 2 rounds', use: 'name a date rather than asking for one' },
  ] },
  'Alpen Bank AG': { firm: 'Alpen\u2019s legal team', seen: 1, says: [
    { k: 'formal', what: 'wrote once, formally, through outside counsel',
      from: 'one round \u2014 an anecdote, not a pattern',
      use: 'nothing is assumed from it; the note is written straight' },
  ] },
};
function emThem(party) {
  if (!party) return null;
  const key = Object.keys(EM_THEM).find(k =>
    rdNorm(k).split(' ')[0] === rdNorm(party).split(' ')[0]);
  return key ? { party: key, ...EM_THEM[key] } : null;
}

/* ── held in memory, not put up for approval ─────────────────────
   An earlier version published the habits as a surface and asked
   the lawyer to tick them. Wrong twice over: it makes the person
   do the agent's remembering, and it turns "write like me" into a
   form to fill in before every email.

   So the habits live in memory. They are said in one line when
   they are used — because a voice copied silently is a voice
   nobody can correct — and a correction said in passing is kept
   for next time rather than re-asked.
------------------------------------------------------------------ */
function emMemory() {
  try {
    if (typeof state === 'undefined' || !state) return EM_TRAITS.map(t => ({ ...t }));
    if (!state.emTone) {
      state.emTone = Object.fromEntries(EM_TRAITS.map(t => [t.k, true]));
      if (typeof save === 'function') save();
    }
    return EM_TRAITS.map(t => ({ ...t, on: state.emTone[t.k] !== false }));
  } catch { return EM_TRAITS.map(t => ({ ...t })); }
}
function emRemember(k, on) {
  try {
    if (typeof state === 'undefined' || !state) return;
    state.emTone = { ...(state.emTone || {}), [k]: on };
    if (typeof save === 'function') save();
  } catch {}
}

/* a correction said in passing is a correction: "no call this
   time", "use I rather than we". Taken from the ask, applied, kept. */
const EM_FIX = [
  [/\bno call\b|don'?t offer a call|without (offering )?a call/i, 'call', false],
  [/\boffer a call\b|suggest a call/i, 'call', true],
  [/\buse i\b|first person|not we\b/i, 'we', false],
  [/don'?t (say|name) how many|no count/i, 'count', false],
  [/apolog/i, 'noapol', false],
];
function emTakeFix(prompt) {
  const out = [];
  for (const [re, k, on] of EM_FIX) {
    if (!re.test(String(prompt || ''))) continue;
    emRemember(k, on); out.push({ k, on });
  }
  return out;
}

function emTone(ask, r, how) {
  rdSteps([
    { source: 'internal',
      query: r.id ? `Read ${r.id} · ${r.counterparty}`
        : `Looked for anything open with ${r.counterparty}`,
      count: r.id ? r.type : 'nothing open' },
    { source: 'internal', query: 'Read the last 5 notes you sent on matters like this',
      count: '5 notes',
      rows: EM_SENT.slice(0, 3).map(x => ({ source: 'outlook',
        title: `To ${x.to} · ${x.when}`, meta: x.line })) },
    { source: 'think', query: 'Read them for habits rather than for content',
      count: `${EM_TRAITS.length} habits` },
  ], (m) => {
    /* ── every claim in this paragraph is about something I read ──
       "You name how many points there are" is a claim about five
       emails. "They come back on liability every time" is a claim
       about four rounds. Both are checkable and neither is checkable
       from the sentence, so both carry their source. */
    const cites = [];
    const cite = (c) => { cites.push(c); return `[${cites.length}]`; };
    const fixed = emTakeFix(ask.prompt);
    const traits = emMemory();
    const them = emThem(r.counterparty);
    const on = traits.filter(t => t.on);
    m.text = (how ? `Going on ${how}${r.id ? cite({ kind: 'req', r,
        title: r.id, label: r.id, source: 'internal' })
      : cite({ kind: 'none', party: r.counterparty, title: 'The open requests',
        label: 'requests', source: 'internal' })}. ` : '')
      + 'From the five notes I have of yours I am carrying: '
      + on.map(t => t.label.toLowerCase() + cite({ kind: 'habit', t,
          title: `${t.seen} \u00b7 ${t.label}`, label: t.seen.replace(' notes', ''),
          source: 'outlook' })).join('; ')
      + '. '
      /* their side of it, said here and never in the letter */
      + (them
        ? `And ${them.seen === 1 ? 'the one round' : them.seen + ' rounds'} we have with `
          + `${them.firm}: ` + them.says.map(x => `${x.what}${cite({ kind: 'trait', x,
              them, title: `${them.firm} \u00b7 ${x.from}`, label: x.from.split(',')[0],
              source: 'outlook' })} \u2014 so ` + x.use).join('; ')
          + '. None of that goes in the note: telling them what they always do costs more '
          + 'than it buys. '
        : '')
      + (fixed.length
        ? 'You said otherwise about ' + fixed.map(f =>
            traits.find(t => t.k === f.k).label.toLowerCase()).join(' and ')
          + ', so that is changed and remembered. '
        : '')
      + 'Say if any of it is not you and I will keep that for next time rather than '
      + 'asking again.';
    m.cites = cites;
    renderBot(m); paintThread();
    setTimeout(() => emDraft(ask, r, traits, EM_SHAPE.map(x => ({ ...x, on: true })),
      them), 420);
  });
}

/* no artifact here: the tone is remembered, and what the agent
   remembers is said in the thread where it can be argued with. */

/* what is behind a citation in this journey: the notes themselves,
   the rounds themselves, the list that was empty */
function emCiteCard(c) {
  if (c.kind === 'habit') {
    return h('div', {},
      h('p', { class: 'rd-hov-t' }, c.t.label),
      h('p', { class: 'rd-hov-c' },
        h('span', { class: 'rd-hov-k' }, 'Seen in'), c.t.seen + ' \u2014 ' + c.t.say),
      ...EM_SENT.slice(0, 3).map(x => h('div', { class: 'rd-hov-p' },
        h('span', { class: 'rd-hov-h' }, `To ${x.to} \u00b7 ${x.when}`),
        h('span', { class: 'rd-hov-v' }, x.line))));
  }
  if (c.kind === 'trait') {
    return h('div', {},
      h('p', { class: 'rd-hov-t' }, c.them.firm),
      h('p', { class: 'rd-hov-c' },
        h('span', { class: 'rd-hov-k' }, 'Seen in'), c.x.from),
      h('p', { class: 'rd-hov-x' }, c.x.what + ' \u2014 so ' + c.x.use),
      h('p', { class: 'rd-hov-c rd-hov-gap' }, 'None of this is said to them.'));
  }
  /* a drafted field: what went in, and what put it there */
  if (c.kind === 'prov') {
    return h('div', {},
      h('p', { class: 'rd-hov-t' }, c.f.label),
      h('p', { class: 'rd-hov-c' },
        h('span', { class: 'rd-hov-k' }, 'Filled with'), String(c.v)),
      c.p?.quote ? h('div', { class: 'rd-hov-p' },
        h('span', { class: 'rd-hov-h' }, c.p.file || 'they wrote'),
        h('span', { class: 'rd-hov-v' }, c.p.quote)) : null,
      c.p?.how === 'you' ? h('p', { class: 'rd-hov-x' }, 'You chose this when I asked.')
        : c.why ? h('p', { class: 'rd-hov-x' }, c.why) : null);
  }
  if (c.kind === 'tpl') {
    return h('div', {},
      h('p', { class: 'rd-hov-t' }, c.tpl.name),
      c.tpl.description ? h('p', { class: 'rd-hov-x' }, c.tpl.description) : null,
      h('p', { class: 'rd-hov-c rd-hov-gap' },
        `${(c.tpl.fields || []).length} fields \u00b7 ${c.tpl.status || 'live'}`));
  }
  /* one line of a request's record: what it was, where it came
     from, and \u2014 where it is a message somebody is waiting on \u2014 the
     reply, offered at the point you are reading the thing that
     needs replying to rather than three screens away */
  if (c.kind === 'srcrow') {
    const x = c.x;
    const mail = x.src === 'outlook';
    const canReply = ['ask', 'chase'].includes(x.k) || ['slack', 'teams', 'outlook']
      .includes(x.src);
    return h('div', {},
      h('p', { class: 'rd-hov-t' }, x.who + ' \u00b7 ' + (x.ref || '')),
      h('p', { class: 'rd-hov-x' }, x.what),
      h('p', { class: 'rd-hov-c rd-hov-gap' },
        h('span', { class: 'rd-hov-k' }, 'From'),
        { doc: 'a document on the request', mail: 'an email thread', chat: 'a channel',
          dm: 'a direct message', sent: 'something you sent',
          signed: 'the repository' }[x.k] || x.src),
      canReply ? h('div', { class: 'hov-act' },
        h('button', { class: 'btn btn--ghost', type: 'button',
          onclick: (e) => { e.stopPropagation(); rdHoverShut(); emReplyTo(x); } },
          mail ? 'Draft a reply to this email' : 'Draft a reply to this message'))
        : null);
  }
  if (c.kind === 'req') {
    return h('div', {},
      h('p', { class: 'rd-hov-t' }, `${c.r.id} \u00b7 ${c.r.title}`),
      h('p', { class: 'rd-hov-x' }, `${c.r.counterparty} \u00b7 ${c.r.type}`
        + (c.r.attorney ? ` \u00b7 ${c.r.attorney}` : '')));
  }
  if (c.kind === 'none') {
    const rows = (typeof rdIntakeRows === 'function' ? rdIntakeRows() : [])
      .filter(x => x.counterparty).slice(0, 4);
    return h('div', {},
      h('p', { class: 'rd-hov-t' }, `Nothing open with ${c.party}`),
      h('p', { class: 'rd-hov-c' },
        h('span', { class: 'rd-hov-k' }, 'What is open'),
        rows.map(x => `${x.id} ${x.counterparty}`).join(' \u00b7 ')),
      h('p', { class: 'rd-hov-x' }, 'So the note is written from the file: what we have '
        + 'signed with them, and the correspondence.'));
  }
  return null;
}

/* ── replying to the thing in front of you ───────────────────────
   The day's list ends in two kinds of message somebody is waiting
   on: an ask with no request behind it, and something we sent that
   went quiet. Both have the same next move and it is the same two
   sentences every time, which is exactly the kind of work worth
   taking off a person.

   It drafts and stops. Nothing is sent, nothing is posted, and the
   draft says which message it answers \u2014 a reply with no quoted
   context is a reply nobody can place.
------------------------------------------------------------------ */
function emReplyTo(x) {
  const mail = x.src === 'outlook';
  const chase = x.k === 'chase';
  const traits = typeof emMemory === 'function' ? emMemory() : [];
  const on = (k) => traits.find(t => t.k === k)?.on;
  const esc = (t) => String(t == null ? '' : t)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const who = String(x.who || 'them').split(' ')[0];
  const id = 'em-reply-' + rdNorm(x.who + ' ' + (x.ref || '')).replace(/\s+/g, '-');

  const blocks = chase
    ? [
        { t: 'p', v: `${esc(who)},` },
        { t: 'p', v: 'Following up on the comments I sent' + (x.when ? ` in ${esc(x.when)}` : '')
          + '. Is there anything outstanding on your side, or shall I assume these are '
          + 'agreed?' },
        ...(on('call') ? [{ t: 'p', v: 'Happy to take it on a call if that is quicker.' }] : []),
        { t: 'p', v: 'Best regards,' },
      ]
    : [
        { t: 'p', v: `${esc(who)},` },
        { t: 'p', v: 'Thanks \u2014 I have it. I will come back to you with comments; if '
          + 'there is a date you are working to, tell me and I will work to it.' },
        { t: 'p', v: 'Best regards,' },
      ];

  ARTIFACTS[id] = {
    id, kind: 'mail', ext: '',
    name: `Reply to ${x.who}`,
    sub: `Draft \u00b7 ${x.ref || (mail ? 'email' : 'message')} \u00b7 no recipient yet`,
    to: [], cc: [],
    subject: chase ? 'Following up' : 'Re: ' + String(x.what).slice(0, 40),
    blocks,
  };

  const m = { role: 'bot', steps: [], text: '', thinking: false };
  thread.messages.push(m);
  m.text = `A reply to ${x.who}${x.ref ? ' in ' + x.ref : ''}, answering: \u201c`
    + String(x.what).slice(0, 90) + '\u201d. '
    + (chase
      ? 'It asks whether anything is outstanding rather than apologising for the gap \u2014 '
        + 'the gap is theirs.'
      : 'It takes the ask and asks for their date, which is the one thing that decides '
        + 'whether it is today\u2019s problem or next week\u2019s.')
    + (mail ? ' Nothing is sent.' : ' Nothing is posted.');
  m.artifact = id;
  paintThread();
  setTimeout(() => openArtifact(ARTIFACTS[id]), 320);
}

/* ── the note ────────────────────────────────────────────────── */
function emDraft(ask, r, traits, shape, them) {
  const on = (k) => traits.find(t => t.k === k)?.on;
  /* what we know about how they negotiate, used rather than said */
  const they = (k) => !!them?.says.some(x => x.k === k);
  const step = (k) => shape.find(x => x.k === k)?.on;
  const doc = (typeof mxDocuments === 'function' ? (mxDocuments(r) || [])[0] : null);
  const points = emPoints(r);
  const esc = (t) => String(t == null ? '' : t)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const blocks = [];
  if (step('thanks')) blocks.push({ t: 'p', v: 'Hello,' });
  if (step('state')) {
    blocks.push({ t: 'p', v: 'Thank you for sending this' + (doc ? ` — ${esc(doc.title)}` : '')
      + '. Our comments are attached, tracked alongside yours.' });
  }
  if (step('points') && points.ask.length) {
    /* they answer point by point, so the points are numbered: their
       reply lines up with ours and the round is one shorter */
    if (they('pointwise') && points.ask.length > 1) {
      blocks.push({ t: 'p', v: (on('count')
        ? `${points.ask.length} things matter, numbered so your reply can follow them:`
        : 'The substantive points, numbered:') });
      blocks.push({ t: 'ul', v: points.ask.map((x, i) => `${i + 1}. ${esc(x)}`) });
    } else {
      blocks.push({ t: 'p', v: (on('count')
          ? `${points.ask.length === 1 ? 'One thing matters' : points.ask.length + ' things matter'}: `
          : 'The substantive points are ')
        + esc(points.ask.join(', ').replace(/, ([^,]*)$/, ' and $1')) + '.' });
    }
    /* the thing they come back on every round: answered before it
       is asked, which is the whole value of having read the file */
    if (they('liability') && !points.ask.some(x => /liabil/i.test(x))) {
      blocks.push({ t: 'p', v: 'On liability, we have already moved as far as we can and '
        + 'the drafting attached reflects that.' });
    }
  }
  if (step('give') && points.give.length) {
    blocks.push({ t: 'p', v: 'We can live with '
      + esc(points.give.join(' and ')) + ' as drafted.' });
  }
  /* the habit is "offer a call when there is more than one point".
     Turned off, there is no call line at all \u2014 reading the switch
     the other way round was offering one precisely when the person
     had said not to. */
  /* a call is offered where our habit says so, and also where the
     record says a call is what moves this firm */
  if (step('call') && (they('calls') || (on('call') && points.ask.length > 1))) {
    blocks.push({ t: 'p', v: they('calls')
      ? 'Shall we take these on a call? The last two rounds went quicker that way.'
      : 'Happy to take any of it on a call if that is quicker than another pass.' });
  }
  /* they are slow, so the date is named rather than asked for */
  if (they('slow')) {
    blocks.push({ t: 'p', v: 'If we can have your comments by the end of next week we '
      + 'should still make the date you have in mind.' });
  }
  if (step('sign')) blocks.push({ t: 'p', v: 'Best regards,' });

  const id = 'em-draft-' + (r.id || rdNorm(r.counterparty).replace(/\s+/g, '-'));
  ARTIFACTS[id] = {
    id, kind: 'mail', ext: '',
    name: `${r.counterparty} — ${r.title}`,
    sub: `Draft · ${r.id || r.counterparty} · no recipient yet`,
    to: [], cc: [], subject: `${r.counterparty} — our comments`, blocks,
  };

  const m = { role: 'bot', steps: [], text: '', thinking: false };
  thread.messages.push(m);
  const off = traits.filter(t => !t.on).map(t => t.label.toLowerCase());
  m.text = (r.id ? `Drafted on ${r.id}` : `Drafted for ${r.counterparty}`)
    + ', in the shape your last five took: thanks, what is attached, '
    + 'the substantive points worst first, then what we can live with, then the call. '
    + (them ? `It is also written for ${them.firm}: `
      + them.says.filter(x => they(x.k)).map(x => x.use).join('; ') + '. ' : '')
    + (off.length ? `I have left out ${off.join(' and ')}, as you said. ` : '')
    + 'It has no recipient on it and nothing in it says where our fallback sits. Nothing '
    + 'is sent.';
  m.artifact = id;
  paintThread();
  setTimeout(() => openArtifact(ARTIFACTS[id]), 320);
}

/* what the request already knows is at issue */
function emPoints(r) {
  /* an intake row does not carry its review, so it is found the way
     everything else here finds one: by who the agreement is with */
  let key = r.review;
  if (!key && typeof RD_REVIEWS !== 'undefined' && r.counterparty) {
    key = (RD_REVIEWS.find(x => x.who.test(r.counterparty)) || {}).id;
  }
  const rev = key && typeof JV_REVIEWS !== 'undefined' ? JV_REVIEWS[key] : null;
  const cl = (rev?.clauses || []);
  const nm = (c) => String(c.topic || c.heading || '').replace(/^\d+\.\s*/, '').toLowerCase();
  return {
    ask: cl.filter(c => c.status === 'unacceptable').slice(0, 3).map(nm),
    give: cl.filter(c => c.status === 'fallback').slice(0, 2).map(nm),
  };
}
