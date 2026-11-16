import type { ClauseRecords, EngineLevel, EngineOutcome } from '../types';
import type { UndoResult } from './types';

export const UNDO_CODES = [
  'reverted',
  'reverted-review',
  'nothing',
  'nothing-untraced',
  'comment-only',
  'untracked',
  'not-found',
  'unsafe',
  'error',
  'changed-since',
] as const;

export type UndoCode = (typeof UNDO_CODES)[number];

/** The counts a message is worded with. */
export interface UndoCounts {
  rejected: number;
  removed: number;
  acceptedGone: number;
}

export interface UndoOutcome extends EngineOutcome, UndoCounts {
  code: UndoCode;
  reason: string;
  diag: string;
}

export const UNDO_LEVELS: Record<UndoCode, EngineLevel> = {
  reverted: 'success',
  'reverted-review': 'success',
  nothing: 'info',
  'nothing-untraced': 'warning',
  'comment-only': 'warning',
  untracked: 'warning',
  'not-found': 'warning',
  unsafe: 'error',
  error: 'error',
  'changed-since': 'warning',
};

export function undoCode(result: UndoResult): UndoCode {
  if (result.status === 'reverted') return result.review ? 'reverted-review' : 'reverted';
  if (result.status === 'nothing') return result.review ? 'nothing-untraced' : 'nothing';
  return result.status;
}

/**
 * Whether the undo really took the apply's wording back out of the document. Only the message's
 * wording turns on this; what happens to the row is `clearsRecord` below.
 */
export function isReverted(code: UndoCode): boolean {
  return code === 'reverted' || code === 'reverted-review';
}

/**
 * Whether the undo leaves nothing of this apply to take back, so the record goes. One rule, read
 * twice: here, and by the pane deciding whether its card stops saying "Applied" - the applied set
 * is derived from the records, so the two cannot be allowed to answer differently.
 */
export function clearsRecord(code: UndoCode): boolean {
  return isReverted(code) || code === 'nothing';
}

/**
 * [P2] Only a real undo clears the row (which is what hides Undo). After not-found / unsafe /
 * error - or a "nothing" the apply's own trace contradicts - the redlines are still in the
 * document, so the row keeps saying "Applied".
 *
 * A plain `nothing` clears it: none of our redlines are in the clause - the attorney rejected them
 * in Word's Review pane, say - so there is nothing left to undo, and a row still reading "Applied"
 * hides Apply behind an Undo that can only answer the same thing again.
 */
export function toOutcome(
  result: UndoResult,
  records: ClauseRecords,
  clauseId: string,
  diag: string,
): UndoOutcome {
  const code = undoCode(result);
  return {
    code,
    level: UNDO_LEVELS[code],
    records: clearsRecord(code) ? withoutRecord(records, clauseId) : records,
    rejected: result.rejected ?? 0,
    removed: result.removed ?? 0,
    acceptedGone: result.acceptedGone ?? 0,
    reason: result.reason ?? '',
    diag,
  };
}

function withoutRecord(records: ClauseRecords, clauseId: string): ClauseRecords {
  return Object.fromEntries(Object.entries(records).filter(([key]) => key !== clauseId));
}
