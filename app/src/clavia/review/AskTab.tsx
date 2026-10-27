import { useState } from 'react'
import type { ReviewClause } from '@/clavia/data/review'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ClaviaQuill } from '@/clavia/Quill'
import { Check, X } from 'lucide-react'

export default function AskTab({
  clauses,
  onApply,
}: {
  clauses: ReviewClause[]
  onApply: (clause: ReviewClause, mode: 'tracked' | 'clean' | 'comment') => void
}) {
  const offPosition = clauses.filter((c) => c.position !== 'preferred')
  const [staged, setStaged] = useState<ReviewClause[] | null>(null)
  const [ask, setAsk] = useState('')
  const [redraftTarget, setRedraftTarget] = useState<ReviewClause | null>(null)

  const flagIssues = () => setStaged(offPosition)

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

  const dismiss = (id: string) => setStaged((s) => s?.filter((c) => c.clauseId !== id) ?? null)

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

        {staged && (
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-[var(--cv-text)]">
                {redraftTarget ? 'Redraft suggestion' : `${staged.length} clause${staged.length === 1 ? '' : 's'} off position`}
              </p>
              {staged.length > 1 && (
                <Button
                  size="sm"
                  onClick={() => {
                    staged.forEach((c) => onApply(c, 'tracked'))
                    setStaged(null)
                  }}
                >
                  Apply all {staged.length}
                </Button>
              )}
            </div>
            {staged.map((c) => (
              <div key={c.clauseId} className="group rounded-lg border border-[var(--cv-line)] p-3">
                <div className="mb-1 flex items-center justify-between">
                  <h4 className="text-sm font-medium text-[var(--cv-text)]">{c.topic}</h4>
                  <div className="flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                    <button
                      type="button"
                      className="rounded-md p-1 text-[var(--success-subtle-foreground)] hover:bg-[var(--success-subtle)]"
                      onClick={() => {
                        onApply(c, 'tracked')
                        dismiss(c.clauseId)
                      }}
                    >
                      <Check size={14} />
                    </button>
                    <button
                      type="button"
                      className="rounded-md p-1 text-[var(--destructive-subtle-foreground)] hover:bg-[var(--destructive-subtle)]"
                      onClick={() => dismiss(c.clauseId)}
                    >
                      <X size={14} />
                    </button>
                  </div>
                </div>
                <p className="mb-1 text-xs text-[var(--cv-text-soft)]">{c.reasoning}</p>
                <p className="rounded-md bg-[var(--cv-panel)] p-2 text-sm text-[var(--cv-text)]">{c.comment}</p>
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
