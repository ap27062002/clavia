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
const TP_FILE = /\.(docx?|dotx?|pdf|rtf)$/i;

function tpAttached(pills) {
  for (const p of (pills || [])) {
    if (p.kind !== 'file') continue;
    const n = String(p.label || '');
    if (typeof rdLinkOf === 'function' && rdLinkOf(n)) return n;
    if (TP_FILE.test(n)) return n;
  }
  return null;
}

/* is this a drafting ask, or a template-making one? */
function tpIsAsk(prompt, pills) {
  const n = String(prompt || '');
  const file = tpAttached(pills);
  if (TP_MAKE_ASK.test(n)) return { make: true, prompt: n, pills: pills || [] };
  if (!TP_DRAFT.test(n)) return null;
  const t = tpNamed(n, pills);
  /* a file or a link beside a drafting ask is the template to use */
  if (!t && file) return { draft: true, tplFile: file, prompt: n, pills: pills || [] };
  if (!t && !TP_MAKE.test(n) && !/\bnda|msa|dpa|order form|agreement\b/i.test(n)) return null;
  return { draft: true, tpl: t, prompt: n, pills: pills || [] };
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
  if (ask.make) return tpMake(ask);
  if (ask.tplFile && !ask.tpl) return tpFromFile(ask);
  const tpl = ask.tpl || null;
  if (!tpl) return tpWhich(ask);
  tpDraft(ask, tpl);
}

/* read it, show what it reads as, and draft only once that is
   agreed \u2014 a document in a folder called Templates is not a
   template until somebody says which parts change per deal */
function tpFromFile(ask) {
  const tpl = tpReadFile(ask.tplFile);
  if (!tpl) return tpWhich(ask);
  rdSteps([
    { source: 'internal', query: `Read ${ask.tplFile}`,
      count: `${(tpl.fields || []).length} fields found` },
    { source: 'think', query: 'Worked out what changes per deal',
      count: 'read' },
  ], (m) => {
    m.text = `\u201c${ask.tplFile}\u201d is not one of ours yet, so nothing is drafted from `
      + 'it until you have seen what I have read it as. What changes per deal becomes a '
      + 'field; everything else is carried word for word.';
    const id = 'tp-file-' + tpl.id;
    ARTIFACTS[id] = {
      id, kind: 'fields', ext: '',
      name: 'What becomes a field \u2014 ' + tpl.name,
      sub: `${(tpl.fields || []).length} fields`,
      from: 'one', ask, tpl,
      rows: [
        ...(tpl.body || []).filter(b => b.h).slice(0, 6).map(b => ({
          name: b.h, text: '', role: 'fixed', why: 'carried word for word' })),
        ...(tpl.fields || []).map(f => ({
          name: f.label, text: f.hint || '', role: 'field',
          why: 'different in every one of these' })),
      ],
      onAgreed: () => tpDraft(ask, tpl),
    };
    m.artifact = id;
    renderBot(m); paintThread();
    const a = ARTIFACTS[id];
    if (a && typeof openArtifact === 'function') setTimeout(() => openArtifact(a), 320);
  });
}

/* which template, when the ask did not name one. Ours, by what they
   are used for rather than by name alone. */
function tpWhich(ask) {
  const live = tpTemplates().filter(t => t.status === 'live').slice(0, 4);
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
  const guesses = tpGuesses(f);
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
      if (i < guesses.length) vals[f.key] = guesses[i].v;
      tpAsk(ask, tpl, vals, unknown, n + 1);
    },
  });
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
function tpGuesses(f) {
  const rows = TP_COMMON[f.key];
  if (rows && rows.length) return rows.map(([v, why]) => ({ v, why }));
  if (f.hint) return [{ v: f.hint, why: 'what this field usually says' }];
  return [];
}

function tpMakeDoc(ask, tpl, vals) {
  const who = tpWho(ask.prompt);
  const blanks = (tpl.fields || []).filter(f => !vals[f.key]);
  rdSteps([{ source: 'skill', query: `Drafted ${tpl.name}`,
    count: blanks.length ? `${blanks.length} left blank` : 'complete' }], (m) => {
    const id = 'tp-' + tpl.id + '-' + (who || 'draft').toLowerCase().replace(/\W+/g, '-');
    ARTIFACTS[id] = {
      id, kind: 'doc', ext: 'docx',
      name: `${who || 'Draft'} — ${tpl.name}`,
      sub: `From ${tpl.name} v${typeof mxTplVer === 'function' ? mxTplVer(tpl) : 1}`,
      versions: [{ name: 'First draft', when: 'Just now', by: 'Clavia',
        blocks: typeof mxDraftBlocks === 'function' ? mxDraftBlocks(tpl, vals)
          : [{ t: 'p', v: tpl.name }] }],
    };
    m.text = blanks.length
      ? `Drafted from ${tpl.name}. ${blanks.length} ${blanks.length === 1 ? 'field is' : 'fields are'} `
        + `still blank — ${blanks.map(b => b.label.toLowerCase()).join(', ')} — and `
        + `${blanks.length === 1 ? 'it is' : 'they are'} marked in the text rather than `
        + 'filled with something plausible. Nothing is sent, and nothing is signed.'
      : `Drafted from ${tpl.name}, with every field answered. Nothing is sent, and nothing `
        + 'is signed.';
    m.artifact = id;
    /* the same offer the redline journey makes, for the same reason */
    if (who) m.fileTo = { doc: `${who} — ${tpl.name}`, pb: null };
    /* and, where the template came out of a file, the offer to keep
       it \u2014 pressed, never assumed (D4) */
    if (tpl.fromFile) m.keepTpl = tpl;
    renderBot(m); paintThread();
  });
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
      playbook: 'Built from the ladder: every clause at our starting position, with the '
        + 'fallback wording kept as the alternative rather than thrown away. '
        + 'A template built this way opens where we would open.',
    }[from];
    m.artifact = tpFieldsArtifact(ask, from, docs, pbs);
    renderBot(m); paintThread();
    const a = ARTIFACTS[m.artifact];
    if (a && typeof openArtifact === 'function') setTimeout(() => openArtifact(a), 320);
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
        role: 'alt', why: 'the ladder holds it, so the template keeps it' });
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
        + `fields${n('alt') ? `, ${n('alt')} kept as alternatives` : ''}. Everything drafted `
        + 'from this template inherits the split, so it is worth a minute now.')));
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
