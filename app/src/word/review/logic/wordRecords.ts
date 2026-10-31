import type { ClauseRecords, EngineOutcome } from '@/word/engine/types'
import { acceptRecordKey, isAcceptRecordKey } from '@/word/engine/types'
import type { ReviewClause } from './reviewClauses'

// Reading the Word engine's records: which clauses are applied, and what the accept button shows.

export type AcceptButtonState = 'accept' | 'undo'

/** Clauses whose apply landed: their record is at success level. */
export function appliedIn(records: ClauseRecords): ReadonlySet<string> {
  const ids = Object.entries(records)
    .filter(([key, record]) => !isAcceptRecordKey(key) && record.level === 'success')
    .map(([key]) => key)
  return new Set(ids)
}

/** Whether the clause offers "Accept changes", its undo, or nothing. */
export function acceptStateOf(clause: ReviewClause, records: ClauseRecords): AcceptButtonState | undefined {
  // a clause that already matches the playbook has nothing to accept
  if (clause.position === 'preferred') return undefined
  // only where the analysis said to accept the other side's wording
  if (clause.recommendation?.toLowerCase() !== 'accept') return undefined
  const record = records[acceptRecordKey(clause.id)]
  // the engine found none of the other side's changes here, so the button is not drawn
  if (record?.code === 'nothing') return undefined
  if (record) return 'undo'
  return 'accept'
}

/**
 * A comment added to an already-applied clause writes no edits of its own. Its undo still needs the
 * apply's trace, so that carries over and only the comment text is new.
 */
export function keepApplyTrace(
  outcome: EngineOutcome,
  previous: ClauseRecords,
  run: { clauseId: string; wasApplied: boolean },
): EngineOutcome {
  const earlier = previous[run.clauseId]
  const written = outcome.records[run.clauseId]
  if (!run.wasApplied || !earlier || !written) return outcome
  return {
    ...outcome,
    records: {
      ...outcome.records,
      [run.clauseId]: { ...earlier, commentText: written.commentText ?? earlier.commentText },
    },
  }
}
