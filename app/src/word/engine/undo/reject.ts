/// <reference types="office-js" />
import type { Collected, TimeWindow } from './collect';
import { changeTime } from './probes';
import type { Trace } from './trace';
import { debugLog, errorText, traceStep } from './trace';

// Only the Word members this pass touches: the real proxies and paragraphs satisfy them, and so
// does a plain object in a test.
interface RejectableChange {
  type: unknown;
  author: unknown;
  date?: Date | string | null;
  getRange: () => { delete: () => void };
}

interface RejectParagraph {
  getTrackedChanges: () => { load: (fields: string) => void; items: RejectableChange[] };
}

export interface RejectArgs {
  context: { sync: () => Promise<unknown> };
  paragraphs: RejectParagraph[];
  proxies: { reject: () => void }[];
  collected: Collected;
}

/** What the reject pass managed; `stopped` is Word's refusal, with the earlier rejects kept. */
export interface RejectOutcome {
  rejected: number;
  stopped?: string;
}

/**
 * STEP 9: reject the apply's redlines. A refusal stops the pass and is reported WITH the rejects
 * that already landed -- counting them as zero left the row saying "Applied" over a clause whose
 * redlines were gone, and no later undo could clear it.
 */
export async function rejectOurs(
  args: RejectArgs,
  me: string | null,
  hasDate: boolean,
  trace: Trace,
): Promise<RejectOutcome> {
  const { context, proxies, collected } = args;
  // [P15] format-only changes first: Word on the web will not reject an insertion that still
  // carries its own tracked format change
  for (const position of collected.formatOurs) {
    try {
      proxies[position].reject();
      // eslint-disable-next-line no-await-in-loop -- one reject per sync, see [P12]
      await context.sync();
    } catch (error) {
      traceStep(trace, 'fmtRejErr', errorText(error).slice(0, 60));
    }
  }
  // [P12] ONE redline per sync, last-to-first: rejecting them in one batch on Word on the web also
  // removed plain text next to the redlines, with no tracked change left
  let rejected = 0;
  for (const position of [...collected.ours].reverse()) {
    try {
      proxies[position].reject();
      // eslint-disable-next-line no-await-in-loop -- one reject per sync, see [P12]
      await context.sync();
    } catch (error) {
      traceStep(trace, 'rejectErr', errorText(error).slice(0, 60));
      return { rejected, stopped: errorText(error) };
    }
    rejected++;
  }
  // the leftover sweep is housekeeping: its own failure must not turn a finished undo into an error
  try {
    if (collected.runWindow && hasDate) await removeLeftovers(args, collected.runWindow, me, trace);
  } catch (error) {
    debugLog('leftover sweep skipped:', errorText(error));
    traceStep(trace, 'leftoverErr', errorText(error).slice(0, 60));
  }
  return { rejected };
}

// [P15] an insertion of mine from this run that survived its reject is removed outright; never
// anyone else's (LB-889)
async function removeLeftovers(
  args: RejectArgs,
  runWindow: TimeWindow,
  me: string | null,
  trace: Trace,
) {
  const { context, paragraphs } = args;
  const lists = paragraphs.map((para) => {
    const changes = para.getTrackedChanges();
    changes.load('items/type,items/author,items/date');
    return changes;
  });
  await context.sync();
  const left = lists
    .flatMap((list) => list.items)
    .filter((change) => isLeftover(change, runWindow, me));
  if (!left.length) return;
  traceStep(trace, 'leftover', left.length);
  for (const change of left) {
    try {
      change.getRange().delete();
      // eslint-disable-next-line no-await-in-loop -- each removal is guarded on its own
      await context.sync();
    } catch (error) {
      debugLog('leftover removal failed:', errorText(error));
    }
  }
}

function isLeftover(change: RejectableChange, runWindow: TimeWindow, me: string | null): boolean {
  if (!/^added$/i.test(String(change.type || ''))) return false;
  // [LB-889] only an insertion this user is known to have made: with no name for this user, or a
  // change by anyone else (a compared document's own difference, a colleague typing meanwhile),
  // the sweep would delete outright words that are not ours, and nothing could bring them back
  if (!me || change.author !== me) return false;
  const when = changeTime(change);
  return !Number.isNaN(when) && when >= runWindow.t0 && when <= runWindow.t1;
}
