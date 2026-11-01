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
    <div className="flex flex-col gap-3 px-4 pt-1 pb-4">
      {hasReasoning ? (
        <div className="flex flex-col gap-2 ps-7">
          {summary ? <p className="text-[13px] leading-[1.6] text-[var(--cv-text)]">{summary}</p> : null}
          {facts ? (
            <div className="flex gap-3 text-[13px]">
              <span className="w-14 shrink-0 text-xs font-medium text-[var(--cv-text-faint)]">We need</span>
              <div className="flex flex-col gap-1">
                <p className="text-[var(--cv-text)]">{facts.requirement}</p>
                {facts.concession ? <p className="text-[var(--cv-text-soft)]">{facts.concession}</p> : null}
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
        <button
          className="self-start ps-7 text-xs text-[var(--cv-text-soft)] no-underline transition-colors hover:text-[var(--cv-text)]"
          onClick={actions.onViewPlaybookClause}
          type="button"
        >
          View playbook clause
        </button>
      ) : null}
    </div>
  )
}
