import type { ClauseRecord, ClauseRecords, EngineClause, EngineOutcome } from '../../types';
import type { ApplyResult, CommentOutcome } from '../types';
import { codeFor } from './codeFor';
import { type ApplyCode, CODE_LEVEL } from './messages';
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

// the codes whose sentence says the document did not change
const SAYS_UNCHANGED: ReadonlySet<ApplyCode> = new Set<ApplyCode>([
  'no-change',
  'not-found',
  'ambiguous',
  'low-match',
  'too-large',
  'old-word',
  'unmatched-part',
  'already-elsewhere',
  'read-only',
  'save-problem',
  'error',
  'track-unknown',
]);

/**
 * [LB-618] The other side's matching changes are accepted before the edit is written (C-08). An
 * apply that stops after that has changed the document, so it never says "unchanged": it says
 * Word stopped part way, which offers Undo.
 */
function acceptedThenStopped(code: ApplyCode, state: RunState): ApplyCode {
  return state.accepted > 0 && SAYS_UNCHANGED.has(code) ? 'partial' : code;
}

/** The single exit every apply goes through: the record to keep and the code to show. */
export function buildOutcome({ clause, records, result, state }: OutcomeArgs): EngineOutcome {
  const code = acceptedThenStopped(codeFor(result), state);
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
