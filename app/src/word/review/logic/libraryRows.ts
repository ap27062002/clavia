import type { PlaybookSummary, PositionCounts } from '../types'
import { getPositionCounts } from './positionCounts'
import type { ReviewClause } from './reviewClauses'
import type { PlaybookRow } from './toPlaybookRows'

export type LibraryRow = PlaybookRow & {
  isRecommended?: true
  isReviewed?: true
  positionCounts?: PositionCounts
}

interface LibraryState {
  recommendedName: string | undefined
  reviews: Record<string, ReviewClause[] | undefined>
}

/**
 * The library as the pane lists it: the recommended playbook first and marked, and each one run
 * this session marked as reviewed with its counts. The counts come from the same function as the
 * risk bar, so the row's dots and the bar always agree.
 */
export function toLibraryRows(rows: PlaybookRow[], state: LibraryState): LibraryRow[] {
  const recommended = rows.find((row) => isRecommended(row, state.recommendedName))
  const ordered = recommended ? [recommended, ...rows.filter((row) => row !== recommended)] : rows
  return ordered.map((row) => {
    const clauses = state.reviews[row.id]
    return {
      ...row,
      ...(row === recommended ? { isRecommended: true as const } : {}),
      ...(clauses?.length ? { isReviewed: true as const, positionCounts: getPositionCounts(clauses) } : {}),
    }
  })
}

// the analysis names its pick by the playbook's own name; the title is the same name on most
function isRecommended(row: PlaybookRow, recommendedName: string | undefined) {
  if (!recommendedName) return false
  return row.playbookName?.trim() === recommendedName || row.name?.trim() === recommendedName
}

/** The few facts a library row prints. */
export function toPlaybookSummary(row: LibraryRow): PlaybookSummary {
  const description = typeof row.description === 'string' && row.description ? row.description : undefined
  return {
    id: row.id,
    name: row.name ?? row.playbookName ?? '',
    ...(description ? { description } : {}),
    ...(row.isRecommended ? { isRecommended: true } : {}),
    ...(row.isReviewed ? { isReviewed: true } : {}),
    ...(row.positionCounts ? { positionCounts: row.positionCounts } : {}),
  }
}
