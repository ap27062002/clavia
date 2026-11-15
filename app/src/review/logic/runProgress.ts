// "Gathering edits ••• N of total" while a run is going (LB-258, LB-842).
//
// N is the clauses whose run has FINISHED: the rows of the list that hold a verdict. The review
// writes its clauses batch by batch as each is judged (LB-266), and the pane looks for them every
// few seconds, so a row leaves "unscored" only once its clause is done. A row still unscored has
// not been judged yet, so it is not counted. Before LB-842, N was an estimate from the clock that
// ran ahead of the rows actually done.

import type { ClausePosition } from '../types'

/** How many of the list's clauses hold a verdict: the ones whose run has finished. */
export function countFinished(clauses: ReadonlyArray<{ position: ClausePosition }>): number {
  return clauses.filter((clause) => clause.position !== 'unscored').length
}

/**
 * The N to show, given the N shown before in this run (`shown`), the clauses finished now
 * (`finished`) and the list's size (`total`). It never goes down within a run, as a look that
 * reads fewer rows is a slow read, not clauses undone; and it never passes the total.
 */
export function nextShownFinished(shown: number, finished: number, total: number): number {
  if (total <= 0) return 0
  return Math.min(Math.max(shown, finished, 0), total)
}
