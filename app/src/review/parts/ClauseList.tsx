import { type ReactNode, useEffect, useLayoutEffect, useMemo, useRef } from 'react'

import { toClauseSections } from '../logic/clauseSections'
import { playbookLinkPlace } from '../logic/rowPlaybookLink'
import type { ClausePosition, ReviewedClause } from '../types'
import ClauseRow from './ClauseRow'
import Placeholder from './Placeholder'
import RunProgressCard from './RunProgressCard'

// where each review's list was scrolled to, so coming back to the tab lands in the same place
const scrollMemory = new Map<string, number>()

/** When each clause reached its current position, so a new verdict goes to the end of its group. */
function useArrivalOrder(clauses: ReviewedClause[]): ReadonlyMap<string, number> {
  const seen = useRef(new Map<string, { position: ClausePosition; order: number }>())
  const next = useRef(0)
  return useMemo(() => {
    const order = new Map<string, number>()
    for (const clause of clauses) {
      const previous = seen.current.get(clause.id)
      const entry =
        previous && previous.position === clause.position
          ? previous
          : { position: clause.position, order: next.current++ }
      seen.current.set(clause.id, entry)
      order.set(clause.id, entry.order)
    }
    return order
  }, [clauses])
}

const rowAnchorId = (clauseId: string) => `word-review-clause-${clauseId}`

/** The scrolling list of clauses in its groups, each row opening onto its detail. */
export default function ClauseList({
  clauses,
  scrollKey,
  isRunning,
  isFiltered,
  openClauseId,
  onOpen,
  onShowAll,
  onScrolledChange,
  renderDetail,
  viewPlaybookClause,
  layoutKey,
  runLabel = '',
}: {
  clauses: ReviewedClause[]
  /** Names this review, for remembering the scroll position. */
  scrollKey: string
  isRunning: boolean
  isFiltered: boolean
  /** The empty result comes from the search box, not only from the position filter. */
  isSearching?: boolean
  openClauseId?: string
  onOpen: (clauseId: string) => void
  onShowAll: () => void
  onScrolledChange: (isScrolled: boolean) => void
  renderDetail: (clause: ReviewedClause) => ReactNode
  /** Opens the playbook clause for a row with nothing of its own to open. */
  viewPlaybookClause?: (clauseId: string) => (() => void) | undefined
  /** Changes when the open clause's card changes size, so it is kept in view. */
  layoutKey: string
  /** The loading card's bold line, "<document> with the <playbook>", for a run with no rows yet. */
  runLabel?: string
}) {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const openedIds = useRef(new Set<string>())
  if (openClauseId) openedIds.current.add(openClauseId)

  const arrival = useArrivalOrder(clauses)
  const sections = toClauseSections(clauses, arrival)

  useLayoutEffect(() => {
    const scroller = scrollerRef.current
    const saved = scrollMemory.get(scrollKey)
    if (scroller && saved) scroller.scrollTop = saved
  }, [scrollKey])

  // once the open row has grown, bring the whole of it into view if it is cut off
  useEffect(() => {
    if (!openClauseId) return
    const timer = window.setTimeout(() => {
      const row = document.getElementById(rowAnchorId(openClauseId))
      row?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
    }, 240)
    return () => {
      window.clearTimeout(timer)
    }
  }, [openClauseId, layoutKey])

  // a run with no rows yet waits on the prototype's loading card (LB-571, 2026-11-17)
  if (clauses.length === 0 && isRunning && !isFiltered) return <RunProgressCard label={runLabel} />

  if (clauses.length === 0) {
    return (
      <div className="word-rv-list" data-empty="true">
        {isFiltered ? (
          <Placeholder
            action={{ label: 'Show all clauses', press: onShowAll }}
            description="Nothing in this document fits the filter. Show all clauses to see the rest."
            title="No clauses with this status"
          />
        ) : (
          <Placeholder
            description="Nothing in this document was scored against this playbook."
            title="No clauses reviewed"
          />
        )}
      </div>
    )
  }

  return (
    <div
      className="word-rv-list"
      onScroll={(event) => {
        const top = event.currentTarget.scrollTop
        scrollMemory.set(scrollKey, top)
        onScrolledChange(top > 2)
      }}
      ref={scrollerRef}
    >
      {sections.map((section, sectionIndex) => (
        <section aria-label={section.label ?? 'Clauses'} key={section.id} style={sectionIndex > 0 && !section.label ? { marginTop: 2 } : undefined}>
          {section.label ? <h3 className="word-rv-section-label">{section.label}</h3> : null}
          {section.clauses.map((clause, index) => {
            const isOpen = openClauseId === clause.id && Boolean(clause.detail)
            const isLast = index === section.clauses.length - 1
            return (
              <div className="word-rv-item" data-divider={!isLast} id={rowAnchorId(clause.id)} key={clause.id}>
                <ClauseRow
                  clause={clause}
                  isOpen={isOpen}
                  isRunning={isRunning}
                  onOpen={onOpen}
                  onViewPlaybookClause={
                    playbookLinkPlace(clause, isOpen) === 'row' ? viewPlaybookClause?.(clause.id) : undefined
                  }
                />
                {clause.detail ? (
                  <div aria-hidden={!isOpen} className="word-review-reveal" data-open={isOpen} inert={!isOpen}>
                    <div>{isOpen || openedIds.current.has(clause.id) ? renderDetail(clause) : null}</div>
                  </div>
                ) : null}
              </div>
            )
          })}
        </section>
      ))}
    </div>
  )
}
