// The Ask Clavia clause card: the clause, what is wrong with it, and three wordings to put in its
// place, Strong to Light. Laid out as the ChargePoint add-in's Doc Suggestions card is (LB-256):
// the clause name with a "● Strong ▾" strength chip on top, only the redline of the picked
// wording in the body, and "Reasoning ›" (folded), Dismiss and a black "Apply ▾" pill below.
// Everything the agent explained (findings, notes, what it does, watch for, next steps) is kept,
// folded under Reasoning (`reasoningFor`). The styles are word.css's `.word-ask-card*`.
//
// THE WRITES ARE THE REVIEW'S. Apply and Undo go through the same Word engine calls the review's
// SuggestionCard makes (`applyClause`, `undoApply`), and an apply that did not land is shown with
// the review's own UnappliedCard, from the same code tables. Nothing about Word is decided here.

import { Check, ChevronDown, ChevronRight, Loader2, Undo2, X } from 'lucide-react'
import { type ReactNode, useRef, useState } from 'react'

import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { applyClause } from '@/word/engine/apply/applyClause'
import { clearsRecord } from '@/word/engine/undo/messages'
import { undoApply } from '@/word/engine/undo/undoApply'
import { APPLY_MODE_LABEL, APPLY_MODES } from '@/word/review/labels'
import { appliedIn } from '@/word/review/logic/wordRecords'
import { RedlineSpans } from '@/word/review/parts/CardControls'
import CommentComposer from '@/word/review/parts/CommentComposer'
import type { ApplyMode } from '@/word/review/types'
import { UnappliedCard } from '@/word/unapplied/UnappliedCard'
import { applyCardStateFor, applyOutcomeMessage, unappliedIn } from '@/word/unapplied/unapplied'

import { CARD_STRENGTH_LABEL, type CardOption, type CardStrength, type ClauseCardModel, reasoningFor } from './cardModel'
import { readCard, updateCard, useCardState } from './cardStore'
import { cardClauseId, engineClauseFor, optionRedline } from './clauseDiff'

/** The review's card shell, so a card in the chat reads as the same thing as one in the review. */
const CARD_CLASS =
  'word-ask-card flex w-full flex-col gap-2.5 rounded-xl border border-[var(--cv-line)] bg-[var(--cv-surface)] p-3 text-left animate-in fade-in-0 duration-200'

/** Why Apply is off outside Word, in the review's words for the same fact. */
const NO_WORD_REASON = 'Open this pane in Word to apply the wording to the document.'

/** The review's sentence for an undo Word did not finish (useWordActions' `resultOf`). */
const UNDO_FAILED = 'Word could not put this clause back. Check it in Word.'

type WriteMode = Exclude<ApplyMode, 'comment'>

export default function ClauseCard({ card, canWrite }: { card: ClauseCardModel; canWrite: boolean }) {
  const state = useCardState(card.messageId)
  const clauseId = cardClauseId(card.messageId)
  const selected = optionOf(card, state.selected) ?? card.options[0]
  const applied = optionOf(card, state.applied)
  // how the last apply was asked for, so Try again repeats it
  const lastMode = useRef<WriteMode>('tracked')

  const apply = async (option: CardOption, mode: WriteMode, commentText?: string) => {
    if (readCard(card.messageId).pending) return false
    updateCard(card.messageId, () => ({ pending: true, undoError: undefined }))
    const outcome = await applyClause({
      clause: engineClauseFor(card, option),
      records: readCard(card.messageId).records,
      mode: commentText === undefined ? mode : 'tracked+comment',
      ...(commentText === undefined ? {} : { commentText }),
    })
    // `applied` is set whatever the answer: a write that stopped part way is undone from it too
    updateCard(card.messageId, () => ({ records: outcome.records, applied: option.strength, pending: false }))
    return applyCardStateFor(outcome.code) === undefined
  }

  const undo = async () => {
    if (!applied || readCard(card.messageId).pending) return
    updateCard(card.messageId, () => ({ pending: true, undoError: undefined }))
    const outcome = await undoApply({ clause: engineClauseFor(card, applied), records: readCard(card.messageId).records })
    // the same rule that clears the record decides whether the card stops saying "Applied"
    const isBack = clearsRecord(outcome.code)
    updateCard(card.messageId, () => ({
      records: outcome.records,
      pending: false,
      ...(isBack ? { applied: undefined } : { undoError: UNDO_FAILED }),
    }))
  }

  const dismiss = () => {
    updateCard(card.messageId, () => ({ dismissed: true }))
  }
  const restore = () => {
    updateCard(card.messageId, () => ({ dismissed: false }))
  }

  const isApplied = appliedIn(state.records).has(clauseId)
  const unapplied = unappliedIn(state.records, clauseId)
  const title = <CardTitle card={card} />

  if (!isApplied && state.dismissed) {
    return (
      <div className={CARD_CLASS}>
        {title}
        <div className="flex items-center gap-1">
          <span className="flex items-center gap-1.5 text-xs font-medium text-[var(--cv-text-soft)]">
            <X className="size-3.5" />
            Suggestion dismissed
          </span>
          <span className="min-w-0 flex-1" />
          <Button onClick={restore} size="xs" variant="ghost">
            <Undo2 className="size-3" />
            Undo
          </Button>
        </div>
      </div>
    )
  }

  const unappliedState = unapplied ? applyCardStateFor(unapplied.code) : undefined
  if (unapplied && unappliedState) {
    const retryOption = applied ?? selected
    return (
      <UnappliedCard
        isBusy={state.pending}
        message={applyOutcomeMessage(unapplied.code)}
        onDismiss={dismiss}
        onRetry={canWrite && retryOption ? () => void apply(retryOption, lastMode.current) : undefined}
        onUndo={canWrite ? () => void undo() : undefined}
        state={unappliedState}
        title={title}
      />
    )
  }

  if (isApplied) {
    return (
      <div className={CARD_CLASS}>
        {title}
        <div className="flex items-center gap-1">
          {state.pending ? (
            <span className="flex items-center gap-1.5 text-xs font-medium text-[var(--cv-text-soft)]" role="status">
              <Loader2 className="size-3.5 animate-spin" />
              Working in Word…
            </span>
          ) : (
            <span className="flex items-center gap-1.5 text-xs font-medium text-success animate-in fade-in-0 zoom-in-95 duration-200">
              <Check className="size-3.5" />
              {applied ? `${CARD_STRENGTH_LABEL[applied.strength]} applied` : 'Applied'}
            </span>
          )}
          <span className="min-w-0 flex-1" />
          <Button disabled={state.pending || !canWrite} onClick={() => void undo()} size="xs" variant="ghost">
            <Undo2 className="size-3" />
            Undo
          </Button>
        </div>
        {state.undoError ? <p className="text-xs text-destructive" role="alert">{state.undoError}</p> : null}
      </div>
    )
  }

  return (
    <ProposalBody
      canWrite={canWrite}
      card={card}
      isPending={state.pending}
      onApply={(mode, commentText) => {
        if (!selected) return Promise.resolve(false)
        if (commentText === undefined) lastMode.current = mode
        return apply(selected, mode, commentText)
      }}
      onDismiss={dismiss}
      onSelect={(strength) => {
        updateCard(card.messageId, () => ({ selected: strength }))
      }}
      selected={selected}
    />
  )
}

function optionOf(card: ClauseCardModel, strength: CardStrength | undefined): CardOption | undefined {
  return strength ? card.options.find((option) => option.strength === strength) : undefined
}

/** The clause name, bold, with whatever the card puts on its right (the strength chip). */
function CardTitle({ card, aside }: { card: ClauseCardModel; aside?: ReactNode }) {
  return (
    <div className="word-ask-card-head">
      <p className="word-ask-card-name">{card.subject}</p>
      {aside}
    </div>
  )
}

function ProposalBody({
  card,
  selected,
  isPending,
  canWrite,
  onSelect,
  onApply,
  onDismiss,
}: {
  card: ClauseCardModel
  selected: CardOption | undefined
  isPending: boolean
  canWrite: boolean
  onSelect: (strength: CardStrength) => void
  /** Answers whether the wording landed. A comment text means "Apply with comment". */
  onApply: (mode: WriteMode, commentText?: string) => Promise<boolean>
  onDismiss: () => void
}) {
  const [isCommenting, setIsCommenting] = useState(false)
  const [isReasoningOpen, setIsReasoningOpen] = useState(false)
  const reasoning = reasoningFor(card, selected)
  const canApply = canWrite && Boolean(selected) && Boolean(card.originalText)

  return (
    <div className={CARD_CLASS}>
      <CardTitle
        aside={
          selected ? (
            <StrengthChip disabled={isPending} onSelect={onSelect} options={card.options} selected={selected.strength} />
          ) : null
        }
        card={card}
      />

      {selected ? (
        <div className="flex flex-col gap-1.5" key={selected.strength}>
          {selected.isDeletion ? (
            <p className="text-xs font-medium text-[var(--pos-walkaway,#B4472F)]">Deletes the clause.</p>
          ) : null}
          <div className="word-ask-card-redline word-review-fade-in">
            <RedlineSpans spans={optionRedline(card.originalText, selected)} />
          </div>
        </div>
      ) : (
        <p className="text-xs text-[var(--cv-text-soft)]">The agent sent no wording to apply.</p>
      )}

      {isReasoningOpen && reasoning.length ? (
        <div className="word-ask-card-reasoning" id={`${card.messageId}-reasoning`}>
          {reasoning.map((paragraph, index) => (
            <p key={`${String(index)}-${paragraph}`}>{paragraph}</p>
          ))}
        </div>
      ) : null}

      {isCommenting ? (
        <CommentComposer
          onCancel={() => { setIsCommenting(false) }}
          onSubmit={async (text) => {
            const landed = await onApply('tracked', text)
            if (landed) setIsCommenting(false)
            return landed
          }}
          submitLabel={APPLY_MODE_LABEL.comment}
        />
      ) : (
        <div className="word-ask-card-foot">
          {reasoning.length ? (
            <button
              aria-controls={`${card.messageId}-reasoning`}
              aria-expanded={isReasoningOpen}
              className="word-ask-card-link"
              onClick={() => { setIsReasoningOpen((open) => !open) }}
              type="button"
            >
              Reasoning
              <ChevronRight className="word-ask-card-reasoning-chevron size-3.5" data-open={isReasoningOpen} />
            </button>
          ) : null}
          <span className="min-w-0 flex-1" />
          <button className="word-ask-card-link" disabled={isPending} onClick={onDismiss} type="button">
            Dismiss
          </button>
          <ApplyButton
            disabled={!canApply || isPending}
            isPending={isPending}
            onApply={(mode) => {
              if (mode === 'comment') setIsCommenting(true)
              else void onApply(mode)
            }}
          />
        </div>
      )}

      {!canWrite ? <p className="text-xs text-[var(--cv-text-faint)]">{NO_WORD_REASON}</p> : null}
    </div>
  )
}

/** "● Strong ▾": the wording strength, picked from a menu. Only a label when there is one option. */
function StrengthChip({
  options,
  selected,
  disabled,
  onSelect,
}: {
  options: CardOption[]
  selected: CardStrength
  disabled?: boolean
  onSelect: (strength: CardStrength) => void
}) {
  const label = (
    <>
      <span aria-hidden className="word-ask-card-dot" data-strength={selected} />
      {CARD_STRENGTH_LABEL[selected]}
    </>
  )
  if (options.length < 2) return <span className="word-ask-card-chip">{label}</span>
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild disabled={disabled}>
        <button aria-label={`Wording strength: ${CARD_STRENGTH_LABEL[selected]}`} className="word-ask-card-chip" type="button">
          {label}
          <ChevronDown className="size-3" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-auto min-w-32">
        <DropdownMenuRadioGroup
          onValueChange={(value) => { onSelect(value as CardStrength) }}
          value={selected}
        >
          {options.map((option) => (
            <DropdownMenuRadioItem className="text-[13px]" key={option.strength} value={option.strength}>
              <span aria-hidden className="word-ask-card-dot" data-strength={option.strength} />
              {CARD_STRENGTH_LABEL[option.strength]}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** The black "Apply ▾" pill: the chevron opens the three ways to apply, tracked first. */
function ApplyButton({
  disabled,
  isPending,
  onApply,
}: {
  disabled: boolean
  isPending: boolean
  onApply: (mode: ApplyMode) => void
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild disabled={disabled}>
        <button aria-label="Apply" className="word-ask-card-apply" type="button">
          {isPending ? <Loader2 className="size-3 animate-spin" /> : null}
          Apply
          <ChevronDown className="size-3" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-auto min-w-48">
        {APPLY_MODES.map((mode) => (
          <DropdownMenuItem className="text-[13px]" key={mode} onSelect={() => { onApply(mode) }}>
            {APPLY_MODE_LABEL[mode]}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
