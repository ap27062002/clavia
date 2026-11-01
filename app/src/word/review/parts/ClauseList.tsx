import { Loader2 } from 'lucide-react'
import { type ReactNode, useEffect, useLayoutEffect, useMemo, useRef } from 'react'

import { cn } from '@/lib/utils'

import { toClauseSections } from '../logic/clauseSections'
import type { ClausePosition, ReviewedClause } from '../types'
import ClauseRow from './ClauseRow'
import Placeholder from './Placeholder'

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
  isSearching = false,
  openClauseId,
  onOpen,
  onShowAll,
  onScrolledChange,
  renderDetail,
  viewPlaybookClause,
  layoutKey,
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

  if (clauses.length === 0) {
    if (isRunning && !isFiltered) {
      return (
        <div className="flex items-center gap-2 px-4 py-5 text-sm text-[var(--cv-text-soft)]">
          <Loader2 className="size-3.5 animate-spin" />
          Reviewing the document…
        </div>
      )
    }
    return isFiltered ? (
      <Placeholder
        action={{ label: 'Show all clauses', press: onShowAll }}
        boxed
        description={
          isSearching
            ? 'Nothing in this document matches the search. Show all clauses to see the rest.'
            : 'Nothing in this document fits the filter. Show all clauses to see the rest.'
        }
        title={isSearching ? 'No clauses match this search' : 'No clauses with this status'}
      />
    ) : (
      <Placeholder
        description="This playbook has no clauses to show yet."
        title="No clauses"
      />
    )
  }

  return (
    <div
      // while a run goes, room at the foot so the floating "Gathering Edits" pill never covers
      // the last row (LB-258)
      className={cn(
        'min-h-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-gutter:stable]',
        isRunning ? 'pb-16' : 'pb-6',
      )}
      onScroll={(event) => {
        const top = event.currentTarget.scrollTop
        scrollMemory.set(scrollKey, top)
        onScrolledChange(top > 2)
      }}
      ref={scrollerRef}
    >
      {sections.map((section) => (
        <section aria-label={section.label ?? 'Clauses'} key={section.id}>
          {section.label ? (
            <h3 className="px-4 pt-4 pb-1 text-xs font-medium text-[var(--cv-text-faint)]">{section.label}</h3>
          ) : null}
          {section.clauses.map((clause, index) => {
            const isOpen = openClauseId === clause.id && Boolean(clause.detail)
            const isLast = index === section.clauses.length - 1
            return (
              <div
                className={cn(!isLast && 'border-b border-[var(--cv-line-soft)]')}
                id={rowAnchorId(clause.id)}
                key={clause.id}
              >
                <ClauseRow
                  clause={clause}
                  isOpen={isOpen}
                  isRunning={isRunning}
                  onOpen={onOpen}
                  onViewPlaybookClause={clause.detail ? undefined : viewPlaybookClause?.(clause.id)}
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
