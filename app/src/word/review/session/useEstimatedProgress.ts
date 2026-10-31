import { useEffect, useState } from 'react'

import { estimateDone } from '../logic/estimateProgress'

const TICK_MS = 1000

/**
 * The estimated clauses done of a run that started at `startedAt` (see `estimateDone`: the
 * analysis reports no progress, so this counts up with the clock). Zero when nothing is running.
 */
export function useEstimatedProgress(startedAt: number | undefined, total: number): number {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    if (startedAt === undefined) return undefined
    setNow(Date.now())
    const timer = setInterval(() => {
      setNow(Date.now())
    }, TICK_MS)
    return () => {
      clearInterval(timer)
    }
  }, [startedAt])
  return startedAt === undefined ? 0 : estimateDone(now - startedAt, total)
}
