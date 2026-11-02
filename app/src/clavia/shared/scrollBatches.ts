// A list that loads as you scroll, read from the server one batch at a time.
//
// Pure because what can go wrong is ORDER and COUNTING: a later batch that answers before an
// earlier one, a row that moved between two batches while they were read (an offset read
// shifts by one when a row is added or leaves the set), and a "more" claimed while a batch
// is still out. None of those break a build.

/** What one batch's read has said so far. `rows` is absent until it answers. */
export interface BatchRead<T> {
  rows?: T[]
  loading: boolean
  error?: unknown
  hasMore?: boolean
  total?: number
  refetch: () => unknown
}

export interface MergedBatches<T> {
  /** every row read so far, in batch order, each row once */
  rows: T[]
  /** the first batch has not answered: the list has nothing to show yet */
  loading: boolean
  /** the FIRST batch failed: there is no list at all */
  failed: boolean
  /** a later batch is out */
  loadingMore: boolean
  /** a later batch failed: the rows above it stay, and it can be asked again */
  moreFailed: boolean
  /** the last batch read says there is another after it */
  hasMore: boolean
  /** the count the server stated, when it stated one */
  total?: number
  /** asks every failed batch again */
  retry: () => void
}

/**
 * Batches `0..last`, in order. Rows are taken from the run of batches that have answered
 * from the first one on, and stop at the first gap: a batch 2 that answered before batch 1
 * would otherwise be drawn above rows it comes after.
 */
export function mergeBatches<T>(reads: (BatchRead<T> | undefined)[], idOf: (row: T) => string): MergedBatches<T> {
  const seen = new Set<string>()
  const rows: T[] = []
  let answered = 0
  for (const read of reads) {
    if (!read?.rows) break
    answered += 1
    for (const row of read.rows) {
      const id = idOf(row)
      if (seen.has(id)) continue
      seen.add(id)
      rows.push(row)
    }
  }
  const first = reads[0]
  const later = reads.slice(1)
  const failedReads = reads.filter((r) => r && r.error && !r.rows)
  const last = reads[reads.length - 1]
  return {
    rows,
    loading: !first?.rows && !first?.error,
    failed: !!first?.error && !first.rows,
    loadingMore: later.some((r) => !r || (!r.rows && !r.error)),
    moreFailed: later.some((r) => !!r?.error && !r.rows),
    // only once every batch asked for has answered: a "more" from an older batch is stale
    hasMore: answered === reads.length && last?.hasMore === true,
    total: first?.total,
    retry: () => failedReads.forEach((r) => r!.refetch()),
  }
}
