import { isApiSupported, runWord } from '../office';
import { isNullish } from '../text/normalize';
import type { ApplyMode, ClauseRecords, EngineClause, EngineOutcome } from '../types';
import { buildOutcome, type RunState } from './outcome/record';
import { ApplyTrace } from './outcome/trace';
import { resolveInputs, resolveMode } from './plan/inputs';
import { runApply } from './run/runApply';
import type { ApplyResult } from './types';
import { errorWithCode } from './word/errors';

export interface ApplyClauseArgs {
  clause: EngineClause;
  records: ClauseRecords;
  mode: ApplyMode;
  /** The comment for a '+comment' mode; falls back to the clause rationale, then a default. */
  commentText?: string;
}

// [C-02] an outcome already decided survives a failure in Word's own closing sync
const SETTLED_RE = /^(verified|applied|skipped|verification-failed)$/;

function refuseEarly(
  clause: EngineClause,
  inputs: ReturnType<typeof resolveInputs>,
): ApplyResult | undefined {
  // [C-01] a row with no id would still edit the document and file its status under ''
  if (!clause.id) {
    return { status: 'skipped', reason: 'no clause row -- the button did not receive a row' };
  }
  if (isNullish(inputs.originalText)) {
    return { status: 'skipped', reason: 'no original clause text' };
  }
  // [SAFETY] an empty proposal means "no proposal"; only the attorney's own empty edit deletes
  if (!inputs.hasEdit && isNullish(inputs.rawUpdated)) {
    return { status: 'skipped', reason: 'no updated clause text' };
  }
  return undefined;
}

/**
 * Writes the clause's proposed wording into the open Word document as the smallest word-level
 * edits (tracked or direct, optionally with a comment), then reads it back. Never throws: every
 * exit is an outcome and the clause's record.
 */
export async function applyClause({
  clause,
  records,
  mode,
  commentText,
}: ApplyClauseArgs): Promise<EngineOutcome> {
  const trace = new ApplyTrace();
  const flags = resolveMode(mode, commentText, clause.rationale);
  const state: RunState = { trace, accepted: 0, commentText: flags.commentText };
  const finish = (result: ApplyResult) => buildOutcome({ clause, records, result, state });
  trace.add('clause', clause.id.slice(0, 60));
  trace.add(
    'mode',
    `${flags.track ? 'tracked' : 'untracked'}${flags.wantComment ? '+comment' : ''}`,
  );
  const inputs = resolveInputs(clause);
  trace.add('src', inputs.source);
  const refused = refuseEarly(clause, inputs);
  if (refused) return finish(refused);
  let settled: ApplyResult | undefined;
  try {
    const result = await runWord(async (context) => {
      settled = await runApply({
        context,
        clause,
        records,
        inputs,
        mode: flags,
        state,
        canReview: isApiSupported('1.4'),
        canListChanges: isApiSupported('1.6'),
        userTrackMode: null,
      });
      return settled;
    });
    return finish(result);
  } catch (error) {
    if (settled && SETTLED_RE.test(settled.status)) return finish(settled);
    return finish({ status: 'error', reason: errorWithCode(error) });
  }
}
