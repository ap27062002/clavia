import type { ReviewedClause } from '../types'

/**
 * The clauses as the document reads now. An applied clause takes the position of the wording that
 * was written, so the row and the bar stop showing a problem the reader just fixed. The same array
 * comes back when nothing moved.
 */
export function withAppliedPositions(
  clauses: ReviewedClause[],
  appliedClauseIds: ReadonlySet<string>,
): ReviewedClause[] {
  if (appliedClauseIds.size === 0) return clauses

  let moved = false
  const next = clauses.map((clause) => {
    if (!appliedClauseIds.has(clause.id)) return clause
    const applied = clause.detail?.suggestion?.position
    // an added clause stays under Missing, marked added, until the next run checks it (LB-632)
    if (clause.detail?.suggestion?.addLabel) return clause
    if (!applied || applied === clause.position) return clause
    moved = true
    return { ...clause, position: applied }
  })

  return moved ? next : clauses
}
