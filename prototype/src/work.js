/* ------------------------------------------------------------------
   work.js — the request as the subject of the conversation.

   The other journeys start from a document. These start from a piece
   of work: a ticket with a counterparty, a history, three documents
   and somebody waiting. Five asks, and they share one spine — read
   the record, say what it holds, and never write to it without a
   press.

     · "fetch the latest on RQ-1047 and redline it"
     · "what is the latest on RQ-1047" → a summary somebody senior
       can read, drawn from every source the request touches
     · "update RQ-1047" → fields changed, shown before they are
       written
     · "draft an email and attach the latest from RQ-1047"
     · "what should I be doing today" → the day, as a page

   What makes these different from the document journeys is that the
   answer is almost never in one place. A request's state lives in
   its documents, its emails, a Slack thread and somebody's memory,
   and the one thing the agent can add is reading all of them at
   once and saying which said what.
------------------------------------------------------------------ */

const WK_LATEST = /\b(latest|status|where (are |is )?(we|it|this)|what('s| has) happened|catch me up|update me|summar(y|ise|ize))\b/i;
const WK_TODAY = /\b(today|my day|actionables?|what should i|on my plate|my queue|due)\b/i;
const WK_UPDATE = /\b(update|change|set|assign|reassign|move|mark|bump|push)\b/i;
const WK_FETCH = /\b(fetch|pull|get|take) .*\b(latest|newest|last)\b|\blatest (doc|document|version|draft)\b/i;

const wkWhen = (t) => /^\d{4}-/.test(String(t)) && typeof pbWhen === 'function'
  ? pbWhen(t) : String(t);

function wkRows() {
  try { return (typeof rdIntakeRows === 'function' ? rdIntakeRows() : []); } catch { return []; }
}
function wkFind(prompt) {
  const rows = wkRows();
  const id = (String(prompt).match(/\b(RQ-\d+)\b/i) || [])[1];
  if (id) return rows.find(r => r.id.toLowerCase() === id.toLowerCase()) || null;
  const party = typeof tpWho === 'function' ? tpWho(prompt) : null;
  if (!party) return null;
  const first = rdNorm(party).split(' ')[0];
  const mine = rows.filter(r => r.counterparty
    && rdNorm(r.counterparty).split(' ')[0] === first && r.status !== 'done');
  return mine.length === 1 ? mine[0] : null;
}

const WK_PORT = /\b(all|every|my) (open )?(requests?|tickets?|matters?)\b|\bsummary (doc|document) of (my|the) requests?\b|\bwhere everything stands\b/i;

function wkIsAsk(prompt, pills) {
  const n = String(prompt || '');
  /* ── an ask with the work attached is not about a ticket ─────
     "Mark up the Northwind MSA against our SaaS playbook" carries
     the word mark, and a counterparty this desk has a request for,
     so it read as "update the request" and answered that nothing
     in the sentence was a field it could change. Anything with a
     document or a playbook on it is a piece of work, and the work
     journeys own it. */
  if ((pills || []).some(p => p.kind === 'file' || p.kind === 'source')) return null;
  const r = wkFind(n);
  /* across everything, rather than about one of them */
  if (WK_PORT.test(n) && !r) return { kind: 'portfolio', prompt: n };
  if (WK_TODAY.test(n) && /\b(my|i|me)\b/i.test(n) && !r) return { kind: 'today', prompt: n };
  if (!r && !WK_TODAY.test(n)) return null;
  if (WK_FETCH.test(n) && /redline|mark ?up/i.test(n)) return { kind: 'redline', r, prompt: n };
  if (WK_LATEST.test(n)) return { kind: 'latest', r, prompt: n };
  if (WK_UPDATE.test(n) && r) return { kind: 'update', r, prompt: n };
  if (WK_TODAY.test(n)) return { kind: 'today', prompt: n };
  return null;
}

function wkTurn(ask) {
  if (ask.kind === 'portfolio') return wkPortfolio(ask);
  if (ask.kind === 'today') return wkToday(ask);
  if (ask.kind === 'latest') return wkLatestTurn(ask);
  if (ask.kind === 'update') return wkUpdateTurn(ask);
  if (ask.kind === 'redline') return wkRedlineLatest(ask);
}

/* ── everything the request touches ──────────────────────────────
   Documents, the mail threads, the channels, and what the
   repository holds with that counterparty. Each entry keeps where
   it came from, because a timeline whose rows cannot be traced is
   a story rather than a record.
------------------------------------------------------------------ */
function wkSources(r) {
  const out = [];
  const docs = (typeof mxDocuments === 'function' ? mxDocuments(r) : r.documents) || [];
  for (const d of docs) {
    for (const v of (d.versions || [])) {
      out.push({ k: 'doc', when: v.when || r.created, who: v.by || 'somebody',
        what: `${v.name} of ${String(d.title).replace(/\.\w+$/, '')}`,
        src: 'internal', ref: d.title });
    }
  }
  const party = r.counterparty ? rdNorm(r.counterparty).split(' ')[0] : null;
  if (party) {
    for (const [sub, ch] of Object.entries(typeof RD_CHANNELS !== 'undefined' ? RD_CHANNELS : {})) {
      for (const f of (ch.files || [])) {
        if (!rdNorm(f.name + ' ' + f.text).includes(party)) continue;
        out.push({ k: ch.thread ? 'mail' : ch.dm ? 'dm' : 'chat', when: f.when,
          who: f.who, what: f.text, src: ch.app, ref: ch.channel || sub });
      }
    }
    for (const x of (typeof EM_SENT !== 'undefined' ? EM_SENT : [])) {
      if (rdNorm(x.to).split(' ')[0] !== party) continue;
      out.push({ k: 'sent', when: x.when, who: 'you', what: x.line,
        src: 'outlook', ref: 'to ' + x.to });
    }
    const file = typeof rdFile === 'function' ? rdFile(r.counterparty) : null;
    for (const p of (file?.prior || []).slice(0, 2)) {
      out.push({ k: 'signed', when: rdYear(p.signed), who: 'both', what: p.name,
        src: 'sharepoint', ref: p.kind });
    }
  }
  return out;
}

/* ── where it stands, for somebody who has not been following ────
   The hardest thing to write by hand and the easiest to write
   badly: a status that lists activity rather than state. Four
   questions, in the order a CXO asks them — what is this, where
   has it got to, what is holding it, and what do you need from me.
------------------------------------------------------------------ */
/* ── the same rule here ──────────────────────────────────────────
   "What is the latest on RQ-1047" is a question, and the answer to
   a question is an answer. Publishing it makes a document nobody
   asked for and a shelf that fills with stale status pages: the
   state will have moved by Thursday and the page will not have.

   It becomes a document only when the ask says so — a summary to
   send, something for somebody who will not open the request. So
   the answer goes in the chat with its sources on it, and the page
   is offered in one line rather than made. */
const WK_ASDOC = /\b(doc|document|summary|write.?up|one.?pager|send|share|for the (ceo|cxo|board|exec))\b/i;

function wkLatestTurn(ask) {
  const r = ask.r;
  const src = wkSources(r);
  rdSteps([
    { source: 'internal', query: `Read ${r.id} · ${r.title}`,
      count: `${r.status} · ${r.type}` },
    { source: 'internal', query: 'Read everything it touches',
      count: `${src.length} entries`,
      /* a row that prints an ISO timestamp is a row written for a
         machine, in a list a person is reading */
      rows: src.slice(0, 4).map(x => ({ source: x.src,
        title: `${x.who} · ${wkWhen(x.when)}`,
        meta: String(x.what).slice(0, 90) })) },
    { source: 'think', query: 'Sorted what is state from what is only activity',
      count: 'done' },
  ], (m) => {
    if (WK_ASDOC.test(ask.prompt)) {
      m.text = `${r.id}, written for somebody who has not been following it. Everything in `
        + 'it is from the record and each line says which part — a status nobody can trace '
        + 'is a story.';
      m.artifact = wkSummaryArtifact(r, src);
      renderBot(m); paintThread();
      const a = ARTIFACTS[m.artifact];
      if (a && typeof openArtifact === 'function') setTimeout(() => openArtifact(a), 320);
      return;
    }
    const said = wkStandText(r, src);
    m.text = said.text;
    m.cites = said.cites;
    /* a page is worth making only if somebody else has to read it,
       and that is the person's call rather than mine */
    m.asDoc = { r, src };
    renderBot(m); paintThread();
  });
}

/* the same four states, as an answer */
function wkStandText(r, src) {
  const cites = [];
  const cite = (c) => { cites.push(c); return `[${cites.length}]`; };
  const days = Math.round((new Date(r.due) - new Date()) / 864e5);
  const dueSay = r.status === 'done' ? 'done'
    : days < 0 ? `${-days} day${-days === 1 ? '' : 's'} past the date`
    : days === 0 ? 'due today' : `due in ${days} day${days === 1 ? '' : 's'}`;
  const docs = src.filter(x => x.k === 'doc');
  const last = docs[docs.length - 1];
  const talk = src.filter(x => x.k !== 'doc' && x.k !== 'signed');
  const signed = src.filter(x => x.k === 'signed');

  const out = [];
  out.push(`${r.id}${cite({ kind: 'req', r, title: `${r.id} \u00b7 ${r.title}`,
    label: r.id, source: 'internal' })} \u2014 ${r.title}. `
    + `${r.counterparty || 'No counterparty'}, ${dueSay}, `
    + (r.attorney ? `${r.attorney} has it` : 'nobody on legal has picked it up') + '.');

  const pts = [];
  pts.push('- **Where it has got to.** ' + (last
    ? `${last.what} \u2014 ${last.who}, ${wkWhen(last.when)}`
      + cite({ kind: 'srcrow', x: last, title: last.what, label: 'document',
          source: last.src })
      + `, ${docs.length} version${docs.length === 1 ? '' : 's'} in all`
    : 'no document has come in yet, so there is nothing to read against a playbook'));
  pts.push('- **What is holding it.** '
    + (r.status === 'waiting' ? 'waiting on somebody outside legal'
      : r.attorney ? `with ${r.attorney}` : 'nobody on legal has picked it up')
    + `, ${dueSay}${r.urgent ? ', flagged urgent' : ''}`);
  if (talk.length) {
    pts.push('- **What has been said.** ' + talk.slice(0, 3).map(x =>
      `${x.who} ${wkWhen(x.when)}: \u201c${String(x.what).slice(0, 80)}\u201d`
      + cite({ kind: 'srcrow', x, title: `${x.who} \u00b7 ${x.ref}`,
          label: x.k === 'sent' ? 'sent' : x.k === 'chat' ? 'channel' : x.k,
          source: x.src })).join('; '));
  }
  if (signed.length) {
    pts.push('- **What we already have with them.** ' + signed.map(x =>
      `${x.what} (${x.ref}, ${x.when})`
      + cite({ kind: 'srcrow', x, title: x.what, label: 'on file', source: x.src }))
      .join('; '));
  }
  out.push(pts.join('\n'));
  out.push('What this does not know: anything said on a call, and anything in a system I '
    + 'am not connected to.');
  return { text: out.join('\n\n'), cites };
}

function wkSummaryArtifact(r, src) {
  const id = 'wk-sum-' + r.id;
  ARTIFACTS[id] = { id, kind: 'stand', ext: '',
    name: `${r.id} — where it stands`,
    sub: `${r.counterparty || 'No counterparty'} · ${src.length} sources read`,
    r, src };
  return id;
}

function renderStand(a) {
  const r = a.r, src = a.src;
  const el = h('div', { class: 'mp' });
  const due = new Date(r.due);
  const days = Math.round((due - new Date()) / 864e5);
  const dueSay = r.status === 'done' ? 'Done'
    : days < 0 ? `Overdue by ${-days} day${-days === 1 ? '' : 's'}`
    : days === 0 ? 'Due today' : `Due in ${days} day${days === 1 ? '' : 's'}`;

  el.append(h('div', { class: 'mp-head' },
    h('h2', { class: 'mp-t' }, `${r.id} — where it stands`),
    h('p', { class: 'mp-s' }, `${r.title}. ${r.counterparty || 'No counterparty named'} · `
      + `${dueSay}${r.attorney ? ' · ' + r.attorney + ' has it' : ' · nobody has picked it up'}.`)));

  const sec = (label, lines) => {
    if (!lines.length) return;
    el.append(h('p', { class: 'mp-sec' }, label));
    el.append(h('div', { class: 'mp-list' }, ...lines));
  };

  /* what the state actually is, rather than what happened */
  const docs = src.filter(x => x.k === 'doc');
  const last = docs[docs.length - 1];
  sec('Where it has got to', [
    h('div', { class: 'rd-map-row mp-wide' },
      h('span', { class: 'rd-map-rung mp-sent' }, last
        ? `${last.what} — ${last.who}, ${pbWhen ? pbWhen(last.when) : last.when}`
        : 'No document has come in yet',
        h('span', { class: 'mp-why mp-why-q' }, last
          ? 'the newest version on the request'
          : 'so there is nothing to read against a playbook')),
      h('span', { class: 'rd-map-arrow', 'aria-hidden': 'true' }, '→'),
      h('span', { class: 'mp-con' }, docs.length ? `${docs.length} versions` : 'none')),
  ]);

  sec('What is holding it', [
    h('div', { class: 'rd-map-row mp-wide' },
      h('span', { class: 'rd-map-rung mp-sent' },
        r.status === 'waiting' ? 'Waiting on somebody outside legal'
          : r.attorney ? `With ${r.attorney}` : 'Nobody on legal has picked it up',
        h('span', { class: 'mp-why mp-why-q' }, dueSay.toLowerCase()
          + (r.urgent ? ' · flagged urgent' : ''))),
      h('span', { class: 'rd-map-arrow', 'aria-hidden': 'true' }, '→'),
      h('span', { class: 'mp-con' }, r.status)),
  ]);

  const talk = src.filter(x => x.k !== 'doc' && x.k !== 'signed');
  sec('What has been said', talk.slice(0, 6).map(x =>
    h('div', { class: 'rd-map-row mp-wide' },
      h('span', { class: 'rd-map-rung mp-sent' }, `${x.who} · ${wkWhen(x.when)}`,
        h('span', { class: 'mp-why mp-why-q' }, x.what)),
      h('span', { class: 'rd-map-arrow', 'aria-hidden': 'true' }, '→'),
      h('span', { class: 'mp-con' }, x.ref))));

  const signed = src.filter(x => x.k === 'signed');
  sec('What we have with them already', signed.map(x =>
    h('div', { class: 'rd-map-row mp-wide' },
      h('span', { class: 'rd-map-rung mp-sent' }, x.what,
        h('span', { class: 'mp-why mp-why-q' }, `${x.ref} · signed ${x.when}`)),
      h('span', { class: 'rd-map-arrow', 'aria-hidden': 'true' }, '→'),
      h('span', { class: 'mp-con' }, 'on file'))));

  el.append(h('p', { class: 'mp-gap' },
    h('span', { class: 'mp-gap-k' }, 'What this does not know'),
    'Anything said on a call, and anything in a system I am not connected to. Where a line '
    + 'above has no source beside it, I have not written it.'));
  return el;
}

/* ── the asks that never became a ticket ─────────────────────────
   The line at the bottom of the day used to be "only as complete
   as the intake is" \u2014 true, and a cop-out: the things that go
   wrong are sitting in a DM and an unanswered email, and both are
   readable. So they are read.

   Two kinds, and the second is the one nobody tracks:

     \u00b7 somebody asked for something and it never became a request
     \u00b7 we sent something and nobody replied

   Each one says whether it already matches an open request, because
   the useful finding is not "here is a message" \u2014 it is "here is a
   message about a matter with no ticket behind it".
------------------------------------------------------------------ */
function wkInbox() {
  const rows = wkRows().filter(r => r.status !== 'done');
  const onTicket = (name) => {
    const n = rdNorm(name);
    return rows.find(r => r.counterparty
      && n.includes(rdNorm(r.counterparty).split(' ')[0])) || null;
  };
  const out = [];
  for (const [sub, ch] of Object.entries(typeof RD_CHANNELS !== 'undefined' ? RD_CHANNELS : {})) {
    for (const f of (ch.files || [])) {
      /* a message that asks for something: the question mark is a
         weak signal and it is the one a person uses too */
      if (!/\?|can (you|legal)|could you|have a look|review|need/i.test(f.text)) continue;
      out.push({ k: 'ask', who: f.who, when: f.when, what: f.text,
        where: ch.channel || sub, src: ch.app, req: onTicket(f.name + ' ' + f.text),
        ref: ch.channel || sub });
    }
  }
  for (const [sub, rowsOf] of Object.entries(typeof TP_EMAILS !== 'undefined' ? TP_EMAILS : {})) {
    out.push({ k: 'ask', who: (rowsOf[0] || [])[2] ? 'the sender' : 'somebody',
      when: 'this week', what: sub, where: 'email', src: 'outlook',
      req: onTicket(sub), ref: 'email' });
  }
  for (const x of (typeof EM_SENT !== 'undefined' ? EM_SENT : [])) {
    /* we wrote, and there is nothing after it in the record */
    out.push({ k: 'chase', who: x.to, when: x.when, what: x.line,
      where: 'your sent mail', src: 'outlook', req: onTicket(x.to), ref: 'to ' + x.to });
  }
  return out;
}

/* ── the day, as a page ──────────────────────────────────────────
   "What should I be doing today" is a question about a queue, and
   the answer a queue gives by default is everything sorted by
   date. That is a list, not an answer. What a lawyer wants is the
   three things that will go wrong if they are not touched today,
   and then everything else in the order it will become that.

   So: overdue, due today, waiting on somebody who has stopped
   replying, and the rest. The counts are the evidence and the
   order is the opinion.
------------------------------------------------------------------ */
function wkToday(ask) {
  const rows = wkRows().filter(r => r.status !== 'done');
  const now = new Date();
  const days = (r) => Math.round((new Date(r.due) - now) / 864e5);
  const mine = rows.filter(r => !r.attorney || r.attorney === (typeof USER !== 'undefined'
    ? USER.name : 'Roger Bennett'));
  const inbox = wkInbox();
  const loose = inbox.filter(x => x.k === 'ask' && !x.req);
  const chase = inbox.filter(x => x.k === 'chase');
  rdSteps([
    { source: 'internal', query: 'Read the open requests', count: `${rows.length} open` },
    { source: 'slack', query: 'Read the channels and chats for anything being asked of you',
      count: `${inbox.filter(x => x.k === 'ask').length} asks`,
      rows: inbox.filter(x => x.k === 'ask').slice(0, 3).map(x => ({ source: x.src,
        title: `${x.who} \u00b7 ${x.where}`, meta: String(x.what).slice(0, 80) })) },
    { source: 'outlook', query: 'Read what you sent and nobody answered',
      count: `${chase.length} unanswered` },
    { source: 'think', query: 'Sorted them by what goes wrong if nobody touches it today',
      count: `${mine.filter(r => days(r) <= 0).length + loose.length} cannot wait` },
  ], (m) => {
    /* ── your own queue is an answer ──────────────────────────
       A page of my own day is a page I read once and never open
       again, and by tomorrow it is wrong. The list goes in the
       chat; the dashboard is offered for the case somebody else
       is reading it, or it is being kept open. */
    const late = mine.filter(r => days(r) < 0);
    const now = mine.filter(r => days(r) === 0);
    const wait = mine.filter(r => r.status === 'waiting' && days(r) > 0);
    const soon = mine.filter(r => days(r) > 0 && r.status !== 'waiting')
      .sort((a, b) => days(a) - days(b));
    const cites = [];
    const cite = (r) => { cites.push({ kind: 'req', r, title: `${r.id} \u00b7 ${r.title}`,
      label: r.id, source: 'internal' }); return `[${cites.length}]`; };
    const cite0 = (x) => { cites.push({ kind: 'srcrow', x,
      title: `${x.who} \u00b7 ${x.ref}`, label: x.src === 'outlook' ? 'mail' : x.src,
      source: x.src }); return `[${cites.length}]`; };
    const line = (r) => `${r.title}${cite(r)}`
      + ` \u00b7 ${r.counterparty || 'no counterparty'}`
      + (days(r) < 0 ? ` \u00b7 ${-days(r)}d late`
        : days(r) === 0 ? ' \u00b7 today' : ` \u00b7 ${days(r)}d`)
      + (r.urgent ? ' \u00b7 urgent' : '');
    const out = [];
    out.push(late.length
      ? `${late.length} ${late.length === 1 ? 'request is' : 'requests are'} already past `
        + 'the date they were promised. Those first; the rest in the order it will become '
        + 'that.'
      : 'Nothing is overdue. In the order things will become urgent, which is not the '
        + 'order they arrived.');
    const sec = (label, list) => {
      if (!list.length) return;
      out.push(`**${label}**`);
      out.push(list.slice(0, 5).map(r => '- ' + line(r)).join('\n'));
    };
    sec('Past the date', late);
    sec('Due today', now);
    /* the ones with nothing behind them: no ticket, no owner, no
       date, and somebody waiting anyway */
    if (loose.length) {
      out.push('**Asked of you, with no request behind it**');
      out.push(loose.slice(0, 4).map(x => `- ${x.who} in ${x.where}, ${x.when}: `
        + `\u201c${String(x.what).slice(0, 70)}\u201d`
        + cite0(x) + ' \u2014 nothing filed, so nothing is tracking it').join('\n'));
    }
    sec('Waiting on somebody else', wait);
    if (chase.length) {
      out.push('**You wrote, and nobody answered**');
      out.push(chase.slice(0, 3).map(x => `- ${x.who}, ${x.when}: `
        + `\u201c${String(x.what).slice(0, 60)}\u201d` + cite0(x)
        + (x.req ? ` \u2014 on ${x.req.id}` : ' \u2014 and no request to chase it from'))
        .join('\n'));
    }
    sec('Coming', soon);
    out.push('The requests are only as complete as the intake is, which is why the two '
      + 'lists above are here: they are the work that has not been filed yet.');
    m.text = out.join('\n\n');
    m.cites = cites;
    m.asBoard = { rows, mine, days };
    renderBot(m); paintThread();
  });
}

function wkTodayArtifact(rows, mine, days) {
  const id = 'wk-today';
  const band = (r) => days(r) < 0 ? 'late' : days(r) === 0 ? 'now'
    : r.status === 'waiting' ? 'wait' : 'soon';
  ARTIFACTS[id] = { id, kind: 'today', ext: '',
    name: 'Today', sub: `${mine.length} with you · ${rows.length} open in all`,
    groups: [
      { k: 'late', label: 'Past the date', say: 'Promised and missed — somebody outside '
        + 'legal is waiting and does not know why', rows: mine.filter(r => band(r) === 'late') },
      { k: 'now', label: 'Due today', say: 'Today or it joins the list above',
        rows: mine.filter(r => band(r) === 'now') },
      { k: 'wait', label: 'Waiting on somebody else', say: 'Not yours to move, but yours '
        + 'to chase', rows: mine.filter(r => band(r) === 'wait') },
      { k: 'soon', label: 'Coming', say: 'In the order they will become urgent',
        rows: mine.filter(r => band(r) === 'soon').sort((a, b) => days(a) - days(b)) },
    ].filter(g => g.rows.length),
    days };
  return id;
}

function renderToday(a) {
  const el = h('div', { class: 'mp' });
  el.append(h('div', { class: 'mp-head' },
    h('h2', { class: 'mp-t' }, 'Today'),
    h('p', { class: 'mp-s' }, `${a.sub}. Ordered by what goes wrong if nobody touches it, `
      + 'which is not the order they arrived and not the order of the dates.')));
  for (const g of a.groups) {
    el.append(h('p', { class: 'mp-sec' }, `${g.label} · ${g.rows.length}`));
    el.append(h('p', { class: 'wk-say' }, g.say));
    el.append(h('div', { class: 'mp-list' }, ...g.rows.map(r => {
      const d = a.days(r);
      return h('div', { class: 'rd-map-row mp-wide' + (g.k === 'late' ? ' is-none' : '') },
        h('span', { class: 'rd-map-rung mp-sent' }, `${r.id} · ${r.title}`,
          h('span', { class: 'mp-why mp-why-q' },
            `${r.counterparty || 'no counterparty'} · ${r.type}`
            + (r.urgent ? ' · flagged urgent' : ''))),
        h('span', { class: 'rd-map-arrow', 'aria-hidden': 'true' }, '→'),
        h('button', { class: 'mp-pick', type: 'button',
          onclick: () => mxOpen('intake', r.id) },
          h('span', { class: 'mp-con' }, d < 0 ? `${-d}d late` : d === 0 ? 'today'
            : `${d}d`),
          h('span', { class: 'caret', 'aria-hidden': 'true' })));
    })));
  }
  el.append(h('p', { class: 'mp-gap' },
    h('span', { class: 'mp-gap-k' }, 'What is not here'),
    'Anything nobody has filed as a request. The page is only as complete as the intake is, '
    + 'and the things that go wrong are usually the ones that never became a ticket.'));
  return el;
}

/* ── a summary across all of them, and the note that sends it ────
   The monthly ask from somebody senior: where is everything. It is
   the same shape as one request's summary and it fails in the same
   way if it lists activity, so it is written as four states and
   nothing else — and the covering note says what is worth their
   attention rather than repeating the table.
------------------------------------------------------------------ */
function wkPortfolio(ask) {
  const rows = wkRows().filter(r => r.status !== 'done');
  rdSteps([
    { source: 'internal', query: 'Read every open request', count: `${rows.length} open` },
    { source: 'think', query: 'Grouped them by what somebody senior would act on',
      count: 'four groups' },
  ], (m) => {
    m.text = 'A summary of everything open, written to be read by somebody who will not '
      + 'open any of them. It says what is at risk and what needs a decision; the rest is '
      + 'a count.';
    m.artifact = wkPortArtifact(rows);
    m.sendPort = rows;
    renderBot(m); paintThread();
    const a = ARTIFACTS[m.artifact];
    if (a && typeof openArtifact === 'function') setTimeout(() => openArtifact(a), 320);
  });
}

function wkPortArtifact(rows) {
  const now = new Date();
  const days = (r) => Math.round((new Date(r.due) - now) / 864e5);
  const esc = (t) => String(t == null ? '' : t)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const late = rows.filter(r => days(r) < 0);
  const urgent = rows.filter(r => r.urgent && days(r) >= 0);
  const unowned = rows.filter(r => !r.attorney);
  const blocks = [
    { t: 'meta', v: `${rows.length} open requests · read ${new Date().toLocaleDateString('en-GB',
      { day: 'numeric', month: 'long', year: 'numeric' })}` },
    { t: 'p', v: `${esc(String(late.length))} past the date they were promised, `
      + `${esc(String(urgent.length))} flagged urgent and still inside it, and `
      + `${esc(String(unowned.length))} that nobody on legal has picked up.` },
  ];
  const sec = (title, list, why) => {
    if (!list.length) return;
    blocks.push({ t: 'h2', v: esc(title) });
    blocks.push({ t: 'p', v: esc(why) });
    blocks.push({ t: 'ul', v: list.slice(0, 6).map(r =>
      `<b>${esc(r.id)}</b> — ${esc(r.title)} · ${esc(r.counterparty || 'no counterparty')}`
      + ` · ${days(r) < 0 ? esc(-days(r) + ' days late') : esc('due in ' + days(r) + ' days')}`
      + (r.attorney ? ` · ${esc(r.attorney)}` : ' · <b>unowned</b>')) });
  };
  sec('Past the date', late, 'Promised and missed. Somebody outside legal is waiting on '
    + 'each of these and has not been told why.');
  sec('Flagged urgent', urgent, 'Still inside the date, and the business has said they '
    + 'cannot slip.');
  sec('Nobody has picked up', unowned, 'In the queue with no lawyer against them. These '
    + 'are the ones that become the first list.');
  blocks.push({ t: 'h2', v: 'What this does not say' });
  blocks.push({ t: 'p', v: 'How hard any of them is. A three-week negotiation and a '
    + 'one-line answer look the same in a queue, and nothing in the record tells me which '
    + 'is which.' });
  const id = 'wk-port';
  ARTIFACTS[id] = { id, kind: 'doc', ext: 'docx',
    name: 'Open requests — where everything stands',
    sub: `${rows.length} open`,
    versions: [{ name: 'Summary', when: 'Just now', by: 'Clavia', blocks }] };
  return id;
}

function wkPortMail(rows) {
  const now = new Date();
  const days = (r) => Math.round((new Date(r.due) - now) / 864e5);
  const late = rows.filter(r => days(r) < 0);
  const unowned = rows.filter(r => !r.attorney);
  const id = 'wk-port-mail';
  ARTIFACTS[id] = { id, kind: 'mail', ext: '',
    name: 'Open requests — covering note', sub: 'Draft · internal · no recipient yet',
    to: [], cc: [], subject: `Legal — ${rows.length} open requests`,
    blocks: [
      { t: 'p', v: 'Hello,' },
      { t: 'p', v: `A summary of the ${rows.length} open requests is attached. Two things `
        + 'worth your attention rather than the whole table:' },
      { t: 'ul', v: [
        late.length ? `<b>${late.length} past the date</b> — each has somebody outside legal `
          + 'waiting and nobody has told them why' : null,
        unowned.length ? `<b>${unowned.length} with no lawyer against them</b> — these are `
          + 'the ones that become the first list' : null,
      ].filter(Boolean) },
      { t: 'p', v: 'Nothing in it says how hard any of them is, which is the thing a queue '
        + 'cannot tell you.' },
      { t: 'p', v: 'Best regards,' },
    ] };
  return id;
}

/* ── changing the request itself ─────────────────────────────────
   The one journey here that writes. Everything it would change is
   shown first, as a list of before-and-after, because a field
   changed quietly on a shared record is the hardest kind of change
   to notice and the easiest to get wrong — "Friday" is a different
   date to two people in two offices.
------------------------------------------------------------------ */
const WK_FIELDS = [
  [/\b(urgent|not urgent)\b/i, 'urgent', (n) => !/not urgent/i.test(n)],
  [/\bassign(?:ed)? to ([A-Z][a-z]+ [A-Z][a-z]+)/i, 'attorney', (n, m) => m[1]],
  [/\b(in progress|progress|waiting|done|closed|new)\b/i, 'status',
    (n, m) => ({ 'in progress': 'progress', progress: 'progress', waiting: 'waiting',
      done: 'done', closed: 'done', new: 'new' })[m[1].toLowerCase()]],
  [/\bdue (?:date )?(?:to |on )?(tomorrow|today|friday|monday|next week|in \d+ days?)\b/i,
    'due', (n, m) => m[1].toLowerCase()],
];
const WK_DUE = { today: 0, tomorrow: 1, friday: 4, monday: 7, 'next week': 7 };

function wkUpdateTurn(ask) {
  const r = ask.r, n = ask.prompt;
  const changes = [];
  for (const [re, key, val] of WK_FIELDS) {
    const m = re.exec(n);
    if (!m) continue;
    const to = val(n, m);
    if (to === undefined || to === null) continue;
    if (key === 'due') {
      const add = WK_DUE[to] ?? (parseInt((to.match(/\d+/) || [])[0] || '0', 10) || 0);
      const d = new Date(); d.setDate(d.getDate() + add); d.setHours(17, 0, 0, 0);
      changes.push({ key, label: 'Due', from: new Date(r.due).toLocaleDateString('en-GB'),
        to: d.toLocaleDateString('en-GB'), value: d.toISOString(), said: to });
      continue;
    }
    if (String(r[key]) === String(to)) continue;
    changes.push({ key, label: { urgent: 'Urgent', attorney: 'Owner', status: 'Status' }[key],
      from: String(r[key] ?? '—'), to: String(to), value: to });
  }
  if (!changes.length) {
    const m = { role: 'bot', steps: [], text: `I can see ${r.id}, but nothing in that `
      + 'sentence is a field I can change. The ones I can: the owner, the status, the due '
      + 'date, and whether it is urgent. Anything else is a note on the request, which is '
      + 'yours to write.', thinking: false };
    thread.messages.push(m); renderBot(m); paintThread();
    return;
  }
  rdPick({
    title: `Change ${changes.length === 1 ? 'one field' : changes.length + ' fields'} on ${r.id}?`,
    body: changes.map(c => `${c.label}: ${c.from} → ${c.to}`).join(' · ')
      + '. It is a shared record, so this is the one thing here that other people will see '
      + 'without being told.',
    options: [
      { label: 'Yes, change them', note: 'Written to the request now, and said in the thread.' },
      { label: 'Leave it', note: 'Nothing is written.' },
    ],
    note: (i) => i === 0 ? `${r.id} updated.` : 'Left as it was.',
    onPick: (i) => {
      if (i !== 0) return;
      for (const c of changes) r[c.key] = c.value;
      r.updated = typeof mxNow === 'function' ? mxNow() : new Date().toISOString();
      try { save(); } catch {}
      const m = { role: 'bot', steps: [], text: `${r.id} updated: `
        + changes.map(c => `${c.label.toLowerCase()} ${c.from} → ${c.to}`).join('; ')
        + `. Nobody has been told — the record changed, not the people on it.`,
        thinking: false };
      m.openReq = r.id;
      thread.messages.push(m); paintThread();
      if (typeof toast === 'function') toast(`${r.id} updated.`);
    },
  });
}

/* ── the latest document on a ticket, redlined ───────────────────
   The commonest thing a lawyer does on a Monday, and three steps
   that are each cheap and each skipped: find which of the four
   documents on the request is actually the newest, check it is
   the one they meant, and put the result back as a version of it
   rather than as a new file nobody can line up.
------------------------------------------------------------------ */
function wkRedlineLatest(ask) {
  const r = ask.r;
  const docs = (typeof mxDocuments === 'function' ? mxDocuments(r) : r.documents) || [];
  if (!docs.length) {
    const m = { role: 'bot', steps: [], text: `${r.id} has no document on it yet, so there `
      + 'is nothing to mark up. Add one and ask again.', thinking: false };
    thread.messages.push(m); renderBot(m); paintThread();
    return;
  }
  /* newest by the last version's date, not by the order they were
     added: a document can gain a version long after it arrived */
  const newest = docs.map(d => ({ d, v: (d.versions || [])[d.versions.length - 1] }))
    .sort((a, b) => String(b.v?.when || '').localeCompare(String(a.v?.when || '')))[0];
  const pb = (typeof rdPlaybooks === 'function' ? rdPlaybooks() : [])
    .find(b => new RegExp(b.id, 'i').test(r.type + ' ' + r.title)) || null;

  rdSteps([
    { source: 'internal', query: `Read ${r.id} · ${docs.length} `
      + `document${docs.length === 1 ? '' : 's'}`, count: r.counterparty || r.type,
      rows: docs.map(d => ({ source: 'internal', title: d.title,
        meta: `${(d.versions || []).length} version${(d.versions || []).length === 1 ? '' : 's'}`
          + ` · newest ${(d.versions || [])[d.versions.length - 1]?.name || ''}` })) },
    { source: 'think', query: 'Took the newest by its last version rather than by the order '
      + 'they were added', count: newest.d.title },
  ], (m) => {
    m.text = `The newest on ${r.id} is ${newest.d.title} — `
      + `${newest.v?.name || 'version ' + (newest.d.versions || []).length}, `
      + `${newest.v?.by || 'somebody'}${newest.v?.when && typeof pbWhen === 'function'
        ? ' ' + pbWhen(newest.v.when) : ''}. `
      + 'I will mark that up, and when it is done the offer will be to file it as the next '
      + 'version of that document rather than as a new file.';
    renderBot(m); paintThread();
    /* straight into the redline journey, with the request remembered
       so the filing offer knows where it belongs */
    setTimeout(() => {
      const ask2 = { doc: newest.d.title, docs: [newest.d.title], pb,
        pbs: pb ? [pb] : [], needs: !pb, fromReq: r, fromDoc: newest.d };
      rdTurn('Redline this against our playbook', ask2);
    }, 500);
  });
}
