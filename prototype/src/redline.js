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

const RD_WORDS = /redline|mark ?up|markup|red-?line|against (our|the|this)|check .*(against|versus|vs)|review .*(against|versus|vs)|compare .*(to|with|against)|what (changed|is different|has changed)|diff(erence)?s? between|what did they change/i;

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
/* ── a playbook that arrived as a file ───────────────────────────
   A playbook is not always a thing we own in the app. Plenty of them
   are a spreadsheet somebody keeps: a row per clause, a column for
   where we start, one for what we will take, one for what we will
   not sign. That is a ladder, and it can be read as one.

   The risk is the mirror of the usual one. Normally the danger is
   reading a contract as if the playbook were certain; here the
   playbook itself is being read, and reading it wrong is worse,
   because every clause after it inherits the mistake. So what it
   read is shown and agreed before it is used — the same rule as the
   clause mapping, for the same reason.
------------------------------------------------------------------ */
const RD_PB_WORDS = /playbook|position|fallback|our terms|standard|redline guide|clause (bank|library)|guidelines?|rulebook|negotiation guide|house (rules|style)/i;
const RD_SHEET = /\.(xlsx?|csv|numbers)$/i;

/* Does this file look like a ladder rather than an agreement? A
   spreadsheet usually is one — nobody sends a contract as .xlsx —
   and a name that talks about positions usually is too. */
function rdLooksLikePlaybook(name) {
  const n = String(name || '');
  if (RD_SHEET.test(n)) return 'sheet';
  if (RD_PB_WORDS.test(n)) return 'name';
  return null;
}

/* ── what is actually in the file ────────────────────────────────
   A spreadsheet is not a ladder. It is columns, with headings
   somebody chose for themselves, and the work is deciding which
   column is which rung. "Preferred position" needs no help.
   "Tier 2" could be a fallback, a second fallback, or a pricing
   band, and guessing it wrong rewrites the ladder silently.

   So: read the columns, infer what can be inferred, and ask only
   about the rest. Asking about "Clause" would teach the person that
   the questions are not worth reading.
------------------------------------------------------------------ */
const RD_COL_ROLES = {
  topic:      { label: 'The clause', note: 'What the row is about.' },
  preferred:  { label: 'Starting Position', note: 'Where we open.' },
  fallback:   { label: 'Fallback', note: 'The most we concede.' },
  walkaway:   { label: 'Not acceptable', note: 'What we do not sign.' },
  covers:     { label: 'What it covers', note: 'How to tell this clause when you see it.' },
  skip:       { label: 'Not part of the playbook', note: 'Read past it.' },
  /* a rulebook written in prose carries two kinds of sentence, and
     only one of them is a rung. "Escalate to the GC" is a rule for
     us; it belongs in what we tell the lawyer, never in the markup. */
  process:    { label: 'A rule for us, not a position',
                note: 'Something we must do \u2014 not something the contract says.' },
};

/* what the headings tend to say, and what they mean when they do */
const RD_COL_HINTS = [
  [/^(clause|topic|issue|provision|section|term)s?$/i, 'topic', 1],
  [/^(covers|scope|applies to|description|definition)/i, 'covers', .9],
  [/(preferred|starting|position|ideal|our ask|we ask|opening|target)/i, 'preferred', .9],
  [/(walk ?away|not acceptable|unacceptable|red ?line|never|hard ?stop|deal ?breaker)/i, 'walkaway', .95],
  [/(fall ?back|concession|acceptable|compromise|we can accept|max)/i, 'fallback', .9],
  [/^(owner|approver|notes?|comments?|last reviewed|updated|status|ref|id)$/i, 'skip', .95],
];

/* Columns a real sheet would have, including the ones nobody would
   agree about. Sample values matter: a column of long sentences is
   not the same as a column of names, and the heading is not always
   the best evidence. */
const RD_SHEETS = {
  'Our DPA positions.xlsx': {
    cols: ['Clause', 'What we ask for', 'Tier 2', 'Red line', 'Owner', 'Last reviewed'],
    /* the sheet's own rows, in its own words. They are what the ladder
       is actually made of: the columns only say which of them is which
       rung, and a reading of the columns that never reaches the rows
       is a reading of nothing. */
    rows: [
      ['Security measures',
        'The measures set out in Annex II, audited annually by an independent auditor.',
        'A current SOC 2 Type II report in place of an audit right.',
        'No security commitments at all.', 'Meera Nair', '2026-07-14'],
      ['Sub-processors',
        'Thirty days\u2019 notice of a new sub-processor and a right to object.',
        'Notice at the time of appointment, with a right to terminate.',
        'General authorisation with no notice of any kind.', 'Meera Nair', '2026-07-14'],
      ['Breach notification',
        'Notice without undue delay and in any event within 24 hours.',
        'Within 72 hours, with a first report inside 24.',
        'Any period longer than 72 hours.', 'Roger Bennett', '2026-06-02'],
      ['International transfers',
        'Standard Contractual Clauses attached, with a transfer impact assessment.',
        'SCCs attached, assessment to follow within 30 days.',
        'Transfers with no transfer mechanism at all.', 'Roger Bennett', '2026-06-02'],
      ['Audits and inspections',
        'One audit a year on reasonable notice, and more after an incident.',
        'One audit a year, at the auditing party\u2019s cost.',
        'No audit right and no report in its place.', 'Meera Nair', '2026-07-14'],
      ['Processing instructions',
        'Processing only on documented instructions, with notice where law requires otherwise.',
        'The same, with a general standing instruction for the services.',
        'Any right to process for the processor\u2019s own purposes.', 'Meera Nair', '2026-07-14'],
      ['Return and deletion of data',
        'Deletion or return within 30 days of the services ending.',
        'The same, plus written certification on request.',
        'Retention at the processor\u2019s discretion.', 'Roger Bennett', '2026-06-02'],
      ['Liability under the DPA',
        'Data protection claims sit outside the general cap.',
        'A separate super-cap for data protection claims.',
        'Data claims inside the general cap with no uplift.', 'Roger Bennett', '2026-06-02'],
    ],
  },
};
const rdSheet = (name) => RD_SHEETS[name] || RD_SHEETS['Our DPA positions.xlsx'];
/* the columns, with their own values as the examples \u2014 so what is
   shown beside a heading is a thing in the file rather than a thing
   written next to a description of the file */
const rdSheetCols = (name) => {
  const sh = rdSheet(name);
  return sh.cols.map((head, i) => ({
    head, eg: sh.rows.map(r => r[i]).filter(Boolean).slice(0, 2),
  }));
};

/* ── the sheet's rows as the ladder ──────────────────────────────
   The same contract as the guide in prose: what was agreed is what
   is used. The columns say which field is which rung; the rows are
   the rungs. A column reading that is approved and then not used is
   the approval of nothing. */
function rdClausesFromCols(name, cols) {
  const sh = rdSheet(name);
  const at = (role) => cols.findIndex(c => c.role === role);
  const iT = at('topic'), iP = at('preferred'), iF = at('fallback'),
        iW = at('walkaway'), iC = at('covers');
  if (iT < 0) return [];
  return sh.rows.map(r => ({
    topic: r[iT],
    covers: iC >= 0 ? r[iC] : '',
    preferred: iP >= 0 ? r[iP] : '',
    fallback: iF >= 0 ? r[iF] : '',
    walkaway: iW >= 0 ? r[iW] : '',
    fromFile: true,
  })).filter(c => c.topic);
}

/* a column of dates or short names is not a position, whatever its
   heading says — the values are better evidence than the word above
   them, and they are what settles the unclear ones */
function rdColShape(col) {
  const eg = col.eg || [];
  const avg = eg.length ? eg.reduce((n, t) => n + String(t).length, 0) / eg.length : 0;
  if (eg.some(t => /^\d{4}-\d{2}-\d{2}$/.test(String(t)))) return 'date';
  if (avg > 28) return 'prose';
  return 'short';
}

/* What this file's columns were agreed to mean, last time. A person
   who has told us once what "Tier 2" is should never be asked again
   for the same file — asking twice says we were not listening, and
   it is the fastest way to make the questions feel like a form. */
function rdLadderMemory() {
  try { return (typeof state !== 'undefined' && state.rdLadders) || {}; } catch { return {}; }
}
function rdRememberLadder(file, cols) {
  try {
    if (typeof state === 'undefined' || !state) return;
    state.rdLadders = { ...rdLadderMemory(),
      [file]: Object.fromEntries(cols.map(c => [c.head, c.role])) };
    if (typeof save === 'function') save();
  } catch {}
}

function rdInferColumns(name) {
  const used = new Set();
  const known = rdLadderMemory()[name] || null;
  return rdSheetCols(name).map((col) => {
    /* settled before: taken as settled now */
    if (known && known[col.head]) {
      return { ...col, role: known[col.head], sure: 1, known: true,
        why: 'Agreed last time for this file.', shape: rdColShape(col) };
    }
    let role = null, why = '', sure = 0;
    for (const [re, r, c] of RD_COL_HINTS) {
      if (!re.test(col.head)) continue;
      role = r; sure = c; why = `\u201c${col.head}\u201d reads as ${RD_COL_ROLES[r].label.toLowerCase()}.`;
      break;
    }
    const shape = rdColShape(col);
    if (!role && shape === 'date') { role = 'skip'; sure = .9; why = 'Dates, not positions.'; }
    if (!role && shape === 'short') { role = 'skip'; sure = .5; why = 'Short values, not clause wording.'; }
    if (!role && shape === 'prose') {
      /* a column of clause wording with a heading nobody could read is
         the interesting case: it is certainly a rung, and which one is
         exactly what has to be asked */
      role = 'fallback'; sure = .35;
      why = 'Clause wording, so it is one of the positions \u2014 but the heading does not say which.';
    }
    if (role !== 'skip' && used.has(role)) { sure = Math.min(sure, .4); }
    if (sure >= .8) used.add(role);
    return { ...col, role, sure, why, shape };
  });
}

/* ── the answer as points, not as a paragraph ────────────────────
   The account had grown into six sentences of counts, holds,
   doubts and knock-ons, and a lawyer reads the first two and
   skims the rest \u2014 which is where the knock-on was. A paragraph
   is the wrong shape for findings: findings are a list, and a
   list is read.

   Four headings, in the order a lawyer would want them:

     Changed      what moved, and to which position
     Red flags    what we do not sign, called that
     Left alone   what we deliberately did not touch, so it reads
                  as a decision rather than an omission
     Worth knowing  knock-ons and doubts, where they cannot be
                  mistaken for findings

   Every line names its clause and its rung, and both carry their
   citation: the one question a marked clause raises is "says
   who", and the answer is one hover away.
------------------------------------------------------------------ */
function rdSayPoints(doc, pb, F, skip) {
  if (!F) return { text: rdSay(doc, pb, F, skip), cites: [] };
  const cites = [];
  const cite = (c) => { cites.push(c); return `[${cites.length}]`; };
  const rungOf = (c) => (pb.clauses || []).find(r =>
    rdNorm(r.topic) === rdNorm(c.topic || c.heading || ''));
  /* the clause's name without its number: the number is in the
     chip beside it, and "5. Termination §5" is the same thing
     said twice */
  const nm = (c) => String(c.heading || 'Clause ' + c.n).replace(/^\d+\.\s*/, '');
  const cl = (c) => nm(c) + cite({ kind: 'clause', c,
    title: c.heading || 'Clause ' + c.n,
    label: (String(c.heading || '').match(/^(\d+)\./) || [])[1]
      ? '\u00a7' + (String(c.heading).match(/^(\d+)\./) || [])[1] : 'clause',
    source: 'internal' });
  const rg = (c) => {
    const r = rungOf(c);
    if (!r) return '';
    return cite({ kind: 'rung', pbId: pb.id, topic: r.topic,
      title: `${pb.name} \u00b7 ${r.topic}`, label: 'rung', source: 'playbook' });
  };

  const must = (F.must || []).filter(c => !skip?.has(c.n));
  const hard = must.filter(c => c.status === 'unacceptable');
  const soft = must.filter(c => c.status !== 'unacceptable');
  const could = F.could || [];
  const won = (F.held || []).filter(x => x.won);
  const atPos = (F.held || []).filter(x => x.why === RD_HELD.preferred);
  const off = (F.held || []).filter(x => x.why === RD_HELD.none);
  const push = F.push === 'preferred' ? 'our starting position'
    : F.push === 'walkaway' ? 'the least that clears our red line' : 'our fallback';

  const out = [];
  out.push(`Marked up against the ${pb.name}${cite({ kind: 'pb', pbId: pb.id,
    title: pb.name, label: 'playbook', source: 'playbook' })}, drafted to ${push}. `
    + `${must.length} ${must.length === 1 ? 'clause' : 'clauses'} changed`
    + (hard.length ? `, ${hard.length} of them things we do not sign` : '') + '.');

  if (soft.length || hard.length) {
    out.push('**Changed**');
    out.push((hard.length ? hard : []).concat(soft).slice(0, 6).map(c => {
      const r = rungOf(c);
      return `- ${cl(c)} \u2014 ${c.status === 'unacceptable' ? 'past what we accept'
        : 'below where we open'}; drafted to our position${rg(c)}`;
    }).join('\n'));
  }
  if (hard.length) {
    out.push('**Red flags**');
    out.push(hard.slice(0, 4).map(c => {
      const r = rungOf(c);
      return `- ${cl(c)} \u2014 ${r?.walkaway
        ? String(r.walkaway).replace(/\.$/, '').toLowerCase() : 'we do not sign this'}`
        + `${rg(c)}`;
    }).join('\n'));
  }
  const left = [];
  for (const x of won) left.push(`- ${cl(x.c)} \u2014 better than our position, left exactly as it is`);
  for (const x of atPos.slice(0, 3)) left.push(`- ${cl(x.c)} \u2014 already where we would have it`);
  if (could.length) left.push(`- ${could.length} within what we would accept, noted rather than changed`);
  if (off.length) left.push(`- ${off.length} the playbook has no view on`);
  if (left.length) { out.push('**Left as it is**'); out.push(left.join('\n')); }

  const know = [];
  for (const r of (F.ripples || []).slice(0, 3)) {
    know.push(`- ${r.heading || 'clause ' + r.n} moves with ${r.onHeading} \u2014 flagged, `
      + 'not touched');
  }
  for (const u of (F.unsure || []).slice(0, 3)) {
    know.push(`- ${u.heading || u.c?.heading || 'one clause'} \u2014 ${u.why
      || 'I could not place it with confidence'}`);
  }
  for (const c of (F.cuts || []).slice(0, 2)) {
    know.push(`- ${cl(c.c)} \u2014 they struck something out of it; the words are back in, `
      + `as a proposal${rg(c.c)}`);
  }
  if (know.length) { out.push('**Worth knowing**'); out.push(know.join('\n')); }

  return { text: out.join('\n\n'), cites };
}

/* ── saying where each claim comes from ──────────────────────────
   The account names clauses and rungs in the middle of sentences:
   "6 clauses sit below our starting position", "10. Indemnification
   is written subject to 7. Data Protection". Every one of those is
   a claim about a specific piece of text, and a lawyer's first
   instinct is to check it \u2014 which, without a citation, means
   finding the clause themselves in a forty-page document or taking
   it on trust. Most take it on trust, which is how a confident
   wrong reading survives.

   So each mention carries its source, and the source opens on the
   pointer rather than in another screen: a rung shows its three
   positions, a clause shows its opening words. The rule is the one
   the mapping surface already follows \u2014 the thing being claimed
   and the thing it is claimed about go next to each other.

   Cited once per answer, on the first mention. A sentence with a
   chip after every noun is a sentence nobody finishes.
------------------------------------------------------------------ */
function rdCiteUp(text, pb, F) {
  const A = F?.A;
  if (!text || (!A && !pb)) return { text, cites: [] };
  const cites = [];
  /* longest first, so "10. Indemnification" wins over "Indemnification" */
  const cands = [
    ...(A?.clauses || []).filter(c => c.heading).map(c => ({
      key: c.heading, kind: 'clause', c,
      title: c.heading, label: (String(c.heading).match(/^(\d+)\./) || [])[1]
        ? '\u00a7' + (String(c.heading).match(/^(\d+)\./) || [])[1] : 'clause',
      source: 'internal' })),
    ...(pb?.clauses || []).filter(r => r.topic).map(r => ({
      key: r.topic, kind: 'rung', pbId: pb.id, topic: r.topic,
      title: `${pb.name} \u00b7 ${r.topic}`, label: 'rung', source: 'playbook' })),
    /* the ladder itself, wherever it is named: the commonest claim
       in any of these answers is "against the X playbook", and it
       is the one nobody can check without opening it */
    ...(pb?.name ? [{ key: pb.name, kind: 'pb', pbId: pb.id,
      title: pb.name, label: 'playbook', source: 'playbook' }] : []),
  ].sort((a, b) => b.key.length - a.key.length);

  let out = text;
  const used = new Set();
  for (const cand of cands) {
    if (used.has(rdNorm(cand.key))) continue;
    const esc = String(cand.key).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp('(^|[^\\w§])(' + esc + ')(?![\\w])', 'i');
    if (!re.test(out)) continue;
    cites.push(cand);
    const n = cites.length;
    out = out.replace(re, (mm, a, b) => `${a}${b}[${n}]`);
    used.add(rdNorm(cand.key));
    if (cites.length >= 8) break;   /* an answer, not a bibliography */
  }
  return { text: out, cites };
}

/* ── the other things the same reading can become ────────────────
   A redline is one answer to the work, and it is the wrong one for
   half the people who need it. The deal lead does not open a
   marked-up contract; they want the five things at issue. The
   person approving the concession wants one page. The call on
   Thursday wants six slides.

   All three are the same findings in a different shape, which is
   exactly why they are offered here rather than asked for again:
   the reading has been done and agreed, and re-deriving it from
   the document would risk a second, different answer to a
   question already settled.

   Two rules keep them honest:
     · Nothing new is decided. These are views of the findings, not
       fresh analysis, so a clause that was unsure in the redline is
       unsure here and says so.
     · Each one says what it leaves out. A deck is six slides of a
       forty-page agreement, and the one thing it must not do is
       read as the whole of it.
------------------------------------------------------------------ */
function rdMoreRows(F) {
  const rows = [];
  for (const c of (F?.must || [])) {
    rows.push({ c, state: 'Below our position', act: 'Marked up' });
  }
  for (const c of (F?.could || [])) {
    rows.push({ c, state: 'Within fallback', act: 'Left, noted' });
  }
  for (const u of (F?.unsure || [])) {
    if (!u.c) continue;
    rows.push({ c: u.c, state: 'Not placed with confidence', act: 'Flagged' });
  }
  return rows;
}

/* an issues list: the table a deal lead reads instead of the
   contract */
function rdIssuesSheet(doc, pb, F) {
  const rows = rdMoreRows(F);
  const id = 'rd-issues-' + (F?.A?.id || 'x') + '-' + pb.id;
  ARTIFACTS[id] = {
    id, kind: 'sheet', ext: 'xlsx',
    name: String(doc).replace(/\.\w+$/, '') + ' — issues',
    sub: `${rows.length} issues · ${pb.name}`,
    sheets: [{
      name: 'Issues',
      cols: ['Clause', 'Where it sits', 'What we would ask for', 'Action'],
      widths: [210, 150, 300, 110],
      rows: rows.map(r => {
        const rung = (pb.clauses || []).find(x =>
          rdNorm(x.topic) === rdNorm(r.c.topic || r.c.heading || ''));
        return [r.c.heading || 'Clause ' + r.c.n, r.state,
          (rung?.preferred || '—').slice(0, 160), r.act];
      }),
    }],
  };
  return id;
}

/* a memo: one page, for the person who has to approve something */
function rdIssuesMemo(doc, pb, F, review) {
  const rows = rdMoreRows(F);
  const id = 'rd-note-' + (F?.A?.id || 'x') + '-' + pb.id;
  const esc = (t) => String(t == null ? '' : t)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const blocks = [
    { t: 'meta', v: `On ${esc(doc)} · read against the ${esc(pb.name)} playbook` },
    { t: 'p', v: `${(F?.must || []).length} ${(F?.must || []).length === 1 ? 'clause sits'
        : 'clauses sit'} below our position, ${(F?.could || []).length} are within what we `
        + 'would accept, and the rest are where we would have them. This is the reading '
        + 'behind the markup, not a second one.' },
  ];
  for (const r of rows) {
    const rung = (pb.clauses || []).find(x =>
      rdNorm(x.topic) === rdNorm(r.c.topic || r.c.heading || ''));
    blocks.push({ t: 'h2', v: esc(r.c.heading || 'Clause ' + r.c.n) });
    blocks.push({ t: 'p', v: `<b>${esc(r.state)}.</b> ` + esc(String(r.c.text || '').slice(0, 220)) });
    if (rung?.preferred) {
      blocks.push({ t: 'p', v: 'We would ask for: ' + esc(rung.preferred) });
    }
  }
  blocks.push({ t: 'h2', v: 'What this leaves out' });
  blocks.push({ t: 'p', v: 'Every clause the playbook has no view on, and everything '
    + 'commercial. Neither is a judgement that they are fine — only that they are not '
    + 'mine to make.' });
  ARTIFACTS[id] = {
    id, kind: 'doc', ext: 'docx',
    name: String(doc).replace(/\.\w+$/, '') + ' — issues memo',
    sub: `${rows.length} issues · ${pb.name}`,
    versions: [{ name: 'Memo', when: 'Just now', by: 'Clavia', blocks }],
  };
  return id;
}

/* a deck: for the call where nobody will open the contract */
function rdIssuesDeck(doc, pb, F) {
  const must = (F?.must || []), could = (F?.could || []);
  const id = 'rd-deck-' + (F?.A?.id || 'x') + '-' + pb.id;
  const name = String(doc).replace(/\.\w+$/, '');
  const top = must.slice(0, 4).map(c => c.heading || 'Clause ' + c.n);
  ARTIFACTS[id] = {
    id, kind: 'deck', ext: 'pptx',
    name: name + ' — where it stands',
    sub: `${must.length + could.length} issues · ${pb.name}`,
    slides: [
      { kicker: 'The paper', title: name,
        bullets: [`Read against the ${pb.name} playbook`,
          `${must.length} below our position, ${could.length} within what we accept`,
          'Nothing here is signed, sent or agreed'],
        notes: 'Say what was read and against what, before any number. '
             + 'The room will ask it otherwise.' },
      { kicker: 'What is at issue', title: top.length ? top[0] : 'Nothing below our position',
        bullets: top.length ? top : ['Every clause the playbook covers is at or above our position'],
        notes: 'These are the clauses marked up. Each one has our wording ready.' },
      { kicker: 'What we would take', title: 'Where we can land',
        bullets: could.length
          ? could.slice(0, 4).map(c => (c.heading || 'Clause ' + c.n) + ' — within fallback')
          : ['Nothing is sitting in the middle: it is our position or it is marked up'],
        notes: 'The concessions already agreed in the playbook. Nothing new is being given.' },
      { kicker: 'What this leaves out', title: 'Not in these slides',
        bullets: ['Commercial terms — not mine to judge',
          'Clauses the playbook has no view on',
          (F?.unsure || []).length
            ? `${(F.unsure || []).length} I could not place with confidence`
            : 'Nothing I could not place'],
        notes: 'Six slides of a forty-page agreement. Say so, or the deck reads as '
             + 'the whole of it.' },
    ],
  };
  return id;
}

/* ── the note that goes with it ──────────────────────────────────
   The last mile, and the one most often done badly in a hurry: the
   email the redline is attached to. Three rules, and the middle one
   is the whole reason this is worth building rather than leaving to
   a blank compose window.

     · It is a draft. It is never sent, and it says draft on its
       face (D4).
     · It must not leak the ladder. The memo is for us: it says our
       fallback is forty-five days and what we will not sign. An
       email that quotes any of that has handed the other side our
       negotiating position, and copying the summary across is the
       easiest possible way to do it.
     · It says what changed at the level the reader can act on, not
       all ten. A covering note that lists every clause is a note
       nobody reads, and the document itself is the list.
------------------------------------------------------------------ */
function rdIssuesMail(doc, pb, F, review) {
  const must = (F?.must || []);
  const id = 'rd-mail-' + (F?.A?.id || 'x') + '-' + pb.id;
  const name = String(doc).replace(/\.\w+$/, '');
  const file = rdFile(doc);
  const party = file?.party || null;
  /* the two or three a reader can act on, named as subjects rather
     than as clause numbers — their numbering is not ours */
  const themes = must.slice(0, 3).map(c =>
    String(c.topic || c.heading || '').replace(/^\d+\.\s*/, '').toLowerCase());
  const esc = (t) => String(t == null ? '' : t)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  ARTIFACTS[id] = {
    id, kind: 'mail', ext: '',
    name: `${name} — covering note`,
    sub: party ? `Draft · to ${party}` : 'Draft · no recipient yet',
    /* no recipient invented: an address is the one field where a
       plausible guess cannot be taken back */
    to: [], cc: [],
    subject: `${name} — our comments`,
    blocks: [
      { t: 'p', v: 'Hello,' },
      { t: 'p', v: `Thank you for sending ${esc(name)}. Our comments are attached as a `
        + 'marked-up version — our changes are tracked alongside yours, so nothing of '
        + 'yours has been accepted or removed.' },
      must.length
        ? { t: 'p', v: 'The substantive points are '
            + esc(themes.length > 1
              ? themes.slice(0, -1).join(', ') + ' and ' + themes[themes.length - 1]
              : themes[0] || 'set out in the document')
            + (must.length > themes.length
              ? `, with the remaining ${must.length - themes.length} smaller points marked `
                + 'in the text.' : '.') }
        : { t: 'p', v: 'We have no substantive comments; the marks are drafting only.' },
      { t: 'p', v: 'Happy to talk any of it through if that is quicker than another pass.' },
      { t: 'p', v: 'Best regards,' },
    ],
  };
  return id;
}

/* ── the map you negotiate from ──────────────────────────────────
   Every other output here answers "what does the document say".
   This one answers the question a lawyer actually walks into the
   call with: what do I hold, what can I trade, and what am I
   asking for.

   It is a different cut of the same findings, and the thing that
   makes it a map rather than another list is that it puts a price
   on the giving. A fallback in the playbook is a concession we
   have already agreed we can make — which means it is the only
   currency in the room, and spending it without getting anything
   is the most common way a good position is lost by a good lawyer
   in a hurry.

   Four branches, and the one that earns its place is Watch: a
   clause that moves because another clause moved is invisible in
   a list and obvious on a map.
------------------------------------------------------------------ */
function rdMapData(doc, pb, F) {
  const rung = (c) => (pb.clauses || []).find(x =>
    rdNorm(x.topic) === rdNorm(c.topic || c.heading || ''));
  const nm = (c) => (c.heading || 'Clause ' + c.n).replace(/^\d+\.\s*/, '');

  /* what we are asking to move, and to what */
  const ask = (F?.must || []).map(c => ({ n: nm(c),
    say: (rung(c)?.preferred || '').slice(0, 90) }));
  /* what we can give, and what the ladder says it is worth */
  const trade = (F?.could || []).map(c => ({ n: nm(c),
    say: (rung(c)?.fallback || '').slice(0, 90) }));
  /* what does not move at all */
  const hold = (F?.held || []).filter(x => x.won || x.why === RD_HELD.preferred)
    .map(x => ({ n: nm(x.c), say: x.won ? 'better than our position already'
      : 'already where we would have it' }));
  /* a red line is only worth listing under Hold for a clause that
     is not already being asked about or given away. Printing "Fees
     and Payment \u2014 nothing to gain by moving these" beside "Fees
     and Payment \u2014 where we are asking them to move" is the map
     contradicting itself in two columns. */
  const spoken = new Set([...ask, ...trade].map(x => x.n));
  for (const c of (F?.A?.clauses || [])) {
    const r = rung(c);
    if (!r?.walkaway || spoken.has(nm(c)) || hold.some(h => h.n === nm(c))) continue;
    hold.push({ n: nm(c), say: 'red line: ' + String(r.walkaway).slice(0, 70) });
  }
  /* what moves when something else does, and what we could not place */
  const watch = [
    ...(F?.ripples || []).map(r => ({ n: (r.heading || 'clause ' + r.n).replace(/^\d+\.\s*/, ''),
      say: 'moves with ' + String(r.onHeading || 'another clause').replace(/^\d+\.\s*/, '') })),
    ...(F?.unsure || []).map(u => ({ n: (u.heading || u.c?.heading || 'a clause')
      .replace(/^\d+\.\s*/, ''), say: 'not placed with confidence' })),
  ];
  return { doc: String(doc).replace(/\.\w+$/, ''), pb: pb.name,
    branches: [
      { k: 'hold', label: 'Hold', say: 'Nothing to gain by moving these', items: hold.slice(0, 5) },
      { k: 'ask', label: 'Ask', say: 'Where we are asking them to move', items: ask.slice(0, 6) },
      { k: 'trade', label: 'Trade', say: 'Already agreed we can give — so get something for it',
        items: trade.slice(0, 5) },
      { k: 'watch', label: 'Watch', say: 'Moves when something else does', items: watch.slice(0, 5) },
    ] };
}

function renderNmap(a) {
  const el = h('div', { class: 'nm' });
  el.append(h('div', { class: 'mp-head' },
    h('h2', { class: 'mp-t' }, 'What to hold, what to trade'),
    h('p', { class: 'mp-s' }, `${a.doc}, against the ${a.pb} playbook. The same findings, `
      + 'arranged the way a negotiation runs rather than the way the document does. '
      + 'A fallback is a concession we have already agreed we can make — which makes it '
      + 'the only currency in the room.')));

  const grid = h('div', { class: 'nm-grid' });
  const hub = h('div', { class: 'nm-hub' },
    h('span', { class: 'nm-hub-n' }, a.doc),
    h('span', { class: 'nm-hub-s' }, a.pb));
  for (const b of a.branches) {
    grid.append(h('div', { class: 'nm-br', 'data-k': b.k },
      h('div', { class: 'nm-br-h' },
        h('span', { class: 'nm-br-n' }, b.label),
        h('span', { class: 'nm-br-c' }, String(b.items.length))),
      h('p', { class: 'nm-br-s' }, b.say),
      b.items.length
        ? h('div', { class: 'nm-list' }, ...b.items.map(i =>
            h('div', { class: 'nm-i' },
              h('span', { class: 'nm-i-n' }, i.n),
              i.say ? h('span', { class: 'nm-i-s' }, i.say) : null)))
        : h('p', { class: 'nm-none' }, 'nothing here')));
  }
  el.append(h('div', { class: 'nm-wrap' }, hub, grid));
  el.append(h('p', { class: 'mp-gap' },
    h('span', { class: 'mp-gap-k' }, 'What this is not'),
    'An order of play. Which of these to spend first is a judgement about them, not about '
    + 'the document, and nothing in the record tells me that.'));
  return el;
}

function rdNmapArtifact(doc, pb, F) {
  const data = rdMapData(doc, pb, F);
  const id = 'rd-map-neg-' + (F?.A?.id || 'x') + '-' + pb.id;
  ARTIFACTS[id] = { id, kind: 'nmap', ext: '',
    name: data.doc + ' — what to hold, what to trade',
    sub: `${data.branches.reduce((n, b) => n + b.items.length, 0)} positions · ${pb.name}`,
    ...data };
  return id;
}

/* and the note that sends it — inward, to the deal team, which is
   why this one may say what the other may not */
/* ── the map, in words, in the chat ──────────────────────────────
   The same four branches the map draws, as the lines somebody would
   actually say on the call \u2014 and the one judgement it will not
   make: what order to spend the concessions in is about them, not
   about the document.
------------------------------------------------------------------ */
function rdNmapPoints(src, doc, pb, F) {
  const d = rdMapData(doc, pb, F);
  const by = (k) => d.branches.find(b => b.k === k)?.items || [];
  const list = (xs) => xs.map(x => x.n.toLowerCase()).join(', ').replace(/, ([^,]*)$/, ' and $1');
  const m = { role: 'bot', steps: [], text: '', thinking: false };
  thread.messages.push(m);
  const out = [`**Before the call \u2014 ${d.doc}**`];
  if (by('ask').length) out.push(`- **Ask them to move** on ${list(by('ask'))}.`);
  if (by('trade').length) {
    out.push(`- **We can give** ${list(by('trade'))} \u2014 all already agreed in the `
      + 'playbook, so none of it needs a decision on the call. Worth getting something '
      + 'for each.');
  }
  if (by('hold').length) out.push(`- **Not moving** on ${list(by('hold'))}.`);
  if (by('watch').length) {
    out.push(`- **Watch** ${list(by('watch'))} \u2014 ${by('watch').length === 1 ? 'it moves'
      : 'they move'} if something else does.`);
  }
  out.push('- **Yours, not mine**: what order to spend the concessions in is a judgement '
    + 'about them rather than about the document.');
  m.text = out.join('\n');
  /* the points name clauses, and a clause named is a clause you can
     check \u2014 the same citations the rest of the reading carries */
  const cited = rdCiteUp(m.text, pb, F);
  m.text = cited.text; m.cites = cited.cites;
  m.makeMore = src.makeMore;
  renderBot(m);
  paintThread();
}

function rdNmapMail(doc, pb, F) {
  const d = rdMapData(doc, pb, F);
  const id = 'rd-mail-neg-' + (F?.A?.id || 'x') + '-' + pb.id;
  const by = (k) => d.branches.find(b => b.k === k)?.items || [];
  const list = (xs) => xs.map(x => x.n.toLowerCase()).join(', ').replace(/, ([^,]*)$/, ' and $1');
  const esc = (t) => String(t == null ? '' : t)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  ARTIFACTS[id] = {
    id, kind: 'mail', ext: '',
    name: d.doc + ' — before the call',
    /* internal: this one carries our positions on purpose, and it
       says who it is for so it is never sent outward by accident */
    sub: 'Draft · internal, to the deal team',
    to: [], cc: [],
    subject: `${d.doc} — where we push and where we can give`,
    blocks: [
      { t: 'p', v: 'Before the call — this is internal, not for them.' },
      by('ask').length ? { t: 'p', v: '<b>Asking them to move on</b> ' + esc(list(by('ask'))) + '.' } : null,
      by('trade').length ? { t: 'p', v: '<b>We can give</b> ' + esc(list(by('trade')))
        + ' — all already agreed in the playbook, so none of it needs a decision on the '
        + 'call. Worth getting something for each.' } : null,
      by('hold').length ? { t: 'p', v: '<b>Not moving on</b> ' + esc(list(by('hold'))) + '.' } : null,
      by('watch').length ? { t: 'p', v: '<b>Watch:</b> ' + esc(list(by('watch')))
        + ' move if something else does.' } : null,
      { t: 'p', v: 'The map is attached, and the marked-up document with it. What order to '
        + 'spend the concessions in is a judgement about them rather than about the '
        + 'document, so that part is yours.' },
    ].filter(Boolean),
  };
  return id;
}

/* ── the note that remembers the last three rounds ───────────────
   A covering note written from the document alone is a covering
   note anybody could write. The one a senior lawyer writes leans
   on what happened last time with these people: that they signed
   our paper in 2022, that they always come back on liability,
   that the thing they would not move on is the thing we did not
   need.

   Everything here comes out of the record, and three rules keep
   it from becoming a horoscope:

     · One agreement is an anecdote. Two is a precedent. The note
       says which it is leaning on, and where there is only one it
       says "in our 2022 agreement" rather than "you usually".
     · A pattern is named with its evidence in the thread, never
       in the email. The other side does not need to read our
       working, and a note that recites their own history back at
       them reads as a negotiation tactic rather than a courtesy.
     · Where the record says we walked away, that is not a pattern
       to be consistent with. It is the most important fact about
       this counterparty and it changes the tone of the whole
       note, so it is surfaced rather than smoothed over.
------------------------------------------------------------------ */
function rdPatterns(doc) {
  const file = typeof rdFile === 'function' ? rdFile(doc) : null;
  if (!file || !file.prior.length) return null;
  const out = { party: file.party, n: file.prior.length, live: file.live, says: [] };
  const walked = file.prior.find(x => /non-?renewal|terminat/i.test(x.kind + ' ' + x.name));
  if (walked) {
    out.walked = walked;
    out.says.push({ what: `we served notice of non-renewal in ${rdYear(walked.signed)}`,
      from: walked.name,
      use: 'nothing in the note assumes goodwill, and it does not refer to the history' });
  }
  const signed = file.prior.filter(x => x !== walked);
  if (signed.length > 1) {
    out.says.push({ what: `they have signed our paper ${signed.length} times`,
      from: signed.map(x => x.name).join(', '),
      use: 'the note can say our usual form and mean something by it' });
  } else if (signed.length === 1) {
    out.says.push({ what: `they signed ${signed[0].name} in ${rdYear(signed[0].signed)}`,
      from: signed[0].name,
      use: 'the note cites that agreement by name rather than claiming a habit' });
  }
  if (file.live) {
    out.says.push({ what: `${file.live} of them ${file.live === 1 ? 'is' : 'are'} still live`,
      from: 'the repository',
      use: 'consistency with what is already running is worth more than the extra inch' });
  }
  return out.says.length ? out : null;
}

function rdPatternMail(doc, pb, F) {
  const pat = rdPatterns(doc);
  const must = (F?.must || []);
  const name = String(doc).replace(/\.\w+$/, '');
  const id = 'rd-mail-pat-' + (F?.A?.id || 'x') + '-' + pb.id;
  const esc = (t) => String(t == null ? '' : t)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const themes = must.slice(0, 2).map(c =>
    String(c.topic || c.heading || '').replace(/^\d+\.\s*/, '').toLowerCase());
  const signed = pat && !pat.walked
    ? (pat.n > 1 ? null : null) : null;
  const prior = pat?.says.find(x => /signed/.test(x.what));
  const blocks = [
    { t: 'p', v: 'Hello,' },
    /* where we walked away, no warmth is claimed: the record does
       not support it and the other side knows the history */
    pat?.walked
      ? { t: 'p', v: `Thank you for sending ${esc(name)}. Our comments are attached as a `
          + 'marked-up version.' }
      : { t: 'p', v: `Thank you for sending ${esc(name)}. Our comments are attached as a `
          + 'marked-up version — our changes are tracked alongside yours, so nothing of '
          + 'yours has been accepted or removed.' },
    prior && !pat.walked
      /* the one line the history buys: it is cheaper to agree to
         something you have already signed */
      ? { t: 'p', v: 'Most of what we have asked for matches '
          + esc(prior.from.split(',')[0])
          + ', so it should be familiar rather than new.' }
      : null,
    must.length
      ? { t: 'p', v: 'The substantive points are '
          + esc(themes.join(' and ') || 'set out in the document') + '.' }
      : { t: 'p', v: 'We have no substantive comments; the marks are drafting only.' },
    { t: 'p', v: 'Happy to talk any of it through if that is quicker than another pass.' },
    { t: 'p', v: 'Best regards,' },
  ].filter(Boolean);
  ARTIFACTS[id] = {
    id, kind: 'mail', ext: '',
    name: `${name} — covering note, with the history`,
    sub: pat ? `Draft · ${pat.party} · ${pat.n} on file` : 'Draft · nothing on file',
    to: [], cc: [], subject: `${name} — our comments`, blocks,
    pat,
  };
  return id;
}

/* what it leaned on, said in the thread and not in the email */
function rdPatternSay(doc) {
  const pat = rdPatterns(doc);
  if (!pat) {
    return 'Nothing on file for this counterparty, so the note is written from the document '
      + 'alone — which is the honest version of it rather than a worse one.';
  }
  const bits = pat.says.map(x => `${x.what} (${x.from}) — so ${x.use}`);
  return `Written with ${pat.party} in mind: ` + bits.join('; ') + '. '
    + 'None of that is in the email itself: reciting their own history back at them reads '
    + 'as a tactic, not a courtesy.'
    + (pat.walked ? ' And the non-renewal is not a precedent to be consistent with — it '
      + 'is why the note claims no goodwill.' : '');
}

/* the same memo, as a file somebody else's tooling can take. Not a
   different reading \u2014 the same blocks, written out differently \u2014
   which is why these sit under their own heading rather than
   beside the views: picking a file format is not picking an
   answer. */
function rdAsFile(doc, pb, F, review, ext) {
  const src = ARTIFACTS[rdIssuesMemo(doc, pb, F, review)];
  const id = src.id + '-' + ext;
  if (!ARTIFACTS[id]) {
    ARTIFACTS[id] = { ...src, id, ext,
      name: src.name + (ext === 'md' ? ' (markdown)' : ' (PDF)'),
      sub: src.sub + ' \u00b7 ' + (ext === 'md' ? 'Markdown' : 'PDF') };
  }
  return id;
}

/* ── the route from here to a signature ──────────────────────────
   Every other output answers something about the document. This
   one answers the question the deal lead asks in the same breath:
   how long, and who has to say yes.

   It is drawn from the findings rather than from a project plan,
   so it says only what the findings support: a red line is a
   sign-off, a clause within fallback is not, and the rounds are
   however many the open points need. Where it does not know \u2014 and
   it never knows dates \u2014 it says so instead of inventing a
   Gantt chart.
------------------------------------------------------------------ */
function rdPathData(doc, pb, F) {
  const hard = (F?.must || []).filter(c => c.status === 'unacceptable');
  const soft = (F?.must || []).filter(c => c.status !== 'unacceptable');
  const steps = [
    { k: 'now', label: 'Redline out', say: `${(F?.must || []).length} clauses marked`,
      who: 'you' },
    { k: 'them', label: 'Their reply', say: hard.length
        ? `expect them to push on ${hard.slice(0, 2).map(c =>
            String(c.topic || c.heading).replace(/^\d+\.\s*/, '').toLowerCase()).join(' and ')}`
        : 'nothing here they usually fight', who: 'them' },
  ];
  if (hard.length) {
    steps.push({ k: 'signoff', label: 'Sign-off needed', who: 'the GC',
      say: `${hard.length} ${hard.length === 1 ? 'clause is' : 'clauses are'} past what we `
        + 'accept \u2014 conceding any of them is not a drafting decision' });
  }
  if (soft.length) {
    steps.push({ k: 'trade', label: 'The round where it lands', who: 'you',
      say: `${soft.length} below our position, all within what the playbook already allows` });
  }
  steps.push({ k: 'sign', label: 'Signature', who: 'both',
    say: 'when nothing above is open' });
  return { doc: String(doc).replace(/\.\w+$/, ''), pb: pb.name, steps };
}

function renderPath(a) {
  const el = h('div', { class: 'mp' });
  el.append(h('div', { class: 'mp-head' },
    h('h2', { class: 'mp-t' }, 'What has to happen next'),
    h('p', { class: 'mp-s' }, `${a.doc}, from where the redline leaves it. Drawn from the `
      + 'findings and nothing else: a red line is a sign-off, a clause within fallback is '
      + 'not, and there are no dates on it because nothing in the record tells me any.')));
  const chain = h('div', { class: 'pw' });
  a.steps.forEach((st, i) => {
    chain.append(h('div', { class: 'pw-step', 'data-k': st.k },
      h('span', { class: 'pw-dot', 'aria-hidden': 'true' }),
      h('div', { class: 'pw-b' },
        h('span', { class: 'pw-l' }, st.label,
          h('span', { class: 'pw-who' }, st.who)),
        h('span', { class: 'pw-s' }, st.say))));
  });
  el.append(chain);
  el.append(h('p', { class: 'mp-gap' },
    h('span', { class: 'mp-gap-k' }, 'No dates'),
    'How long each of these takes is a fact about them and about your week, and nothing '
    + 'in the record tells me either.'));
  return el;
}

function rdPathArtifact(doc, pb, F) {
  const d = rdPathData(doc, pb, F);
  const id = 'rd-path-' + (F?.A?.id || 'x') + '-' + pb.id;
  ARTIFACTS[id] = { id, kind: 'path', ext: '',
    name: d.doc + ' \u2014 what has to happen next',
    sub: `${d.steps.length} steps \u00b7 ${pb.name}`, ...d };
  return id;
}

/* ── the findings as data ────────────────────────────────────────
   For the systems that are not a person: a deal desk's tracker, a
   spreadsheet somebody maintains, a report nobody has asked for
   yet. It is the same findings and it says so in the file, with
   the reading it came from named \u2014 data that cannot be traced
   back to the document it describes is data nobody can defend.
------------------------------------------------------------------ */
function rdJsonArtifact(doc, pb, F) {
  const rung = (c) => (pb.clauses || []).find(r =>
    rdNorm(r.topic) === rdNorm(c.topic || c.heading || ''));
  const row = (c, state) => ({
    clause: c.heading || 'Clause ' + c.n,
    topic: c.topic || null,
    state,
    position: rung(c)?.preferred || null,
    walkaway: rung(c)?.walkaway || null,
  });
  const data = {
    document: String(doc),
    playbook: { id: pb.id, name: pb.name, positions: (pb.clauses || []).length },
    posture: F?.push || 'fallback',
    read_at: new Date().toISOString().slice(0, 10),
    findings: [
      ...(F?.must || []).map(c => row(c, c.status === 'unacceptable'
        ? 'past_walkaway' : 'below_preferred')),
      ...(F?.could || []).map(c => row(c, 'within_fallback')),
      ...(F?.held || []).map(x => row(x.c, x.won ? 'better_than_preferred' : 'held')),
    ],
    unplaced: (F?.unsure || []).map(u => ({
      clause: u.heading || u.c?.heading || null, why: u.why || null })),
    knock_ons: (F?.ripples || []).map(r => ({
      clause: r.heading || null, moves_with: r.onHeading || null })),
    note: 'Produced from a reading that was shown and agreed in Clavia. Nothing here was '
      + 'sent, signed or filed.',
  };
  const id = 'rd-json-' + (F?.A?.id || 'x') + '-' + pb.id;
  const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  ARTIFACTS[id] = {
    id, kind: 'doc', ext: 'json',
    name: String(doc).replace(/\.\w+$/, '') + ' \u2014 findings.json',
    sub: `${data.findings.length} findings \u00b7 ${pb.name}`,
    versions: [{ name: 'Findings', when: 'Just now', by: 'Clavia', blocks: [
      { t: 'meta', v: 'The same findings, as data. Every row names the clause, where it '
        + 'sits and the position it was read against.' },
      { t: 'p', v: `<pre class="doc-pre">${esc(JSON.stringify(data, null, 2))}</pre>` },
    ] }],
  };
  return id;
}

/* the offer, after the work and never before it */
function rdMoreMenu(anchor, m) {
  const { doc, pb, F, review } = m.makeMore;
  menu(anchor, [
    { label: 'An issues list', run: () => rdMoreOut(m, rdIssuesSheet(doc, pb, F),
      'the table a deal lead reads instead of the contract') },
    { label: 'A memo', run: () => rdMoreOut(m, rdIssuesMemo(doc, pb, F, review),
      'one page, for whoever has to approve something') },
    { label: 'A deck', run: () => rdMoreOut(m, rdIssuesDeck(doc, pb, F),
      'for the call where nobody will open the contract') },
    { label: 'A negotiation map', run: () => rdMoreOut(m, rdNmapArtifact(doc, pb, F),
      'what to hold, what to trade, and what moves with what') },
    { rule: true },
    { label: 'An email to send it with', run: () => rdMoreOut(m,
      rdIssuesMail(doc, pb, F, review), 'the covering note, with the redline attached') },
    /* ── before the call, said rather than sent ──────────────
       It was an email to the deal team, which made a thing to send
       out of a thing to read: nobody emails themselves the plan
       twenty minutes before a call. It is talking points, in the
       conversation, where the rest of the reading already is. */
    { label: 'Talking points for the call', run: () => rdNmapPoints(m, doc, pb, F) },
    { label: 'An email that uses the history', run: () => rdMoreOut(m,
      rdPatternMail(doc, pb, F), 'the covering note, written from what happened last time',
      rdPatternSay(doc)) },
    { rule: true },
    /* same reading, same words, another file. Separated from the
       views above because choosing a format is not choosing an
       answer, and a menu that mixes the two invites reading it as
       six different analyses. */
    { label: 'What has to happen next', run: () => rdMoreOut(m,
      rdPathArtifact(doc, pb, F), 'the route to a signature, and who has to say yes') },
    { label: 'The findings as JSON', run: () => rdMoreOut(m,
      rdJsonArtifact(doc, pb, F), 'the same findings, for a system rather than a person') },
    { rule: true },
    { label: 'The memo as a PDF', run: () => rdMoreOut(m,
      rdAsFile(doc, pb, F, review, 'pdf'), 'the same memo, as a file') },
    { label: 'The memo as Markdown', run: () => rdMoreOut(m,
      rdAsFile(doc, pb, F, review, 'md'), 'the same memo, as a file') },
  ]);
}

function rdMoreOut(src, artId, why, extra) {
  const m = { role: 'bot', steps: [], text: '', thinking: false };
  thread.messages.push(m);
  const a = ARTIFACTS[artId];
  m.text = `${a.name} — ${why}. It is the same reading you have already agreed, in `
    + 'another shape: nothing is re-decided, and what it leaves out is written on it.'
    /* the one that leaves the building says so twice */
    + (a.kind === 'mail'
      ? ' It is a draft with nobody on it, and it says nothing about where our fallback '
        + 'sits or what we will not sign — that is in the memo, which is ours. Nothing '
        + 'is sent.'
      : '')
    + (extra ? ' ' + extra : '');
  m.artifact = artId;
  m.makeMore = src.makeMore;
  paintThread();
  if (typeof openArtifact === 'function') setTimeout(() => openArtifact(a), 320);
}

/* ── filing it where the work lives ──────────────────────────────
   A redline in a chat is a redline in a chat. The request is where
   the rest of the organisation looks, and a document that never
   reaches it is a document the next person re-reviews.

   So it is offered, once, after the work is done \u2014 never before,
   because an offer to file something you have not read is noise, and
   never automatically, because D4 says nothing is written anywhere
   without a person doing it.

   Two questions, in this order, and the second one is the one that
   matters: which request, and then is this a new version of
   something already on it or a document that has not been seen
   before. Filing a second turn of the same agreement as a new
   document is how a request ends up with four things on it and no
   history, and nobody notices until they need the history.
------------------------------------------------------------------ */
function rdIntakeRows() {
  try { return (typeof mxIntake === 'function' ? mxIntake() : mxData().intake) || []; }
  catch { return []; }
}

/* the requests this document could belong to, and why */
function rdReqMatches(doc) {
  const f = rdFacts(doc);
  const rows = rdIntakeRows();
  const out = [];
  for (const r of rows) {
    if (r.status === 'done' || r.status === 'closed') continue;
    const party = r.counterparty && f.party
      && rdNorm(r.counterparty).split(' ')[0] === rdNorm(f.party).split(' ')[0];
    const kind = f.purpose && new RegExp(f.purpose === 'saas' ? 'contract|msa|review|subscription'
      : f.purpose, 'i').test(`${r.type} ${r.title}`);
    /* the counterparty is required, not scored. "Also an MSA" is not
       a reason to put this document on somebody else's request, and
       three suggestions that share nothing but a word in the title
       teach the person to stop reading the suggestions. */
    if (!party) continue;
    out.push({ r, score: 2 + (kind ? 1 : 0),
      why: kind ? `${r.counterparty}, and it is about this kind of agreement`
        : `${r.counterparty}` });
  }
  return out.sort((a, b) => b.score - a.score).slice(0, 3);
}

/* what that request already holds, so a second turn is filed as a
   second turn */
function rdReqDocs(r) {
  /* the request's own documents, as the request page builds them:
     each one with the turns it already holds, so "a new version of"
     means version n+1 of a thing that exists rather than of a name
     we matched in the repository */
  let out = [];
  try {
    const docs = (typeof mxDocuments === 'function' ? mxDocuments(r) : r.documents) || [];
    out = docs.map(d => ({ name: String(d.title || '').replace(/\.\w+$/, ''),
      v: (d.versions || []).length || 1 }));
  } catch {}
  /* and, where it has none, what the repository holds with the same
     counterparty \u2014 weaker evidence, so it is used second */
  if (!out.length) {
    const rows = (typeof RP_ROWS !== 'undefined' ? RP_ROWS : []);
    out = rows.filter(x => r.counterparty
      && rdNorm(x[3]).split(' ')[0] === rdNorm(r.counterparty).split(' ')[0])
      .map(x => ({ name: x[1], v: 1 }));
  }
  try {
    const held = (typeof state !== 'undefined' && state.rdFiled && state.rdFiled[r.id]) || [];
    for (const d of held) {
      const at = out.find(x => x.name === d.name);
      if (at) at.v = Math.max(at.v, d.v); else out.push({ ...d });
    }
  } catch {}
  return out.slice(0, 3);
}

function rdFileRecord(reqId, name, v) {
  try {
    if (typeof state === 'undefined' || !state) return;
    state.rdFiled = state.rdFiled || {};
    const list = state.rdFiled[reqId] = state.rdFiled[reqId] || [];
    const at = list.find(x => x.name === name);
    if (at) at.v = v; else list.push({ name, v });
    if (typeof save === 'function') save();
  } catch {}
}

/* the offer, and the two questions behind it */
function rdFileTo(doc, pb) {
  const matches = rdReqMatches(doc);
  const short = String(doc).replace(/\.\w+$/, '');
  rdPick({
    title: 'Which request should this go on?',
    body: matches.length
      ? 'I have read the open requests. These are the ones for this counterparty \u2014 '
        + 'nothing is written until you pick one.'
      : `Nothing open is about ${rdFacts(doc).party || 'this counterparty'}. I could put it `
        + 'on a request that is merely about the same kind of agreement, but that is a '
        + 'guess wearing a suggestion, so the honest option is a new one.',
    options: [
      ...matches.map(m => ({ label: `${m.r.id} \u00b7 ${m.r.title}`,
        note: `Matched on ${m.why}.` })),
      { label: 'A new request', note: 'Opened with this document on it and nothing else '
        + 'assumed \u2014 you fill in the rest.' },
    ],
    note: (i) => i < matches.length
      ? `Filing on ${matches[i].r.id}.` : 'Opening a new request.',
    onPick: (i) => {
      if (i >= matches.length) return rdFileNew(short);
      const r = matches[i].r;
      const held = rdReqDocs(r);
      if (!held.length) return rdFileDone(r, short, 1, true);
      rdPick({
        title: `Is this a new version of something on ${r.id}, or a document it has not seen?`,
        body: 'A second turn of the same agreement filed as a new document is how a request '
          + 'ends up with four things on it and no history \u2014 and nobody notices until they '
          + 'need the history.',
        options: [
          ...held.map(d => ({ label: `A new version of ${d.name}`,
            note: `It becomes version ${d.v + 1}, and the turn before it stays where it is.` })),
          { label: 'A document it has not seen', note: 'Filed on its own, as the first turn '
            + 'of something new.' },
        ],
        note: (j) => j < held.length
          ? `Filed as version ${held[j].v + 1} of ${held[j].name}.`
          : `Filed on ${r.id} as a new document.`,
        onPick: (j) => j < held.length
          ? rdFileDone(r, held[j].name, held[j].v + 1, false)
          : rdFileDone(r, short, 1, true),
      });
    },
  });
}

function rdFileDone(r, name, v, isNew) {
  rdFileRecord(r.id, name, v);
  const m = { role: 'bot', steps: [], text: '', thinking: false };
  thread.messages.push(m);
  m.text = isNew
    ? `Filed on ${r.id} \u2014 \u201c${r.title}\u201d \u2014 as a new document. `
      + 'The redline and what it is based on go with it; nothing else on the request has '
      + 'changed, and nobody has been told.'
    : `Filed on ${r.id} as version ${v} of \u201c${name}\u201d, with the turn before it left `
      + 'where it is. Nothing else on the request has changed, and nobody has been told.';
  m.openReq = r.id;
  paintThread();
  if (typeof toast === 'function') toast(`Added to ${r.id}.`);
}

function rdFileNew(name) {
  const m = { role: 'bot', steps: [], text: '', thinking: false };
  thread.messages.push(m);
  m.text = `I have not opened it yet \u2014 a request carries a team, an owner and a due date, `
    + `and I would be guessing at all three. Open one with \u201c${name}\u201d on it and I will `
    + 'put the redline and its reading on it.';
  m.newReq = name;
  paintThread();
}

/* ── something you made in an earlier chat ───────────────────────
   An artifact is a document like any other once it is attached, and
   nearly everything here already treats it as one. Two things it
   must not lose:

     · Where it came from. "Read Kestrel Renewal — Position Brief"
       reads as a file somebody sent us. It is not: we wrote it,
       and a lawyer checking the work needs to know which.
     · Whose paper it is. A draft that came out of this product is
       ours, so a clause the ladder wants and the draft lacks was
       taken out rather than never offered \u2014 the same distinction
       the batch makes per document, reached a different way.
------------------------------------------------------------------ */
function rdArtifactOf(label) {
  if (typeof ARTIFACTS === 'undefined') return null;
  const n = String(label || '').replace(/\.\w+$/, '').trim().toLowerCase();
  if (!n) return null;
  return Object.values(ARTIFACTS).find(a => a && a.name
    && ['doc', 'sheet', 'deck', 'mail'].includes(a.kind)
    && String(a.name).replace(/\.\w+$/, '').trim().toLowerCase() === n) || null;
}

/* ── a document that is only a link ──────────────────────────────
   "Redline this" with a SharePoint URL in it is not the same ask as
   one with a file attached. Nothing has arrived: there is an address
   for something behind a door we may not have a key to.

   The failure to avoid is the quiet one. An agent that cannot reach
   the document and says so three steps later — after the read-back,
   after the setup questions — has wasted the only thing the person
   gave it, their attention. And an agent that guesses from the file
   name in the URL is worse: it produces a confident reading of a
   document it never opened.

   So the connection is checked before anything else, every missing
   one is named together, and connecting is offered rather than
   described. Nothing is read, and no question is asked, until the
   door is open.
------------------------------------------------------------------ */
const RD_CONNECTORS = {
  sharepoint: { id: 'sharepoint', name: 'Microsoft SharePoint',
    blurb: 'Open and read files in your team sites and libraries.' },
  gdrive: { id: 'gdrive', name: 'Google Drive',
    blurb: 'Open and read documents and files in your Drive.' },
  onedrive: { id: 'onedrive', name: 'Microsoft OneDrive',
    blurb: 'Open and read files in your OneDrive.' },
  dropbox: { id: 'dropbox', name: 'Dropbox',
    blurb: 'Open and read files in your Dropbox.' },
  outlook: { id: 'outlook', name: 'Microsoft Outlook',
    blurb: 'Search, send, and manage emails and contacts.' },
  slack: { id: 'slack', name: 'Slack',
    blurb: 'Read messages and the files shared in your channels.' },
  teams: { id: 'teams', name: 'Microsoft Teams',
    blurb: 'Read messages and the files shared in your teams and channels.' },
};

/* ── a document somebody posted in a channel ─────────────────────
   The most casual way a contract arrives and the one most worth
   being careful about. A channel is not a folder: it holds six
   versions of the same agreement, two of them from the other side,
   one of them a draft somebody was asking a question about, and
   they all look alike in a file list.

   And the ask that brings us here is usually the vaguest one
   anybody types \u2014 "redline the one in #contracts". So this is the
   one place the agent confirms twice: the channel, and then the
   document in it. Not because confirming is polite, but because
   the cost of the wrong file here is a redline of a draft that was
   superseded a week ago, which looks exactly like a right answer.
------------------------------------------------------------------ */
const RD_CHANNELS = {
  '#contracts (Slack)': { app: 'slack', channel: '#contracts', files: [
    { name: 'Alpen Bank — MSA (their markup).docx', who: 'Priya Raman',
      when: 'yesterday, 16:41', text: 'Alpen came back on the MSA \u2014 can legal look?' },
    { name: 'Alpen Bank — MSA (our draft).docx', who: 'Roger Bennett',
      when: 'last Tuesday', text: 'Sent this over to Alpen this morning.' },
  ] },
  /* a direct message is the other common way: one attorney sends
     another the draft. Same two confirmations, and one more thing
     to say \u2014 a DM is a private conversation, so only the document
     that is pointed at is read, never the rest of it */
  'Dana Whitfield (Slack DM)': { app: 'slack', dm: true, channel: 'your chat with Dana Whitfield',
    files: [
      { name: 'Alpen Bank — MSA (their markup).docx', who: 'Dana Whitfield',
        when: 'this morning', text: 'Here is what came back from Alpen \u2014 have a look before I reply?' },
      { name: 'Alpen Bank — issues list.docx', who: 'Dana Whitfield',
        when: 'this morning', text: 'And my notes on it, if useful.' },
    ] },
  'Meera Nair (Teams chat)': { app: 'teams', dm: true, channel: 'your chat with Meera Nair',
    files: [
      { name: 'Harbor Retail — DPA.docx', who: 'Meera Nair', when: 'yesterday',
        text: 'Harbor sent this version. Can you run it against the DPA playbook?' },
    ] },
  /* ── and the mail threads ──────────────────────────────────
     An email thread is a channel with two people in it. Same
     danger, in a worse place: a thread is twelve messages long,
     three of them carry a version of the agreement, and the one
     that is right is the one somebody described in a sentence
     rather than the one with the newest timestamp.

     So a thread gets the same two confirmations as a channel, and
     one extra thing is said: whether what we are using is an
     attachment or something written in the body, because those
     are read differently and mistaking one for the other is how
     an agent drafts from a signature block. */
  'Re: Birch Labs pilot — NDA attached': { app: 'outlook', thread: true,
    channel: 'that thread with Birch Labs', files: [
      { name: 'Birch Labs — Mutual NDA.docx', who: 'Sofia Marsh at Birch Labs',
        when: 'Tuesday, 09:12', text: 'Our standard NDA for the pilot \u2014 shout if anything is off.' },
    ] },
  'Re: Our standard NDA — template attached': { app: 'outlook', thread: true,
    channel: 'that thread with outside counsel', files: [
      { name: 'Mutual NDA — firm precedent.docx', who: 'Dana Whitfield',
        when: 'last Thursday', text: 'The form we use for pilots. Worth keeping.' },
    ] },
  'Re: Northwind — deal sheet attached': { app: 'outlook', thread: true,
    channel: 'that thread with the deal desk', files: [
      { name: 'Northwind — deal sheet.xlsx', who: 'Priya Raman', when: 'this morning',
        text: 'Numbers for the Northwind NDA, as agreed on the call.' },
    ] },
  'Re: Northwind — details for the NDA': { app: 'outlook', thread: true,
    channel: 'that thread with the deal desk', files: [
      { name: 'Re: Northwind — details for the NDA', body: true, who: 'Priya Raman',
        when: 'this morning',
        text: 'The details are written in the message itself \u2014 no attachment.' },
    ] },
  '#deal-desk (Teams)': { app: 'teams', channel: '#deal-desk', files: [
    { name: 'Mutual NDA — firm precedent.docx', who: 'Dana Whitfield',
      when: '2 days ago', text: 'Outside counsel\u2019s NDA form, for the Birch pilot.' },
  ] },
};
const rdChannelOf = (label) => RD_CHANNELS[String(label)] || null;
const RD_HOSTS = [
  [/sharepoint\.com|\/sites\//i, 'sharepoint'],
  [/drive\.google\.com|docs\.google\.com/i, 'gdrive'],
  [/1drv\.ms|onedrive\.live\.com|onedrive\./i, 'onedrive'],
  [/dropbox\.com/i, 'dropbox'],
  [/outlook\.(office|live)\.com|mail\.google\.com|^re:|^fwd:/i, 'outlook'],
  [/slack\.com\/archives|\(slack(\s+dm)?\)/i, 'slack'],
  [/teams\.microsoft\.com|\(teams(\s+chat)?\)/i, 'teams'],
];

/* what is connected today. Seeded so the prototype shows both
   halves: a link into a place we can reach, and one we cannot. */
function rdConnState() {
  try {
    if (typeof state === 'undefined' || !state) return {};
    if (!state.rdConn) {
      state.rdConn = { sharepoint: true, gdrive: false, onedrive: false,
        dropbox: false, outlook: false, slack: false, teams: false };
      if (typeof save === 'function') save();
    }
    return state.rdConn;
  } catch { return {}; }
}
function rdConnect(id) {
  try {
    const c = rdConnState(); c[id] = true;
    if (typeof state !== 'undefined' && state) state.rdConn = c;
    if (typeof save === 'function') save();
  } catch {}
}

/* is this a link rather than a file, and whose */
function rdLinkOf(label) {
  const n = String(label || '');
  if (rdChannelOf(n)) return RD_CONNECTORS[rdChannelOf(n).app];
  if (!/^https?:\/\//i.test(n) && !/^(re|fwd):/i.test(n)) return null;
  for (const [re, id] of RD_HOSTS) if (re.test(n)) return RD_CONNECTORS[id];
  return null;
}
/* the short name a link should be called by while we cannot open it */
function rdLinkName(label) {
  const n = String(label || '');
  if (/^(re|fwd):/i.test(n)) return n;
  try {
    const tail = decodeURIComponent(n.split(/[?#]/)[0].split('/').pop() || '');
    return tail || n;
  } catch { return n; }
}

/* every connector these documents need and we do not have */
function rdNeedConn(docs) {
  const have = rdConnState();
  const out = [];
  for (const d of docs || []) {
    const c = rdLinkOf(d);
    if (c && !have[c.id] && !out.some(x => x.id === c.id)) out.push(c);
  }
  return out;
}

/* the card, in the thread, with the work stopped behind it */
function rdAskConnect(need, docs, then) {
  const m = { role: 'bot', steps: [], text: '', thinking: false };
  thread.messages.push(m);
  const links = (docs || []).filter(d => rdLinkOf(d));
  const mail = links.filter(d => /^(re|fwd):/i.test(String(d))).length;
  m.text = need.length === 1
    ? `${links.length === 1 ? 'That document is' : 'Those documents are'} `
      + `${mail ? 'in an email' : 'behind a link'} I cannot open yet. `
      + `Connect ${need[0].name} and I will pick this up where it stops — `
      + 'I have read nothing and assumed nothing.'
    : `These are behind ${need.length} places I cannot open yet. Connect them and I `
      + 'will carry on from here.';
  m.conn = need.map(c => ({ ...c }));
  m.connThen = then;
  paintThread();
}

/* ── are these the same agreement, or two different ones? ────────
   The names were doing this job and the names cannot do this job.
   "v2" and "v3 (their markup)" happen to agree; "MSA_final_FINAL
   (2).docx" and "Acme master agreement — clean" do not, and they
   are the same document. Worse, two different agreements with one
   counterparty can have almost the same name, and reading them as
   versions of each other would report every clause of one as a
   change to the other.

   So it is decided on what is inside: who the parties are and where
   they are, what the agreement is for, the dates it turns on, and
   whether either has been signed. Each one is a line of evidence
   the person can check, and where the evidence does not settle it,
   the question is asked with the evidence on it rather than asserted.

   The rule that matters: the counterparty is a gate, not a signal.
   A different counterparty is a different agreement whatever the
   rest says, because no amount of structural similarity makes a
   contract with Northwind a version of a contract with Acme.
------------------------------------------------------------------ */
const RD_ADDRESS = {
  'Acme Corporation': '1 Hanover Quay, Dublin 2, Ireland',
  'Alpen Bank AG': 'Bahnhofstrasse 17, 8001 Zurich, Switzerland',
  'Northwind Traders': '200 Lakeside Drive, Seattle WA, United States',
  'Birch Labs Inc.': '44 Cambridge Street, Boston MA, United States',
  'Harbor Retail Group': '3 Harbour Exchange, London E14, United Kingdom',
  'Orion Logistics': 'Europalaan 22, Utrecht, Netherlands',
  'Apex Analytics': '12 Bridge Road, Manchester, United Kingdom',
  'Vantage Health': '8 Clarendon Road, Leeds, United Kingdom',
};

/* what the file itself says about the agreement in it */
function rdFacts(doc) {
  const n = String(doc || '');
  const rows = (typeof RP_ROWS !== 'undefined' ? RP_ROWS : []);
  const hit = rows.find(r => r[1] === n)
    || rows.find(r => n.toLowerCase().includes(String(r[3]).split(' ')[0].toLowerCase()));
  /* the counterparty is a name, never a role. "Customer" is what
     the playbook calls the other end, and treating it as the party
     makes every customer agreement a version of every other. */
  const known = [...new Set([...rows.map(x => x[3]), ...Object.keys(RD_ADDRESS)])]
    .filter(Boolean);
  const named = known.find(k => {
    const w = String(k).split(/\s+/).find(x => x.length > 3);
    return w && new RegExp('\\b' + rdEsc(w) + '\\b', 'i').test(n);
  });
  const party = (hit ? hit[3] : null) || named || null;
  const kind = (rdKindOf(n)[0] || {}).id || (hit ? hit[4] : null);
  return {
    party,
    address: party ? (RD_ADDRESS[party] || null) : null,
    purpose: kind,
    effective: hit ? hit[5] : null,
    ends: hit ? hit[6] : null,
    /* a signed agreement says so on its face, and the repository
       knows when it was filed */
    signed: /\b(signed|executed|countersigned)\b/i.test(n) || (hit ? !!hit[5] : false),
  };
}

const RD_FACT_LABEL = {
  party: 'Counterparty', address: 'Registered address', purpose: 'What it is for',
  effective: 'Effective date', ends: 'Ends', signed: 'Signed',
};
/* what the agreement is for, in words a lawyer would use rather
   than the id the matcher works in */
const RD_PURPOSE = {
  saas: 'a subscription to our software', nda: 'confidentiality',
  dpa: 'processing personal data', services: 'professional services',
  supplier: 'buying from a supplier',
};
const rdFactSay = (k, v) => v == null || v === ''
  ? 'not stated'
  : k === 'signed' ? (v ? 'yes' : 'not yet')
  : k === 'purpose' ? (RD_PURPOSE[v] || String(v))
  : String(v);

/* the comparison, fact by fact, with its verdict */
function rdSamePaper(a, b) {
  const fa = rdFacts(a), fb = rdFacts(b);
  const keys = ['party', 'address', 'purpose', 'effective', 'ends', 'signed'];
  const rows = keys.map((k) => ({
    k, label: RD_FACT_LABEL[k],
    a: rdFactSay(k, fa[k]), b: rdFactSay(k, fb[k]),
    known: fa[k] != null && fb[k] != null,
    agree: fa[k] != null && fb[k] != null && String(fa[k]) === String(fb[k]),
  }));
  /* the gate: a different counterparty is a different agreement,
     whatever else matches */
  const party = rows.find(x => x.k === 'party');
  if (party.known && !party.agree) return { same: false, gate: true, rows, fa, fb };
  /* and where neither document names one, nothing has been
     established: two agreements that agree only on being
     agreements are not versions of each other */
  if (!party.known) return { same: false, rows, fa, fb };
  const purpose = rows.find(x => x.k === 'purpose');
  if (purpose.known && !purpose.agree) return { same: false, rows, fa, fb };
  const agreed = rows.filter(x => x.known && x.agree).length;
  const differ = rows.filter(x => x.known && !x.agree);
  /* same parties and same purpose: it is one agreement in two
     states, and what differs says which state */
  return { same: agreed >= 2, rows, differ, fa, fb };
}

/* ── two versions of one agreement ───────────────────────────────
   Not every pair of documents is a draft and a yardstick. Often it
   is the same agreement twice: the version we sent and the version
   that came back. That is a different job, and most of the
   apparatus built for the ladder is wrong for it.

   What falls away, and why:

     · The clause mapping. Both documents are the same agreement, so
       the pairing is the document's own structure. An artifact that
       asks you to approve "§9 is §9" is a form.
     · Whose paper. It is one agreement; the question has no answer
       and no consequence.
     · The posture. There is no ladder to draft to. Nothing is being
       pushed — the job is to see what moved.

   What stays is everything before it and everything after: the
   links and the connectors, the archive and the locked file, the
   repository lookup, and then — once you can see what changed — the
   ladder, if you want one, as a second pass over the result.

   The output is not a redline. It is the answer to "what did they
   change", and the one thing it must never do is report a change it
   is not sure of, because a diff that misses a deletion is worse
   than no diff at all.
------------------------------------------------------------------ */
const RD_VER = /\b(v\.?\s?\d+|version\s?\d+|rev\.?\s?\d+|draft\s?\d+|markup|marked.?up|redline[d]?|clean|turn\s?\d+|\((19|20)\d{2}[-/ ]?\d{0,2}\))/i;

/* the same agreement twice? The names agree on everything except
   what marks the version — and if they do not, this is not it */
function rdVersionPair(docs) {
  if ((docs || []).length !== 2) return null;
  const [a, b] = docs;
  /* what is inside decides it. The names are evidence, not the
     test: "MSA_final_FINAL (2).docx" and "Acme master agreement —
     clean" are the same document and agree on nothing. */
  const paper = rdSamePaper(a, b);
  if (paper.gate) return null;
  if (paper.same) {
    const ord = rdWhichNewer(a, b, paper);
    return { was: ord.now === a ? b : a, now: ord.now, paper,
      order: ord };
  }
  return null;
}

/* which of the two is the later state. The dates first, then
   whether one is signed, and only then the version mark in the
   name — the weakest evidence, used last. */
function rdOlder(a, b, paper) { return rdNewer(a, b, paper) === a ? b : a; }
/* which of the two came second, and on what evidence. The order is
   the whole comparison: read it backwards and every change they made
   is reported as ours. */
function rdWhichNewer(a, b, paper) {
  const fa = paper.fa, fb = paper.fb;
  if (fa.effective && fb.effective && fa.effective !== fb.effective) {
    return { now: fa.effective > fb.effective ? a : b, sure: 1,
      why: 'their effective dates differ' };
  }
  if (fa.signed !== fb.signed) {
    return { now: fa.signed ? b : a, sure: .9, why: 'one of them is signed' };
  }
  const mark = (n) => /markup|marked.?up|redline|their/i.test(String(n)) ? 99
    : (parseInt((String(n).match(/\b(?:v\.?\s?|version\s?|rev\.?\s?|draft\s?|turn\s?)(\d+)/i) || [])[1] || '0', 10));
  const ma = mark(a), mb = mark(b);
  if (ma !== mb) {
    return { now: mb > ma ? b : a, sure: .85,
      why: 'the version mark in the name says so' };
  }
  /* nothing separates them: the dates agree, neither is signed, and
     the names carry the same mark or none. Guessing here is the one
     mistake this journey cannot recover from. */
  return { now: b, sure: 0, why: 'nothing in either document says which came second' };
}

function rdNewer(a, b, paper) { return rdWhichNewer(a, b, paper).now; }

function rdVersionPairByName(docs) {
  const [a, b] = docs;
  /* every version mark, not the first: "v3 (their markup)" carries
     two of them, and stripping one leaves two names that disagree */
  const RD_VER_G = new RegExp(RD_VER.source, 'gi');
  /* anything in brackets goes too: "(their markup)", "(clean)",
     "(turn 3)" are all version marks wearing a parenthesis */
  const bare = (n) => String(n).replace(/\.\w+$/, '').replace(/\([^)]*\)/g, ' ')
    .replace(RD_VER_G, ' ').replace(/[^a-z0-9]+/gi, ' ').trim().toLowerCase();
  if (!bare(a) || bare(a) !== bare(b)) return null;
  if (!RD_VER.test(String(a)) && !RD_VER.test(String(b))) return null;
  /* a signed one is not a version of a draft, it is the yardstick.
     Same two files, a different job, and the names say which. */
  if (/\b(signed|executed|countersigned)\b/i.test(String(a) + ' ' + String(b))) return null;
  /* the newer one is the one that came back: a version number, or
     the word that says somebody has been at it */
  const marked = (n) => /markup|marked.?up|redline|their/i.test(String(n)) ? 2
    : (parseInt((String(n).match(/\b(?:v\.?\s?|version\s?|rev\.?\s?|draft\s?|turn\s?)(\d+)/i) || [])[1] || '0', 10));
  const now = marked(b) >= marked(a) ? b : a;
  return { was: now === b ? a : b, now };
}

/* what moved. In the prototype the seeded review already holds the
   other side's markup as segments, which is exactly a version diff:
   kept text, struck text, and what they put in its place. */
function rdDiffOf(pair) {
  const r = rdReviewFor(pair.now, { id: 'saas' });
  const A = (typeof JV_REVIEWS !== 'undefined' && JV_REVIEWS[r.id]) || null;
  const cl = (A?.clauses || []).filter(c => c.heading);
  const rows = cl.map((c) => {
    const segs = c.segments || [];
    const cut = segs.filter(x => x[0] === 'del').map(x => x[1]).join(' ');
    const put = segs.filter(x => x[0] === 'ins').map(x => x[1]).join(' ');
    const kind = cut || put ? (cut && put ? 'changed' : cut ? 'cut' : 'added') : 'same';
    return { n: c.n, head: c.heading, kind, cut, put, c };
  });
  /* a clause that is in the old version and gone from the new one is
     the change people miss, so it is counted and named rather than
     being an absence nobody notices */
  for (const m of (A?.missing || [])) {
    rows.push({ n: 900 + rows.length, head: m.heading, kind: 'gone',
      cut: m.need || '', put: '', c: null });
  }
  return { rows, A, review: r };
}

function renderDiff(a) {
  const el = h('div', { class: 'mp' });
  const LABEL = { changed: 'Reworded', added: 'Added', cut: 'Deleted',
    gone: 'Gone from this version', same: 'Untouched' };
  const paint = () => {
    el.replaceChildren();
    const rows = a.rows;
    const moved = rows.filter(r => r.kind !== 'same');
    el.append(h('div', { class: 'mp-head' },
      h('h2', { class: 'mp-t' }, 'What changed between the two'),
      h('p', { class: 'mp-s' }, `${a.was} \u2192 ${a.now}. `
        + `${moved.length} of ${rows.length} clauses moved. Nothing here is judged against a `
        + 'playbook \u2014 this is what is different, and that is a separate question from '
        + 'whether it is acceptable.')));

    const show = (kind) => {
      const list = rows.filter(r => r.kind === kind);
      if (!list.length) return;
      el.append(h('p', { class: 'mp-sec' }, LABEL[kind]));
      el.append(h('div', { class: 'mp-list' }, ...list.map(r => {
        const row = h('div', { class: 'rd-map-row mp-wide'
            + (r.kind === 'gone' || r.kind === 'cut' ? ' is-none' : '') },
          h('span', { class: 'rd-map-rung mp-sent' }, r.head,
            r.cut || r.put ? h('span', { class: 'mp-why mp-why-q' },
              (r.cut ? 'out: \u201c' + r.cut.slice(0, 70) + '\u201d' : '')
              + (r.cut && r.put ? ' \u00b7 ' : '')
              + (r.put ? 'in: \u201c' + r.put.slice(0, 70) + '\u201d' : '')) : null),
          h('span', { class: 'rd-map-arrow', 'aria-hidden': 'true' }, '\u2192'),
          h('span', { class: 'mp-con' }, LABEL[r.kind]));
        if (r.c) rdHover(row, () => rdClauseCard(r.c));
        return row;
      })));
    };
    ['changed', 'added', 'cut', 'gone', 'same'].forEach(show);
    el.append(h('p', { class: 'mp-gap' },
      h('span', { class: 'mp-gap-k' }, 'This is a comparison, not a review'),
      'Whether any of it is acceptable is a question for a playbook. Ask for one over this '
      + 'version and I will read the changes against it.'));
  };
  paint();
  return el;
}

function rdDiffArtifact(pair, rows) {
  const id = 'rd-diff-' + String(pair.now).slice(0, 40);
  ARTIFACTS[id] = {
    id, kind: 'diff', ext: '',
    name: 'What changed \u2014 ' + String(pair.now).replace(/\.\w+$/, ''),
    sub: `${rows.filter(r => r.kind !== 'same').length} clauses moved`,
    was: String(pair.was).replace(/\.\w+$/, ''),
    now: String(pair.now).replace(/\.\w+$/, ''),
    rows,
  };
  return id;
}

/* the fork: the same agreement twice, or one of them the position */
function rdWhichPair(ask, pair, then) {
  /* only what differs. Four rows saying "same" is the evidence
     nobody reads: the interesting line is the one that does not
     match, and it was sitting fourth in a list of agreements. What
     agrees is worth one clause at the end of a sentence, not a row
     each. */
  const known = (pair.paper?.rows || []).filter(r => r.known);
  const same = known.filter(r => r.agree);
  const rows = known.filter(r => !r.agree);
  /* the label on a row and the same thing inside a sentence are not
     the same words: "Signed" heads a column and reads as a verb in
     a list */
  const WORD = { party: 'the counterparty', address: 'their address',
    purpose: 'what it is for', effective: 'the effective date',
    ends: 'the end date', signed: 'the signing state' };
  const list = (xs) => xs.map(x => WORD[x.k] || x.label.toLowerCase()).join(', ')
    .replace(/, ([^,]*)$/, ' and $1');
  rdPick({
    title: 'Are these two versions of the same agreement?',
    facts: rows,
    body: 'Read off the documents rather than their names: '
      + (same.length ? `${list(same)} ${same.length === 1 ? 'matches' : 'all match'}` : '')
      + (same.length && rows.length ? ', and ' : '')
      + (rows.length ? `${list(rows)} ${rows.length === 1 ? 'differs' : 'differ'}` : '')
      + '. Comparing versions and measuring a draft against a settled agreement are '
      + 'different jobs, and they produce different things.',
    options: [
      { label: 'Yes, show me what changed',
        note: 'A comparison: what moved between the two, and nothing judged. No playbook '
          + 'and no posture \u2014 there is no playbook in this.' },
      { label: 'No, the older one is the position',
        note: 'A redline: the newer one marked up against what the older one says.' },
    ],
    note: (i) => i === 0 ? 'Comparing the two versions.'
      : `Measuring against ${pair.was}.`,
    onPick: (i) => {
      if (i === 1) return then(null);
      then(pair);
    },
  });
}

/* and the comparison itself */
function rdCompare(pair) {
  /* ── which of the two came second ───────────────────────────
     The order is the comparison. Read it backwards and every change
     they made comes back reported as ours, in a document that looks
     exactly as convincing either way. Where the dates agree, neither
     is signed, and the names carry the same mark or none, there is
     nothing to read it off \u2014 so it is asked, with the evidence that
     is there and the two names as the answers. */
  if (pair.order && pair.order.sure < .5 && !pair.orderAsked) {
    const short = (n) => String(n).replace(/\.\w+$/, '');
    return rdPick({
      title: 'Which of these is the later version?',
      body: `I cannot tell from the documents: ${pair.order.why}. Which way round `
        + 'they go decides everything the comparison says \u2014 read backwards, every '
        + 'change they made is reported as ours.',
      options: [pair.now, pair.was].map(n => ({ label: short(n),
        note: 'The other one is what it is compared against.' })),
      onPick: (i) => {
        const now = [pair.now, pair.was][i];
        const was = now === pair.now ? pair.was : pair.now;
        rdCompare({ ...pair, now, was, orderAsked: true });
      },
    });
  }
  const file = rdFile(pair.now);
  rdSteps([
    { source: 'internal', query: `Read both versions of ${String(pair.now)
        .replace(/\.\w+$/, '').replace(/\([^)]*\)/g, ' ')
        .replace(new RegExp(RD_VER.source, 'gi'), ' ')
        .replace(/\s+/g, ' ').trim()}`, count: '2 documents' },
    file ? { source: 'internal', query: `Looked up what we have with ${file.party}`,
      count: file.prior.length ? `${file.prior.length} agreement${file.prior.length === 1 ? '' : 's'}`
        : 'nothing on file' }
      : { source: 'internal', query: 'Looked in the repository for this counterparty',
          count: 'nothing to match on' },
    { source: 'think', query: 'Lined the two up clause by clause', count: 'done' },
  ], (m) => {
    const { rows } = rdDiffOf(pair);
    const moved = rows.filter(r => r.kind !== 'same');
    const gone = rows.filter(r => r.kind === 'gone' || r.kind === 'cut');
    m.text = `${moved.length} ${moved.length === 1 ? 'clause has' : 'clauses have'} moved `
      + `between the two versions`
      + (gone.length ? `, and ${gone.length === 1 ? 'one is' : gone.length + ' are'} gone `
          + 'from the newer one \u2014 the change people miss, so it is listed first among them'
        : '')
      + '. I have not judged any of it: whether a change is acceptable is a question for a '
      + 'playbook, and you have not given me one.';
    /* a comparison is all claims about specific clauses, so it is
       the answer that most needs its sources on it */
    const cited = rdCiteUp(m.text, null, { A: rdDiffOf(pair).A });
    m.text = cited.text; m.cites = cited.cites;
    /* the document, with what moved beside it \u2014 not a list of
       differences on a page of its own. The question a lawyer has
       at each one is take it or push it back, and that question
       belongs next to the words it is about. */
    m.artifact = typeof rdVersionDesk === 'function'
      ? rdVersionDesk(pair, rows.map(r => ({ ...r, A: rdDiffOf(pair).A })))
      : rdDiffArtifact(pair, rows);
    renderBot(m);
    paintThread();
    const art = ARTIFACTS[m.artifact];
    if (art && typeof openArtifact === 'function') setTimeout(() => openArtifact(art), 320);
  });
}

/* ── a document as the yardstick ─────────────────────────────────
   "Mark their draft up against the one we signed last year" is the
   same job with a different kind of ladder, and the difference is
   worth naming because it changes what the agent may say.

   A playbook has three rungs. A signed agreement has **one**: what
   we actually agreed. There is no fallback in it, because nobody
   wrote down what else we would have taken, and there is no red
   line, because the thing in front of you is the line. So:

     · every rung is a starting position and nothing else
     · a departure from it is a departure — the agent cannot grade
       it as acceptable, because nothing in the yardstick says so
     · the posture question has no meaning and is not asked

   Reading it wrong in the other direction is the real risk: treating
   last year's agreement as a red line would mark up every sensible
   change the other side has made. It is a comparison, and what it
   produces is "here is where this differs from what you signed",
   with our wording offered.
------------------------------------------------------------------ */
function rdLadderFromDoc(name) {
  const r = (typeof RD_REVIEWS !== 'undefined')
    ? (RD_REVIEWS.find(x => x.who.test(String(name)) && x.what.test(String(name)))
       || RD_REVIEWS.find(x => x.who.test(String(name)))) : null;
  const A = r && typeof JV_REVIEWS !== 'undefined' ? JV_REVIEWS[r.id] : null;
  const src = (A?.clauses || []).filter(c => c.heading && c.status !== 'none');
  if (!src.length) return null;
  const pb = {
    id: 'doc:' + name,
    name: String(name).replace(/\.\w+$/, ''),
    description: 'An agreement we have already signed, used as the position to measure '
      + 'another draft against. One rung per clause: what we agreed.',
    adhoc: true, file: name, kind: 'doc', builtFrom: 'doc', oneRung: true,
    standInFor: (typeof rdPlaybooks === 'function'
      ? rdPlaybooks().find(b => b.id === (A?.playbook?.id)) : null) || null,
    clauses: src.map(c => ({
      topic: c.topic || c.heading,
      preferred: c.text || '',
      fallback: '', walkaway: '',
      fromFile: true, on: true,
    })),
  };
  return rdKeepAdhoc(pb);
}

/* ── what of it counts as a position ─────────────────────────────
   Not every clause in a signed agreement is a position worth
   holding. The notices clause and the counterparts clause are
   furniture; the liability cap is the deal. Carrying all of them in
   means marking up a draft for changing an address.

   So the reading is shown and agreed, like every other reading, and
   the question it asks is the only one that matters here: which of
   these do you actually want held.
------------------------------------------------------------------ */
const RD_FURNITURE = /notice|counterpart|severab|entire agreement|headings|further assurance|waiver/i;

function renderYard(a) {
  const el = h('div', { class: 'mp' });
  const paint = () => {
    el.replaceChildren();
    const on = a.clauses.filter(c => c.on).length;
    el.append(h('div', { class: 'mp-head' },
      h('h2', { class: 'mp-t' }, 'What I am measuring against'),
      h('p', { class: 'mp-s' }, `${a.file} is an agreement, not a playbook, so it has `
        + 'one rung per clause: what we agreed. There is no fallback in it — nobody wrote '
        + 'down what else we would have taken — so every difference is reported as a '
        + 'difference rather than graded. Turn off anything you do not want held.')));
    const off = a.clauses.length - on;
    if (a.fromScan) {
      el.append(h('p', { class: 'mp-flag' },
        'This came in as a scan, so these positions are only as good as what the scan gave '
        + 'me. A clause it lost is a position I do not have \u2014 and a draft that drops that '
        + 'clause will not be reported as having dropped it. Worth reading down this list '
        + 'for anything missing before you agree it.'));
    }
    el.append(h('p', { class: 'mp-flag' },
      `${on} of ${a.clauses.length} clauses held as positions. `
      + (off
        ? `The ${off} I have turned off ${off === 1 ? 'is' : 'are'} furniture — notices, `
          + 'counterparts and the like — where a change is housekeeping rather than a '
          + 'concession.'
        : 'Nothing in it reads as furniture, so every clause is held — turn off whatever '
          + 'you would not argue about.')));

    el.append(h('p', { class: 'mp-sec' }, 'In the signed agreement'));
    el.append(h('div', { class: 'mp-list' }, ...a.clauses.map((c) => {
      const pick = h('button', {
        class: 'mp-pick' + (c.on ? '' : ' is-none'), type: 'button',
        onclick: () => { c.on = !c.on; paint(); },
      }, h('span', { class: 'mp-con' }, c.on ? 'Held as our position' : 'Not held'),
        h('span', { class: 'caret', 'aria-hidden': 'true' }));
      rdHover(pick, () => rdConceptCard(c.on ? 'preferred' : 'skip', null));
      return h('div', { class: 'rd-map-row mp-wide' + (c.on ? '' : ' is-none') },
        h('span', { class: 'rd-map-rung mp-sent' }, c.topic,
          c.preferred ? h('span', { class: 'mp-why mp-why-q' },
            '“' + String(c.preferred).slice(0, 110)
            + (String(c.preferred).length > 110 ? '…' : '') + '”') : null),
        h('span', { class: 'rd-map-arrow', 'aria-hidden': 'true' }, '→'),
        pick);
    })));

    const foot = h('div', { class: 'mp-foot' });
    const settle = (ok) => {
      foot.replaceChildren(h('span', { class: 'mp-done' },
        h('span', { class: 'rd-tick', 'aria-hidden': 'true',
          html: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" '
              + 'stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg>' }),
        ok ? 'Agreed' : 'Left for now'));
      a.settled = ok;
      a.onSettle?.(ok, a.clauses);
    };
    if (a.settled != null) settle(a.settled);
    else {
      foot.append(
        h('span', { class: 'mp-note' }, 'Nothing is compared until this is agreed.'),
        h('button', { class: 'btn btn--ghost', type: 'button', onclick: () => settle(false) }, 'Leave it for now'),
        h('button', { class: 'btn btn--primary', type: 'button', onclick: () => settle(true) }, 'That is right'));
    }
    el.append(foot);
  };
  paint();
  return el;
}

function rdYardArtifact(pb, onSettle) {
  const id = 'rd-yard-' + pb.id;
  ARTIFACTS[id] = {
    id, kind: 'yard', ext: '',
    name: 'What I am measuring against — ' + pb.name,
    sub: `${pb.clauses.length} clauses`,
    file: pb.file, clauses: pb.clauses, fromScan: pb.fromScan, onSettle,
  };
  return id;
}

/* which of the two is the one to measure against. Never guessed:
   the two documents are both agreements, and picking the wrong one
   reverses the whole job — every change the other side made would
   be reported as ours. */
function rdWhichYardstick(ask, then, prompt) {
  /* the one that reads as settled goes first, because that is the
     one it usually is \u2014 but it is offered, never taken */
  const dated = (n) => /\b(19|20)\d{2}\b|signed|executed|countersigned/i.test(String(n));
  /* an archive is not a candidate and neither is a file nobody can
     open: the question has to be asked about things that exist. So
     the archive is opened first, and a locked file is named rather
     than offered as a yardstick nobody could read. */
  const IN = rdIntake(ask.docs);
  /* and nothing that is not ours to mark up either: an invoice is
     not a yardstick, and offering it as one is the same confident
     nonsense as marking it up.

     With one exception, and it is the whole case: a signed
     agreement is not ours to mark up and is exactly the thing we
     measure against. Filtering it out left one candidate, which
     fell through to the caller, which asked again \u2014 the question
     looping until the stack gave out, which is what "nothing
     happens on this flow" looked like. */
  const SIGNED = /\b(signed|executed|countersigned|fully.signed)\b/i;
  const all = [...IN.ready, ...IN.scans].map(x => x.n)
    .filter(n => !rdNotOurs(n) || SIGNED.test(String(n)));
  /* and if there is still nothing to choose between, the question
     is not asked again on the way back */
  if (all.length < 2) return then({ ...ask, yardPicked: true });
  ask = { ...ask, docs: all };
  const order = [...all].sort((a, b) => (dated(b) ? 1 : 0) - (dated(a) ? 1 : 0));
  const short = (n) => String(n).replace(/\.\w+$/, '');

  /* ── the sentence may already have settled it ───────────────
     "Mark up the attached drafts against the Acme agreement we
     signed" names the yardstick twice over: the word signed, and
     the counterparty. Asking after that is the agent making the
     person say a thing they have just said. So the message is read
     first, and the question is kept for when it does not answer
     it \u2014 two signed agreements in the pile, or none.
  ------------------------------------------------------------ */
  const said = String(prompt || '');
  if (/\b(signed|executed|countersigned|we have|on file|precedent)\b/i.test(said)) {
    let picks = all.filter(dated);
    /* a counterparty in the sentence narrows it further */
    const named = picks.filter(n => String(n).split(/[\s\u2014,(]+/)
      .some(w => w.length > 3 && new RegExp('\\b' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
        + '\\b', 'i').test(said)));
    if (named.length) picks = named;
    if (picks.length === 1) {
      const yard = picks[0];
      const pb = rdLadderFromDoc(yard);
      if (pb) {
        if (RD_SCAN.test(String(yard))) pb.fromScan = true;
        const drafts = all.filter(d => d !== yard);
        const m = { role: 'bot', steps: [], thinking: false,
          text: `Measuring against \u201c${short(yard)}\u201d \u2014 your message names it, and it `
            + `is the only signed agreement here. ${drafts.length === 1 ? 'The other one is'
              : 'The other ' + drafts.length + ' are'} the draft`
            + `${drafts.length === 1 ? '' : 's'} I mark up.` };
        thread.messages.push(m);
        if (typeof renderBot === 'function') renderBot(m);
        paintThread();
        return then({ ...ask, yardPicked: true, yardSaid: true, doc: drafts[0],
          docs: drafts, pb, pbs: [pb], needs: false });
      }
    }
  }
  rdPick({
    title: ask.docs.length === 2
      ? 'Which of these two is the one to measure against?'
      : 'Which of these is the one to measure the others against?',
    body: 'They are all agreements, so I will not guess. The rest are the drafts I mark up, '
      + 'and getting this the wrong way round reports every change they made as if it '
      + 'were ours.'
      + (IN.locked.length ? ` ${IN.locked.map(x => '\u201c' + x.n + '\u201d').join(' and ')} `
          + `${IN.locked.length === 1 ? 'is' : 'are'} locked, so ${IN.locked.length === 1
            ? 'it is not' : 'they are not'} on this list \u2014 unlock and add again.` : '')
      + (IN.packs.length ? ` I have opened \u201c${IN.packs[0].n}\u201d to get at what is `
          + 'inside it.' : ''),
    options: order.slice(0, 4).map((n, i) => ({
      label: short(n),
      note: i === 0 && dated(n)
        ? 'It reads as one already settled. Its clauses become the positions.'
        : 'Its clauses become the positions; the rest are marked up against it.',
    })),
    note: (i) => `Measuring against ${short(order[i])}.`,
    onPick: (i) => {
      const yard = order[i];
      const drafts = ask.docs.filter(d => d !== yard);
      const pb = rdLadderFromDoc(yard);
      if (!pb) return then({ ...ask, yardPicked: true });
      /* a signed agreement is very often a scan of one, and a ladder
         read out of a photograph is a ladder with holes in it. Said
         where the positions are shown, not afterwards. */
      if (RD_SCAN.test(String(yard))) pb.fromScan = true;
      then({ ...ask, yardPicked: true, doc: drafts[0], docs: drafts,
        pb, pbs: [pb], needs: false });
    },
  });
}

/* the words that mean one of these is not a draft. Narrow on
   purpose: with no hint of it, two documents and a playbook are two
   drafts and a playbook, and asking would be noise. */
const RD_YARDWORDS = /\b(we signed|already signed|last (year|time)|previous|existing|the current|precedent|what we agreed|our signed)\b/i;

function rdYardAlso(prompt, ask, then) {
  const dated = (n) => /\b(19|20)\d{2}\b|signed|executed|countersigned/i.test(String(n));
  const cand = ask.docs.find(dated) || ask.docs[ask.docs.length - 1];
  const short = (n) => String(n).replace(/\.\w+$/, '');
  rdPick({
    title: `Is \u201c${short(cand)}\u201d a draft to mark up, or the agreement to measure against?`,
    body: 'You named a playbook and attached more than one agreement, and your message '
      + 'reads as though one of them is the one we already signed. Those are opposite '
      + 'jobs: one gets marked up, the other does the marking.',
    options: [
      { label: 'The one we signed',
        note: 'It becomes a second playbook, beside the playbook, and the rest are marked up '
          + 'against both.' },
      { label: 'Another draft',
        note: 'All of them are drafts, read against the playbook you named.' },
    ],
    note: (i) => i === 0
      ? `Measuring against ${short(cand)} as well as the playbook.`
      : `${short(cand)} marked up like the others.`,
    onPick: (i) => {
      if (i !== 0) return then({ ...ask, yardAsked: true });
      const pb = rdLadderFromDoc(cand);
      if (!pb) return then({ ...ask, yardAsked: true });
      if (RD_SCAN.test(String(cand))) pb.fromScan = true;
      const drafts = ask.docs.filter(d => d !== cand);
      then({ ...ask, yardAsked: true, doc: drafts[0], docs: drafts,
        pb: ask.pb, pbs: [...ask.pbs, pb] });
    },
  });
}

/* Two cards, in this order: the channel, then the document in it.
   Each one carries what a person would check \u2014 who posted it, when,
   and what they said \u2014 because "Alpen Bank — MSA.docx" is the name
   of four files in that channel and three of them are wrong. */
function rdConfirmChannel(ask, label, then) {
  const ch = rdChannelOf(label);
  if (!ch) return then({ ...ask, chanSeen: true });
  const rest = (ask.docs || []).filter(d => d !== label);
  const pick = (file) => then({ ...ask, chanSeen: true,
    docs: [file.name, ...rest], doc: file.name });

  const askFile = () => {
    if (ch.files.length === 1) {
      const f = ch.files[0];
      return rdPick({
        title: f.body ? 'Use the details written in that message?'
          : `Use \u201c${f.name}\u201d from ${ch.channel}?`,
        body: `${f.who} ${ch.thread ? 'sent it' : 'posted it'} ${f.when}: `
          + `\u201c${f.text}\u201d. `
          + (f.body
            /* a body and an attachment are read differently, and
               mistaking one for the other is how an agent drafts
               from a signature block */
            ? 'It is written in the message rather than attached, so I will read the '
              + 'sentences and show you what I took from each one.'
            : `It is the only document in that ${place} I can see, which is not the same `
              + 'as it being the right one.'),
        options: [
          { label: 'Yes, that one', note: 'Everything after this is about that document.' },
          { label: 'No \u2014 I will attach it', note: 'Nothing is read, and nothing is assumed.' },
        ],
        note: (i) => i === 0 ? `Using ${f.name}.` : 'Waiting for the document.',
        onPick: (i) => i === 0 ? pick(f) : null,
      });
    }
    rdPick({
      title: ch.dm ? `Which one of Dana\u2019s?`.replace('Dana\u2019s',
        ch.files[0].who.split(' ')[0] + '\u2019s') : `Which document in ${ch.channel}?`,
      body: 'More than one, and their names do not tell them apart. Who posted each and '
        + 'what they said does.',
      options: ch.files.map(f => ({ label: f.name,
        note: `${f.who}, ${f.when}: \u201c${f.text}\u201d` })),
      note: (i) => `Using ${ch.files[i].name}.`,
      onPick: (i) => pick(ch.files[i]),
    });
  };

  const place = ch.thread ? 'email thread' : ch.dm ? 'chat' : 'channel';
  rdPick({
    title: ch.thread ? `Is that the right email thread?`
      : ch.dm ? `Look in ${ch.channel}?` : `Is ${ch.channel} the right place to look?`,
    /* an email thread is not Teams: the line that says where I am
       looking has to name the place I am looking in */
    body: `${ch.thread ? 'Outlook' : ch.app === 'slack' ? 'Slack' : 'Teams'} \u00b7 `
      + `${ch.files.length} `
      + `document${ch.files.length === 1 ? '' : 's'} I can see there. `
      + (ch.dm
        /* a private conversation between two lawyers is not a shared
           folder, and reading one is not the same kind of act */
        ? 'That is a private conversation, so I will read the one document you point at '
          + 'and nothing else in it.'
        : ch.thread
        ? `${ch.channel[0].toUpperCase() + ch.channel.slice(1)}. A thread is long and the `
          + 'right version is rarely the newest one in it, so I will not pick for you.'
        : 'A channel is not a folder: it holds the draft, the markup and the one somebody '
          + 'was asking a question about, and they look alike in a list.'),
    options: [
      { label: ch.dm ? 'Yes, that chat' : ch.thread ? 'Yes, that thread' : `Yes, ${ch.channel}`,
        note: ch.dm ? 'Then I will ask which document in it, and read only that.'
          : `Then I will ask which document in the ${place}.` },
      { label: 'No, somewhere else', note: 'Attach it or name the channel, and I will start there.' },
    ],
    note: (i) => i === 0 ? `Looking in ${ch.channel}.` : 'Waiting for where to look.',
    onPick: (i) => i === 0 ? askFile() : null,
  });
}

/* the yardstick's own reading, agreed before anything is compared */
function rdShowYard(ask, then) {
  const pb = ask.pb;
  pb.clauses.forEach(c => { if (RD_FURNITURE.test(c.topic)) c.on = false; });
  const m = { role: 'bot', steps: [], text: '', thinking: false };
  thread.messages.push(m);
  /* said once: where the sentence named the yardstick, the line
     above already says what is being measured against what */
  m.text = ask.yardSaid ? ''
    : `“${pb.file}” is an agreement rather than a playbook, so I am reading it `
      + 'as the position to measure against — one rung per clause, and no fallback, because '
      + 'nothing in it says what else we would have taken.';
  paintThread();
  /* ── the yardstick, settled in the thread ──────────────────
     This was the last reading that still published a surface of
     its own: twelve rows, every one ticked, every one saying
     "held as our position". A card is a question put to a person,
     and that card never had one in it. What it was really doing
     was reporting — so it reports, in a line, and the only thing
     that is genuinely open is asked the way everything else is
     asked: in the chat, one question, where the agreement answers
     the same thing twice and only one of them can be the position.
  ------------------------------------------------------------ */
  const all = pb.clauses || [];
  const kept = all.filter(c => c.on !== false);
  const past = all.filter(c => c.on === false);
  const clip = (t, n = 90) => {
    const x = String(t || '').trim().replace(/\s+/g, ' ');
    return x.length > n ? x.slice(0, n).replace(/[\s,;.]+\S*$/, '') + '\u2026' : x;
  };
  const by = new Map();
  for (const c of kept) {
    const k = rdNorm(c.topic);
    by.set(k, [...(by.get(k) || []), c]);
  }
  const twice = [...by.values()].filter(v => v.length > 1);

  const settle = () => {
    pb.clauses = all.filter(c => c.on !== false);
    const line = { role: 'bot', steps: [], thinking: false,
      text: `Holding ${pb.clauses.length} clauses in \u201c${pb.file}\u201d as our position`
        + (past.length
          ? `, and reading past ${past.map(c => c.topic.toLowerCase()).join(', ')}, which are `
            + 'the agreement\u2019s own furniture rather than a position.'
          : '.') };
    thread.messages.push(line);
    if (typeof renderBot === 'function') renderBot(line);
    paintThread();
    then();
  };

  const askOne = (i) => {
    if (i >= twice.length) return settle();
    const set = twice[i];
    rdPick({
      step: i + 1, of: twice.length,
      title: `\u201c${set[0].topic}\u201d is answered twice in ${pb.file}. `
        + 'Which one am I holding as our position?',
      body: 'Both clauses say something about it, and a yardstick can only have one '
        + 'rung per thing.',
      options: set.map(c => ({ label: clip(c.heading || c.topic),
        note: clip(c.preferred, 120) })),
      onPick: (n) => { set.forEach((c, j) => { if (j !== n) c.on = false; }); askOne(i + 1); },
    });
  };
  askOne(0);
}

/* ── a rulebook written as a document ────────────────────────────
   A spreadsheet hands you the ladder already in columns; all that is
   missing is which column is which rung. A guide written in prose
   hands you nothing. The rungs are in the sentences, unlabelled, and
   three kinds of sentence look alike on the page:

     · a position      "We require the measures in Annex II."
     · a concession    "If they refuse an audit, SOC 2 is acceptable."
     · a rule for us   "Escalate to the GC where they insist."

   Reading the third as a rung puts "escalate to the GC" into a
   contract. Reading a concession as a position opens the negotiation
   where it should have ended.

   Three things make this harder than the sheet, and each is handled
   rather than hidden:

     · A hedge. "Normally we ask for thirty days" — is thirty days
       where we open, or the most we will take? The word normally is
       doing work the sentence does not finish, and the only honest
       move is to ask.
     · A condition. "For EU counterparties, X; elsewhere Y" is two
       ladders, and which one applies is a fact about this deal that
       the guide cannot know.
     · A rung that is simply absent. A section that states what we
       want and nothing else has one rung, not three — and silence
       about a fallback is not permission to concede.
------------------------------------------------------------------ */
const RD_RULEBOOKS = {
  'Negotiation guidelines — data processing.docx': [
    { head: 'Purpose and how to use this guide', front: true, lines: [
      'This guide sets out the positions Legal takes on data processing terms, and is reviewed each July.',
    ] },
    { head: 'Security measures', lines: [
      'We require the measures set out in Annex II, audited annually by an independent auditor.',
      'If the counterparty refuses an audit right, a current SOC 2 Type II report is acceptable in its place.',
      'We will not sign an agreement with no security commitments at all.',
    ] },
    { head: 'Sub-processors', lines: [
      'Normally we ask for thirty days’ notice of a new sub-processor and a right to object.',
      'Escalate to the General Counsel where the counterparty insists on general authorisation with no notice.',
    ] },
    { head: 'International transfers', lines: [
      'For EU counterparties the Standard Contractual Clauses must be attached and a transfer impact assessment provided; elsewhere our own transfer terms are enough.',
    ] },
    { head: 'Breach notification', lines: [
      'We ask to be told without undue delay and in any event within 24 hours.',
      'Under no circumstances agree to a notification period longer than 72 hours.',
    ] },
    { head: 'Liability for data claims', lines: [
      'Data protection claims should sit outside the general cap.',
    ] },
    { head: 'Approvals', front: true, lines: [
      'Any departure from this guide needs the sign-off of the General Counsel.',
    ] },
  ],
};
const rdRulebook = (name) => RD_RULEBOOKS[name]
  || RD_RULEBOOKS['Negotiation guidelines — data processing.docx'];

/* What a sentence says about itself. Order matters: a line can carry
   more than one of these signals, and the strongest claim wins —
   "under no circumstances" beats "we ask", because a sentence that
   says both is a red line with a preamble. */
const RD_LINE_HINTS = [
  [/(never|under no circumstances|do not agree|we will not|unacceptable|walk away|refuse to)/i,
    'walkaway', .95],
  [/(escalate|sign-?off|approval of|refer to legal|consult|notify the|must be reviewed by)/i,
    'process', .9],
  [/(if (they|the counterparty|pressed|pushed)|where (they|the counterparty) (refuse|insist)|in its place|is acceptable|we can (live with|accept)|as a fallback|at (most|a push))/i,
    'fallback', .9],
  [/(we require|we ask|must (be|include|contain|attach)|shall (include|contain)|our position is|we open|should)/i,
    'preferred', .85],
];
/* the word that turns a position into an opinion */
const RD_HEDGE = /\b(normally|generally|typically|usually|preferably|ideally|as a rule|should)\b/i;
/* a sentence that is true only sometimes */
const RD_COND = /\b(for (EU|US|UK|public sector|regulated)|where the (deal|contract|counterparty)|if the (deal|contract) value|only (when|where)|elsewhere)\b/i;

/* Why a sentence was read the way it was — what the sentence does,
   never which word gave it away. A lawyer asked to check a reading can
   check "it refuses rather than asks"; they can do nothing with "it
   matched /never|under no circumstances/", which is not a reason but
   an implementation detail that happens to correlate with one. */
const RD_WHY = {
  preferred: 'It states what we want, without conditioning it — so it is where we open.',
  fallback: 'It describes what we will take when the first ask fails, which is a concession rather than an opening.',
  walkaway: 'It refuses rather than asks. A refusal is a line, not a position.',
  process: 'Its subject is us, and no clause in their contract can carry it. It is a rule for us.',
  skip: 'It tells the reader how to use the guide rather than what to ask for.',
  hedged: 'It states what we want but qualifies the commitment, so it could be where we open or the most we will take.',
  cond: 'It holds only in some deals, and the guide does not say whether this is one of them.',
};

function rdRuleMemory() {
  try { return (typeof state !== 'undefined' && state.rdRules) || {}; } catch { return {}; }
}
function rdRememberRules(file, secs) {
  try {
    if (typeof state === 'undefined' || !state) return;
    const m = {};
    secs.forEach(sec => sec.rows.forEach((r, i) => { m[sec.head + '|' + i] = r.role; }));
    state.rdRules = { ...rdRuleMemory(), [file]: m };
    if (typeof save === 'function') save();
  } catch {}
}

/* Read the guide. Each section becomes a rung-set; each sentence in
   it becomes a row with what it was read as and how sure that is.
   A section that states no fallback says so — the gap is a finding,
   not an omission to paper over. */
function rdInferRules(name) {
  const known = rdRuleMemory()[name] || null;
  return rdRulebook(name).map((sec) => {
    const rows = sec.lines.map((text, i) => {
      if (known && known[sec.head + '|' + i]) {
        return { text, role: known[sec.head + '|' + i], sure: 1, known: true,
          why: 'Settled last time for this file.' };
      }
      if (sec.front) {
        return { text, role: 'skip', sure: .9, why: RD_WHY.skip };
      }
      let role = 'preferred', sure = .4, why = RD_WHY.preferred;
      for (const [re, r, c] of RD_LINE_HINTS) {
        if (!re.test(text)) continue;
        role = r; sure = c; why = RD_WHY[r];
        break;
      }
      const hedged = role !== 'process' && RD_HEDGE.test(text);
      /* a rule for us can carry the same words as a condition
         ("where the counterparty insists") without being one: it is
         not a rung either way, so there is nothing to ask about */
      const cond = role !== 'process' && RD_COND.test(text);
      if (hedged) { sure = Math.min(sure, .45); why = RD_WHY.hedged; }
      if (cond) { sure = Math.min(sure, .5); why = RD_WHY.cond; }
      return { text, role, sure, why, hedged, cond };
    });
    /* what the section never says. Silence about a fallback is not a
       licence to concede, and silence about a red line is not a
       licence to sign anything — both are worth saying out loud. */
    const held = new Set(rows.filter(r => r.sure >= .5).map(r => r.role));
    const gaps = sec.front ? [] : ['preferred', 'fallback', 'walkaway'].filter(k => !held.has(k));
    return { head: sec.head, front: !!sec.front, rows, gaps };
  });
}

const RD_GAP_SAYS = {
  preferred: 'No opening position stated. I will not invent one — the clause is read, not pushed.',
  fallback: 'No fallback stated. I will open at our position and mark anything short of it; nothing is conceded here unless you say so.',
  walkaway: 'No red line stated. Nothing in this section is refused outright.',
};

/* Read a ladder out of it. A prototype, so the rungs come from the
   seeded playbook the file is named after — what matters here is the
   shape of the journey, not a spreadsheet parser. Which one it stood
   in for is always said. */
function rdReadLadder(name) {
  const all = rdPlaybooks();
  const n = String(name || '').toLowerCase();
  const seed = all.find(b => n.includes(b.id))
    || all.find(b => b.name.toLowerCase().split(/[\s/]+/).some(w => w.length > 3 && n.includes(w)))
    || all[0];
  if (!seed) return null;
  return rdKeepAdhoc({
    id: 'file:' + name,
    name: String(name).replace(/\.\w+$/, ''),
    description: seed.description,
    clauses: seed.clauses,
    adhoc: true,
    file: name,
    /* columns or sentences: the same ladder, read two different ways */
    kind: RD_SHEET.test(String(name)) ? 'sheet' : 'prose',
    standInFor: seed,
  });
}
const rdKeepAdhoc = (pb) => { if (pb?.id) RD_ADHOC[pb.id] = pb; return pb; };

/* Ladders read out of a file live here, so everything downstream can
   find one by id. Without it the reading a person just agreed to is
   dropped on the floor: the mapping goes looking in rdPlaybooks(),
   finds nothing under "file:…", and quietly falls back to the seeded
   playbook — approving a reading that is then not used. */
const RD_ADHOC = {};
function rdLadderById(id) {
  if (!id) return null;
  if (RD_ADHOC[id]) return RD_ADHOC[id];
  return (typeof rdPlaybooks === 'function' ? rdPlaybooks() : []).find(b => b.id === id) || null;
}

/* ── the guide's own words as the ladder ─────────────────────────
   Once the reading is agreed, it becomes the ladder. The rungs are
   the guide's sections and the positions are its sentences, so the
   pairing a lawyer sees next is against what they just approved
   rather than against a playbook they never opened. */
function rdClausesFromRules(secs) {
  const join = (rows, k) => rows.filter(r => r.role === k).map(r => r.text).join(' ');
  return (secs || []).filter(s => !s.front).map(s => ({
    topic: s.head,
    preferred: join(s.rows, 'preferred'),
    fallback: join(s.rows, 'fallback'),
    walkaway: join(s.rows, 'walkaway'),
    /* kept on the rung, not thrown away: a rule for us has to reach
       the end of the journey, where it is said out loud */
    process: s.rows.filter(r => r.role === 'process').map(r => r.text),
    fromFile: true,
  }));
}

/* ── two names for the same clause ───────────────────────────────
   A guide writes "Sub-processors" and the agreement says
   "Subprocessors"; the guide says "Breach notification" and the
   agreement says "Personal data breach". Matching on the string
   leaves both unpaired and tells the lawyer their guide covers
   nothing, which is worse than a wrong pairing because it looks
   like an answer.

   So: the string, then the string with its punctuation and its
   filler gone, then the words it is made of, then its head noun.
   Anything short of an exact hit is shown as a near match, because
   the one thing that must not happen is a guess wearing the face of
   a certainty. */
const RD_STOP = /\b(the|a|an|of|for|and|our|their|personal|data|under|dpa|this|to|on|in|with)\b/g;
const rdNorm = (t) => String(t || '').toLowerCase().replace(/[^a-z ]/g, ' ')
  .replace(RD_STOP, ' ').replace(/\s+/g, ' ').trim();
const rdSquash = (t) => rdNorm(t).replace(/ /g, '');
function rdTopicScore(a, b) {
  if (!a || !b) return 0;
  if (String(a).trim().toLowerCase() === String(b).trim().toLowerCase()) return 1;
  if (rdSquash(a) && rdSquash(a) === rdSquash(b)) return .9;
  const ta = rdNorm(a).split(' ').filter(Boolean);
  const tb = rdNorm(b).split(' ').filter(Boolean);
  if (!ta.length || !tb.length) return 0;
  const hit = ta.filter(w => tb.includes(w)).length;
  const share = hit / Math.min(ta.length, tb.length);
  if (share >= .6) return .6 + share * .2;
  /* the head noun carries most of a clause name: "Liability for data
     claims" and "Liability under the DPA" are the same rung */
  if (ta[0] === tb[0]) return .65;
  return 0;
}

function rdParts(pills) {
  const docs = [], pbs = [], maybe = [];
  for (const p of pills || []) {
    if (p.kind === 'file') {
      /* a link is a document like any other once the door is open,
         and it keeps its address so the connector can be worked out
         from it later */
      if (rdLinkOf(p.label)) { docs.push(p.label); continue; }
      /* something we made here is not a guess: we know what it is.
         Asking whether "Kestrel Renewal — Position Brief" is a
         playbook, because the word position is in its title, is the
         agent failing to recognise its own work. */
      const mine = rdArtifactOf(p.label);
      if (mine && mine.kind === 'doc') { docs.push(p.label); continue; }
      /* a file can be either half of this job */
      const look = rdLooksLikePlaybook(p.label);
      if (look === 'sheet') pbs.push(rdReadLadder(p.label));
      else if (look === 'name') maybe.push(p.label);
      else docs.push(p.label);
      continue;
    }
    if (p.kind !== 'source') continue;
    const pb = rdPlaybookFor(p.label);
    if (pb) pbs.push(pb); else docs.push(p.label);
  }
  return { docs, pbs: pbs.filter(Boolean), maybe };
}

/* Is this a redline ask? It needs a document and a playbook, and words
   that mean compare. One of the two may be missing from the pills and
   named in the sentence instead, which is the usual way people write
   it: "redline this against the SaaS playbook". */
/* The words are enough. "Redline this against our playbook" says
   exactly what is wanted, and an agent that answers something else
   because nothing was attached has decided the sentence was not
   serious. What is missing is not a reason to give up — it is the
   first question.

   So the intent is read from the sentence, and whatever it does not
   carry is asked for: which document, which playbook. Both still
   come free when they were attached, which is the common case. */
function rdIsAsk(prompt, pills) {
  const { docs, pbs, maybe } = rdParts(pills);
  const named = pbs[0] || rdPlaybooks().find(b =>
    new RegExp('\\b' + b.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').split(/\s+/)[0] + '\\b', 'i').test(prompt));

  /* attached and named: nothing to ask, go */
  if (docs.length && named && !maybe?.length) return { doc: docs[0], docs, pb: named, pbs };
  /* a file whose name could mean either: that is a question, not a
     coin toss, and it comes before anything is read */
  if (maybe?.length) return { doc: docs[0] || null, docs, pb: named || null, pbs, maybe, needs: true };

  /* otherwise the words have to mean it, and mean it about a playbook
     — "redline this" alone could be a hundred things */
  /* two or more documents and no ladder: "mark this up against the
     one we signed" names no playbook because there is not one — the
     other document is the ladder */
  if (docs.length > 1 && !named && RD_WORDS.test(prompt)) {
    return { doc: docs[0], docs, pb: null, pbs: [], needs: false };
  }
  /* naming a playbook is saying playbook: with a chip in the sentence
     the reference reads "against SaaS subscription agreement", and
     the word itself never appears */
  const says = RD_WORDS.test(prompt)
    && (!!named || /playbook|position|our paper|our terms/i.test(prompt));
  if (!says) return null;
  return { doc: docs[0] || null, docs, pb: named || null, pbs, maybe, needs: true };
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
/* The rung the ladder did not have. A playbook holds three positions
   and the world has four: a clause can be better than the one we
   would have opened with, and until there was somewhere to put it,
   such a clause was filed as "at our position" and quietly drafted
   back down to it when the posture said to push.

   That is the most expensive failure in the whole skill, because it
   is invisible: the output looks like diligence and the change hands
   something back. So it has its own rung, its own words, and one
   rule above every other — it is never touched, at any posture. */
const RD_HELD = {
  better: 'better than our starting position',
  preferred: 'already at our position',
  none: 'the playbook does not cover it',
};

/* ── what a change here does over there ──────────────────────────
   Clauses are not independent, and a redline that fixes one and
   leaves its twin inconsistent is worse than no redline. The
   dependency is written down in the document itself: §10
   Indemnification says it is "subject to Section 9 (Limitation of
   Liability)", so moving the cap in §9 moves what the indemnity is
   worth, whether or not anybody meant it to.

   A lawyer carries these in their head and conforms them without
   being asked. An agent has to find them, and the finding is cheap:
   the cross-references are in the text. What it must not do is
   change the other clause quietly — a conforming change nobody
   asked for is still a change nobody asked for. So it is named,
   beside the change that causes it.
------------------------------------------------------------------ */
function rdRipples(F) {
  if (!F) return [];
  const clauses = F.A?.clauses || [];
  const changing = new Set(F.must.map(c => c.n));
  const byN = new Map(clauses.map(c => [c.n, c]));
  const out = [];
  for (const c of clauses) {
    const refs = [...new Set([...String(c.text || '').matchAll(/Section (\d+)/g)].map(m => +m[1]))];
    for (const n of refs) {
      /* only where the thing referred to is actually moving */
      if (!changing.has(n) || n === c.n) continue;
      const on = byN.get(n);
      if (!on) continue;
      const had = out.find(x => x.n === c.n);
      /* one clause can hang off two others — it is still one clause
         that moves, so they are gathered rather than counted twice */
      if (had) { had.on.push(on); continue; }
      out.push({ n: c.n, heading: c.heading, on: [on] });
    }
  }
  for (const r of out) {
    const names = r.on.map(o => o.heading || 'Section ' + o.n);
    r.onHeading = names.join(' and ');
    r.why = `${r.heading || 'Clause ' + r.n} is written subject to ${r.onHeading}, `
      + `which I am changing. Whatever ${r.on.length > 1 ? 'those become' : 'that becomes'} `
      + 'is what this is worth.';
    r.settle = 'Do you want it brought into line, or left as their wording?';
  }
  return out;
}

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
        action: 'Read them first',
      });
    }
  }

  /* Two clauses on one rung is the skill's own check, and it is a
     question rather than a badge: if §3 says fees are payable in 45
     days and §13 promises the best price any customer gets, both bear
     on what we pay and they may not agree. Which governs is not
     something to work out from the text — it is something the lawyer
     knows. */
  const topics = new Map();
  for (const c of clauses) {
    if (!c.topic || c.status === 'none') continue;
    const k = c.topic.trim();
    if (!topics.has(k)) topics.set(k, []);
    topics.get(k).push(c);
  }
  for (const [topic, cs] of topics) {
    if (cs.length < 2) continue;
    out.push({
      n: cs[0].n, heading: topic, kind: 'many', clauses: cs,
      why: `Two clauses answer ${topic.toLowerCase()}: `
        + cs.map(c => c.heading || 'clause ' + c.n).join(' and ')
        + '. They may not say the same thing, and I do not know which governs.',
      settle: 'Tell me which, or read them together.',
    });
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
      action: `Wait for the ${ref[1]}`,
    });
  }

  const seen = new Set();
  return out.filter(u => !seen.has(u.n) && seen.add(u.n));
}

function rdFindings(review, push) {
  const A = (typeof JV_REVIEWS !== 'undefined' && JV_REVIEWS[review.id]) || null;
  if (!A) return null;
  const out = { must: [], could: [], held: [], missing: [], clauses: (A.clauses || []).length, A };
  /* How hard we are pushing decides what counts as "must change".
     Opening at our position makes a fallback clause something to move;
     settling at the landing zone makes the same clause fine. Same
     document, same ladder, two different redlines — which is why it
     is asked rather than assumed. */
  const open = push === 'preferred';
  for (const c of A.clauses || []) {
    /* above our position is never a candidate for change, whatever we
       are pushing to. Moving it would be conceding something nobody
       asked us to concede. */
    if (c.status === 'better') { out.held.push({ c, why: RD_HELD.better, won: true }); continue; }
    if (c.status === 'unacceptable') out.must.push(c);
    else if (c.status === 'fallback') (open ? out.must : out.could).push(c);
    else out.held.push({ c, why: RD_HELD[c.status] || 'it was left as it is' });
  }
  out.push = push || 'fallback';
  out.missing = A.missing || [];
  out.unsure = rdUnsure(A);
  out.cuts = [];
  out.ripples = rdRipples(out);
  out.rules = A.playbook_rules
    || ((typeof rdPlaybooks === 'function' ? rdPlaybooks() : [])
        .find(b => b.id === A.playbook?.id)?.clauses || []).length;
  return out;
}

/* ── the pairing is not decoration ───────────────────────────────
   A ladder read out of a guide covers what the guide covers and no
   more. The seeded analysis knows the whole playbook, so without
   this the mapping says "the guide has no view on Audits" and the
   redline then marks Audits up anyway — the lawyer approves one
   reading and gets another.

   So after the pairing is agreed, the findings are cut to the
   clauses the pairing actually claims, and the rungs the agreement
   never answers are kept to be said at the end.
------------------------------------------------------------------ */
function rdNarrow(F, pb, fix) {
  if (!F) return F;
  /* ── the reading and the work are one thing ─────────────────
     This used to run only for a ladder read out of a file. With a
     seeded playbook the pairing card could be corrected and the
     redline would ignore it: a clause the person unpaired was still
     marked up, still counted in the answer, still in the panel. The
     pairing is the thing everything after it is built on, whatever
     kind of ladder it came from. */
  if (!pb.builtFrom && !fix) return F;
  const M = rdMapping(F, pb, fix || {});
  const keep = new Set(M.pairs.flatMap(p => p.clauses.map(c => c.n)));
  F.must = F.must.filter(c => keep.has(c.n));
  F.could = F.could.filter(c => keep.has(c.n));
  F.held = F.held.filter(x => keep.has(x.c?.n));
  F.unsure = (F.unsure || []).filter(u => !u.c || keep.has(u.c.n));
  /* what the guide asks for and the agreement never mentions \u2014 a
     finding in its own right, and the one thing a redline cannot
     show, because there is no text to mark */
  /* a rung the file's ladder asks for and the agreement never
     answers. A seeded playbook already reports its own absences as
     missing clauses, so it is not said twice. */
  if (pb.builtFrom) F.noRung = M.pairs.filter(p => !p.clauses.length).map(p => p.topic);
  F.ripples = rdRipples(F);
  return F;
}

/* ── what they took out ──────────────────────────────────────────
   The hardest change to see is the one that is not there. A clause
   they rewrote is in front of you in a different colour; a sentence
   they struck out of a clause we are otherwise content with reads,
   at a glance, as a clause we are content with.

   Two shapes, and both are findings:

     · A whole clause gone. On our paper that is a deletion, and the
       playbook still wants it \u2014 it goes back in, in our hand.
     · A sentence gone from a clause that still stands. The clause
       keeps its heading, its status is unchanged, and the thing the
       ladder cared about has quietly left.

   The second is the one tools miss, because every mechanism they
   have is built around clauses that are present. It is reported at
   the same weight as a rewrite, and where the ladder has a view on
   that clause the words go back in as a proposal \u2014 never silently,
   and never where the ladder has nothing to say.
------------------------------------------------------------------ */
function rdCuts(F, pb) {
  const A = F?.A;
  if (!A) return [];
  const must = new Set((F.must || []).map(c => c.n));
  const out = [];
  for (const c of (A.clauses || [])) {
    if (must.has(c.n)) continue;               /* already being rewritten */
    const cut = (c.segments || []).filter(x => x[0] === 'del').map(x => x[1]).join(' ').trim();
    if (!cut || cut.length < 12) continue;     /* a word or two is drafting, not a position */
    const rung = (pb?.clauses || []).find(r =>
      rdNorm(r.topic) === rdNorm(c.topic || c.heading || ''));
    if (!rung) continue;                       /* the ladder has no view: not ours to restore */
    out.push({ c, cut, rung });
  }
  return out;
}

/* ── a question, asked in the thread ─────────────────────────────
   The doubts used to arrive as notes in the finished document, which
   is the wrong end: by then the work has been done on an assumption
   nobody agreed to. They are questions, so they are asked — before
   the work they would change, with the answers as buttons, in the
   conversation where the person already is.

   Three gates, in the order the skill works:

     1 · is this the right playbook   before anything is read
     2 · here is the mapping I found  before anything is drafted
     3 · the questions the skill says to ask

   Each is one card. Answering it moves to the next; the card stays in
   the thread with the answer on it, so the conversation records what
   was decided and by whom.
------------------------------------------------------------------ */
let RD_TRAY = null;
function rdTray() {
  RD_TRAY = h('div', { class: 'rd-tray' });
  return RD_TRAY;
}

/* Ask it above the box. A question that has to be answered before the
   work goes on belongs where the answer gets typed — in the thread it
   scrolls away, and a question you have scrolled past is a question
   nobody answers. Answered, the card leaves and a line goes into the
   conversation, so what was decided is still on the record without a
   spent card sitting in the middle of it. */
/* A clarifying card: one question, and the answers as rows you pick.
   Not a form with a Go ahead at the end — picking the answer is the
   whole interaction, so there is nothing to confirm afterwards. Each
   row carries the one line that says what choosing it means, because
   the difference between "our position" and "the landing zone" is the
   difference between ten changes and four, and nobody should have to
   know that already. */
function rdPick(q) {
  if (!RD_TRAY) return q.onPick(0);
  const el = h('div', { class: 'agb-q rd-card rd-ask', role: 'group', 'aria-label': q.title });

  /* the head: what is being asked, where it sits in a run of questions,
     and the way out. A question that can be walked away from says so. */
  el.append(h('div', { class: 'agb-q-top' },
    h('b', {}, q.title),
    q.of > 1 ? h('span', { class: 'rd-ask-n' }, `${q.step} of ${q.of}`) : null,
    q.onStop ? h('button', { class: 'rd-ask-x', type: 'button', 'aria-label': 'Stop',
      onclick: (e) => { e.stopPropagation(); close(); q.onStop(); } }, '\u2715') : null));

  if (q.body) el.append(h('p', { class: 'rd-card-b' }, q.body));
  /* the evidence, where the question rests on a reading rather than
     on something the person told us: what agrees, what differs, and
     what the two documents actually say */
  if (q.facts?.length) {
    el.append(h('div', { class: 'rd-facts' }, ...q.facts.map(f =>
      h('div', { class: 'rd-fact' + (f.agree ? ' is-same' : '') },
        h('span', { class: 'rd-fact-k' }, f.label),
        h('span', { class: 'rd-fact-v' }, `${f.a} / ${f.b}`),
        h('span', { class: 'rd-fact-m' }, 'differs')))));
  }

  const close = () => { removeEventListener('keydown', onKey, true); };
  /* what was decided stays on screen as one line, so the next question
     is answered knowing the last one's answer */
  const pick = (i) => {
    close();
    RD_TRAY.replaceChildren(h('div', { class: 'rd-ans' },
      h('span', { class: 'rd-ans-t', 'aria-hidden': 'true' }, '\u2713'),
      h('span', { class: 'rd-ans-q' }, q.title),
      h('span', { class: 'rd-ans-a' }, q.options[i].label)));
    paintThread();
    q.onPick(i);
  };

  el.append(h('div', { class: 'rd-rows' }, ...q.options.map((o, i) => h('button', {
    class: 'rd-row', type: 'button',
    onclick: (e) => { e.stopPropagation(); pick(i); },
  },
    h('span', { class: 'rd-row-h' },
      h('kbd', { class: 'rd-row-k', 'aria-hidden': 'true' }, String(i + 1)),
      h('span', { class: 'rd-row-l' }, o.label)),
    o.note ? h('span', { class: 'rd-row-n' }, o.note) : null))));

  /* 1\u20269 picks, Escape walks away from a question that allows it */
  const onKey = (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    const n = Number(e.key);
    if (n >= 1 && n <= q.options.length) { e.preventDefault(); e.stopPropagation(); return pick(n - 1); }
    if (e.key === 'Escape' && q.onStop) { e.preventDefault(); e.stopPropagation(); close(); q.onStop(); }
  };
  addEventListener('keydown', onKey, true);

  RD_TRAY.replaceChildren(el);
  threadScroll?.scrollTo({ top: threadScroll.scrollHeight, behavior: 'smooth' });
}

function rdAsk(card) {
  if (!RD_TRAY) return card.onPick(1);
  const el = h('div', { class: 'agb-q rd-card', role: 'group', 'aria-label': card.title });
  el.append(h('div', { class: 'agb-q-top' }, h('b', {}, card.title)));
  if (card.body) el.append(h('p', { class: 'rd-card-b' }, card.body));
  if (card.rows) el.append(h('div', { class: 'rd-map' }, ...card.rows));

  /* some cards settle more than one thing. Two one-tap choices in one
     card beat two cards: a gate per question turns a conversation into
     a wizard, and the person is answering about the same moment. */
  const picks = (card.groups || []).map(g => g.pick || 0);
  (card.groups || []).forEach((g, gi) => {
    const row = h('div', { class: 'rd-pick' });
    row.append(h('span', { class: 'rd-pick-l' }, g.label));
    const opts = h('span', { class: 'rd-pick-o' });
    g.options.forEach((o, oi) => {
      const b = h('button', {
        class: 'rd-opt' + (picks[gi] === oi ? ' is-on' : ''), type: 'button',
        title: o.note || '',
        onclick: (e) => {
          e.stopPropagation();
          picks[gi] = oi;
          [...opts.children].forEach((c, k) => c.classList.toggle('is-on', k === oi));
          const n = el.querySelector(`[data-note="${gi}"]`);
          if (n) n.textContent = g.options[oi].note || '';
        },
      }, o.label);
      opts.append(b);
    });
    row.append(opts);
    el.append(row);
    if (g.options.some(o => o.note)) {
      el.append(h('p', { class: 'rd-pick-n', 'data-note': String(gi) },
        g.options[picks[gi]].note || ''));
    }
  });

  el.append(h('div', { class: 'agb-q-foot rd-card-foot' },
    ...card.options.map((o, i) => h('button', {
      class: 'btn ' + (o.primary ? 'btn--primary' : 'btn--ghost'), type: 'button',
      onclick: (e) => {
        e.stopPropagation();
        RD_TRAY.replaceChildren();
        paintThread();
        card.onPick(i, picks);
      },
    }, o.label))));
  RD_TRAY.replaceChildren(el);
  threadScroll?.scrollTo({ top: threadScroll.scrollHeight, behavior: 'smooth' });
}

/* ── what it has to know before it can propose anything ─────────
   Five things change what a redline says, and a redline written
   without them is a guess wearing a suit:

     1 whose paper   on theirs a missing clause may never have been
                     there; on ours it was taken out, and that is a
                     different conversation
     2 which side    the ladder is written from one end. Read it from
                     the wrong end and every rung inverts
     3 how hard      open at our position, settle at the landing zone,
                     or touch only what cannot be signed. Same document,
                     three different redlines
     4 which round   on the third pass you do not reopen what was
                     settled on the first. Nobody asks this and it is
                     the fastest way to lose goodwill
     5 who reads it  a comment going back to them is drafted for them.
                     One that stays inside can say what we actually think

   They are asked as one card, already answered with what the agent
   worked out, so the common case is a glance and a press. A card you
   correct is not a form you fill in — and the inference is shown, so
   a wrong one is caught here rather than inherited.
------------------------------------------------------------------ */
const RD_SETUP = {
  paper: { label: 'Whose paper', options: [
    { label: 'Theirs', word: 'Their', note: 'Their draft. A clause the playbook wants and this does not have was never offered.' },
    { label: 'Ours', word: 'Our', note: 'Our template, come back marked up. What is missing was taken out.' },
  ] },
  side: { label: 'We act for', options: [] },
  /* Named by the rung, not by the effort. "How hard do you want to
     push" asks a lawyer to translate a feeling into a position; the
     ladder already has the three positions written down, so the
     question is simply which one to draft to. */
  push: { label: 'Draft to', options: [
    { label: 'Our starting position', k: 'preferred',
      note: 'Every clause that is not already there is drafted up to it. The longest redline, and the strongest opening.' },
    { label: 'Our fallback', k: 'fallback',
      note: 'Only what sits below the fallback is drafted, and to the fallback wording. The most we concede, asked for once.' },
    { label: 'Our red line', k: 'walkaway',
      note: 'Only what we cannot sign at all is touched, drafted to the least that clears it.' },
  ] },
};

/* ── read the file first ─────────────────────────────────────────
   The difference between a lawyer and a clause matcher is not how
   carefully they read the clause. It is that a lawyer reads the file
   before they ask you anything — who this counterparty is, what we
   have already signed with them, what we gave away last time — and
   then asks one informed question instead of five blank ones.

   A question you could have looked up is a question that tells the
   person you did not look. So: the record first, out loud, and the
   questions that follow are the ones the record could not settle.
------------------------------------------------------------------ */
function rdFile(doc) {
  const rows = (typeof RP_ROWS !== 'undefined' ? RP_ROWS : []);
  const name = String(doc || '');
  /* the counterparty is whoever the document is named after */
  const hit = rows.find(r => r[1] === name);
  const party = hit ? hit[3] : (rows.find(r => name.toLowerCase().includes(String(r[3]).split(' ')[0].toLowerCase())) || [])[3];
  if (!party) return null;
  const theirs = rows.filter(r => r[3] === party && r[1] !== name);
  const today = '2026-11-28';
  const live = theirs.filter(r => (r[6] || '') > today);
  return {
    party,
    prior: theirs.map(r => ({ name: r[1], kind: r[4], signed: r[5], ends: r[6] })),
    live: live.length,
    oldest: theirs.map(r => r[5]).sort()[0],
  };
}

const rdYear = (d) => String(d || '').slice(0, 4);

/* Everything it can work out, it works out. The question is a
   confirmation, not an interrogation. */
function rdSetupGuess(review, pb) {
  const A = (typeof JV_REVIEWS !== 'undefined' && JV_REVIEWS[review.id]) || null;
  const name = ((A?.name || '') + ' ' + (review.id || '')).toLowerCase();
  /* their paper says so in its own name: "on their paper", "(customer
     redline)" — and most first drafts that reach legal are theirs */
  const theirs = /their paper|their own|customer redline|\(their/.test(name) ? 0
    : /our|template/.test(name) ? 1 : 0;
  const party = A?.playbook?.party;
  return { theirs, party, cp: A?.playbook?.counterparty };
}

/* ── their headings, our concepts ────────────────────────────────
   Two readings exist and they answer different questions.

     this one   every section of the document, and what we made of
                it — "did you understand my paper?"
     the next   every position in the playbook, and what answers it
                — "did you cover ours?"

   This one comes first because it is the lawyer's own direction.
   They know their document: fourteen sections, in an order they
   chose. The playbook's concepts are ours, and there is no reason
   a lawyer who has never opened our Playbooks page would know what
   we mean by "Fees and payment" — whether it reaches a most-favoured
   -customer clause, whether it includes interest on late payment.

   So each concept carries its own explanation on hover: what we mean
   by it, then the three positions. The second reading is only
   trustworthy once this one is agreed, because a concept the lawyer
   reads differently from us makes every pairing after it wrong in a
   way that looks right.
------------------------------------------------------------------ */
function renderConcepts(a) {
  const el = h('div', { class: 'mp' });
  const KEYS = ['topic', 'preferred', 'fallback', 'walkaway', 'covers', 'skip'];

  const paint = () => {
    const cols = a.cols;
    const open = cols.filter(c => c.sure < .7).length;
    el.replaceChildren();

    el.append(h('div', { class: 'mp-head' },
      h('h2', { class: 'mp-t' }, 'What each column is'),
      h('p', { class: 'mp-s' }, `The columns in ${a.file}, and the position in our playbook `
        + 'I have read each one as. The underlined words are ours \u2014 hover one to see '
        + 'what we mean by it. The pairing after this only means anything if these are right.')));

    if (open) {
      el.append(h('p', { class: 'mp-flag' },
        `${open} ${open === 1 ? 'column' : 'columns'} I could not place from the heading.`));
    }
    /* two columns on one rung. A ladder has one of each, so the second
       is read past \u2014 and that is said here rather than discovered
       later as a position that quietly went missing. */
    const seen = {};
    for (const c of cols) {
      if (c.role === 'skip' || c.role === 'topic' || c.role === 'covers') continue;
      (seen[c.role] = seen[c.role] || []).push(c.head);
    }
    for (const k of Object.keys(seen)) {
      if (seen[k].length < 2) continue;
      el.append(h('p', { class: 'mp-flag' },
        `\u201c${seen[k].join('\u201d and \u201c')}\u201d are both set to `
        + `${RD_COL_ROLES[k].label.toLowerCase()}. A rung holds one column, so I read `
        + `\u201c${seen[k][0]}\u201d as that rung and read past the ${seen[k].length - 1} after it.`));
    }

    el.append(h('p', { class: 'mp-sec' }, 'In the file'));
    el.append(h('div', { class: 'mp-list' }, ...cols.map((c) => {
      const pick = h('button', {
        class: 'mp-pick' + (c.role === 'skip' ? ' is-none' : ''), type: 'button',
        'aria-haspopup': 'menu',
        onclick: (e) => {
          e.stopPropagation();
          menu(e.currentTarget, KEYS.map(k => ({
            label: RD_COL_ROLES[k].label,
            hover: () => rdConceptCard(k, c),
            run: () => { c.role = k; c.sure = 1; c.fixed = true; paint(); },
          })));
        },
      /* the concept wears the same dotted underline the playbook's
         rungs wear, because it is the same promise: there is more
         here if you look */
      }, h('span', { class: 'mp-con' }, RD_COL_ROLES[c.role].label),
        c.sure < .7 ? h('span', { class: 'rd-map-two' }, 'unsure') : null,
        h('span', { class: 'caret', 'aria-hidden': 'true' }));
      /* our concept is the unfamiliar half, so it explains itself */
      rdHover(pick, () => rdConceptCard(c.role, c));
      return h('div', { class: 'rd-map-row' + (c.role === 'skip' ? ' is-none' : '')
          + (c.fixed ? ' is-fixed' : '') },
        h('span', { class: 'rd-map-rung' }, c.head,
          (c.eg || [])[0] ? h('span', { class: 'mp-eg' }, '\u201c' + String(c.eg[0]).slice(0, 42)
            + (String(c.eg[0]).length > 42 ? '\u2026' : '') + '\u201d') : null),
        h('span', { class: 'rd-map-arrow', 'aria-hidden': 'true' }, '\u2192'),
        pick);
    })));

    const foot = h('div', { class: 'mp-foot' });
    const settle = (ok) => {
      foot.replaceChildren(h('span', { class: 'mp-done' },
        h('span', { class: 'rd-tick', 'aria-hidden': 'true',
          html: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" '
              + 'stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg>' }),
        ok ? 'Agreed' : 'Left for now'));
      a.settled = ok;
      a.onSettle?.(ok, cols);
    };
    if (a.settled != null) settle(a.settled);
    else {
      foot.append(
        h('span', { class: 'mp-note' }, 'Nothing is read against this playbook until it is agreed.'),
        h('button', { class: 'btn btn--ghost', type: 'button', onclick: () => settle(false) }, 'Leave it for now'),
        h('button', { class: 'btn btn--primary', type: 'button', onclick: () => settle(true) }, 'That is right'));
    }
    el.append(foot);
  };

  paint();
  return el;
}

/* ── what we mean by one of our own positions ────────────────────
   A lawyer knows what a fallback is in the abstract. What they do
   not know is what this product means by it, how it differs from
   the starting position, and what happens to a clause we put there.
   So the card says the concept, then what it does to a clause, then
   the column's own value as the example — the words in front of
   them rather than ours. */
function rdConceptCard(role, col) {
  const r = RD_COL_ROLES[role];
  if (!r) return null;
  const does = {
    topic: 'Each row of this column becomes one position in the playbook.',
    preferred: 'Where a redline opens when you ask it to push to our position. A clause already here is left alone.',
    fallback: 'The most we concede. A clause here is acceptable \u2014 it is noted, not changed, unless you push to our position.',
    walkaway: 'A clause at or past this is marked up every time, whatever the posture.',
    covers: 'How the agent tells this clause apart in a document it has never seen.',
    skip: 'Read past it. Nothing here reaches the playbook.',
    process: 'Not a rung. It is carried into what I tell you at the end \u2014 never into the markup.',
  }[role];
  /* no example from the column here: the row already shows what the
     column holds, and repeating one of its values under the concept
     only competes with the explanation it came for */
  return h('div', {},
    h('p', { class: 'rd-hov-t' }, r.label),
    h('p', { class: 'rd-hov-c' },
      h('span', { class: 'rd-hov-k' }, 'What we mean by it'), does));
}

/* the column's own values, and the sentence in its section: what you
   would have to go and look up to answer the row */
function rdColEgCard(c) {
  const eg = (c.eg || []).slice(0, 3);
  return h('div', {},
    h('p', { class: 'rd-hov-t' }, c.head),
    c.why ? h('p', { class: 'rd-hov-c' }, c.why) : null,
    eg.length ? h('p', { class: 'rd-hov-x' },
      eg.map(x => String(x).length > 120 ? String(x).slice(0, 120) + '\u2026' : x).join(' \u00b7 '))
      : null);
}

function rdSentenceCard(sec, r) {
  return h('div', {},
    h('p', { class: 'rd-hov-t' }, sec.head),
    h('p', { class: 'rd-hov-x' }, r.text),
    r.why ? h('p', { class: 'rd-hov-c' }, r.why) : null);
}

function rdConceptsArtifact(file, cols, onSettle) {
  const id = 'rd-cols-' + file;
  ARTIFACTS[id] = {
    id, kind: 'concepts', ext: '',
    name: 'What each column is \u2014 ' + String(file).replace(/\.\w+$/, ''),
    sub: `${cols.length} columns`,
    file, cols, onSettle,
  };
  return id;
}

/* ── what the guide was read as, as a surface ────────────────────
   The same contract as the column artifact, for the same reason:
   everything after this inherits the reading, so the reading is
   shown whole and agreed before it is used.

   It differs in one way. A column either is or is not a rung. A
   sentence can be a rung, a rule for us, or nothing — and a section
   can be missing a rung entirely. So this surface says what it did
   not find as loudly as what it did, because a lawyer scanning for
   mistakes will not notice an absence unless it is written down.
------------------------------------------------------------------ */
function renderRules(a) {
  const el = h('div', { class: 'mp' });
  const KEYS = ['preferred', 'fallback', 'walkaway', 'process', 'skip'];

  const paint = () => {
    const secs = a.secs;
    el.replaceChildren();
    const rows = secs.flatMap(s => s.rows);
    const open = rows.filter(r => r.sure < .7 && r.role !== 'skip').length;
    const gaps = secs.reduce((n, s) => n + s.gaps.length, 0);

    el.append(h('div', { class: 'mp-head' },
      h('h2', { class: 'mp-t' }, 'What this guide says'),
      h('p', { class: 'mp-s' }, `${a.file} is written in prose, so the rungs are in the `
        + 'sentences rather than in columns. Here is where I have put each one. The '
        + 'underlined words are ours — hover one to see what we mean by it.')));

    if (open || gaps) {
      el.append(h('p', { class: 'mp-flag' },
        [open ? `${open} ${open === 1 ? 'sentence I am' : 'sentences I am'} not sure about` : null,
         gaps ? `${gaps} ${gaps === 1 ? 'rung' : 'rungs'} the guide never states` : null]
          .filter(Boolean).join(' · ')
        + '. Both are below, at the section they belong to.'));
    }

    for (const sec of secs) {
      el.append(h('p', { class: 'mp-sec' }, sec.head
        + (sec.front ? ' — read past' : '')));
      el.append(h('div', { class: 'mp-list' }, ...sec.rows.map((r) => {
        const pick = h('button', {
          class: 'mp-pick' + (r.role === 'skip' ? ' is-none' : ''), type: 'button',
          'aria-haspopup': 'menu',
          onclick: (e) => {
            e.stopPropagation();
            menu(e.currentTarget, KEYS.map(k => ({
              label: RD_COL_ROLES[k].label,
              hover: () => rdConceptCard(k, null),
              run: () => { r.role = k; r.sure = 1; r.fixed = true; paint(); },
            })));
          },
        }, h('span', { class: 'mp-con' }, RD_COL_ROLES[r.role].label),
          r.sure < .7 && r.role !== 'skip' ? h('span', { class: 'rd-map-two' }, 'unsure') : null,
          h('span', { class: 'caret', 'aria-hidden': 'true' }));
        rdHover(pick, () => rdConceptCard(r.role, null));
        return h('div', { class: 'rd-map-row mp-wide' + (r.role === 'skip' ? ' is-none' : '')
            + (r.fixed ? ' is-fixed' : '') },
          h('span', { class: 'rd-map-rung mp-sent' }, '“' + r.text + '”',
            r.sure < .7 && r.role !== 'skip' ? h('span', { class: 'mp-why' }, r.why) : null),
          h('span', { class: 'rd-map-arrow', 'aria-hidden': 'true' }, '→'),
          pick);
      })));
      /* the absences, in the place they are missing from */
      for (const g of sec.gaps) {
        el.append(h('p', { class: 'mp-gap' },
          h('span', { class: 'mp-gap-k' }, 'Nothing here about ' + RD_COL_ROLES[g].label.toLowerCase()),
          RD_GAP_SAYS[g]));
      }
    }

    const foot = h('div', { class: 'mp-foot' });
    const settle = (ok) => {
      foot.replaceChildren(h('span', { class: 'mp-done' },
        h('span', { class: 'rd-tick', 'aria-hidden': 'true',
          html: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" '
              + 'stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg>' }),
        ok ? 'Agreed' : 'Left for now'));
      a.settled = ok;
      a.onSettle?.(ok, secs);
    };
    if (a.settled != null) settle(a.settled);
    else {
      foot.append(
        h('span', { class: 'mp-note' }, 'Nothing is read against this playbook until it is agreed.'),
        h('button', { class: 'btn btn--ghost', type: 'button', onclick: () => settle(false) }, 'Leave it for now'),
        h('button', { class: 'btn btn--primary', type: 'button', onclick: () => settle(true) }, 'That is right'));
    }
    el.append(foot);
  };

  paint();
  return el;
}

function rdRulesArtifact(file, secs, onSettle) {
  const id = 'rd-rules-' + file;
  ARTIFACTS[id] = {
    id, kind: 'rules', ext: '',
    name: 'What this guide says — ' + String(file).replace(/\.\w+$/, ''),
    sub: `${secs.filter(s => !s.front).length} sections`,
    file, secs, onSettle,
  };
  return id;
}

/* ── the mapping, as something you open ──────────────────────────
   The setup questions are questions: one line, two answers, settled
   above the box. The mapping is not a question — it is fourteen
   pairings to read, and the one place a wrong reading is cheap to
   catch. Asking somebody to approve that in a tray card is asking
   them to approve it without looking.

   So it is published: an interface that opens beside the chat, with
   the approval inside it, where the thing being approved is actually
   in front of the person approving it.
------------------------------------------------------------------ */
/* ── the ladder, on hover ────────────────────────────────────────
   A rung's name is a label until you can see what it means. Reading
   "Limitation of liability → 9. Limitation of Liability" tells you
   the pairing and nothing about whether the pairing is any good —
   for that you need the three positions, and going to fetch them
   means leaving the screen you are checking.

   So they come to the pointer: the rung's ladder over a rung, and
   the clause's own opening words over a clause in the list, which is
   the same question asked the other way round.
------------------------------------------------------------------ */
let RD_HOVER = null;
let RD_HOVER_T = null;

function rdHoverShut() {
  clearTimeout(RD_HOVER_T);
  RD_HOVER?.remove();
  RD_HOVER = null;
}

/* ── a card you can reach ────────────────────────────────────────
   Most of these cards are read and nothing else, so they ignore
   the pointer and vanish the moment it leaves the word. A card
   with something to press cannot do either: it has to stay while
   you travel to it, and it has to take the click when you arrive.
   So a card whose build puts a button in it becomes sticky \u2014 and
   only that one, because a tooltip that waits around is a tooltip
   in the way.
------------------------------------------------------------------ */
function rdHover(el, build) {
  el.addEventListener('mouseenter', () => {
    clearTimeout(RD_HOVER_T);
    /* a beat before it appears, so running the pointer down a list
       does not strobe a card at every row */
    RD_HOVER_T = setTimeout(() => {
      rdHoverShut();
      const card = build();
      if (!card) return;
      RD_HOVER = h('div', { class: 'rd-hov' }, card);
      /* it has a control in it, so it waits and it listens */
      if (card.querySelector && card.querySelector('button')) {
        RD_HOVER.classList.add('rd-hov--act');
        RD_HOVER.addEventListener('mouseenter', () => clearTimeout(RD_HOVER_T));
        RD_HOVER.addEventListener('mouseleave', rdHoverShut);
      }
      document.body.append(RD_HOVER);
      const r = el.getBoundingClientRect();
      const w = RD_HOVER.offsetWidth, hh = RD_HOVER.offsetHeight;
      /* Under the thing you are pointing at. An earlier version put it
         beside the panel so it would not cover the other column, and
         what that bought in coverage it lost in sense: a card eight
         inches from the pointer reads as a different card. A tooltip
         belongs to its word. */
      /* inside a menu it goes beside the menu, not under the item.
         Under the item means on top of the next three items, which
         reads as a second popup nobody opened — and the thing you
         are choosing between is the list, so the list has to stay
         visible while you read about one of them. */
      const box = el.closest('.menu, .menu-sub');
      const br = box ? box.getBoundingClientRect() : null;
      let left = br ? br.right + 10 : r.left;
      if (br && left + w > innerWidth - 12) left = br.left - w - 10;
      if (left + w > innerWidth - 12) left = innerWidth - w - 12;
      if (left < 12) left = 12;
      /* below, unless there is no room below and there is above */
      /* beside a menu it lines up with the item; under anything else
         it sits below the word */
      let top = br ? r.top - 6 : r.bottom + 8;
      if (!br && top + hh > innerHeight - 12 && r.top - 8 - hh > 12) top = r.top - 8 - hh;
      if (top + hh > innerHeight - 12) top = Math.max(12, innerHeight - hh - 12);
      RD_HOVER.style.left = Math.round(left) + 'px';
      RD_HOVER.style.top = Math.round(top) + 'px';
    }, 260);
  });
  /* a beat before it goes, so the pointer can cross the gap into
     a card that has something to press */
  el.addEventListener('mouseleave', () => {
    clearTimeout(RD_HOVER_T);
    if (!RD_HOVER?.classList.contains('rd-hov--act')) return rdHoverShut();
    RD_HOVER_T = setTimeout(rdHoverShut, 320);
  });
  return el;
}

/* What the playbook actually says at this rung — as the playbook
   itself says it. The first version invented its own labels ("We open
   at", "We can accept") and its own order, which made the hover a
   paraphrase of a page that already exists. A rung has one
   presentation in this product: Starting Position, Not acceptable,
   Fallback, with the playbook's own marks, in the playbook's own
   order. Anything else is a second vocabulary for one idea. */
function rdRungCard(pbId, topic) {
  const pb = rdLadderById(pbId);
  const r = pb?.clauses.find(c => c.topic === topic);
  if (!r) return null;
  const POS = typeof PBV_POS !== 'undefined' ? PBV_POS : {
    preferred: { label: 'Starting Position' },
    walkaway: { label: 'Not acceptable' },
    fallback: { label: 'Fallback' },
  };
  const mark = (k) => (typeof PBV_MARK !== 'undefined' && PBV_MARK[k])
    ? h('span', { class: 'pbv-mark', 'data-k': k, html: PBV_MARK[k] }) : null;
  const card = (k, text) => text
    ? h('div', { class: 'rd-hov-p' },
        h('span', { class: 'rd-hov-h' }, mark(k), POS[k].label),
        h('span', { class: 'rd-hov-v' }, text))
    : null;
  /* the playbook's order, not the ladder's: Position, Not acceptable,
     then the fallbacks */
  /* "what we mean by this" first and labelled, because that is the
     half a lawyer has never seen; the positions follow */
  return h('div', {},
    h('p', { class: 'rd-hov-t' }, r.topic),
    r.covers ? h('p', { class: 'rd-hov-c' },
      h('span', { class: 'rd-hov-k' }, 'What we mean by it'), r.covers) : null,
    card('preferred', r.preferred),
    card('walkaway', r.walkaway),
    card('fallback', r.fallback),
    /* a rung the guide never writes is a fact about the guide, and
       the hover is where somebody looking at that rung will be */
    r.fromFile && !(r.preferred && r.fallback && r.walkaway)
      ? h('p', { class: 'rd-hov-c rd-hov-gap' },
          'The file says nothing about '
          + ['preferred', 'fallback', 'walkaway'].filter(k => !r[k])
              .map(k => RD_COL_ROLES[k].label.toLowerCase()).join(' or ')
          + ' here.')
      : null,
    (r.process || []).length
      ? h('p', { class: 'rd-hov-c rd-hov-gap' },
          h('span', { class: 'rd-hov-k' }, 'A rule for us'), r.process.join(' '))
      : null);
}

/* what the document actually says at this clause */
function rdClauseCard(c) {
  if (!c) return null;
  const t = String(c.text || '').trim();
  return h('div', {},
    h('p', { class: 'rd-hov-t' }, c.heading || 'Clause ' + c.n),
    h('p', { class: 'rd-hov-x' }, t.length > 420 ? t.slice(0, 420) + '\u2026' : (t || 'No text.')));
}

function renderMapping(a) {
  const el = h('div', { class: 'mp' });
  /* one document or several: the same surface either way. A batch
     that skipped this would be asking for approval of the pairing of
     ladders to documents and never of the pairing that the work is
     actually built on. */
  const groups = a.groups || [{ doc: a.doc, pbId: a.pbId, pbName: a.pbName,
    F: a.F, fromFile: a.fromFile, fix: a.fix }];
  const many = groups.length > 1;
  /* One document against three ladders is also “many”, and naming its
     tabs after the document would print the same name three times.
     What differs between the groups is what the tab is for: the
     document when there are several, the ladder when there is one
     document read several ways. */
  const oneDoc = many && new Set(groups.map(g => g.doc)).size === 1;
  const tabName = (g) => oneDoc ? g.pbName : String(g.doc).replace(/\.\w+$/, '');

  const paint = () => {
    el.replaceChildren();
    const Ms = groups.map(g => rdMapping(g.F, { id: g.pbId, name: g.pbName }, g.fix));

    /* For one document the subtitle said what the title, the flag
       line and the rows underneath all say again — "against the SaaS
       playbook" is in the readback, and "any of them can be changed"
       is what a dropdown is for. Explaining a list above the list is
       how a surface stops being read. The tabs still get a line,
       because a tab you have not opened is the one thing the page
       does not show you. */
    el.append(h('div', { class: 'mp-head' },
      h('h2', { class: 'mp-t' }, many ? 'How I have read them' : 'How I have read it'),
      !many ? null : h('p', { class: 'mp-s' }, many
        ? (oneDoc
            ? `${groups[0].doc} against ${groups.length} playbooks — one tab each, because `
              + 'each playbook asks a different question of the same text. The line below '
              + 'counts everything worth a look across all of them.'
            : `${groups.length} documents, each against its own playbook — one tab each. `
              + 'The line below counts everything worth a look across all of them, and each '
              + 'tab carries its own, so nothing hides behind a tab you did not open.')
        : groups[0].fromFile
          ? `${groups[0].doc} against the positions I read out of \u201c${groups[0].fromFile}\u201d. `
            + 'Where the file and the agreement use different names for the same clause I '
            + 'have paired them on meaning and said so. Any of these can be changed.'
          : `${groups[0].doc} against the ${groups[0].pbName} playbook. `
            + 'Everything after this is built on these pairings, and any of them can be changed.')));

    /* the trouble, counted across everything on the page: a batch
       whose warnings are buried one per section is a batch nobody
       reads to the bottom of */
    const none = Ms.reduce((n, M) => n + M.none, 0);
    const twice = Ms.reduce((n, M) => n + M.many, 0);
    const spare = Ms.reduce((n, M) => n + M.spare.length, 0);
    const near = Ms.reduce((n, M) => n + M.pairs.filter(p => p.near).length, 0);
    if (none || twice || spare || near) {
      const bits = [];
      if (none) bits.push(`${none} with nothing against ${none === 1 ? 'it' : 'them'}`);
      if (twice) bits.push(`${twice} answered by more than one clause`);
      if (spare) bits.push(`${spare} ${spare === 1 ? 'clause' : 'clauses'} with no rung`);
      if (near) bits.push(`${near} paired on meaning, not on ${near === 1 ? 'its' : 'their'} name`);
      el.append(h('p', { class: 'mp-flag' }, 'Worth a look: ' + bits.join(' \u00b7 ')));
    }

    /* ── one document at a time, in one artifact ──────────────
       Three documents end to end is a page you scroll rather than a
       thing you check: by the third section nobody remembers which
       agreement they are looking at, and a rung with nothing against
       it slides past between two documents that were fine.

       So the batch keeps its one surface and one approval, and the
       documents are tabs on it. What stops a tab nobody opened from
       hiding something is the line above: it counts the trouble
       across all of them, and each tab carries its own count. */
    if (many) {
      const bar = h('div', { class: 'mp-tabs', role: 'tablist' });
      groups.forEach((g, gi) => {
        const M = Ms[gi];
        const n = M.none + M.many + M.spare.length;
        bar.append(h('button', {
          class: 'mp-tab' + (gi === (a.tab || 0) ? ' on' : ''), type: 'button', role: 'tab',
          'aria-selected': gi === (a.tab || 0) ? 'true' : 'false',
          onclick: () => { a.tab = gi; paint(); },
        }, h('span', { class: 'mp-tab-n' }, tabName(g)),
          n ? h('span', { class: 'mp-tab-c' }, String(n)) : null));
      });
      el.append(bar);
    }

    groups.forEach((g, gi) => {
      if (many && gi !== (a.tab || 0)) return;
      const M = Ms[gi];
      const A = g.F?.A;
      const all = (A?.clauses || []).map(c => ({ n: c.n, label: c.heading || 'Clause ' + c.n }));

      /* the tab already says which document this is, so the line
         under it says the only other thing you need and would
         otherwise have to remember: which ladder it is being read
         against */
      if (many) {
        el.append(h('div', { class: 'mp-doc' },
          h('span', { class: 'mp-doc-x' }, oneDoc ? 'In' : 'Read against'),
          oneDoc
            ? h('span', { class: 'mp-doc-n' }, String(g.doc).replace(/\.\w+$/, ''))
            : rdHover(h('span', { class: 'mp-doc-pb' }, g.pbName),
                () => rdPbCard(rdLadderById(g.pbId)))));
      }

      el.append(h('p', { class: 'mp-sec' }, g.fromFile
        ? 'What the file asks for' : 'The playbook\u2019s positions'));
      el.append(h('div', { class: 'mp-list' }, ...M.pairs.map(pr => {
        /* the clause is a control, not a label: the agent's reading is a
           proposal, and the person who knows the document should be able
           to say otherwise without going anywhere */
        const pick = h('button', {
          class: 'mp-pick' + (pr.clauses.length ? '' : ' is-none'), type: 'button',
          'aria-haspopup': 'menu',
          onclick: (e) => {
            e.stopPropagation();
            menu(e.currentTarget, [
              { label: 'Nothing in the document', run: () => { g.fix[pr.topic] = []; paint(); } },
              { rule: true },
              ...all.map(c => ({
                label: c.label,
                /* the heading is rarely enough to pick by: two clauses
                   can both be called General */
                hover: () => rdClauseCard((A?.clauses || []).find(x => x.n === c.n)),
                run: () => { g.fix[pr.topic] = [c.n]; paint(); },
              })),
            ]);
          },
        },
          pr.clauses.length
            ? pr.clauses.map(c => c.heading || 'clause ' + c.n).join(' \u00b7 ')
            : 'nothing in the document',
          pr.clauses.length > 1 ? h('span', { class: 'rd-map-two' }, 'two clauses') : null,
          pr.near && !g.fix[pr.topic]
            ? h('span', { class: 'rd-map-near' }, 'read as the same clause') : null,
          h('span', { class: 'caret', 'aria-hidden': 'true' }));
        return h('div', { class: 'rd-map-row' + (pr.clauses.length ? '' : ' is-none')
            + (g.fix[pr.topic] ? ' is-fixed' : '') },
          rdHover(h('span', { class: 'rd-map-rung has-hov' }, pr.topic),
            () => rdRungCard(g.pbId, pr.topic)),
          h('span', { class: 'rd-map-arrow', 'aria-hidden': 'true' }, '\u2192'),
          pick);
      })));

      if (M.spare.length) {
        el.append(h('p', { class: 'mp-sec' }, 'In the document, with no position against it'));
        el.append(h('div', { class: 'mp-list' }, ...M.spare.map(c =>
          h('div', { class: 'rd-map-row is-spare' },
            h('span', { class: 'rd-map-rung' }, c.heading || 'clause ' + c.n),
            h('span', { class: 'rd-map-arrow', 'aria-hidden': 'true' }, '\u2192'),
            h('span', { class: 'rd-map-cl' },
              g.fromFile ? 'the file has no view' : 'the playbook has no view')))));
      }
    });

    const foot = h('div', { class: 'mp-foot' });
    const settle = (ok) => {
      foot.replaceChildren(h('span', { class: 'mp-done' },
        h('span', { class: 'rd-tick', 'aria-hidden': 'true',
          html: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" '
              + 'stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg>' }),
        ok ? 'Approved' : 'Left for now'));
      a.settled = ok;
      a.onSettle?.(ok, many ? groups.map(g => g.fix) : groups[0].fix);
    };
    if (a.settled != null) settle(a.settled);
    else {
      const fixed = groups.reduce((n, g) => n + Object.keys(g.fix).length, 0);
      foot.append(
        h('span', { class: 'mp-note' },
          (many ? `All ${groups.length} ${oneDoc ? 'playbooks' : 'documents'}. ` : '')
          + (fixed
            ? `${fixed} pairing${fixed === 1 ? '' : 's'} changed. Nothing is drafted until this is agreed.`
            : 'Nothing is drafted until this is agreed.')),
        h('button', { class: 'btn btn--ghost', type: 'button', onclick: () => settle(false) }, 'Leave it for now'),
        h('button', { class: 'btn btn--primary', type: 'button', onclick: () => settle(true) }, 'That looks right'));
    }
    el.append(foot);
  };

  paint();
  return el;
}

/* every document's reading on one page, when the batch is being
   checked in one pass */
function rdMappingBatch(items, onSettle) {
  const id = 'rd-map-all-' + items.length + '-' + items.map(i => i.pb.id).join('+');
  ARTIFACTS[id] = {
    id, kind: 'mapping', ext: '',
    name: new Set(items.map(i => i.doc)).size === 1
      ? `How I have read ${String(items[0].doc).replace(/\.\w+$/, '')}`
      : `How I have read ${items.length} documents`,
    sub: `${new Set(items.map(i => i.doc)).size} documents \u00b7 `
      + `${new Set(items.map(i => i.pb.id)).size} playbooks`,
    groups: items.map(it => ({
      doc: it.doc, pbId: it.pb.id, pbName: it.pb.name, F: it.F,
      fromFile: it.pb.builtFrom ? it.pb.file : null, fix: {},
    })),
    onSettle,
  };
  return id;
}

function rdMappingArtifact(doc, pb, F, onSettle) {
  const id = 'rd-map-' + (F?.A?.id || 'x') + '-' + pb.id;
  ARTIFACTS[id] = {
    id, kind: 'mapping', ext: '',
    name: 'How I have read ' + String(doc).replace(/\.\w+$/, ''),
    sub: `${pb.name} \u00b7 ${(F?.A?.clauses || []).length} clauses`,
    doc, pbName: pb.name, pbId: pb.id,
    /* a ladder read out of a guide is described as that, because
       "against the Negotiation guidelines playbook" is a sentence
       about something that does not exist */
    fromFile: pb.builtFrom ? pb.file : null,
    F,
    fix: {},            // topic -> [clause n], whatever the person corrected
    onSettle,
  };
  return id;
}

/* ── the turn ─────────────────────────────────────────────────── */
/* ── what it read out of the file ────────────────────────────────
   Shown before it is used, and agreed, for the same reason the clause
   mapping is: a ladder read wrong is inherited by every clause after
   it, and it is cheap to check now and expensive to discover later.

   Each rung carries its own hover, the same one the playbook page and
   the mapping use, so "nine positions" can be read rather than
   counted.
------------------------------------------------------------------ */
/* ── the guide, read and asked about ─────────────────────────────
   Two questions earn their place before the surface opens, and only
   two: a hedge, where the sentence genuinely does not say which rung
   it is, and a condition, where the answer is a fact about this deal
   rather than about the guide. Everything else is shown in the
   surface, where it can be changed in one tap.

   Asking about the clear sentences would teach the lawyer that the
   questions are not worth reading — and then the hedge, the one that
   mattered, gets the same glance as the rest.
------------------------------------------------------------------ */
function rdShowRules(ask, then) {
  const pb = ask.pb;
  pb.secs = pb.secs || rdInferRules(pb.file);

  const all = pb.secs.flatMap(sec => sec.rows.map(r => ({ r, sec })));
  const doubts = all.filter(({ r }) => !r.known && (r.hedged || r.cond)).slice(0, 2);

  const askOne = (n) => {
    const d = doubts[n];
    if (!d) return show();
    const { r, sec } = d;
    const short = r.text.length > 150 ? r.text.slice(0, 150) + '…' : r.text;

    if (r.cond) {
      /* not a question about the guide — a question about this deal */
      rdPick({
        step: n + 1, of: doubts.length,
        title: `Which half of “${sec.head}” applies here?`,
        body: `The guide says: “${short}” It is two playbooks, and which one `
          + 'you are on is a fact about this counterparty, not about the guide.',
        options: [
          { label: 'The stricter half', note: 'Read the condition as met — the fuller requirement is our position.' },
          { label: 'The other half', note: 'Read the condition as not met — the lighter terms are enough.' },
          { label: 'I do not know yet', note: 'Mark the clause and say why, rather than pushing either way.' },
        ],
        note: (i) => ['Reading the stricter half.', 'Reading the lighter half.',
          'Left open — the clause will be flagged, not redlined.'][i],
        onPick: (i) => {
          r.role = i === 2 ? 'skip' : 'preferred';
          r.sure = 1; r.cond = false;
          r.why = ['Condition read as met.', 'Condition read as not met.',
            'Left open at your direction.'][i];
          askOne(n + 1);
        },
      });
      return;
    }

    rdPick({
      title: `“${sec.head}” — is that where we open, or the most we will take?`,
      body: `The guide says: “${short}” The hedge leaves it open, and the two `
        + 'readings produce different redlines: one pushes for it, the other accepts it.',
      options: [
        { label: RD_COL_ROLES.preferred.label, note: 'We push for it, and mark anything short of it.' },
        { label: RD_COL_ROLES.fallback.label, note: 'We take it if offered, and only push when you ask for our position.' },
      ],
      note: (i) => i === 0 ? 'Read as where we open.' : 'Read as the most we concede.',
      onPick: (i) => {
        r.role = i === 0 ? 'preferred' : 'fallback';
        r.sure = 1; r.hedged = false;
        r.why = 'You settled the hedge.';
        askOne(n + 1);
      },
    });
  };

  function show() {
    /* the gaps are recomputed: a question just answered may have
       filled one, and a gap that is no longer there should not be
       announced */
    for (const sec of pb.secs) {
      if (sec.front) continue;
      const held = new Set(sec.rows.filter(r => r.sure >= .5).map(r => r.role));
      sec.gaps = ['preferred', 'fallback', 'walkaway'].filter(k => !held.has(k));
    }
    rdRememberRules(pb.file, pb.secs);
    /* ── a sentence, asked ──────────────────────────────────────
       The same move as the columns: the sentences the reading is
       sure of are the work, and the ones it is not are questions \u2014
       one at a time, with the rungs as the answers. */
    const KEYS = ['preferred', 'fallback', 'walkaway', 'process', 'skip'];
    const open = [];
    for (const sec of pb.secs) {
      if (sec.front) continue;
      for (const r of sec.rows) if (r.sure < .7) open.push({ sec, r });
    }
    const askOne2 = (n) => {
      const it = open[n];
      if (!it) return settle();
      const t = it.r.text;
      rdPick({
        step: n + 1, of: open.length,
        title: `\u201c${it.sec.head}\u201d \u2014 what is this sentence?`,
        body: `\u201c${t.length > 180 ? t.slice(0, 180) + '\u2026' : t}\u201d `
          + (it.r.why || 'The sentence leaves it open, and the readings produce different '
            + 'redlines.'),
        options: KEYS.map(k => ({ label: RD_COL_ROLES[k].label, note: RD_COL_ROLES[k].note })),
        onPick: (i) => { it.r.role = KEYS[i]; it.r.sure = 1; askOne2(n + 1); },
      });
    };
    function settle() {
      for (const sec of pb.secs) {
        if (sec.front) continue;
        const held = new Set(sec.rows.filter(r => r.sure >= .5).map(r => r.role));
        sec.gaps = ['preferred', 'fallback', 'walkaway'].filter(k => !held.has(k));
      }
      rdRememberRules(pb.file, pb.secs);
      const SAY = { preferred: 'starting position', fallback: 'fallback', walkaway: 'red line' };
      const gaps = pb.secs.filter(sec => !sec.front && (sec.gaps || []).length)
        .map(sec => `${sec.head} \u2014 no ${sec.gaps.map(k => SAY[k] || k).join(', no ')}`);
      const n = pb.secs.filter(s2 => !s2.front).reduce((k, s2) => k + s2.rows.length, 0);
      const m = { role: 'bot', steps: [], thinking: false,
        text: `Read ${n} sentences out of \u201c${pb.file}\u201d as positions.`
          + (gaps.length ? ` What it never says: ${gaps.join('; ')}. Silence about a `
            + 'fallback is not permission to concede, so nothing is drafted to one.' : '') };
      thread.messages.push(m);
      if (typeof renderBot === 'function') renderBot(m);
      paintThread();
      pb.clauses = rdClausesFromRules(pb.secs);
      pb.builtFrom = 'prose';
      rdKeepAdhoc(pb);
      then();
    }
    askOne2(0);
  }

  askOne(0);
}

function rdShowLadder(ask, then) {
  const pb = ask.pb;
  /* a guide in prose is a different reading problem, so it has its
     own one */
  if (pb.kind === 'prose') return rdShowRules(ask, then);
  pb.cols = pb.cols || rdInferColumns(pb.file);

  /* Only the ones it could not place. A question about "Clause" is a
     question that teaches people the questions are not worth
     reading, and the next one — the one that mattered — gets the
     same treatment. */
  /* the unsure ones are asked inside show(), with the ones that are
     not one of our concepts \u2014 one queue, one kind of question */
  const unsure = [];

  const askCol = (n) => {
    const c = unsure[n];
    if (!c) return show();
    const eg = (c.eg || [])[0];
    rdPick({
      title: `What is the \u201c${c.head}\u201d column?`,
      body: c.why + (eg ? ` One of its values: \u201c${eg}\u201d.` : ''),
      options: ['preferred', 'fallback', 'walkaway', 'covers', 'skip']
        .map(k => ({ label: RD_COL_ROLES[k].label, note: RD_COL_ROLES[k].note, k })),
      note: (i) => {
        const k = ['preferred', 'fallback', 'walkaway', 'covers', 'skip'][i];
        return `\u201c${c.head}\u201d is ${RD_COL_ROLES[k].label.toLowerCase()}.`;
      },
      onPick: (i) => {
        c.role = ['preferred', 'fallback', 'walkaway', 'covers', 'skip'][i];
        c.sure = 1;
        askCol(n + 1);
      },
    });
  };

  /* ── what a column is, asked ────────────────────────────────
     Every column the reading cannot place, and every column that is
     not one of the four things a playbook holds, is one question
     with the answers as the four. A list of fourteen rows to tick
     was a form about a spreadsheet standing between a lawyer and
     their agreement; what was ever in doubt is two of them. */
  const OURS = ['topic', 'preferred', 'fallback', 'walkaway'];
  const KEYS = [...OURS, 'skip'];
  const beyond = (c) => !OURS.includes(c.role);

  function show() {
    rdRememberLadder(pb.file, pb.cols);
    const open = pb.cols.filter(c => c.sure < .7 || beyond(c));
    const askOne = (n) => {
      const c = open[n];
      if (!c) return settle();
      const eg = (c.eg || [])[0];
      rdPick({
        step: n + 1, of: open.length,
        title: `What is the \u201c${c.head}\u201d column?`,
        body: (beyond(c)
          ? 'It is not one of the four things a playbook holds, so I would read past it \u2014 '
            + 'which is a decision about what the playbook contains.'
          : (c.why || 'I have guessed this one from its heading and its values.'))
          + (eg ? ` One of its values: \u201c${eg}\u201d.` : ''),
        options: KEYS.map(k => ({ label: RD_COL_ROLES[k].label, note: RD_COL_ROLES[k].note })),
        onPick: (i) => { c.role = KEYS[i]; c.sure = 1; askOne(n + 1); },
      });
    };
    function settle() {
      rdRememberLadder(pb.file, pb.cols);
      const m = { role: 'bot', steps: [], thinking: false,
        text: `Reading \u201c${pb.file}\u201d as: `
          + pb.cols.filter(c => OURS.includes(c.role))
            .map(c => `${c.head} is ${RD_COL_ROLES[c.role].label.toLowerCase()}`).join(', ')
          + (pb.cols.some(c => c.role === 'skip')
            ? `. Reading past ${pb.cols.filter(c => c.role === 'skip')
                .map(c => c.head).join(' and ')}.` : '.') };
      thread.messages.push(m);
      if (typeof renderBot === 'function') renderBot(m);
      paintThread();
      const built = rdClausesFromCols(pb.file, pb.cols);
      if (built.length) { pb.clauses = built; pb.builtFrom = 'sheet'; rdKeepAdhoc(pb); }
      then();
    }
    askOne(0);
  }

  askCol(0);
}

function rdGather(prompt, ask) {
  const rows = (typeof RP_ROWS !== 'undefined' ? RP_ROWS : []);

  /* a file that could be either: asked first, because the answer
     decides what everything after it is about */
  const askWhich = (then) => {
    const name = (ask.maybe || [])[0];
    if (!name) return then();
    rdPick({
      title: `Is \u201c${name}\u201d the playbook or the document?`,
      body: 'The name could mean either, and reading a playbook as a contract '
        + '\u2014 or the other way round \u2014 spoils everything after it.',
      options: [
        { label: 'The playbook', note: 'A playbook: where we start, what we will take, what we will not sign.' },
        { label: 'The document', note: 'An agreement to be marked up.' },
      ],
      note: (i) => i === 0 ? `\u201c${name}\u201d read as the playbook.` : `\u201c${name}\u201d read as the document.`,
      onPick: (i) => {
        if (i === 0) ask.pb = rdReadLadder(name);
        else { ask.doc = ask.doc || name; ask.docs = [name, ...(ask.docs || [])]; }
        ask.maybe = [];
        then();
      },
    });
  };

  const askDoc = (then) => {
    if (ask.doc) return then();
    /* the repository, newest first, and the way to anything else */
    const recent = rows.slice(0, 5);
    rdPick({
      title: 'Which document should I mark up?',
      body: 'From the repository, most recently filed first — or add one with + and ask again.',
      options: recent.map(r => ({ label: r[1], note: `${r[4]} · ${r[3]}` })),
      note: (i) => `Marking up ${recent[i][1]}.`,
      onPick: (i) => { ask.doc = recent[i][1]; ask.docs = [ask.doc]; then(); },
    });
  };

  const askPb = (then) => {
    if (ask.pb) return then();
    const all = rdPlaybooks();
    /* once the document is known it can suggest, rather than listing
       four playbooks and leaving the reading to the person */
    const guess = (() => {
      const rev = rdReviewFor(ask.doc, { id: '' });
      const A = (typeof JV_REVIEWS !== 'undefined' && JV_REVIEWS[rev.id]) || null;
      return all.find(b => b.id === A?.classification?.id);
    })();
    const order = guess ? [guess, ...all.filter(b => b.id !== guess.id)] : all;
    rdPick({
      title: 'Which playbook should I read it against?',
      body: guess
        ? `It reads like ${/^[aeiou]/i.test(guess.name) ? 'an' : 'a'} “${guess.name}”, so that is first.`
        : 'One of yours.',
      options: order.map((b, i) => ({
        label: b.name,
        note: i === 0 && guess ? 'What the document looks like' : (b.description || '').slice(0, 90),
      })),
      note: (i) => `Against the ${order[i].name} playbook.`,
      onPick: (i) => { ask.pb = order[i]; then(); },
    });
  };

  /* and when the ladder came out of a file, what was read out of it
     is shown before it is used on anything */
  askWhich(() => askDoc(() => askPb(() => {
    rdTurn(prompt, { ...ask, needs: false });
  })));
}

/* The working-out, shown while it happens. One message that grows a
   line at a time and then settles into the answer — used by the
   single-document journey and by the batch, so they move the same
   way. */
function rdSteps(list, done, back) {
  const m = { role: 'bot', steps: [], text: '', thinking: true };
  if (back) { m.back = back; back.used = true; }
  thread.messages.push(m); paintThread();
  /* ── how long a step takes is part of what it says ──────────
     One beat for every step reads as a progress bar wearing a list:
     nothing in it is true of the work. A step carries its own dwell
     where the writer knew it (`ms`), and otherwise it is taken from
     what the step came back with — reading nine rows out of a
     spreadsheet is not the same length of job as a line of reasoning.
     Somebody who does not want to be animated at gets all of it at
     once instead. */
  const RM = matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const dwell = (s) => RM ? 0
    : s.ms || (s.rows?.length ? Math.min(1300, 820 + s.rows.length * 90) : 860);
  let t = RM ? 0 : 380;
  list.forEach((step, i) => {
    setTimeout(() => { m.steps.push({ ...step, rows: [], running: true }); renderBot(m); }, t);
    t += dwell(step);
    setTimeout(() => { Object.assign(m.steps[i], step, { running: false }); renderBot(m); }, t);
    t += RM ? 0 : 260;
  });
  setTimeout(() => { m.thinking = false; renderBot(m); done(m); }, t + (RM ? 0 : 260));
}

/* ── several documents, several playbooks ────────────────────────
   Every case in the brief is N documents x M playbooks, and the only
   thing that changes between them is how the two sides pair up:

     N x 1   one ladder over everything. No question worth asking.
     1 x N   one redline per playbook (D2) — a decision, not a guess,
             so it is stated rather than asked.
     N x M   the pairing is the whole question, and getting it wrong
             means three confident redlines about the wrong things.

   Only the third earns a surface, and it is the same contract as the
   other two readings: proposed, with the reason in words, changeable,
   and agreed before anything is drafted.

   What a batch must not become is the single-document journey run
   three times. Three documents means three sets of clarifying cards,
   and nobody answers fifteen questions to get four redlines. The
   questions that are about the negotiation rather than the document
   — whose paper, which position to draft to — are asked once and
   applied to all of them. Anything a single document could not settle
   on its own is reported in that document's own line instead of
   stopping the batch.
------------------------------------------------------------------ */
/* What kind of paper this is, read from its name. A name is weak
   evidence and the skill says so: this raises candidates, it never
   settles one. Where two candidates are close the row is unsure, and
   unsure means asked rather than resolved by the higher number. */
const RD_KINDS = [
  [/\bdpa\b|data processing|data protection addendum|privacy addendum/i, 'dpa',
    'it is a data processing addendum'],
  [/\bnda\b|non-?disclosure|confidentiality agreement/i, 'nda',
    'it is a non-disclosure agreement'],
  [/\bsow\b|statement of work|implementation|professional services/i, 'services',
    'it reads as a statement of work'],
  [/supplier|vendor|reseller|purchase (order|agreement)/i, 'supplier',
    'it is on a supplier’s paper, so we are the buyer'],
  [/\bmsa\b|master service|master subscription|subscription agreement/i, 'saas',
    'it is a master agreement for our hosted software'],
];
/* ── and the one that is not ours to mark up ─────────────────────
   A folder holds what a folder holds. Three things in it are not
   documents to redline however well they match a ladder, and each
   is wrong in its own way:

     \u00b7 not an agreement at all \u2014 an invoice, a deck, board minutes
     \u00b7 an agreement between two other parties, where we are not a
       party and have no standing to propose anything
     \u00b7 one that is already signed, where a change is a variation and
       a conversation, not a redline

   The expensive failure here is the confident one: a signed MSA
   marked up as though it were a draft looks exactly like work.
   Named and left out, with the reason, and the person can put it
   back in with one tap.
------------------------------------------------------------------ */
const RD_NOT_OURS = [
  [/\b(invoice|purchase order|\bpo\b|receipt|statement of account)\b/i,
    'an invoice rather than an agreement'],
  [/\.(pptx?|key)$|\b(deck|presentation|board pack|minutes|agenda)\b/i,
    'a deck rather than an agreement'],
  [/\b(signed|executed|countersigned|fully.signed)\b/i,
    'already signed \u2014 a change to it is a variation, not a redline'],
  [/\u2194|\bbetween\b.*\band\b.*\bagreement\b/i,
    'an agreement between two other parties \u2014 we are not on it'],
];
function rdNotOurs(doc) {
  const n = String(doc || '');
  for (const [re, why] of RD_NOT_OURS) if (re.test(n)) return why;
  return null;
}

function rdKindOf(doc) {
  const n = String(doc || '');
  return RD_KINDS.filter(([re]) => re.test(n))
    .map(([, id, why]) => ({ id, why }));
}

/* ── what came in, and what can be done with it ──────────────────
   A folder, a zip, a photograph of a contract and a file nobody can
   open are four different problems, and the thing they have in
   common is that none of them is a reason to stop. The rule from the
   journey: say everything that cannot be done **once, together**,
   get on with everything that can, and never ask a question per
   file — five files that cannot be read is one message, not five.

   Three refusals are worth naming because they are policy, not
   mechanics:

     · A password is never asked for. A chat is the wrong place for
       one and a prototype is the wrong place to teach the habit. The
       file is named and handed back.
     · An archive is never run blind. What is inside it and how many
       is said first, because nobody means "mark up thirty contracts"
       by dropping one zip.
     · A scan does not end in a redline. Tracked changes cannot be
       put into a photograph honestly, so it ends in a memo that says
       what is wrong and what we would ask for — and offers the way
       to a real redline, which is a Word file.
------------------------------------------------------------------ */
const RD_ZIPS = {
  'Q4 counterparty pack.zip': [
    'Northwind Master Services Agreement.docx',
    'Vantage — Reseller Agreement.docx',
    'Apex Analytics Mutual NDA.docx',
    'Harbor Retail — DPA.docx',
    'Orion Logistics Master Services Agreement.docx',
    'Meridian — NDA (scan).pdf',
    /* what is in every real folder: things that are not ours to mark up */
    'Invoice 10482 — Northwind.pdf',
    'Vantage ↔ Lumen Reseller Agreement.docx',
    'Northwind MSA (signed 2024).pdf',
  ],
};
const rdZipOf = (n) => RD_ZIPS[n] || RD_ZIPS['Q4 counterparty pack.zip'];

const RD_LOCKED = /\(locked\)|password|protected|encrypted/i;
const RD_SCAN = /\(scan\)|scanned|photo|\.(jpe?g|png|tiff?|heic)$/i;
const RD_ARCHIVE = /\.(zip|rar|7z|tar|gz)$/i;
const RD_FOLDER = /\/$|\bfolder\b/i;

/* one pass over what was attached, with archives opened out */
function rdIntake(docs) {
  const out = { ready: [], scans: [], locked: [], packs: [] };
  const sort = (n, from) => {
    if (RD_LOCKED.test(n)) out.locked.push({ n, from });
    else if (RD_SCAN.test(n)) out.scans.push({ n, from });
    else out.ready.push({ n, from });
  };
  for (const d of docs) {
    const n = String(d);
    if (RD_ARCHIVE.test(n) || RD_FOLDER.test(n)) {
      const inside = rdZipOf(n);
      out.packs.push({ n, inside });
      inside.forEach(x => sort(x, n));
      continue;
    }
    sort(n, null);
  }
  return out;
}

/* ── a memo, where a redline cannot honestly go ──────────────────
   The same findings, written as what is wrong rather than as marks
   in a text we are not certain we read correctly. It says its own
   confidence at the top, because a reader who does not know the
   source was a photograph will treat this like everything else.
------------------------------------------------------------------ */
function rdMemo(doc, pb, review, push, conf) {
  const A = (typeof JV_REVIEWS !== 'undefined' && JV_REVIEWS[review.id]) || null;
  const id = 'rd-memo-' + review.id + '-' + pb.id;
  if (typeof ARTIFACTS === 'undefined') return null;
  if (ARTIFACTS[id]) return id;
  const esc = (t) => String(t == null ? '' : t)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const F = rdFindings(review, push);
  const lad = (pb.clauses || []).reduce((m, c) => (m[c.topic] = c, m), {});

  const blocks = [
    { t: 'meta', v: `Read from a scan · ${Math.round((conf || .86) * 100)}% of the text came `
      + `through cleanly · against the ${esc(pb.name)} playbook` },
    { t: 'p', v: 'This is a memo rather than a redline. Tracked changes cannot be put into a '
      + 'photograph honestly, so what follows is what is wrong and what we would ask for. '
      + 'Send a Word version of this agreement and I will mark it up properly.' },
  ];
  const say = (c, lead) => {
    const rung = lad[c.topic];
    blocks.push({ t: 'h2', v: esc(c.heading || 'Clause ' + c.n) });
    blocks.push({ t: 'p', v: esc(lead) });
    if (c.text) blocks.push({ t: 'p', v: '<del>' + esc(String(c.text).slice(0, 260)) + '</del>' });
    if (rung?.preferred) blocks.push({ t: 'p', v: '<ins>' + esc(rung.preferred) + '</ins>' });
  };
  for (const c of (F?.must || [])) say(c, 'Below where we open. We would ask for:');
  for (const c of (F?.could || [])) say(c, 'Within what we would accept, so nothing is asked — '
    + 'for the record, our position is:');
  if ((F?.must || []).length + (F?.could || []).length === 0) {
    blocks.push({ t: 'p', v: 'Nothing in what I could read sits below our position.' });
  }
  blocks.push({ t: 'h2', v: 'What I could not read' });
  blocks.push({ t: 'p', v: 'Anything the scan lost is not in this memo. Where a page came '
    + 'through badly the clause is missing from the list above rather than reported as fine.' });

  ARTIFACTS[id] = {
    id, kind: 'doc', ext: 'docx',
    name: String(doc).replace(/\.\w+$/, '') + ' — issues',
    sub: `Memo · ${pb.name}`,
    versions: [{ name: 'Memo', when: 'Just now', by: 'Clavia', blocks }],
  };
  return id;
}

/* ── when the person says which goes with which ──────────────────
   "Use the NDA playbook for Apex, the DPA for Harbor, and leave
   Orion for now" is not a vaguer version of attaching three files.
   It is the pairing, already decided, by the only party entitled to
   decide it — and an agent that reads it, proposes its own pairing
   anyway and asks for approval has not listened.

   So a direction is taken as given. Two things still happen, because
   neither of them second-guesses the instruction:

     · A document the direction never mentions is read as before
       and shown, since silence is not an instruction.
     · Where what you asked for is not what the document reads as,
       it is said once, in the row, and then done as you asked. A
       lawyer who meant it loses nothing; one who misread a filename
       catches it here.

   And the surface only opens when there is something to settle. If
   every document was named and nothing disagrees, approving your own
   sentence back to you is a click that buys nothing.
------------------------------------------------------------------ */
const rdEsc = (w) => String(w).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const rdNoWords = /\b(leave|skip|ignore|exclude|not|without|drop)\b/i;

function rdDirection(prompt, docs, pbs) {
  const txt = String(prompt || '');
  const out = {};
  if (!txt.trim()) return out;
  /* one clause of the sentence at a time: a direction is a list, and
     the thing that keeps "the DPA for Harbor" from claiming Apex is
     that they are in different clauses of it */
  const frags = txt.split(/[;,.]|\band\b|\bthen\b|\bwhile\b/i).filter(f => f.trim());
  const docWords = (d) => String(d).replace(/\.\w+$/, '')
    .split(/[\s—\-–/]+/).filter(w => w.length > 3);
  const pbWords = (b) => [b.id, ...String(b.name).split(/\s+/)].filter(w => w.length > 2);
  const has = (frag, words) => words.some(w => new RegExp('\\b' + rdEsc(w) + '\\b', 'i').test(frag));

  for (const frag of frags) {
    const doc = docs.find(d => has(frag, docWords(d)));
    if (!doc) continue;
    if (rdNoWords.test(frag)) { out[doc] = { pb: null, said: true, out: true }; continue; }
    const pb = pbs.find(b => has(frag, pbWords(b)));
    if (pb) out[doc] = { pb, said: true };
  }
  return out;
}

/* ── whose paper, per document ───────────────────────────────────
   Asked once for a batch, this is simply wrong. A folder holds
   their MSA, our NDA template come back marked up, and their DPA,
   and the answer differs for each of them. It is a fact about the
   document, not about the negotiation \u2014 which is why it belongs on
   the row with the document rather than in the questions that are
   asked once.

   And it is not decoration: on their draft a clause the ladder
   wants and the document lacks was never offered, and asking for it
   is an ask. On ours, the same gap is a clause they deleted, and
   putting it back is a restoration. Same finding, two different
   sentences, and a lawyer can tell which one you meant.
------------------------------------------------------------------ */
const RD_THEIRS = /their paper|their own|their draft|customer redline|counterparty|\(their/i;
const RD_OURS = /our (template|paper|form|standard)|\(ours\)|our draft|template/i;
function rdPaperOf(doc) {
  const n = String(doc || '');
  /* we made it here, so it is our paper and there is nothing to
     infer: the strongest evidence this product can have */
  if (rdArtifactOf(n)) {
    return { theirs: false, sure: 1,
      why: 'you made it in a chat here, so it is our own draft' };
  }
  if (RD_OURS.test(n)) {
    return { theirs: false, sure: .9,
      why: 'the name says it is our template, come back marked up' };
  }
  if (RD_THEIRS.test(n)) {
    return { theirs: true, sure: .9, why: 'the name says it arrived on their paper' };
  }
  /* most first drafts that reach legal are theirs, and saying so
     with its confidence is better than a coin toss worn as a fact */
  return { theirs: true, sure: .5, why: 'nothing in the name says \u2014 most first drafts are theirs' };
}

/* The proposal: one row per document, the playbook it reads as, and
   why — in the document's terms and the playbook's own description,
   never in the terms of how the guess was made. */
function rdPairUp(docs, pbs, dir) {
  const all = typeof rdPlaybooks === 'function' ? rdPlaybooks() : [];
  const idOf = (b) => b.standInFor?.id || b.id;
  return docs.map((doc) => {
    const cands = rdKindOf(doc);
    const told = dir && dir[doc];
    /* said before anything else, and not overridden by a reading:
       what a document is beats what it is about */
    const alien = !told && rdNotOurs(doc);
    if (alien) {
      return { doc, pb: null, sure: 1, alien: true, cands, paper: rdPaperOf(doc),
        why: `Left out: this is ${alien}. Pair it with a playbook here if I have that wrong.` };
    }
    if (told) {
      if (told.out) {
        return { doc, pb: null, sure: 1, said: true, cands, paper: rdPaperOf(doc),
          why: 'You asked me to leave this one out.' };
      }
      /* what it reads as, said only where it differs \u2014 and then done
         as asked. The direction is not a suggestion to weigh against
         the reading; the reading is a remark. */
      const reads = cands[0] && !cands.some(c => c.id === idOf(told.pb))
        ? all.find(b => b.id === cands[0].id) : null;
      return { doc, pb: told.pb, sure: 1, said: true, clash: !!reads, cands, paper: rdPaperOf(doc),
        why: reads
          ? `You paired it with ${told.pb.name}. It reads as ${reads.name.toLowerCase()}, `
            + 'so the two disagree \u2014 running it the way you asked.'
          : 'You said so in your message.' };
    }
    const mine = cands.map(c => ({ ...c, pb: pbs.find(b => idOf(b) === c.id) }))
      .filter(c => c.pb);
    if (!mine.length) {
      /* the honest answer is that none of them is for this, not the
         closest of the three */
      const near = all.find(b => cands.some(c => c.id === b.id));
      return { doc, pb: null, sure: 0, cands, paper: rdPaperOf(doc),
        why: near
          ? `None of the playbooks you attached is written for this. It reads as `
            + `${near.name.toLowerCase()}, which you have but did not attach.`
          /* there is a difference between not knowing what a document
             is and knowing exactly what it is and having no ladder for
             it. The second is a gap in the playbooks, not in the
             reading, and saying so is how it gets filled. */
          : cands.length
            ? `I read it as ${cands[0].why.replace(/^it (is|reads as) /, '')}, `
              + 'and there is no playbook for that \u2014 attached or otherwise.'
            : 'None of the playbooks you attached is written for this, and I cannot tell '
              + 'from the name what it is.' };
    }
    if (mine.length > 1) {
      return { doc, pb: mine[0].pb, sure: .5, cands, paper: rdPaperOf(doc),
        why: `The name reads two ways: ${mine.map(c => c.pb.name.toLowerCase()).join(' and ')}. `
          + 'They produce different redlines, so this one is yours to settle.' };
    }
    const c = mine[0];
    /* the reason is about the document. What the playbook is for is
       one hover away, and saying both in one line produces "it is a
       data processing addendum, and Data processing addendum is the
       ladder for that", which reads as a machine agreeing with
       itself. */
    return { doc, pb: c.pb, sure: .9, cands, paper: rdPaperOf(doc),
      why: `Because ${c.why}.` };
  });
}

/* ── the pairing, as something you read ──────────────────────────
   One row per document. The playbook is a control, because the
   person who recognised these files knows better than the name does.
------------------------------------------------------------------ */
function renderPairs(a) {
  const el = h('div', { class: 'mp' });
  const all = typeof rdPlaybooks === 'function' ? rdPlaybooks() : [];

  const paint = () => {
    const rows = a.rows;
    const open = rows.filter(r => r.sure < .7).length;
    /* a document left out because it is not ours is not also a
       document we have no playbook for: counting it twice makes the
       line read as six problems where there are three */
    const out = rows.filter(r => !r.pb && !r.alien).length;
    el.replaceChildren();

    el.append(h('div', { class: 'mp-head' },
      h('h2', { class: 'mp-t' }, 'Which playbook for which document'),
      h('p', { class: 'mp-s' }, `${rows.length} documents and ${a.pbs.length} playbooks. `
        + 'One redline per document, against the playbook on its row. Hover a playbook to '
        + 'see what it is written for; change any of them before this runs.')));

    const said = rows.filter(r => r.said).length;
    const clash = rows.filter(r => r.clash).length;
    if (open || out || clash) {
      el.append(h('p', { class: 'mp-flag' },
        [said ? `${said} taken from your message` : null,
         clash ? `${clash} where your pairing and the document disagree` : null,
         open ? `${open} I am not sure about` : null,
         (() => { const al = rows.filter(r => r.alien).length;
           return al ? `${al} left out as not ours to mark up` : null; })(),
         out ? `${out} with no playbook attached that fits` : null]
          .filter(Boolean).join(' · ')
        + '. Nothing runs until this is agreed.'));
    }

    el.append(h('div', { class: 'mp-list' }, ...rows.map((r) => {
      const pick = h('button', {
        class: 'mp-pick' + (r.pb ? '' : ' is-none'), type: 'button', 'aria-haspopup': 'menu',
        onclick: (e) => {
          e.stopPropagation();
          menu(e.currentTarget, [
            { label: 'Leave this one out', run: () => { r.pb = null; r.sure = 1; r.fixed = true;
              r.why = 'You left it out.'; paint(); } },
            { rule: true },
            ...all.map(b => ({
              label: b.name,
              hover: () => rdPbCard(b),
              run: () => { r.pb = b; r.sure = 1; r.fixed = true;
                r.why = `You paired it with ${b.name}.`; paint(); },
            })),
          ]);
        },
      }, h('span', { class: 'mp-con' }, r.pb ? r.pb.name : 'no playbook'),
        r.sure < .7 ? h('span', { class: 'rd-map-two' }, 'unsure') : null,
        h('span', { class: 'caret', 'aria-hidden': 'true' }));
      if (r.pb) rdHover(pick, () => rdPbCard(r.pb));
      /* whose paper, on the row it is about. Two taps of information:
         what I read it as, and what it changes. */
      const paper = h('button', {
        class: 'mp-paper' + (r.paper.sure < .7 ? ' soft' : ''), type: 'button',
        onclick: () => { r.paper = { theirs: !r.paper.theirs, sure: 1,
          why: 'you said so' }; paint(); },
      }, r.paper.theirs ? 'Their paper' : 'Our paper');
      rdHover(paper, () => h('div', {},
        h('p', { class: 'rd-hov-t' }, r.paper.theirs ? 'Their paper' : 'Our paper'),
        h('p', { class: 'rd-hov-c' },
          h('span', { class: 'rd-hov-k' }, 'Read that way because'), r.paper.why),
        h('p', { class: 'rd-hov-x' }, r.paper.theirs
          ? 'So a clause the playbook wants and this draft lacks was never offered, and '
            + 'asking for it is an ask.'
          : 'So a clause the playbook wants and this draft lacks was taken out of our own '
            + 'template, and putting it back is a restoration.')));
      return h('div', { class: 'rd-map-row mp-wide' + (r.pb ? '' : ' is-none')
          + (r.fixed || r.said ? ' is-fixed' : '') },
        h('span', { class: 'rd-map-rung mp-sent' }, r.doc, paper,
          h('span', { class: 'mp-why' + (r.clash ? '' : ' mp-why-q') }, r.why)),
        h('span', { class: 'rd-map-arrow', 'aria-hidden': 'true' }, '→'),
        pick);
    })));

    /* a playbook nobody is using. Not an error — but attaching three
       and using two is usually a mistake, and it costs one line */
    const used = new Set(rows.map(r => r.pb?.id).filter(Boolean));
    const idle = a.pbs.filter(b => !used.has(b.id));
    if (idle.length) {
      el.append(h('p', { class: 'mp-gap' },
        h('span', { class: 'mp-gap-k' }, idle.length === 1
          ? 'One playbook is not being used' : `${idle.length} playbooks are not being used`),
        idle.map(b => b.name).join(', ') + ' — nothing you attached reads as '
        + (idle.length === 1 ? 'that.' : 'those.')));
    }

    const foot = h('div', { class: 'mp-foot' });
    const settle = (ok) => {
      foot.replaceChildren(h('span', { class: 'mp-done' },
        h('span', { class: 'rd-tick', 'aria-hidden': 'true',
          html: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" '
              + 'stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg>' }),
        ok ? 'Agreed' : 'Left for now'));
      a.settled = ok;
      a.onSettle?.(ok, rows);
    };
    if (a.settled != null) settle(a.settled);
    else {
      foot.append(
        h('span', { class: 'mp-note' }, 'Nothing is drafted until this is agreed.'),
        h('button', { class: 'btn btn--ghost', type: 'button', onclick: () => settle(false) }, 'Leave it for now'),
        h('button', { class: 'btn btn--primary', type: 'button', onclick: () => settle(true) }, 'That is right'));
    }
    el.append(foot);
  };

  paint();
  return el;
}

/* what a playbook is for, in its own words — the thing that makes a
   pairing checkable without opening it */
function rdPbCard(pb) {
  if (!pb) return null;
  return h('div', {},
    h('p', { class: 'rd-hov-t' }, pb.name),
    pb.description ? h('p', { class: 'rd-hov-x' }, pb.description) : null,
    h('p', { class: 'rd-hov-c rd-hov-gap' },
      `${(pb.clauses || []).length} positions`));
}

function rdPairsArtifact(rows, pbs, onSettle) {
  const id = 'rd-pairs-' + rows.length + 'x' + pbs.length;
  ARTIFACTS[id] = {
    id, kind: 'pairs', ext: '',
    name: 'Which playbook for which document',
    sub: `${rows.length} documents · ${pbs.length} playbooks`,
    rows, pbs, onSettle,
  };
  return id;
}

/* ── the second playbook, over a document already marked up ──────
   D3 and D5: a ladder run later builds on what is there. The part
   that matters is not the carrying-over, which is easy; it is what
   happens where the new ladder wants a clause the last pass already
   rewrote.

   Left alone, the second pass quietly overwrites the first, and the
   person who approved the first change never learns it is gone. The
   change they agreed to is the one thing in the document that was
   decided by a person, so it is the one thing that cannot be undone
   without asking.

   So each one is a card: what the last pass did, what this one
   would do instead, and three ways out — keep what we have, take
   the new wording, or leave the clause alone and decide later.
------------------------------------------------------------------ */
function rdPriorPasses(doc) {
  try {
    return (thread.rdPasses || []).filter(p => p.doc === doc);
  } catch { return []; }
}
function rdRecordPass(doc, pb, F, skip) {
  try {
    if (!thread) return;
    thread.rdPasses = [...(thread.rdPasses || []), {
      doc, pbId: pb.id, pbName: pb.name,
      changed: (F?.must || []).filter(c => !skip || !skip.has(c.n))
        .map(c => ({ n: c.n, head: c.heading || 'Clause ' + c.n, topic: c.topic || '' })),
    }];
  } catch {}
}

/* what this pass would redo, and who did it first */
function rdPriorClashes(doc, F) {
  const past = rdPriorPasses(doc);
  if (!past.length) return [];
  const out = [];
  for (const c of (F?.must || [])) {
    const k = rdNorm(c.topic || c.heading || '');
    const was = past.find(p => p.changed.some(x => rdNorm(x.topic || x.head) === k));
    if (was) out.push({ c, was });
  }
  return out;
}

function rdAskPrior(doc, pb, F, then) {
  const clashes = rdPriorClashes(doc, F);
  if (!clashes.length) return then(null);
  const skip = new Set();
  const ask = (n) => {
    const x = clashes[n];
    if (!x) return then(skip);
    const head = x.c.heading || 'Clause ' + x.c.n;
    rdPick({
      step: n + 1, of: clashes.length,
      title: `${head} was already rewritten for the ${x.was.pbName} playbook.`,
      body: `${pb.name} would rewrite the same clause again, to a different position. `
        + 'The change already in the document is one you agreed to, so I will not drop it '
        + 'without asking.',
      options: [
        { label: `Keep the ${x.was.pbName} wording`,
          note: 'The earlier change stands. This pass notes the clause instead of touching it.' },
        { label: `Take the ${pb.name} wording`,
          note: 'The earlier change is replaced. What it asked for is noted in the margin.' },
        { label: 'Leave it as it is',
          note: 'Neither wording. The clause goes back to how the counterparty drafted it.' },
      ],
      note: (i) => [`${head} keeps the ${x.was.pbName} wording.`,
        `${head} rewritten to the ${pb.name} position.`,
        `${head} left as the counterparty drafted it.`][i],
      onPick: (i) => { if (i !== 1) skip.add(x.c.n); ask(n + 1); },
    });
  };
  ask(0);
}

/* ── two ladders, one clause ─────────────────────────────────────
   Reading a document against several playbooks is not several
   independent jobs. They are reading the same sentences, and where
   both of them want a clause changed there is only one clause: two
   redlines of it cannot both be sent, and a person who accepts each
   redline in its own editor will discover that only at the end.

   Naming it afterwards is not enough, which is what it did at first
   — a sentence under the last document saying four clauses collide
   is a report on a problem the person now has to go and solve.
   So it is a question, asked once per collision, before anything is
   drafted, and the answer is applied: the ladder that lost leaves
   that clause alone, and its redline says so.
------------------------------------------------------------------ */
function rdCollisions(items) {
  const by = new Map();
  items.forEach((it) => (it.F?.A?.clauses || []).forEach((c) => {
    if (c.status === 'none') return;
    /* keyed by the document as well as the clause: two ladders over
       one document collide, two documents read against one ladder do
       not. Without the document in the key, a batch of three NDAs
       reports every clause they share as a conflict. */
    const k = it.doc + ' \u00b7 ' + (rdNorm(c.topic || c.heading || '') || 'c' + c.n);
    const changed = (it.F?.must || []).some(x => x.n === c.n);
    if (!by.has(k)) by.set(k, []);
    by.get(k).push({ it, c, changed });
  }));
  /* A collision is between ladders, never within one. A document can
     hold two clauses on the same topic — "Fees and payment" in §3 and
     a most-favoured-customer clause that also prices — and one ladder
     wanting both changed is ordinary work, not a conflict. So each
     ladder gets one entry, and the entry that would change the clause
     is the one kept. */
  return [...by.values()]
    .map(v => v.filter((x, i) =>
      v.findIndex(y => y.it === x.it && y.changed === x.changed) === i)
      .filter((x, i, arr) => x.changed || !arr.some(y => y.it === x.it && y.changed)))
    .filter(v => v.length > 1 && v.some(x => x.changed)
      /* two ladders that both leave it alone are not in conflict,
         and two that both change it are — as are one of each */
      && (v.filter(x => x.changed).length > 1 || v.some(x => !x.changed)));
}

/* one card per collision, in the order the clauses appear */
function rdAskCollisions(items, then) {
  const clashes = rdCollisions(items);
  if (!clashes.length) return then();
  items.forEach(it => { it.skipN = it.skipN || new Set(); });

  const ask = (n) => {
    const v = clashes[n];
    if (!v) return then();
    const head = v[0].c.heading || 'Clause ' + v[0].c.n;
    const movers = v.filter(x => x.changed);
    const keepers = v.filter(x => !x.changed);
    rdPick({
      step: n + 1, of: clashes.length,
      title: movers.length > 1
        ? `Two playbooks would rewrite ${head}. Which wording goes in?`
        : `${movers[0].it.pb.name} would rewrite ${head}. ${keepers[0].it.pb.name} is content `
          + 'with it as drafted.',
      body: movers.length > 1
        ? 'Only one of them can be sent, so whichever you pick, the other leaves this clause '
          + 'alone and says so.'
        : 'The two playbooks read the same sentence differently. There is one clause, so this '
          + 'is yours to settle — and it is settled before anything is drafted, not after '
          + 'you have two documents that disagree.',
      options: [
        ...movers.map(x => ({
          label: movers.length > 1 ? x.it.pb.name : `Change it \u2014 ${x.it.pb.name}`,
          note: movers.length > 1
            ? 'Its wording goes in; the others leave this clause as it is.'
            : 'Its wording goes in. The other playbook notes the clause rather than changing it.',
        })),
        { label: keepers.length ? `Leave it \u2014 ${keepers[0].it.pb.name}` : 'Leave it as it is',
          note: keepers.length
            ? 'No change drafted here. It is noted in both, with why they differ.'
            : 'Neither change is drafted. The clause is noted in both, and you decide later.' },
      ],
      note: (i) => i < movers.length
        ? `${head} drafted to the ${movers[i].it.pb.name} position.`
        : `${head} left as it is.`,
      onPick: (i) => {
        movers.forEach((x, j) => { if (i >= movers.length || j !== i) x.it.skipN.add(x.c.n); });
        ask(n + 1);
      },
    });
  };
  ask(0);
}

/* ── where to start, when there are several ──────────────────────
   A batch answers the question "is it done" and leaves the one that
   matters: which of these do I pick up first. The chat is the right
   place for that — the documents are already one message each, and
   all that is missing is the order.

   Worst first, and worst means the clauses we cannot sign rather
   than the number of marks: a document with twelve small departures
   is a morning's work, one with a single red line is a phone call.
------------------------------------------------------------------ */
function rdTriage(res) {
  if (!res || res.length < 2) return '';
  const docs = new Set(res.map(r => r.doc));
  if (docs.size < 2) return '';
  const score = (r) => {
    const A = r.F?.A;
    const hard = (A?.clauses || []).filter(c => c.status === 'unacceptable').length;
    return { hard, must: (r.F?.must || []).length };
  };
  const rows = res.map(r => ({ ...score(r), doc: r.doc, scan: r.scan,
    one: !!r.pb?.oneRung }))
    .sort((a, b) => (b.hard - a.hard) || (b.must - a.must));
  /* against a signed agreement there is no "cannot sign": we signed
     it. There is only how far this draft has moved from it. */
  const say = (x) => `${String(x.doc).replace(/\.\w+$/, '')} — `
    + (x.one
      ? `${x.must || 'no'} ${x.must === 1 ? 'clause differs' : 'clauses differ'} from what we signed`
      : (x.hard ? `${x.hard} we cannot sign` : 'nothing we cannot sign')
        + (x.must ? `, ${x.must} below our position` : ''))
    + (x.scan ? ', from a scan' : '');
  return ' Worst first: ' + rows.map(say).join('; ') + '.';
}

/* ── one document, two ladders ───────────────────────────────────
   The reason a document against several playbooks gives several
   redlines (D2) and not one merged document is that the ladders do
   not agree, and merging them would hide which ladder asked for
   what. Having kept them apart, the one thing left to say is where
   they collide: a clause both playbooks have a view on cannot take
   both redlines, and accepting one of them is what decides what the
   other is reading (D5).
------------------------------------------------------------------ */
function rdClash(res) {
  if (!res || res.length < 2) return '';
  const docs = new Set(res.map(r => r.doc));
  if (docs.size !== 1) return '';
  /* which clauses each ladder claims, and what it would do to them */
  const seen = new Map();
  for (const r of res) {
    /* rdClash only runs for a single document, so the clause name is
       key enough here */
    for (const c of (r.F?.A?.clauses || [])) {
      if (c.status === 'none') continue;
      const changed = (r.F?.must || []).some(x => x.n === c.n);
      /* keyed by what the clause is called, never by its number. Two
         readings of one document number their clauses independently,
         and comparing n to n pairs the third clause of one with the
         third of the other and reports the coincidence as a finding */
      const k = rdNorm(c.topic || c.heading || '') || 'c' + c.n;
      if (!seen.has(k)) seen.set(k, []);
      seen.get(k).push({ pb: r.pb.name, changed, head: c.heading || 'clause ' + c.n });
    }
  }
  /* one entry per ladder, for the same reason the collision question
     keeps one: a document with two clauses on one topic is not two
     ladders disagreeing with each other */
  const both = [...seen.values()]
    .map(v => v.filter((x, i) => v.findIndex(y => y.pb === x.pb) === i))
    .filter(v => v.length > 1);
  if (!both.length) {
    return ' The two playbooks claim different clauses, so nothing is changed twice '
      + 'and neither redline stands in the other’s way.';
  }
  const clash = both.filter(v => v.some(x => x.changed) && v.some(x => !x.changed));
  const same = both.filter(v => v.every(x => x.changed));
  const bits = [];
  bits.push(` Both playbooks have a view on ${both.length} of the clauses.`);
  if (same.length) {
    bits.push(` ${same.length === 1 ? 'One' : same.length} ${same.length === 1 ? 'is' : 'are'} `
      + 'changed by both — the wording differs, so you cannot take both: '
      + same.slice(0, 3).map(v => v[0].head).join(', ') + '.');
  }
  if (clash.length) {
    bits.push(` On ${clash.length === 1 ? 'one' : clash.length} they disagree outright: `
      + clash.slice(0, 3).map(v => `${v[0].head} — `
        + v.map(x => `${x.pb} ${x.changed ? 'would change it' : 'is content with it'}`).join(', '))
        .join('; ') + '.');
  }
  bits.push(' Apply one at a time: accepting a change is what makes the document the '
    + 'next playbook reads.');
  return bits.join('');
}

/* ── the batch itself ──────────────────────────────────────────── */
function rdBatch(prompt, ask) {
  const docs = ask.docs || [];
  const pbs = (ask.pbs && ask.pbs.length ? ask.pbs : [ask.pb]).filter(Boolean);
  const SET = { paper: 0, push: 0 };
  /* what each document came to, for the closing line. Declared here
     rather than beside the function that fills it: several of the
     branches below return before the middle of this function is
     reached, and a const that is never evaluated is a const nothing
     can read \u2014 which is how the archive case died at the first
     document with "Cannot access RESULTS before initialization". */
  const RESULTS = [];

  say('readback', '', { doc: docs[0], pbId: pbs[0]?.id, pbName: pbs[0]?.name,
    more: docs.length - 1 });
  paintThread();

  /* everything that cannot be opened, read or trusted \u2014 said once,
     before any of it is worked on, and never one question per file */
  const IN = rdIntake(docs);
  const SCAN = new Set(IN.scans.map(x => x.n));
  if (IN.packs.length || IN.locked.length || IN.scans.length) return intake();
  begin(docs);

  function intake() {
    const lines = [];
    for (const p of IN.packs) {
      lines.push(`\u201c${p.n}\u201d holds ${p.inside.length} documents. `
        + 'I have not run anything out of it yet \u2014 nobody means \u201cmark up '
        + `${p.inside.length} contracts\u201d by dropping in one archive.`);
    }
    if (IN.locked.length) {
      lines.push(`${IN.locked.map(x => '\u201c' + x.n + '\u201d').join(' and ')} `
        + `${IN.locked.length === 1 ? 'is' : 'are'} locked. I do not ask for passwords \u2014 `
        + 'unlock and add again, and I will pick up where this leaves off.');
    }
    if (IN.scans.length) {
      lines.push(`${IN.scans.map(x => '\u201c' + x.n + '\u201d').join(' and ')} `
        + `${IN.scans.length === 1 ? 'is a scan' : 'are scans'}. `
        + 'Tracked changes cannot go into a photograph honestly, so '
        + `${IN.scans.length === 1 ? 'it ends' : 'they end'} in a memo of what is wrong `
        + 'rather than a redline. A Word version gets you the real thing.');
    }
    const able = IN.ready.length + IN.scans.length;
    rdSteps([{ source: 'internal', query: `Opened what you attached`,
              count: `${able} readable \u00b7 ${IN.locked.length} locked` }], (m) => {
      m.text = lines.join(' ');
      renderBot(m); paintThread();
      const direct = [...IN.ready, ...IN.scans].filter(x => !x.from).map(x => x.n);
      const all = [...IN.ready, ...IN.scans].map(x => x.n);
      if (!all.length) return;
      rdPick({
        title: `Run the ${all.length} I can read?`,
        body: IN.packs.length
          ? `${all.length - direct.length} of them came out of the archive. `
            + 'It is a different size of job from the files you picked yourself.'
          : 'Nothing is opened, drafted or saved until you say so.',
        options: [
          { label: `All ${all.length}`, note: 'Everything readable, archive included.' },
          ...(direct.length && direct.length !== all.length
            ? [{ label: `Only the ${direct.length} I attached`,
                 note: 'Leave the archive for now.' }] : []),
        ],
        note: (i) => i === 0 ? `Running all ${all.length}.`
          : `Running the ${direct.length} you attached.`,
        onPick: (i) => begin(i === 0 ? all : direct),
      });
    });
  }

  function begin(docs) {
  rdSteps([{ source: 'internal', query: `Read ${docs.length} documents`,
            count: `${docs.length} read` },
           { source: 'think', query: 'Worked out which playbook each one is about',
             count: `${pbs.length} playbook${pbs.length === 1 ? '' : 's'} to choose from` }],
    (m) => {
      /* one ladder over everything, or one document against each
         ladder: both are settled rules, so they are said rather than
         asked. Only a pairing is a question. */
      if (pbs.length === 1) {
        m.text = `One playbook over all ${docs.length}: the ${pbs[0].name} playbook, `
          + 'one redline per document.';
        renderBot(m); paintThread();
        return gather(docs.map(d => ({ doc: d, pb: pbs[0] })));
      }
      if (docs.length === 1) {
        m.text = `One document against ${pbs.length} playbooks, so ${pbs.length} redlines `
          + '— one per playbook, each read clause by clause. They are separate on '
          + 'purpose: merging them would hide which playbook asked for what.';
        renderBot(m); paintThread();
        return gather(pbs.map(b => ({ doc: docs[0], pb: b })));
      }

      const dir = rdDirection(prompt, docs, pbs);
      const rows = rdPairUp(docs, pbs, dir);
      /* the surface is for settling things. Where the person named
         every document and nothing disagrees, there is nothing to
         settle: it is read back in a line and the work begins. */
      const told = rows.filter(r => r.said).length;
      if (told === rows.length && !rows.some(r => r.clash)) {
        const on = rows.filter(r => r.pb);
        const off = rows.filter(r => !r.pb);
        m.text = 'Taking the pairing from your message: '
          + on.map(r => `${r.doc.replace(/\.\w+$/, '')} against ${r.pb.name}`).join(', ')
          + (off.length ? `. ${off.map(r => r.doc.replace(/\.\w+$/, '')).join(' and ')} left out, as you asked` : '')
          + '.';
        renderBot(m); paintThread();
        return gather(on.map(r => ({ doc: r.doc, pb: r.pb })));
      }
      m.text = told
        ? 'I have taken what you named from your message and read the rest. Where your '
          + 'pairing and the document disagree it is marked \u2014 it will run the way you '
          + 'asked, but it is worth a glance first.'
        : 'Here is how I have paired them. Everything after this runs once per row, '
          + 'so a wrong pairing here is a confident redline about the wrong thing.';
      renderBot(m); paintThread();
      /* ── the same card as every other reading ────────────────
         Which ladder goes with which document is a pairing like
         any other, and it was the last one still published as a
         surface of its own. It is the same list, in the thread. */
      const all = typeof rdPlaybooks === 'function' ? rdPlaybooks() : [];
      const items = rows.map(r => ({
        r, on: !!r.pb, need: !r.said && (r.sure < .7 || !r.pb),
        /* why this one is a question: the name reads two ways, or
           nothing attached is written for it */
        reason: (!r.said && (r.sure < .7 || !r.pb)) ? (r.why || '') : '',
        left: {
          text: String(r.doc).replace(/\.\w+$/, ''),
          hover: () => h('div', {},
            h('p', { class: 'rd-hov-t' }, r.doc),
            h('p', { class: 'rd-hov-c' },
              h('span', { class: 'rd-hov-k' },
                r.paper.theirs ? 'Their paper' : 'Our paper'), r.paper.why),
            r.why ? h('p', { class: 'rd-hov-x' }, r.why) : null),
        },
        right: {
          get text() { return r.pb ? r.pb.name : 'no playbook'; },
          get empty() { return !r.pb; },
          hover: () => r.pb ? rdPbCard(r.pb) : null,
          menu: () => [
            ...all.map(b => ({ label: b.name, tick: r.pb?.id === b.id,
              hover: () => rdPbCard(b),
              run: () => { r.pb = b; r.sure = 1; r.fixed = true; } })),
            { rule: true },
            { label: 'Leave this one out',
              run: () => { r.pb = null; r.sure = 1; r.fixed = true; } },
          ],
        },
      }));
      adCard({
        title: 'Which playbook for which document',
        body: `${rows.length} documents and ${pbs.length} `
          + `playbook${pbs.length === 1 ? '' : 's'}. One redline per document, against the `
          + 'playbook on its row. Untick a document to leave it out, or change the playbook '
          + 'it is read against. Nothing runs until you apply it.',
        head: ['Document', 'Read against'],
        one: 'document', many: 'documents', apply: 'Run', done: 'queued',
        rows: items,
        quiet: (rs) => 'Each document goes against the playbook written for it: '
          + rs.map(r => `${String(r.r.doc).replace(/\.\w+$/, '')} against `
            + `${r.r.pb.name}`).join('; ') + '.',
        onApply: () => gather(items.filter(it => it.on && it.r.pb).map(it => it.r)),
      });
    });
  }

  /* the two questions that are about the negotiation rather than
     about any one document, asked once for the whole batch */
  function gather(pairs) {
    if (!pairs.length) {
      const m = { role: 'bot', steps: [], text: 'Nothing left to run — every document was '
        + 'left out. Attach a playbook that fits, or pair them differently.', thinking: false };
      thread.messages.push(m); renderBot(m); paintThread();
      return;
    }
    /* whose paper is settled per document, on its own row, so the
       only thing left to ask the batch is the posture. Where there
       was no surface \u2014 one ladder over everything \u2014 it is said
       rather than asked, with what I read and why, and the surface
       is offered for anyone who disagrees. */
    const mixed = new Set(pairs.map(p => !!p.paper?.theirs)).size > 1;
    const unsure = pairs.filter(p => p.paper && p.paper.sure < .7).length;
    if (mixed || unsure) {
      const theirs = pairs.filter(p => p.paper?.theirs !== false);
      say('rdnote', `${theirs.length === pairs.length
        ? 'All of them read as their paper'
        : `${theirs.length} of ${pairs.length} read as their paper, the rest as ours`}`
        + (unsure ? ` \u2014 ${unsure} only because most first drafts are` : '')
        + '. It is on each row in the pairing if any of that is wrong.');
      paintThread();
    }
    {
      {
        rdPick({
          title: 'Which position should I draft to?',
          body: 'The same posture across the batch. Different documents can be worth '
            + 'different fights, but that is a decision per document and this is one ask.',
          options: RD_SETUP.push.options,
          note: (j) => `Drafting all of them to ${RD_SETUP.push.options[j].label.toLowerCase()}.`,
          onPick: (j) => { SET.push = j; howTo(pairs); },
        });
      }
    }
  }

  /* ── all at once, or one at a time ────────────────────────────
     The pairing says which ladder reads which document. It does not
     say which clause answers which rung, and that reading is the one
     everything is built on — skipping it for a batch would mean the
     only approval you never get to give is the one that matters.

     So it is asked rather than decided. Both answers are reasonable
     and they are reasonable for different reasons: six documents you
     recognise are faster checked in one pass, and six you do not
     want to be read one at a time, because the second reading is
     better for having seen the first.
  ------------------------------------------------------------ */
  function howTo(pairs) {
    if (pairs.length < 2) return start(pairs, 'one');
    rdPick({
      title: 'How should I work through them?',
      body: 'Either way you see the clause mapping before anything is drafted. The question '
        + 'is whether you check all of them in one pass or each one as it comes.',
      options: [
        { label: 'All at once',
          note: 'One mapping covering every document. Approve it and every redline is drafted.' },
        { label: 'One at a time',
          note: 'Its mapping, then its redline, then the next — so what you learn on the first '
            + 'reaches the second.' },
      ],
      note: (i) => i === 0 ? 'One mapping for the batch.' : 'One document at a time.',
      onPick: (i) => start(pairs, i === 0 ? 'all' : 'one'),
    });
  }

  /* the reading for each pair, before anything is shown */
  function prep(pairs) {
    const push = RD_SETUP.push.options[SET.push].k;
    return pairs.map(({ doc, pb, paper }) => {
      const review = rdReviewFor(doc, pb);
      const F = rdFindings(review, push);
      return { doc, pb, review, F, push, paper };
    });
  }

  function start(pairs, mode) {
    const items = prep(pairs);
    if (mode === 'one') return oneByOne(items, 0);

    rdSteps([{ source: 'think', query: 'Matched every document to its playbook',
              count: `${items.length} documents` }], (m) => {
      m.text = 'Here is how I have read all of them \u2014 every position in each playbook and what '
        + 'in that document answers it. Nothing is drafted until you apply it.';
      renderBot(m); paintThread();
      rdMapAskMany(items, (fixes) => {
        items.forEach((it, i) => {
          it.F.fix = fixes[i] || {};
          if (it.pb.builtFrom) rdNarrow(it.F, it.pb, fixes[i] || {});
        });
        /* one clause, two ladders: settled before anything is drafted */
        rdAskCollisions(items, () => runAll(items, 0));
      });
    });
  }

  /* one document's whole turn: its reading, its approval, its
     document, and only then the next */
  function oneByOne(items, n) {
    if (n >= items.length) return done(items);
    const it = items[n];
    const seen = rdFile(it.doc);
    rdSteps([{ source: 'internal', query: `Read ${it.doc}`,
              count: it.F ? `${it.F.clauses} clauses` : 'read' },
             /* the same lookup as the single journey, per document:
                a batch is not a reason to stop reading the file */
             { source: 'internal',
               query: seen ? `Looked up what we have with ${seen.party}`
                 : 'Looked in the repository for this counterparty',
               count: seen
                 ? (seen.prior.length
                   ? `${seen.prior.length} agreement${seen.prior.length === 1 ? '' : 's'}`
                   : 'nothing on file')
                 : 'nothing to match on',
               rows: (seen?.prior || []).slice(0, 3).map(x => ({
                 source: 'sharepoint', title: x.name,
                 meta: `${x.kind} \u00b7 signed ${rdYear(x.signed)}` })) },
             { source: 'think', query: `Matched its clauses to the ${it.pb.name} playbook`,
               count: it.F ? `${it.F.rules} positions` : '' }],
      (m) => {
        m.text = `${n + 1} of ${items.length}. Here is how I have read ${it.doc} \u2014 `
          + 'nothing is drafted for it until you apply it.';
        renderBot(m); paintThread();
        rdMapAsk(it.F, it.pb, (fix) => {
          it.F.fix = fix;
          if (it.pb.builtFrom) rdNarrow(it.F, it.pb, fix);
          /* a collision is only visible against what came before, so
             it is asked as soon as the pass that reveals it is read */
          rdAskCollisions(items.slice(0, n + 1), () =>
            draftOne(it, () => oneByOne(items, n + 1)));
        }, { label: `${n + 1} of ${items.length} \u00b7 ${String(it.doc).replace(/\.\w+$/, '')}` });
      });
  }

  function runAll(items, n) {
    if (n >= items.length) return done(items);
    draftOne(items[n], () => runAll(items, n + 1));
  }

  function draftOne(it, next) {
    const { doc, pb, review, F, push } = it;
    rdSteps([{ source: 'skill', query: `Drafted the changes for ${doc}`,
              count: F ? `${F.must.length} clauses` : 'applied' }],
      (m) => {
        const scan = SCAN.has(doc);
        /* ── in a batch the documents speak for themselves ──────
           Every document used to carry the same paragraph before
           its artifact \u2014 "4 clauses sit past what we accept\u2026" \u2014
           six times over with the numbers changed, between six
           cards nobody could see for the prose. The reading is in
           each document's own panel and the batch is summed up at
           the end, so here the documents come one after another
           and the step line names each one.

           A scan is the one exception: it produces a memo rather
           than a redline, and that difference has to be said. */
        m.text = scan
          ? `${(F?.must || []).filter(c => !it.skipN?.has(c.n)).length || 'No'} clauses sit `
            + 'below our starting position. This came from a scan, so they are listed in a '
            + 'memo with what we would ask for, rather than marked up \u2014 and anything the '
            + 'scan lost is missing from that list rather than reported as fine.'
          : '';
        if (F) F.cuts = rdCuts(F, pb);
        m.artifact = scan ? rdMemo(doc, pb, review, push, .86)
          : (typeof rdWorkspace === 'function'
            ? rdWorkspace(doc, pb, review, push, it.skipN, F, F?.fix)
            : rdDoc(doc, pb, review, push, it.skipN));
        m.fileTo = { doc, pb };
        m.makeMore = { doc, pb, F, review };
        RESULTS.push({ doc, pb, F, scan, skipN: it.skipN });
        m.standIn = review.pb !== (pb.standInFor?.id || pb.id);
        renderBot(m); paintThread();
        setTimeout(next, 420);
      });
  }

  function done(pairs) {
    const m = { role: 'bot', steps: [], text: '', thinking: false };
    thread.messages.push(m);
    const memos = pairs.filter(p => SCAN.has(p.doc)).length;
    const reds = pairs.length - memos;
    const n = (k, one, many) => `${k} ${k === 1 ? one : many}`;
    m.text = (memos
      ? [reds ? n(reds, 'redline', 'redlines') : null, n(memos, 'memo', 'memos')]
          .filter(Boolean).join(' and ') + ', one per row. '
      : `${pairs.length} redlines, one per row. `)
      + 'Nothing is saved, filed or sent — open any of them to work on it.'
      + rdTriage(RESULTS) + rdClash(RESULTS);
    /* the clause a batch's closing line names is in one of six
       documents: the citation is the only way to check it without
       opening all of them */
    const one = RESULTS[0];
    if (one) {
      const cited = rdCiteUp(m.text, one.pb, one.F);
      m.text = cited.text; m.cites = cited.cites;
    }
    renderBot(m); paintThread();
  }
}

function rdTurn(prompt, ask) {
  /* ── a URL is an address, not a name ────────────────────────
     Once the door is open the link is a document like any other,
     and forty characters of percent-encoding is not the name of
     anything: every line after this \u2014 the read-back, the steps,
     the artifact \u2014 reads the file's own name. The address is kept
     on the ask, because it is where the thing came from. */
  if (!ask.linkNamed && (ask.docs || []).some(d => rdLinkOf(d))) {
    const from = {};
    const docs = (ask.docs || []).map(d => {
      if (!rdLinkOf(d)) return d;
      const n = rdLinkName(d);
      from[n] = d;
      return n;
    });
    if (!rdNeedConn(ask.docs).length) {
      return rdTurn(prompt, { ...ask, linkNamed: true, linkFrom: from,
        docs, doc: docs[0] });
    }
  }
  /* a link is not a document. Before the read-back, before the
     questions: can I open these at all? */
  if (!ask.connSeen) {
    const need = rdNeedConn([...(ask.docs || []), ...(ask.pbs || []).map(b => b.file)]);
    if (need.length) {
      /* once the door is open the link is a document like any other,
         and it stops being called by its URL: forty characters of
         percent-encoding in the read-back is not the name of
         anything */
      const open = () => {
        const docs = (ask.docs || []).map(d => rdLinkOf(d) ? rdLinkName(d) : d);
        rdTurn(prompt, { ...ask, connSeen: true, docs, doc: docs[0] });
      };
      return rdAskConnect(need, ask.docs, open);
    }
  }
  /* ── what it was not given ──────────────────────────────────
     Asked before anything else, because there is nothing to read
     back until both halves exist. The document first: a playbook
     chosen for an unknown document is a guess, and the document is
     what tells it which playbook to suggest. */
  /* two agreements and no ladder: one of them is the yardstick, and
     which one is a question rather than a guess */
  if (!ask.pb && !ask.yardPicked && (ask.docs || []).length > 1 && !(ask.pbs || []).length) {
    /* the same agreement twice is a comparison, not a redline, and
       asking which is the yardstick would already have assumed the
       wrong job */
    const pair = !ask.verAsked && rdVersionPair(ask.docs);
    if (pair) {
      return rdWhichPair(ask, pair, (go) => go ? rdCompare(go)
        : rdTurn(prompt, { ...ask, verAsked: true }));
    }
    return rdWhichYardstick(ask, (next) => rdTurn(prompt, next), prompt);
  }
  /* a playbook AND a second agreement: "against our SaaS playbook and
     the one we signed with them". Without this the signed agreement
     is read as another draft and marked up, which is the worst
     available answer — so it is asked, once, and then it is the
     1 x N case with one ladder of each kind. */
  /* and not when the yardstick has already been chosen: picking it
     from the list leaves a playbook on the ask and three drafts, which
     is the shape this question is looking for \u2014 so it asked again,
     about one of the drafts */
  if (!ask.yardAsked && !ask.yardPicked && (ask.docs || []).length > 1
      && (ask.pbs || []).length && RD_YARDWORDS.test(prompt)) {
    return rdYardAlso(prompt, ask, (next) => rdTurn(prompt, next));
  }
  /* a channel holds more than one document, and the ask that
     brought us here named none of them */
  if (!ask.chanSeen) {
    const ch = [...(ask.docs || []), ...(ask.pbs || []).map(b => b.file)]
      .filter(Boolean).find(d => rdChannelOf(d));
    if (ch) return rdConfirmChannel(ask, ch, (next) => rdTurn(prompt, next));
  }
  if (ask.needs && (!ask.doc || !ask.pb)) return rdGather(prompt, ask);
  /* however it arrived, a ladder read out of a file is agreed before
     anything is read against it — and before the batch, which would
     otherwise run a reading nobody has seen over six documents */
  if (!ask.pbSeen) {
    const file = [ask.pb, ...(ask.pbs || [])].find(b => b && b.adhoc);
    if (file) {
      const show = file.builtFrom === 'doc' ? rdShowYard : rdShowLadder;
      return show({ ...ask, pb: file }, () => rdTurn(prompt, { ...ask, pbSeen: true }));
    }
  }
  /* more than one of either: the pairing comes first, and it is its
     own journey rather than this one run several times */
  if (!ask.paired && ((ask.docs || []).length > 1 || (ask.pbs || []).length > 1)) {
    return rdBatch(prompt, ask);
  }

  let pb = ask.pb;
  const doc = ask.doc;

  /* the job, read back. A line, not a dialog: being wrong here is
     cheap to fix and expensive to discover four steps later. */
  /* The read-back used to be a card of its own under the ask, which
     made two bubbles say one thing: the sentence, and the sentence
     again with the file names in it. It is the same information, so
     it is one line now \u2014 the header of the turn that does the work,
     where the playbook is still a dropdown and still the one thing
     on it that can be wrong. */
  const back = { doc, pbId: pb.id, pbName: pb.name, more: ask.docs.length - 1 };
  back.rerun = (next) => { pb = next; back.pbId = next.id; back.pbName = next.name; paintThread(); };

  const card = (c) => rdAsk(c);
  /* the first working message carries the read-back; the rest do not */
  let steps = (list, done) => rdSteps(list, done, back);

  /* ── gate 1 · is this the right playbook ── */
  setTimeout(() => {
    const review = rdReviewFor(doc, pb);
    const A = (typeof JV_REVIEWS !== 'undefined' && JV_REVIEWS[review.id]) || null;
    const reads = A?.classification;
    const all = typeof rdPlaybooks === 'function' ? rdPlaybooks() : [];
    const looksLike = reads && all.find(b => b.id === reads.id);

    const file = rdFile(doc);
    /* where it came from, said once: a document we wrote in an
       earlier chat is not a document somebody sent us */
    /* ── the working, as reasoning rather than as progress ──────
       "Read the agreement · 14 clauses" is a progress bar with a
       noun in it. What a lawyer wants from somebody else's working
       is the decisions: what I read first and why, what I matched
       on, what I found that I did not expect. The counts stay,
       because they are the evidence \u2014 but they are evidence for a
       sentence that says something.
    ------------------------------------------------------------ */
    const mine = rdArtifactOf(doc);
    const defs = (A?.clauses || []).find(c => /definition/i.test(c.heading || ''));
    const first = [{ source: 'internal',
                     query: defs
                       ? `Read ${doc}, definitions first \u2014 the later clauses turn on them`
                       : `Read ${doc}`,
                     count: A ? `${(A.clauses || []).length} clauses` : 'read',
                     rows: mine ? [{ source: 'internal', title: mine.name,
                       meta: `You made this here \u00b7 ${(mine.versions || []).length || 1} `
                         + `version${((mine.versions || []).length || 1) === 1 ? '' : 's'}` }] : [] }];
    /* Before asking anything: the repository, for what we have
       already signed with these people. It is a lookup, so it is
       always done and always shown \u2014 including when it finds
       nothing, which is the common case with a new counterparty and
       is not a reason to stop or to ask.

       Saying "nothing on file" out loud matters more than it looks:
       silence here is indistinguishable from not having looked, and
       the whole point of reading the record first is that the person
       can see it was read. */
    first.push(file ? {
      source: 'internal',
      query: `Looked up what we have with ${file.party}`,
      count: file.prior.length
        ? `${file.prior.length} agreement${file.prior.length === 1 ? '' : 's'}`
        : 'nothing on file',
      rows: file.prior.slice(0, 4).map(x => ({
        source: 'sharepoint', title: x.name, meta: `${x.kind} \u00b7 signed ${rdYear(x.signed)}`,
      })),
    } : {
      source: 'internal',
      query: 'Looked in the repository for anything with this counterparty',
      count: 'nothing to match on',
    });
    steps(first, () => {
      /* carried once: the second turn of a conversation does not
         need telling what the conversation is about */
      steps = rdSteps;
      /* the playbook is checked against what the document actually is,
         before a single clause is placed — the wrong ladder makes every
         answer after it confidently wrong */
      const go2 = () => setup(review, file);
      /* a ladder read out of a file has a file's id, so compare what
         it stands for — otherwise every spreadsheet playbook looks
         like the wrong one */
      const mine = pb.adhoc ? pb.standInFor?.id : pb.id;
      /* ── and what the document says it is ───────────────────
         The seeded reading is picked partly by the playbook, so a
         document read against the wrong playbook can come back
         agreeing with it: an MSA read as an NDA classified as an
         NDA, and the one check that would have caught it compared
         the two answers that had already agreed.

         The name is independent evidence. "Master Services
         Agreement" is a master agreement whichever playbook is
         attached, so where the name says one kind and the playbook
         is written for another, that is the same question \u2014 asked
         before a clause is read. */
      const byName = (typeof rdKindOf === 'function' ? rdKindOf(doc) : [])
        .map(k => all.find(b => b.id === k.id)).filter(Boolean);
      /* the name is checked first and on its own: the seeded reading
         is picked partly by the playbook, so "it classifies as what
         you chose" can be two answers that agreed because they came
         from the same place */
      /* and not on a second pass over the same document: running
         another playbook over a contract you have already marked up
         is deliberate \u2014 "now check it against the services one" \u2014
         and asking whether it is the right playbook each time makes
         the agent look like it was not listening */
      const second = (typeof rdPriorPasses === 'function' ? rdPriorPasses(doc) : []).length > 0;
      if (!second && byName.length && !byName.some(b => b.id === mine)) {
        const want = byName[0];
        card({
          title: 'This may not be the right playbook',
          body: `\u201c${doc}\u201d reads as ${/^[aeiou]/i.test(want.name) ? 'an' : 'a'} `
            + `\u201c${want.name}\u201d \u2014 ${rdKindOf(doc)[0].why} \u2014 and you asked for `
            + `\u201c${pb.name}\u201d. I can run either, but only one of them is about this `
            + 'document.',
          options: [
            { label: `Use ${want.name}`, primary: true },
            { label: `Carry on with ${pb.name}` },
          ],
          onPick: (i) => {
            if (i === 0) { pb = want; back.pbId = pb.id; back.pbName = pb.name; paintThread(); }
            setup(rdReviewFor(doc, pb), file);
          },
        });
        return;
      }
      if (looksLike && looksLike.id !== mine) {
        card({
          title: 'This may not be the right playbook',
          body: `It reads like ${/^[aeiou]/i.test(looksLike.name) ? 'an' : 'a'} `
            + `\u201c${looksLike.name}\u201d, and you asked for \u201c${pb.name}\u201d. `
            + 'I can run either, but only one of them will be about this document.',
          options: [
            { label: `Use ${looksLike.name}`, primary: true },
            { label: `Carry on with ${pb.name}` },
          ],
          note: (i) => i === 0
            ? `Switched to the ${looksLike.name} playbook.`
            : `Carried on with the ${pb.name} playbook.`,
          onPick: (i) => {
            if (i === 0) { pb = looksLike; back.pbId = pb.id; back.pbName = pb.name; paintThread(); }
            setup(rdReviewFor(doc, pb), file);
          },
        });
        return;
      }
      go2();
    });
  }, 700);

  /* ── gate 2 · the things that change what a redline says ──
     Three questions, one card each, asked in the order they matter.
     The side is skipped where the playbook is written for either end:
     an NDA that binds both ways reads the same from both, and asking
     makes the agent look like it is reciting a checklist. */
  let SET = { paper: 0, side: 0, push: 1, history: 0 };
  function setup(review, file) {
    const g = rdSetupGuess(review, pb);
    const twoWay = !g.party || /either/i.test(g.party);
    const qs = [];

    /* The question a senior lawyer asks first, and only because they
       read the file: we have signed with these people before, so the
       line we hold here is partly a question about them rather than
       about the playbook. Asked only when there is something on file
       \u2014 with a new counterparty it would be noise. */
    if (file && file.prior.length) {
      const n = file.prior.length;
      /* What is on the file matters more than how much of it there is.
         A notice of non-renewal is not a precedent to be consistent
         with — it is the fact that we walked away from these people
         and they are back. A lawyer would lead with that, and would
         not ask whether to "keep it consistent". */
      const walked = file.prior.find(x => /non-?renewal|terminat/i.test(x.kind + ' ' + x.name));
      qs.push(walked ? {
        key: 'history',
        title: `We served notice of non-renewal on ${file.party} in ${rdYear(walked.signed)}`,
        body: 'They are back with new paper. Whatever made us walk away is '
          + 'probably still in it, and it is the first thing I should look for.',
        options: [
          { label: 'Hold our full position',
            note: 'Read it as a new counterparty on their paper, and concede nothing on reputation.' },
          { label: 'Tell me what changed first',
            note: 'I stop here and show what this draft does differently from the one we did not renew.' },
        ],
        note: (i) => i === 0
          ? `Holding the full position with ${file.party}, who we did not renew.`
          : 'Looking at what changed since the one we did not renew.',
      } : {
        key: 'history',
        title: `We have signed with ${file.party} before`,
        body: `${n} agreement${n === 1 ? '' : 's'} on file, the earliest from `
          + `${rdYear(file.oldest)}${file.live ? `, ${file.live} still live` : ''}. `
          + 'That changes what line is worth holding here.',
        options: [
          { label: 'Hold the playbook line anyway',
            note: 'Read it as if they were new. The playbook is the playbook.' },
          { label: 'Keep it consistent with what they already have',
            note: 'Where this matches something we have already signed with them, leave it \u2014 and say so.' },
        ],
        note: (i) => i === 0
          ? `Holding the playbook line with ${file.party}.`
          : `Keeping consistent with what ${file.party} already has.`,
      });
    }

    qs.push({
      key: 'paper',
      title: 'Whose paper is this?',
      body: 'It changes what a gap means: on their draft a missing clause was never '
        + 'offered; on ours it was taken out.',
      options: RD_SETUP.paper.options,
      note: (i) => `${RD_SETUP.paper.options[i].word} paper.`,
    });

    if (!twoWay) qs.push({
      key: 'side',
      title: `Are we the ${g.party}?`,
      body: 'The playbook is written from one end. Read from the other, every '
        + 'position in it inverts.',
      options: [
        { label: `Yes, the ${g.party}`, note: 'The playbook reads the way it is written.' },
        { label: `No, the ${g.cp || 'other side'}`, note: 'Then I would be reading the playbook backwards, and I should stop.' },
      ],
      note: (i) => i === 0 ? `Acting for the ${g.party}.` : `Acting for the ${g.cp || 'other side'}.`,
    });

    /* a ladder with one rung has no posture: there is no fallback to
       settle at and no red line to clear, so asking which to draft to
       would be offering three answers that mean the same thing */
    if (!pb.oneRung) qs.push({
      key: 'push',
      title: 'Which position should I draft to?',
      body: 'The playbook holds three for every clause. Same document, same '
        + 'playbook \u2014 this is what decides how much gets marked up.',
      options: RD_SETUP.push.options,
      note: (i) => `Drafting to ${RD_SETUP.push.options[i].label.toLowerCase()}.`,
    });

    /* ── reading it from the other end ─────────────────────────
       A playbook is written from one side. Read from the other,
       every position in it inverts: what it calls a red line is the
       thing the other end is asking for. There is no honest redline
       to draft from that, so the run stops and says why. */
    const halt = () => {
      const m = { role: 'bot', steps: [], thinking: false,
        text: `Then I have stopped here. The ${pb.name || pb.file || 'playbook'} is written from the `
          + `${g.party}\u2019s end: read from the ${g.cp || 'other side'}\u2019s, every position `
          + 'in it inverts, and what it calls a red line is the thing we would be asking '
          + 'for. Nothing has been drafted.' };
      thread.messages.push(m);
      if (typeof renderBot === 'function') renderBot(m);
      paintThread();
      rdPick({
        title: 'Nothing has been drafted',
        body: `Give me a playbook written from the ${g.cp || 'other side'}\u2019s end and I will `
          + 'mark the document up against that instead.',
        options: [{ label: 'Start again', note: 'Back to the questions, with nothing kept.' }],
        onPick: () => setup(review, file),
      });
    };

    const ask = (n) => {
      const q = qs[n];
      if (!q) return gate2();
      /* a run of questions says where you are in it */
      rdPick({ ...q, step: n + 1, of: qs.length, onPick: (i) => {
        if (q.key === 'side' && i === 1) return halt();
        if (q.key === 'push') SET.push = i;
        else if (q.key === 'paper') SET.paper = i;
        else if (q.key === 'history') SET.history = i;
        else SET.side = i;
        ask(n + 1);
      } });
    };
    SET = { paper: g.theirs, side: 0, push: pb.oneRung ? 0 : 1, history: 0 };
    ask(0);
  }

  /* ── gate 3 · the pairing ── */
  function gate2() {
    const review = rdReviewFor(doc, pb);
    const F = rdFindings(review, RD_SETUP.push.options[SET.push].k);
    /* a ladder read out of a guide has as many rungs as the guide
       has sections, not as many as the playbook it stood in for */
    if (F && pb.builtFrom) F.rules = (pb.clauses || []).length;
    steps([
      { source: 'think', query: pb.builtFrom
          ? `Matched each position in \u201c${pb.file}\u201d to the clause that answers it`
          : 'Matched each position to the clause that answers it, on what the clause '
            + 'does rather than on its heading',
        count: F ? `${F.rules} positions` : '' },
    ], (m) => {
      /* ── the reading is a question, so it is asked ─────────────
         It used to be published: a surface of its own, opened beside
         the chat, approved there and then thrown away. That made the
         first thing a lawyer saw a form rather than their agreement.

         A question belongs where the answers get typed. So the
         pairings are a card in the thread \u2014 ticked where the reading
         is confident, not ticked where it is a guess \u2014 and the first
         thing published is the marked-up document itself.
      ------------------------------------------------------------ */
      m.text = 'Here is how I have read it \u2014 every position in the playbook, and '
        + 'what in the document answers it. Nothing is drafted until you apply it.';
      renderBot(m);
      paintThread();
      rdMapAsk(F, pb, (fix) => {
        rdNarrow(F, pb, fix);
        F.fix = fix;
        gate3(F, review);
      });
    });
  }

  /* ── gate 3 · the questions the skill says to ask ── */
  function gate3(F, review) {
    /* the knock-ons are questions too, and they come last because
       they only exist once it is settled what is changing: a clause
       that moves with another change is a decision about both */
    /* a doubt the pairing card already settled is not a doubt. Two
       clauses on one position is exactly what that card asks about,
       so asking it again here is the agent forgetting what it was
       just told \u2014 which is the thing a lawyer notices first. */
    const fix = F?.fix || null;
    const settled = (u) => u.kind === 'many' && fix
      && Array.isArray(fix[u.heading]) && fix[u.heading].length < 2;
    const qs = [...(F?.unsure || []).filter(u => !settled(u)),
      ...(F?.ripples || []).map(r => ({ ...r, kind: 'ripple' }))];
    const next = () => {
      const u = qs.shift();
      if (!u) return draft(F, review);
      /* the same clarifying card as the rest: one question, the
         answers as rows */
      rdPick({
        title: u.kind === 'ripple'
          ? `${u.heading} moves with this`
          : u.heading ? `About ${u.heading}` : 'One thing I could not place',
        body: u.why + ' ' + u.settle,
        options: u.kind === 'ripple'
          ? [{ label: 'Conform it to the change',
               note: `I bring ${u.heading || 'it'} into line with what the cap becomes, and mark that too.` },
             { label: 'Leave it and flag it', primary: true,
               note: 'Their wording stands and the two are noted as reading together.' }]
          : u.kind === 'many'
          /* the answers are the clauses themselves: asking "which
             governs" and offering yes or no is a question nobody can
             answer */
          ? [...u.clauses.map(c => ({
              label: (c.heading || 'clause ' + c.n) + ' governs',
              note: 'I read the other as not bearing on this position.',
            })),
            { label: 'Read them together',
              note: 'Both stand, and I flag it if they disagree.' }]
          : [
            { label: u.action || 'Settle it first', note: u.settle },
            { label: 'Carry on without it', note: 'I go on, and the doubt stays noted at the clause.' },
          ],
        note: (i) => u.kind === 'ripple'
          ? (i === 0 ? `${u.heading} conformed to the change.`
                     : `${u.heading} left as it is, flagged with the change.`)
          : u.kind === 'many'
          ? (i < u.clauses.length
              ? `${u.clauses[i].heading || 'Clause ' + u.clauses[i].n} governs ${u.heading.toLowerCase()}.`
              : `${u.heading} \u2014 both clauses read together.`)
          : (i === 0 ? `${u.heading || 'That'} \u2014 settling it first.`
                     : `${u.heading || 'That'} \u2014 carried on without it.`),
        onPick: () => next(),
      });
    };
    next();
  }

  /* ── and then the document ── */
  function draft(F, review) {
    /* a ladder run over a document this thread has already marked up
       asks before it touches anything the last pass changed */
    rdAskPrior(doc, pb, F, (skip) => draftOn(F, review, skip));
  }

  function draftOn(F, review, skip) {
    const won = (F?.held || []).filter(x => x.won).length;
    const held = (F?.held || []).length;
    steps([
      { source: 'think',
        query: 'Put each one where it sits: at our position, within what we accept, '
          + 'or below it',
        count: F ? `${F.must.length} below`
          + (won ? `, ${won} above` : '') + `, ${held} left alone` : '' },
      { source: 'skill',
        query: 'Drafted only what cannot be signed \u2014 nothing at or above our position '
          + 'is touched',
        count: F ? `${F.must.length + F.missing.length} clauses` : 'applied' },
      /* the clauses that move because something else moved */
      { source: 'think',
        query: 'Read the changed clauses back against the rest, for anything written '
          + 'subject to them',
        count: F ? (F.ripples.length
          ? `${F.ripples.length} knock-on${F.ripples.length === 1 ? '' : 's'}`
          : 'nothing else moves') : '' },
    ], (m) => {
      /* the sentences in the guide that were never positions. They
         have been carried this whole way to be said once, here: they
         are things the lawyer must do, and a redline cannot do them. */
      const rules = (pb.clauses || []).flatMap(c => (c.process || [])
        .map(t => ({ topic: c.topic, text: t })));
      /* the file is named once, at the end. Three sentences that each
         open with the same forty-character filename read like a form
         letter, and the reader stops at the second one. */
      const src = pb.kind === 'prose' ? 'The guide' : 'The sheet';
      /* whose paper changes what an absent clause means, so it
         changes the sentence that reports one */
      const theirs = SET.paper !== 1;
      const gapSay = (F?.noRung || []).length
        ? ` ${src} also asks for ${F.noRung.map(t => t.toLowerCase()).join(' and ')}`
          + `, and the agreement says nothing about ${F.noRung.length === 1 ? 'it' : 'them'}. `
          + (theirs
            ? 'On their paper that was never offered, so there is no text to mark up \u2014 '
              + 'it is an ask, if you want it.'
            : 'This is our own template, so it was taken out. Putting it back is a '
              + 'restoration rather than a new ask.')
        : '';
      const kept = skip ? skip.size : 0;
      if (F) F.cuts = rdCuts(F, pb);
      const pts = rdSayPoints(doc, pb, F, skip);
      const said = pts.text + '\n\n' + gapSay.trim()
        + (kept ? ` ${kept === 1 ? 'One clause is' : kept + ' clauses are'} left as the `
            + 'earlier pass settled it, as you asked.' : '')
        + (rules.length ? ` It sets ${rules.length === 1
            ? 'one rule that is for you rather than for the contract'
            : rules.length + ' rules that are for you rather than for the contract'}: `
            + rules.map(r => r.text.replace(/\.$/, '')).join('; ') + '.' : '')
        /* D4: nothing is saved without a person doing it, so this is
           an offer in words and a button, not a quiet write */
        + (pb.adhoc ? ` This playbook came out of \u201c${pb.file}\u201d \u2014 it is not one of your `
            + 'playbooks yet.' : '');
      /* the points already carry their own citations; anything the
         tail sentences name is sourced on top of them */
      const tail = rdCiteUp(said.slice(pts.text.length), pb, F);
      m.text = pts.text + tail.text;
      m.cites = [...pts.cites, ...tail.cites.map(c => c)];
      /* the tail's [n] are numbered from 1, so they are shifted to
         sit after the points' own */
      let k = pts.cites.length;
      m.text = pts.text + tail.text.replace(/\[(\d+)\]/g, (_, d) => `[${+d + k}]`);
      if (pb.adhoc) m.keepPb = pb;
      /* and the offer to put it where the rest of the work is. An
         offer, in words, after the work \u2014 never a quiet write (D4) */
      m.fileTo = { doc, pb };
      /* the same findings, in the shape the next person needs */
      m.makeMore = { doc, pb, F, review };
      /* the document, with the playbook panel beside it \u2014 the marks,
         the reason for each one against its rung, and the pairing on
         the second tab. One artifact, and it is the agreement. */
      m.artifact = typeof rdWorkspace === 'function'
        ? rdWorkspace(doc, pb, review, F?.push, skip, F, F?.fix)
        : rdDoc(doc, pb, review, F?.push, skip);
      m.standIn = review.pb !== pb.id;
      /* what this pass settled, for the next one to read */
      rdRecordPass(doc, pb, F, skip);
      renderBot(m);
      paintThread();
      /* it opens itself: the work is the document, and the panel
         beside it is where the reasons are */
      const art = ARTIFACTS[m.artifact];
      if (art && art.kind === 'rdoc' && typeof openArtifact === 'function') {
        setTimeout(() => openArtifact(art), 320);
      }
    });
  }
}

/* ── the mapping, read both ways ─────────────────────────────────
   A rung with nothing against it and a clause with no rung are
   different problems and both matter. Reading it only from the
   playbook's end hides the second one entirely: three clauses nobody
   has a view on sit in the document looking reviewed.

   So the card shows the rungs, then what the document holds that the
   playbook has no view on, then the two kinds of trouble: a rung
   answered by nothing, and a rung answered twice.
------------------------------------------------------------------ */
function rdMapping(F, pb, fix) {
  if (!F) return { pairs: [], rows: [], spare: [], none: 0, many: 0 };
  const A = F.A;
  const byN = new Map((A.clauses || []).map(c => [c.n, c]));
  const byTopic = new Map();
  for (const c of A.clauses || []) {
    if (!c.topic || c.status === 'none') continue;
    const k = c.topic.trim().toLowerCase();
    if (!byTopic.has(k)) byTopic.set(k, []);
    byTopic.get(k).push(c);
  }
  /* the ladder this pairing is against: the one read out of the file
     when there is one, and the seeded playbook otherwise */
  const lad = rdLadderById(pb.id) || rdLadderById(A.playbook?.id);
  const rungs = lad?.clauses || [];
  const loose = !!lad?.builtFrom;
  const docs = (A.clauses || []).filter(c => c.topic && c.status !== 'none');

  let none = 0, many = 0;
  const claimed = new Set();
  const pairs = rungs.map(r => {
    /* a correction wins over the reading: the person looking at the
       document knows it better than the match did */
    const over = fix && fix[r.topic];
    let cs = over ? over.map(n => byN.get(n)).filter(Boolean)
      : (byTopic.get(r.topic.trim().toLowerCase()) || []);
    let near = 0;
    /* the guide's words are not the agreement's words, so where the
       string misses, the meaning is tried — and the result says it
       was a near match rather than passing it off as a hit */
    if (!over && !cs.length && loose) {
      let best = 0, pick = null;
      for (const c of docs) {
        const sc = rdTopicScore(r.topic, c.topic) || rdTopicScore(r.topic, c.heading);
        if (sc > best) { best = sc; pick = c; }
      }
      if (pick && best >= .6) { cs = [pick]; near = best; }
    }
    for (const c of cs) claimed.add(c.n);
    if (!cs.length) none += 1;
    if (cs.length > 1) many += 1;
    return { topic: r.topic, clauses: cs, near };
  });

  /* what the document holds that no rung now claims — recomputed, so
     moving a clause onto a rung takes it off this list */
  const spare = (A.clauses || []).filter(c => !claimed.has(c.n));

  const rows = pairs.map(pr => h('div', {
    class: 'rd-map-row' + (pr.clauses.length ? (pr.clauses.length > 1 ? ' is-many' : '') : ' is-none') },
    h('span', { class: 'rd-map-rung' }, pr.topic),
    h('span', { class: 'rd-map-arrow', 'aria-hidden': 'true' }, '\u2192'),
    h('span', { class: 'rd-map-cl' },
      pr.clauses.length ? pr.clauses.map(c => c.heading || 'clause ' + c.n).join(' \u00b7 ')
        : 'nothing in the document',
      pr.clauses.length > 1 ? h('span', { class: 'rd-map-two' }, 'two clauses') : null)));

  return { pairs, rows, spare, none, many };
}

/* ── the marked-up document ───────────────────────────────────
   One editable document, built from the review's own clauses, with
   the playbook's wording struck in and theirs struck out. The blocks
   carry markup, so <del> and <ins> survive editing — which is what
   makes this a redline you can work on rather than a picture of one.

   Only what the posture says must change is marked up. Everything
   else keeps their words and carries the reason it was left: within
   fallback, already at our position, better than our position, off
   the ladder, moving with another change, or not placed at all.

   (Lost for six commits in the gated-turn rewrite, when a slice that
   replaced the turn took this with it. The answer still read
   correctly, which is why nobody noticed.)
------------------------------------------------------------------ */
function rdDoc(doc, pb, review, push, skip, given) {
  const A = (typeof JV_REVIEWS !== 'undefined' && JV_REVIEWS[review.id]) || null;
  /* a clause another ladder won, or one the person kept as it was:
     the mark is not drafted here, and the artifact's own id carries
     that, or the first version of it would be served back */
  const off = [...(skip || [])].sort().join('.');
  const fixKey = given && given.fix
    ? '-f' + Object.values(given.fix).flat().sort().join('.') : '';
  const id = 'rd-' + review.id + '-' + pb.id + '-' + (push || 'fallback')
    + (off ? '-x' + off : '') + fixKey;
  if (typeof ARTIFACTS === 'undefined') return null;
  if (ARTIFACTS[id]) return id;

  const esc = (t) => String(t == null ? '' : t)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  /* ── our marks on top of theirs ──────────────────────────────
     What arrives is very often not a clean draft but their redline
     of ours: the segments in the review are their deletions and
     their insertions. Marking up on top of that is a different act
     from marking up clean text, and the difference has to be
     visible or the document lies about who proposed what.

     So: their marks stay as they are and are never silently
     accepted, our wording goes in beside them, and each is
     attributed. A document where both sides' changes look alike is
     a document nobody can negotiate from.
  ------------------------------------------------------------ */
  const seg = (c) => (c.segments || []).length ? c.segments : [['t', c.text || '']];
  const theirs = (c) => seg(c).map(([k, t]) => k === 'del' ? `<del>${esc(t)}</del>`
    : k === 'ins' ? `<ins>${esc(t)}</ins>` : esc(t)).join('');
  /* a clause we are moving: strike what they put in, put ours in,
     and mark both as ours so the next reader can tell the two
     hands apart */
  const line = (c) => {
    const rung = (pb.clauses || []).find(r =>
      String(r.topic || '').toLowerCase() === String(c.topic || '').toLowerCase());
    const mine = push === 'preferred'
      ? (rung?.preferred_language || rung?.preferred)
      : (rung?.fallback_language || rung?.fallback || rung?.preferred_language);
    if (!mine) return theirs(c);
    /* Replace the clause, do not patch it. Splicing our sentence
       into the middle of theirs leaves the tail of their sentence
       hanging after it — "…within thirty (30) days of the invoice
       date. days of the invoice date." — which is not a redline,
       it is a mess that happens to contain the right words.

       So their clause stands, with their own marks still on it and
       the whole of it struck in our hand, and ours goes in after
       it. That is what a replacement looks like on paper, and it
       keeps both hands legible. */
    /* and the citation: which rung this change came from, in the
       margin of the clause it changed. A redline without it asks
       the reader to take on trust that we have a position here at
       all \u2014 and the ladder is the only reason any of these marks
       are defensible. */
    const tag = rung ? `<span class="doc-cite" data-rung="${esc(rung.topic)}" `
      + `data-pb="${esc(pb.id)}">${esc(pb.name)} \u00b7 ${esc(rung.topic)}</span>` : '';
    return `<span class="cut-all">${theirs(c)}</span>`
      + `<ins class="ours">${esc(mine)}</ins>` + tag;
  };

  /* the findings as they were agreed, where the caller has them:
     re-deriving them here would throw away the pairing the person
     just corrected */
  const F = given || rdFindings(review, push);
  const must = new Set((F?.must || []).map(c => c.n).filter(n => !skip || !skip.has(n)));

  /* The document is the document. It had a note under every clause —
     left alone, within fallback, not sure, moves with another change —
     and the result was a page of commentary with a contract somewhere
     inside it. On the screen where you read the marked-up agreement,
     the marks are the content and everything else is in the way.

     None of that reasoning is lost: it is in the answer in the thread
     and in the mapping, which is where it was read before anyone
     opened this. A redline you would send is a redline you can read. */
  /* the legend, where there are two hands in the document */
  const twoHands = (A?.clauses || []).some(c => (c.segments || []).some(x => x[0] !== 't'));
  const blocks = [{ t: 'meta', v: `Marked up against the ${esc(pb.name)} playbook`
    + (twoHands ? ' \u00b7 their changes in red, ours in green' : '') }];
  /* their own changes to clauses we are replacing, so the loss can
     be named rather than discovered */
  const carried = [];
  for (const c of (A?.clauses || [])) {
    if (c.heading) blocks.push({ t: 'h2', v: esc(c.heading) });
    blocks.push({ t: 'p', v: must.has(c.n) ? line(c) : theirs(c) });
    /* their own change to a clause we are replacing: said under it,
       because our wording does not carry it and nothing else in the
       document would tell you that */
    if (!must.has(c.n)) continue;
    const put = (c.segments || []).filter(x => x[0] === 'ins')
      .map(x => x[1]).join(' ').trim();
    if (!put) continue;
    carried.push({ c, put });
    blocks.push({ t: 'meta', v: `They had put \u201c${esc(put)}\u201d here. Our wording does `
      + 'not carry it \u2014 if you want it kept, it goes back by hand.' });
  }
  /* ── their changes survive ours ──────────────────────────────
     The document that goes back is their document with our marks
     on it, not our template re-imposed. Everywhere we are not
     rewriting, their changes stand exactly as they made them.

     Where we do rewrite a clause, their change to it is struck
     along with the rest \u2014 unavoidable, because a replacement
     replaces \u2014 and that is the one place their work can be lost
     without anyone noticing. So it is named under the clause: what
     they had put there, still legible, and the fact that our
     wording does not carry it. */
  /* a sentence struck out of a clause we are otherwise leaving
     alone: put back as a proposal, in our hand, where the ladder
     has a view on that clause */
  const cuts = rdCuts(F, pb);
  const byN = new Map(cuts.map(x => [x.c.n, x]));
  for (const x of cuts) {
    const at = blocks.findIndex(b => b.t === 'h2' && b.v === esc(x.c.heading));
    if (at < 0 || !blocks[at + 1]) continue;
    blocks[at + 1] = { t: 'p',
      v: blocks[at + 1].v + ` <ins class="ours">${esc(x.cut)}</ins>`
        + `<span class="doc-cite" data-rung="${esc(x.rung.topic)}" `
        + `data-pb="${esc(pb.id)}">${esc(pb.name)} \u00b7 ${esc(x.rung.topic)}</span>` };
  }
  /* a clause they took out whole: the playbook still wants it */
  for (const m of (A?.missing || [])) {
    blocks.push({ t: 'h2', v: esc(m.heading) });
    blocks.push({ t: 'p', v: `<ins class="ours">${esc(m.need || '')}</ins>` });
  }
  if (blocks.length === 1) blocks.push({ t: 'p', v: esc(doc) });

  ARTIFACTS[id] = {
    id, kind: 'doc', ext: 'docx',
    name: String(doc).replace(/\.\w+$/, '') + ' \u2014 redlined',
    sub: `Against ${pb.name}`,
    versions: [{ name: 'Marked up', when: 'Just now', by: 'Clavia', blocks }],
  };
  return id;
}

function rdSay(doc, pb, n, skip) {
  if (!n) return `Marked up ${doc} against the ${pb.name} playbook.`;
  /* a clause another ladder won is not one of ours to count */
  if (skip && skip.size) n = { ...n, must: n.must.filter(c => !skip.has(c.n)) };
  /* at the landing zone a marked-up clause is one we cannot sign; at
     our starting position it is merely one we would rather improve.
     Saying the first about the second overstates the position, which
     is exactly the kind of thing a lawyer catches and stops trusting */
  const hard = n.push !== 'preferred';
  /* against a signed agreement there is no "below our position":
     there is what we agreed and what this draft says instead */
  if (pb.oneRung) {
    const k = n.must.length;
    const s0 = k
      ? `${k} ${k === 1 ? 'clause differs' : 'clauses differ'} from what we signed. `
        + 'Those are marked up, in their drafting.'
      : 'Nothing in this draft departs from what we signed.';
    return s0 + (k ? ` Each one is drafted back to the wording in ${pb.name}.` : '');
  }
  const s1 = n.must.length
    ? `${n.must.length} ${n.must.length === 1 ? 'clause sits' : 'clauses sit'} ${hard ? 'past what we accept' : 'below our starting position'}`
      + `${n.missing.length ? `, and ${n.missing.length} the playbook expects ${n.missing.length === 1 ? 'is' : 'are'} not there` : ''}`
      + '. Those are marked up, in their drafting.'
    : n.missing.length
      ? `Nothing sits ${hard ? 'past what we accept' : 'below our starting position'}. ${n.missing.length} the playbook expects ${n.missing.length === 1 ? 'is' : 'are'} not there, and ${n.missing.length === 1 ? 'is' : 'are'} drafted in.`
      : `Nothing here sits ${hard ? 'past what we accept' : 'below our starting position'}, so nothing is marked up.`;

  /* the sentence that says what it chose not to do. A clause already at
     our position, or one the playbook has no view on, is left alone —
     and saying so is the only way anyone can tell it was read rather
     than missed. */
  const bits = [];
  if (n.could.length) bits.push(`${n.could.length} within fallback`);
  const atPos = n.held.filter(x => x.why === RD_HELD.preferred).length;
  const off = n.held.filter(x => x.why === RD_HELD.none).length;
  const won = n.held.filter(x => x.won).length;
  if (atPos) bits.push(`${atPos} already at our position`);
  if (off) bits.push(`${off} the playbook does not cover`);
  /* noun phrases, so the list reads after "left" rather than turning
     into "left 6 sit within fallback" */
  const list = bits.length < 2 ? (bits[0] || '')
    : bits.slice(0, -1).join(', ') + ' and ' + bits[bits.length - 1];
  const s2 = bits.length
    ? ` I have left ${list} \u2014 each noted in the margin rather than changed.`
    : '';
  /* said first among the holds, and never folded into them: a clause
     that came back better than we would have asked for is the one
     thing in a review worth knowing before anything else */
  const s2a = won
    ? ` ${won === 1 ? 'One clause is' : won + ' clauses are'} better than our starting position`
      + ` \u2014 left exactly as ${won === 1 ? 'it is' : 'they are'}.`
    : '';
  /* what it could not place comes last and is never folded into the
     counts above: a doubt added to a total stops being a doubt */
  const u = n.unsure || [];
  const one = u.length === 1;
  const s3 = u.length
    ? ` ${one ? 'One clause I could not place with confidence' : u.length + ' clauses I could not place with confidence'}`
      + ` \u2014 flagged where ${one ? 'it sits' : 'they sit'}, with what would settle ${one ? 'it' : 'them'}.`
    : '';
  /* a ladder read out of a signed agreement has one rung, so there
     was no posture to ask about and there is none to report */
  const how = pb.oneRung
    ? ` Each one is drafted back to the wording in ${pb.name}.`
    : n.push === 'preferred'
    ? ' Drafted to our starting position, as asked.'
    : n.push === 'walkaway' ? ' Drafted only as far as clears our red line, as asked.'
    : ' Drafted to our fallback, as asked.';
  /* the change that is not there. Said in its own sentence, never
     folded into a count, because a deletion added to a total stops
     being a deletion */
  const cuts = n.cuts || [];
  const s3b = cuts.length
    ? ` ${cuts.length === 1 ? 'One clause I am otherwise leaving alone has had something'
        : cuts.length + ' clauses I am otherwise leaving alone have had something'} struck `
      + `out of ${cuts.length === 1 ? 'it' : 'them'} \u2014 `
      + cuts.map(x => `${x.c.heading || 'clause ' + x.c.n}: \u201c`
        + String(x.cut).slice(0, 60) + (String(x.cut).length > 60 ? '\u2026' : '') + '\u201d')
        .join('; ')
      + `. The playbook has a view on ${cuts.length === 1 ? 'that clause' : 'those clauses'}, `
      + `so I have put the words back as a proposal.`
    : '';

  /* what a lawyer would say last and mean most: what else moved */
  const rp = n.ripples || [];
  const s4 = rp.length
    ? ` ${rp.length === 1 ? 'One clause moves' : rp.length + ' clauses move'} with `
      + `${rp.length === 1 ? 'that change' : 'those changes'} \u2014 `
      + `${rp.map(r => r.heading || 'clause ' + r.n).join(', ')}, written subject to `
      + `${[...new Set(rp.map(r => r.onHeading))].join('; ')}. `
      + 'I have not touched them; they are flagged where they sit.'
    : '';
  return s1 + how + s2a + s2 + s3 + s3b + s4;
}
