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
  const index = { paragraphs, clauses }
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
  const { paragraphs, clauses } = indexOf(documentText)
  let best: { wording: string; score: number } | undefined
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
    if (wording) best = { wording, score }
  }
  return best?.wording
}
