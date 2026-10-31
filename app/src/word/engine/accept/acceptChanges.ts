import { readDocKey, runWord } from '../office';
import { diffSide } from '../text/diffHtml';
import type { ClauseRecords, EngineClause } from '../types';
import { acceptRecordKey } from '../types';
import type { AcceptOutcome, UndoAcceptOutcome } from './outcome';
import { acceptExit, undoExit } from './outcome';
import { forgetSavedCopy, loadSavedCopy } from './store/savedCopies';
import { debugLog, errorMessage, traceStep } from './trace';
import type { AcceptMode, AcceptResult, ActMode, RunState, TrackMode, UndoResult } from './types';
import { actedOf, runUndo } from './undoAccept/runUndo';
import { runAccept } from './word/runAccept';

export type { AcceptMode } from './types';

const READ_ONLY_ERROR = /AccessDenied|read.?only|EditModeRequired|not editable|NotAllowed/i;

/** One button: once a row holds an accept record other than "nothing", it undoes instead. */
export function hasUndoableAccept(records: ClauseRecords, clauseId: string): boolean {
  const record = records[acceptRecordKey(clauseId)];
  return Boolean(record) && record.code !== 'nothing';
}

/** 'auto' follows the analysis: accept accepts, reject rejects, anything else (counter) is refused. */
export function resolveActMode(mode: AcceptMode, recommendation: string | undefined): ActMode | '' {
  if (mode === 'accept' || mode === 'reject') return mode;
  const rec = String(recommendation ?? '')
    .trim()
    .toLowerCase()
    .replace(/[\s-]+/g, '_');
  if (rec === 'accept' || rec === 'reject') return rec;
  return '';
}

function wordApi16Missing(): boolean {
  const requirements = (window as { Office?: typeof Office }).Office?.context?.requirements;
  return Boolean(requirements) && !requirements?.isSetSupported('WordApi', '1.6');
}

/** Accepts (or rejects) the OTHER party's tracked changes in one clause. Never throws. */
export async function acceptChanges(args: {
  clause: EngineClause;
  records: ClauseRecords;
  mode?: AcceptMode;
}): Promise<AcceptOutcome> {
  const { clause, records } = args;
  const rowId = String(clause.id || '');
  const run: RunState = { userTrack: null, touched: false, trace: [] };
  const mode = resolveActMode(args.mode ?? 'auto', clause.recommendation);
  const exit = (result: AcceptResult) =>
    acceptExit(result, mode, {
      rowId,
      title: String(clause.title || ''),
      records,
      trace: run.trace,
    });
  traceStep(run.trace, 'row', rowId.slice(0, 60));
  traceStep(run.trace, 'mode', mode || 'none');
  const finished: { result: AcceptResult | null } = { result: null };
  try {
    // the redline without its blue additions is the clause as the document reads it
    const sourceText =
      diffSide(clause.diffHtml, 'original').trim() || String(clause.clauseText || '').trim();
    if (!rowId) {
      return exit({
        status: 'skipped',
        code: 'no-row',
        reason: 'the button did not receive a row',
      });
    }
    if (!mode) {
      const reason = `row recommendation is "${clause.recommendation || 'none'}", not accept or reject`;
      return exit({ status: 'skipped', code: 'wrong-row', reason });
    }
    if (!sourceText) {
      return exit({ status: 'skipped', code: 'no-text', reason: 'no clause text on the row' });
    }
    if (wordApi16Missing()) {
      return exit({
        status: 'skipped',
        code: 'no-api',
        reason: 'WordApi 1.6 (tracked changes) not supported',
      });
    }
    const docKey = readDocKey();
    const oldCopy = await loadSavedCopy(docKey, rowId);
    const hadRecord = hasUndoableAccept(records, rowId);
    const job = {
      mode,
      rowId,
      title: String(clause.title || ''),
      docKey,
      sourceText,
      oldCopy,
      hadRecord,
      run,
    };
    const result = await runWord(async (context) => {
      finished.result = await runAccept(context, job);
      return finished.result;
    });
    return exit(result);
  } catch (error) {
    await restoreTracking(run.userTrack);
    // Word reported an error after the work finished: the work's own result stands
    if (finished.result) return exit(finished.result);
    const why = describeError(error);
    debugLog('ERROR:', why);
    if (!run.touched && READ_ONLY_ERROR.test(why)) {
      return exit({ status: 'error', code: 'read-only', reason: why });
    }
    return exit({ status: 'error', code: 'error', reason: why, changed: run.touched });
  }
}

/** Puts THIS clause back exactly as it was before Accept, from the saved copy. Never throws. */
export async function undoAccept(args: {
  clause: EngineClause;
  records: ClauseRecords;
}): Promise<UndoAcceptOutcome> {
  const { clause, records } = args;
  const rowId = String(clause.id || '');
  const run: RunState = { userTrack: null, touched: false, trace: [] };
  let forget: (() => void) | null = null;
  const exit = (result: UndoResult) =>
    undoExit(result, { rowId, records, trace: run.trace }, () => forget?.());
  traceStep(run.trace, 'row', rowId.slice(0, 60));
  const finished: { result: UndoResult | null } = { result: null };
  try {
    const docKey = readDocKey();
    const copy = await loadSavedCopy(docKey, rowId);
    forget = () => forgetSavedCopy(docKey, rowId);
    if (!rowId) {
      return exit({
        status: 'skipped',
        code: 'nothing',
        reason: 'the button did not receive a row',
      });
    }
    if (!copy) {
      return exit(
        records[acceptRecordKey(rowId)]
          ? {
              status: 'skipped',
              code: 'no-record',
              reason: 'no saved copy for this row in this pane or browser storage',
            }
          : {
              status: 'skipped',
              code: 'nothing',
              reason: 'this row was not accepted with Accept changes',
            },
      );
    }
    traceStep(run.trace, 'copy', {
      mode: copy.mode === 'reject' ? 'reject' : 'accept',
      restore: copy.restore === 'block' && copy.block ? 'block' : 'content',
      paras: copy.paras.length,
      acted: actedOf(copy),
      age_s: Math.round((Date.now() - copy.at) / 1000),
    });
    const result = await runWord(async (context) => {
      finished.result = await runUndo(context, copy, run);
      return finished.result;
    });
    return exit(result);
  } catch (error) {
    await restoreTracking(run.userTrack);
    if (finished.result) return exit(finished.result);
    const why = describeError(error);
    debugLog('ERROR:', why);
    if (!run.touched && READ_ONLY_ERROR.test(why)) {
      return exit({ status: 'error', code: 'read-only', reason: why });
    }
    return exit({ status: 'error', code: run.touched ? 'stuck' : 'error', reason: why });
  }
}

// Track Changes back to how the attorney had it, whatever happened
async function restoreTracking(userTrack: TrackMode | null) {
  if (!userTrack) return;
  try {
    await runWord(async (context) => {
      context.document.changeTrackingMode = userTrack;
      await context.sync();
    });
  } catch {
    // best effort
  }
}

function describeError(error: unknown): string {
  const code = error instanceof Object && 'code' in error ? error.code : '';
  return `${String(code || '')} ${String(errorMessage(error) || error)}`;
}
