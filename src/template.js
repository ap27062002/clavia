/* ------------------------------------------------------------------
   template.js — making a template, and drafting from one.

   The redline journey reads somebody else's paper. This is the other
   half of the day: our own paper, where the agent is not judging a
   document but producing one, and the failures are different.

   Reading a contract wrong produces a wrong opinion, which a lawyer
   can argue with. Drafting one wrong produces a document that looks
   finished, and the way it fails is that nobody notices. So two
   rules run through everything here:

     · Never invent a value. A term, a cap, a signatory, a date: if
       the record does not hold it and nobody has said it, it stays
       a marked blank. A plausible number in a contract is worse
       than an obvious gap, because the gap gets filled.
     · Never let it go live on its own. A template made in a chat is
       a draft until a person publishes it (D4), and a draft is
       usable by the person who made it and nobody else.
------------------------------------------------------------------ */

const TP_DRAFT = /\b(draft|prepare|put together|generate|write (me )?(a|an|the)|create (a|an))\b/i;
const TP_MAKE = /\b(template|precedent|our (own )?form)\b/i;
const TP_MAKE_ASK = /\b(make|build|create|turn .* into|set up|start) (a |an |this into a )?(new )?(template|precedent)/i;

const tpTemplates = () => {
  try { return (mxData().templates || []); } catch { return []; }
};

/* which template this ask is about: one tagged, one named, or none */
function tpNamed(prompt, pills) {
  const tp = tpTemplates();
  const tagged = (pills || []).find(p => p.kind === 'source' && tp.some(t =>
    t.name.toLowerCase() === String(p.label).toLowerCase()));
  if (tagged) return tp.find(t => t.name.toLowerCase() === String(tagged.label).toLowerCase());
  const n = String(prompt || '').toLowerCase();
  return tp.find(t => n.includes(t.name.toLowerCase()))
    || tp.find(t => t.kind && new RegExp('\\b' + t.id.replace(/-/g, '[ -]') + '\\b', 'i').test(n))
    || null;
}

/* ── a template that arrives rather than one we hold ─────────────
   The shelf is not the only place a template comes from. Somebody
   has one in Word, or a link to the team site where the firm keeps
   them, or it is the attachment on an email from outside counsel.
   All three are the same job with a door in front of it: open the
   door, read the file, agree what it is, and only then draft.

   What must not happen is drafting straight from it. A document in
   a folder called Templates is not a template until somebody has
   said which parts of it change per deal \u2014 otherwise the first
   draft carries the last deal's counterparty, their term and their
   numbers, and it looks finished.
------------------------------------------------------------------ */
/* a template arrives as a document; values arrive as a sheet, a
   document or an email \u2014 so the attachment test is wide and what
   it is gets decided after */
const TP_FILE = /\.(docx?|dotx?|pdf|rtf|xlsx?|csv|numbers)$/i;

function tpAttached(pills) {
  for (const p of (pills || [])) {
    if (p.kind !== 'file') continue;
    const n = String(p.label || '');
    if (typeof rdLinkOf === 'function' && rdLinkOf(n)) return n;
    if (TP_FILE.test(n) || /^(re|fwd):/i.test(n)) return n;
  }
  return null;
}

/* is this a drafting ask, or a template-making one? */
function tpIsAsk(prompt, pills) {
  const n = String(prompt || '');
  const file = tpAttached(pills);
  /* an attachment to take values from (template-source.js) */
  const src = typeof tpSourceAsk === 'function' ? tpSourceAsk(n, pills) : null;
  if (src) return src;
  if (TP_MAKE_ASK.test(n)) return { make: true, prompt: n, pills: pills || [] };
  if (!TP_DRAFT.test(n)) return null;
  /* ── marking up a draft is not drafting ─────────────────────
     "Mark up the attached draft against the one we signed" has the
     word draft in it as a noun: the thing being marked up. Read as
     a drafting ask it would go looking for a template and never
     reach the comparison. The verb decides, and here the verb is
     mark up. */
  if (/\b(mark ?up|marked up|redline|redlined)\b/i.test(n)
      && !/\bdraft (an?|the|me|a new)\b/i.test(n)) return null;
  const said = tpMention(n, pills);
  const t = said.tpl || tpNamed(n, pills);
  /* a file beside a drafting ask is either the template or the
     values to fill one. A sheet is never a template. */
  if (file && tpLooksLikeValues(file)) {
    return { draft: true, tpl: t, valFile: file, prompt: n, pills: pills || [] };
  }
  if (!t && file) return { draft: true, tplFile: file, prompt: n, pills: pills || [] };
  if (!t && !TP_MAKE.test(n) && !/\bnda|msa|dpa|order form|agreement\b/i.test(n)) return null;
  return { draft: true, tpl: t, choices: t ? null : said.choices, prompt: n, pills: pills || [] };
}

/* draft from this template, reading the attached values first when there are any */
function tpGo(ask, tpl) {
  if (ask.valFile) return tpFromValues(ask, tpl, ask.valFile);
  tpDraft(ask, tpl);
}

/* read a template out of a file. A prototype, so the body comes
   from the nearest thing on the shelf and it says so \u2014 what this
   is for is the shape of the journey, not a Word parser. */
function tpReadFile(name) {
  const tp = tpTemplates();
  const n = String(name).toLowerCase();
  const near = tp.find(t => n.includes(t.id.replace(/-/g, ' ')))
    || tp.find(t => t.name.toLowerCase().split(/\s+/)
      .some(w => w.length > 2 && n.includes(w)))
    || tp.find(t => t.status === 'live') || tp[0];
  if (!near) return null;
  return { ...near, id: 'file:' + name, name: String(name).replace(/\.\w+$/, ''),
    status: 'draft', fromFile: name, standInFor: near,
    description: 'Read out of ' + name };
}

/* ── what the record can answer ──────────────────────────────────
   The difference between a form and an assistant is how many of the
   fields it fills before it asks. The counterparty is in the
   sentence; their address is in the repository; the governing law
   and our signatory are ours and do not change per deal. What is
   left is the handful that are actually about this deal, and those
   are worth a person's attention precisely because nothing else is
   competing for it.
------------------------------------------------------------------ */
const TP_OURS = {
  governing_law: 'England and Wales',
  signatory: 'Roger Bennett, General Counsel',
  our_entity: 'Lumen Analytics Ltd',
};

function tpKnown(tpl, who) {
  /* provenance travels with the value from here on: a filled field
     with no source is a field somebody has to check by hand, and
     checking it by hand is the thing this was meant to save */
  const out = {}, why = {};
  const facts = who ? rdFacts(who) : null;
  for (const f of (tpl.fields || [])) {
    if (TP_OURS[f.key]) { out[f.key] = TP_OURS[f.key]; why[f.key] = 'ours, and the same on every one'; continue; }
    if (/counterparty_address|their_address/.test(f.key) && facts?.address) {
      out[f.key] = facts.address; why[f.key] = 'the repository'; continue;
    }
    if (/^counterparty$|their_name/.test(f.key) && facts?.party) {
      out[f.key] = facts.party; why[f.key] = 'what you asked for'; continue;
    }
    if (/effective_date|date$/.test(f.key)) {
      out[f.key] = tpToday(); why[f.key] = 'today, unless you say otherwise'; continue;
    }
  }
  return { out, why };
}
const tpToday = () => new Date().toLocaleDateString('en-GB',
  { day: 'numeric', month: 'long', year: 'numeric' });

/* ── the draft ───────────────────────────────────────────────── */
function tpTurn(ask) {
  /* a link or a mailbox is a door before it is a document */
  if (!ask.connSeen && typeof rdNeedConn === 'function') {
    const need = rdNeedConn([ask.tplFile, ...(ask.pills || []).map(p => p.label)]
      .filter(Boolean));
    if (need.length) {
      return rdAskConnect(need, [ask.tplFile].filter(Boolean), () => {
        const open = ask.tplFile && rdLinkOf(ask.tplFile)
          ? rdLinkName(ask.tplFile) : ask.tplFile;
        tpTurn({ ...ask, connSeen: true, tplFile: open });
      });
    }
  }
  /* a channel, a DM or a mail thread is confirmed twice before
     anything in it is read \u2014 the same gate the redline journey
     uses, because it is the same danger */
  if (!ask.chanSeen && typeof rdConfirmChannel === 'function') {
    const where = [ask.tplFile, ask.valFile].find(x => x && rdChannelOf(x));
    if (where) {
      return rdConfirmChannel({ ...ask, docs: [where] }, where, (next) => {
        const got = next.docs[0];
        const asVals = tpLooksLikeValues(got);
        tpTurn({ ...ask, chanSeen: true,
          tplFile: asVals ? ask.tplFile === where ? null : ask.tplFile : got,
          valFile: asVals ? got : (ask.valFile === where ? null : ask.valFile) });
      });
    }
  }
  if (ask.make) return tpMake(ask);
  if (ask.tplFile && !ask.tpl) return tpFromFile(ask);
  const tpl = ask.tpl || null;
  if (!tpl) return ask.valFile ? tpWhichFor({ ...ask, valFiles: ask.valFiles?.length ? ask.valFiles : [ask.valFile] }) : tpWhich(ask);
  tpGo(ask, tpl);
}

/* read it, show what it reads as, and draft only once that is
   agreed \u2014 a document in a folder called Templates is not a
   template until somebody says which parts change per deal */
function tpFromFile(ask) {
  const tpl = tpReadFile(ask.tplFile);
  if (!tpl) return tpWhich(ask);
  /* ── a template somebody handed you is a template ───────────
     This used to open with the reading: here is what I think is
     fixed and what is a field, agree it before anything is
     drafted. It is the right gate when a template is being MADE
     out of agreements, and the wrong one here \u2014 the blanks are
     already marked in the file, the person is holding the document
     and asking for a draft, and a card asking them to confirm that
     a heading is a heading is a form in front of the work.

     So: read it, say what it holds, and ask for the values.
  ------------------------------------------------------------ */
  rdSteps([
    { source: 'internal', query: `Read ${ask.tplFile}`,
      count: `${(tpl.fields || []).length} fields found` },
    { source: 'think', query: 'Worked out what changes per deal',
      count: 'read' },
  ], (m) => {
    const n = (tpl.fields || []).length;
    m.text = `\u201c${ask.tplFile}\u201d has ${n} blank${n === 1 ? '' : 's'} in it; `
      + 'everything else is carried word for word. I will ask for '
      + `${n === 1 ? 'it' : 'them'} and draft.`;
    renderBot(m); paintThread();
    tpGo(ask, tpl);
  });
}

/* which template, when the ask did not name one. Ours, by what they
   are used for rather than by name alone. */
function tpWhich(ask) {
  const live = (ask.choices || tpTemplates().filter(t => t.status === 'live')).slice(0, 5);
  if (!live.length) return;
  rdPick({
    title: 'Which of our templates should this start from?',
    body: 'All of these are approved and in use. The one you pick decides what I ask you '
      + 'for next, because each carries its own fields.',
    options: live.map(t => ({ label: t.name,
      note: `${t.description || t.kind} · ${(t.fields || []).length} fields` })),
    note: (i) => `Drafting from ${live[i].name}.`,
    onPick: (i) => tpDraft(ask, live[i]),
  });
}

/* the counterparty named in the ask, if any */
function tpWho(prompt) {
  const names = [...new Set([...(typeof RP_ROWS !== 'undefined' ? RP_ROWS : []).map(r => r[3]),
    ...Object.keys(typeof RD_ADDRESS !== 'undefined' ? RD_ADDRESS : {})])].filter(Boolean);
  const n = String(prompt || '');
  return names.find(k => {
    const w = String(k).split(/\s+/).find(x => x.length > 3);
    return w && new RegExp('\\b' + w + '\\b', 'i').test(n);
  }) || null;
}

function tpDraft(ask, tpl) {
  const who = tpWho(ask.prompt);
  const { out: vals, why } = tpKnown(tpl, who);
  /* and what the sentence itself says (modules.js) */
  for (const [k, v] of Object.entries(typeof mxReadDeal === 'function' ? mxReadDeal(tpl, ask.prompt) : {})) { vals[k] = v; why[k] = 'your message'; }
  const unknown = (tpl.fields || []).filter(f => !vals[f.key]);

  rdSteps([
    { source: 'internal', query: `Read the ${tpl.name} template`,
      count: `${(tpl.fields || []).length} fields` },
    { source: 'internal',
      query: who ? `Looked up what we have on ${who}` : 'Looked in the repository for a counterparty',
      count: who ? (rdFacts(who).address ? 'address on file' : 'nothing on file')
        : 'none named' },
    { source: 'think', query: 'Filled what the record answers',
      count: `${Object.keys(vals).length} of ${(tpl.fields || []).length}` },
  ], (m) => {
    m.text = `${Object.keys(vals).length} of ${(tpl.fields || []).length} fields are answered `
      + 'already — ' + Object.keys(vals).slice(0, 3)
        .map(k => `${mxFieldLabel ? mxFieldLabel(tpl, k) : k} from ${why[k]}`).join(', ')
      + (unknown.length
        ? `. ${unknown.length} ${unknown.length === 1 ? 'is' : 'are'} about this deal and `
          + 'nothing on file answers them, so I will ask.'
        : '. Nothing is left to ask.');
    renderBot(m); paintThread();
    tpAsk(ask, tpl, vals, unknown, 0);
  });
}

/* one card per field, each saying what it changes — and never a
   guess: the option to leave it blank is always there, and a blank
   is marked in the document rather than filled with something
   plausible */
function tpAsk(ask, tpl, vals, unknown, n) {
  const f = unknown[n];
  if (!f) return tpMakeDoc(ask, tpl, vals);
  const guesses = tpGuesses(f, tpWho(ask.prompt));
  rdPick({
    title: f.label + '?',
    body: (f.hint ? `Like “${f.hint}”. ` : '')
      + 'Nothing in the record answers this one, so it is yours to say.',
    options: [
      ...guesses.map(g => ({ label: g.v, note: g.why })),
      { label: 'Leave it blank',
        note: 'It stays marked in the draft. A plausible value here is worse than an '
          + 'obvious gap, because the gap gets filled.' },
    ],
    note: (i) => i < guesses.length ? `${f.label}: ${guesses[i].v}.`
      : `${f.label} left blank, and marked.`,
    onPick: (i) => {
      if (i < guesses.length) {
        vals[f.key] = guesses[i].v;
        ask.prov = { ...(ask.prov || {}),
          [f.key]: { how: 'you', why: guesses[i].why } };
      }
      tpAsk(ask, tpl, vals, unknown, n + 1);
    },
  });
}

/* ── what a junior would put in front of you ─────────────────────
   A form asks you to supply a value. A junior brings one, says
   where it came from, and tells you what it would cost to be wrong
   \u2014 and then does what you say. The difference is entirely in the
   reasons attached to the options, which is why they are never
   dropped to save a line.

   Three sources, in the order a junior would use them: what we
   agreed with these people before (the strongest, because it is
   already survived a negotiation), what the ladder says, and what
   this field usually says. Each one is named on the option, so a
   recommendation can be disagreed with rather than accepted.
------------------------------------------------------------------ */
function tpFromRecord(f, who) {
  if (!who || typeof rdFile !== 'function') return null;
  const file = rdFile(who);
  if (!file || !file.prior.length) return null;
  const last = file.prior[0];
  const map = {
    term_years: ['three years', `the period in ${last.name}`],
    term: ['24 months', `the term we agreed in ${last.name}`],
    governing_law: ['England and Wales', `what ${last.name} says`],
  };
  const hit = map[f.key];
  return hit ? { v: hit[0], why: hit[1] + ', which they have signed before' } : null;
}

function tpFromLadder(f) {
  const pbs = typeof rdPlaybooks === 'function' ? rdPlaybooks() : [];
  const words = String(f.label).toLowerCase();
  for (const b of pbs) {
    for (const c of (b.clauses || [])) {
      const t = String(c.topic || '').toLowerCase();
      if (!t || !c.preferred) continue;
      if (!words.split(/\s+/).some(w => w.length > 3 && t.includes(w))) continue;
      return { v: String(c.preferred).slice(0, 70),
        why: `our starting position on ${c.topic.toLowerCase()}` };
    }
  }
  return null;
}

/* the two or three answers a lawyer would actually give, from the
   field's own hint and what we usually do */
const TP_COMMON = {
  term_years: [['three years', 'our usual confidentiality period'],
    ['five years', 'where they insist, and we can live with it']],
  purpose: [['evaluating a commercial partnership', 'the usual wording for early talks']],
  term: [['12 months', 'our standard initial term'], ['24 months', 'where they want longer']],
  seats: [], annual_fee: [],
};
function tpGuesses(f, who) {
  const out = [];
  const rec = tpFromRecord(f, who);
  if (rec) out.push(rec);
  const lad = tpFromLadder(f);
  if (lad && !out.some(x => x.v === lad.v)) out.push(lad);
  for (const [v, why] of (TP_COMMON[f.key] || [])) {
    if (!out.some(x => x.v === v)) out.push({ v, why });
  }
  if (!out.length && f.hint) out.push({ v: f.hint, why: 'what this field usually says' });
  return out.slice(0, 3);
}

/* ── the draft, against our own ladder ───────────────────────────
   The last thing a junior does before handing a draft over is read
   it against what we said we wanted. It costs nothing: the ladder
   already holds, for every clause, where we open and what we will
   not sign.

   And it is where the values that came from outside get caught. A
   number from the deal desk's spreadsheet or a sales person's
   email is not a position we took — nobody checked it against the
   playbook when they typed it, and by the time it is in the draft
   it looks exactly like one we chose. So each one is read against
   the rung it belongs to, and anything short of our position is
   said before the document is handed over rather than discovered
   in the negotiation.

   What it must not do is change anything. It is a reading of our
   own draft, not a second draft.
------------------------------------------------------------------ */
const TP_RUNG = {
  term_years: 'term of confidentiality',
  term: 'term and renewal',
  annual_fee: 'fees and payment',
  governing_law: 'governing law',
  purpose: 'use restrictions',
};

function tpCheck(tpl, vals, srcs) {
  const pbs = typeof rdPlaybooks === 'function' ? rdPlaybooks() : [];
  /* the ladder written for this kind of paper */
  const want = String(tpl.kind || '') + ' ' + String(tpl.name || '');
  const pb = pbs.find(b => new RegExp(b.name.split(/\s+/)[0], 'i').test(want))
    || pbs.find(b => /nda/i.test(want) && b.id === 'nda')
    || pbs[0];
  if (!pb) return null;
  const out = { pb, below: [], checked: 0, outside: [] };
  for (const f of (tpl.fields || [])) {
    const topic = TP_RUNG[f.key];
    if (!topic || !vals[f.key]) continue;
    const rung = (pb.clauses || []).find(c => String(c.topic || '').toLowerCase() === topic);
    if (!rung || !rung.preferred) continue;
    out.checked += 1;
    /* a number we can read is compared; anything else is reported
       as a value the ladder has a view on rather than judged */
    /* contracts write their numbers in words as often as in
       digits, and a check that only reads digits passes "two
       years" against a three-year position without a murmur */
    const WORDS = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7,
      eight: 8, nine: 9, ten: 10, twelve: 12, eighteen: 18, twenty: 20, thirty: 30,
      forty: 40, sixty: 60, ninety: 90 };
    const n = (t) => {
      const str = String(t).toLowerCase();
      const d = str.match(/\b(\d+(?:\.\d+)?)\b/);
      if (d) return +d[1];
      const w = Object.keys(WORDS).find(k => new RegExp('\\b' + k + '\\b').test(str));
      return w ? WORDS[w] : null;
    };
    const got = n(vals[f.key]), ours = n(rung.preferred);
    if (got != null && ours != null && got < ours) {
      out.below.push({ f, got: vals[f.key], ours: rung.preferred, topic: rung.topic,
        src: srcs?.[f.key] || null });
    }
  }
  return out;
}

function tpMakeDoc(ask, tpl, vals) {
  /* the counterparty can arrive in the sentence or in the values
     file; either way the document is named after them rather than
     after the word Draft */
  const who = tpWho(ask.prompt) || vals.counterparty || vals.customer || null;
  const blanks = (tpl.fields || []).filter(f => !vals[f.key]);
  rdSteps([{ source: 'skill', query: `Drafted ${tpl.name}`,
    count: blanks.length ? `${blanks.length} left blank` : 'complete' }], (m) => {
    const id = 'tp-' + tpl.id + '-' + (who || 'draft').toLowerCase().replace(/\W+/g, '-');
    ARTIFACTS[id] = {
      id, kind: 'doc', ext: 'docx',
      name: `${who || 'Draft'} — ${tpl.name}`,
      sub: `From ${tpl.name} v${typeof mxTplVer === 'function' ? mxTplVer(tpl) : 1}`,
      /* ── the fields, carried onto the document ──────────────
         Every field of the template, filled or not, with where its
         value came from. The panel beside the draft reads this: it is
         the one place that knows a value's provenance after the chat
         message has scrolled away. */
      fields: (tpl.fields || []).map(f => ({
        key: f.key, label: f.label, value: vals[f.key] || '',
        how: vals[f.key] ? ((ask.prov || {})[f.key]?.how || 'ours') : 'gap',
        file: (ask.prov || {})[f.key]?.file || null,
        quote: (ask.prov || {})[f.key]?.quote || null,
      })),
      versions: [{ name: 'First draft', when: 'Just now', by: 'Clavia',
        blocks: typeof mxDraftBlocks === 'function' ? mxDraftBlocks(tpl, vals, ask.prov)
          : [{ t: 'p', v: tpl.name }] }],
    };
    /* what a junior says when they hand it over: not what they did,
       which you can see, but what they would want you to look at */
    const file = who && typeof rdFile === 'function' ? rdFile(who) : null;
    const raise = [];
    if (blanks.length) {
      raise.push(`${blanks.map(b => b.label.toLowerCase()).join(' and ')} `
        + `${blanks.length === 1 ? 'is' : 'are'} still open, and I have left `
        + `${blanks.length === 1 ? 'it' : 'them'} marked rather than guessed`);
    }
    if (file && file.prior.length) {
      raise.push(`we have ${file.prior.length} agreement${file.prior.length === 1 ? '' : 's'} `
        + `with ${file.party} already — ${file.prior[0].name} is the closest, and it is `
        + 'worth being consistent with it unless you mean not to be');
    }
    if (ask.valFile) {
      raise.push(`the values came out of ${ask.valFile}, so they are the deal desk\u2019s `
        + 'numbers rather than ours \u2014 the ones that bind us are worth a second look');
    }
    const note = raise.length
      ? ' What I would put in front of you: ' + raise.join('; ') + '.'
      : '';
    /* ── the answer as points ──────────────────────────────────
       What was filled, with what, and from where. A paragraph of
       that is unreadable and unauditable at once, and the source
       is the half that matters: "Counterparty: Northwind Traders"
       is a fact, and "from the deal sheet" is the reason anybody
       should believe it. */
    const cites = [];
    const cite = (c) => { cites.push(c); return `[${cites.length}]`; };
    const prov = ask.prov || {};
    /* why each of the record-filled ones was filled that way: the
       same reading tpDraft did, which is cheap and keeps the two
       from ever disagreeing */
    const { why } = tpKnown(tpl, who);
    /* ── the four things a field can be ───────────────────
       Read out of somebody's document, our standard on every one of
       these, said by you, or not filled at all. The document
       underlines each of them in its own ink and the pill carries the
       same distinction, so the draft and the list agree without
       either of them having to explain it. */
    const SRC = {
      file: (pr) => `From ${pr.file}`,
      you: () => 'You said so',
    };
    const filled = (tpl.fields || []).filter(f => vals[f.key]);
    const out = [];
    out.push(`Drafted from ${tpl.name}${cite({ kind: 'tpl', tpl, title: tpl.name,
      label: 'template', source: 'internal' })}. `
      + `${filled.length} of ${(tpl.fields || []).length} fields filled`
      + (blanks.length ? `, ${blanks.length} left open` : '') + '.');
    if (filled.length) {
      out.push('**Filled**');
      /* ── the source goes on the pointer, not on the line ─────
         Seven fields each followed by "— from Northwind — deal
         sheet.xlsx" is the same seven words said seven times, and it
         pushes the values themselves into the second half of the
         line. The pill says which kind of reason it is; the pointer
         says which document, and which sentence in it. */
      out.push(filled.slice(0, 7).map(f => {
        const pr = prov[f.key] || {};
        const how = (SRC[pr.how] ? SRC[pr.how](pr) : (why[f.key] || 'Our standard'));
        /* the pill names the record it came out of, the way the record
           is named everywhere else — the file by its file name, our
           own position by what it is. The tip is the sentence: what
           kind of source that is, and the words it was read from. */
        /* short enough to sit in a line of prose: a file is known by
           the thing it is, not by the party and the extension */
        const short = (n) => String(n || '').split(/\s—\s|\s-\s/).pop()
          .replace(/\.(xlsx|xls|csv|docx|doc|pdf|txt|md)$/i, '').trim() || 'the file';
        const label = pr.how === 'file' ? short(pr.file)
          : pr.how === 'you' ? 'you said so' : 'our standard';
        const cap = (t) => t ? t[0].toUpperCase() + t.slice(1) : t;
        const tip = pr.how === 'file'
          ? `Read from ${pr.file}${pr.quote ? ` \u2014 \u201c${pr.quote}\u201d` : ''}`
          : pr.how === 'you' ? 'You gave this in the chat, so it is not from the record.'
          : cap(why[f.key] || 'ours, and the same on every one of these') + '.';
        return `- ${f.label}: ${vals[f.key]}`
          + cite({ kind: 'prov', f, v: vals[f.key], p: pr, why: why[f.key],
              title: `${f.label} \u00b7 ${how}`, from: tip, label,
              source: pr.how === 'file' ? 'sheet' : pr.how === 'you' ? 'edit' : 'internal' });
      }).join('\n'));
    }
    if (blanks.length) {
      out.push('**Left open**');
      out.push(blanks.map(b2 => `- ${b2.label} \u2014 nothing in the record answers it, and `
        + 'a plausible value here is worse than an obvious gap'
        + cite({ kind: 'prov', f: b2, p: {}, label: 'not filled',
            title: `${b2.label} \u00b7 not filled`,
            from: 'Left as a marked gap in the draft, so it cannot be signed '
              + 'past by accident.' })).join('\n'));
    }
    m.cites = cites;
    m.text = out.join('\n\n') + '\n\n'
      + ('Nothing is sent, and nothing is signed.' + note).trim();
    /* read against our own ladder before it is handed over */
    const chk = tpCheck(tpl, vals, ask.srcs);
    if (chk && chk.checked) {
      m.text += chk.below.length
        ? ` Read against the ${chk.pb.name} playbook: `
          /* the ladder's wording is a paragraph; what belongs in a
             sentence is the part that differs */
          + chk.below.map(b => `${b.topic.toLowerCase()} is ${b.got} and our position is `
            + `${String(b.ours).split(/[,.]/)[0].toLowerCase().trim()}`
            + (b.src ? `, which came from ${b.src} rather than from us` : '')).join('; ')
          + '. The draft is left as it is \u2014 moving it is your call.'
        : ` Read against the ${chk.pb.name} playbook: nothing in the draft sits below our `
          + 'position.';
    }
    m.artifact = id;
    /* the same offer the redline journey makes, for the same reason */
    if (who) m.fileTo = { doc: `${who} — ${tpl.name}`, pb: null };
    /* and, where the template came out of a file, the offer to keep
       it \u2014 pressed, never assumed (D4) */
    if (tpl.fromFile) m.keepTpl = tpl;
    /* and the note it goes out with, offered rather than written */
    m.mailFor = { tpl, vals, who, blanks };
    renderBot(m); paintThread();
  });
}

/* ── the note that sends our draft ───────────────────────────────
   The mirror of the redline's covering note, and it differs in the
   one way that matters: this document is ours, so the email is the
   first thing the other side reads about it.

   Three rules, the same shape as the other one:
     · A draft, with nobody on it. Never sent (D4), and an address
       is the one field a plausible guess cannot be taken back from.
     · Never our ladder. "Our standard form" is a sentence; "our
       fallback is forty-five days" is a negotiating position, and
       the difference is the whole value of writing this here
       rather than in a blank compose window.
     · A blank in the draft is said, not hidden. A document sent
       with [Initial term] still in it is embarrassing; a document
       sent with a date somebody invented is worse. The note names
       what is open and asks for it.
------------------------------------------------------------------ */
function tpDraftMail(tpl, vals, who, blanks) {
  const id = 'tp-mail-' + tpl.id + '-' + String(who || 'draft').toLowerCase().replace(/\W+/g, '-');
  const esc = (t) => String(t == null ? '' : t)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const name = `${who || 'Draft'} — ${tpl.name}`;
  const open = (blanks || []).map(b => b.label.toLowerCase());
  ARTIFACTS[id] = {
    id, kind: 'mail', ext: '',
    name: `${name} — covering note`,
    sub: who ? `Draft · to ${who}` : 'Draft · no recipient yet',
    to: [], cc: [],
    subject: `${who ? who + ' — ' : ''}${tpl.name}`,
    blocks: [
      { t: 'p', v: 'Hello,' },
      { t: 'p', v: `Attached is our ${esc(tpl.name.toLowerCase())}`
        + (vals.purpose ? `, for ${esc(vals.purpose)}` : '') + '. '
        + 'It is our usual form, so the quickest route is usually comments on it rather '
        + 'than a redraft.' },
      open.length
        ? { t: 'p', v: 'We have left '
            + esc(open.length > 1
              ? open.slice(0, -1).join(', ') + ' and ' + open[open.length - 1]
              : open[0])
            + ` open — could you confirm ${open.length === 1 ? 'it' : 'those'} and we will `
            + 'fill it in on signature?' }
        : null,
      { t: 'p', v: 'Any questions, happy to talk them through.' },
      { t: 'p', v: 'Best regards,' },
    ].filter(Boolean),
  };
  return id;
}

/* ── making a template ───────────────────────────────────────── */
function tpMake(ask) {
  const { docs, pbs } = typeof rdParts === 'function' ? rdParts(ask.pills)
    : { docs: [], pbs: [] };
  /* Nothing attached is not a fourth way to make a template, it is
     a missing input. Drafting one from house style produces a
     document that looks like a template and holds none of our
     positions \u2014 and the person who uses it next has no way to tell.
     So it asks for something to build from. */
  if (!docs.length && !pbs.length) return tpMakeFrom(ask);
  const from = docs.length > 1 ? 'many' : pbs.length ? 'playbook' : 'one';
  rdSteps([
    { source: 'internal',
      query: { many: `Read ${docs.length} agreements of this kind`,
        one: `Read ${docs[0] || 'the document'}`,
        playbook: `Read the ${pbs[0]?.name || ''} playbook` }[from],
      count: { many: `${docs.length} documents`, one: '1 document',
        playbook: `${(pbs[0]?.clauses || []).length} positions` }[from] },
    { source: 'think',
      query: from === 'many' ? 'Compared them clause by clause'
        : 'Worked out what is fixed and what changes every time',
      count: from === 'many' ? 'what is always the same' : 'read' },
  ], (m) => {
    m.text = {
      many: 'Several agreements of one kind are the best thing to build a template from: '
        + 'what they all say is the template, and what differs between them is a field. '
        + 'Here is that split — nothing is saved until you agree it.',
      one: 'One document can only tell me what it says, not which parts were negotiated and '
        + 'which were never argued about. So I have marked what reads as fixed and what '
        + 'reads as per-deal, and the second list is a guess worth checking.',
      playbook: 'Built from the playbook: every clause at our starting position, with the '
        + 'fallback wording kept as the alternative rather than thrown away. '
        + 'A template built this way opens where we would open.',
    }[from];
    renderBot(m); paintThread();
    tpFieldsCard(ask, from, tpSplit(from, docs, pbs), null);
  });
}

/* ── nothing to build it from ────────────────────────────────────
   The one answer a template-maker must not give is a template. A
   document invented from house style looks exactly like one built
   from fifty signed agreements, holds none of our positions, and
   the next person to draft from it cannot tell the difference.
   So: what it needs, and the three places it can come from.
------------------------------------------------------------------ */
function tpMakeFrom(ask) {
  const pbs = typeof rdPlaybooks === 'function' ? rdPlaybooks() : [];
  rdPick({
    title: 'What should I build it from?',
    body: 'I will not invent one. A template written from nothing looks exactly like a '
      + 'template built from fifty signed agreements, holds none of our positions, and '
      + 'the next person to draft from it cannot tell which they have.',
    options: [
      { label: 'Agreements we have signed',
        note: 'Attach several of one kind with +. What they all say becomes the template, '
          + 'and what differs becomes a field \u2014 the strongest way.' },
      { label: 'One document I will attach',
        note: 'An old form or somebody\u2019s precedent. I read it and mark what changes '
          + 'per deal, which is a guess worth checking.' },
      { label: `Our ${pbs[0]?.name || 'playbook'}`,
        note: 'Every clause at our starting position, with the fallback wording kept '
          + 'beside it as the alternative.' },
    ],
    note: (i) => ['Waiting for the agreements.', 'Waiting for the document.',
      `Building it from the ${pbs[0]?.name || 'playbook'}.`][i],
    onPick: (i) => {
      if (i === 2 && pbs[0]) {
        return tpMake({ ...ask, pills: [...(ask.pills || []),
          { kind: 'source', icon: 'playbooks', label: pbs[0].name }] });
      }
      const m = { role: 'bot', steps: [], text: i === 0
        ? 'Add them with + and ask again. Three or four of one kind is enough: fewer than '
          + 'that and what looks constant is just what those two happened to agree on.'
        : 'Add it with + and ask again.', thinking: false };
      thread.messages.push(m); renderBot(m); paintThread();
    },
  });
}

/* what becomes a field, what stays fixed, and what is an alternative */
const TP_ROLE = {
  fixed: { label: 'Fixed text', note: 'The same in every one of these.' },
  field: { label: 'A field', note: 'Different every time, so it is asked for.' },
  alt: { label: 'An alternative', note: 'Held beside the clause, to swap in when a deal needs it.' },
  out: { label: 'Left out', note: 'Not carried into the template.' },
};

/* ── our words, explaining themselves ───────────────────────────
   "Fixed text" and "a field" are ours, not a lawyer's. They look
   self-evident and they are not: the question is not whether the
   words change but whether they change *per deal*, and the cost of
   reading that wrong runs in opposite directions. So each one says
   what it means, what happens to it, and what it costs to get
   wrong \u2014 on hover, where the word is.
------------------------------------------------------------------ */
const TP_ROLE_SAY = {
  fixed: ['Carried into every document word for word, and never asked about.',
    'If it should have been a field, the first draft carries the last deal\u2019s '
    + 'counterparty, their term and their numbers \u2014 and it looks finished.'],
  field: ['Left blank in the template and asked for each time, or filled from the record '
    + 'when the record holds it.',
    'If it should have been fixed, every drafter is asked a question that has one right '
    + 'answer, and sooner or later one of them gets it wrong.'],
  alt: ['Kept beside the clause, not in it. Swapped in for the deals that need it, and '
    + 'never drafted by default.',
    'It is where a playbook\u2019s fallback wording goes, so a concession we have already '
    + 'agreed to is one click away rather than written from scratch.'],
  out: ['Not carried into the template at all.',
    'The right answer for the bits of somebody else\u2019s document that were about their '
    + 'deal \u2014 their signature block, their schedule of fees.'],
};
function tpRoleCard(k) {
  const r = TP_ROLE[k]; const say = TP_ROLE_SAY[k];
  if (!r || !say) return null;
  return h('div', {},
    h('p', { class: 'rd-hov-t' }, r.label),
    h('p', { class: 'rd-hov-c' },
      h('span', { class: 'rd-hov-k' }, 'What we mean by it'), say[0]),
    h('p', { class: 'rd-hov-x' }, say[1]));
}

function tpSplit(from, docs, pbs) {
  const pb = pbs[0] || (typeof rdPlaybooks === 'function' ? rdPlaybooks()[0] : null);
  const cl = (pb?.clauses || []).slice(0, 8);
  const rows = cl.map((c, i) => ({
    name: c.topic,
    text: (c.preferred || '').slice(0, 120),
    role: 'fixed', why: 'said the same way in all of them',
  }));
  /* the things that are different in every agreement are the fields,
     and they are the ones nobody should have to retype */
  const fields = [
    ['Counterparty', 'the other side’s name', 'their name'],
    ['Counterparty address', 'their registered address', 'their address'],
    ['Effective date', 'the date it starts', 'the date'],
    ['Term', 'how long it runs', 'how long'],
    ['Fee', 'what it costs', 'the money'],
  ].map(([name, why, text]) => ({ name, text, role: 'field', why }));
  if (from === 'playbook') {
    for (const c of cl) {
      if (!c.fallback) continue;
      rows.push({ name: c.topic + ' — fallback wording', text: String(c.fallback).slice(0, 120),
        role: 'alt', why: 'the playbook holds it, so the template keeps it' });
    }
  }
  return [...rows, ...fields];
}

function renderFields(a) {
  const el = h('div', { class: 'mp' });
  const KEYS = ['fixed', 'field', 'alt', 'out'];
  const paint = () => {
    el.replaceChildren();
    const rows = a.rows;
    const n = (k) => rows.filter(r => r.role === k).length;
    el.append(h('div', { class: 'mp-head' },
      h('h2', { class: 'mp-t' }, 'What becomes a field'),
      h('p', { class: 'mp-s' }, `${n('fixed')} passages read as fixed, ${n('field')} as `
        + `fields${n('alt') ? `, ${n('alt')} kept as alternatives` : ''}. `
        + 'Fixed text is carried word for word and never asked about; a field is left blank '
        + 'and filled per deal. The underlined words are ours \u2014 hover one to see what '
        + 'each costs to get wrong. Everything drafted from this template inherits the '
        + 'split.'
        + (a.ask?.valFile
          /* where the values are already in hand, the two surfaces
             are one sequence and should read as one */
          ? ` After this I will show you which value in \u201c${a.ask.valFile}\u201d answers `
            + 'which of these fields.' : ''))));
    el.append(h('div', { class: 'mp-list' }, ...rows.map((r) => {
      const pick = h('button', {
        class: 'mp-pick' + (r.role === 'out' ? ' is-none' : ''), type: 'button',
        'aria-haspopup': 'menu',
        onclick: (e) => {
          e.stopPropagation();
          menu(e.currentTarget, KEYS.map(k => ({
            label: TP_ROLE[k].label,
            run: () => { r.role = k; r.fixed = true; paint(); },
          })));
        },
      }, h('span', { class: 'mp-con' }, TP_ROLE[r.role].label),
        h('span', { class: 'caret', 'aria-hidden': 'true' }));
      /* the same promise the playbook's rungs make: there is more
         here if you look */
      if (typeof rdHover === 'function') rdHover(pick, () => tpRoleCard(r.role));
      return h('div', { class: 'rd-map-row mp-wide' + (r.role === 'out' ? ' is-none' : '')
          + (r.fixed ? ' is-fixed' : '') },
        h('span', { class: 'rd-map-rung mp-sent' }, r.name,
          r.text ? h('span', { class: 'mp-why mp-why-q' },
            '“' + r.text + '…”') : null),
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
      if (!ok) return;
      /* read out of a file for a draft: the reading was the gate, so
         it goes on to the draft and offers to keep the template at
         the end rather than saving one nobody asked for */
      if (a.onAgreed) return a.onAgreed();
      tpSave(a);
    };
    if (a.settled != null) settle(a.settled);
    else {
      foot.append(
        h('span', { class: 'mp-note' }, 'Saved as a draft template when you agree it, and '
          + 'live for everyone only when you publish it.'),
        h('button', { class: 'btn btn--ghost', type: 'button', onclick: () => settle(false) }, 'Leave it for now'),
        h('button', { class: 'btn btn--primary', type: 'button', onclick: () => settle(true) }, 'That is right'));
    }
    el.append(foot);
  };
  paint();
  return el;
}


/* ── the two drafting readings, asked in the thread ──────────────
   Making a template is a reading ("this passage is fixed, this one
   changes per deal") and drafting from values is a pairing ("their
   word for it answers our field"). Both were published as surfaces
   of their own, which put a form in front of a lawyer before any
   document existed. They are the same card as the redline's
   pairing, said in the conversation.
------------------------------------------------------------------ */
function tpFieldsCard(ask, from, rows, onAgreed) {
  const KEYS = ['fixed', 'field', 'alt'];
  const items = rows.map(r => ({
    r, on: r.role !== 'out', need: /guess|may |might/i.test(r.why || ''),
    reason: /guess|may |might/i.test(r.why || '') ? r.why : '',
    left: { text: r.name, hover: () => h('div', {},
      h('p', { class: 'rd-hov-t' }, r.name),
      r.text ? h('p', { class: 'rd-hov-x' }, r.text) : null,
      r.why ? h('p', { class: 'rd-hov-c' }, r.why) : null) },
    right: {
      get text() { return TP_ROLE[r.role === 'out' ? 'fixed' : r.role].label; },
      hover: () => tpRoleCard(r.role),
      menu: () => KEYS.map(k => ({ label: TP_ROLE[k].label, tick: r.role === k,
        hover: () => tpRoleCard(k), run: () => { r.role = k; } })),
    },
  }));
  adCard({
    title: 'What becomes a field',
    body: 'Fixed text is carried word for word and never asked about; a field is left '
      + 'blank and filled per deal. Untick anything the template should leave out, or '
      + 'change what it is. Everything drafted from this inherits the split.'
      + (ask?.valFile ? ` After this I will show you which value in \u201c${ask.valFile}\u201d `
        + 'answers which of these fields.' : ''),
    head: ['In the document', 'Read as'],
    one: 'passage', many: 'passages', apply: 'Use', done: 'kept',
    rows: items,
    onApply: () => {
      for (const it of items) if (!it.on) it.r.role = 'out';
      const a = { rows, from, ask };
      if (onAgreed) return onAgreed();
      tpSave(a);
    },
  });
}

function tpFieldsArtifact(ask, from, docs, pbs) {
  const id = 'tp-fields-' + from;
  ARTIFACTS[id] = {
    id, kind: 'fields', ext: '',
    name: 'What becomes a field',
    sub: from === 'many' ? `${docs.length} agreements read` : 'one reading',
    rows: tpSplit(from, docs, pbs), from, ask,
  };
  return id;
}

/* a template made in a chat is a draft until a person publishes it */
function tpSave(a) {
  const name = (a.ask?.prompt || '').match(/template (?:for|of) ([^.,]+)/i)?.[1]?.trim();
  const tpl = {
    id: 'tpl-' + Date.now().toString(36),
    name: (name ? name[0].toUpperCase() + name.slice(1) : 'New template'),
    kind: 'Agreement', status: 'draft', owner: typeof USER !== 'undefined' ? USER.name : 'You',
    updated: new Date().toISOString(), used: 0,
    description: 'Made in a chat, from ' + (a.from === 'many' ? 'several signed agreements'
      : a.from === 'playbook' ? 'the playbook' : a.from === 'one' ? 'one document' : 'a description'),
    fields: a.rows.filter(r => r.role === 'field').map(r => ({
      key: r.name.toLowerCase().replace(/\W+/g, '_'), label: r.name, hint: r.text })),
    body: a.rows.filter(r => r.role === 'fixed').map(r => ({ h: r.name })),
  };
  try { mxData().templates.unshift(tpl); save(); } catch {}
  const m = { role: 'bot', steps: [], text: '', thinking: false };
  thread.messages.push(m);
  m.text = `Saved as a draft template: “${tpl.name}”, ${tpl.fields.length} fields. `
    + 'You can draft from it now; nobody else sees it until you publish it, because a '
    + 'template that goes live on its own is one nobody has read.';
  m.publishTpl = tpl;
  paintThread();
}

/* ── a file full of values ───────────────────────────────────────
   "Here are the numbers, draft it." A spreadsheet from the deal
   desk, a filled-in form from sales, a term sheet as a PDF. The
   values exist; what does not exist is the certainty that their
   word for a thing is our word for it.

   Their "Contract value" could be our annual fee or the whole term
   committed. Their "Term" could be the initial term or the total
   including renewals. Reading those two wrong produces a contract
   that is wrong by a factor of three and reads perfectly, so the
   pairing is shown and agreed exactly like the clause mapping is.

   Three things the pairing has to say, and only one of them is the
   obvious one:
     · what paired, and to which field
     · what the file holds that the template has no field for —
       usually the sign that we are drafting the wrong document
     · what the template needs and the file does not answer, which
       goes on to be asked one card at a time
------------------------------------------------------------------ */
const TP_VALUE_FILES = {
  'Northwind — deal sheet.xlsx': [
    ['Customer', 'Northwind Traders'],
    ['Registered office', '200 Lakeside Drive, Seattle WA, United States'],
    ['Start date', '1 January 2027'],
    ['Contract value', '£240,000 a year'],
    ['Term', '24 months'],
    ['Confidentiality', 'three years'],
    ['Purpose', 'evaluating a data analytics partnership'],
    ['Deal owner', 'Priya Raman'],
    ['Opportunity ID', 'OPP-44817'],
  ],
};
/* ── and the ones that arrive in a sentence ──────────────────────
   More often than a spreadsheet: sales writes the details in the
   body of an email. The job is the same with one difference that
   matters — a spreadsheet's cell is a value, and a sentence is a
   value somebody wrote in passing. "Should be about 24 months" is
   not 24 months.

   So each value read out of prose carries the sentence it came
   from, and the pairing shows it. The lawyer is not checking the
   reading; they are checking whether the sales person meant it.
------------------------------------------------------------------ */
const TP_EMAILS = {
  'Re: Northwind — details for the NDA': [
    ['Customer', 'Northwind Traders', 'Deal is with Northwind Traders (the Seattle one, not Northwind Ltd).'],
    ['Registered office', '200 Lakeside Drive, Seattle WA, United States',
      'Their office is 200 Lakeside Drive, Seattle WA.'],
    ['Start date', '1 January 2027', 'They want it to start 1 Jan.'],
    ['Purpose', 'evaluating a data analytics partnership',
      'It is for the data analytics partnership we talked about.'],
    ['Confidentiality', 'two years', 'Two years on confidentiality should be fine.'],
    ['Term', '24 months', 'Term should be about 24 months I think.'],
    ['Signed by', 'their VP Legal, Dana Whitfield', 'Dana Whitfield (VP Legal) signs on their side.'],
  ],
};
const tpIsEmail = (n) => /^(re|fwd):/i.test(String(n));
const tpValuesOf = (name) => TP_EMAILS[name] || TP_VALUE_FILES[name]
  || TP_VALUE_FILES['Northwind — deal sheet.xlsx'];

const TP_VALUE_FILE = /\.(xlsx?|csv|numbers|docx?|pdf)$/i;
/* a file of values is not a template: a sheet never is, and a
   document is only one when the ask says so */
const tpLooksLikeValues = (n) => /\.(xlsx?|csv|numbers)$/i.test(String(n))
  || /deal sheet|term sheet|values|fields|intake form|filled|completed form/i.test(String(n))
  /* an email carries the details far more often than it carries a
     template, so that is the reading unless the subject says
     otherwise */
  || (tpIsEmail(n) && !/template|precedent|\bform\b|standard/i.test(String(n)));

/* The deal desk's words for our fields. This is a word list, and
   the skill is explicit about what a word list may do: raise a
   candidate, never settle one. It is why the pairing is a surface
   with a dropdown on every row rather than a step that happens
   quietly \u2014 the list gets "Customer" to "Counterparty", and the
   person gets the final say on whether "Term" meant the initial
   term or the whole committed period.
------------------------------------------------------------------ */
const TP_SYN = {
  counterparty: ['customer', 'client', 'other party', 'supplier', 'vendor', 'company',
    'buyer', 'partner'],
  counterparty_address: ['registered office', 'address', 'their address', 'registered address',
    'office'],
  effective_date: ['start date', 'commencement', 'commencement date', 'signature date',
    'start'],
  term_years: ['confidentiality', 'confidentiality period', 'survival', 'how long'],
  term: ['term', 'initial term', 'duration', 'contract length'],
  purpose: ['purpose', 'use', 'reason', 'what it is for'],
  signatory: ['signatory', 'our signer', 'signed by'],
  annual_fee: ['contract value', 'fee', 'price', 'annual value', 'value'],
  governing_law: ['law', 'jurisdiction', 'governing law'],
};
function tpSynScore(label, f) {
  const l = String(label).toLowerCase().trim();
  const words = TP_SYN[f.key] || [];
  if (words.some(w => l === w)) return .85;
  if (words.some(w => l.includes(w) || w.includes(l))) return .75;
  return 0;
}

function tpPairValues(tpl, rows) {
  const fields = (tpl.fields || []);
  const used = new Set();
  const pairs = rows.map(([label, value, quote]) => {
    let best = null, score = 0;
    for (const f of fields) {
      if (used.has(f.key)) continue;
      const s = Math.max(
        typeof rdTopicScore === 'function' ? rdTopicScore(label, f.label)
          : (label.toLowerCase() === f.label.toLowerCase() ? 1 : 0),
        tpSynScore(label, f));
      if (s > score) { score = s; best = f; }
    }
    if (best && score >= .6) used.add(best.key);
    return { label, value, quote, f: score >= .6 ? best : null, sure: score };
  });
  const missing = fields.filter(f => !used.has(f.key));
  return { pairs, missing };
}

function renderVals(a) {
  const el = h('div', { class: 'mp' });
  const paint = () => {
    el.replaceChildren();
    const { pairs, missing } = a;
    const spare = pairs.filter(p => !p.f);
    const near = pairs.filter(p => p.f && p.sure < 1);
    el.append(h('div', { class: 'mp-head' },
      h('h2', { class: 'mp-t' }, 'What in the file answers what'),
      h('p', { class: 'mp-s' }, `${a.file} against the ${a.tplName} template. `
        + 'Their word for a thing is not always our word for it, and reading one wrong '
        + 'produces a contract that is wrong and reads perfectly.')));
    if (spare.length || missing.length || near.length) {
      el.append(h('p', { class: 'mp-flag' }, 'Worth a look: '
        + [near.length ? `${near.length} paired on meaning` : null,
           spare.length ? `${spare.length} in the file with no field` : null,
           missing.length ? `${missing.length} the template needs and the file does not answer` : null]
          .filter(Boolean).join(' · ')));
    }

    el.append(h('p', { class: 'mp-sec' }, 'In the file'));
    el.append(h('div', { class: 'mp-list' }, ...pairs.map((p) => {
      const pick = h('button', {
        class: 'mp-pick' + (p.f ? '' : ' is-none'), type: 'button', 'aria-haspopup': 'menu',
        onclick: (e) => {
          e.stopPropagation();
          menu(e.currentTarget, [
            { label: 'Not used', run: () => { p.f = null; p.fixed = true; paint(); } },
            { rule: true },
            ...(a.fields || []).map(f => ({ label: f.label,
              run: () => { p.f = f; p.sure = 1; p.fixed = true; paint(); } })),
          ]);
        },
      /* no "read as the same thing" chip: the row already shows
         their word on the left and ours on the right, so saying it
         was a reading is saying what the arrow says. The count at
         the top still carries how many were paired on meaning. */
      }, h('span', { class: 'mp-con' }, p.f ? p.f.label : 'no field for this'),
        h('span', { class: 'caret', 'aria-hidden': 'true' }));
      return h('div', { class: 'rd-map-row mp-wide' + (p.f ? '' : ' is-none')
          + (p.fixed ? ' is-fixed' : '') },
        h('span', { class: 'rd-map-rung mp-sent' }, p.label,
          h('span', { class: 'mp-why mp-why-q' }, '“' + p.value + '”'),
          /* where it came from, when it came out of a sentence: the
             lawyer is not checking my reading, they are checking
             whether the sales person meant it */
          p.quote ? h('span', { class: 'mp-why' + (p.hedged ? '' : ' mp-why-q') },
            (p.hedged ? 'hedged — they wrote: “' : 'they wrote: “') + p.quote + '”') : null),
        h('span', { class: 'rd-map-arrow', 'aria-hidden': 'true' }, '→'),
        pick);
    })));

    if (missing.length) {
      el.append(h('p', { class: 'mp-gap' },
        h('span', { class: 'mp-gap-k' }, `${missing.length} the file does not answer`),
        missing.map(f => f.label).join(', ')
        + ' — I will ask about each of those, one at a time, after this.'));
    }

    const foot = h('div', { class: 'mp-foot' });
    const settle = (ok) => {
      foot.replaceChildren(h('span', { class: 'mp-done' },
        h('span', { class: 'rd-tick', 'aria-hidden': 'true',
          html: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" '
              + 'stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg>' }),
        ok ? 'Agreed' : 'Left for now'));
      a.settled = ok;
      if (ok) a.onSettle?.(pairs);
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

async function tpFromValues(ask, tpl) {
  const files = ask.valFiles?.length ? ask.valFiles : [ask.valFile];
  const found = await tpReadSources(files, tpl);
  const file = (found.read.length ? found.read : files).join(' and ');
  if (!found.pairs.length) {
    return rdSteps([{ source: 'internal', query: `Opened ${files.join(' and ')}`, count: found.read.length ? 'no values found' : 'could not read it' }], (m) => {
      m.text = (found.read.length
        ? `I read ${file} and found nothing that answers a field in ${tpl.name}. `
        : `I could not read ${file}: this prototype opens Word and text files from your computer, not PDFs or spreadsheets. `)
        + 'Nothing is carried over from it; I will ask for the values.';
      renderBot(m); paintThread();
      tpDraft(ask, tpl);
    });
  }
  const pairs = [...found.pairs, ...found.stray];
  const used = new Set(found.pairs.map(p => p.f.key));
  const missing = (tpl.fields || []).filter(f => !used.has(f.key));
  const stray = found.stray.map(p => p.label);
  rdSteps([
    { source: 'internal', query: `Read ${file}`, count: `${pairs.length} values`,
      ms: 1150 },
    { source: 'think', query: `Matched them to the ${tpl.name} fields`,
      count: `${found.pairs.length} of ${(tpl.fields || []).length} fields`, ms: 900,
      sub: stray.length ? {
        label: `${stray.length} it could not place`,
        text: `Nothing in ${tpl.name} asks for ${stray.join(', ')}. They are on the card with the fields unset, `
          + 'so they can be pointed at one or left out \u2014 a value nothing asks for is not an error.',
      } : null },
  ], (m) => {
    m.text = `${file} answers ${found.pairs.length} of the ${(tpl.fields || []).length} fields in ${tpl.name}`
      + (missing.length ? `; ${missing.length} ${missing.length === 1 ? 'is' : 'are'} left over` : '')
      + (found.unread.length ? `. I could not read ${found.unread.join(' or ')}` : '')
      + '. Here is what fills what, before anything is drafted.';
    renderBot(m); paintThread();
    /* the pairing, in the thread: their word for a thing against our
       field, with the sentence it came from on the value and the
       field changeable where the match is a guess */
    const items = pairs.map(p => ({
      p, on: !!p.f && !p.hedged,
      left: { text: `${p.label}: ${p.value}`, hover: () => h('div', {},
        h('p', { class: 'rd-hov-t' }, p.label),
        p.quote ? h('p', { class: 'rd-hov-x' }, '\u201c' + p.quote + '\u201d') : null,
        h('p', { class: 'rd-hov-c' }, 'From ' + (p.file || file))) },
      right: {
        get text() { return p.f ? p.f.label : 'Not a field'; },
        get empty() { return !p.f; },
        menu: () => [
          ...(tpl.fields || []).map(f => ({ label: f.label, tick: p.f?.key === f.key,
            run: () => { p.f = f; } })),
          { rule: true },
          { label: 'Not a field', run: () => { p.f = null; } },
        ],
      },
      need: !!p.hedged || !p.f,
      reason: p.hedged
        ? 'The sentence it came from hedges it' + (p.quote ? `: \u201c${p.quote}\u201d. ` : '. ')
          + 'A hedge is a proposal, and a proposal typed into a contract reads as agreed.'
        : (!p.f ? 'Nothing in the template matches this value. Point it at a field if one '
          + 'of them is what they meant, or leave it out.' : ''),
    }));
    adCard({
      title: 'What in the file answers what',
      /* the two counts, which is what you want to know before reading
         twenty rows — not a paragraph explaining what a tick does */
      body: `${pairs.filter(p => p.f && !p.hedged).length} values in ${file} match a field `
        + `in ${tpl.name}.`
        + (pairs.filter(p => !p.f || p.hedged).length
          ? ` ${pairs.filter(p => !p.f || p.hedged).length} more need a field before they `
            + 'can be used.' : ''),
      head: ['In the file', 'Fills'],
      one: 'value', many: 'values', apply: 'Use',
      askTip: `Nothing in ${tpl.name} asks for this. Pick a field to use it.`,
      rows: items,
      quiet: (rs) => `Every value in ${file} answers a field by name \u2014 `
        + `${rs.filter(r => r.on).length} of them, nothing hedged and nothing left over.`,
      /* ── a field nothing answers is a question, not a row ───
         These were listed as "nothing answers this" against the
         field's name, and then the journey asked for every one of
         them anyway, one at a time, with what it knows and what it
         does not. The card is for the pairing; the blanks are
         asked. */
      onApply: () => {
        const vals = {}; const srcs = {}; const prov = {};
        for (const it of items) {
          const p = it.p;
          if (!it.on || !p.f) continue;
          vals[p.f.key] = p.value; srcs[p.f.key] = p.file || file;
          prov[p.f.key] = { how: 'file', file: p.file || file, quote: p.quote, label: p.label };
        }
        ask = { ...ask, srcs, prov };
        for (const [k, v] of Object.entries(typeof mxReadDeal === 'function' ? mxReadDeal(tpl, ask.prompt) : {})) if (!vals[k]) vals[k] = v;
        const known = tpKnown(tpl, tpWho(ask.prompt) || vals.counterparty);
        for (const k of Object.keys(known.out)) if (!vals[k]) vals[k] = known.out[k];
        const left = (tpl.fields || []).filter(f => !vals[f.key]);
        tpAsk(ask, tpl, vals, left, 0);
      },
    });
  });
}
