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

/* ── what it found, counted off the review itself ────────────────
   The answer is true to the data behind the page it opens: if it says
   six departures, the page has six. */
function rdCount(review) {
  const A = (typeof JV_REVIEWS !== 'undefined' && JV_REVIEWS[review.id]) || null;
  if (!A) return null;
  const c = A.counts || {};
  return {
    clauses: (A.clauses || []).length,
    walkaway: c.unacceptable || 0,
    fallback: c.fallback || 0,
    preferred: c.preferred || 0,
    missing: (A.missing || []).length,
    rules: A.playbook_rules || (rdPlaybooks().find(b => b.id === A.playbook?.id)?.clauses || []).length,
  };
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
    const n = rdCount(review);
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
      /* the way through to the work itself. Nothing is written anywhere
         and no request is tagged: both are a person's press (D4). */
      if (req) m.open = { label: 'Open the redline', id: req.id, review: review.id };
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

function rdSay(doc, pb, n) {
  if (!n) return `Marked up ${doc} against the ${pb.name} playbook.`;
  const off = n.walkaway + n.fallback;
  const bits = [];
  if (n.walkaway) bits.push(`${n.walkaway} ${n.walkaway === 1 ? 'is' : 'are'} past what we accept`);
  if (n.fallback) bits.push(`${n.fallback} within fallback`);
  if (n.missing) bits.push(`${n.missing} the playbook expects and this does not have`);
  return `${off ? `${off} of ${n.clauses} clauses depart from our position` : `All ${n.clauses} clauses sit at our position`}`
    + (bits.length ? ` — ${bits.join(', ')}` : '')
    + `. The changes are drafted from the playbook’s own wording, clause by clause, for you to apply or leave.`;
}
