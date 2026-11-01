import type { RedlineJoin, RedlineSpan } from '../types'

/** True when a proposal only adds text: nothing struck through, nothing kept. */
export function isInsertionOnly(redline: RedlineSpan[]): boolean {
  return redline.length > 0 && redline.every((span) => span.change === 'inserted')
}

/**
 * The two wordings a redline describes: what the document says now, and what it would say.
 * Nothing when there is nothing to anchor to, or the two are the same.
 */
export function redlineSides(
  redline: RedlineSpan[],
  join: RedlineJoin,
): { current: string; proposed: string } | undefined {
  if (redline.length === 0) return undefined
  const side = (drop: 'inserted' | 'deleted') =>
    redline
      .filter((span) => span.change !== drop)
      .map((span) => span.text)
      .join(join)
  const current = side('inserted')
  const proposed = side('deleted')
  if (!current || !proposed || current === proposed) return undefined
  return { current, proposed }
}

/** The spans with the missing spaces put back as plain text, for drawing. */
export function redlineForDisplay(redline: RedlineSpan[], join: RedlineJoin): RedlineSpan[] {
  if (!join) return redline
  return redline.flatMap((span, index) => (index === 0 ? [span] : [{ text: join }, span]))
}

// Runs of spaces, sentence punctuation that ends a word (`.,;:!?` before a space or the end), and
// everything else between spaces as one word. So a word keeps its brackets, quotes and inner
// marks — "[New", "Delhi]", "$100", "1.5", "assignment/transfer" — and a placeholder swap reads as
// whole words, never as a bracket kept and its contents changed. A comma or full stop after a word
// is still its own token, so changing one does not strike the word before it. The tokens rebuild
// the text exactly.
const TOKEN = /\s+|[.,;:!?]+(?=\s|$)|(?:[^\s.,;:!?]|[.,;:!?](?!\s|$))+/gu

// above this many cells the exact diff is skipped (about 16MB)
const MAX_CELLS = 4_000_000

function tokenize(text: string): string[] {
  return text.match(TOKEN) ?? []
}

const isSpace = (text: string) => /^\s+$/.test(text)

/** The whitespace both strings end with (or, `fromStart`, begin with). */
function sharedSpace(a: string, b: string, fromStart: boolean): string {
  const pick = (text: string) => (fromStart ? /^\s*/ : /\s*$/).exec(text)?.[0] ?? ''
  const left = pick(a)
  const right = pick(b)
  let length = 0
  while (
    length < left.length &&
    length < right.length &&
    (fromStart ? left[length] === right[length] : left.at(-1 - length) === right.at(-1 - length))
  ) {
    length++
  }
  return fromStart ? left.slice(0, length) : left.slice(left.length - length)
}

/**
 * The token diff as phrases: each run of changes becomes one struck phrase followed by one
 * inserted phrase, as a reader marks up a clause. A space left standing between two changes is
 * part of the change on both sides (so "[New Delhi]" strikes as one phrase, not "[New" and
 * "Delhi]" with a plain space between), and a space both sides start or end with is put back as
 * plain text outside the marks. Both sides still rebuild exactly.
 */
function toPhrases(spans: RedlineSpan[]): RedlineSpan[] {
  const out: RedlineSpan[] = []
  const pushPlain = (text: string) => {
    if (!text) return
    const last = out.at(-1)
    if (last && last.change === undefined) last.text += text
    else out.push({ text })
  }
  let index = 0
  while (index < spans.length) {
    if (spans[index].change === undefined) {
      pushPlain(spans[index].text)
      index++
      continue
    }
    let deleted = ''
    let inserted = ''
    while (index < spans.length) {
      const span = spans[index]
      if (span.change === 'deleted') deleted += span.text
      else if (span.change === 'inserted') inserted += span.text
      else if (isSpace(span.text) && spans[index + 1]?.change !== undefined) {
        deleted += span.text
        inserted += span.text
      } else break
      index++
    }
    // a space on the outside of both phrases is not part of the change
    const lead = deleted && inserted ? sharedSpace(deleted, inserted, true) : ''
    deleted = deleted.slice(lead.length)
    inserted = inserted.slice(lead.length)
    const trail = deleted && inserted ? sharedSpace(deleted, inserted, false) : ''
    deleted = deleted.slice(0, deleted.length - trail.length)
    inserted = inserted.slice(0, inserted.length - trail.length)
    pushPlain(lead)
    if (deleted) out.push({ text: deleted, change: 'deleted' })
    if (inserted) out.push({ text: inserted, change: 'inserted' })
    pushPlain(trail)
  }
  return out
}

/**
 * The new wording as a redline against the old one, word by word (longest common subsequence over
 * space-separated words), with each run of changes drawn as one struck phrase then one inserted
 * phrase. On a tie the removal comes first, so a swap reads "old, then new".
 */
export function buildRedline(original: string, updated: string): RedlineSpan[] {
  const before = tokenize(original)
  const after = tokenize(updated)

  if (before.length === 0 && after.length === 0) return []
  if (before.length === 0) return updated ? [{ text: updated, change: 'inserted' }] : []
  if (after.length === 0) return original ? [{ text: original, change: 'deleted' }] : []

  const beforeCount = before.length
  const afterCount = after.length

  if ((beforeCount + 1) * (afterCount + 1) > MAX_CELLS) {
    return [
      { text: original, change: 'deleted' },
      { text: updated, change: 'inserted' },
    ]
  }

  const rowWidth = afterCount + 1
  const lcs = new Int32Array((beforeCount + 1) * rowWidth)
  for (let beforeAt = beforeCount - 1; beforeAt >= 0; beforeAt--) {
    for (let afterAt = afterCount - 1; afterAt >= 0; afterAt--) {
      lcs[beforeAt * rowWidth + afterAt] =
        before[beforeAt] === after[afterAt]
          ? lcs[(beforeAt + 1) * rowWidth + afterAt + 1] + 1
          : Math.max(lcs[(beforeAt + 1) * rowWidth + afterAt], lcs[beforeAt * rowWidth + afterAt + 1])
    }
  }

  const spans: RedlineSpan[] = []
  let beforeAt = 0
  let afterAt = 0
  while (beforeAt < beforeCount && afterAt < afterCount) {
    if (before[beforeAt] === after[afterAt]) {
      spans.push({ text: before[beforeAt] })
      beforeAt++
      afterAt++
    } else if (lcs[(beforeAt + 1) * rowWidth + afterAt] >= lcs[beforeAt * rowWidth + afterAt + 1]) {
      spans.push({ text: before[beforeAt], change: 'deleted' })
      beforeAt++
    } else {
      spans.push({ text: after[afterAt], change: 'inserted' })
      afterAt++
    }
  }
  while (beforeAt < beforeCount) {
    spans.push({ text: before[beforeAt], change: 'deleted' })
    beforeAt++
  }
  while (afterAt < afterCount) {
    spans.push({ text: after[afterAt], change: 'inserted' })
    afterAt++
  }

  return toPhrases(spans)
}
