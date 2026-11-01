import type { PlaybookSummary, PositionCounts } from '../types'
import { getPositionCounts } from './positionCounts'
import type { ReviewClause } from './reviewClauses'
import type { PlaybookRow } from './toPlaybookRows'

export type LibraryRow = PlaybookRow & {
  isReviewed?: true
  positionCounts?: PositionCounts
}

/**
 * The library as the pane lists it: each playbook run this session marked as reviewed, with its
 * counts. The counts come from the same function as the risk bar, so the row's dots and the bar
 * always agree.
 *
 * No playbook is marked recommended: the old analysis picked one when called with no playbook,
 * but "Playbook | Analyse document" needs one to run, so nothing makes that pick any more.
 */
export function toLibraryRows(
  rows: PlaybookRow[],
  reviews: Record<string, ReviewClause[] | undefined>,
): LibraryRow[] {
  return rows.map((row) => {
    const clauses = reviews[row.id]
    return {
      ...row,
      ...(clauses?.length ? { isReviewed: true as const, positionCounts: getPositionCounts(clauses) } : {}),
    }
  })
}

/** The few facts a library row prints. */
export function toPlaybookSummary(row: LibraryRow): PlaybookSummary {
  const description = typeof row.description === 'string' && row.description ? row.description : undefined
  return {
    id: row.id,
    name: row.name ?? row.playbookName ?? '',
    ...(description ? { description } : {}),
    ...(row.isReviewed ? { isReviewed: true } : {}),
    ...(row.positionCounts ? { positionCounts: row.positionCounts } : {}),
  }
}
