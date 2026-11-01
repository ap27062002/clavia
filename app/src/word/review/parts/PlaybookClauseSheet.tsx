import { Check, Loader2, TextCursorInput } from 'lucide-react'
import { useState } from 'react'


import { POSITION_FIELD_LABEL } from '../labels'
import type { ClausePosition, PlaybookClause } from '../types'
import ClauseMark from './ClauseMark'
import ReviewSheet from './ReviewSheet'

interface Wording {
  slot: string
  position: ClausePosition
  label: string
  text: string
}

function filled(wordings: (string | undefined)[]): string[] {
  return wordings.filter((wording): wording is string => Boolean(wording?.trim()))
}

/** Every wording the playbook holds for one clause, in the order the playbook gives them. */
export function clauseWordings(clause: PlaybookClause): Wording[] {
  const fallbacks = filled(clause.fallbacks)
  return [
    ...filled([clause.startingPosition]).map((text, index) => ({
      slot: `startingPosition-${String(index)}`,
      position: 'preferred' as const,
      label: POSITION_FIELD_LABEL.preferred,
      text,
    })),
    ...filled(clause.notAcceptable).map((text, index) => ({
      slot: `notAcceptable-${String(index)}`,
      position: 'unacceptable' as const,
      label: POSITION_FIELD_LABEL.unacceptable,
      text,
    })),
    ...fallbacks.map((text, index) => ({
      slot: `fallbacks-${String(index)}`,
      position: 'fallback' as const,
      label: fallbacks.length > 1 ? `Fallback ${String(index + 1)}` : POSITION_FIELD_LABEL.fallback,
      text,
    })),
  ]
}

function WordingCard({
  wording,
  onPutOnSelection,
}: {
  wording: Wording
  onPutOnSelection?: (text: string) => Promise<boolean>
}) {
  const [state, setState] = useState<'idle' | 'busy' | 'done' | 'failed'>('idle')
  // what the "not acceptable" wordings say is what to refuse, so they are never written in
  const canPut = onPutOnSelection && wording.position !== 'unacceptable'

  const put = async () => {
    if (!onPutOnSelection) return
    setState('busy')
    const ok = await onPutOnSelection(wording.text).catch(() => false)
    setState(ok ? 'done' : 'failed')
  }

  return (
    <div className="word-rv-wording">
      <div className="word-rv-wording-head">
        <ClauseMark position={wording.position} />
        <span className="word-rv-wording-label">{wording.label}</span>
        {canPut ? (
          <button
            aria-label={`Put the ${wording.label.toLowerCase()} wording on your selection in Word`}
            className="word-cp-soft-button"
            data-shape="square"
            disabled={state === 'busy'}
            onClick={() => void put()}
            type="button"
          >
            {state === 'busy' ? (
              <Loader2 aria-hidden className="animate-spin" />
            ) : state === 'done' ? (
              <Check aria-hidden />
            ) : (
              <TextCursorInput aria-hidden />
            )}
            {state === 'done' ? 'Added' : 'Use at selection'}
          </button>
        ) : null}
      </div>
      <p className="word-rv-wording-text">{wording.text}</p>
      {state === 'failed' ? (
        <p className="word-rv-wording-error" role="alert">
          Word did not take the wording. Select the text to replace, or place the cursor, and try again.
        </p>
      ) : null}
    </div>
  )
}

/**
 * The playbook's own clause: its starting position, what it will not accept and its fallbacks.
 * Inside Word, a wording can be put over the reader's selection as a tracked change.
 */
export default function PlaybookClauseSheet({
  clause,
  onClose,
  onPutOnSelection,
}: {
  clause: PlaybookClause | undefined
  onClose: () => void
  onPutOnSelection?: (text: string) => Promise<boolean>
}) {
  const wordings = clause ? clauseWordings(clause) : []

  return (
    <ReviewSheet
      bodyClassName="word-rv-drawer-body"
      description="What the playbook says for this clause"
      isOpen={Boolean(clause)}
      onClose={onClose}
      title={clause?.title || 'Playbook clause'}
      variant="clause"
    >
      {wordings.length === 0 ? (
        <p className="word-rv-drawer-empty">This playbook has no wording for this clause yet.</p>
      ) : (
        wordings.map((wording) => (
          <WordingCard key={`${clause?.id ?? ''}-${wording.slot}`} onPutOnSelection={onPutOnSelection} wording={wording} />
        ))
      )}
    </ReviewSheet>
  )
}
