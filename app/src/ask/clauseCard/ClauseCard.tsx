// The Ask Clavia clause card: the clause, what is wrong with it, and three wordings to put in its
// place, Strong to Light. Drawn as the ChargePoint add-in's Doc Suggestions card is, to the pixel
// (www `packages/blocks/src/DocSuggestions`): a tinted head with the clause name and a strength
// chip, the redline of the picked wording, the reasoning folded under the foot's "Reasoning ›",
// and a tinted foot with Dismiss and a dark "Apply ▾" pill. Applied and dismissed collapse the card
// to one settled row with Undo, as SettledRow does. Everything the agent explained (findings,
// notes, what it does, watch for, next steps) is kept, folded under Reasoning (`reasoningFor`).
// The styles are word.css's `.word-ask-card*` and `.word-cp-*`, with the values resolved from
// www's theme tokens; the comments there name each source.
//
// THE WRITES ARE THE REVIEW'S. Apply and Undo go through the same Word engine calls the review's
// SuggestionCard makes (`applyClause`, `undoApply`), and an apply that did not land is shown with
// the review's own UnappliedCard, from the same code tables. Nothing about Word is decided here.

import { Check, ChevronDown, ChevronRight, ChevronUp, Undo2, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import Ring from '@/clavia/shared/Ring'
import { useDocumentHost } from '@/documentHost/context'
import { clearsRecord } from '@/word/engine/undo/messages'
import { APPLY_MODES } from '@/review/labels'
import { inHost } from '@/review/logic/hostWords'
import { appliedIn, appliedWithoutTracking } from '@/review/logic/wordRecords'
import { ApplyModeItem } from '@/review/parts/CardControls'
import type { ApplyMode, RedlineSpan } from '@/review/types'
import { UnappliedCard } from '@/word/unapplied/UnappliedCard'
import { applyCardStateFor, applyOutcomeMessage, unappliedIn } from '@/word/unapplied/unapplied'

import { type CardOption, type CardStrength, type ClauseCardModel, optionLabel, reasoningFor } from './cardModel'
import { readCard, updateCard, useCardState } from './cardStore'
import { isProposalCard } from './proposalCards'
import { cardClauseId, engineClauseFor, optionRedline } from './clauseDiff'

/** Why Apply is off outside Word, in the review's words for the same fact. */
const NO_WORD_REASON = 'Open this pane in Word to apply the wording to the document.'

/** The review's sentence for an undo Word did not finish (useWordActions' `resultOf`). */
const UNDO_FAILED = 'Word could not put this clause back. Check it in Word.'

type WriteMode = Exclude<ApplyMode, 'comment'>

export default function ClauseCard({
  card,
  canWrite,
  cannotWriteWhy,
}: {
  card: ClauseCardModel
  canWrite: boolean
  /** why Apply is off, in the host's words (LB-542 0B); the Word pane's line when absent */
  cannotWriteWhy?: string
}) {
  const host = useDocumentHost()
  const state = useCardState(card.messageId)
  const clauseId = cardClauseId(card.messageId)
  const selected = optionOf(card, state.selected) ?? card.options[0]
  const applied = optionOf(card, state.applied)
  // how the last apply was asked for, so Try again repeats it
  const lastMode = useRef<WriteMode>('tracked')

  const apply = async (option: CardOption, mode: WriteMode, commentText?: string) => {
    if (readCard(card.messageId).pending) return false
    updateCard(card.messageId, () => ({ pending: true, undoError: undefined }))
    const outcome = await host.apply({
      clause: engineClauseFor(card, option),
      records: readCard(card.messageId).records,
      mode: commentText === undefined ? mode : 'tracked+comment',
      ...(commentText === undefined ? {} : { commentText }),
    })
    // `applied` is set whatever the answer: a write that stopped part way is undone from it too
    updateCard(card.messageId, () => ({
      records: outcome.records,
      applied: option.strength,
      appliedLabel: option.label,
      pending: false,
      subject: card.subject,
    }))
    return applyCardStateFor(outcome.code) === undefined
  }

  const undo = async () => {
    if (!applied || readCard(card.messageId).pending) return
    updateCard(card.messageId, () => ({ pending: true, undoError: undefined }))
    const outcome = await host.undo({ clause: engineClauseFor(card, applied), records: readCard(card.messageId).records })
    // the same rule that clears the record decides whether the card stops saying "Applied"
    const isBack = clearsRecord(outcome.code)
    updateCard(card.messageId, () => ({
      records: outcome.records,
      pending: false,
      ...(isBack ? { applied: undefined } : { undoError: inHost(UNDO_FAILED, host.kind) }),
    }))
  }

  const dismiss = () => {
    updateCard(card.messageId, () => ({ dismissed: true, subject: card.subject }))
  }
  const restore = () => {
    updateCard(card.messageId, () => ({ dismissed: false }))
  }

  const isApplied = appliedIn(state.records).has(clauseId)
  // an apply without tracking is permanent: no Undo once it landed (LB-636)
  const canUndo = canWrite && !appliedWithoutTracking(state.records, clauseId)
  const unapplied = unappliedIn(state.records, clauseId)

  if (!isApplied && state.dismissed) {
    return <SettledRow isApplied={false} onUndo={restore} title={card.subject} />
  }

  const unappliedState = unapplied ? applyCardStateFor(unapplied.code) : undefined
  if (unapplied && unappliedState) {
    const retryOption = applied ?? selected
    return (
      <UnappliedCard
        isBusy={state.pending}
        message={applyOutcomeMessage(unapplied.code, host.kind)}
        onDismiss={dismiss}
        onRetry={canWrite && retryOption ? () => void apply(retryOption, lastMode.current) : undefined}
        onUndo={canUndo ? () => void undo() : undefined}
        state={unappliedState}
        title={<p className="word-ask-card-name">{card.subject}</p>}
      />
    )
  }

  if (isApplied) {
    return (
      <div className="flex w-full flex-col gap-1">
        <SettledRow
          canUndo={canUndo}
          isApplied
          isUndoing={state.pending}
          onUndo={() => void undo()}
          title={card.subject}
        />
        {state.undoError ? <p className="word-ask-card-error" role="alert">{state.undoError}</p> : null}
      </div>
    )
  }

  return (
    <ProposalBody
      canWrite={canWrite}
      cannotWriteWhy={cannotWriteWhy ?? inHost(NO_WORD_REASON, host.kind)}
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

/**
 * A card the reader has settled, collapsed to one line (www SettledRow): the glyph, the title,
 * "Applied" or "Dismissed", and Undo against the right edge.
 */
function SettledRow({
  title,
  isApplied,
  isUndoing = false,
  canUndo = true,
  onUndo,
}: {
  title: string
  isApplied: boolean
  isUndoing?: boolean
  canUndo?: boolean
  onUndo: () => void
}) {
  return (
    <div className="word-cp-settled" data-applied={isApplied}>
      {isApplied ? (
        <Check aria-hidden className="word-cp-settled-glyph" data-applied="true" />
      ) : (
        <X aria-hidden className="word-cp-settled-glyph" />
      )}
      <span className="word-cp-settled-title" title={title}>{title}</span>
      <span className="word-cp-settled-word">{isApplied ? 'Applied' : 'Dismissed'}</span>
      <span className="word-cp-settled-spacer" />
      <button
        aria-label="Undo"
        className="word-cp-icon-button"
        disabled={isUndoing || !canUndo}
        onClick={onUndo}
        type="button"
      >
        {isUndoing ? <Ring className="size-3!" /> : <Undo2 />}
      </button>
    </div>
  )
}

function ProposalBody({
  card,
  selected,
  isPending,
  canWrite,
  cannotWriteWhy,
  onSelect,
  onApply,
  onDismiss,
}: {
  card: ClauseCardModel
  selected: CardOption | undefined
  isPending: boolean
  canWrite: boolean
  cannotWriteWhy?: string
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
    <div className="word-ask-card">
      <div className="word-ask-card-head">
        <p className="word-ask-card-name" title={card.subject}>{card.subject}</p>
        {selected ? (
          <StrengthChip disabled={isPending} onSelect={onSelect} options={card.options} selected={selected.strength} />
        ) : null}
      </div>

      <div className="word-ask-card-body word-cp-redline-in" key={selected?.strength ?? 'none'}>
        {selected ? (
          <>
            {selected.isDeletion ? (
              <p className="word-ask-card-note" data-tone="delete">
                {isProposalCard(card.messageId) ? 'Deletes these words.' : 'Deletes the clause.'}
              </p>
            ) : null}
            <p className="word-cp-redline">
              {optionRedline(card.originalText, selected).map((span, index) => (
                <RedlineText key={`${String(index)}-${span.text}`} span={span} />
              ))}
            </p>
          </>
        ) : (
          <p className="word-ask-card-note">The agent sent no wording to apply.</p>
        )}
        {!canWrite ? <p className="word-ask-card-note">{cannotWriteWhy ?? NO_WORD_REASON}</p> : null}
      </div>

      {reasoning.length ? (
        <div aria-hidden={!isReasoningOpen} className="word-cp-reveal" data-open={isReasoningOpen}>
          <div>
            <div className="word-cp-reasoning" id={`${card.messageId}-reasoning`}>
              {reasoning.map((paragraph, index) => (
                <p key={`${String(index)}-${paragraph}`}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {isCommenting ? (
        <AskCommentComposer
          onCancel={() => { setIsCommenting(false) }}
          onSubmit={async (text) => {
            const landed = await onApply('tracked', text)
            if (landed) setIsCommenting(false)
            return landed
          }}
        />
      ) : (
        <div className="word-ask-card-foot">
          <div className="word-cp-foot-group">
            {reasoning.length ? (
              <button
                aria-controls={`${card.messageId}-reasoning`}
                aria-expanded={isReasoningOpen}
                className="word-cp-soft-button"
                data-shape="square"
                onClick={() => { setIsReasoningOpen((open) => !open) }}
                type="button"
              >
                Reasoning
                {isReasoningOpen ? <ChevronUp aria-hidden /> : <ChevronRight aria-hidden />}
              </button>
            ) : null}
          </div>
          <div className="word-cp-foot-actions">
            <button className="word-cp-soft-button" data-shape="pill" disabled={isPending} onClick={onDismiss} type="button">
              Dismiss
            </button>
            <ApplyPill
              disabled={!canApply || isPending}
              isPending={isPending}
              onApply={(mode) => {
                if (mode === 'comment') setIsCommenting(true)
                else void onApply(mode)
              }}
            />
          </div>
        </div>
      )}
    </div>
  )
}

function RedlineText({ span }: { span: RedlineSpan }) {
  if (span.change === 'deleted') return <del>{span.text}</del>
  if (span.change === 'inserted') return <ins>{span.text}</ins>
  return <span>{span.text}</span>
}

/**
 * The strength's mark, as www PositionMark draws a position: a glyph in a tinted ring, 12px on the
 * chip and 14px in the menu. Strong takes the starting position's green dot, Moderate the
 * fallback's amber triangle, and Light the same ring in the neutral greys.
 */
export function StrengthMark({ strength, size = 'xs' }: { strength: CardStrength; size?: 'xs' | 'sm' }) {
  return (
    <span aria-hidden className="word-cp-mark" data-size={size} data-strength={strength}>
      {strength === 'moderate' ? (
        <svg className="word-cp-mark-triangle" viewBox="0 0 8 8">
          <path d="M1 2h6L4 6.5z" fill="currentColor" />
        </svg>
      ) : (
        <span className="word-cp-mark-dot" />
      )}
    </span>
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
  const [isOpen, setIsOpen] = useState(false)
  const picked = options.find((option) => option.strength === selected)
  const label = picked ? optionLabel(picked) : ''
  if (options.length < 2) {
    return (
      <span className="word-cp-chip">
        <StrengthMark strength={selected} />
        <span className="word-cp-chip-label">{label}</span>
      </span>
    )
  }
  return (
    <DropdownMenu onOpenChange={setIsOpen} open={isOpen}>
      <DropdownMenuTrigger asChild disabled={disabled}>
        <button
          aria-label={`Wording strength: ${label}`}
          className="word-cp-chip"
          data-open={isOpen}
          type="button"
        >
          <StrengthMark strength={selected} />
          <span className="word-cp-chip-label">{label}</span>
          <ChevronDown aria-hidden className="word-cp-chip-chevron" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="word-cp-menu" sideOffset={6}>
        {options.map((option) => {
          const isActive = option.strength === selected
          return (
            <DropdownMenuItem
              className="word-cp-menu-row"
              data-active={isActive}
              key={option.strength}
              onSelect={() => { if (!isActive) onSelect(option.strength) }}
            >
              <span className="word-cp-menu-label" data-gap="md">
                <StrengthMark size="sm" strength={option.strength} />
                <span className="word-cp-menu-text">{optionLabel(option)}</span>
              </span>
              {isActive ? <Check aria-hidden className="word-cp-menu-check" /> : null}
            </DropdownMenuItem>
          )
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/**
 * Apply, as www's ApplyPill draws it: one dark pill, 26px tall, whose press opens the three ways to
 * apply, tracked first.
 */
function ApplyPill({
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
        <button aria-label="Apply" className="word-cp-apply" data-busy={isPending} type="button">
          {isPending ? <Ring className="size-3!" /> : null}
          <span className="word-cp-apply-label">Apply</span>
          <ChevronDown aria-hidden />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="word-cp-menu word-cp-apply-menu" sideOffset={6}>
        {APPLY_MODES.map((mode) => (
          <ApplyModeItem key={mode} mode={mode} onSelect={() => { onApply(mode) }} />
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/**
 * The comment box under the card, as www's CommentComposer: a three-row field, Cancel and a dark
 * Apply on the right. The draft is kept if the comment does not land, so nothing typed is lost.
 */
function AskCommentComposer({
  onSubmit,
  onCancel,
}: {
  /** Answers whether the comment landed. */
  onSubmit: (text: string) => Promise<boolean>
  onCancel: () => void
}) {
  const [draft, setDraft] = useState('')
  const [isSending, setIsSending] = useState(false)
  const [error, setError] = useState<string>()
  const boxRef = useRef<HTMLTextAreaElement>(null)
  useEffect(() => {
    boxRef.current?.focus()
  }, [])

  const send = async () => {
    const text = draft.trim()
    if (!text || isSending) return
    setIsSending(true)
    setError(undefined)
    const landed = await onSubmit(text).catch(() => false)
    setIsSending(false)
    if (!landed) setError('The comment was not added to the document. Try again.')
  }

  return (
    <div className="word-cp-composer">
      <textarea
        aria-label="Comment"
        className="word-cp-field"
        disabled={isSending}
        onChange={(event) => {
          setDraft(event.target.value)
        }}
        onKeyDown={(event) => {
          if (event.key === 'Escape') onCancel()
          if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) void send()
        }}
        placeholder="Add a comment for this change"
        ref={boxRef}
        rows={3}
        value={draft}
      />
      {error ? <p className="word-ask-card-error" role="alert">{error}</p> : null}
      <div className="word-cp-composer-actions">
        <button className="word-cp-ghost-button" disabled={isSending} onClick={onCancel} type="button">
          Cancel
        </button>
        <button className="word-cp-solid-button" disabled={isSending || !draft.trim()} onClick={() => void send()} type="button">
          {isSending ? <Ring /> : null}
          Apply
        </button>
      </div>
    </div>
  )
}
