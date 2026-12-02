import { AlertCircle, AlertTriangle, Info, RefreshCw, Undo2 } from 'lucide-react'
import type { ReactNode } from 'react'
import Ring from '@/clavia/shared/Ring'

import { ACTIONS_CLASS, CARD_CLASS, FOOT_CLASS, MESSAGE_CLASS, STATUS_CLASS } from './styles'
import type { ApplyCardState } from './unapplied'

export interface UnappliedCardProps {
  /** The card's title, drawn by the caller the same way as its other cards. */
  title: ReactNode
  /** Which of the three things happened (see `ApplyCardState`). */
  state: ApplyCardState
  /** What the engine answered, in words (`applyOutcomeMessage`). */
  message: string
  /** Repeats the apply as it was asked. Never shown where the write may already have landed. */
  onRetry?: () => void
  /**
   * Runs the playbook again, in place of Try again: the clause changed since the run, so the same
   * apply would only be refused again (legal-document.apply-suggestion.r.a-changed-clause-is-refused).
   */
  onRerun?: () => void
  /** Takes back whatever a half-finished write left in the clause. */
  onUndo?: () => void
  /** Puts the proposal away. */
  onDismiss?: () => void
  /** The card's own retry or undo is still running; the controls go busy and the card stays. */
  isBusy?: boolean
}

/** The glyph and the status word, in www's copy (`ContractReviewArtifact.WordResult.card`). */
const STATUS = {
  failed: { Icon: AlertCircle, word: 'Failed' },
  'may-have-changed': { Icon: AlertTriangle, word: 'Document may have changed' },
  'no-change': { Icon: Info, word: 'No change made' },
} as const

/**
 * An apply that did not settle into the Word document, shown in place of the suggestion card.
 * Drawn as www's `common/word/unapplied/UnappliedCard` (styles in word.css, `.word-cp-unapplied*`).
 *
 * Three states: Word refused the edit; there was nothing to change; or Word stopped part way and
 * some of the edit may be in the clause. Only the third offers Undo, and it never offers Try again,
 * because a retry would write on top of a half-written clause.
 */
export function UnappliedCard({
  title,
  state,
  message,
  onRetry,
  onRerun,
  onUndo,
  onDismiss,
  isBusy = false,
}: UnappliedCardProps) {
  const mayHaveChanged = state === 'may-have-changed'
  const status = STATUS[state]
  const retry = mayHaveChanged || onRerun ? undefined : onRetry
  const undo = mayHaveChanged ? onUndo : undefined
  const busyIcon = <Ring className="size-3!" />

  return (
    <div className={CARD_CLASS} data-state={state} role="status">
      {title}

      <div className={MESSAGE_CLASS}>
        <p>{message}</p>
      </div>

      <div className={FOOT_CLASS}>
        <div className={STATUS_CLASS}>
          <status.Icon aria-hidden />
          <span>{status.word}</span>
        </div>

        <div className={ACTIONS_CLASS}>
          {onDismiss ? (
            <button className="word-cp-soft-button" data-role="dismiss" disabled={isBusy} onClick={onDismiss} type="button">
              Dismiss
            </button>
          ) : null}
          {undo ? (
            <button className="word-cp-soft-button" data-role="primary" disabled={isBusy} onClick={undo} type="button">
              {isBusy ? busyIcon : <Undo2 aria-hidden />}
              Undo
            </button>
          ) : null}
          {onRerun && !mayHaveChanged ? (
            <button className="word-cp-soft-button" data-role="primary" disabled={isBusy} onClick={onRerun} type="button">
              <RefreshCw aria-hidden />
              Re-run
            </button>
          ) : null}
          {retry ? (
            <button className="word-cp-soft-button" data-role="primary" disabled={isBusy} onClick={retry} type="button">
              {isBusy ? busyIcon : <RefreshCw aria-hidden />}
              Try again
            </button>
          ) : null}
        </div>
      </div>
    </div>
  )
}
