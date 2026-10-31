import { AlertCircle, AlertTriangle, Info, Loader2, RefreshCw, Undo2 } from 'lucide-react'
import type { ReactNode } from 'react'

import { Button } from '@/components/ui/button'

import {
  ACTIONS_CLASS,
  CARD_CLASS,
  CAUTION_MESSAGE_CLASS,
  ERROR_MESSAGE_CLASS,
  FOOT_CLASS,
  NEUTRAL_MESSAGE_CLASS,
  STATUS_CLASS,
} from './styles'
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
  /** Takes back whatever a half-finished write left in the clause. */
  onUndo?: () => void
  /** Puts the proposal away. */
  onDismiss?: () => void
  /** The card's own retry or undo is still running; the controls go busy and the card stays. */
  isBusy?: boolean
}

const STATUS = {
  failed: { Icon: AlertCircle, glyph: 'text-destructive', ink: 'text-destructive', word: 'Not applied' },
  'may-have-changed': {
    Icon: AlertTriangle,
    glyph: 'text-warning',
    ink: 'text-warning-subtle-foreground',
    word: 'May have changed',
  },
  'no-change': {
    Icon: Info,
    glyph: 'text-[var(--cv-text-faint)]',
    ink: 'text-[var(--cv-text-soft)]',
    word: 'Nothing changed',
  },
} as const

const MESSAGE_CLASS: Record<ApplyCardState, string> = {
  failed: ERROR_MESSAGE_CLASS,
  'may-have-changed': CAUTION_MESSAGE_CLASS,
  'no-change': NEUTRAL_MESSAGE_CLASS,
}

/**
 * An apply that did not settle into the Word document, shown in place of the suggestion card.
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
  onUndo,
  onDismiss,
  isBusy = false,
}: UnappliedCardProps) {
  const mayHaveChanged = state === 'may-have-changed'
  const status = STATUS[state]
  const retry = mayHaveChanged ? undefined : onRetry
  const undo = mayHaveChanged ? onUndo : undefined
  const busyIcon = <Loader2 className="size-3 animate-spin" />

  return (
    <div className={CARD_CLASS} role="status">
      {title}

      <div className={MESSAGE_CLASS[state]}>
        <p className="text-[13px] leading-[1.55] text-[var(--cv-text)]">{message}</p>
      </div>

      <div className={FOOT_CLASS}>
        <div className={STATUS_CLASS}>
          <status.Icon aria-hidden className={`size-3 shrink-0 ${status.glyph}`} />
          <span className={`text-[13px] font-medium ${status.ink}`}>{status.word}</span>
        </div>

        <div className={ACTIONS_CLASS}>
          {onDismiss ? (
            <Button
              className="text-[13px] text-[var(--cv-text-soft)]"
              disabled={isBusy}
              onClick={onDismiss}
              size="xs"
              variant="ghost"
            >
              Dismiss
            </Button>
          ) : null}
          {undo ? (
            <Button className="text-[13px] font-semibold" disabled={isBusy} onClick={undo} size="xs" variant="secondary">
              {isBusy ? busyIcon : <Undo2 className="size-3" />}
              Undo
            </Button>
          ) : null}
          {retry ? (
            <Button className="text-[13px] font-semibold" disabled={isBusy} onClick={retry} size="xs" variant="secondary">
              {isBusy ? busyIcon : <RefreshCw className="size-3" />}
              Try again
            </Button>
          ) : null}
        </div>
      </div>
    </div>
  )
}
