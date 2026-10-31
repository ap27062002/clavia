import { pendingDiff } from '../pure/clauseWindow';
import { debugLog, errorMessage, traceStep } from '../trace';
import type { ActMode, ChangeEntry, Region, RunState, TrackMode } from '../types';
import { changeKeyOf } from './wordReads';

interface ActArgs {
  context: Word.RequestContext;
  mode: ActMode;
  targets: ChangeEntry[];
  keep: Map<string, number>;
  region: Region;
  paraCount: number;
  run: RunState;
  userTrack: TrackMode;
}

export type Pending = Awaited<ReturnType<typeof recount>>;

/**
 * STEP 10: one change per sync, last to first. When rejecting, format changes go first: Word on
 * the web will not reject an insertion that carries its own format change.
 */
export async function actOnChanges(args: ActArgs) {
  const { context, mode, targets, run } = args;
  const sorted = targets
    .slice()
    .sort((left, right) => right.para - left.para || right.off - left.off);
  const queue =
    mode === 'reject'
      ? sorted.filter((change) => change.isFmt).concat(sorted.filter((change) => !change.isFmt))
      : sorted;
  const act = async (change: ChangeEntry) => {
    try {
      if (mode === 'accept') change.tc.accept();
      else change.tc.reject();
      await context.sync();
      run.touched = true;
      return true;
    } catch (error) {
      debugLog('could not', mode, change.type, ':', errorMessage(error));
      return false;
    }
  };
  let done = 0;
  for (const change of queue) {
    // oxlint-disable-next-line no-await-in-loop -- one change per sync, so one refusal never sinks the rest
    if (await act(change)) done++;
  }
  traceStep(run.trace, 'acted', { done, of: queue.length });
  let after = await recount(args);
  if (!after.left.size) return after;
  // a target still pending gets one more try through ITS OWN change object, never by matching
  // text, so no other change can be hit
  for (const change of queue.filter((entry) => after.left.has(entry.key))) {
    // oxlint-disable-next-line no-await-in-loop -- one change per sync
    await act(change);
  }
  after = await recount(args);
  if (!after.left.size || mode !== 'reject') return after;
  const stuck = queue.filter((change) => change.isIns && after.left.has(change.key));
  if (!stuck.length) return after;
  await removeStuckInsertions(args, stuck);
  return recount(args);
}

// last resort for a stuck insertion when rejecting: remove it directly, untracked
async function removeStuckInsertions({ context, run, userTrack }: ActArgs, stuck: ChangeEntry[]) {
  try {
    context.document.changeTrackingMode = 'Off';
    stuck.forEach((change) => {
      try {
        change.tc.getRange().delete();
      } catch {
        // gone already
      }
    });
    await context.sync();
    run.touched = true;
    traceStep(run.trace, 'stuck-removed', stuck.length);
  } catch (error) {
    debugLog('could not remove a stuck insertion:', errorMessage(error));
  } finally {
    try {
      context.document.changeTrackingMode = userTrack;
      await context.sync();
    } catch {
      // best effort
    }
  }
}

/** What is still pending in the clause paragraphs, per key, against what must stay. */
async function recount({ context, keep, region, paraCount }: ActArgs) {
  const paragraphs = context.document.body.paragraphs;
  paragraphs.load('items/text');
  await context.sync();
  const delta = paragraphs.items.length - paraCount;
  const lastNow = Math.min(region.last + delta, paragraphs.items.length - 1);
  const lists: Word.TrackedChangeCollection[] = [];
  for (let index = region.first; index <= lastNow; index++) {
    const changes = paragraphs.items[index].getTrackedChanges();
    changes.load('items/type,items/author,items/date,items/text');
    lists.push(changes);
  }
  await context.sync();
  const now = new Map<string, number>();
  for (const change of lists.flatMap((list) => list.items)) {
    const key = changeKeyOf(change);
    now.set(key, (now.get(key) ?? 0) + 1);
  }
  return { items: paragraphs.items, delta, lastNow, lists, ...pendingDiff(now, keep) };
}
