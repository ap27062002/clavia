import type { ClausePosition, ReviewedClause } from '../types'

/** The search text and the position filter together. Search looks at the title only. */
export function filterClauses(
  clauses: ReviewedClause[],
  query: string,
  position: ClausePosition | undefined,
): ReviewedClause[] {
  const needle = query.trim().toLowerCase()
  if (!needle && !position) return clauses

  return clauses.filter((clause) => {
    if (position && clause.position !== position) return false
    return !needle || clause.title.toLowerCase().includes(needle)
  })
}
