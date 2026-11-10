// Finding a clause in a request document's blocks (LB-547): which blocks of the outline
// (./read.ts) hold the words a review card or a chat quotes, so the page can scroll there and
// mark them.
//
// The same two passes the Word locator makes (word/bridge/locatorBody.ts), on the outline's
// plain text instead of Word's paragraphs:
//   1. the words as they are, ignoring case, spaces and quote or dash style, across block
//      boundaries, since a clause often runs over several paragraphs;
//   2. failing that, the block that shares the most of the clause's words, in order (longest
//      common subsequence), grown over the neighbours that are still the clause. The analysis
//      quotes the document loosely (a list marker dropped, a heading glued on), so an exact
//      search alone misses clauses that are plainly there.

import type { LiveBlock } from '@/data/liveDoc'
import { lcsLen } from '@/word/engine/text/lcs'
import { squash } from '@/word/engine/text/normalize'
import { wordKeys } from '@/word/engine/text/tokens'

export type Located =
  | { ok: true; blockIds: string[]; exact: boolean }
  | { ok: false; reason: string }

export const NOT_IN_DOCUMENT = 'That clause is no longer in the document.'

// how much of the clause one block must share to be its home, and how much of a neighbour
// must be the clause's words to be taken in with it
const BEST_SHARE = 0.6
const NEIGHBOUR_SHARE = 0.7
// too few words to score: "Term" alone is in every contract
const MIN_WORDS = 3

const key = (text: string) => squash(text).toLowerCase()

/** The blocks that hold `text`, in document order. */
export function locateClause(blocks: LiveBlock[], text: string): Located {
  const wanted = key(text)
  if (!wanted) return { ok: false, reason: 'There is no clause text to look for.' }
  return exactly(blocks, wanted) ?? closely(blocks, text) ?? { ok: false, reason: NOT_IN_DOCUMENT }
}

function exactly(blocks: LiveBlock[], wanted: string): Located | null {
  const keys = blocks.map((b) => key(b.text))
  const starts: number[] = []
  let joined = ''
  for (const k of keys) {
    starts.push(joined.length)
    joined += k
  }
  const at = joined.indexOf(wanted)
  if (at < 0) return null
  const end = at + wanted.length
  const blockIds = blocks.filter((_, i) => keys[i] && starts[i] < end && starts[i] + keys[i].length > at).map((b) => b.id)
  return { ok: true, blockIds, exact: true }
}

function closely(blocks: LiveBlock[], text: string): Located | null {
  const clause = wordKeys(text)
  if (clause.length < MIN_WORDS) return null
  const words = blocks.map((b) => wordKeys(b.text))
  let best = -1
  let bestShare = 0
  words.forEach((w, i) => {
    if (!w.length) return
    const share = lcsLen(w, clause) / Math.min(clause.length, Math.max(w.length, MIN_WORDS))
    if (share > bestShare) {
      best = i
      bestShare = share
    }
  })
  if (best < 0 || bestShare < BEST_SHARE) return null
  const isClause = (i: number) => words[i].length > 0 && lcsLen(words[i], clause) / words[i].length >= NEIGHBOUR_SHARE
  let from = best
  let to = best
  while (from > 0 && isClause(from - 1)) from--
  while (to < blocks.length - 1 && isClause(to + 1)) to++
  return { ok: true, blockIds: blocks.slice(from, to + 1).map((b) => b.id), exact: false }
}
