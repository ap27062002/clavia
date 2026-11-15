import { isApiSupported, isWordTimeout, runWord } from '../office';
import { isNullish } from '../text/normalize';
import type { ApplyMode, ClauseRecords, EngineClause, EngineOutcome } from '../types';
import { buildOutcome, type RunState } from './outcome/record';
import { ApplyTrace } from './outcome/trace';
import { resolveInputs, resolveMode } from './plan/inputs';
import type { RunContext } from './run/runContext';
import { runApply } from './run/runApply';
import { putTrackModeBackAfterFailure } from './run/trackMode';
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
  const attempt = async (runInputs: typeof inputs, runFlags: typeof flags): Promise<ApplyResult> => {
    let settled: ApplyResult | undefined;
    // read by runApply first thing; kept here so a failed batch can still put it back
    let userTrackMode: RunContext['userTrackMode'] = null;
    try {
      const result = await runWord(async (context) => {
        const run: RunContext = {
          context,
          clause,
          records,
          inputs: runInputs,
          mode: runFlags,
          state,
          canReview: isApiSupported('1.4'),
          canListChanges: isApiSupported('1.6'),
          userTrackMode: null,
        };
        settled = await runApply(run, (mode) => {
          userTrackMode = mode;
        });
        return settled;
      });
      // [LB-844] the edit landed but Word would not take the reader's setting back in that batch
      if (state.trackModeLeft) {
        state.trackModeLeft = false;
        if (!(await putTrackModeBackAfterFailure(userTrackMode))) trace.add('restore', 'FAILED');
      }
      return result;
    } catch (error) {
      if (!(await putTrackModeBackAfterFailure(userTrackMode))) trace.add('restore', 'FAILED');
      // [LB-844] so does one that wrote into the document: a closing failure never says "unchanged"
      if (settled && (SETTLED_RE.test(settled.status) || settled.afterWrite)) return settled;
      // [LB-618] Word never answered: some of the edit may be in the clause, so never "unchanged"
      if (isWordTimeout(error)) {
        return { status: 'unsafe', afterWrite: true, code: 'unconfirmed', reason: error.message };
      }
      return { status: 'error', reason: errorWithCode(error) };
    }
  };
  // [LB-607] a comment on a clause whose last apply went in: the clause now reads as the apply
  // wrote it, so it is found by that wording and only the comment is added. The old wording
  // matched only while the change was small, so after a rewrite the comment was refused
  // (`low-match`), and after an untracked apply it answered `no-change`. A clause changed since,
  // and not found by the applied wording, goes the usual way, as before.
  if (flags.wantComment && records[clause.id]?.level === 'success' && inputs.updatedText) {
    trace.add('commentOnApplied', 'yes');
    const onApplied = await attempt(
      { ...inputs, originalText: inputs.updatedText },
      { ...flags, commentOnly: true },
    );
    if (onApplied.status === 'verified') return finish(onApplied);
    trace.add('commentOnApplied', onApplied.status);
  }
  return finish(await attempt(inputs, flags));
}
