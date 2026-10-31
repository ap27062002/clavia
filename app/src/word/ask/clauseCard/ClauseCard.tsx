// The Ask Clavia clause card: the clause, what is wrong with it, and three wordings to put in its
// place, Strong to Light. Drawn in Clavia's look, as the ChargePoint add-in's Doc Suggestions
// page is, and from the playbook review's own parts so the two tabs read the same.
//
// THE WRITES ARE THE REVIEW'S. Apply and Undo go through the same Word engine calls the review's
// SuggestionCard makes (`applyClause`, `undoApply`), and an apply that did not land is shown with
// the review's own UnappliedCard, from the same code tables. Nothing about Word is decided here.

import { Check, ChevronDown, Loader2, Undo2, X } from 'lucide-react'
import { type ReactNode, useRef, useState } from 'react'

import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { cn } from '@/lib/utils'
import { applyClause } from '@/word/engine/apply/applyClause'
import { clearsRecord } from '@/word/engine/undo/messages'
import { undoApply } from '@/word/engine/undo/undoApply'
import { APPLY_MODE_LABEL, APPLY_MODES, DEFAULT_APPLY_MODE } from '@/word/review/labels'
import { appliedIn } from '@/word/review/logic/wordRecords'
import { RedlineSpans } from '@/word/review/parts/CardControls'
import CommentComposer from '@/word/review/parts/CommentComposer'
import type { ApplyMode } from '@/word/review/types'
import { UnappliedCard } from '@/word/unapplied/UnappliedCard'
import { applyCardStateFor, applyOutcomeMessage, unappliedIn } from '@/word/unapplied/unapplied'

import { CARD_STRENGTH_LABEL, type CardOption, type CardStrength, type ClauseCardModel } from './cardModel'
import { readCard, updateCard, useCardState } from './cardStore'
import { cardClauseId, engineClauseFor, optionRedline } from './clauseDiff'

/** The review's card shell, so a card in the chat reads as the same thing as one in the review. */
const CARD_CLASS =
  'flex w-full flex-col gap-3 rounded-xl border border-[var(--cv-line)] bg-[var(--cv-surface)] px-3.5 pt-3 pb-3 text-left animate-in fade-in-0 duration-200'

const CHIP_CLASS =
  'inline-flex h-5 max-w-full items-center truncate rounded-md bg-[var(--cv-bg-sunk)] px-1.5 text-[11px] font-medium text-[var(--cv-text-soft)]'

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
      title={title}
    />
  )
}

function optionOf(card: ClauseCardModel, strength: CardStrength | undefined): CardOption | undefined {
  return strength ? card.options.find((option) => option.strength === strength) : undefined
}

/** The subject, with the type, risk and confidence chips when the agent gave them. */
function CardTitle({ card }: { card: ClauseCardModel }) {
  const chips = [
    card.type,
    card.risk ? `Risk: ${card.risk}` : undefined,
    card.confidence ? `Confidence: ${card.confidence}` : undefined,
  ].filter((chip): chip is string => Boolean(chip))
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <p className="text-sm font-semibold text-[var(--cv-text)]">{card.subject}</p>
      {chips.length ? (
        <div className="flex flex-wrap gap-1">
          {chips.map((chip) => (
            <span className={cn(CHIP_CLASS, 'capitalize')} key={chip}>{chip}</span>
          ))}
        </div>
      ) : null}
    </div>
  )
}

function ProposalBody({
  card,
  title,
  selected,
  isPending,
  canWrite,
  onSelect,
  onApply,
  onDismiss,
}: {
  card: ClauseCardModel
  title: ReactNode
  selected: CardOption | undefined
  isPending: boolean
  canWrite: boolean
  onSelect: (strength: CardStrength) => void
  /** Answers whether the wording landed. A comment text means "Apply with comment". */
  onApply: (mode: WriteMode, commentText?: string) => Promise<boolean>
  onDismiss: () => void
}) {
  const [isCommenting, setIsCommenting] = useState(false)
  const notes: [string, string | undefined][] = [
    ['Assessment', card.assessment],
    ['Response', card.response],
    ['Match', card.match],
    ['Matched provision', card.matchedProvision],
    ['Basis', card.basis],
    ['Jurisdiction', card.jurisdictionNote],
  ]
  const canApply = canWrite && Boolean(selected) && Boolean(card.originalText)

  return (
    <div className={CARD_CLASS}>
      {title}

      <Bullets items={card.findings} />

      {notes.some(([, value]) => value) ? (
        <dl className="flex flex-col gap-1 text-xs leading-[1.5]">
          {notes.map(([label, value]) =>
            value ? (
              <div key={label}>
                <dt className="inline font-medium text-[var(--cv-text)]">{label}: </dt>
                <dd className="inline text-[var(--cv-text-soft)]">{value}</dd>
              </div>
            ) : null,
          )}
        </dl>
      ) : null}

      <Bullets heading="What it does" items={card.whatItDoes} />
      <Bullets heading="Watch for" items={card.watchItems} />

      {card.options.length > 1 ? (
        <StrengthSwitch
          disabled={isPending}
          onSelect={onSelect}
          options={card.options}
          selected={selected?.strength}
        />
      ) : null}

      {selected ? (
        <div className="flex flex-col gap-1.5" key={selected.strength}>
          {selected.isDeletion ? (
            <p className="text-xs font-medium text-[var(--pos-walkaway,#B4472F)]">Deletes the clause.</p>
          ) : null}
          <div className="word-review-fade-in">
            <RedlineSpans spans={optionRedline(card.originalText, selected)} />
          </div>
          {selected.description ? (
            <p className="text-xs leading-[1.5] text-[var(--cv-text-soft)]">{selected.description}</p>
          ) : null}
        </div>
      ) : (
        <p className="text-xs text-[var(--cv-text-soft)]">The agent sent no wording to apply.</p>
      )}

      <Bullets heading="Next steps" items={card.actions} />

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
        <div className="flex min-h-8 flex-wrap items-center gap-2">
          <Button
            className="text-[13px] text-[var(--cv-text-soft)]"
            disabled={isPending}
            onClick={onDismiss}
            size="xs"
            variant="ghost"
          >
            Dismiss
          </Button>
          <span className="min-w-0 flex-1" />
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

function Bullets({ heading, items }: { heading?: string; items: string[] }) {
  if (!items.length) return null
  return (
    <div className="flex flex-col gap-1">
      {heading ? <p className="text-xs font-medium text-[var(--cv-text)]">{heading}</p> : null}
      <ul className="flex list-disc flex-col gap-1 ps-4 text-[13px] leading-[1.55] text-[var(--cv-text-soft)] marker:text-[var(--cv-text-faint)]">
        {items.map((item, index) => (
          <li key={`${String(index)}-${item}`}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

/** Strong | Moderate | Light, as one segmented control. */
function StrengthSwitch({
  options,
  selected,
  disabled,
  onSelect,
}: {
  options: CardOption[]
  selected?: CardStrength
  disabled?: boolean
  onSelect: (strength: CardStrength) => void
}) {
  return (
    <div aria-label="Wording strength" className="flex w-full rounded-lg bg-[var(--cv-bg-sunk)] p-0.5" role="radiogroup">
      {options.map((option) => {
        const isSelected = option.strength === selected
        return (
          <button
            aria-checked={isSelected}
            className={cn(
              'h-6 flex-1 rounded-md text-xs transition-colors disabled:opacity-50',
              isSelected
                ? 'bg-[var(--cv-surface)] font-medium text-[var(--cv-text)] shadow-sm'
                : 'text-[var(--cv-text-soft)] hover:text-[var(--cv-text)]',
            )}
            disabled={disabled}
            key={option.strength}
            onClick={() => { onSelect(option.strength) }}
            role="radio"
            type="button"
          >
            {CARD_STRENGTH_LABEL[option.strength]}
          </button>
        )
      })}
    </div>
  )
}

/** "Apply as tracked change", with the other two ways in a menu beside it. */
function ApplyButton({
  disabled,
  isPending,
  onApply,
}: {
  disabled: boolean
  isPending: boolean
  onApply: (mode: ApplyMode) => void
}) {
  const others = APPLY_MODES.filter((mode) => mode !== DEFAULT_APPLY_MODE)
  return (
    <div className="flex items-center">
      <Button
        className="rounded-e-none text-[13px]"
        disabled={disabled}
        onClick={() => { onApply(DEFAULT_APPLY_MODE) }}
        size="xs"
      >
        {isPending ? <Loader2 className="size-3 animate-spin" /> : null}
        {APPLY_MODE_LABEL[DEFAULT_APPLY_MODE]}
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger asChild disabled={disabled}>
          <Button aria-label="Other ways to apply" className="rounded-s-none border-s border-s-white/25 px-1.5" size="xs">
            <ChevronDown className="size-3" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-auto min-w-48">
          {others.map((mode) => (
            <DropdownMenuItem className="text-[13px]" key={mode} onSelect={() => { onApply(mode) }}>
              {APPLY_MODE_LABEL[mode]}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
