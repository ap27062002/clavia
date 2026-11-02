import { Eye, Play, RefreshCw } from 'lucide-react'

import type { PlaybookSummary } from '../types'
import ReviewDots from './ReviewDots'

/**
 * One playbook: a drawn page, its name (and "Current" for the one behind the sheet), a line
 * under it, and Run, View or Re-run — www's PlaybookSheetRow in the sheet and PlaybookRow on the
 * first screen. Styles in review.css, `.word-rv-pb-*`.
 */
export default function PlaybookRow({
  playbook,
  isCurrent = false,
  variant = 'sheet',
  onRun,
  onOpen,
  onRerun,
}: {
  playbook: PlaybookSummary
  /** The playbook on screen behind the sheet. */
  isCurrent?: boolean
  variant?: 'sheet' | 'library'
  onRun?: (playbookId: string) => void
  onOpen?: (playbookId: string) => void
  onRerun?: () => void
}) {
  const name = playbook.name.trim() || 'Untitled playbook'
  const action = isCurrent
    ? { press: onRerun, Icon: RefreshCw, kind: 'rerun', label: 'Re-run', aria: `Re-run ${name}` }
    : playbook.isReviewed
      ? { press: onOpen && (() => { onOpen(playbook.id) }), Icon: Eye, kind: 'view', label: 'View', aria: `View the review against ${name}` }
      : { press: onRun && (() => { onRun(playbook.id) }), Icon: Play, kind: 'run', label: 'Run', aria: `Run ${name}` }

  const lines = (
    <>
      <span className="word-rv-pb-name-row">
        <span className="word-rv-pb-name" title={name}>
          {name}
        </span>
        {isCurrent ? <span className="word-rv-current">Current</span> : null}
      </span>
      {playbook.positionCounts ? (
        <ReviewDots counts={playbook.positionCounts} />
      ) : playbook.description ? (
        <span className="word-rv-pb-sub" title={playbook.description}>
          {playbook.description}
        </span>
      ) : null}
    </>
  )

  return (
    <div className="word-rv-pb-row" data-variant={variant}>
      <span aria-hidden className="word-rv-doc" />
      {onOpen ? (
        <button
          aria-label={`Open ${name}`}
          className="word-rv-pb-open"
          onClick={() => { onOpen(playbook.id) }}
          type="button"
        >
          {lines}
        </button>
      ) : (
        <span className="word-rv-pb-open" style={{ cursor: 'default' }}>{lines}</span>
      )}
      {action.press ? (
        <button aria-label={action.aria} className="word-rv-pb-action" data-kind={action.kind} onClick={action.press} type="button">
          <action.Icon aria-hidden />
          {action.label}
        </button>
      ) : null}
    </div>
  )
}
