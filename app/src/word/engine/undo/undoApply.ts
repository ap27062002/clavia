import { isWordTimeout, runWord } from '../office';
import { isNullish } from '../text/normalize';
import type { ClauseRecord, ClauseRecords, EngineClause } from '../types';
import { commentKeys, resolveUndoTexts } from './inputs';
import type { UndoOutcome } from './messages';
import { toOutcome } from './messages';
import { runUndo } from './runUndo';
import type { Trace } from './trace';
import { debugLog, errorText, traceStep } from './trace';
import type { UndoResult } from './types';

interface UndoArgs {
  clause: EngineClause;
  records: ClauseRecords;
}

/**
 * Reverse what an apply did to ONE clause: locate it as the applies do, reject only the redlines
 * that apply wrote, remove its comment, read the clause back. Never throws.
 */
export async function undoApply({ clause, records }: UndoArgs): Promise<UndoOutcome> {
  const trace: Trace = [];
  traceStep(trace, 'clause', String(clause.id || '').slice(0, 60));
  const finish = (result: UndoResult) => toOutcome(result, records, clause.id, trace.join(' | '));
  let settled: UndoResult | undefined;
  try {
    const texts = resolveUndoTexts(clause);
    debugLog(
      'inputs: original',
      texts.originalText.length,
      'chars; proposed',
      texts.updatedText.length,
      'chars',
    );
    if (isNullish(texts.originalText)) {
      return finish({ status: 'nothing', reason: 'no original clause text to locate by' });
    }
    // [P10] a stale click (Undo still on screen after a successful undo) would otherwise find the
    // attorney's own hand edits as "the newest batch of our redlines"
    const record: ClauseRecord | undefined = records[clause.id];
    if (!record) {
      return finish({
        status: 'nothing',
        reason: 'this clause is not recorded as applied, so there is nothing to undo',
      });
    }
    const runArgs = {
      texts,
      title: clause.title,
      record,
      commentKeys: commentKeys(clause, record),
      // an add's first line (LB-632): the paragraph after its anchor is its own (NEW 4)
      ...(clause.addsAfter && clause.proposedText ? { addedFirstLine: clause.proposedText.split('\n')[1] ?? '' } : {}),
      ...(clause.paragraphIndex === undefined ? {} : { place: clause.paragraphIndex }),
    };
    const result = await runWord(async (context) => {
      settled = await runUndo(context, runArgs, trace);
      return settled;
    });
    return finish(result);
  } catch (error) {
    debugLog('ERROR', errorText(error));
    // the work was done and only Word's closing sync failed: report what was done
    if (settled && (settled.status === 'reverted' || settled.status === 'nothing')) {
      return finish(settled);
    }
    // [LB-618] Word never answered: some redlines may already be rejected, so the row stays applied
    if (isWordTimeout(error)) return finish({ status: 'unsafe', reason: error.message });
    return finish({ status: 'error', reason: errorText(error) });
  }
}
