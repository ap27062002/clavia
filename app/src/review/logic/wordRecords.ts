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

/**
 * Whether the clause's apply wrote its wording without tracking (LB-636). Such an apply offers no
 * Undo: it was applied permanently. Read from the record Word keeps, so it holds after a reload;
 * a record from before the engine kept `tracked` says nothing, and keeps its Undo.
 */
export function appliedWithoutTracking(records: ClauseRecords, clauseId: string): boolean {
  return records[clauseId]?.tracked === false
}

/**
 * Whether someone accepted the apply's suggestion in the document (Google Docs,
 * gdocs/googleDocsHost.ts asWordUndo): the record's own flag, never read from `tracked`.
 */
export function acceptedInDocument(records: ClauseRecords, clauseId: string): boolean {
  return records[clauseId]?.acceptedInDocument === true
}

/** Whether a card offers Undo: not after an apply without tracking (LB-636), nor once it was accepted. */
export function offersUndo(records: ClauseRecords, clauseId: string): boolean {
  return !appliedWithoutTracking(records, clauseId) && !acceptedInDocument(records, clauseId)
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
/** The comments a record says its card wrote. */
function commentTextsOf(record: ClauseRecords[string]): string[] {
  const listed = Array.isArray(record.commentTexts) ? record.commentTexts.filter((text): text is string => typeof text === 'string') : []
  return typeof record.commentText === 'string' && record.commentText ? [...listed, record.commentText] : listed
}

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
      [run.clauseId]: {
        ...earlier,
        commentText: written.commentText ?? earlier.commentText,
        // every comment this card wrote, so Undo takes them all away, not only the latest (QA, 16 Nov)
        commentTexts: [...commentTextsOf(earlier), ...commentTextsOf(written)].filter((text, at, all) => all.indexOf(text) === at),
        // the Google Docs host deletes its comments by id (LB-1077): the late comment's id joins the apply's
        ...(Array.isArray(written.commentIds) ? { commentIds: [...new Set([...(Array.isArray(earlier.commentIds) ? earlier.commentIds : []), ...written.commentIds])] } : {}),
      },
    },
  }
}
