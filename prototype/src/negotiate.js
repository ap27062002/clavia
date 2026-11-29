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
    /* ── no artifact ──────────────────────────────────────────
       Talking points are read once, ten minutes before a call,
       and then the call happens. Publishing them makes a document
       nobody opens twice and a shelf nobody wanted \u2014 the answer
       is the deliverable, so it is said in the chat with its
       citations on it and nothing else is made. */
    const out = ngPoints(ask, pb, rung, who);
    m.text = out.text;
    m.cites = out.cites;
    renderBot(m); paintThread();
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
    '**What not to say**', nots.join('\n'),
    'If they will not move at all, the question stops being drafting and becomes whether '
    + 'we sign it \u2014 the one decision here that belongs to somebody with the deal in '
    + 'front of them.'].filter(Boolean).join('\n\n');
  return { text, cites, pts, nots, rung, who, them, prior };
}
