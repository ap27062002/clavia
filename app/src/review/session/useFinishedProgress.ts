import { useState } from 'react'

import { nextShownFinished } from '../logic/runProgress'

/**
 * The clauses finished so far in the run that started at `startedAt` (see `nextShownFinished`):
 * it only rises within a run and starts again at 0 with the next one. Zero when nothing is running.
 */
export function useFinishedProgress(startedAt: number | undefined, finished: number, total: number): number {
  const [held, setHeld] = useState<{ startedAt: number | undefined; shown: number }>({ startedAt, shown: 0 })
  const before = held.startedAt === startedAt ? held.shown : 0
  const shown = startedAt === undefined ? 0 : nextShownFinished(before, finished, total)
  // kept in state, set while rendering when it changed (React's "storing information from
  // previous renders"), so the next look cannot show fewer
  if (held.startedAt !== startedAt || held.shown !== shown) setHeld({ startedAt, shown })
  return shown
}
