import type { ClauseRecords, EngineOutcome } from '../types';
import { acceptRecordKey } from '../types';
import type { AcceptDetails } from './messages';
import { acceptLevel, undoAcceptLevel } from './messages';
import { debugLog } from './trace';
import type { AcceptResult, ActMode, UndoResult } from './types';

interface Traced extends EngineOutcome {
  reason: string;
  /** the step trace, never clause wording */
  diag: string;
}

/** The counts and names the pane words its banner with. */
export interface AcceptOutcome extends Traced {
  details: AcceptDetails;
}

export interface UndoAcceptOutcome extends Traced {
  details: UndoResult;
}

interface ExitArgs {
  rowId: string;
  title: string;
  records: ClauseRecords;
  trace: string[];
}

/**
 * Every Accept exit: the banner, and this row's record, written only when the document changed or
 * there was nothing to accept (the row then shows "No change needed" and offers no Undo).
 */
export function acceptExit(
  result: AcceptResult,
  mode: ActMode | '',
  { rowId, title, records, trace }: ExitArgs,
): AcceptOutcome {
  const status = result.status || 'error';
  const code = result.code || (status === 'verified' || status === 'applied' ? 'done' : 'error');
  const level = acceptLevel(code);
  const details = { ...result, mode };
  const reason = result.reason || '';
  const diag = trace.join(' | ');
  debugLog('FINAL', status, code, level, diag);
  const at = new Date().toISOString();
  const key = acceptRecordKey(rowId);
  if (result.changed) {
    const record = {
      kind: 'accept-changes',
      mode,
      status,
      level,
      code,
      count: result.count || 0,
      at,
      title,
      reason,
      diag,
    };
    return { code, level, details, reason, diag, records: { ...records, [key]: record } };
  }
  if (code === 'nothing') {
    const record = {
      kind: 'accept-changes',
      mode,
      status,
      level,
      code: 'nothing',
      noChange: true,
      count: 0,
      at,
      title,
      reason,
      diag,
    };
    return { code, level, details, reason, diag, records: { ...records, [key]: record } };
  }
  return { code, level, details, reason, diag, records };
}

/** Every Undo exit: only a real undo, or a copy that can never be used here, clears the row. */
export function undoExit(
  result: UndoResult,
  { rowId, records, trace }: Omit<ExitArgs, 'title'>,
  forget: () => void,
): UndoAcceptOutcome {
  const code = result.code || 'error';
  const level = undoAcceptLevel(code);
  const diag = trace.join(' | ');
  debugLog('FINAL', result.status, code, level, diag);
  const outcome = { code, level, details: { ...result, code }, reason: result.reason || '', diag };
  const isRestored = code === 'restored' || code === 'restored-warn';
  if (!isRestored && code !== 'no-record' && code !== 'nothing') return { ...outcome, records };
  if (isRestored) {
    try {
      forget();
    } catch {
      // best effort
    }
  }
  const key = acceptRecordKey(rowId);
  if (!records[key]) return { ...outcome, records };
  const { [key]: _removed, ...rest } = records;
  return { ...outcome, records: rest };
}
