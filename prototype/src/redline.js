/* ------------------------------------------------------------------
   Redlining a document against a playbook — the plain path.

   The spine of the journey described in REDLINE-JOURNEY.md: one
   document, from any of the seven sources, against one playbook.

   Four beats:

     1 · it reads the job back in one line, before any work, with the
         playbook changeable in place. This is where a wrong pairing is
         caught for free rather than after four steps of working.
     2 · it shows what it is doing, the way every other turn does.
     3 · it answers with what it found — counted off the review's own
         data, not invented.
     4 · it opens the review, where the redline is applied clause by
         clause.

   The analysis itself is not new: review.js already holds the document
   beside the playbook's reading of it, with an applicable redline per
   clause. What is new here is getting from a sentence in the chat to
   that page with the right two things paired.

   A prototype, so the pairing lands on one of the five reviews the app
   ships with — the same stand-in rerun() uses. Which one is chosen is
   shown, never hidden.
------------------------------------------------------------------ */

const RD_WORDS = /redline|mark ?up|markup|red-?line|against (our|the|this)|check .*(against|versus|vs)|review .*(against|versus|vs)|compare .*(to|with|against)/i;

/* the five the app ships with, and what each is a review of */
const RD_REVIEWS = [
  { id: 'acme-msa',   pb: 'saas',     who: /acme/i,    what: /msa|master|subscription/i },
  { id: 'acme-sow',   pb: 'services', who: /acme/i,    what: /sow|statement of work|implementation|services/i },
  { id: 'birch-nda',  pb: 'nda',      who: /birch/i,   what: /nda|non-?disclosure|confidential/i },
  { id: 'kestrel',    pb: 'supplier', who: /kestrel/i, what: /supplier|vendor/i },
  { id: 'harbor-dpa', pb: 'dpa',      who: /harbor/i,  what: /dpa|data processing|privacy/i },
];

const rdPlaybooks = () => (typeof PLAYBOOK_SEED !== 'undefined' ? PLAYBOOK_SEED : [])
  .filter(b => b.status !== 'archived');

/* a pill is a playbook if the library has one by that name */
const rdPlaybookFor = (label) => rdPlaybooks()
  .find(b => b.name.toLowerCase() === String(label || '').toLowerCase());

/* ── what was handed over ─────────────────────────────────────────
   Files are documents. Source tags are playbooks when the library
   knows the name and documents otherwise, because a template or a
   matter is a thing to read, not a thing to read against. */
function rdParts(pills) {
  const docs = [], pbs = [];
  for (const p of pills || []) {
    if (p.kind === 'file') { docs.push(p.label); continue; }
    if (p.kind !== 'source') continue;
    const pb = rdPlaybookFor(p.label);
    if (pb) pbs.push(pb); else docs.push(p.label);
  }
  return { docs, pbs };
}

/* Is this a redline ask? It needs a document and a playbook, and words
   that mean compare. One of the two may be missing from the pills and
   named in the sentence instead, which is the usual way people write
   it: "redline this against the SaaS playbook". */
function rdIsAsk(prompt, pills) {
  const { docs, pbs } = rdParts(pills);
  if (!docs.length) return null;
  const named = pbs[0] || rdPlaybooks().find(b =>
    new RegExp('\\b' + b.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').split(/\s+/)[0] + '\\b', 'i').test(prompt));
  if (!named) return null;
  if (!RD_WORDS.test(prompt) && !pbs.length) return null;
  return { doc: docs[0], docs, pb: named };
}

/* ── which of the five this stands in for ────────────────────────
   The counterparty in the file name first, then what kind of paper it
   is, and failing both the review that runs the playbook they picked —
   so choosing the SaaS playbook lands on the SaaS review rather than
   on nothing. */
function rdReviewFor(doc, pb) {
  const n = String(doc || '');
  const byName = RD_REVIEWS.find(r => r.who.test(n) && r.what.test(n))
    || RD_REVIEWS.find(r => r.who.test(n))
    || RD_REVIEWS.find(r => r.what.test(n) && r.pb === pb.id);
  return byName || RD_REVIEWS.find(r => r.pb === pb.id) || RD_REVIEWS[0];
}

/* the request that holds that review, so the page opens where it lives */
function rdRequestFor(review) {
  const list = (typeof mxData === 'function' ? mxData().requests : []) || [];
  return list.find(r => r.review === review.id) || null;
}

/* ── what it found, and what it is allowed to do about it ───────
   The ladder has three rungs and a document has more positions than
   that, so a clause lands in one of five places and only two of them
   are the agent's to change:

     must    below the line — marked up, because it cannot be signed
     could   at fallback — acceptable, so left as it is with a note
             saying where we would rather be
     held    already at our position, or off the ladder entirely
     missing the playbook expects it and the document has none

   The rule that matters is in `held`. A clause at or above our position
   is never touched: an agent that moves a good term down the ladder has
   done harm, and it is the one failure nobody notices because the
   output looks like diligence. So it is not just skipped — it is
   reported, which is the only way anyone can tell it was considered.
------------------------------------------------------------------ */
const RD_HELD = {
  preferred: 'already at our position',
  none: 'the playbook does not cover it',
};

/* ── where it cannot be sure ──────────────────────────────────────
   "Say so when unsure" is decoration unless unsure is defined. Two
   kinds are visible in the document itself, and both are failure modes
   that produce confident, wrong markup when nobody looks for them:

     · **It rests on a definition nobody checked.** A confidentiality
       clause at preferred is not at preferred if §1 narrowed the term
       it turns on. Where a clause leans on a word the definitions
       clause defines, and that definitions clause is itself off the
       ladder, the position underneath it is a guess.

     · **It points at a document we do not have.** "as described in the
       Order Form" means the real position may be somewhere else, and
       an Order Form routinely overrides the agreement above it. Read
       in isolation, the clause reads fine and is wrong.

   Neither stops the work. Both are said at the clause, with what would
   settle it, because an honest "I could not place this" is worth more
   than a tidy markup of the wrong paragraph.
------------------------------------------------------------------ */
const RD_ELSEWHERE = /\b(Order Form|Schedule|Annex(?:ure)?|Exhibit|Appendix|SOW|Statement of Work)\b/;

function rdUnsure(A) {
  const out = [];
  const clauses = A.clauses || [];
  const placed = new Set(clauses.filter(c => c.status === 'unacceptable' || c.status === 'fallback')
    .map(c => c.n));

  /* the terms this document defines, and whether anybody read them */
  const defs = clauses.find(c => /definition/i.test(c.heading || ''));
  const terms = defs
    ? [...String(defs.text || '').matchAll(/[\u201c"]([A-Z][\w ]{2,28})[\u201d"]\s+means/g)].map(m => m[1])
    : [];
  const defsUnread = defs && (defs.status === 'none' || defs.status === 'missing');

  /* One doubt, not seven. "Services" runs through the whole agreement,
     so flagging every clause that uses it flags half the document — and
     a document half-covered in warnings is a document with none. The
     doubt is about the definitions clause itself, so it is raised
     there, once, and names what is standing on it. */
  if (defsUnread && terms.length) {
    const leaning = clauses.filter(c => c.n !== defs.n && placed.has(c.n)
      && terms.some(t => String(c.text || '').includes(t)));
    if (leaning.length) {
      const used = [...new Set(terms.filter(t =>
        leaning.some(c => String(c.text || '').includes(t))))].slice(0, 3);
      out.push({
        n: defs.n, heading: defs.heading,
        why: `The playbook has no rung for the definitions, and ${leaning.length} `
          + `${leaning.length === 1 ? 'clause I placed turns' : 'clauses I placed turn'} on `
          + `${used.map(x => '\u201c' + x + '\u201d').join(', ')}. If any of those is narrower than it looks, `
          + `${leaning.length === 1 ? 'that clause sits' : 'those clauses sit'} lower than I have said.`,
        settle: 'Read the definitions, or give the playbook a rung for them.',
      });
    }
  }

  /* this one is genuinely about the clause, and only matters where a
     position was taken — a clause nobody placed cannot be misplaced */
  for (const c of clauses) {
    if (!placed.has(c.n)) continue;
    const ref = RD_ELSEWHERE.exec(String(c.text || ''));
    if (ref) out.push({
      n: c.n, heading: c.heading,
      why: `This defers to the ${ref[1]}, which is not in front of me, and ${/order form/i.test(ref[1]) ? 'an Order Form usually takes precedence over the agreement it hangs off' : 'what it says may move this clause'}.`,
      settle: `Add the ${ref[1]} and run this again.`,
    });
  }

  const seen = new Set();
  return out.filter(u => !seen.has(u.n) && seen.add(u.n));
}

function rdFindings(review) {
  const A = (typeof JV_REVIEWS !== 'undefined' && JV_REVIEWS[review.id]) || null;
  if (!A) return null;
  const out = { must: [], could: [], held: [], missing: [], clauses: (A.clauses || []).length, A };
  for (const c of A.clauses || []) {
    if (c.status === 'unacceptable') out.must.push(c);
    else if (c.status === 'fallback') out.could.push(c);
    else out.held.push({ c, why: RD_HELD[c.status] || 'it was left as it is' });
  }
  out.missing = A.missing || [];
  out.unsure = rdUnsure(A);
  out.rules = A.playbook_rules
    || ((typeof rdPlaybooks === 'function' ? rdPlaybooks() : [])
        .find(b => b.id === A.playbook?.id)?.clauses || []).length;
  return out;
}

/* ── the turn ─────────────────────────────────────────────────── */
function rdTurn(prompt, ask) {
  let pb = ask.pb;
  const doc = ask.doc;

  /* 1 · the job, read back. A line, not a dialog: being wrong here is
     cheap to fix and expensive to discover four steps later. */
  const back = say('readback', '', { doc, pbId: pb.id, more: ask.docs.length - 1 });
  paintThread();

  const run = () => {
    const review = rdReviewFor(doc, pb);
    const n = rdFindings(review);
    const req = rdRequestFor(review);
    const m = { role: 'bot', steps: [], text: '', thinking: true };
    thread.messages.push(m);
    paintThread();

    /* Its own pace, not the house one. PACE puts twenty seconds between
       the ask and the answer, which reads as considered when you are
       watching one turn and as a hang when you are walking somebody
       through six. Each step still lands on its own, long enough to
       read; the whole thing is about seven seconds. */
    const P = { lead: 460, working: 1150, settle: 330, answer: 620 };
    const steps = [
      { source: 'internal', query: `Read ${doc}`, count: n ? `${n.clauses} clauses` : 'read' },
      { source: 'think', query: `Matched its clauses to the ${pb.name} playbook`,
        count: n ? `${n.rules} positions` : '' },
      { source: 'think', query: 'Compared each one with our position',
        count: n ? `${n.walkaway + n.fallback} depart` : '' },
      { source: 'skill', query: 'Drafted the changes from the playbook’s own wording',
        count: n ? `${n.walkaway + n.fallback} clauses` : 'applied' },
    ];
    let t = P.lead;
    steps.forEach((step, i) => {
      setTimeout(() => { m.steps.push({ ...step, rows: [], running: true }); renderBot(m); }, t);
      t += P.working;
      setTimeout(() => { Object.assign(m.steps[i], step, { running: false }); renderBot(m); }, t);
      t += P.settle;
    });
    t += P.answer;

    setTimeout(() => {
      m.thinking = false;
      m.text = rdSay(doc, pb, n);
      /* The redline is the thing it made, so it arrives as the thing it
         made: a document in the editor, here, where the conversation
         is. Not a link somewhere else — being sent to another page to
         see what you just asked for is the conversation ending rather
         than continuing (D1). */
      m.artifact = rdDoc(doc, pb, review);
      m.standIn = review.pb !== pb.id;
      renderBot(m);
      paintThread();
    }, t);
  };

  /* changing the playbook before it starts costs nothing; changing it
     after is the second pass, which is a different thing (D5) */
  back.rerun = (next) => { pb = next; back.pbId = next.id; paintThread(); };
  back.go = run;
  setTimeout(run, 900);
}

/* ── the marked-up document ───────────────────────────────────
   One editable document, built from the review's own clauses, with
   the playbook's wording struck in and theirs struck out. The blocks
   carry markup, so <del> and <ins> survive editing — which is what
   makes this a redline you can work on rather than a picture of one.

   Accepting and rejecting change by change is the build this stands
   in front of; for now the marks are there and the text is yours. */
function rdDoc(doc, pb, review) {
  const A = (typeof JV_REVIEWS !== 'undefined' && JV_REVIEWS[review.id]) || null;
  const id = 'rd-' + review.id + '-' + pb.id;
  if (typeof ARTIFACTS === 'undefined') return null;
  if (ARTIFACTS[id]) return id;

  const esc = (t) => String(t == null ? '' : t)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  /* the review holds each clause as segments: kept text, struck text,
     and what we put in its place */
  const line = (c) => {
    const segs = (c.segments || []).length ? c.segments : [['t', c.text || '']];
    return segs.map(([k, t]) => k === 'del' ? `<del>${esc(t)}</del>`
      : k === 'ins' ? `<ins>${esc(t)}</ins>` : esc(t)).join('');
  };

  const F = rdFindings(review);
  const must = new Set((F?.must || []).map(c => c.n));
  const could = new Map((F?.could || []).map(c => [c.n, c]));
  const held = new Map((F?.held || []).map(x => [x.c.n, x.why]));
  const unsure = new Map((F?.unsure || []).map(u => [u.n, u]));

  const blocks = [{ t: 'meta', v: `Marked up against the ${esc(pb.name)} playbook` }];
  for (const c of (A?.clauses || [])) {
    if (c.heading) blocks.push({ t: 'h2', v: esc(c.heading) });
    /* marked up only where it cannot be signed; everywhere else their
       words stand and the note says why */
    blocks.push({ t: 'p', v: must.has(c.n) ? line(c) : esc(c.text || '') });
    if (could.has(c.n)) {
      blocks.push({ t: 'meta', v: 'Within fallback — left as it is. We would rather have: '
        + esc((c.need || '').slice(0, 160)) });
    } else if (held.has(c.n)) {
      blocks.push({ t: 'meta', v: 'Left alone — ' + esc(held.get(c.n)) + '.' });
    }
    /* the doubt sits with the clause it is about, not in a preamble
       nobody reads */
    if (unsure.has(c.n)) {
      const u = unsure.get(c.n);
      blocks.push({ t: 'meta', v: 'Not sure \u2014 ' + esc(u.why) + ' ' + esc(u.settle) });
    }
  }
  for (const m of (A?.missing || [])) {
    blocks.push({ t: 'h2', v: esc(m.heading) + ' \u2014 not in this document' });
    blocks.push({ t: 'p', v: `<ins>${esc(m.need || '')}</ins>` });
  }
  if (blocks.length === 1) blocks.push({ t: 'p', v: esc(doc) });

  ARTIFACTS[id] = {
    id, kind: 'doc', ext: 'docx',
    name: String(doc).replace(/\.\w+$/, '') + ' — redlined',
    sub: `Against ${pb.name}`,
    versions: [{ name: 'Marked up', when: 'Just now', by: 'Clavia', blocks }],
  };
  return id;
}

function rdSay(doc, pb, n) {
  if (!n) return `Marked up ${doc} against the ${pb.name} playbook.`;
  const s1 = n.must.length
    ? `${n.must.length} ${n.must.length === 1 ? 'clause is' : 'clauses are'} past what we accept`
      + `${n.missing.length ? `, and ${n.missing.length} the playbook expects ${n.missing.length === 1 ? 'is' : 'are'} not there` : ''}`
      + '. Those are marked up, in their drafting.'
    : n.missing.length
      ? `Nothing is past what we accept. ${n.missing.length} the playbook expects ${n.missing.length === 1 ? 'is' : 'are'} not there, and ${n.missing.length === 1 ? 'is' : 'are'} drafted in.`
      : 'Nothing here is past what we accept, so nothing is marked up.';

  /* the sentence that says what it chose not to do. A clause already at
     our position, or one the playbook has no view on, is left alone —
     and saying so is the only way anyone can tell it was read rather
     than missed. */
  const bits = [];
  if (n.could.length) bits.push(`${n.could.length} within fallback`);
  const atPos = n.held.filter(x => x.why === RD_HELD.preferred).length;
  const off = n.held.filter(x => x.why === RD_HELD.none).length;
  if (atPos) bits.push(`${atPos} already at our position`);
  if (off) bits.push(`${off} the playbook does not cover`);
  /* noun phrases, so the list reads after "left" rather than turning
     into "left 6 sit within fallback" */
  const list = bits.length < 2 ? (bits[0] || '')
    : bits.slice(0, -1).join(', ') + ' and ' + bits[bits.length - 1];
  const s2 = bits.length
    ? ` I have left ${list} \u2014 each noted in the margin rather than changed.`
    : '';
  /* what it could not place comes last and is never folded into the
     counts above: a doubt added to a total stops being a doubt */
  const u = n.unsure || [];
  const one = u.length === 1;
  const s3 = u.length
    ? ` ${one ? 'One clause I could not place with confidence' : u.length + ' clauses I could not place with confidence'}`
      + ` \u2014 flagged where ${one ? 'it sits' : 'they sit'}, with what would settle ${one ? 'it' : 'them'}.`
    : '';
  return s1 + s2 + s3;
}
