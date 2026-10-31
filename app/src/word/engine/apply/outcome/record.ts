import type { ClauseRecord, ClauseRecords, EngineClause, EngineOutcome } from '../../types';
import type { ApplyResult, CommentOutcome } from '../types';
import { codeFor } from './codeFor';
import { CODE_LEVEL } from './messages';
import type { ApplyTrace } from './trace';

export const APPLY_DEBUG = false;

/** What one apply learned along the way, read once at the exit. */
export interface RunState {
  trace: ApplyTrace;
  /** Counterparty changes accepted by STEP 8b. */
  accepted: number;
  /** The planned edit kinds, e.g. 'rri' or 'r+2'; what undo walks back. */
  edits?: string;
  comment?: CommentOutcome;
  commentText: string;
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
    edits: state.edits ?? '',
    accepted: state.accepted,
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
