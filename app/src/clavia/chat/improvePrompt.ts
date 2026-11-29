// Improve Prompt's rewrite (chat-thread.improve-an-ask): a half-written ask comes back in the
// five-part shape — context, the legal task, the audience, the instructions, the output format —
// as prose, with none of the five named as a header (r.a-rewrite-is-five-parts-as-prose).
// The rewrite is rule-based and calls nothing, as the book has it (k.call-fails); the person's own
// sentence, tidied, is the legal task, and the other four are read off the kind of work it asks for.

interface Kind {
  when: RegExp
  context: string
  audience: string
  instructions: string[]
  output: string
}

/* how people open a box: a greeting or a hedge, none of it the request */
const FILLER = /^(hey|hi|hello|ok|okay|so|just|quickly|please|pls|kindly|can you|could you|would you|i want to|i wanna|i need to|i need you to|i'd like to|help me|let's|lets)\b[\s,:-]*/i

/* first match wins, so the narrow kinds come before the broad ones */
const KINDS: Kind[] = [
  {
    when: /\b(compare|comparison|diff|difference|versus|vs\.?|which (one|of these)|side by side|benchmark)\b/,
    context: 'Two versions of the same paper, read side by side.',
    audience: 'Write it for me, in-house counsel — keep the terms of art.',
    instructions: [
      'Put the differences first and the terms that match second.',
      'For each difference, say which side it favours and what it would cost us to accept.',
    ],
    output: 'Come back with a table of the differences, then one recommendation underneath it.',
  },
  {
    when: /\b(review|check|mark ?up|markup|redline|red-line|risk|vet|assess|look over|go through|is (this|it) (ok|okay|safe|fine)|can we sign)\b/,
    context: 'A contract we have been sent, read before we sign it.',
    audience: 'Write it for me, in-house counsel — keep the terms of art.',
    instructions: [
      'Check it against our playbook and flag every clause that departs from our preferred position.',
      'For each departure, quote the clause, rate the risk high, medium or low, and give fallback wording we would accept.',
      'Name anything our playbook requires that is missing.',
    ],
    output: 'Come back with an issue list, highest risk first, with a clause number against each.',
  },
  {
    when: /\b(draft|write|prepare|generate|create|produce|put together|rewrite|redraft|reword|amend|clause for)\b/,
    context: 'A document we are writing, from our own paper.',
    audience: 'I am the first reader, before it goes out.',
    instructions: [
      'Start from our standard template and our preferred positions in the playbook.',
      'Leave anything I must fill in as [square brackets], and flag any clause you had to invent.',
    ],
    output: 'Give me the draft itself, then a short note on what you changed from the template and why.',
  },
  {
    when: /\b(find|search|look up|lookup|locate|which contracts?|how many|list( all)?|show me|where (is|are|do)|do we have|pull up)\b/,
    context: 'A question about paper we already hold.',
    audience: 'Write it for me, in-house counsel.',
    instructions: [
      'Search our own repository, contracts and past decisions — not the open web.',
      'Cite every source as the document name, the clause number and the date.',
      'If nothing matches, say so plainly instead of filling the gap.',
    ],
    output: 'Give the answer first, then the sources it rests on.',
  },
  {
    when: /\b(summari[sz]e|summary|brief me|tl;?dr|key (terms|points)|what('s| is) in|overview|digest)\b/,
    context: 'A document someone needs the short version of.',
    audience: 'Write it for me, in-house counsel.',
    instructions: ['Lead with the three things that matter most to us commercially.', 'Give a clause number for every fact.'],
    output: 'Keep it under 200 words: the three points, then the key terms — parties, term, value, renewal, liability cap, termination, governing law.',
  },
  {
    when: /\b(explain|what does|what is|why (do|does|is|are)|how does|meaning of|in plain|help me understand)\b/,
    context: 'A term or a clause I need in plain words.',
    audience: 'Write it for someone who is not a lawyer.',
    instructions: ['Explain it in plain English, without the terms of art.', 'Name the risk if we get it wrong.'],
    output: 'Keep it short: the explanation, then one worked example.',
  },
]

const GENERIC: Kind = {
  when: /$^/,
  context: 'In-house legal work for our company.',
  audience: 'Write it for me, in-house counsel.',
  instructions: [
    'Work from our own playbooks, contracts and past decisions, and cite each one you rely on.',
    'If something is missing before you can answer, ask me for it rather than assuming it.',
  ],
  output: 'Give the answer first, then the reasoning behind it.',
}

/* a request that already runs long keeps its own instructions in front */
const LONG = 'Follow the order I set out above, cite the clause or document behind every fact, and flag anything you are unsure of.'

const SPELL: Record<string, string> = { saas: 'SaaS', mnda: 'mNDA', poc: 'PoC' }
const ACRONYMS = new Set(['nda', 'msa', 'dpa', 'dpia', 'sow', 'sla', 'loi', 'rfp', 'rfi', 'gdpr', 'ccpa', 'hipaa', 'eula', 'baa', 'tsa', 'ip'])

const acronyms = (s: string) =>
  s.replace(/\b[A-Za-z]{2,6}\b/g, (w) => {
    const k = w.toLowerCase()
    if (SPELL[k]) return SPELL[k]
    if (ACRONYMS.has(k)) return k.toUpperCase()
    const one = k.slice(0, -1)
    if (k.endsWith('s') && SPELL[one]) return `${SPELL[one]}s`
    if (k.endsWith('s') && ACRONYMS.has(one)) return `${one.toUpperCase()}s`
    return w
  })
const capitalI = (s: string) => s.replace(/\bi\b/g, 'I').replace(/\bi'/g, "I'")
const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
const stop = (s: string) => (/[.?!]$/.test(s) ? s : s + (/^(what|why|how|when|who|which|where|is|are|does|do|can|should|could|would)\b/i.test(s) ? '?' : '.'))

/** The sentence the person typed, with the pleasantries peeled — never down to nothing. */
export function askCore(src: string): string {
  // spaces squash within a line; the person's own line breaks (a numbered list) stay
  let core = src.trim().replace(/[^\S\n]+/g, ' ').replace(/ *\n */g, '\n')
  for (let i = 0; i < 3 && core; i++) {
    const cut = core.replace(FILLER, '')
    if (!cut || cut === core) break
    // a cut that leaves "with the DPA" took the verb with it
    if (/^(with|about|on|for|in|of|to|at|by|from|the|a|an|my|our|this|that|these|those)\b/i.test(cut)) break
    core = cut
  }
  return core.replace(/[,;:]$/, '')
}

/** The five parts in their order, run together as prose; '' for an empty box. */
export function improvedPrompt(src: string): string {
  const core = askCore(src)
  // a stray "?" or an emoji has nothing in it to improve
  if (!/[a-z]{2}/i.test(core)) return core
  const kind = KINDS.find((k) => k.when.test(core.toLowerCase())) ?? GENERIC
  const parts = [
    kind.context,
    stop(capital(capitalI(acronyms(core)))),
    kind.audience,
    core.length > 240 ? LONG : kind.instructions.join(' '),
    kind.output,
  ]
  return parts.filter((x, i) => parts.indexOf(x) === i).join(' ')
}

export type ImproveOutcome =
  | { kind: 'empty' }
  | { kind: 'already' }
  | { kind: 'same' }
  | { kind: 'rewrite'; text: string }

export const IMPROVE_EMPTY = 'Write the question first — then I will tidy it.'
export const IMPROVE_ALREADY = 'That prompt is already as clear as Clavia can make it.'

/**
 * What one press does (r.improve-prompt-is-never-dead-and-says-why): an empty box is told to write
 * first, a prompt this already wrote is already as clear as it gets, and a rewrite that would change
 * nothing does nothing, silently. `last` is the text the previous rewrite put in the box.
 */
export function improveOutcome(text: string, last: string | null): ImproveOutcome {
  const src = text.trim()
  if (!src) return { kind: 'empty' }
  if (last !== null && src === last.trim()) return { kind: 'already' }
  const out = improvedPrompt(src)
  if (!out || out === src) return { kind: 'same' }
  return { kind: 'rewrite', text: out }
}
