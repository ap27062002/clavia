import type { ClauseRecord, ClauseRecords, EngineClause, EngineOutcome } from '../../types';
import type { ApplyResult, CommentOutcome } from '../types';
import { codeFor } from './codeFor';
import { CODE_LEVEL } from './messages';
import type { ApplyTrace } from './trace';

export const APPLY_DEBUG = false;

/** What one apply learned along the way, read once at the exit. */
export interface RunState {
  trace: ApplyTrace;
  /** The planned edit kinds, e.g. 'rri' or 'r+2'; what undo walks back. */
  edits?: string;
  comment?: CommentOutcome;
  commentText: string;
  /**
   * [LB-844] The edit was written but Word would not take the reader's Track Changes setting back
   * in the same batch; applyClause puts it back from a batch of its own.
   */
  trackModeLeft?: boolean;
}

interface OutcomeArgs {
  clause: EngineClause;
  records: ClauseRecords;
  result: ApplyResult;
  state: RunState;
}

/** The single exit every apply goes through: the record to keep and the code to show. */
export function buildOutcome({ clause, records, result, state }: OutcomeArgs): EngineOutcome {
  const code = codeFor(result);
  const level = CODE_LEVEL[code];
  const diag = state.trace.toString();
  const record: ClauseRecord = {
    status: result.status,
    level,
    code,
    reason: result.reason ?? '',
    diag,
    // [C-07] where it landed and what it was applied from, so a repeat apply can tell a stale
    // click from a fresh suggestion that legitimately targets another paragraph
    paragraph: typeof result.paragraphIndex === 'number' ? result.paragraphIndex : null,
    titleAtApply: clause.title,
    srcHash: typeof result.srcHash === 'string' ? result.srcHash : null,
    // the clause's paragraphs as left, as keys: Undo refuses once they read otherwise (B1.11).
    // `textKeys`, not the first `afterKeys`: those took comment anchors as words, so a late comment
    // read as a change; an apply recorded with them is undone as before B1.11
    ...(result.afterKeys?.length ? { textKeys: result.afterKeys } : {}),
    edits: state.edits ?? '',
    // nothing of the other side's is accepted since LB-889; an older apply's record says how many were
    accepted: 0,
    tracked: result.tracked,
    commentOutcome: state.comment,
    commentText: state.comment === true ? state.commentText : undefined,
  };
  if (APPLY_DEBUG) {
    // eslint-disable-next-line no-console -- opt-in diagnostics; carries no clause wording
    console.debug('[APPLY]', result.status, code, level, record.reason, diag);
  }
  return { code, level, records: { ...records, [clause.id]: record } };
}
