import type { ClauseLines } from '../locate/lines';
import type { ClauseSpan } from '../locate/span';
import type { ApplyTrace } from '../outcome/trace';
import { isAlreadyApplied } from '../plan/alreadyApplied';
import { trimContext } from '../plan/contextTrim';
import { dropAutoLabels } from '../plan/labels';
import { diffOps, matchQuoteStyle } from '../plan/ops';
import type { Op } from '../types';

export interface ClauseEdits {
  ops: Op[];
  expectedAfter: string;
}

interface PlanArgs {
  lines: ClauseLines;
  span: ClauseSpan;
  originalText: string;
  trace: ApplyTrace;
}

/**
 * STEP 8: what the clause must read, and the smallest edits that get it there. Pure: no Word
 * call, so everything up to here can still refuse without touching the document.
 */
export function planEdits({ lines, span, originalText, trace }: PlanArgs): ClauseEdits {
  const alreadyApplied = isAlreadyApplied(lines.updLines, span);
  if (alreadyApplied) trace.add('already', 'yes');
  let upd = lines.updLines.join('\n');
  const context = trimContext(upd, span);
  upd = context.upd;
  if (context.dropped) trace.add('context', context.dropped);
  const labels = dropAutoLabels(upd, span);
  upd = labels.upd;
  if (labels.removed.length) trace.add('labels', labels.removed.join(' '));
  upd = matchQuoteStyle(span.before, upd);
  const after = span.before.slice(0, span.spanS) + upd + span.before.slice(span.spanE);
  const diff = diffOps({ before: span.before, after, originalText });
  // [C-06] the new wording is already in the document: write nothing
  const ops = alreadyApplied ? [] : diff.ops;
  trace.add('ops', ops.length);
  return { ops, expectedAfter: diff.expectedAfter };
}
