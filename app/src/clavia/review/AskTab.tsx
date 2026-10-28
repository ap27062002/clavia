import { useState } from 'react'
import { clauseComment, type ReviewClauseRow } from '@/data'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ClaviaQuill } from '@/clavia/Quill'
import { Check, X } from 'lucide-react'

// Ask: the prototype's scripted assistant, now over the contract's real review clauses.
// There is no model behind it yet — "flag the issues" stages every clause off our starting
// position, "redraft" the first of them. Applying goes through review.decide_clause; X
// only takes the card off the list, as it did before.
export default function AskTab({
  clauses,
  busy,
  canDecide,
  onApply,
  onApplyAll,
}: {
  clauses: ReviewClauseRow[]
  busy: boolean
  canDecide: boolean
  onApply: (clause: ReviewClauseRow) => void
  /** one call for every staged clause */
  onApplyAll: (clauses: ReviewClauseRow[]) => void
}) {
  const offPosition = [...clauses].sort((a, b) => a.n - b.n).filter((c) => c.status !== 'preferred')
  const [staged, setStaged] = useState<ReviewClauseRow[] | null>(null)
  const [ask, setAsk] = useState('')
  const [redraftTarget, setRedraftTarget] = useState<ReviewClauseRow | null>(null)

  const flagIssues = () => {
    setRedraftTarget(null)
    setStaged(offPosition)
  }

  const send = () => {
    const text = ask.trim().toLowerCase()
    if (!text) return
    if (text.includes('flag') || text.includes('issue')) {
      flagIssues()
    } else if (text.includes('redraft') && offPosition[0]) {
      setRedraftTarget(offPosition[0])
      setStaged([offPosition[0]])
    }
    setAsk('')
  }

  const dismiss = (key: string) => setStaged((s) => s?.filter((c) => c.clause_key !== key) ?? null)

  return (
    <div className="flex h-full flex-col">
      <div className="flex-1 overflow-y-auto p-4">
        {!staged && (
          <div className="flex items-start gap-2 text-sm text-[var(--cv-text)]">
            <ClaviaQuill tone="paper" size={16} className="mt-0.5 flex-none" />
            <p>
              Ask me to “flag the issues” or “redraft” a clause, and I’ll stage a suggestion card for each one.
            </p>
          </div>
        )}

        {staged && staged.length === 0 && (
          <p className="text-sm text-[var(--cv-text-soft)]">Nothing is off our starting position.</p>
        )}

        {staged && staged.length > 0 && (
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-[var(--cv-text)]">
                {redraftTarget ? 'Redraft suggestion' : `${staged.length} clause${staged.length === 1 ? '' : 's'} off position`}
              </p>
              {staged.length > 1 && (
                <Button
                  size="sm"
                  disabled={busy || !canDecide}
                  onClick={() => {
                    onApplyAll(staged)
                    setStaged(null)
                  }}
                >
                  Apply all {staged.length}
                </Button>
              )}
            </div>
            {staged.map((c) => (
              <div key={c.clause_key} className="group rounded-lg border border-[var(--cv-line)] p-3">
                <div className="mb-1 flex items-center justify-between">
                  <h4 className="text-sm font-medium text-[var(--cv-text)]">{c.topic || c.heading}</h4>
                  <div className="flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                    <button
                      type="button"
                      aria-label={`Apply ${c.heading}`}
                      disabled={busy || !canDecide}
                      className="rounded-md p-1 text-[var(--success-subtle-foreground)] hover:bg-[var(--success-subtle)] disabled:opacity-40"
                      onClick={() => {
                        onApply(c)
                        dismiss(c.clause_key)
                      }}
                    >
                      <Check size={14} />
                    </button>
                    <button
                      type="button"
                      aria-label={`Dismiss ${c.heading}`}
                      className="rounded-md p-1 text-[var(--destructive-subtle-foreground)] hover:bg-[var(--destructive-subtle)]"
                      onClick={() => dismiss(c.clause_key)}
                    >
                      <X size={14} />
                    </button>
                  </div>
                </div>
                {c.why && <p className="mb-1 text-xs text-[var(--cv-text-soft)]">{c.why}</p>}
                {clauseComment(c) && (
                  <p className="rounded-md bg-[var(--cv-panel)] p-2 text-sm text-[var(--cv-text)]">{clauseComment(c)}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="flex gap-2 border-t border-[var(--cv-line)] p-3">
        <Input
          placeholder='Ask me to "flag the issues" or "redraft"…'
          value={ask}
          onChange={(e) => setAsk(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && send()}
        />
        <Button onClick={send}>Ask</Button>
      </div>
    </div>
  )
}
