/// <reference types="office-js" />
import { textHash } from '../outcome/trace';
import type { ApplyResult } from '../types';
import { errorMessage, errorWithCode } from '../word/errors';
import { paragraphKeys, probeAfterFailure, readThroughLines, sameText } from '../word/verify';
import { pointRange } from '../word/wordRanges';
import { fixFonts, type Queued, queueWrites, styleAsHeading } from '../word/writePlan';
import { commentIfWanted } from './commentPhase';
import { paragraphAt, type WordEdits } from './editPlan';
import type { LocatedClause } from './locatePhase';
import type { ClauseEdits } from './planPhase';
import type { RunContext } from './runContext';
import { restoreUserTrackMode } from './trackMode';

interface WriteArgs {
  located: LocatedClause;
  edits: ClauseEdits;
  word: WordEdits;
}

// [C-03b] three outcomes, three messages: re-read the clause and find out what landed
async function afterRejectedWrite(
  run: RunContext,
  { located, edits }: WriteArgs,
  error: unknown,
  queued?: Queued,
): Promise<ApplyResult> {
  try {
    await restoreUserTrackMode(run);
  } catch {
    // keep the original error
  }
  const message = errorWithCode(error);
  // the new paragraphs the write queued after the region's last one, if Word made them
  const lastPara = located.region.length - 1;
  const landed = run.canReview
    ? await probeAfterFailure(
        run.context,
        located.region,
        { before: located.span.before, expectedAfter: edits.expectedAfter },
        queued?.lastNew.get(lastPara),
      )
    : null;
  run.state.trace.add('afterFail', landed === null ? 'unknown' : String(landed));
  const paragraphIndex = located.span.region[0].index;
  if (landed === true) {
    return {
      status: 'applied',
      afterWrite: true,
      paragraphIndex,
      srcHash: textHash(run.inputs.originalText),
      tracked: run.mode.track,
      reason: `Word reported an error but the clause now reads as proposed: ${message}`,
    };
  }
  if (landed === false) {
    return {
      status: 'error',
      paragraphIndex,
      reason: `Word rejected the edit and nothing was written: ${message}`,
    };
  }
  const reason =
    landed === null
      ? `Word rejected the edit and we could not confirm what was written: ${message}`
      : `Word rejected the edit: ${message}`;
  return { status: 'unsafe', afterWrite: true, paragraphIndex, reason };
}

async function commit(run: RunContext, args: WriteArgs): Promise<Queued | ApplyResult> {
  const writeMode = run.mode.track ? 'TrackAll' : 'Off';
  let queued: Queued | undefined;
  try {
    // [LB-618] inside the try: a sync that fails after Word switched Track Changes still puts it back
    run.context.document.changeTrackingMode = writeMode;
    await run.context.sync();
    queued = queueWrites(
      { ...args.word.target, lastInDoc: args.located.lastInDoc },
      args.word.finalPlan,
    );
    // [C-03] insertText only QUEUES: nothing counts as written until this sync returns
    await run.context.sync();
  } catch (error) {
    return afterRejectedWrite(run, args, error, queued);
  }
  // [LB-844] the write is in the document from here on. A step after it that fails (the font
  // fix-up, putting Track Changes back) never makes it a "rejected" write: that sent a landed edit
  // to the failure probe, and the card said Word had stopped part way, or failed.
  let fonts = 0;
  try {
    fonts = await fixFonts(run.context, queued.fontJobs, writeMode);
  } catch {
    // font fix-up skipped: formatting never fails an apply
  }
  run.state.trace.add('fonts', fonts);
  const added = run.clause.addsAfter ? [...queued.firstNew.values()][0] : undefined;
  if (added && run.clause.headingFrom !== undefined) {
    try {
      run.state.trace.add('heading', await styleAsHeading(run.context, added, run.clause.headingFrom, writeMode));
    } catch {
      // the look is a help: a heading left in body style never fails an apply
      run.state.trace.add('heading', 'SKIPPED');
    }
  }
  try {
    await restoreUserTrackMode(run);
  } catch {
    // put back from a batch of its own once this one is done (applyClause)
    run.state.trace.add('restore', 'LATER');
    run.state.trackModeLeft = true;
  }
  return queued;
}

/** STEPS 11-12: write right to left, add the comment, read the clause back. */
export async function writeAndVerify(run: RunContext, args: WriteArgs): Promise<ApplyResult> {
  const { located, word, edits } = args;
  const { spanS, spanE } = located.span;
  // [LB-632] the region's start, taken BEFORE writing: a paragraph added after the document's last
  // one takes that paragraph's mark, and the read back must still start at the clause
  const start = located.region[0].getRange('Start');
  // the comment's place, taken BEFORE writing so it is a real position Word keeps up to date
  // an add's comment goes on its new paragraphs, taken after the write (NEW 1): the span is the
  // paragraph it follows, and the thread landed there
  const anchor = run.mode.wantComment && !run.clause.addsAfter
    ? pointRange(word.target, paragraphAt(located, spanS), spanS, 'start').expandTo(
        pointRange(word.target, paragraphAt(located, spanE), spanE, 'end'),
      )
    : null;
  const queued = await commit(run, args);
  if (!('lastNew' in queued)) return queued;
  const lastPara = located.region.length - 1;
  const last = queued.lastNew.get(lastPara) ?? located.region[lastPara];
  const firstNew = run.clause.addsAfter ? queued.firstNew.get(lastPara) : undefined;
  await commentIfWanted(run, located, { anchor, last, ...(firstNew ? { first: firstNew } : {}) });
  const base = {
    afterWrite: true,
    paragraphIndex: located.span.region[0].index,
    srcHash: textHash(run.inputs.originalText),
    tracked: run.mode.track,
  };
  // a paragraph removed WITHOUT tracking is simply gone: nothing left to read back
  if (!run.mode.track && word.finalPlan.some((piece) => piece.kind === 'deletePara')) {
    return {
      ...base,
      status: 'applied',
      reason: 'clause paragraph removed without tracking; nothing to read back',
    };
  }
  if (!run.canReview) {
    return {
      ...base,
      status: 'applied',
      reason: 'Word cannot re-read clean text on this platform (WordApi 1.4 missing).',
    };
  }
  try {
    const lines = await readThroughLines(run.context, start, last);
    const matches = sameText(lines.join('\n'), edits.expectedAfter);
    run.state.trace.add('verify', matches ? 'match' : 'MISMATCH');
    // [B1.11] how the clause reads now, so Undo can tell when it was changed after this apply. An
    // add guards only what it added: the paragraph it follows may go (an Undo of the clause before)
    const afterKeys = paragraphKeys(run.clause.addsAfter ? lines.slice(1) : lines);
    if (!matches) {
      return {
        ...base,
        afterKeys,
        status: 'verification-failed',
        reason: 'Document text after apply differs from the proposal.',
      };
    }
    return { ...base, afterKeys, afterWrite: undefined, status: 'verified' };
  } catch (error) {
    // [LB-618] written, but not checked: not shown as done
    return {
      ...base,
      status: 'applied',
      code: 'unconfirmed',
      reason: `Could not re-read the clause: ${errorMessage(error)}`,
    };
  }
}
