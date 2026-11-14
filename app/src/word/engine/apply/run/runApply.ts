/// <reference types="office-js" />
import type { ApplyResult } from '../types';
import { documentMode } from '../word/readDocument';
import { acceptPhase, commentOnClause, finishWithoutEdits } from './acceptPhase';
import { isWordEdits, planWordEdits } from './editPlan';
import { isLocated, locateClause } from './locatePhase';
import { planEdits } from './planPhase';
import type { RunContext } from './runContext';
import { readUserTrackMode } from './trackMode';
import { writeAndVerify } from './writePhase';

/** The Word body of one apply: STEPS 5-12. Every refusal is an outcome, never a throw. */
export async function runApply(
  run: RunContext,
  onTrackModeRead?: (mode: RunContext['userTrackMode']) => void,
): Promise<ApplyResult> {
  // read FIRST, before the author probe or the write switches it, so every mode puts it back exactly
  run.userTrackMode = await readUserTrackMode(run);
  onTrackModeRead?.(run.userTrackMode);
  run.state.trace.add('api', { review: run.canReview, changes: run.canListChanges });
  // [LB-618] a Word that has the setting (WordApi 1.4) but would not say it: the run would leave
  // Track Changes as its write left it, on for everyone or off for everyone. Nothing is written.
  if (run.userTrackMode === null && run.canReview) {
    return {
      status: 'preflight-failed',
      code: 'track-unknown',
      reason: 'Word did not report the Track Changes setting',
    };
  }
  // a document open in Viewing mode cannot take edits: say so up front, not half-way
  const mode = documentMode();
  if (mode && /readonly/i.test(mode)) {
    return {
      status: 'preflight-failed',
      code: 'read-only',
      reason: `Office.context.document.mode = ${mode}`,
    };
  }
  const located = await locateClause(run);
  if (!isLocated(located)) return located;
  // a comment on a clause applied already: the comment, and nothing else (LB-607)
  if (run.mode.commentOnly) return commentOnClause(run, located);
  const edits = planEdits({
    lines: located.lines,
    span: located.span,
    originalText: run.inputs.originalText,
    trace: run.state.trace,
  });
  if (!edits.ops.length) return finishWithoutEdits(run, located, edits);
  // [C-08] accept BEFORE the word ranges are taken: accepting a DELETION removes the characters
  // they anchor to. Trade-off: a refusal in STEP 10 can now leave those accepts in place.
  await acceptPhase(run, located, edits);
  const word = await planWordEdits(run, located, edits);
  if (!isWordEdits(word)) return word;
  return writeAndVerify(run, { located, edits, word });
}
