import { useEffect, useMemo, useState } from 'react'

import type { DocumentHost } from '@/documentHost/types'
import type { ReviewedClause } from '../types'

/** A clause that has a place in the document: a missing one has none, so it never gets a number. */
const hasPlace = (clause: ReviewedClause) => clause.position !== 'missing' && Boolean(clause.clauseText?.trim())

/**
 * The review's clauses, each with the section number the document shows for it (LB-644,
 * legal-document.run-playbook.r.a-clause-shows-its-section-number). Read once a run is done, and
 * again only when the clauses' wording changes; a host that cannot read numbers leaves them off.
 */
export function useSectionNumbers(host: DocumentHost, clauses: ReviewedClause[], isRunning: boolean): ReviewedClause[] {
  const placed = useMemo(() => clauses.filter(hasPlace), [clauses])
  // one key per set of wordings, so a re-render with the same clauses reads nothing again
  const key = useMemo(() => placed.map((clause) => `${clause.id}\u0000${clause.clauseText}`).join('\u0001'), [placed])
  const [numbers, setNumbers] = useState<ReadonlyMap<string, string>>(new Map())
  const read = host.available && !isRunning ? host.sectionNumbers : undefined

  useEffect(() => {
    if (!read || !placed.length) return
    let isCurrent = true
    void read(placed.map((clause) => clause.clauseText)).then(
      (found) => {
        if (!isCurrent) return
        const next = new Map<string, string>()
        placed.forEach((clause, index) => {
          const number = found[index]
          if (number) next.set(clause.id, number)
        })
        setNumbers(next)
      },
      // the numbers are a help, never a reason to fail the list
      () => undefined,
    )
    return () => {
      isCurrent = false
    }
    // `placed` is read through `key`: the same wordings need no second read
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [read, key])

  return useMemo(
    () =>
      numbers.size
        ? clauses.map((clause) => {
            const section = hasPlace(clause) ? numbers.get(clause.id) : undefined
            return section ? { ...clause, section } : clause
          })
        : clauses,
    [clauses, numbers],
  )
}
