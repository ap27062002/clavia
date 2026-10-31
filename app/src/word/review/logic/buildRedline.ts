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

// words, single punctuation marks and runs of spaces, so the text rebuilds exactly
const TOKEN = /\s+|[\p{L}\p{N}_]+|[^\p{L}\p{N}_\s]/gu

// above this many cells the exact diff is skipped (about 16MB)
const MAX_CELLS = 4_000_000

function tokenize(text: string): string[] {
  return text.match(TOKEN) ?? []
}

// joins runs of the same kind, so a removed phrase is struck through once
function merge(spans: RedlineSpan[]): RedlineSpan[] {
  const merged: RedlineSpan[] = []
  for (const span of spans) {
    const last = merged.at(-1)
    if (last && last.change === span.change) {
      last.text += span.text
      continue
    }
    merged.push({ ...span })
  }
  return merged
}

/**
 * The new wording as a redline against the old one, word by word (longest common subsequence).
 * On a tie the removal comes first, so a swap reads "old, then new".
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

  return merge(spans)
}
