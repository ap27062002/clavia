/* ==================================================================
   Creating a skill, in the chat.

   Say "create a skill that ..." in any chat and Clavia asks what it
   still needs, as the same question card the template builder uses,
   then drafts the skill beside the chat. Save it, and it goes into
   Skills as a draft to try before it is published. Once drafted, the
   chat is the skill's own (skills.js): say what to change, or save.

   Rules over a few sample skills, not a model. Loaded after skills.js
   and template-new.js, whose question card and thread helpers it uses.
================================================================== */

/* "create a skill", "I want to make a new skill that ...", "set up a skill for ..." */
const SKN_RE = /\b(create|make|build|write|set up|draft|start)\b[^.?!\n]{0,40}\bskill\b/i;
const SKN_LEAD = /^(?:please\s+)?(?:(?:i|we) (?:want|need|would like|'d like) to |can you |could you |let'?s |help me )?(?:create|make|build|write|set up|draft|start)\s+(?:me\s+)?(?:a|an|the|my|our)?\s*(?:new\s+)?skill\b\s*(?:that|which|to|for|called|named|about|:|-|,)?\s*/i;
const SKN_STARTS = [
  'A skill that checks a supplier’s NDA against our playbook and tells the business if they can sign',
  'A skill that answers privacy questions from the sales team from our DPA',
];

/* the four kinds of legal skill. Each is a different shape and asks different things */
const SKN_TYPES = [
  { k: 'review', label: 'Review against a standard', note: 'Contract review, due diligence, compliance checks', verb: 'review', out: 'Redline' },
  { k: 'draft', label: 'Drafting from a template', note: 'Letters, NDAs, board resolutions', verb: 'draft', out: 'Draft' },
  { k: 'research', label: 'Research and analysis', note: 'Memos, issue spotting', verb: 'research', out: 'Memo' },
  { k: 'extract', label: 'Extraction and summarising', note: 'Lease abstracts, key-terms sheets', verb: 'extract', out: 'Table' },
];
/* which kind of task the prompt describes, and whether it is clear. Each kind has telltale phrases; it is clear when
   one kind has some and the next has none, or has at least two fewer. Otherwise the person is asked */
const SKN_SIGNS = {
  extract: [/summar/i, /extract|abstract/i, /key terms/i, /each (?:contract|lease|agreement|document)/i, /\btable\b|\bfields?\b/i],
  review: [/\breview/i, /check\w*\b[^.]*\bagainst/i, /against our|our playbook|our standard/i, /redline|mark\w* (?:it )?up/i, /diligence|complian|triage|what changed/i],
  draft: [/\bdraft/i, /template/i, /\bprepar|generat/i, /\bwrite (?:a |an |the )?(?:letter|notice|clause|nda|resolution)/i],
  research: [/research|analy[sz]/i, /\bmemo\b|opinion/i, /\badvis|advice/i, /\bquestions?\b/i, /\banswer/i, /issue[- ]spot|\bissues?\b/i],
};
function sknKind(brief) {
  const score = Object.entries(SKN_SIGNS).map(([k, res]) => [k, res.filter(re => re.test(brief)).length]).sort((a, b) => b[1] - a[1]);
  const [top, next] = score;
  const k = top[1] ? top[0] : 'research';
  return { k, clear: top[1] > 0 && top[1] - next[1] >= (next[1] ? 2 : 1) };
}

/* what each hand-back looks like as a step of a skill */
const SKN_HAND = {
  Redline: 'Hand back a redline of the document, with each change explained in one line.',
  Memo: 'Hand back a short memo: the answer first, then the reasoning and the clauses or sources it rests on.',
  Table: 'Hand back a table, one row per document, each value quoted from its clause.',
  Draft: 'Hand back a draft for the person to edit. Leave anything unknown as a marked blank.',
  Answer: 'Answer in plain language, naming the clause or source it rests on.',
  Checklist: 'Hand back a checklist of what is done and what is still open.',
};
const SKN_OUT_NOTE = {
  Redline: 'Their paper, marked up against ours', Memo: 'The answer and the reasons', Table: 'One row per document or issue', Draft: 'Something to edit and send',
  Answer: 'A plain reply with its source', Checklist: 'What is done and what is open',
};
/* what goes into every skill made here, whatever the task. These are what make it a legal skill */
const SKN_GUARD = [
  'Cite only sources that were supplied or retrieved. Never make up a case, statute or clause, and mark anything unverified.',
  'Say which law applies and as of what date.',
  'Keep client material in Clavia. Do not use an outside tool or a web search without permission.',
  'The output is a draft for a lawyer to review, not final advice. Say when something is ambiguous instead of picking one reading.',
];

const sknCap = (x) => x ? x[0].toUpperCase() + x.slice(1) : x;
/* “a skill that checks …” puts the verb as someone would say it of the skill; a name and a step want it plain */
const sknBare = (w) => /^(?:is|has|was|does|goes|gets|this|its|us|as|plus)$/i.test(w) || !/s$/i.test(w) || /ss$/i.test(w) ? w : /(?:sh|ch|x|ss|z)es$/i.test(w) ? w.slice(0, -2) : w.slice(0, -1);
function sknPlain(t) {
  return t.replace(/^(\w+)/, w => sknBare(w)).replace(/\b(and|then|or) (\w+)/gi, (m, a, w) => `${a} ${/^(?:the|a|an|this|that|it|them|him|her|their|its|our)$/i.test(w) ? w : sknBare(w)}`);
}
const sknDay = (d) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

/* a name from the work itself: "check a supplier’s NDA against our playbook" */
function sknName(brief) {
  /* “when a supplier sends their NDA, check it against …”: the “it” is what was sent */
  const w0 = /^when (?:a|an|the)\s+(\w+)\s+\w+\s+(?:us\s+)?(?:(?:their|our|its)\s+)?([^,]{2,30}?),\s*(.+)$/i.exec(brief.trim());
  if (w0 && /\b(it|them)\b/i.test(w0[3].split(/ and /i)[0])) brief = w0[3].replace(/\b(it|them)\b/i, `a ${w0[1]}’s ${w0[2]}`);
  let t = sknPlain(brief.replace(/^when [^,]+,\s*/i, '').replace(/^(?:it\s+)?(?:should\s+)?/i, '').replace(/[.?!]+$/, '').trim());
  if (!/^[a-z]+(?:\s|$)/i.test(t) || t.split(/\s+/).length < 2) return 'New skill';
  const w = t.split(/\s+/);
  if (w.length > 8) t = w.slice(0, 8).join(' ').replace(/(?:\s+(?:a|an|and|or|the|to|of|for|from|with|in|on|each|by|our|their|its|my|when|that|if))+$/i, '').trim();
  t = t.replace(/\b(?:and )?(?:tell|let|say to|send)\b.*$/i, '').trim() || t;
  return sknCap(t.replace(/^(?:a|an|the)\s+/i, ''));
}

/* ── the flow ─────────────────────────────────────────────────── */
/* sent from Create New Skill: the chat opens on what was written and the files added, and asks its questions */
function sknFromCreate(text, files = []) {
  const id = 'skn-' + Date.now().toString(36);
  TPN.s = { id, skn: true, phase: 'brief' };
  MX.skills.open = null;
  const said = text || `Make a skill from ${files.join(' and ')}.`;
  openSession({ id, label: 'New skill', people: [{ name: USER.name, online: true, owner: true }],
    messages: [{ role: 'user', text: said, files: files.length ? files.map(name => ({ name })) : null }] });
  setTimeout(() => sknBrief(said.replace(SKN_LEAD, '').trim()), 250);
}

function sknStart(prompt) {
  TPN.s = { id: thread.id, skn: true, phase: 'brief' };
  sknBrief(prompt.replace(SKN_LEAD, '').trim(), prompt);
}

/* the question card, with each option's note shown under it (the card reads it as desc) */
function sknAsk(s, qs, after, go) {
  qs.forEach(q => q.options.forEach(o => { if (o.note && !o.desc) o.desc = o.note; }));
  tpnAsk(s, qs, after, go);
}
/* an option list with the likely one first and marked */
const sknOpts = (list, rec) => [...list].sort((a, b) => (b[0] === rec) - (a[0] === rec)).map(([k, label, note], i) => ({ k, label, say: label.toLowerCase().replace(/^me, /, ''), note, rec: i === 0 }));

/* the steps a person writes, in whatever way they write them: one a line, numbered, or in a sentence with “then” */
function sknParseSteps(text) {
  let parts = String(text).split(/\n+/).map(x => x.trim()).filter(Boolean);
  if (parts.length < 2) parts = String(text).split(/\s*(?:;|,?\s+and then\s+|,?\s+then\s+|\s\d+[.)]\s+)/i).map(x => x.trim()).filter(Boolean);
  if (parts.length < 2) { const c = String(text).split(/,\s+(?:and\s+)?/).map(x => x.trim()).filter(x => x.split(/\s+/).length >= 2); if (c.length >= 3) parts = c; }
  return parts.map(x => x.replace(/^\s*(?:\d+[.)]|[-*•])\s*/, '').replace(/^(?:first|next|finally|lastly|after that|then|and)[,:]?\s+/i, '').replace(/[.;]+$/, '').trim())
    .filter(x => x.split(/\s+/).length >= 2).map(x => sknCap(x) + '.');
}
const SKN_STOP = new Set(['that', 'this', 'with', 'from', 'them', 'they', 'what', 'when', 'into', 'then', 'each', 'every', 'their', 'there', 'where', 'which', 'would', 'about', 'should', 'have', 'been']);
const sknStems = (t) => new Set((String(t).toLowerCase().match(/[a-z]{4,}/g) || []).filter(w => !SKN_STOP.has(w)).map(w => w.slice(0, 5)));
/* two steps that say much the same thing */
function sknSame(a, b) {
  const A = sknStems(a), B = sknStems(b); let n = 0; A.forEach(w => B.has(w) && n++);
  return n >= 2 && n / Math.min(A.size, B.size) >= .5;
}
/* a way of working, as the person might say it, to start from */
const SKN_SAMPLE = {
  review: 'Input: a supplier’s NDA. Steps: read it, check each clause against our playbook, flag anything past our fallback. Output: a redline, and a note telling the business if they can sign.',
  draft: 'Input: the parties, dates and any special terms. Steps: fill in the template, check the optional clauses, read it back against the template. Output: the drafted document, for a lawyer to send.',
  research: 'Input: a question from the business. Steps: work out the question, find the sources, read them, write up the answer with citations. Output: a short memo with its sources.',
  extract: 'Input: a set of contracts. Steps: read each one, pull out the terms, note what is missing. Output: a table, one row per contract.',
};
/* what a person writes about a skill, split into what goes in, the steps, and what comes out. Labelled (“Input: …”) or just said */
function sknUnpack(text) {
  const out = { input: '', steps: '', output: '' }, lab = /^\s*(inputs?|steps?|outputs?)\s*[:\-–]\s*/i;
  const lines = String(text).split(/\n+/);
  if (/\b(?:inputs?|steps?|outputs?)\s*[:\-–]/i.test(String(text))) {
    /* labelled, on separate lines or run together in one */
    const parts = String(text).split(/(?=\b(?:inputs?|steps?|outputs?)\s*[:\-–])/i);
    for (const p of parts) { const m = lab.exec(p); if (m) { const key = /^in/i.test(m[1]) ? 'input' : /^out/i.test(m[1]) ? 'output' : 'steps'; out[key] += (out[key] ? ' ' : '') + p.slice(m[0].length).trim(); } else if (p.trim()) out.steps += ' ' + p.trim(); }
  } else {
    for (const l of lines.flatMap(x => x.split(/(?<=[.;])\s+/))) {
      const t = l.trim(); if (!t) continue;
      if (/\b(?:hand(?:s|ing)? (?:it )?(?:back|over)|output|produce[sd]?|deliver|give (?:them |it )?back|return(?:s|ing)? (?:a|an|the)\b|the result is|end(?:s)? with)\b/i.test(t)) out.output += ' ' + t;
      else if (/\b(?:input|receive[sd]?|given|attached|upload(?:ed)?|start(?:s|ing)? with|takes? in|provided|they send|sends? (?:us|me))\b/i.test(t)) out.input += ' ' + t;
      else out.steps += ' ' + t;
    }
  }
  for (const k of Object.keys(out)) out[k] = out[k].replace(/\s+/g, ' ').trim().replace(/[.;]+$/, '');
  return out;
}
/* what an output is called, from how it is put */
const sknOutKind = (t) => /\bredline/i.test(t) ? 'Redline' : /\bmemo|\bnote\b|summary/i.test(t) ? 'Memo' : /\btable|\bspreadsheet|one row/i.test(t) ? 'Table' : /\bchecklist/i.test(t) ? 'Checklist' : /\be-?mail|\bdraft(?:ed)? (?:document|letter|notice|agreement)|drafted/i.test(t) ? 'Draft' : /\banswer/i.test(t) ? 'Answer' : null;

/* the documents it handles, when the brief names them */
const SKN_DOCS = [
  ['nda', 'NDAs', /\bnda|non-?disclosure/i], ['msa', 'MSAs and commercial agreements', /\bmsa|master services|commercial agreement|supply agreement|supplier agreement|reseller/i],
  ['lease', 'Leases', /\blease|tenan|landlord/i], ['spa', 'Share purchase agreements', /\bspa\b|share purchase|acquisition|m&a/i],
  ['employment', 'Employment contracts', /employment|offer letter|employee/i], ['notice', 'Notices and letters', /\bnotice|\bletter|resolution|engagement/i], ['dpa', 'Data processing agreements', /\bdpa|data processing/i], ['sow', 'Statements of work', /\bsow\b|statement of work/i],
];

function sknBrief(text) {
  const s = TPN.s, brief = text.trim().replace(/^(?:an?|the|my|our)\s+(?:new\s+)?skill\s+(?:that|which|to|for)\s+/i, '');
  if (brief.split(/\s+/).filter(Boolean).length < 4) {
    s.phase = 'brief';
    return tpnSay('What should the skill do? Describe the piece of work the way you would brief a new colleague: when it comes up, what you do, and what you hand back.', { suggest: SKN_STARTS });
  }
  const pkind = (PB_KINDS.find(k => k.re.test(brief)) || {}).id;
  const pb = pkind && pbList().find(p => p.id === pkind) || null;
  /* the template whose name shares most with what was said */
  const words = new Set((brief.toLowerCase().match(/[a-z]{3,}/g) || []));
  const tpl = mxData().templates.filter(t => t.status !== 'archived').map(t => ({ t, n: (t.name.toLowerCase().match(/[a-z]{3,}/g) || []).filter(w => words.has(w)).length })).filter(x => x.n).sort((a, b) => b.n - a.n)[0]?.t || null;
  /* who can use it is not asked: legal to begin with, everyone when it is for the business. It is a setting on the skill once saved */
  const access = /sales|business|everyone|self-?serve|anyone/i.test(brief) ? 'company' : 'legal';
  const doc = SKN_DOCS.find(d => d[2].test(brief)) || null;
  Object.assign(s, { brief, pb, tpl, access, doc, docs: doc ? doc[0] : null, docsLabel: doc ? doc[1] : null, phase: 'steps' });
  s.phase = 'steps'; s.userSteps = null;
  /* the person defines how the work is done first. Their steps are kept as they give them; the questions come after */
  return tpnBot([{ source: 'think', query: 'Read what the skill is for' }], (m) => {
    m.text = 'Before I ask anything, tell me what you want from this skill: what goes in (the input), the steps you follow, and what comes out (the output). Write as much or as little as you like, and I will keep it as you say it. Or let me help you build it: I will ask for the rest.';
    m.suggest = [SKN_SAMPLE[sknKind(brief).k], 'Help me build it'];
  });
}

/* the steps are in, or left to Clavia: now the scope, and then only what the materials cannot answer */
function sknScope(text) {
  const s = TPN.s, brief = s.brief, { pb, tpl, doc } = s;
  const help = /^(?:help me|help|write|draft|you write|you do|skip|just)\b[^.]*\b(?:steps?|them|it|build|this)\b|^skip$|^no steps$/i.test(text.trim());
  const said = help ? { input: '', steps: '', output: '' } : sknUnpack(text);
  s.userSteps = help ? [] : sknParseSteps(said.steps);
  /* what the person says goes in is kept, and so is what comes out when it can be told what it is */
  s.userInput = said.input.replace(/^(?:input|inputs)\s*[:\-–]?\s*/i, ''); s.userOutput = said.output.replace(/^(?:output|outputs)\s*[:\-–]?\s*/i, ''); s.outMapped = sknOutKind(s.userOutput);
  s.phase = 'working';
  const kind = sknKind(brief), guess = kind.k;

  /* scope comes first: what kind of task it is, and which documents if the brief has not said.
     Each kind is then asked about differently, and only what the lawyer's materials cannot answer */
  tpnBot([
    { source: 'think', query: s.userSteps.length || s.userInput || s.userOutput ? 'Took what you described as you gave it' : 'Left it to me to build', count: [s.userInput && 'input', s.userSteps.length && mxPlural(s.userSteps.length, 'step'), s.userOutput && 'output'].filter(Boolean).join(' · ') },
    ...(doc ? [{ source: 'think', query: 'Took the documents from what you said', count: doc[1] }] : []),
    ...(pb ? [{ source: 'playbook', query: pb.name, count: 'could be the standard' }] : []),
    ...(tpl ? [{ source: 'template', query: tpl.name, count: 'could be the template' }] : []),
  ], (m) => {
    /* only what the prompt leaves unclear is asked: the kind of task, and which documents */
    const qs = [...(kind.clear ? [] : [{ title: 'What kind of task is it?', short: 'Kind', must: true,
      options: [...SKN_TYPES].sort((a, b) => (b.k === guess) - (a.k === guess)).map((t, i) => ({ k: t.k, label: t.label, say: t.label, note: t.note, rec: i === 0 })) }]),
      ...(doc ? [] : [{ title: 'Which documents does it handle?', short: 'Documents', must: true,
        options: SKN_DOCS.filter(d => ['nda', 'msa', 'lease', 'employment'].includes(d[0])).map((d, i) => ({ k: d[0], label: d[1], say: d[1], rec: i === 0 })) }])];
    const T = SKN_TYPES.find(x => x.k === guess);
    if (!qs.length) {
      m.text = `I read this as ${T.label.toLowerCase()}, for ${/^[A-Z]{2}/.test(doc[1]) ? doc[1] : doc[1].toLowerCase()}, so I will not ask about that. After this I ask only what your materials cannot answer.`;
      return sknInterview(guess);
    }
    m.text = kind.clear ? `I read this as ${T.label.toLowerCase()}. Which documents does it handle?` : doc ? 'First, what kind of task is it? Each kind needs different things from you, so I will ask only about the right ones.' : 'First, the scope: what kind of task it is, and which documents it handles. After that I will ask only what your materials cannot answer.';
    sknAsk(s, qs, (ans) => {
      const named = (short) => ans[qs.findIndex(q => q.short === short)];
      const a0 = named('Kind'), t = a0 ? (a0.k && SKN_TYPES.some(x => x.k === a0.k) ? a0.k : sknKind(a0.label || brief).k) : guess;
      const ad = named('Documents');
      if (ad) { const d = SKN_DOCS.find(x => x[0] === ad.k); s.docs = d ? d[0] : 'other'; s.docsLabel = d ? d[1] : ad.label; }
      sknInterview(t);
    }, 'Next');
  });
}

/* the interview for that kind. Only what the lawyer's materials cannot say: whose side they act for, which law,
   where the red lines are, when positions shift, what goes to a person, what the skill may do alone and what it hands back.
   Everything else has a sensible default that is written into the skill, for the lawyer to confirm */
function sknInterview(type) {
  const s = TPN.s, b = s.brief, T = SKN_TYPES.find(x => x.k === type), { pb, tpl } = s;
  s.type = type; s.phase = 'working';
  const q = (short, title, options, extra = {}) => ({ short, title, options, ...extra });
  /* whose side: the pair that fits the documents */
  const pair = { lease: [['landlord', 'The landlord'], ['tenant', 'The tenant']], employment: [['employer', 'The employer'], ['employee', 'The employee']], spa: [['buyer', 'The buyer'], ['seller', 'The seller']] }[s.docs]
    || [['customer', 'The buyer or customer'], ['supplier', 'The seller or supplier']];
  const sideRec = /supplier|vendor|procure|buy|tenant|employee/i.test(b) ? pair[0][0] : /customer|reseller|sales|client|landlord|employer|seller/i.test(b) ? pair[1][0] : 'varies';
  const side = q('Side', 'Who do you usually act for?', sknOpts([...pair.map(([k, l]) => [k, l]), ['varies', 'It depends on the client or matter', 'It asks at the start']], sideRec));
  const lawRec = /uae|dubai|difc|adgm/i.test(b) ? 'uae' : /delaware|new york/i.test(b) ? 'us' : 'ew';
  const law = q('Law', 'Which governing law does it work to?', sknOpts([['ew', 'England and Wales', 'Courts or seat: England'], ['us', 'Delaware or New York'], ['uae', 'The UAE, with onshore, DIFC and ADGM handled separately', 'Each regime on its own terms'], ['ask', 'Several: it asks each time']], lawRec));
  const source = {
    review: q('Standard', 'What is the standard it checks against?', sknOpts([...(pb ? [['pb', `Our ${pb.name} playbook`, 'Positions, fallbacks and walk-away points']] : [['attach', 'A playbook I will attach', 'Attach it with + and it is added']]),
      ['precedents', 'Our past agreements, as precedents', 'It compares with what we signed before'], ['checklist', 'A checklist I will attach', 'Attach it with + and it is added']], pb ? 'pb' : 'attach')),
    draft: q('Template', 'What does it draft from?', sknOpts([...(tpl ? [['tpl', `Our ${tpl.name} template`, 'Its variables and optional clauses']] : []), ['precedent', 'A precedent I will attach', 'Attach it with + and it is added'], ['scratch', 'Nothing yet: it drafts from the request', 'Everything unknown is a marked blank']], tpl ? 'tpl' : 'precedent')),
    research: q('Sources', 'Which sources are trusted, and in what order?', sknOpts([['own', 'Our own documents first, then trusted legal databases', 'Public sources only with permission'], ['db', 'Legal databases first, then our documents', 'Our documents confirm'], ['attach', 'Only what I attach each time', 'Nothing else is used']], 'own')),
    extract: q('Fields', 'Which fields should it pull out?', sknOpts([['std', 'The usual key terms', 'Parties, term, renewal, notice, liability cap, law'], ['list', 'A list of fields I will give it', 'Attach or type the list'], ['any', 'Whatever matters in each document', 'It decides, and says why']], 'std')),
  }[type];
  /* the substance: the red lines, or for drafting what must never be left out */
  const redlines = type === 'review' ? q('Red lines', 'What must it never accept without escalating?', sknOpts([
    ...(pb ? [['pb', `Anything past the walk-away point in our ${pb.name} playbook`, 'It stops and escalates']] : []), ['list', 'Red lines I will list', 'You add them to the skill'], ['common', 'Uncapped liability, unlimited indemnities and loss of IP', 'The usual three']], pb ? 'pb' : 'list'))
    : type === 'draft' ? q('Must have', 'What must every draft contain?', sknOpts([...(tpl ? [['tpl', 'The clauses the template marks as required']] : []), ['list', 'Clauses I will list'], ['none', 'Nothing beyond the template']], tpl ? 'tpl' : 'list')) : null;
  /* when positions change: asked for review, where it is sometimes true */
  const conditions = type === 'review' ? q('Conditions', 'Do positions change with the deal?', sknOpts([['none', 'No: the same for every deal'], ['value', 'Yes, by deal value'], ['counterparty', 'Yes, by counterparty: government, a strategic partner or a startup'], ['client', 'Yes, by client: some have their own playbook']], 'none')) : null;
  const optional = type === 'draft' ? q('Optional clauses', 'How should optional clauses be handled?', sknOpts([['when', 'Include one only when a variable asks for it', 'The template’s own rule'], ['all', 'Include all, and mark the ones to delete', 'Nothing is left out unseen'], ['ask', 'Ask me each time', 'One question per optional clause']], 'when')) : null;
  const citing = type === 'research' ? q('Citing', 'How should it cite?', sknOpts([['quote', 'Quote the source and give its reference', 'Clause, section or page'], ['name', 'Summarise, and name the source', 'Shorter, easier to read'], ['both', 'Both', 'The quote, then the summary']], 'quote')) : null;
  const asof = type === 'research' ? q('As of', 'As of what date should the law be applied?', sknOpts([['today', 'Today, and say so'], ['doc', 'The date of the document or matter'], ['ask', 'A date I give each time']], 'today')) : null;
  const missing = type === 'extract' ? q('Missing', 'What if a field is not in the document?', sknOpts([['stated', 'Write “Not stated”', 'Nothing is guessed'], ['flag', 'Flag it for a lawyer', 'A line in the output'], ['blank', 'Leave it blank', 'Fewer words']], 'stated')) : null;
  const escalate = q('Escalation', 'What has to go to a person?', sknOpts([['senior', 'A partner or senior lawyer', 'When a point is past the fallback'], ['specialist', 'A specialist, such as tax, data protection or competition', 'When a point is theirs'], ['client', 'The client or business owner', 'When it is their call'], ['none', 'Nobody: I check every result myself', 'Everything is a draft either way']], type === 'extract' ? 'none' : 'senior'));
  const authority = type === 'extract' ? null : q('Authority', 'What may it do on its own?', type === 'research'
    ? sknOpts([['propose', 'Give a view, and flag what is uncertain', 'A lawyer checks it'], ['flag', 'Set out the issues only: no view', 'A lawyer decides']], 'propose')
    : sknOpts([['propose', 'Propose wording, and flag the rest', 'It writes the fix; a lawyer accepts it'], ['flag', 'Flag only: it never proposes wording', 'A lawyer writes every change'], ['redline', 'Propose wording and redline it into the document', 'Marked as tracked changes']], 'propose'));
  /* what it hands back: the likely one is first and marked, read from how the work was put */
  const guessOut = type === 'extract' ? 'Table' : type === 'draft' ? 'Draft' : /\bmemo\b/i.test(b) ? 'Memo' : /\b(issues? )?table\b/i.test(b) ? 'Table' : /\bchecklist\b/i.test(b) ? 'Checklist' : type === 'review' ? 'Redline' : /\banswer|question/i.test(b) ? 'Answer' : 'Memo';
  const handsAll = { review: [['Redline', 'A redline', 'Their paper, marked up against ours'], ['Table', 'An issues table', 'One row per issue, with a status'], ['Memo', 'A memo', 'The answer and the reasons'], ['Draft', 'A client email', 'Something to edit and send']],
    draft: [['Draft', 'The drafted document', 'Unknown values left as marked blanks'], ['Checklist', 'A checklist of what is filled and what is open', 'Before it goes anywhere'], ['Memo', 'A note on the choices made', 'Why each optional clause is in or out']],
    research: [['Memo', 'A memo', 'The answer and the reasons'], ['Answer', 'A plain answer with its sources', 'Short, for the business'], ['Table', 'An issues table', 'One row per issue'], ['Draft', 'A client email', 'Something to edit and send']],
    extract: [['Table', 'A table, one row per document', 'Each value with its clause'], ['Memo', 'A one-page summary', 'In words, not cells'], ['Checklist', 'A checklist of fields found and missing', 'For a lawyer to clear']] }[type];
  const hands = q('Hands back', 'What should it hand back?', sknOpts(handsAll, handsAll.some(h => h[0] === guessOut) ? guessOut : handsAll[0][0]));
  /* what goes in, when the description left it out */
  const inputQ = s.userInput ? null : q('Input', 'What goes in each time?', sknOpts({
    review: [['doc', 'The document to review', 'The other side’s paper'], ['docfacts', 'The document and the facts of the deal', 'Size, parties, what it is for'], ['several', 'Several documents together', 'A paper and what it refers to']],
    draft: [['details', 'The details in the request', 'Parties, dates, special terms'], ['doc', 'A document to base it on', 'A precedent or a request form'], ['form', 'A form I fill in', 'One field at a time']],
    research: [['q', 'A question', 'From the business or a lawyer'], ['qdocs', 'A question and documents', 'To read before answering']],
    extract: [['docs', 'A set of documents', 'Contracts, leases, notices'], ['one', 'One document', 'Read in full']] }[type], { review: 'doc', draft: 'details', research: 'q', extract: 'docs' }[type]));
  /* what it must never do, however it is asked */
  const hard = q('Never', 'What must it never do, however it is asked?', sknOpts([['send', 'Send anything to the other side', 'Everything stays a draft'], ['accept', 'Accept the other side’s changes', 'Only a person can'], ['enforce', 'Say whether a term is enforceable', 'That is a lawyer’s call']], 'send'));
  /* the few points that matter most, the facts that change the work, and what to do without them */
  const priority = type === 'review' ? q('Priority', 'Which few points matter most?', sknOpts([...(pb ? [['pb', 'The walk-away points in our ' + pb.name + ' playbook', 'They come first']] : []), ['liab', 'Liability cap, indemnities and termination', 'The ones that cost money'], ['data', 'Data protection and confidentiality', 'The ones that carry regulatory risk']], pb ? 'pb' : 'liab')) : null;
  const intake = type === 'review' || type === 'draft' ? q('Facts', 'Which facts about the deal change what it does?', sknOpts([['size', 'The size of the deal', 'Bigger deals get more care'], ['cp', 'Who the counterparty is', 'Government, a partner, a startup'], ['law', 'The governing law', 'And where disputes are heard'], ['data', 'Whether personal data is involved', 'And where it is hosted']], 'size')) : null;
  const ifMissing = type === 'review' || type === 'draft' ? q('If missing', 'What should it do when a fact is missing?', sknOpts([['ask', 'Ask for it first', 'Before going any further'], ['strict', 'Assume the strictest position, and say so', 'Safe, and open about it'], ['unknown', 'Rate the point Unknown, and never assume', 'Say what is not known']], 'ask')) : null;
  const standing = type === 'review' ? q('Always', 'What should it produce every time?', sknOpts([['always', 'A redline, even when the answer is no', 'The same output whatever the verdict'], ['sign', 'A redline only when it can be signed with edits', 'Otherwise a note saying why'], ['list', 'An issues list only, with no redline', 'For a lawyer to mark up']], 'always')) : null;
  const handsQ = s.outMapped ? null : hands;
  const qs = { review: [inputQ, side, law, source, redlines, priority, conditions, intake, ifMissing, escalate, authority, standing, handsQ, hard],
    draft: [inputQ, side, law, source, redlines, optional, intake, ifMissing, escalate, authority, handsQ, hard],
    research: [inputQ, side, law, source, citing, asof, escalate, authority, handsQ, hard], extract: [inputQ, source, missing, escalate, handsQ, hard] }[type].filter(Boolean);

  tpnBot([{ source: 'think', query: `Worked out what a ${T.label.toLowerCase()} skill needs` }, { source: 'think', query: 'Kept it to a short SKILL.md: when to use it, the steps, what it hands back, a few guardrails' }], (m) => {
    m.text = `${mxPlural(qs.length, 'question')}, only on what your description left out or your materials cannot answer: scope, where its positions come from, the points that matter most, what goes to a person, and what it must never do. Skip any and I will take the one marked Recommended, or say “draft it” to take them all.`;
    sknAsk(s, qs, (ans) => sknDraft(type, qs.map((x, i) => ({ q: x, a: ans[i] || x.options.find(o => o.rec) || null }))), 'Draft It');
  });
}

function sknDraft(type, pairs) {
  const s = TPN.s, b = s.brief, T = SKN_TYPES.find(x => x.k === type), get = (short) => pairs.find(p => p.q.short === short)?.a || null;
  const k = (short, fb) => { const a = get(short); return a ? (a.k === 'other' ? a.label : a.k) : fb; };
  const out = s.outMapped || (() => { const a = get('Hands back'); return a?.k === 'other' ? (SK_OUTPUTS.find(o => new RegExp(o, 'i').test(a.label)) || T.out) : a?.k || T.out; })();
  const L = { type, typeLabel: T.label, docs: s.docsLabel, side: k('Side', null), sideLabel: get('Side')?.label || null, law: k('Law', null), lawLabel: get('Law')?.label || null,
    standard: k('Standard', null), template: k('Template', null), sources: k('Sources', null), fields: k('Fields', null),
    redlines: k('Red lines', k('Must have', null)), conditions: k('Conditions', null), optional: k('Optional clauses', null), citing: k('Citing', null), asof: k('As of', null), missing: k('Missing', null),
    escalate: k('Escalation', 'senior'), authority: k('Authority', null), mine: s.userSteps || [], input: k('Input', null), never: k('Never', null), priority: k('Priority', null), facts: k('Facts', null), ifMissing: k('If missing', null), always: k('Always', null) };
  const { pb, tpl } = s;
  const sayOther = (short) => get(short)?.k === 'other' ? get(short).label : null;
  const docsText = s.docsLabel ? s.docsLabel.toLowerCase() : 'the documents named above';

  const inLabel = { doc: 'The document to review', docfacts: 'The document and the facts of the deal', several: 'The documents', details: 'The details for the draft', form: 'The form, filled in', q: 'The question', qdocs: 'The question and the documents', docs: 'The documents to read', one: 'The document to read' };
  const inputWords = s.userInput || (get('Input') ? (get('Input').k === 'other' ? get('Input').label : inLabel[get('Input').k]) : '');
  const asks0 = { review: 'Ask for the document to review. If it is not clear which side we are, ask.', draft: 'Ask for what the template needs that the request has not said: the parties, the dates and each variable.',
    research: 'Ask for the question, and for the documents or sources it may use.', extract: 'Ask for the documents to read.' }[type];
  /* what goes in, as the person put it: “Ask for a supplier’s NDA.” */
  const asks = s.userInput ? `Ask for ${s.userInput.replace(/^(?:an?|the)\s+/i, m => m.toLowerCase())}${/[.?!]$/.test(s.userInput) ? '' : '.'}` : asks0;
  const conditionStep = { value: 'Adjust the position for the value of the deal.', counterparty: 'Adjust the position for the type of counterparty: government, a strategic partner or a startup.', client: 'Where the client has its own playbook, apply it instead of ours.' }[L.conditions];
  const redStep = { pb: `Treat anything past the walk-away point in ${pb ? `our ${pb.name} playbook` : 'the playbook'} as a red line. Stop and escalate it.`, list: 'Treat the red lines listed below as absolute. Stop and escalate them.', common: 'Treat uncapped liability, unlimited indemnities and loss of intellectual property as red lines. Stop and escalate them.' }[L.redlines];
  const authStep = { propose: 'Propose wording for each change, and flag anything you would not write yourself.', flag: 'Do not propose wording. Flag each point and say why it matters.', redline: 'Propose wording for each change and redline it into the document as tracked changes.' }[L.authority];
  const mid = {
    review: ['Read the definitions first, because they change the meaning of every other clause.',
      `Check each clause against ${L.standard === 'pb' ? `our ${pb.name} playbook` : L.standard === 'precedents' ? 'our past agreements' : 'the standard in the playbook below'}. Mark it preferred, at the fallback, or past the walk-away point.`,
      'Where a point is outside the preferred position, concede in the order of the fallbacks and no further.',
      ...(conditionStep ? [conditionStep] : []), ...(redStep ? [redStep] : []), ...(authStep ? [authStep] : []),
      'Where a clause is ambiguous, say so instead of picking one reading without comment.'],
    draft: [`Fill ${L.template === 'tpl' ? `our ${tpl.name} template` : L.template === 'precedent' ? 'the precedent' : 'the draft'} from the request. Take values only from what was supplied, and leave anything unknown as a marked blank.`,
      { tpl: 'Make sure every clause the template marks as required is in the draft.', list: 'Make sure every clause on the list below is in the draft.', none: null }[L.redlines] || null,
      { when: 'Include an optional clause only when a variable asks for it.', all: 'Include every optional clause and mark the ones to delete.', ask: 'Ask whether to include each optional clause before drafting it.' }[L.optional] || 'Say how each optional clause was handled.',
      { propose: 'Propose wording where the request leaves a gap, and flag it.', flag: 'Do not write wording of your own. Flag each gap for a lawyer.', redline: 'Propose wording where the request leaves a gap, and mark it as a tracked change.' }[L.authority] || null,
      'Read the draft back against the template: nothing added, and nothing dropped without saying.'].filter(Boolean),
    research: ['Work out the question, and which jurisdiction it falls under.',
      `Use only ${L.sources === 'db' ? 'trusted legal databases first, then our own documents' : L.sources === 'attach' ? 'what the person attaches' : 'our own documents first, then trusted legal databases, and public sources only after asking permission'}.`,
      { quote: 'Quote each source and give its reference.', name: 'Summarise each source and name it.', both: 'Quote each source with its reference, then summarise it.' }[L.citing] || 'Cite every source.',
      `Apply the law as of ${{ today: 'today, and say so', doc: 'the date of the document or matter, and say so', ask: 'the date the person gives, asking if it is not given' }[L.asof] || 'a stated date'}.`,
      { propose: 'Give a view, and say what is uncertain.', flag: 'Set out the issues and the authority only. Do not give a view.' }[L.authority] || 'Say what is uncertain.',
      'Mark anything you could not verify. Never rely on authority you were not given or did not retrieve.'],
    extract: ['Read each document in full, including schedules and amendments.',
      `Pull out ${L.fields === 'list' ? 'the fields on the list the person gives you' : L.fields === 'any' ? 'whatever matters in each document, and say why' : 'the parties, term, renewal, notice period, liability cap and governing law'}, each with the clause it came from.`,
      { stated: 'Where a field is not in the document, write “Not stated”.', flag: 'Where a field is not in the document, flag it for a lawyer.', blank: 'Where a field is not in the document, leave it blank.' }[L.missing] || 'Say where a field is missing.'],
  }[type];
  const esc = { senior: 'Escalate to a partner or senior lawyer any point past the fallback, with the clause and why.', specialist: 'Send tax, data protection and competition points to the specialist, not to the lawyer.', client: 'Put anything that is the client’s call to them, with the options.', none: null }[L.escalate] || (sayOther('Escalation') ? `Escalate to ${sayOther('Escalation')}.` : null);
  /* the same hand-back reads differently for each kind of task */
  let hand = out === 'Table' && type !== 'extract' ? 'Hand back an issues table: one row per issue, with the clause, the position taken and its status.'
    : out === 'Draft' && type !== 'draft' ? 'Hand back a draft email for the person to edit. Leave anything unknown as a marked blank, and say nothing about our own positions.'
    : out === 'Checklist' && type === 'extract' ? 'Hand back a checklist of the fields found and the fields missing, for a lawyer to clear.'
    : out === 'Checklist' && type === 'draft' ? 'Hand back a checklist of what is filled in and what is still open.'
    : out === 'Memo' && type === 'draft' ? 'Hand back a short note on the choices made, including each optional clause and why it is in or out.'
    : out === 'Memo' && type === 'extract' ? 'Hand back a one-page summary in words, not cells.' : SKN_HAND[out];
  const extra = {
    facts: { size: 'the size of the deal', cp: 'who the counterparty is', law: 'the governing law', data: 'whether personal data is involved, and where it is hosted' }[L.facts],
    missing: { ask: 'If a fact is missing, ask for it before going on.', strict: 'If a fact is missing, assume the strictest position and say that you did.', unknown: 'If a fact or a document is missing, rate the point Unknown. Never assume what it says.' }[L.ifMissing],
    priority: { pb: 'Give the walk-away points in the playbook first, and the most weight.', liab: 'Give the liability cap, indemnities and termination first, and the most weight.', data: 'Give data protection and confidentiality first, and the most weight.' }[L.priority],
    always: { always: 'Always produce the redline, even when the answer is no.', sign: 'Produce a redline only when the document can be signed with edits. Otherwise say why not.', list: 'Produce an issues list only. Do not redline.' }[L.always],
    never: { send: 'Never send anything to the other side.', accept: 'Never accept the other side’s changes.', enforce: 'Never say whether a term is enforceable.' }[L.never] || (sayOther('Never') ? `Never ${sayOther('Never').replace(/^never\s+/i, '')}.` : null),
  };
  const early = [extra.facts && `Before starting, find out ${extra.facts}. It changes what you do.`, extra.missing].filter(Boolean);
  const late = [extra.priority, extra.always].filter(Boolean);
  /* the steps the person gave stay as they gave them. What a legal skill needs around them is added where they have not already said it:
     reading the definitions first, then their steps, then the checks they left out, what it hands back and who it escalates to */
  const mine = L.mine, covered = (g) => mine.some(u => sknSame(u, g));
  const prep = mid.filter(x => /^(Read the definitions first|Read each document in full|Work out the question)/.test(x) && !covered(x));
  const rest = mid.filter(x => !prep.includes(x) && !covered(x));
  const lead = mine.length && /^(ask|get|request|collect|receive|take)\b/i.test(mine[0]) ? [] : [asks];
  const never = extra.never ? [extra.never] : [];
  /* what comes out, in the person's own words where they gave them */
  if (s.userOutput) hand = `Hand back ${s.userOutput.replace(/[.;]+$/, '')}.`;
  const steps = mine.length ? [...lead, ...early, ...prep, ...mine, ...rest, ...late, ...(covered(hand) ? [] : [hand]), ...(esc && !covered(esc) ? [esc] : []), ...never]
    : [asks, ...early, ...mid, ...late, hand, ...(esc ? [esc] : []), ...never];

  /* the defaults it does not ask about, written into the file for the lawyer to confirm */
  const today = new Date(), review = new Date(today); review.setMonth(review.getMonth() + 6);
  Object.assign(L, { ownerName: USER.name, reviewed: sknDay(today), reviewBy: sknDay(review), examples: 'none',
    reader: 'A lawyer, who reviews it before anything goes further.', risk: type === 'review' ? 'Red, amber, green: red is past the walk-away point, amber is at a fallback, green is within position.' : null,
    updateWhen: { review: 'the law changes, or our standard position does', draft: 'the law changes, or our template does', research: 'a statute or a leading case in the area changes', extract: 'the document types or the fields we need change' }[type] });
  L.rows = type === 'review' && L.standard === 'pb' && pb ? pb.clauses.map(c => [c.topic, c.preferred, c.fallbacks?.[0]?.text || '', c.walkaway || '']) : null;

  const d = { name: sknName(b), about: '', area: type === 'research' ? 'General' : pb?.id === 'dpa' ? 'Privacy' : 'Commercial', output: out, access: s.access,
    asks: inputWords ? [{ label: sknCap(inputWords), kind: /document|nda|agreement|contract|lease|paper|file/i.test(inputWords) ? 'Document' : 'Answer' }] : { review: [{ label: 'The document to review', kind: 'Document' }], draft: [{ label: 'What the template needs', kind: 'Answer' }], research: [{ label: 'The question', kind: 'Answer' }, { label: 'Documents or sources', kind: 'Document', optional: true }], extract: [{ label: 'The documents to read', kind: 'Document' }] }[type],
    steps, uses: [...(L.standard === 'pb' && pb ? [{ kind: 'playbook', id: pb.id }] : []), ...(L.template === 'tpl' && tpl ? [{ kind: 'template', id: tpl.id }] : [])], legal: L };
  d.about = (/^when\b/i.test(b) ? sknCap(b.replace(/[.?!]+$/, '')) + '.' : `For when you need to ${sknPlain(b.replace(/^(?:to\s+)/i, '').replace(/[.?!]+$/, '').replace(/^[A-Z]/, c => c.toLowerCase()))}.`) + ' Not for a one-off legal question.';
  if (skAll().some(x => x.name.toLowerCase() === d.name.toLowerCase())) d.name += ' (new)';

  const refs = d.uses.map(u => ({ u, r: skRef(u) })).filter(x => x.r);
  s.phase = 'working';
  tpnBot([
    { source: 'think', query: mine.length ? 'Put your steps first, and added what a legal skill needs around them' : 'Wrote the steps in plain English', count: mxPlural(steps.length, 'step') },
    ...refs.map(({ u, r }) => ({ source: u.kind === 'vault' ? 'internal' : u.kind, query: r.name, count: 'followed' })),
    { source: 'think', query: 'Added the guardrails every legal skill carries', count: `${SKN_GUARD.length} short ones` },
    { source: 'think', query: `Set what it hands back: ${out.toLowerCase()}` },
  ], (m) => {
    const a = skArtifact(d); a.file = true;
    m.text = `Drafted **${d.name}**: ${mxPlural(steps.length, 'step')}${refs.length ? `, following our ${refs.map(x => `${x.r.name} ${x.u.kind}`).join(' and ')}` : ''}, handing back ${/^[aeiou]/i.test(out) ? 'an' : 'a'} ${out.toLowerCase()}. It is a short SKILL.md: when to use it, the steps, what it hands back and four guardrails.\n\n`
      + 'It is a draft. Before you rely on it, run it on two or three documents you have already worked on by hand, and compare: did it catch what you caught, and escalate what you would have? Tell me what to change, or edit it beside this chat, and publish it when it reads right.';
    m.artifact = a.id; m.suggest = ['Add a step'];
    s.phase = 'done'; s.skill = a.id;
    tpnRetitle(d.name);
    setTimeout(() => openArtifact(a), 120);
  });
}

/* the chat's way in: a question being answered, or a new ask to make a skill. True when it handled the words */
function sknTurn(prompt, pills) {
  const s = TPN.s;
  if (s?.skn && thread?.id === s.id) {
    if (s.phase === 'asking') return tpnTurn(prompt);
    if (s.phase === 'brief') { sknBrief(prompt); return true; }
    if (s.phase === 'steps') { sknScope(prompt); return true; }
    if (s.phase === 'working') { tpnSay('One moment: I am still working on the last step.'); return true; }
    return false;   /* drafted: the skill answers (skills.js) */
  }
  if (!SKN_RE.test(prompt) || /^(?:run|use|open|show|find|delete|publish)\b/i.test(prompt.trim())) return false;
  /* inside a conversation that is already building a skill, the words are about that skill */
  if (thread?.id?.startsWith('sk-ses-') || ARTIFACTS[lastArtifactIn()]?.kind === 'skill') return false;
  sknStart(prompt);
  return true;
}


/* ==================================================================
   The skill as the files it is: SKILL.md, with a preview and a code view,
   beside the folders a skill can hold and the tools it can use.
   What the page says is always the file; the file is written from the
   skill, and what is typed into it is read back into the skill.
================================================================== */
const SKN_KEBAB = (t) => String(t).toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 48) || 'new-skill';
const sknEsc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function sknMarkdown(d) {
  const L = d.legal || { imported: true }, when = (d.about || '').replace(/\s+/g, ' ').trim();
  const lc = (t) => !t || /^[A-Z]{2}/.test(t) ? t : t.charAt(0).toLowerCase() + t.slice(1);
  /* the few facts the questions settled, as a line or two under the trigger */
  const refs = (d.uses || []).map(u => { const r = skRef(u); return r && `our ${r.name} ${SK_KIND[u.kind].toLowerCase()}`; }).filter(Boolean);
  const context = !L ? [] : [
    L.side && (L.side === 'varies' ? 'Ask which side we act for at the start.' : `Acts for ${lc(L.sideLabel || L.side)}.`),
    L.law && (L.law === 'ask' ? 'Ask which law applies each time.' : `Works to ${lc(L.lawLabel || L.law).replace(/^england/, 'England')}.`),
    refs.length && `Follows ${refs.join(' and ')}.`,
  ].filter(Boolean);
  return [
    '---', `name: ${SKN_KEBAB(d.name)}`, `description: "${when.replace(/"/g, '\\"')}"`, '---', '',
    `# ${d.name}`, '',
    '## When to use', '', when + (context.length ? ' ' + context.join(' ') : ''), '',
    '## Steps', '', ...d.steps.filter(Boolean).map((t, i) => `${i + 1}. ${t}`), '',
    '## Hands back', '', d.output || '', '',
    ...(L && !L.imported ? ['## Guardrails', '', ...SKN_GUARD.map(g => `- ${g}`), ''] : []),
    /* what an uploaded file had beyond the four parts is kept as it came */
    ...(d.extra || []).flatMap(x => [x.trim(), '']),
  ].join('\n');
}

/* the file read back into the skill: the heading, when to use it, the steps and what it hands back */
function sknRead(md, d) {
  const sec = (name) => { const m = new RegExp(`^## ${name}\\s*\\n([\\s\\S]*?)(?=^## |(?![\\s\\S]))`, 'im').exec(md); return m ? m[1].trim() : null; };
  const title = /^# (.+)$/m.exec(md)?.[1]?.trim(); if (title) d.name = title;
  const when = sec('When to use'); if (when != null) d.about = when.replace(/\s+/g, ' ');
  const steps = sec('Steps'); if (steps != null) d.steps = steps.split('\n').map(l => l.replace(/^\s*\d+[.)]\s*/, '').trim()).filter(Boolean);
  const out = sec('Hands back'); if (out) { const o = SK_OUTPUTS.find(x => new RegExp('^' + x, 'i').test(out)); if (o) d.output = o; }
}

/* a small reading of markdown: headings, numbered and bulleted lists, paragraphs, `code` and **bold** */
function sknPreview(md) {
  const inline = (t) => sknEsc(t).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
  const fm = /^---\n([\s\S]*?)\n---\n?/.exec(md), front = {};
  if (fm) fm[1].split('\n').forEach(l => { const m = /^(\w+):\s*(.*)$/.exec(l); if (m) front[m[1]] = m[2].replace(/^"|"$/g, '').replace(/\\"/g, '"'); });
  const out = h('div', { class: 'ske-prev' });
  let list = null, table = null, tb = null;
  for (const line of md.slice(fm ? fm[0].length : 0).split('\n')) {
    /* a table: its header, its rule, its rows */
    if (/^\s*\|/.test(line)) {
      list = null;
      if (/^\s*\|[\s:|-]+\|\s*$/.test(line)) continue;
      const cells = line.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim());
      if (!table) { table = h('table', {}, h('thead', {}, h('tr', {}, ...cells.map(c => h('th', {}, c)))), (tb = h('tbody', {}))); out.append(h('div', { class: 'ske-tw' }, table)); }
      else tb.append(h('tr', {}, ...cells.map(c => h('td', { html: inline(c) }))));
      continue;
    }
    table = null;
    const num = /^\s*\d+[.)]\s+(.*)$/.exec(line), bul = /^\s*[-*]\s+(.*)$/.exec(line);
    if (num || bul) {
      const tag = num ? 'ol' : 'ul';
      if (!list || list.tagName.toLowerCase() !== tag) { list = h(tag, {}); out.append(list); }
      list.append(h('li', { html: inline((num || bul)[1]) })); continue;
    }
    list = null;
    if (!line.trim()) continue;
    const hd = /^(#{1,3})\s+(.*)$/.exec(line);
    out.append(hd ? h('h' + (hd[1].length + 1), { class: 'ske-h' + hd[1].length, html: inline(hd[2]) }) : h('p', { html: inline(line) }));
  }
  return out;
}

/* what makes the file different from what was last written from the skill */
const sknKey = (d) => JSON.stringify([d.name, d.about, d.steps, d.output, d.uses, d.asks, d.legal, d.extra]);

function sknRender(a) {
  const d = a.d;
  sknWide();
  /* the file is written from the skill again only when the chat has changed the skill since */
  const key = sknKey(d);
  if (a.mdKey !== key) { a.md = sknMarkdown(d); a.mdKey = key; }
  const saved = a.done ? skFind(a.done) : null;
  if (a.page && !a.init) { a.init = true; a.savedKey = saved && saved.status === 'live' && !(saved.changes || []).length ? key : null; }
  const state = !saved ? 'Draft' : saved.status === 'live' && a.savedKey === key ? 'Published' : saved.status === 'live' ? 'Unpublished Changes' : 'Draft';
  const view = a.view || 'preview';

  const ic = (p, w = 15, sw = 1.5) => `<svg viewBox="0 0 24 24" width="${w}" height="${w}" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;

  /* Save Draft files it in Skills, or updates the draft already there. Publish does that and makes it live */
  const persist = () => {
    const fields = { name: d.name, about: d.about, area: d.area, output: d.output, access: d.access, asks: structuredClone(d.asks), steps: d.steps.filter(Boolean), uses: structuredClone(d.uses), legal: structuredClone(d.legal || null) };
    if (a.done) { const s = skFind(a.done); Object.assign(s, structuredClone(fields)); skTouch(s, 'steps'); return s; }
    const s = skNew(structuredClone(fields)); a.done = s.id; MX.flash = s.id; return s;
  };
  /* Publish: the same pop-up as Playbooks. It files the skill in Skills if it is not there yet, and makes this version the one that runs */
  const num = (saved ? skVer(saved) : 0) + 1, live = saved?.status === 'live', same = live && a.savedKey === a.mdKey;
  const doPublish = () => {
    const sk = persist(); a.savedKey = a.mdKey; skPublish(sk);
    const m = { role: 'bot', steps: [], cites: null, text: `Published **${sk.name}**. ${SK_ACCESS[sk.access]?.label || 'The legal team'} can run it from Skills, or with \`/\` in any chat.`, artifact: a.id, suggest: ['Open the skill'] };
    if (!a.page) { thread.messages.push(m); paintThread(); }
    (a.repaint ? a.repaint() : skRefresh(a));
  };
  /* Unpublish, from a skill that is out and unchanged: the small pop-up Playbooks use */
  const pop = (anchor) => {
    if (openMenu && openMenu.dataset.for === 'pb-pub') return closeMenu();
    closeMenu();
    const v = 'v' + (num - 1);
    const el = h('div', { class: 'menu pb-pub', role: 'dialog', 'data-for': 'pb-pub', 'aria-label': 'Publish' },
      h('div', { class: 'pb-pub-t' }, `${v} is published`),
      h('p', { class: 'pb-pub-p' }, 'Anyone who can use this skill runs this version. Change it here and publish again when it is ready.'),
      h('div', { class: 'pb-pub-acts' },
        h('button', { class: 'btn btn-quiet', type: 'button', onclick: () => closeMenu() }, 'Close'),
        h('button', { class: 'btn btn--primary', type: 'button', onclick: () => { closeMenu(); const sk = skFind(a.done); sk.status = 'draft'; save(); skSync(); (a.repaint ? a.repaint() : skRefresh(a)); pbToast('Unpublished. Nobody can run this skill until it is published again.'); } }, 'Unpublish')));
    document.body.append(el); openMenu = el;
    const r = anchor.getBoundingClientRect();
    el.style.top = (r.bottom + 8) + 'px';
    el.style.left = Math.max(12, Math.min(r.right - el.offsetWidth, innerWidth - el.offsetWidth - 12)) + 'px';
    el.classList.add('opening'); el.addEventListener('click', e => e.stopPropagation());
  };
  /* Publish is the window the main composer opens for “Keep this as a prompt”, kept to the part that is about sharing: who can use it */
  const legal = ['Grace Coleman', 'Aisha Rahman', 'Elena Petrova', 'James Whitfield'];
  const publishWindow = () => {
    closeMenu();
    openPromptEditor({ n: d.name, t: d.about, mine: true, share: { scope: d.access === 'company' ? 'org' : d.access === 'me' ? 'me' : 'restricted', people: d.access === 'legal' ? legal : [] } }, (p) => {
      d.access = { me: 'me', restricted: 'legal', org: 'company' }[p.share.scope] || d.access;
      doPublish();
    }, { create: true, noun: 'skill', heading: 'Publish Skill', go: 'Publish', shareOnly: true, noCancel: true, urlLabel: 'Skill URL', url: '/skills/' + SKN_KEBAB(d.name) });
  };
  /* read when it is pressed, so an edit made since the page was drawn turns Published back into Publish */
  const pubBtn = h('button', { type: 'button', class: 'ske-b pri', onclick: (e) => { e.stopPropagation(); live && a.savedKey === a.mdKey ? pop(e.currentTarget) : publishWindow(); } }, same ? 'Published' : 'Publish');
  /* Edit with Chat opens the conversation beside the skill, as it does for a playbook or a template */
  const chatBtn = h('button', { type: 'button', class: 'xp-btn xp-edit sk-edit', title: 'Edit with chat', 'aria-label': 'Edit with chat', onclick: () => skEditInChat(a),
    html: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.500c.6 4.800 2.200 7.100 4.800 8.200 1.500.6 3.100.9 4.700 1.300-3.200.7-4.900 1.400-6.300 2.700-1.600 1.500-2.600 3.700-3.200 6.800-.6-4.800-2.200-7.100-4.800-8.200C5.500 12.700 3.900 12.400 2.500 12c3.200-.7 4.900-1.400 6.300-2.700C10.400 7.800 11.400 5.600 12 2.500z"/></svg><span>Edit with chat</span>' });
  /* run it from the moment it is drafted, as a play button; a draft is tried as it stands */
  const playBtn = h('button', { type: 'button', class: 'ske-b ske-play', 'aria-label': 'Run Skill', title: 'Run Skill', onclick: () => skRunHere(a),
    html: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.500v13a.5.5 0 0 0 .76.43l10.400-6.500a.5.5 0 0 0 0-.86L8.760 5.070A.5.5 0 0 0 8 5.500z"/></svg>' });
  /* Export: the file as it reads now, saved as name.md */
  const exportBtn = h('button', { type: 'button', class: 'ske-b', title: 'Export as .md', onclick: () => {
    const url = URL.createObjectURL(new Blob([a.md], { type: 'text/markdown' }));
    const l = h('a', { href: url, download: SKN_KEBAB(d.name) + '.md' }); document.body.append(l); l.click(); l.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    if (typeof pbToast === 'function') pbToast(`Exported ${SKN_KEBAB(d.name)}.md`);
  } }, 'Export');
  const extras = [playBtn, exportBtn, pubBtn];

  /* the file: preview, or the text with its line numbers */
  const pane = h('section', { class: 'ske-pane' });
  const setView = (v) => { a.view = v; paint(); };
  const toggle = h('div', { class: 'ske-toggle', role: 'group', 'aria-label': 'View' },
    h('button', { type: 'button', class: view === 'preview' ? 'is-on' : '', 'aria-label': 'Preview', 'aria-pressed': String(view === 'preview'), onclick: () => setView('preview'), html: ic('<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="2.800"/>', 15) }),
    h('button', { type: 'button', class: view === 'code' ? 'is-on' : '', 'aria-label': 'Code', 'aria-pressed': String(view === 'code'), onclick: () => setView('code'), html: ic('<path d="m8.500 7-5 5 5 5M15.500 7l5 5-5 5"/>', 15, 1.8) }));
  function paint() {
    if ((a.view || 'preview') === 'preview') return pane.replaceChildren(sknPreview(a.md));
    /* every line numbered, wrapped or not: a hidden copy of the text measures how tall each one sits */
    const area = h('textarea', { class: 'ske-ta', spellcheck: 'false', 'aria-label': 'SKILL.md', wrap: 'soft' });
    area.value = a.md;
    const gutter = h('div', { class: 'ske-gut', 'aria-hidden': 'true' }), mirror = h('div', { class: 'ske-mir', 'aria-hidden': 'true' });
    const number = () => {
      mirror.replaceChildren(...area.value.split('\n').map(l => h('div', {}, l || '​')));
      gutter.replaceChildren(...[...mirror.children].map((r, i) => h('span', { style: `height:${r.offsetHeight}px` }, String(i + 1))));
    };
    area.oninput = () => {
      a.md = area.value; sknRead(a.md, d); a.mdKey = sknKey(d);
      /* on the Skills page the skill is the file: what is typed is the skill, and what is out stays as it was until it is published again */
      if (a.page) { skTouch(d, 'steps'); }
      if (live && a.savedKey !== a.mdKey) pubBtn.textContent = 'Publish';
      number();
    };
    pane.replaceChildren(h('div', { class: 'ske-code' }, gutter, h('div', { class: 'ske-edit' }, mirror, area)));
    requestAnimationFrame(number); new ResizeObserver(number).observe(area);
  }
  paint();

  const body = h('div', { class: 'ske' },
    h('div', { class: 'ske-b2' }, pane));
  /* the file is named for the skill: check-a-suppliers-nda.md */
  /* full screen, a skill has the playbook's header: a way back before the name, no Export */
  const lead = a.page ? [h('button', { class: 'icon-btn icon-btn-canvas', type: 'button', 'aria-label': 'Back', title: 'Back', onclick: () => closeArtifact(), html: '<svg class="ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>' })] : null;
  return { body, extras, title: SKN_KEBAB(d.name) + '.md', lead, near: a.page ? [chatBtn] : null };
}


/* a skill opens wide: the chat takes 30% and the skill 70%. It is only for as long as a skill is
   what is open; anything else, and a width someone has dragged to, comes back as it was */
let SKN_WIDE = null;
function sknWide() {
  const main = document.getElementById('main'); if (!main || SKN_WIDE) return;
  SKN_WIDE = { was: main.style.getPropertyValue('--artifact-w') };
  main.style.setProperty('--artifact-w', '70%');
  const watch = new MutationObserver(() => {
    if (main.dataset.artifact === 'open' && document.querySelector('.deck-view[data-kind="skill"]')) return;
    watch.disconnect();
    SKN_WIDE.was ? main.style.setProperty('--artifact-w', SKN_WIDE.was) : main.style.removeProperty('--artifact-w');
    SKN_WIDE = null;
  });
  watch.observe(main, { attributes: true, childList: true, subtree: true, attributeFilter: ['data-artifact', 'data-kind'] });
}


/* ==================================================================
   A skill made in the chat, opened from Skills: the same artifact, full screen,
   as a playbook opens. Run Skill and Publish sit in its header.
================================================================== */
const SKN_FILES = {};
function skOpenFile(sk) {
  const a = (SKN_FILES[sk.id] ||= skArtifact(sk));
  Object.assign(a, { d: sk, done: sk.id, file: true, page: true });
  /* an artifact has an address; opening it by that address is how every other one opens */
  location.hash = 'artifact/' + a.id;
}


/* ==================================================================
   Edit with Chat, for a skill that is in Skills
================================================================== */
function skEditInChat(a) {
  const sk = skFind(a.done); if (!sk) return;
  openSession({ id: 'sk-edit-' + sk.id, label: sk.name, artifact: a.id, people: [{ name: USER.name, online: true, owner: true }],
    messages: [{ role: 'bot', steps: [], cites: null, artifact: a.id,
      answer: `Tell me what to change in **${sk.name}**. You can add a step, change or remove a numbered step, or rename the skill. What you change is in the file beside this chat, and it goes out when you publish it again.`,
      suggest: ['Add a step: check the term and renewal', 'Remove step 2', 'Change step 1 to: Ask for their NDA and which side we are'] }] });
  setTimeout(() => openArtifact(a), 120);
}

/* what is said in that conversation, done to the skill: the steps are numbered as they are in the file */
function sknEditTurn(a, t) {
  const d = a.d, n = d.steps.length;
  const reply = (text, suggest) => { tpnSay(text, { artifact: a.id, suggest: suggest || ['Add a step: ', 'Remove step 1'] }); };
  const touch = () => { if (a.done) skTouch(d, 'steps'); skRefresh(a); };
  const step = (x) => sknCap(x.replace(/[.\s]+$/, '')) + '.';
  let m;
  if (/^open the skill/i.test(t)) { mxOpen('skills', a.done); return; }
  if (/^publish\b/i.test(t)) { document.querySelector('.deck-top .ske-b.pri')?.click(); return reply('The Publish window is open. Choose who can use it, and publish.'); }
  if ((m = /^(?:rename|call)\s+(?:it|the skill)?\s*(?:to|as)?\s*[:\-]?\s*(.+)$/i.exec(t))) { d.name = sknCap(m[1].replace(/[.\s]+$/, '')); touch(); return reply(`Renamed it **${d.name}**. The file is called ${SKN_KEBAB(d.name)}.md now.`); }
  if ((m = /^(?:remove|delete|drop)\s+step\s+(\d+)/i.exec(t))) {
    const i = Number(m[1]) - 1; if (!(i >= 0 && i < n)) return reply(`There is no step ${m[1]}. The skill has ${n} steps.`);
    const gone = d.steps.splice(i, 1)[0]; touch(); return reply(`Removed step ${i + 1}: “${wtClip(gone, 90)}” The skill has ${d.steps.length} steps now.`);
  }
  if ((m = /^(?:change|reword|rewrite|replace|edit)\s+step\s+(\d+)\s*(?:to|with|so it says|as)?\s*[:\-]?\s*(.+)$/i.exec(t))) {
    const i = Number(m[1]) - 1; if (!(i >= 0 && i < n)) return reply(`There is no step ${m[1]}. The skill has ${n} steps.`);
    d.steps[i] = step(m[2]); touch(); return reply(`Changed step ${i + 1} to: “${d.steps[i]}”`);
  }
  if ((m = /^(?:add|insert|also|and)\s+(?:a\s+)?(?:new\s+)?(?:step\s*)?(?:(after|before)\s+step\s+(\d+))?\s*[:\-]?\s*(.+)$/i.exec(t))) {
    const at = m[1] ? Math.max(0, Math.min(n, Number(m[2]) - (m[1] === 'before' ? 1 : 0))) : n;
    d.steps.splice(at, 0, step(m[3])); touch(); return reply(`Added it as step ${at + 1}: “${d.steps[at]}”`);
  }
  /* anything else said is another step at the end */
  d.steps.push(step(t.replace(/^(?:please\s+)/i, ''))); touch();
  reply(`Added it as step ${d.steps.length}: “${d.steps[d.steps.length - 1]}” Say “remove step ${d.steps.length}” if that was not meant as a step.`);
}


/* Run Skill: the skill's name goes in the box of the conversation that is open, as /name,
   ready for what it is to run on. Full screen has no conversation, so that one opens first. */
function skRunHere(a) {
  const put = () => {
    const ed = [...document.querySelectorAll('.cp-ed')].pop(); if (!ed) return;
    ed.textContent = '/' + SKN_KEBAB(a.d.name) + ' ';
    ed.focus(); const r = document.createRange(); r.selectNodeContents(ed); r.collapse(false);
    const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
    ed.dispatchEvent(new Event('input', { bubbles: true }));
  };
  if (document.querySelector('.cp-ed')) return put();
  skEditInChat(a); setTimeout(put, 400);
}


/* /name <what it is for>: a run. There is no run engine here, so it says what it would do */
function sknRunTurn(a, t) {
  const d = a.d, k = '/' + SKN_KEBAB(d.name);
  if (!(t === k || t.startsWith(k + ' '))) return false;
  const on = t.slice(k.length).trim(), n = d.steps.length;
  tpnSay(on ? `Running **${d.name}** on: “${wtClip(on, 90)}”. It would follow the ${n} steps in the file and hand back what the skill says to.` : `Say what to run **${d.name}** on: attach the document or name it.`, { artifact: a.id });
  return true;
}


/* ==================================================================
   Upload a skill you already have (a SKILL.md or any markdown), then edit it here or in chat
================================================================== */
/* read a file as it comes: front matter, a title, then sections. The four parts a skill has are taken from it
   under the names people use for them; every other section is kept, in order, so nothing is lost */
function sknImport(text, fileName) {
  const fm = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(text), front = {};
  if (fm) fm[1].split(/\r?\n/).forEach(l => { const m = /^([\w-]+):\s*(.*)$/.exec(l); if (m) front[m[1].toLowerCase()] = m[2].replace(/^["']|["']$/g, '').trim(); });
  const body = (fm ? text.slice(fm[0].length) : text).replace(/\r/g, '');
  const title = /^# (.+)$/m.exec(body)?.[1]?.trim();
  /* sections: the text before the first "## ", then each "## name" with what follows it */
  const parts = body.split(/^(?=## )/m), lead = /^## /.test(parts[0]) ? '' : parts.shift();
  const secs = parts.map(p => { const m = /^## (.+)\n?([\s\S]*)$/.exec(p); return { name: m[1].trim(), text: m[2].trim(), raw: p.trim() }; });
  const take = (re) => { const i = secs.findIndex(x => re.test(x.name)); return i < 0 ? null : secs.splice(i, 1)[0]; };
  const when = take(/^(when to use|use when|trigger|purpose|overview|about)/i);
  const steps = take(/^(steps?|workflow|process|procedure|how it works|instructions)/i);
  const out = take(/^(hands? back|output|returns?|deliverable)/i);
  const list = (t) => t.split('\n').map(l => l.replace(/^\s*(?:\d+[.)]|[-*])\s*/, '').trim()).filter(Boolean);
  const stepList = steps ? list(steps.text) : (() => { const nums = lead.split('\n').filter(l => /^\s*\d+[.)]\s/.test(l)); return list(nums.join('\n')); })();
  const about = front.description || (when ? when.text.replace(/\s+/g, ' ') : lead.replace(/^# .*$/m, '').trim().split('\n\n')[0].replace(/\s+/g, ' '));
  const name = title || (front.name ? front.name.replace(/[-_]+/g, ' ').replace(/^./, c => c.toUpperCase()) : fileName.replace(/\.[a-z]+$/i, '').replace(/[-_]+/g, ' ').replace(/^./, c => c.toUpperCase()));
  const o = out && SK_OUTPUTS.find(x => new RegExp('^' + x, 'i').test(out.text));
  return { name, about: about || '', steps: stepList.length ? stepList : [''], output: o || 'Memo', area: 'Commercial', access: 'me', asks: [], uses: [],
    legal: { imported: true }, extra: secs.map(x => x.raw), status: 'draft' };
}

function skUpload() {
  const pick = h('input', { type: 'file', accept: '.md,.markdown,.txt,.skill,text/markdown,text/plain', hidden: true,
    onchange: async (e) => {
      const f = e.target.files[0]; pick.remove(); if (!f) return;
      const text = await f.text();
      if (!text.trim()) return pbToast('That file is empty.');
      const sk = skNew(sknImport(text, f.name));
      pbToast(`Uploaded ${f.name}. It is a draft: edit it here or with chat, then publish.`);
      skOpenFile(sk);
    } });
  document.body.append(pick); pick.click();
}
