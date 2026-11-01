import type { ContractReview, PlaybookClause, ReviewedClause } from '../types'
import type { PlaybookRow } from './livePlaybooks'
import type { ReviewClause } from './reviewClauses'
import { toReviewedClause } from './reviewClauses'
import { clauseTitleKey } from './storedPlaybook'

interface Options {
  /** What the run has scored so far. */
  clauses: ReviewClause[] | undefined
  /** The chosen playbook. */
  chosenRow: PlaybookRow | undefined
  /** The chosen playbook's clauses: the list every review is drawn on. */
  playbookClauses: PlaybookClause[]
  playbookId: string | undefined
}

/**
 * The review the pane draws: the chosen playbook's clauses, each with its verdict once one has
 * arrived. Before any verdict, every clause shows unscored. The name is the one the reader picked
 * in the list, not the one the analysis wrote down.
 */
export function getReview({ clauses, chosenRow, playbookClauses, playbookId }: Options): ContractReview | undefined {
  if (!chosenRow && !clauses?.length) return undefined
  const playbookName = chosenRow?.name ?? ''
  if (clauses?.length && playbookId) {
    return { playbookId, playbookName, clauses: mergeOntoPlaybook(clauses, playbookClauses) }
  }
  return { playbookId, playbookName, clauses: unscoredClauses(playbookClauses) }
}

// the playbook's own clauses, none judged yet; untitled placeholder rows are left out
function unscoredClauses(playbookClauses: PlaybookClause[]): ReviewedClause[] {
  return playbookClauses
    .filter((clause) => clause.title)
    .map((clause) => ({ id: clause.id, title: clause.title, position: 'unscored' as const }))
}

/**
 * The whole playbook, each clause with its verdict once one has arrived, so the list keeps its
 * full height from the start and each verdict lands on the row that was waiting for it.
 * Matched by title. A scored clause the playbook does not list goes at the end.
 */
function mergeOntoPlaybook(scored: ReviewClause[], playbookClauses: PlaybookClause[]) {
  const clauses = playbookClauses.filter((clause) => clause.title)
  if (clauses.length === 0) return scored.map(toReviewedClause)

  const byTitle = new Map(scored.map((clause) => [clauseTitleKey(clause.title), clause]))
  const rows: ReviewedClause[] = clauses.map((clause) => {
    const key = clauseTitleKey(clause.title)
    const match = byTitle.get(key)
    if (!match) return { id: clause.id, title: clause.title, position: 'unscored' }
    byTitle.delete(key)
    return toReviewedClause(match)
  })
  return [...rows, ...[...byTitle.values()].map(toReviewedClause)]
}
