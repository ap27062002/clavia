import type { AcceptButtonState } from '../logic/wordRecords'
import type { AcceptResult } from '../session/useWordActions'
import type { ClauseDetail as ClauseDetailData } from '../types'
import AcceptChangesButton from './AcceptChangesButton'
import SuggestionCard, { type SuggestionActions } from './SuggestionCard'

/** What an opened clause shows: why it landed where it did, and the proposed wording. */
export default function ClauseDetail({
  detail,
  isApplied,
  isPending,
  isDismissed,
  unappliedCode,
  acceptState,
  onAccept,
  actions,
}: {
  detail: ClauseDetailData
  isApplied: boolean
  isPending: boolean
  isDismissed: boolean
  unappliedCode?: string
  acceptState?: AcceptButtonState
  onAccept?: () => Promise<AcceptResult>
  actions: SuggestionActions
}) {
  const { reasons, facts, suggestion } = detail
  // one paragraph, never a bulleted list (LB-249): the summary, or with none the reasons run together
  const summary = detail.summary.trim() || (reasons ?? []).map((reason) => reason.text.trim()).filter(Boolean).join(' ')
  const hasReasoning = Boolean(summary || facts || (onAccept && acceptState))

  return (
    <div className="word-rv-detail">
      {hasReasoning ? (
        <div className="word-rv-reasoning">
          {summary ? <p className="word-rv-summary">{summary}</p> : null}
          {facts ? (
            <div className="word-rv-facts">
              <span className="word-rv-facts-label">We need</span>
              <div className="word-rv-facts-text">
                <p>{facts.requirement}</p>
                {facts.concession ? <p>{facts.concession}</p> : null}
              </div>
            </div>
          ) : null}
          {onAccept && acceptState ? <AcceptChangesButton onPress={onAccept} state={acceptState} /> : null}
        </div>
      ) : null}

      {suggestion ? (
        <SuggestionCard
          isApplied={isApplied}
          isDismissed={isDismissed}
          isPending={isPending}
          suggestion={suggestion}
          unappliedCode={unappliedCode}
          {...actions}
        />
      ) : actions.onViewPlaybookClause ? (
        <button className="word-rv-link" onClick={actions.onViewPlaybookClause} style={{ alignSelf: 'flex-start' }} type="button">
          View playbook clause
        </button>
      ) : null}
    </div>
  )
}
