import { Check, MessageSquare, RefreshCw, Undo2, X } from 'lucide-react'
import { useRef, useState } from 'react'

import { ClaviaQuill } from '@/clavia/Quill'
import Ring from '@/clavia/shared/Ring'
import { UnappliedCard } from '@/word/unapplied/UnappliedCard'
import { useHostKind } from '@/documentHost/context'
import { applyCardStateFor, applyOutcomeMessage } from '@/word/unapplied/unapplied'

import { APPLY_MODES } from '../labels'
import { isInsertionOnly } from '../logic/buildRedline'
import { hostName } from '../logic/hostWords'
import type { RefineResult } from '../session/useReviewSession'
import type { ApplyMode, ClauseSuggestion } from '../types'
import { ApplyMenu, PositionChip, Redline, SuggestionTitle } from './CardControls'
import CommentComposer from './CommentComposer'
import RefinePrompt from './RefinePrompt'

/** The apply code of a clause that changed since the run (B1.11). */
const CHANGED_SINCE = 'changed-since'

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
  /** Why Apply is off, in words, drawn where Apply would be (the version out for signature or signed; LB-542 0B). */
  cannotApplyWhy?: string
  /** Runs the playbook again: offered when an apply was refused because the clause changed since (B1.11). */
  onRerun?: () => void
  /** Why the last Undo wrote nothing, on the applied card: the applied words changed since (B1.11). */
  undoRefusedWhy?: string
  /**
   * The applied suggestion was accepted in the document by someone, so Undo is gone and the card
   * says so (Google Docs, google-docs-add-on.undo-suggestion.r.after-an-accept).
   */
  acceptedWhy?: string
}

/** What an applied card says when its Undo was refused (legal-document.undo-suggestion.r.a-changed-clause-is-not-undone). */
export const UNDO_CHANGED_SINCE = 'This clause changed in the document since it was applied, so Undo changed nothing. Run the playbook again.'

/** What an applied card says once its suggestion was accepted in the document (google-docs-add-on.undo-suggestion.r.after-an-accept). */
export const ACCEPTED_IN_DOCUMENT = 'This suggestion was accepted in the document, so there is nothing to undo.'

/**
 * The proposal for one clause, in whichever state it is in: proposed, applied, put away, or an
 * apply Word did not take. Drawn as www's SuggestionSection, AppliedCard and DismissedCard; the
 * styles are review.css's `.word-rv-card*`.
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
  const kind = useHostKind()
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
        message={applyOutcomeMessage(unappliedCode, kind)}
        onDismiss={actions.onDismiss}
        onRetry={actions.onApply ? () => { apply(lastMode.current) } : undefined}
        // the clause changed since the run: the same apply would be refused again, a new run reads it
        onRerun={unappliedCode === CHANGED_SINCE ? actions.onRerun : undefined}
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
        onRerun={actions.undoRefusedWhy ? actions.onRerun : undefined}
        onUndo={actions.onUndo}
        suggestion={suggestion}
        undoRefusedWhy={actions.undoRefusedWhy}
        acceptedWhy={actions.acceptedWhy}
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
  cannotApplyWhy,
}: SuggestionActions & {
  suggestion: ClauseSuggestion
  apply: (mode: Exclude<ApplyMode, 'comment'>) => void
}) {
  const [panel, setPanel] = useState<'none' | 'comment' | 'refine'>('none')
  const [instruction, setInstruction] = useState('')
  const [isRewriting, setIsRewriting] = useState(false)
  const [refineError, setRefineError] = useState<string>()

  // a missing clause's wording is all new, and may still go in with a comment (LB-632)
  const canComment = Boolean(onApplyWithComment) && (Boolean(suggestion.addLabel) || !isInsertionOnly(suggestion.redline))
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
    <div className="word-rv-card">
      <div className="word-rv-card-head">
        <PositionChip disabled={isRewriting} onChange={onChangePosition} suggestion={suggestion} />
        {onViewPlaybookClause ? (
          <button className="word-rv-link" onClick={onViewPlaybookClause} type="button">
            View playbook clause
          </button>
        ) : null}
      </div>

      <div aria-busy={isRewriting} className="word-rv-redline" data-rewriting={isRewriting} key={redlineKey}>
        <Redline suggestion={suggestion} />
        {suggestion.addLabel ? <p className="word-rv-add-place">{suggestion.addLabel}</p> : null}
      </div>

      {refineError && panel === 'refine' ? (
        <p className="word-rv-card-error" role="alert">{refineError}</p>
      ) : null}

      {panel === 'comment' && onApplyWithComment ? (
        <CommentComposer
          onCancel={() => { setPanel('none') }}
          onSubmit={onApplyWithComment}
          submitLabel="Apply"
        />
      ) : null}

      {panel !== 'comment' && (onApply || onEditWithAi || cannotApplyWhy) ? (
        <div className="word-rv-card-foot" data-refine={Boolean(onEditWithAi)}>
          {panel === 'refine' && onEditWithAi ? (
            <RefinePrompt
              onChange={setInstruction}
              onClose={() => { setPanel('none'); setRefineError(undefined) }}
              onSend={() => void sendRefine()}
              value={instruction}
            />
          ) : (
            <>
              {onEditWithAi && isRewriting ? (
                // the prototype's busy pill while the wording is rewritten: the quill at work and
                // "Rewriting", where the button stood (LB-571, 2026-11-17)
                <div className="word-rv-ai-busy" role="status">
                  <ClaviaQuill state="work" tone="paper" />
                  <span className="word-rv-ai-busy-w">Rewriting</span>
                </div>
              ) : onEditWithAi ? (
                <button
                  aria-pressed={false}
                  className="word-rv-ai-button"
                  onClick={() => { setPanel('refine') }}
                  type="button"
                >
                  {/* the green Clavia quill, as the ChargePoint add-in draws its brand glyph here (LB-251) */}
                  <ClaviaQuill className="word-rv-ai-quill" size={14} tone="paper" />
                  Edit with AI
                </button>
              ) : null}
              {isRewriting && onEditWithAi ? null : <span className="word-rv-spacer" />}
            </>
          )}
          {onApply ? (
            <ApplyMenu disabled={isRewriting} modes={modes} onApply={pickMode} verb={suggestion.addLabel ? 'Add' : 'Apply'} />
          ) : cannotApplyWhy && panel !== 'refine' ? (
            <span className="word-rv-cannot-apply">{cannotApplyWhy}</span>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}

/** The rationale under the title, one line (www AppliedCard / DismissedCard head). */
function CardHead({ suggestion }: { suggestion: ClauseSuggestion }) {
  return (
    <div className="word-rv-applied-head">
      <SuggestionTitle suggestion={suggestion} />
      {suggestion.rationale ? (
        <p className="word-rv-rationale" title={suggestion.rationale}>{suggestion.rationale}</p>
      ) : null}
    </div>
  )
}

function AppliedCard({
  suggestion,
  isPending,
  onComment,
  onUndo,
  onRerun,
  undoRefusedWhy,
  acceptedWhy,
}: {
  suggestion: ClauseSuggestion
  isPending: boolean
  onComment?: (text: string) => Promise<boolean>
  onUndo?: () => void
  onRerun?: () => void
  undoRefusedWhy?: string
  acceptedWhy?: string
}) {
  const kind = useHostKind()
  const [isCommenting, setIsCommenting] = useState(false)

  return (
    <div className="word-rv-card">
      <CardHead suggestion={suggestion} />

      {undoRefusedWhy ? (
        <div className="word-rv-applied-note" role="status">
          <p>{undoRefusedWhy}</p>
          {onRerun ? (
            <button className="word-cp-soft-button" data-shape="square" disabled={isPending} onClick={onRerun} type="button">
              <RefreshCw aria-hidden />
              Re-run
            </button>
          ) : null}
        </div>
      ) : null}

      {acceptedWhy ? (
        <div className="word-rv-applied-note" role="status">
          <p>{acceptedWhy}</p>
        </div>
      ) : null}

      <div className="word-rv-applied-foot">
        {isPending ? (
          <span className="word-rv-applied-state" data-tone="pending" role="status">
            <Ring className="size-3.5!" />
            Working in {hostName(kind)}…
          </span>
        ) : (
          <span className="word-rv-applied-state">
            <Check aria-hidden />
            {suggestion.addLabel ? 'Added' : 'Applied'}
          </span>
        )}
        <span className="word-rv-spacer" />
        {onComment && !isCommenting ? (
          <button
            className="word-cp-soft-button"
            data-shape="square"
            disabled={isPending}
            onClick={() => { setIsCommenting(true) }}
            type="button"
          >
            <MessageSquare aria-hidden />
            Add comment
          </button>
        ) : null}
        {onUndo ? (
          <button className="word-cp-soft-button" data-shape="square" disabled={isPending} onClick={onUndo} type="button">
            <Undo2 aria-hidden />
            Undo
          </button>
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
    <div className="word-rv-card">
      <CardHead suggestion={suggestion} />
      <div className="word-rv-applied-foot">
        <span className="word-rv-applied-state" data-tone="rejected">
          <X aria-hidden />
          Rejected
        </span>
        <span className="word-rv-spacer" />
        {onRestore ? (
          <button className="word-cp-soft-button" data-shape="square" onClick={onRestore} type="button">
            <Undo2 aria-hidden />
            Undo
          </button>
        ) : null}
      </div>
    </div>
  )
}
