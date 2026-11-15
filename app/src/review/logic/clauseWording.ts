// A clause's current wording, found in the document when the analysis sent none (LB-841).
//
// "LB | review.analyse_document" drops the model's `clauseText` when it is not word for word in
// the document (a curly quote, a dash, a number Word draws), yet still sends a fallback or
// not-acceptable clause its proposed wording (LB-247). The row then has no `text`, no `original`
// and no tracked changes: the list showed no section number, a click searched for the title and
// landed on any line naming it, and Apply had no words to replace ("no-original").
//
// The reasons' `quote`s are checked against the document by the same run and kept only when they
// are in it, word for word. A quote can sit in any clause the reasons mention, so a quote's
// sentence is the clause only when the proposed wording rewrites it: most of its words come back in
// the proposal. Widened to each neighbouring sentence the proposal also carries over, as the run
// widens its own `clauseText` (LB-586), and never to one it leaves out, which Apply would strike.
// Whenever that is not clear (no proposal, a heading, a quote in two places, no sentence the
// proposal rewrites) nothing is found, and the card fails safe as before rather than Apply
// overwriting the wrong words.

import { TYPED_NUMBER } from './sectionNumbers'

/** Word's control characters (comment anchors and the like), dropped before comparing, as the run does. */
// eslint-disable-next-line no-control-regex
const CONTROL = /[\u0000-\u0008\u000B\u000E-\u001F\u007F]/g

const norm = (text: string) => text.replace(CONTROL, '').split(/\s+/).filter(Boolean).join(' ')

/** Words a full stop follows without ending a sentence: "Acme Inc. shall", "Sec. 4", "No. 12". */
const ABBREVIATIONS = new Set([
  'inc', 'ltd', 'co', 'corp', 'llc', 'llp', 'plc', 'no', 'nos', 'sec', 'secs', 'art', 'arts', 'cl', 'para', 'paras',
  'sch', 'pt', 'vol', 'ch', 'fig', 'eg', 'ie', 'etc', 'vs', 'v', 'mr', 'mrs', 'ms', 'dr', 'st', 'jr', 'sr', 'approx',
  'ref', 'pp', 'p', 'al', 'cf', 'dept', 'est', 'jan', 'feb', 'mar', 'apr', 'jun', 'jul', 'aug', 'sep', 'sept', 'oct',
  'nov', 'dec', 'us', 'uk',
])

/**
 * The paragraph's sentences. A sentence ends only at ".", "!" or "?" followed by a capital, a digit,
 * a quote mark or a bracket, and never after an abbreviation or a single letter; anything less sure
 * keeps the words together, so a piece is never half a sentence.
 */
export function sentencesOf(paragraph: string): string[] {
  const words = paragraph.split(' ')
  const sentences: string[] = []
  let current: string[] = []
  words.forEach((word, index) => {
    current.push(word)
    const next = words[index + 1]
    if (!next || !/[.!?]["'”’)]*$/.test(word) || !/^["'“‘([]?[A-Z0-9]/.test(next)) return
    const bare = word.replace(/[.!?"'”’)]+$/, '').replace(/[^a-z0-9.]/gi, '').toLowerCase()
    if (bare.length <= 1 || ABBREVIATIONS.has(bare.replace(/\./g, '')) || bare.includes('.')) return
    sentences.push(current.join(' '))
    current = []
  })
  if (current.length) sentences.push(current.join(' '))
  return sentences
}

/**
 * Words that say nothing about which clause a sentence is: common English, and the words every
 * clause of a contract repeats. Two clauses sharing only these are not the same clause.
 */
const STOP_WORDS = new Set([
  'the', 'and', 'for', 'with', 'from', 'that', 'this', 'these', 'those', 'which', 'who', 'whom', 'its', 'their', 'them',
  'they', 'his', 'her', 'our', 'your', 'are', 'was', 'were', 'been', 'being', 'has', 'have', 'had', 'not', 'nor', 'but',
  'any', 'all', 'each', 'such', 'other', 'than', 'then', 'into', 'onto', 'upon', 'under', 'over', 'out', 'off', 'per',
  'via', 'within', 'without', 'between', 'after', 'before', 'during', 'where', 'when', 'whether', 'there', 'here',
  'herein', 'hereof', 'hereto', 'hereunder', 'thereof', 'thereto', 'therein', 'whereas', 'also', 'only', 'more', 'most',
  'less', 'same', 'may', 'might', 'must', 'shall', 'will', 'would', 'should', 'can', 'could', 'does', 'did', 'done',
  'one', 'two', 'party', 'parties', 'agreement', 'contract', 'supplier', 'customer', 'client', 'vendor', 'provider',
  'company', 'services', 'service', 'clause', 'section', 'schedule', 'applicable', 'including', 'include', 'includes',
  'set', 'forth', 'accordance', 'relevant', 'respect', 'relation', 'provided', 'pursuant', 'terms', 'term',
])

const wordsOf = (text: string) =>
  new Set(
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, ' ')
      .split(' ')
      .filter((word) => word.length > 2 && !STOP_WORDS.has(word)),
  )

/** The share of a piece's telling words that come back in the proposal; 0 for a piece under two of them. */
function overlap(piece: string, proposed: Set<string>): number {
  const words = [...wordsOf(piece)]
  return words.length < 2 ? 0 : words.filter((word) => proposed.has(word)).length / words.length
}

/**
 * A piece's telling words, each with how often it comes: a clause whose two points repeat the
 * same words reads as both points, not as either one, the way a set of words would read it.
 */
function countsOf(text: string): Map<string, number> {
  const counts = new Map<string, number>()
  for (const word of text.toLowerCase().replace(/[^a-z0-9]+/g, ' ').split(' ')) {
    if (word.length > 2 && !STOP_WORDS.has(word)) counts.set(word, (counts.get(word) ?? 0) + 1)
  }
  return counts
}

const total = (counts: Map<string, number>) => [...counts.values()].reduce((sum, count) => sum + count, 0)

/** How alike a piece's telling words and the proposal's are, both ways (Dice). */
function likenessOf(words: Set<string>, proposed: Set<string>): number {
  if (words.size < 2) return 0
  let shared = 0
  for (const word of words) if (proposed.has(word)) shared++
  return (2 * shared) / (words.size + proposed.size)
}

/**
 * How alike a piece and the proposal are, both ways (Dice): ranks the document's sentences, so a
 * short sentence of two shared words does not outrank the clause the proposal rewrites.
 */
const likeness = (piece: string, proposed: Set<string>) => likenessOf(wordsOf(piece), proposed)

/** How much of a piece the proposal must carry over to be its rewrite. */
const REWRITES = 0.5

/** The most another sentence may score, as a share of the quote's sentence, for the quote to win clearly. */
const CLEAR_MARGIN = 0.85

/** Whether the proposal carries over most of another sentence: three or more telling words, at least 60 percent. */
const carriesOver = (sentence: string, proposed: Set<string>) => wordsOf(sentence).size >= 3 && overlap(sentence, proposed) >= 0.6

/** A heading or a label, not a clause: no sentence end, and a dozen words or fewer. */
const isHeading = (paragraph: string) => !/[.;:!?]["'”’)]*$/.test(paragraph) && paragraph.split(' ').length <= 12

/** The positions of the paragraph's sentences that the quote touches, or undefined. */
function sentencesHolding(sentences: string[], quote: string): number[] | undefined {
  const joined = sentences.join(' ')
  const at = joined.indexOf(quote)
  if (at < 0) return undefined
  const end = at + quote.length
  let offset = 0
  const held: number[] = []
  sentences.forEach((sentence, position) => {
    const start = offset
    offset += sentence.length + 1
    if (start < end && start + sentence.length > at) held.push(position)
  })
  return held.length ? held : undefined
}

interface DocumentIndex {
  paragraphs: string[]
  /** Each paragraph's telling words with how often each comes, in the same order. */
  paragraphCounts: Map<string, number>[]
  /** Whether each paragraph is a heading, in the same order. */
  headings: boolean[]
  /** Each paragraph that is not a heading, with its sentences' telling words. */
  clauses: { paragraph: string; sentenceWords: Set<string>[] }[]
}

// the pane looks for every clause sent with no wording, on every progress poll, in the same
// document: it is split into paragraphs, sentences and words once, not once per clause (LB-841)
let lastIndex: { documentText: string; index: DocumentIndex } | undefined

function indexOf(documentText: string): DocumentIndex {
  if (lastIndex?.documentText === documentText) return lastIndex.index
  // a table row reads as its cells joined by tabs: each cell is a paragraph of its own
  const paragraphs = documentText
    .replace(/[\r\n\t]+/g, '\n')
    .split('\n')
    .map(norm)
    .filter(Boolean)
  const clauses = paragraphs
    .filter((paragraph) => !isHeading(paragraph))
    .map((paragraph) => ({ paragraph, sentenceWords: sentencesOf(paragraph).map(wordsOf) }))
  const index = { paragraphs, paragraphCounts: paragraphs.map(countsOf), headings: paragraphs.map(isHeading), clauses }
  lastIndex = { documentText, index }
  return index
}

/**
 * The sentences the quote touches, widened to each neighbouring sentence the proposal also
 * carries over, one at a time outwards (LB-586). A sentence the proposal does not carry over stops
 * the widening, so Apply never strikes a sentence the proposal leaves out.
 */
function widened(sentences: string[], held: number[], proposed: Set<string>): string {
  let first = held[0]!
  let last = held[held.length - 1]!
  while (first > 0 && carriesOver(sentences[first - 1]!, proposed)) first--
  while (last < sentences.length - 1 && carriesOver(sentences[last + 1]!, proposed)) last++
  return sentences.slice(first, last + 1).join(' ')
}

/** The wording without the section number typed before it ("9.2 "), which Apply must not strike. */
const withoutNumber = (text: string) => text.replace(TYPED_NUMBER, '').trim()

/**
 * The clause's wording in the document, from the reasons' verified quotes; undefined unless a quote
 * sits in exactly one paragraph and its sentence is what the proposed wording rewrites: most of its
 * telling words come back in the proposal, and no sentence elsewhere in the document comes near it.
 * Of several such quotes, the one most like the proposal wins.
 */
export function clauseWordingFromQuotes(
  documentText: string | undefined,
  quotes: string[],
  proposals: string[],
): string | undefined {
  if (!documentText?.trim()) return undefined
  const proposed = wordsOf(proposals.join(' '))
  if (!proposed.size) return undefined
  const index = indexOf(documentText)
  const counts = countsOf(proposals.join(' '))
  const found = clauseIn(index, quotes, proposed, counts)
  // [LB-841] Apply writes the whole proposal in place of the found words. When the proposal still
  // holds most of a paragraph next to them, beyond what the found words account for, Apply would
  // write that paragraph's words again and leave the paragraph as it was: the clause twice. The
  // card then stays as it came, rather than risk it.
  return found && !spillsOver(index, found, counts) ? found.wording : undefined
}

/** Where a found clause sits: its wording, and its first and last paragraph. */
interface Found {
  wording: string
  first: number
  last: number
}

function clauseIn(index: DocumentIndex, quotes: string[], proposed: Set<string>, counts: Map<string, number>): Found | undefined {
  const inSentences = sentenceWording(index, quotes, proposed)
  if (!inSentences) return paragraphsWording(index, quotes, counts)
  // the clause goes on past the quote's paragraph when the proposal holds most of the one next to
  // it too ("as follows:", then "a) ...", "b) ..."): only the run of paragraphs may stand for it
  if (spillsOver(index, inSentences, counts)) return paragraphsWording(index, quotes, counts)
  // what the sentence look found reads as nearly the whole proposal: it is the clause
  const proposedSize = total(counts)
  const sentenceFit = countLikeness(countsOf(inSentences.wording), counts, proposedSize)
  if (sentenceFit >= WHOLE_FIT) return inSentences
  // else the proposal may hold more of the clause than the quote's paragraph (a short opening
  // line, a short last point): the run of paragraphs, when it reads more like the whole proposal
  const inParagraphs = paragraphsWording(index, quotes, counts)
  return inParagraphs && countLikeness(countsOf(inParagraphs.wording), counts, proposedSize) > sentenceFit
    ? inParagraphs
    : inSentences
}

/** How far past a found clause a paragraph it may spill into can sit: past a lone "a)" line. */
const SPILL_REACH = 2

/** The share of a nearby paragraph's words left over in the proposal that makes it spilled into. */
const SPILLED = 0.6

/**
 * Whether the proposal holds most of a paragraph near the found clause, counting only its words
 * the found wording does not already account for (so a neighbour that merely shares the clause's
 * words, as 11.3 shares 11.2's, is not one). A heading line is looked past, not counted.
 */
function spillsOver({ paragraphs, paragraphCounts, headings }: DocumentIndex, found: Found, counts: Map<string, number>): boolean {
  const left = new Map(counts)
  for (const [word, count] of countsOf(found.wording)) {
    const remaining = (left.get(word) ?? 0) - count
    if (remaining > 0) left.set(word, remaining)
    else left.delete(word)
  }
  if (!left.size) return false
  const near = [
    ...Array.from({ length: SPILL_REACH }, (_, step) => found.first - 1 - step),
    ...Array.from({ length: SPILL_REACH }, (_, step) => found.last + 1 + step),
  ]
  return near.some((at) => {
    if (at < 0 || at >= paragraphs.length || headings[at]) return false
    const words = paragraphCounts[at]!
    const size = total(words)
    if (size < 3) return false
    let spilled = 0
    for (const [word, count] of words) spilled += Math.min(count, left.get(word) ?? 0)
    return spilled / size >= SPILLED
  })
}

/** How alike found words and the proposal must be for the sentence look's find to stand alone. */
const WHOLE_FIT = 0.8

/** The quote's sentence (or its neighbours) inside one paragraph, when the proposal rewrites it. */
function sentenceWording(
  { paragraphs, clauses }: DocumentIndex,
  quotes: string[],
  proposed: Set<string>,
): Found | undefined {
  let best: (Found & { score: number }) | undefined
  for (const raw of quotes) {
    const quote = norm(raw)
    if (!quote) continue
    const hits = paragraphs.filter((paragraph) => paragraph.includes(quote))
    if (hits.length !== 1) continue
    const paragraph = hits[0]!
    if (isHeading(paragraph)) continue
    const sentences = sentencesOf(paragraph)
    const held = sentencesHolding(sentences, quote)
    if (!held) continue
    const piece = held.map((position) => sentences[position]).join(' ')
    if (overlap(piece, proposed) < REWRITES) continue
    // the quote's sentence must be the one the proposal rewrites, clearly ahead of every sentence of
    // every other paragraph; a near twin elsewhere leaves it unsure, and unsure finds nothing
    const score = likeness(piece, proposed)
    let rival = 0
    for (const other of clauses) {
      if (other.paragraph === paragraph) continue
      for (const words of other.sentenceWords) rival = Math.max(rival, likenessOf(words, proposed))
    }
    if (score <= 0 || rival > score * CLEAR_MARGIN || (best && score <= best.score)) continue
    const wording = withoutNumber(widened(sentences, held, proposed))
    if (wording) best = { wording, score, first: paragraphs.indexOf(paragraph), last: paragraphs.indexOf(paragraph) }
  }
  return best
}

/** A clause runs over at most this many paragraphs: a heading line, its points and a closing line. */
const MAX_PARAGRAPHS = 6

/** How alike the paragraphs and the proposal must be, both ways, to be the clause it rewrites. */
const PARAGRAPHS_LIKENESS = 0.6

/** The most paragraphs a run may start at: those that read most like the proposal. */
const MAX_STARTS = 64

/** Dice over counted words: one paragraph against the proposal. */
function countLikeness(counts: Map<string, number>, proposed: Map<string, number>, proposedSize: number): number {
  let size = 0
  let shared = 0
  for (const [word, count] of counts) {
    size += count
    shared += Math.min(count, proposed.get(word) ?? 0)
  }
  return size + proposedSize ? (2 * shared) / (size + proposedSize) : 0
}

/** The share of its words a paragraph must have in the proposal for a run to start at it. */
const RUN_STARTS = 0.4

/** The best run of paragraphs must beat every run that shares no paragraph with it by this much. */
const PARAGRAPHS_LEAD = 0.1

/**
 * [LB-841] A clause written over several paragraphs ("11.2 ... as follows:", then "a) ...",
 * "b) ..." and a closing line): no one paragraph reads as the proposal, so the sentence look above
 * finds nothing. The run of paragraphs that reads most like the whole proposal is the clause, when
 * it clearly does: most words in common both ways, and well ahead of every other run. When a
 * reason's quote is in exactly one paragraph, the run must hold it. Joined by line breaks, as the
 * engine reads a clause of several paragraphs.
 */
function paragraphsWording(
  { paragraphs, paragraphCounts, headings }: DocumentIndex,
  quotes: string[],
  proposed: Map<string, number>,
): Found | undefined {
  const proposedSize = total(proposed)
  const anchors = new Set<number>()
  for (const raw of quotes) {
    const quote = norm(raw)
    if (!quote) continue
    const hits = paragraphs.flatMap((paragraph, at) => (paragraph.includes(quote) ? [at] : []))
    if (hits.length === 1) anchors.add(hits[0]!)
  }
  // a run starts at a paragraph that reads mostly as part of the proposal, and never at a heading;
  // of those, the ones that read most like it (a document of near-twin points has hundreds), and
  // the few just before a quoted paragraph, where its clause may open
  // one pass over the paragraphs: whether a run may start at each, and how much it reads like it
  const candidates: { at: number; score: number }[] = []
  for (let at = 0; at < paragraphs.length; at++) {
    if (headings[at]) continue
    let size = 0
    let inIt = 0
    let shared = 0
    for (const [word, count] of paragraphCounts[at]!) {
      const wanted = proposed.get(word) ?? 0
      size += count
      if (wanted) inIt += count
      shared += Math.min(count, wanted)
    }
    if (size && inIt / size >= RUN_STARTS) candidates.push({ at, score: (2 * shared) / (size + proposedSize) })
  }
  const startable = new Set(candidates.map(({ at }) => at))
  const ranked = candidates
    .toSorted((left, right) => right.score - left.score)
    .slice(0, MAX_STARTS)
    .map(({ at }) => at)
  const nearQuotes = [...anchors].flatMap((anchor) =>
    Array.from({ length: MAX_PARAGRAPHS }, (_, back) => anchor - back).filter((at) => startable.has(at)),
  )
  const starts = [...new Set([...ranked, ...nearQuotes])].toSorted((left, right) => left - right)
  const runs: { first: number; last: number; score: number }[] = []
  for (const first of starts) {
    // the words in common grow as each paragraph joins the run, so a run is scored in one pass
    const counts = new Map<string, number>()
    let size = 0
    let shared = 0
    for (let last = first; last < Math.min(paragraphs.length, first + MAX_PARAGRAPHS); last++) {
      // a heading between two points is the next clause starting
      if (last > first && headings[last]) break
      for (const [word, count] of paragraphCounts[last]!) {
        const before = counts.get(word) ?? 0
        const wanted = proposed.get(word) ?? 0
        counts.set(word, before + count)
        shared += Math.min(before + count, wanted) - Math.min(before, wanted)
        size += count
      }
      runs.push({ first, last, score: size ? (2 * shared) / (size + proposedSize) : 0 })
    }
  }
  const held = (run: { first: number; last: number }) =>
    !anchors.size || [...anchors].some((at) => at >= run.first && at <= run.last)
  // on a tie the fewer paragraphs win: a line next to the clause adds no word the proposal lacks
  const size = (run: { first: number; last: number }) => run.last - run.first
  let best: (typeof runs)[number] | undefined
  for (const run of runs) {
    if (!held(run)) continue
    if (!best || run.score > best.score + 1e-9 || (Math.abs(run.score - best.score) <= 1e-9 && size(run) < size(best))) best = run
  }
  if (!best || best.score < PARAGRAPHS_LIKENESS) return undefined
  const rival = Math.max(0, ...runs.filter((run) => run.last < best.first || run.first > best.last).map((run) => run.score))
  if (best.score - rival < PARAGRAPHS_LEAD) return undefined
  const wording = withoutNumber(paragraphs.slice(best.first, best.last + 1).join('\n'))
  return wording ? { wording, first: best.first, last: best.last } : undefined
}

/** A list marker a paragraph may open with: "a)", "(b)", "iv.", "2)". */
const MARKER = /^\s*\(?(?:[a-z]|[ivx]{1,5}|\d{1,2})[.)]\s*/i

/** The words a paragraph opens with, after its list marker: where it starts inside the proposal. */
function openingOf(paragraph: string): string[] {
  return paragraph.replace(MARKER, '').split(/\s+/).filter(Boolean).slice(0, 4)
}

/**
 * Every place a paragraph's opening words come in the rest of the proposal, with a list marker
 * glued on or spaced before them ("follows:a) Either", "breach; b) Either"): its first four words,
 * else three, else two, since the proposal may reword the rest of the line.
 */
function openingsIn(rest: string, opening: string[], marked = true): RegExpExecArray[] {
  const marker = marked ? '(\\(?(?:[a-z]|[ivx]{1,5}|\\d{1,2})[.)]\\s*)?' : '()'
  for (let count = Math.min(4, opening.length); count >= 2; count--) {
    const words = opening.slice(0, count).map(escape).join('\\s+')
    const all = [...rest.matchAll(new RegExp(`${marker}${words}`, 'gi'))]
    if (all.length) return all as RegExpExecArray[]
  }
  return []
}

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/**
 * [LB-841] The proposal laid out as the found clause is: the analysis runs a clause of several
 * paragraphs together ("as follows:a) Either Party ...;b) Subscription: ..."), and Apply would
 * write those letters into the text where Word draws them ("as follows:a)"). Each paragraph of the
 * clause after the first starts where its opening words come in the proposal; a list marker just
 * before them is kept when the document types its own, and dropped when Word draws it. A paragraph
 * whose opening is not found leaves the proposal as it came: the engine still keeps the paragraphs.
 */
export function shapedLikeFound(found: string, wording: string): string {
  const paragraphs = found.split('\n')
  if (paragraphs.length < 2 || wording.includes('\n')) return wording
  const pieces: string[] = []
  let rest = wording
  for (const [step, paragraph] of paragraphs.slice(1).entries()) {
    // a paragraph can also break a sentence ("... within thirty" / "(30) days ..."): its opening,
    // marker look-alike and all, is then found as it is written
    const listed = openingsIn(rest, openingOf(paragraph)).filter((match) => match.index > 0)
    const places = listed.length ? listed : openingsIn(rest, paragraph.split(/\s+/).filter(Boolean).slice(0, 4), false).filter((match) => match.index > 0)
    // two points can open alike ("where the other Party fails ...", "where the other Party
    // becomes ..."): the cut is where the words before it read most like the paragraph before
    const before = countsOf(paragraphs[step]!)
    const at = places
      .map((match) => ({ match, fit: countLikeness(countsOf(rest.slice(0, match.index)), before, total(before)) }))
      .reduce<{ match: RegExpExecArray; fit: number } | undefined>((top, place) => (!top || place.fit > top.fit ? place : top), undefined)?.match
    if (!at) return wording
    pieces.push(rest.slice(0, at.index).trimEnd())
    const typed = listed.length ? MARKER.exec(paragraph)?.[0] : undefined
    const body = rest.slice(at.index + (at[1]?.length ?? 0))
    rest = typed ? `${typed.trim()} ${body}` : body
  }
  pieces.push(rest.trim())
  return pieces.every(Boolean) ? pieces.join('\n') : wording
}
