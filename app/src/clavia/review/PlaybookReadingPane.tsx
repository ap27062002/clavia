import { useNavigate } from 'react-router-dom'
import {
  CLAUSE_DECISION_LABEL,
  CLAUSE_GRADES,
  CLAUSE_STATUS_LABEL,
  clauseComment,
  type ClauseStatus,
  type ReviewClauseRow,
} from '@/data'
import { useState } from 'react'
import PopMenu, { type MenuEntry } from '@/clavia/chat/PopMenu'
import { NoteCountMark } from './ClauseNotes'
import type { ClauseNotes } from './noteAudience'

export type ApplyMode = 'tracked' | 'clean' | 'comment'

/** The three positions the bar shows; a clause at none of them shows its label alone. */
const BAR: ('walkaway' | 'fallback' | 'preferred')[] = ['walkaway', 'fallback', 'preferred']
/** Reading order: what crosses a line first, what is fine last. */
const ORDER: ClauseStatus[] = ['walkaway', 'fallback', 'missing', 'not_in_playbook', 'unscored', 'preferred']
const BAR_STYLE: Record<(typeof BAR)[number], string> = {
  walkaway: 'bg-[var(--destructive)]',
  fallback: 'bg-[var(--warning)]',
  preferred: 'bg-[var(--success)]',
}

export default function PlaybookReadingPane({
  clauses,
  playbookKey,
  busy,
  canDecide,
  notes,
  onApply,
  onGrade,
}: {
  clauses: ReviewClauseRow[]
  playbookKey?: string
  /** a decision is being saved */
  busy: boolean
  /** false when no member is marked as the signed-in person — the automation needs one */
  canDecide: boolean
  /** the notes on each clause, for the count on its row */
  notes: ClauseNotes
  onApply: (clause: ReviewClauseRow, mode: ApplyMode) => void
  onGrade: (clause: ReviewClauseRow, status: Exclude<ClauseStatus, 'unscored'>) => void
}) {
  const navigate = useNavigate()
  const sorted = [...clauses].sort((a, b) => ORDER.indexOf(a.status) - ORDER.indexOf(b.status) || a.n - b.n)

  return (
    <div className="flex flex-col gap-4 p-4">
      {sorted.map((c) => {
        const onBar = (BAR as string[]).includes(c.status)
        const comment = clauseComment(c)
        return (
          <div key={c.clause_key} className="rounded-lg border border-[var(--cv-line)] p-3">
            <div className="mb-2 flex items-center justify-between gap-2">
              <h4 className="text-sm font-medium text-[var(--cv-text)]">{c.topic || c.heading}</h4>
              {/* How many notes sit on this clause, gold when one of them is for the other
                  side — the one thing worth seeing from the list without opening it. */}
              <NoteCountMark notes={notes[c.clause_key] ?? []} />
              <span className="flex-1" />
              {playbookKey && (
                <button
                  type="button"
                  className="text-xs text-[var(--cv-accent)] underline"
                  onClick={() => navigate(`/playbooks/${playbookKey}`)}
                >
                  View playbook clause
                </button>
              )}
            </div>

            {/* three-position bar */}
            <div className="mb-2 flex h-1.5 overflow-hidden rounded-full bg-[var(--cv-line)]">
              {BAR.map((p) => (
                <div
                  key={p}
                  className={`h-full flex-1 ${onBar && p === c.status ? BAR_STYLE[p] : 'opacity-20 ' + BAR_STYLE[p]}`}
                />
              ))}
            </div>
            <div className="mb-2 flex items-center gap-2 text-xs font-medium text-[var(--cv-text-soft)]">
              {CLAUSE_STATUS_LABEL[c.status] ?? c.status}
              {c.decision && c.decision !== 'open' && (
                <span className="rounded bg-[var(--cv-panel)] px-1.5 py-0.5 font-normal">{CLAUSE_DECISION_LABEL[c.decision]}</span>
              )}
            </div>

            {(c.summary || c.issue) && <p className="mb-1 text-sm text-[var(--cv-text)]">{c.summary || c.issue}</p>}
            {c.why && (
              <p className="mb-2 text-xs text-[var(--cv-text-soft)]">
                {c.why}{' '}
                <span className="text-[var(--cv-accent)]">
                  [Playbook · {c.heading} · {CLAUSE_STATUS_LABEL[c.status] ?? c.status}]
                </span>
              </p>
            )}
            {c.escalate && <p className="mb-2 text-xs text-[var(--cv-text-soft)] italic">Escalate to {c.escalate}.</p>}
            {comment && <p className="mb-3 rounded-md bg-[var(--cv-panel)] p-2 text-sm text-[var(--cv-text)]">{comment}</p>}

            <div className="flex gap-2">
              <ClauseMenu
                label="Apply"
                primary
                disabled={busy || !canDecide}
                items={[
                  { label: 'As tracked change', run: () => onApply(c, 'tracked') },
                  { label: 'As clean redraft', run: () => onApply(c, 'clean') },
                  { label: 'With a comment', run: () => onApply(c, 'comment') },
                ]}
              />
              <ClauseMenu
                label="Grade"
                disabled={busy || !canDecide}
                items={CLAUSE_GRADES.map((g) => ({ label: CLAUSE_STATUS_LABEL[g] ?? g, tick: g === c.status, run: () => onGrade(c, g) }))}
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}

const CHEV = (
  <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4.5 6.5 8 10l3.5-3.5" />
  </svg>
)

/* A clause's Apply or Grade: a pb-btn that opens the prototype's menu() under it. */
function ClauseMenu({ label, items, disabled, primary }: { label: string; items: MenuEntry[]; disabled?: boolean; primary?: boolean }) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  return (
    <>
      <button
        className={`pb-btn${primary ? ' pb-btn--primary' : ''}`}
        type="button"
        aria-haspopup="menu"
        aria-expanded={!!anchor}
        disabled={disabled}
        onClick={(e) => {
          const el = e.currentTarget
          setAnchor((a) => (a ? null : el))
        }}
      >
        {label} {CHEV}
      </button>
      {anchor && <PopMenu anchor={anchor} items={items} onClose={() => setAnchor(null)} />}
    </>
  )
}
