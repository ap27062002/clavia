// "Gathering edits ••• N of total" while a run is going.
//
// "LB | review.analyse_document" answers once, at the end, with nothing on the way, so there is no
// real count of clauses done. N is an ESTIMATE from the time gone, as the ChargePoint add-in counts
// it up on its side: the playbook's clauses spread evenly over a typical run. It stops one short of
// the total, so it never claims the run is over before the real answer has arrived.

/** About how long one analysis takes on orbit (80 to 110 seconds measured). */
export const TYPICAL_RUN_MS = 100 * 1000

/** How many of `total` clauses to show as done, `elapsedMs` into a run. An estimate, not a count. */
export function estimateDone(elapsedMs: number, total: number): number {
  if (total <= 1 || elapsedMs <= 0) return 0
  const share = Math.floor((elapsedMs / TYPICAL_RUN_MS) * total)
  return Math.min(share, total - 1)
}
