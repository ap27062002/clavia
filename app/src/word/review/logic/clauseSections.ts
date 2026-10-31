import { MISSING_SECTION_LABEL, UNCOVERED_SECTION_LABEL } from '../labels'
import type { ClausePosition, ReviewedClause } from '../types'

// worst first: the red lines are what stop a contract being signed
const SEVERITY: Record<ClausePosition, number> = {
  unacceptable: 0,
  fallback: 1,
  preferred: 2,
  unscored: 3,
  missing: 4,
  none: 5,
}

/**
 * The two positions no wording can be written for: `missing` has no text in the document to
 * change, and `none` has no playbook wording to change it to.
 */
export function cannotBeApplied(position: ClausePosition): boolean {
  return position === 'missing' || position === 'none'
}

export interface ClauseSection {
  id: 'scored' | 'missing' | 'uncovered'
  /** The heading above the group. The scored group has none. */
  label?: string
  clauses: ReviewedClause[]
}

/**
 * The list in three groups: the scored clauses (worst first, then in the order each one reached its
 * position), the ones missing from the document, and the ones the playbook does not cover.
 * Empty groups are left out.
 */
export function toClauseSections(
  clauses: ReviewedClause[],
  /** When each clause reached its current position. Without it, the list order stands in. */
  arrival?: ReadonlyMap<string, number>,
): ClauseSection[] {
  const joined = (clause: ReviewedClause, index: number) => arrival?.get(clause.id) ?? index
  const scored = clauses
    .map((clause, index) => ({ clause, index }))
    .filter((entry) => !cannotBeApplied(entry.clause.position))
    .toSorted(
      (left, right) =>
        SEVERITY[left.clause.position] - SEVERITY[right.clause.position] ||
        joined(left.clause, left.index) - joined(right.clause, right.index),
    )
    .map((entry) => entry.clause)

  const sections: ClauseSection[] = [
    { id: 'scored', clauses: scored },
    {
      id: 'missing',
      label: MISSING_SECTION_LABEL,
      clauses: clauses.filter((clause) => clause.position === 'missing'),
    },
    {
      id: 'uncovered',
      label: UNCOVERED_SECTION_LABEL,
      clauses: clauses.filter((clause) => clause.position === 'none'),
    },
  ]
  return sections.filter((section) => section.clauses.length > 0)
}
