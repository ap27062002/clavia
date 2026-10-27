import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useRequestStore } from '@/clavia/data/requestStore'
import { SEED_REVIEWS, type ReviewClause } from '@/clavia/data/review'
import ContractPane from '@/clavia/review/ContractPane'
import PlaybookReadingPane from '@/clavia/review/PlaybookReadingPane'
import AskTab from '@/clavia/review/AskTab'
import { toast } from 'sonner'

const CLAUSE_HEADING: Record<string, string> = {
  liability: '9. Limitation of Liability',
  termination: '5. Termination',
  warranty: '6. Warranties',
  data: '7. Data Protection and Security',
  indemnity: '10. Indemnification',
  payment: '3. Fees and Payment',
  renewal: '4. Term and Renewal',
  law: '11. Governing Law and Venue',
  assignment: '12. Assignment',
}

export default function ReviewScreen() {
  const [params] = useSearchParams()
  const requestId = params.get('request')
  const requests = useRequestStore((s) => s.requests)
  const request = requestId ? requests.find((r) => r.id === requestId) : requests.find((r) => r.reviewContract)
  const review = request?.reviewContract ? SEED_REVIEWS[request.reviewContract] : SEED_REVIEWS['acme-msa']

  const [tab, setTab] = useState<'playbook' | 'ask'>('playbook')
  const [marginNotes, setMarginNotes] = useState<Record<string, string>>({})

  if (!review) {
    return (
      <div className="flex h-full items-center justify-center p-10 text-center">
        <p className="text-sm text-[var(--cv-text-soft)]">No contract is open for review. Open “Review with Clavia” from a request.</p>
      </div>
    )
  }

  const applyClause = (clause: ReviewClause, mode: 'tracked' | 'clean' | 'comment') => {
    const heading = CLAUSE_HEADING[clause.clauseId]
    if (mode === 'comment' && heading) {
      setMarginNotes((m) => ({ ...m, [heading]: clause.comment }))
    }
    toast(
      mode === 'tracked'
        ? `Applied as a tracked change: ${clause.topic}`
        : mode === 'clean'
          ? `Applied as a clean redraft: ${clause.topic}`
          : `Added a margin note on ${clause.topic}`,
    )
  }

  return (
    <div className="flex h-full flex-col">
      <header className="border-b border-[var(--cv-line)] px-6 py-3">
        <h1 className="text-base font-medium text-[var(--cv-text)]">{review.contractName}</h1>
        <p className="mt-0.5 text-xs text-[var(--cv-text-soft)]">{review.counterpartyLine}</p>
      </header>

      <div className="flex min-h-0 flex-1">
        <div className="min-w-0 flex-1 overflow-y-auto border-r border-[var(--cv-line)] bg-white">
          <ContractPane review={review} marginNotes={marginNotes} />
        </div>

        <div className="flex w-[420px] flex-none flex-col bg-[var(--cv-panel)]">
          <div className="border-b border-[var(--cv-line)] px-4 py-3">
            <p className="text-xs text-[var(--cv-text-soft)]">{review.exposureLine}</p>
          </div>

          <div className="flex border-b border-[var(--cv-line)]">
            {(['playbook', 'ask'] as const).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setTab(k)}
                className={`flex-1 px-3 py-2 text-sm font-medium ${
                  tab === k ? 'border-b-2 border-[var(--cv-gold)] text-[var(--cv-text)]' : 'text-[var(--cv-text-soft)]'
                }`}
              >
                {k === 'playbook' ? 'Playbook' : 'Ask'}
              </button>
            ))}
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto">
            {tab === 'playbook' ? (
              <PlaybookReadingPane clauses={review.clauses} playbookId={review.playbookId} onApply={applyClause} />
            ) : (
              <AskTab clauses={review.clauses} onApply={applyClause} />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
