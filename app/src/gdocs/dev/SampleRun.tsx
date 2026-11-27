// A sample run for the Google Docs test page (dev only): two clause cards of the sample NDA, as a
// playbook run would leave them, so Apply, Undo and the accepted note can be tried on the fake doc
// with no platform (a local dev server answers nothing without a signed-in user). The cards, the
// actions (useWordActions) and the host are the real ones; only the run's verdicts are made up.
// Sample data, not a rule.

import { useMemo, useState } from 'react'

import { useDocumentHost } from '@/documentHost/context'
import { type ReviewClause, toReviewedClause } from '@/review/logic/reviewClauses'
import SuggestionCard, { ACCEPTED_IN_DOCUMENT } from '@/review/parts/SuggestionCard'
import { useWordActions } from '@/review/session/useWordActions'
import type { ClauseRecords } from '@/word/engine/types'
import '@/review/review.css'

import { TERM, TERM_NEW, USE } from './fakeDocs'

const USE_NEW = 'The Receiving Party uses the information only to evaluate and carry out the Purpose.'

const SAMPLE: ReviewClause[] = [
  {
    id: 'term',
    title: 'Term',
    position: 'fallback',
    clauseText: TERM,
    summary: 'The playbook asks for five years.',
    recommendation: 'counter',
    hideSuggestion: false,
    optionId: 'starting',
    options: [
      {
        id: 'starting',
        position: 'preferred',
        label: 'Starting Position',
        wording: TERM_NEW,
        diffHtml: TERM,
        redline: [
          { text: 'The obligations in this Agreement last for ' },
          { text: 'two (2)', change: 'deleted' },
          { text: 'five (5)', change: 'inserted' },
          { text: ' years from the Effective Date.' },
        ],
        redlineJoin: '',
      },
    ],
  },
  {
    id: 'use',
    title: 'Use of Confidential Information',
    position: 'fallback',
    clauseText: USE,
    summary: 'The playbook lets the information be used to carry out the Purpose.',
    recommendation: 'counter',
    hideSuggestion: false,
    optionId: 'starting',
    options: [
      {
        id: 'starting',
        position: 'preferred',
        label: 'Starting Position',
        wording: USE_NEW,
        diffHtml: USE,
        redline: [
          { text: 'The Receiving Party uses the information only to evaluate ' },
          { text: 'and carry out ', change: 'inserted' },
          { text: 'the Purpose.' },
        ],
        redlineJoin: '',
      },
    ],
  },
]

export default function SampleRun() {
  const host = useDocumentHost()
  const [records, setRecords] = useState<ClauseRecords>({})
  const [pending, setPending] = useState<ReadonlySet<string>>(new Set())
  const word = useWordActions({ host, clauses: SAMPLE, records, onRecordsSettled: (_before, after) => setRecords(after) })
  const reviewed = useMemo(() => SAMPLE.map(toReviewedClause), [])

  const busy = (id: string, work: Promise<unknown>) => {
    setPending((ids) => new Set([...ids, id]))
    void work.finally(() =>
      setPending((ids) => {
        const next = new Set(ids)
        next.delete(id)
        return next
      }),
    )
  }

  return (
    <div className="cv-app word-review flex h-full min-h-0 flex-col overflow-auto bg-[var(--cv-bg)] p-3 text-[var(--cv-text)]">
      <p className="mb-3 text-xs text-neutral-500">Sample run, no platform: the run’s verdicts are made up, every write is real on the fake doc.</p>
      {reviewed.map((clause) => {
        const suggestion = clause.detail?.suggestion
        if (!suggestion) return null
        return (
          <section key={clause.id} className="mb-4" aria-label={clause.title}>
            <h3 className="mb-1 text-[13px] font-semibold">{clause.title}</h3>
            <SuggestionCard
              suggestion={suggestion}
              isApplied={word.appliedClauseIds.has(clause.id)}
              isPending={pending.has(clause.id)}
              isDismissed={false}
              unappliedCode={word.unappliedCodes.get(clause.id)}
              onApply={(mode) => busy(clause.id, word.applySuggestion(clause.id, mode))}
              onApplyWithComment={(text) => {
                const done = word.commentSuggestion(clause.id, text, false)
                busy(clause.id, done)
                return done.then((ok) => ok !== false)
              }}
              onUndo={word.canUndo(clause.id) ? () => busy(clause.id, word.undoSuggestion(clause.id)) : undefined}
              acceptedWhy={word.acceptedInDocument(clause.id) ? ACCEPTED_IN_DOCUMENT : undefined}
            />
          </section>
        )
      })}
    </div>
  )
}
