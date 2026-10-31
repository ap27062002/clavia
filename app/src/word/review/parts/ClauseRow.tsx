import { ChevronRight, Loader2 } from 'lucide-react'

import { cn } from '@/lib/utils'

import { POSITION_LABEL } from '../labels'
import type { ReviewedClause } from '../types'
import ClauseMark from './ClauseMark'

const ROW_CLASS =
  'flex min-h-10 w-full min-w-0 items-center gap-2.5 px-4 py-2 text-start transition-colors duration-150'

/**
 * One clause in the list: its mark, its title and a chevron when it opens. A clause still waiting
 * for its verdict shows a small spinner. A clause with nothing to open but a playbook clause to
 * read opens that instead.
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
  /** Only for a clause with nothing of its own to open. */
  onViewPlaybookClause?: () => void
}) {
  const isUnscored = clause.position === 'unscored'
  const isAnalysing = isUnscored && isRunning
  const opens = Boolean(clause.detail)

  const content = (
    <>
      {isAnalysing ? (
        <span aria-label="Reviewing" className="flex size-[18px] shrink-0 items-center justify-center" role="img">
          <Loader2 className="size-3 animate-spin text-[var(--cv-text-faint)]" />
        </span>
      ) : (
        <ClauseMark label={POSITION_LABEL[clause.position]} position={clause.position} />
      )}
      <span
        className={cn('min-w-0 flex-1 truncate text-sm text-[var(--cv-text)]', isAnalysing && 'word-review-shimmer')}
        title={clause.title}
      >
        {clause.title}
      </span>
    </>
  )

  if (opens) {
    return (
      <button
        aria-expanded={isOpen}
        className={cn(ROW_CLASS, 'hover:bg-[var(--cv-bg-sunk)]', isOpen && 'bg-[var(--cv-bg-sunk)]/60')}
        onClick={() => {
          onOpen(clause.id)
        }}
        type="button"
      >
        {content}
        <ChevronRight
          aria-hidden
          className={cn(
            'size-3.5 shrink-0 text-[var(--cv-text-faint)] transition-transform duration-200',
            isOpen && 'rotate-90',
          )}
        />
      </button>
    )
  }

  if (onViewPlaybookClause && !isAnalysing) {
    return (
      <button
        aria-label={`${clause.title}. Read the playbook clause`}
        className={cn(ROW_CLASS, 'group hover:bg-[var(--cv-bg-sunk)]')}
        onClick={onViewPlaybookClause}
        type="button"
      >
        {content}
        <span className="shrink-0 text-xs text-[var(--cv-gold)] opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
          View
        </span>
      </button>
    )
  }

  return <div className={cn(ROW_CLASS, 'cursor-default')}>{content}</div>
}
