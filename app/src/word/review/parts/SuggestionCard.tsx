import { Check, Loader2, MessageSquare, PencilSparkles, Undo2, X } from 'lucide-react'
import { useRef, useState } from 'react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { UnappliedCard } from '@/word/unapplied/UnappliedCard'
import { applyCardStateFor, applyOutcomeMessage } from '@/word/unapplied/unapplied'

import { APPLY_MODES } from '../labels'
import { isInsertionOnly } from '../logic/buildRedline'
import type { RefineResult } from '../session/useReviewSession'
import type { ApplyMode, ClauseSuggestion } from '../types'
import { ApplyMenu, PositionChip, Redline, SuggestionTitle } from './CardControls'
import CommentComposer from './CommentComposer'
import RefinePrompt from './RefinePrompt'

export interface SuggestionActions {
  onChangePosition?: (optionId: string) => void
  /** Writes the wording into Word, tracked or not. */
  onApply?: (mode: Exclude<ApplyMode, 'comment'>) => void
  /** Writes the wording and a Word comment in one go. Answers whether it landed. */
  onApplyWithComment?: (text: string) => Promise<boolean>
  /** Adds a comment to a clause already applied. */
  onComment?: (text: string) => Promise<boolean>
  onUndo?: () => void
  onDismiss?: () => void
  onRestore?: () => void
  onEditWithAi?: (instruction: string) => Promise<RefineResult>
  onViewPlaybookClause?: () => void
}

const CARD_CLASS =
  'flex flex-col gap-3 rounded-xl border border-[var(--cv-line)] bg-[var(--cv-surface)] px-3.5 pt-3 pb-3 animate-in fade-in-0 duration-200'

/**
 * The proposal for one clause, in whichever state it is in: proposed, applied, put away, or an
 * apply Word did not take.
 */
export default function SuggestionCard({
  suggestion,
  isApplied,
  isPending,
  isDismissed,
  unappliedCode,
  ...actions
}: SuggestionActions & {
  suggestion: ClauseSuggestion
  isApplied: boolean
  /** A write to this clause is still running in Word. */
  isPending: boolean
  isDismissed: boolean
  unappliedCode?: string
}) {
  // how the last apply was asked for, so Try again repeats it
  const lastMode = useRef<Exclude<ApplyMode, 'comment'>>('tracked')
  const apply = (mode: Exclude<ApplyMode, 'comment'>) => {
    lastMode.current = mode
    actions.onApply?.(mode)
  }

  if (!isApplied && isDismissed) {
    return <DismissedCard onRestore={actions.onRestore} suggestion={suggestion} />
  }

  const unappliedState = unappliedCode ? applyCardStateFor(unappliedCode) : undefined
  if (unappliedCode && unappliedState) {
    return (
      <UnappliedCard
        isBusy={isPending}
        message={applyOutcomeMessage(unappliedCode)}
        onDismiss={actions.onDismiss}
        onRetry={actions.onApply ? () => { apply(lastMode.current) } : undefined}
        onUndo={actions.onUndo}
        state={unappliedState}
        title={<SuggestionTitle suggestion={suggestion} />}
      />
    )
  }

  if (isApplied) {
    return (
      <AppliedCard
        isPending={isPending}
        onComment={actions.onComment}
        onUndo={actions.onUndo}
        suggestion={suggestion}
      />
    )
  }

  return <ProposalCard apply={apply} suggestion={suggestion} {...actions} />
}

function ProposalCard({
  suggestion,
  apply,
  onChangePosition,
  onApply,
  onApplyWithComment,
  onEditWithAi,
  onViewPlaybookClause,
}: SuggestionActions & {
  suggestion: ClauseSuggestion
  apply: (mode: Exclude<ApplyMode, 'comment'>) => void
}) {
  const [panel, setPanel] = useState<'none' | 'comment' | 'refine'>('none')
  const [instruction, setInstruction] = useState('')
  const [isRewriting, setIsRewriting] = useState(false)
  const [refineError, setRefineError] = useState<string>()

  const canComment = Boolean(onApplyWithComment) && !isInsertionOnly(suggestion.redline)
  const modes = APPLY_MODES.filter((mode) => mode !== 'comment' || canComment)
  const pickMode = (mode: ApplyMode) => {
    if (mode === 'comment') {
      setPanel('comment')
      return
    }
    apply(mode)
  }

  const sendRefine = async () => {
    if (!onEditWithAi) return
    const asked = instruction.trim()
    setPanel('none')
    setRefineError(undefined)
    setIsRewriting(true)
    const result = await onEditWithAi(asked)
    setIsRewriting(false)
    if (result.ok) {
      setInstruction('')
      return
    }
    // the instruction stays, so the reader can change it and send again
    setRefineError(result.message)
    setPanel('refine')
  }

  const redlineKey = suggestion.redline.map((span) => span.text).join('')

  return (
    <div className={CARD_CLASS}>
      <div className="flex items-center justify-between gap-2">
        <PositionChip disabled={isRewriting} onChange={onChangePosition} suggestion={suggestion} />
        {onViewPlaybookClause ? (
          <button
            className="shrink-0 text-xs text-[var(--cv-text-soft)] no-underline transition-colors hover:text-[var(--cv-text)]"
            onClick={onViewPlaybookClause}
            type="button"
          >
            View playbook clause
          </button>
        ) : null}
      </div>

      <div
        aria-busy={isRewriting}
        className={cn('word-review-fade-in', isRewriting && 'word-review-rewriting')}
        key={redlineKey}
      >
        <Redline suggestion={suggestion} />
      </div>

      {panel === 'comment' && onApplyWithComment ? (
        <CommentComposer
          onCancel={() => { setPanel('none') }}
          onSubmit={onApplyWithComment}
          submitLabel="Apply with comment"
        />
      ) : null}

      {refineError && panel === 'refine' ? (
        <p className="text-xs text-destructive" role="alert">{refineError}</p>
      ) : null}

      {panel !== 'comment' && (onApply || onEditWithAi) ? (
        <div className="flex min-h-8 items-center gap-2">
          {panel === 'refine' && onEditWithAi ? (
            <RefinePrompt
              onChange={setInstruction}
              onClose={() => { setPanel('none'); setRefineError(undefined) }}
              onSend={() => void sendRefine()}
              value={instruction}
            />
          ) : (
            <>
              {onEditWithAi ? (
                <Button
                  className="-ms-1.5 text-[13px] font-normal text-[var(--cv-text-soft)] hover:text-[var(--cv-text)]"
                  disabled={isRewriting}
                  onClick={() => { setPanel('refine') }}
                  size="xs"
                  variant="ghost"
                >
                  {isRewriting ? <Loader2 className="size-3.5 animate-spin" /> : <PencilSparkles className="size-3.5" />}
                  {isRewriting ? 'Rewriting…' : 'Edit with AI'}
                </Button>
              ) : null}
              <span className="min-w-0 flex-1" />
            </>
          )}
          {onApply ? (
            <ApplyMenu disabled={isRewriting} modes={modes} onApply={pickMode} />
          ) : null}
        </div>
      ) : null}
    </div>
  )
}

function AppliedCard({
  suggestion,
  isPending,
  onComment,
  onUndo,
}: {
  suggestion: ClauseSuggestion
  isPending: boolean
  onComment?: (text: string) => Promise<boolean>
  onUndo?: () => void
}) {
  const [isCommenting, setIsCommenting] = useState(false)

  return (
    <div className={CARD_CLASS}>
      <div className="flex min-w-0 flex-col gap-0.5">
        <SuggestionTitle suggestion={suggestion} />
        {suggestion.rationale ? (
          <p className="truncate text-xs text-[var(--cv-text-soft)]">{suggestion.rationale}</p>
        ) : null}
      </div>

      <div className="flex items-center gap-1">
        {isPending ? (
          <span className="flex items-center gap-1.5 text-xs font-medium text-[var(--cv-text-soft)]" role="status">
            <Loader2 className="size-3.5 animate-spin" />
            Working in Word…
          </span>
        ) : (
          <span className="flex items-center gap-1.5 text-xs font-medium text-success animate-in fade-in-0 zoom-in-95 duration-200">
            <Check className="size-3.5" />
            Applied
          </span>
        )}
        <span className="min-w-0 flex-1" />
        {onComment && !isCommenting ? (
          <Button disabled={isPending} onClick={() => { setIsCommenting(true) }} size="xs" variant="ghost">
            <MessageSquare className="size-3" />
            Add comment
          </Button>
        ) : null}
        {onUndo ? (
          <Button disabled={isPending} onClick={onUndo} size="xs" variant="ghost">
            <Undo2 className="size-3" />
            Undo
          </Button>
        ) : null}
      </div>

      {isCommenting && onComment ? (
        <CommentComposer
          onCancel={() => { setIsCommenting(false) }}
          onSubmit={async (text) => {
            const landed = await onComment(text)
            if (landed) setIsCommenting(false)
            return landed
          }}
          submitLabel="Add comment"
        />
      ) : null}
    </div>
  )
}

function DismissedCard({ suggestion, onRestore }: { suggestion: ClauseSuggestion; onRestore?: () => void }) {
  return (
    <div className={CARD_CLASS}>
      <SuggestionTitle suggestion={suggestion} />
      <div className="flex items-center gap-1">
        <span className="flex items-center gap-1.5 text-xs font-medium text-[var(--cv-text-soft)]">
          <X className="size-3.5" />
          Suggestion dismissed
        </span>
        <span className="min-w-0 flex-1" />
        {onRestore ? (
          <Button onClick={onRestore} size="xs" variant="ghost">
            <Undo2 className="size-3" />
            Undo
          </Button>
        ) : null}
      </div>
    </div>
  )
}

