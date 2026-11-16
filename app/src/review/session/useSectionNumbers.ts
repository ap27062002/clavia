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

/**
 * Every text a clause is looked up by: its place text, or with none, each word-for-word quote of
 * its reasons (QA, 16 Nov: "General Provisions" is 8.3 and 8.5 with 8.4 between, so the run sends
 * no wording; it shows "8.3, 8.5").
 */
const lookupTexts = (clause: ReviewedClause, added: ReadonlyMap<string, string>): string[] => {
  const text = placeText(clause, added)
  if (text) return [text]
  return clause.position === 'missing' ? [] : (clause.quotes ?? []).map((quote) => quote.trim()).filter(Boolean)
}

/** "8.3" before "8.5" before "10.1": the order the document numbers them in. */
const byNumber = (a: string, b: string) => {
  const x = a.split('.').map(Number)
  const y = b.split('.').map(Number)
  for (let at = 0; at < Math.max(x.length, y.length); at += 1) {
    const diff = (x[at] ?? -1) - (y[at] ?? -1)
    if (diff) return diff
  }
  return 0
}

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
    () => clauses.flatMap((clause) => lookupTexts(clause, added).map((text) => ({ id: clause.id, text }))),
    [clauses, added],
  )
  // one key per set of wordings, so a re-render with the same clauses reads nothing again
  const key = useMemo(() => placed.map((clause) => `${clause.id}\u0000${clause.text}`).join('\u0001'), [placed])
  const [numbers, setNumbers] = useState<ReadonlyMap<string, string>>(new Map())
  // a split clause's quotes in document order, so Go to lands on the first place shown ("8.3")
  const [quoteOrder, setQuoteOrder] = useState<ReadonlyMap<string, string[]>>(new Map())
  const read = host.available && !isRunning ? host.sectionNumbers : undefined

  useEffect(() => {
    if (!read || !placed.length) return
    let isCurrent = true
    void read(placed.map((clause) => clause.text)).then(
      (found) => {
        if (!isCurrent) return
        // a clause found by several quotes takes each number once, in document order: "8.3, 8.5"
        const all = new Map<string, string[]>()
        const quoted = new Map<string, { text: string; number: string }[]>()
        placed.forEach((clause, index) => {
          const number = found[index]
          if (number && !all.get(clause.id)?.includes(number)) all.set(clause.id, [...(all.get(clause.id) ?? []), number])
          if (number) quoted.set(clause.id, [...(quoted.get(clause.id) ?? []), { text: clause.text, number }])
        })
        setNumbers(new Map([...all].map(([id, list]) => [id, [...list].sort(byNumber).join(', ')])))
        setQuoteOrder(
          new Map(
            [...quoted]
              .filter(([, list]) => list.length > 1)
              .map(([id, list]) => [id, [...list].sort((a, b) => byNumber(a.number, b.number)).map((entry) => entry.text)]),
          ),
        )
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
            const section = lookupTexts(clause, added).length ? numbers.get(clause.id) : undefined
            const ordered = !clause.clauseText && quoteOrder.get(clause.id)
            const withQuotes = ordered ? { ...clause, quotes: [...ordered, ...(clause.quotes ?? []).filter((quote) => !ordered.includes(quote.trim()))] } : clause
            return section && !titleHasNumber(clause, section) ? { ...withQuotes, section } : withQuotes
          })
        : clauses,
    [clauses, numbers, added, quoteOrder],
  )
}
