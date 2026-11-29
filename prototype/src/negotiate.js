/* ------------------------------------------------------------------
   negotiate.js — points to make, and what stands behind each one.

   The ask is the oldest one in the job: "they will not move on
   liability, what do I say". It is not a document question, and the
   failure mode is the opposite of the redline's. A redline that
   overreaches produces an argument; advice that overreaches produces
   a lawyer repeating a confident sentence they cannot stand behind
   when the other side pushes.

   So every point carries what it rests on, and the three kinds of
   backing are not equal:

     · our ladder           what we said we wanted, before this deal
     · what we have signed  the strongest, because it already
                            survived a negotiation with somebody
     · what they have done  theirs, and the only one that predicts
                            what happens next

   And three things it will not do: it will not say our red line out
   loud as a threat, it will not invent a precedent, and it will not
   tell anybody what their deal is worth. The last one is the line
   between help and advice nobody asked a lawyer for.
------------------------------------------------------------------ */

const NG_WORDS = /\b(help me negotiate|negotiat(e|ing) (this|the|with)|what (should|can) i say|talking points|points to (make|raise)|how (do|should) i (push|respond|answer)|they (are )?(refus|push|insist|want))/i;

function ngIsAsk(prompt, pills) {
  const n = String(prompt || '');
  if (!NG_WORDS.test(n)) return null;
  return { prompt: n, pills: pills || [] };
}

/* which rung the situation is about: named in the sentence, matched
   on what the ladder calls it */
function ngRung(prompt, pb) {
  const n = rdNorm(prompt);
  let best = null, score = 0;
  for (const c of (pb?.clauses || [])) {
    const s = typeof rdTopicScore === 'function' ? rdTopicScore(c.topic, prompt) : 0;
    const direct = n.includes(rdNorm(c.topic)) ? 1 : 0;
    const v = Math.max(s, direct);
    if (v > score) { score = v; best = c; }
  }
  return score >= .6 ? best : null;
}

function ngTurn(ask) {
  const party = typeof tpWho === 'function' ? tpWho(ask.prompt) : null;
  const r = typeof wkFind === 'function' ? wkFind(ask.prompt) : null;
  const pbs = typeof rdPlaybooks === 'function' ? rdPlaybooks() : [];
  const pb = pbs.find(b => new RegExp(b.id, 'i').test(ask.prompt))
    || (r && pbs.find(b => new RegExp(b.id, 'i').test(r.type + ' ' + r.title)))
    || pbs[0];
  const rung = ngRung(ask.prompt, pb);
  const who = party || r?.counterparty || null;

  rdSteps([
    { source: 'think',
      query: rung ? `Read what you are being pushed on: ${rung.topic.toLowerCase()}`
        : 'Read the situation for which position it is about',
      count: rung ? 'one rung' : 'not named' },
    { source: 'internal',
      query: who ? `Looked up what we have signed with ${who}` : 'Looked for a counterparty',
      count: who && typeof rdFile === 'function'
        ? ((rdFile(who)?.prior || []).length
          ? `${(rdFile(who).prior || []).length} on file` : 'nothing on file')
        : 'none named' },
    { source: 'internal',
      query: who ? `Read the rounds we have had with ${who}` : 'Read past rounds',
      count: who && typeof emThem === 'function' && emThem(who)
        ? `${emThem(who).seen} rounds` : 'none on file' },
  ], (m) => {
    const out = ngPoints(ask, pb, rung, who);
    m.text = out.text;
    m.cites = out.cites;
    m.artifact = ngArtifact(ask, pb, rung, who, out);
    renderBot(m); paintThread();
    const a = ARTIFACTS[m.artifact];
    if (a && typeof openArtifact === 'function') setTimeout(() => openArtifact(a), 320);
  });
}

/* ── the points ──────────────────────────────────────────────── */
function ngPoints(ask, pb, rung, who) {
  const cites = [];
  const cite = (c) => { cites.push(c); return `[${cites.length}]`; };
  const file = who && typeof rdFile === 'function' ? rdFile(who) : null;
  const them = who && typeof emThem === 'function' ? emThem(who) : null;
  const prior = (file?.prior || [])[0];
  const pts = [];

  if (rung?.preferred) {
    pts.push(`- **Open where we opened.** ${rung.preferred}`
      + cite({ kind: 'rung', pbId: pb.id, topic: rung.topic,
          title: `${pb.name} · ${rung.topic}`, label: 'rung', source: 'playbook' })
      + ' — say it as our standard rather than as an opening bid, because it is.');
  }
  if (prior) {
    pts.push(`- **It is not new to them.** ${prior.name} is on our files, signed `
      + `${rdYear(prior.signed)}`
      + cite({ kind: 'prior', prior, who, title: prior.name,
          label: rdYear(prior.signed), source: 'sharepoint' })
      + ' — "this is the same position you accepted before" ends more arguments than any '
      + 'drafting point.');
  }
  for (const t of (them?.says || []).slice(0, 2)) {
    pts.push(`- **Expect ${t.what}.**`
      + cite({ kind: 'trait', x: t, them, title: `${them.firm} · ${t.from}`,
          label: t.from.split(',')[0], source: 'outlook' })
      + ` ${t.use[0].toUpperCase()}${t.use.slice(1)}.`);
  }
  if (rung?.fallback) {
    pts.push(`- **Where you can land, and not before.** ${rung.fallback}`
      + cite({ kind: 'rung', pbId: pb.id, topic: rung.topic,
          title: `${pb.name} · ${rung.topic}`, label: 'fallback', source: 'playbook' })
      + ' — already agreed internally, so it costs nothing to give and should buy '
      + 'something. Trade it, do not announce it.');
  }
  const nots = [];
  if (rung?.walkaway) {
    nots.push(`- **Do not say the red line out loud.** ${rung.walkaway}`
      + cite({ kind: 'rung', pbId: pb.id, topic: rung.topic,
          title: `${pb.name} · ${rung.topic}`, label: 'red line', source: 'playbook' })
      + ' is what we will not sign. Said as a threat it becomes the new middle.');
  }
  nots.push('- **Do not tell them what the deal is worth to us.** Whether this is worth '
    + 'conceding on is a commercial judgement, and nothing in the record makes it mine.');
  if (!prior) {
    nots.push(`- **Do not claim a precedent.** We have nothing signed with `
      + `${who || 'them'}, so "this is what we always do" is a sentence you would have to `
      + 'back up.');
  }

  const head = rung
    ? `On ${rung.topic.toLowerCase()}${who ? ' with ' + who : ''}: `
      + `${pts.length} points, each with what it rests on.`
    : 'I could not tell which position this is about from the situation, so these are '
      + 'general. Name the clause and I will make them specific.';

  const text = [head, '**Points to make**', pts.join('\n'),
    '**What not to say**', nots.join('\n')].filter(Boolean).join('\n\n');
  return { text, cites, pts, nots, rung, who, them, prior };
}

function ngArtifact(ask, pb, rung, who, out) {
  const id = 'ng-' + (rung ? rdNorm(rung.topic).replace(/\s+/g, '-') : 'general')
    + '-' + rdNorm(who || 'them').replace(/\s+/g, '-');
  ARTIFACTS[id] = { id, kind: 'talk', ext: '',
    name: `Talking points — ${rung ? rung.topic : 'the negotiation'}`
      + (who ? ` with ${who}` : ''),
    sub: `${out.pts.length} points · ${pb.name}`,
    pb, rung, who, out, ask };
  return id;
}

function renderTalk(a) {
  const el = h('div', { class: 'mp' });
  const { out } = a;
  el.append(h('div', { class: 'mp-head' },
    h('h2', { class: 'mp-t' }, a.name.replace(/^Talking points — /, 'Talking points: ')),
    h('p', { class: 'mp-s' }, 'Each point says what it rests on, because the one that '
      + 'matters is the one you can still stand behind when they push. Nothing here is '
      + 'about what the deal is worth — that is not in the record and not mine.')));

  const sec = (label, say, lines) => {
    if (!lines.length) return;
    el.append(h('p', { class: 'mp-sec' }, label));
    if (say) el.append(h('p', { class: 'wk-say' }, say));
    el.append(h('div', { class: 'mp-list' }, ...lines));
  };

  const row = (title, body, chip, hover) => {
    const r = h('div', { class: 'rd-map-row mp-wide' },
      h('span', { class: 'rd-map-rung mp-sent' }, title,
        body ? h('span', { class: 'mp-why mp-why-q' }, body) : null),
      h('span', { class: 'rd-map-arrow', 'aria-hidden': 'true' }, '→'),
      h('span', { class: 'mp-con' }, chip));
    if (hover && typeof rdHover === 'function') rdHover(r, hover);
    return r;
  };

  const lines = [];
  if (a.rung?.preferred) {
    lines.push(row('Open where we opened', a.rung.preferred, 'our position',
      () => rdRungCard(a.pb.id, a.rung.topic)));
  }
  if (out.prior) {
    lines.push(row('It is not new to them',
      `${out.prior.name}, signed ${rdYear(out.prior.signed)}`, 'on file'));
  }
  for (const t of (out.them?.says || []).slice(0, 2)) {
    lines.push(row(`Expect: ${t.what}`, `${t.from} — ${t.use}`, 'their pattern'));
  }
  if (a.rung?.fallback) {
    lines.push(row('Where you can land', a.rung.fallback + ' — trade it, do not announce it',
      'fallback', () => rdRungCard(a.pb.id, a.rung.topic)));
  }
  sec('Points to make', 'In the order they are worth making.', lines);

  const nots = [];
  if (a.rung?.walkaway) {
    nots.push(row('Not the red line, out loud', a.rung.walkaway
      + ' — said as a threat it becomes the new middle', 'hold'));
  }
  nots.push(row('Not what the deal is worth',
    'Whether this is worth conceding is a commercial judgement, and nothing in the record '
    + 'makes it mine', 'not mine'));
  sec('What not to say', null, nots);

  el.append(h('p', { class: 'mp-gap' },
    h('span', { class: 'mp-gap-k' }, 'If they will not move at all'),
    'Then the question stops being drafting and becomes whether we sign it, which is the '
    + 'one decision on this page that belongs to a person with the deal in front of them.'));
  return el;
}
