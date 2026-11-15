import { clauseTargets } from '../pure/clauseTargets';
import { keptCounts } from '../pure/clauseWindow';
import { verdictOf } from '../pure/readBackCheck';
import { expectedParas, findShift } from '../pure/stillAsLeft';
import { forgetSavedCopy, keepSavedCopy } from '../store/savedCopies';
import { debugLog, traceStep } from '../trace';
import type { AcceptResult, ActMode, ChangeEntry, RunState, SavedCopy } from '../types';
import { actOnChanges } from './actOnChanges';
import { whoAmI } from './authorProbe';
import { listChanges, sweepProbes } from './listChanges';
import { locateInWord } from './locateInWord';
import { readBack } from './readBack';
import { saveCopy } from './saveCopy';
import { isReadOnlyDocument, rangeBetween, readParagraphs, selectBetween } from './wordReads';

// true -> also accept/reject the reader's OWN pending tracked changes in the clause
const INCLUDE_MY_OWN_CHANGES = false;
// select the clause in Word when done, so the attorney sees what changed
const SELECT_WHEN_DONE = true;

export interface AcceptJob {
  mode: ActMode;
  rowId: string;
  title: string;
  docKey: string;
  sourceText: string;
  oldCopy: SavedCopy | null;
  /** the row already holds an accept record other than "nothing" */
  hadRecord: boolean;
  run: RunState;
}

/** STEPS 5-12, all inside one Word batch. */
export async function runAccept(
  context: Word.RequestContext,
  job: AcceptJob,
): Promise<AcceptResult> {
  const { mode, run } = job;
  const verb = mode === 'reject' ? 'rejected' : 'accepted';
  const readOnly = isReadOnlyDocument();
  if (readOnly) {
    return { status: 'preflight-failed', code: 'read-only', reason: `document mode ${readOnly}` };
  }
  const { items, paras, userTrack } = await readParagraphs(context, run);
  debugLog('document paragraphs:', paras.length, '| Track Changes:', userTrack);

  // STEP 6: an earlier Accept of this row that still matches the document must be undone first;
  // one that no longer matches is stale and dropped
  let oldCopy = job.oldCopy;
  if (oldCopy) {
    const live =
      findShift({ paras, expected: expectedParas(oldCopy), mode: oldCopy.mode }) !== null;
    traceStep(run.trace, 'earlier-accept', live ? 'still in the document' : 'stale');
    if (!live) {
      forgetSavedCopy(job.docKey, job.rowId);
      oldCopy = null;
    }
  }
  const isDone = job.hadRecord || Boolean(oldCopy);

  const located = await locateInWord({
    context,
    items,
    paras,
    sourceText: job.sourceText,
    trace: run.trace,
  });
  if ('failed' in located) return located.failed;
  const { clause, region } = located;

  // STEP 8: which tracked changes are in the clause
  const spanWhole = rangeBetween(items[region.first], items[region.last]);
  const allPending = spanWhole.getTrackedChanges();
  allPending.load('items/type,items/author,items/text');
  await context.sync();
  const regionLabel = `${String(region.first + 1)}-${String(region.last + 1)}`;
  if (!allPending.items.length) {
    return isDone
      ? {
          status: 'skipped',
          code: 'already',
          reason: `no pending changes; this row was ${verb} earlier`,
        }
      : {
          status: 'skipped',
          code: 'nothing',
          reason: `no pending tracked changes in paragraphs ${regionLabel}`,
        };
  }
  let me: string | null = null;
  if (!INCLUDE_MY_OWN_CHANGES) {
    const author = await whoAmI({
      context,
      at: items[region.first],
      docKey: job.docKey,
      userTrack,
    });
    if ('failed' in author) return author.failed;
    me = author.me;
  }
  traceStep(run.trace, 'me', INCLUDE_MY_OWN_CHANGES ? 'not-needed' : 'known');

  const changes = await listChanges({ context, items, region, spanWhole, me });
  await sweepProbes(context, changes, run.trace);
  const { targetSet, targets, ownKept, outsideKept } = clauseTargets({
    paras,
    clause,
    region,
    changes,
    includeOwn: INCLUDE_MY_OWN_CHANGES,
    trace: run.trace,
  });
  if (!targets.length) {
    return isDone
      ? {
          status: 'skipped',
          code: 'already',
          ownKept,
          outsideKept,
          reason: `nothing left to ${mode}`,
        }
      : {
          status: 'skipped',
          code: 'nothing',
          ownKept,
          outsideKept,
          reason: 'no tracked changes by others inside the clause',
        };
  }
  if (oldCopy) {
    const reason = `a copy saved by an earlier Accept of this row still matches the document; ${String(targets.length)} change(s) are pending`;
    return { status: 'skipped', code: 'undo-first', reason };
  }

  const targetKeys = new Set(targets.map((change) => change.key));
  const isTargetEntry = (change: ChangeEntry) =>
    !change.probe && (targetSet.has(change) || (change.cross && targetKeys.has(change.key)));
  const saved = await saveCopy({
    context,
    items,
    paras,
    region,
    changes,
    targets,
    isTargetEntry,
    identity: { mode, rowId: job.rowId, title: job.title, docKey: job.docKey, me },
    trace: run.trace,
  });
  // kept BEFORE anything changes, so Undo works even if this run stops part-way
  let storedInBrowser = await keepSavedCopy(saved.copy);
  const keep = keptCounts(changes, isTargetEntry);

  let after: Awaited<ReturnType<typeof actOnChanges>>;
  try {
    after = await actOnChanges({
      context,
      mode,
      targets,
      keep,
      region,
      paraCount: paras.length,
      run,
      userTrack,
    });
  } catch (error) {
    // [LB-844] Word took the changes, then would not let them be counted: the Accept is in the
    // document, so the card says it could not be checked, never that it failed. The copy saved
    // before the run lets Undo put them back, and Undo checks the clause reads as Accept left it
    if (!run.touched) throw error;
    traceStep(run.trace, 'recount', 'READ_FAILED');
    const base = {
      count: 0,
      total: targets.length,
      authors: targets.map((change) => change.author),
      ownKept,
      outsideKept,
      commentsGone: 0,
      changed: true,
      undoLocalOnly: !storedInBrowser,
      paragraphIndex: region.first,
    };
    return verdictOf(base, {
      mode,
      leftCount: 0,
      problems: [`Word did not let the clause be read back after the ${mode}`],
      unverifiable: 0,
      span: [region.first, region.last],
    });
  }
  const leftCount = [...after.left.values()].reduce((total, count) => total + count, 0);
  const acted = Math.max(0, targets.length - leftCount);
  saved.copy.docParas.after = after.items.length;

  const isTarget = (change: ChangeEntry) => targetSet.has(change);
  // [LB-844] the changes are settled in Word from here: a read-back Word refuses never makes the
  // card say the Accept failed. It cannot be checked, so it says so (a warning). Undo still
  // checks the clause reads as Accept left it before it puts anything back
  let checked: Awaited<ReturnType<typeof readBack>>;
  try {
    checked = await readBack({
      context,
      paras,
      region,
      after,
      changes,
      isTarget,
      keepSize: keep.size,
      saved,
      mode,
      run,
    });
  } catch {
    traceStep(run.trace, 'check', 'READ_FAILED');
    checked = {
      problems: [`Word did not let the clause be read back after the ${mode}`],
      unverifiable: 0,
      commentsGone: 0,
    };
  }
  saved.copy.result = { acted, left: leftCount, problems: checked.problems.length };
  storedInBrowser = await keepSavedCopy(saved.copy);
  traceStep(run.trace, 'undo-copy', storedInBrowser ? 'stored' : 'pane-only');
  if (SELECT_WHEN_DONE) {
    await selectBetween(context, after.items[region.first], after.items[after.lastNow]);
  }

  const base = {
    count: acted,
    total: targets.length,
    authors: targets.map((change) => change.author),
    ownKept,
    outsideKept,
    commentsGone: checked.commentsGone,
    changed: run.touched,
    undoLocalOnly: !storedInBrowser,
    paragraphIndex: region.first,
  };
  if (!acted && !run.touched) forgetSavedCopy(job.docKey, job.rowId);
  return verdictOf(base, { mode, leftCount, ...checked, span: [region.first, after.lastNow] });
}
