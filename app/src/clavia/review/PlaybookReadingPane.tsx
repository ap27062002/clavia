import { useNavigate } from 'react-router-dom'
import {
  CLAUSE_DECISION_LABEL,
  CLAUSE_GRADES,
  CLAUSE_STATUS_LABEL,
  clauseComment,
  type ClauseStatus,
  type ReviewClauseRow,
} from '@/data'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { ChevronDown } from 'lucide-react'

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
  onApply,
  onGrade,
}: {
  clauses: ReviewClauseRow[]
  playbookKey?: string
  /** a decision is being saved */
  busy: boolean
  /** false when no member is marked as the signed-in person — the automation needs one */
  canDecide: boolean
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
              {playbookKey && (
                <button
                  type="button"
                  className="text-xs text-[var(--cv-gold)] underline"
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
                <span className="text-[var(--cv-gold)]">
                  [Playbook · {c.heading} · {CLAUSE_STATUS_LABEL[c.status] ?? c.status}]
                </span>
              </p>
            )}
            {c.escalate && <p className="mb-2 text-xs text-[var(--cv-text-soft)] italic">Escalate to {c.escalate}.</p>}
            {comment && <p className="mb-3 rounded-md bg-[var(--cv-panel)] p-2 text-sm text-[var(--cv-text)]">{comment}</p>}

            <div className="flex gap-2">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button size="sm" variant="outline" disabled={busy || !canDecide}>
                    Apply <ChevronDown size={12} />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem onSelect={() => onApply(c, 'tracked')}>As tracked change</DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => onApply(c, 'clean')}>As clean redraft</DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => onApply(c, 'comment')}>With a comment</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button size="sm" variant="ghost" disabled={busy || !canDecide}>
                    Grade <ChevronDown size={12} />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  {CLAUSE_GRADES.map((g) => (
                    <DropdownMenuItem key={g} onSelect={() => onGrade(c, g)}>
                      {CLAUSE_STATUS_LABEL[g]}
                      {g === c.status && ' ✓'}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        )
      })}
    </div>
  )
}
