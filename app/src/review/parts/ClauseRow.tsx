import { ChevronRight } from 'lucide-react'

import { POSITION_LABEL } from '../labels'
import type { ReviewedClause } from '../types'
import ClauseMark from './ClauseMark'

/**
 * One clause in the list, as www's ClauseRow draws it: its 18px mark, its title in text-sm
 * regular, and a 12px chevron that turns as the row opens. A clause still waiting for its verdict
 * shows the prototype's row spinner in the mark's place and its title as is (the wait follows the
 * prototype, LB-571, 2026-11-17). A clause with nothing to open but a
 * playbook clause to read ends in "View playbook clause" instead. Styles in review.css,
 * `.word-rv-row*`.
 */
export default function ClauseRow({
  clause,
  isOpen,
  isRunning,
  onOpen,
  onViewPlaybookClause,
}: {
  clause: ReviewedClause
  isOpen: boolean
  isRunning: boolean
  onOpen: (clauseId: string) => void
  /** For a clause with nothing of its own to open, or an open one with no suggestion card. */
  onViewPlaybookClause?: () => void
}) {
  const isUnscored = clause.position === 'unscored'
  const isAnalysing = isUnscored && isRunning
  const opens = Boolean(clause.detail)

  const content = (
    <>
      {isAnalysing ? (
        <span className="word-rv-spinner">
          {/* the prototype's row spinner, .jv-rowspin (LB-571, 2026-11-17) */}
          <span aria-label="Analyzing" className="word-rv-rowspin" role="img" />
        </span>
      ) : (
        <ClauseMark label={POSITION_LABEL[clause.position]} position={clause.position} />
      )}
      <span
        className="word-rv-row-title"
        data-analyzing={isAnalysing}
        title={clause.section ? `${clause.section} ${clause.title}` : clause.title}
      >
        {/* the section the document numbers this clause with, before its title (LB-644) */}
        {clause.section ? (
          <>
            <span className="word-rv-row-section">{clause.section}</span>{' '}
          </>
        ) : null}
        {clause.title}
      </span>
    </>
  )

  if (opens && onViewPlaybookClause) {
    // An open clause with no suggestion card carries the link on its own heading line, between
    // the title and the turned chevron, as www's ClauseRow does (LB-248). A button cannot hold a
    // button, so the row becomes the flex container and the title half is the press.
    return (
      <div className="word-rv-row">
        <button
          aria-expanded={isOpen}
          className="word-rv-row-press"
          onClick={() => {
            onOpen(clause.id)
          }}
          type="button"
        >
          {content}
        </button>
        <button className="word-rv-link" onClick={onViewPlaybookClause} type="button">
          View playbook clause
        </button>
        <ChevronRight aria-hidden className="word-rv-chevron" data-open={isOpen} />
      </div>
    )
  }

  if (opens) {
    return (
      <button
        aria-expanded={isOpen}
        className="word-rv-row"
        onClick={() => {
          onOpen(clause.id)
        }}
        type="button"
      >
        {content}
        <ChevronRight aria-hidden className="word-rv-chevron" data-open={isOpen} />
      </button>
    )
  }

  if (onViewPlaybookClause && !isAnalysing) {
    return (
      <div className="word-rv-row" data-static="true">
        <button
          aria-label={`${clause.title}. Read the playbook clause`}
          className="word-rv-row-press"
          onClick={onViewPlaybookClause}
          type="button"
        >
          {content}
        </button>
        <button className="word-rv-link" onClick={onViewPlaybookClause} tabIndex={-1} type="button">
          View playbook clause
        </button>
      </div>
    )
  }

  return (
    <div className="word-rv-row" data-static="true">
      {content}
      {/* the empty end slot while a run scores the row, so the title keeps its width */}
      {isAnalysing ? <span aria-hidden className="word-rv-row-slot" /> : null}
    </div>
  )
}
