import { Eye, Play, RotateCw } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

import type { PlaybookSummary } from '../types'
import ReviewDots from './ReviewDots'

/** One playbook in the library: its name, a line under it, and Run, View or Re-run. */
export default function PlaybookRow({
  playbook,
  isCurrent = false,
  onRun,
  onOpen,
  onRerun,
}: {
  playbook: PlaybookSummary
  /** The playbook on screen behind the sheet. */
  isCurrent?: boolean
  onRun?: (playbookId: string) => void
  onOpen?: (playbookId: string) => void
  onRerun?: () => void
}) {
  const name = playbook.name.trim() || 'Untitled playbook'
  const clauses =
    playbook.clauseCount === undefined
      ? undefined
      : `${String(playbook.clauseCount)} clause${playbook.clauseCount === 1 ? '' : 's'}`
  const action = isCurrent
    ? { press: onRerun, Icon: RotateCw, label: 'Re-run', aria: `Re-run ${name}` }
    : playbook.isReviewed
      ? { press: onOpen && (() => { onOpen(playbook.id) }), Icon: Eye, label: 'View', aria: `View the review for ${name}` }
      : { press: onRun && (() => { onRun(playbook.id) }), Icon: Play, label: 'Run', aria: `Run ${name}` }

  const lines = (
    <span className="flex min-w-0 flex-1 flex-col gap-0.5">
      <span className="flex min-w-0 items-center gap-1.5">
        <span className="min-w-0 truncate text-sm font-medium text-[var(--cv-text)]" title={name}>
          {name}
        </span>
        {isCurrent ? (
          <span className="shrink-0 rounded-full bg-success px-1.5 py-px text-[10px] font-medium text-success-foreground">
            Current
          </span>
        ) : null}
      </span>
      {playbook.positionCounts ? (
        <ReviewDots counts={playbook.positionCounts} />
      ) : playbook.description ? (
        // one line, cut with an ellipsis (LB-260); the whole text on hover
        <span className="min-w-0 truncate text-xs text-[var(--cv-text-soft)]" title={playbook.description}>
          {playbook.description}
        </span>
      ) : null}
      {clauses ? <span className="text-[11px] text-[var(--cv-text-faint)]">{clauses}</span> : null}
    </span>
  )

  // a drawn page, the same mark the Playbooks list uses
  const page = (
    <span aria-hidden className="relative flex h-7 w-[22px] shrink-0 rounded-[3px] border border-[var(--cv-line-strong)] bg-[var(--cv-surface)]">
      <span className="absolute inset-x-1 top-1.5 h-px bg-[var(--cv-line-strong)] shadow-[0_3px_0_var(--cv-line-strong),0_6px_0_var(--cv-line-strong)]" />
    </span>
  )

  return (
    <div className="group flex items-center gap-3 px-4 py-2.5 transition-colors hover:bg-[var(--cv-bg-sunk)]">
      {page}
      {onOpen ? (
        <button
          aria-label={`Open ${name}`}
          className="flex min-w-0 flex-1 text-start outline-none focus-visible:underline"
          onClick={() => { onOpen(playbook.id) }}
          type="button"
        >
          {lines}
        </button>
      ) : (
        lines
      )}
      {action.press ? (
        <Button
          aria-label={action.aria}
          className={cn('shrink-0 rounded-full px-3 text-[13px]')}
          onClick={action.press}
          size="sm"
          variant="outline"
        >
          <action.Icon className="size-3" fill={action.Icon === Play ? 'currentColor' : 'none'} />
          {action.label}
        </Button>
      ) : null}
    </div>
  )
}
