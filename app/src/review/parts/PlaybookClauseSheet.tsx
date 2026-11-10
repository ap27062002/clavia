import { fallbackLabel } from '@/clavia/playbooks/playbookModel'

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

/**
 * Every wording the playbook holds for one clause, in the playbook page's order and names:
 * Starting position, Not acceptable, then Fallback, or Fallback 1, Fallback 2 … (LB-494).
 */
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
      label: fallbackLabel(index, fallbacks.length),
      text,
    })),
  ]
}

/** One wording of the clause: its mark, its label and its words. Read only (LB-476). */
function WordingCard({ wording }: { wording: Wording }) {
  return (
    <div className="word-rv-wording">
      <div className="word-rv-wording-head">
        <ClauseMark position={wording.position} />
        <span className="word-rv-wording-label">{wording.label}</span>
      </div>
      <p className="word-rv-wording-text">{wording.text}</p>
    </div>
  )
}

/**
 * The playbook's own clause: its starting position, what it will not accept and its fallbacks,
 * to read. It no longer offers "Use at selection" (LB-476: QA asked for it to go); a clause's new
 * wording reaches the document through its suggestion card's Apply.
 */
export default function PlaybookClauseSheet({
  clause,
  onClose,
}: {
  clause: PlaybookClause | undefined
  onClose: () => void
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
          <WordingCard key={`${clause?.id ?? ''}-${wording.slot}`} wording={wording} />
        ))
      )}
    </ReviewSheet>
  )
}
