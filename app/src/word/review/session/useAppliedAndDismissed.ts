import { useCallback, useEffect, useRef, useState } from 'react'

import type { DocumentActionResult } from '../types'

interface ClauseWrites {
  /** The newest write that Word confirmed. */
  landed: number
  /** Whether the clause reads as applied after that write. */
  confirmed: boolean
  inFlight: number
}

function toggled(current: ReadonlySet<string>, id: string, isIn: boolean): ReadonlySet<string> {
  if (current.has(id) === isIn) return current
  const next = new Set(current)
  if (isIn) next.add(id)
  else next.delete(id)
  return next
}

/**
 * Which clauses the pane shows as applied, and which have a write still running in Word.
 *
 * An apply shows as applied at once, then settles on what Word answered. An undo keeps the applied
 * card (with a busy Undo) until Word answers, so the card never flickers back and forth. Two
 * writes to one clause settle on the newest one Word confirmed.
 */
export function useAppliedClauses(initiallyApplied: ReadonlySet<string>) {
  const [appliedClauseIds, setApplied] = useState<ReadonlySet<string>>(() => new Set(initiallyApplied))
  const [pendingClauseIds, setPending] = useState<ReadonlySet<string>>(() => new Set<string>())
  const writes = useRef(new Map<string, ClauseWrites>())
  const tickets = useRef(0)
  const seed = useRef(initiallyApplied)

  const write = useCallback((clauseId: string, applied: boolean, outcome: DocumentActionResult) => {
    tickets.current += 1
    const ticket = tickets.current
    const history = writes.current.get(clauseId) ?? {
      landed: 0,
      confirmed: seed.current.has(clauseId),
      inFlight: 0,
    }
    history.inFlight += 1
    writes.current.set(clauseId, history)
    setPending((current) => toggled(current, clauseId, true))
    if (applied) setApplied((current) => toggled(current, clauseId, true))

    const settle = (ok: boolean) => {
      const current = writes.current.get(clauseId)
      if (!current) return
      current.inFlight -= 1
      if (ok && ticket > current.landed) {
        current.landed = ticket
        current.confirmed = applied
      }
      if (current.inFlight > 0) return
      setPending((ids) => toggled(ids, clauseId, false))
      setApplied((ids) => toggled(ids, clauseId, current.confirmed))
    }
    void Promise.resolve(outcome).then(
      (result) => {
        settle(result !== false)
      },
      () => {
        settle(false)
      },
    )
  }, [])

  return { appliedClauseIds, pendingClauseIds, write }
}

/** Proposals the reader put away, reported back so the session keeps them. */
export function useDismissedClauses(
  initiallyDismissed: ReadonlySet<string>,
  onChange: (ids: ReadonlySet<string>) => void,
) {
  const [dismissedClauseIds, setIds] = useState<ReadonlySet<string>>(() => new Set(initiallyDismissed))
  const setDismissed = useCallback((clauseId: string, isDismissed: boolean) => {
    setIds((current) => toggled(current, clauseId, isDismissed))
  }, [])
  useEffect(() => {
    onChange(dismissedClauseIds)
  }, [dismissedClauseIds, onChange])
  return { dismissedClauseIds, setDismissed }
}
