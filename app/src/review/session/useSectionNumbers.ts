import { useEffect, useMemo, useState } from 'react'

import type { DocumentHost } from '@/documentHost/types'
import { paragraphNumber } from '../logic/sectionNumbers'
import type { ReviewedClause } from '../types'

const NONE: ReadonlyMap<string, string> = new Map()

/**
 * The words a clause is found by in the document: its own wording, or for a missing clause, what
 * its add wrote there (QA, 16 Nov: an added "8. Indemnification and Liability" showed no number).
 * A missing clause not added has no place, so it never gets a number.
 */
const placeText = (clause: ReviewedClause, added: ReadonlyMap<string, string>) =>
  (clause.position === 'missing' ? added.get(clause.id) : clause.clauseText)?.trim() || undefined

/** A title that already opens with the number ("6. No Warranty", a heading taken from the document) shows it once. */
const titleHasNumber = (clause: ReviewedClause, number: string) => paragraphNumber({ text: clause.title }) === number

/**
 * The review's clauses, each with the section number the document shows for it (LB-644,
 * legal-document.run-playbook.r.a-clause-shows-its-section-number). Read once a run is done, and
 * again only when the clauses' wording changes; a host that cannot read numbers leaves them off.
 */
export function useSectionNumbers(
  host: DocumentHost,
  clauses: ReviewedClause[],
  isRunning: boolean,
  added: ReadonlyMap<string, string> = NONE,
): ReviewedClause[] {
  const placed = useMemo(
    () => clauses.flatMap((clause) => {
      const text = placeText(clause, added)
      return text ? [{ id: clause.id, text }] : []
    }),
    [clauses, added],
  )
  // one key per set of wordings, so a re-render with the same clauses reads nothing again
  const key = useMemo(() => placed.map((clause) => `${clause.id}\u0000${clause.text}`).join('\u0001'), [placed])
  const [numbers, setNumbers] = useState<ReadonlyMap<string, string>>(new Map())
  const read = host.available && !isRunning ? host.sectionNumbers : undefined

  useEffect(() => {
    if (!read || !placed.length) return
    let isCurrent = true
    void read(placed.map((clause) => clause.text)).then(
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
            const section = placeText(clause, added) ? numbers.get(clause.id) : undefined
            return section && !titleHasNumber(clause, section) ? { ...clause, section } : clause
          })
        : clauses,
    [clauses, numbers, added],
  )
}
