/// <reference types="office-js" />
import { getRememberedAuthor, rememberAuthor } from '../authorCache';
import { readDocKey } from '../office';
import { isProbeInsertion, PROBE_CHAR } from '../probe';
import { sessionStartOnWordClock } from './collect';
import type { Trace } from './trace';
import { debugLog, errorText, traceStep } from './trace';

type TrackMode = Word.Document['changeTrackingMode'];

/**
 * [P3] The probes switch Track Changes on; this is what to put back afterwards. A read that fails
 * is tried once more (LB-618).
 */
export async function readTrackMode(context: Word.RequestContext): Promise<TrackMode | null> {
  for (let tries = 0; tries < 2; tries++) {
    try {
      context.document.load('changeTrackingMode');
      await context.sync();
      return context.document.changeTrackingMode;
    } catch {
      // try again
    }
  }
  return null;
}

export async function restoreTrackMode(context: Word.RequestContext, userMode: TrackMode | null) {
  if (userMode && context.document.changeTrackingMode !== userMode) {
    context.document.changeTrackingMode = userMode;
    await context.sync();
  }
}

/**
 * [P7] An undo with nothing to undo must not write to the document: each probe inserts and deletes
 * a zero-width character, which dirties the file and fills Word's own undo stack.
 */
export async function hasPendingChanges(
  context: Word.RequestContext,
  paragraphs: Word.Paragraph[],
) {
  const lists = paragraphs.map((para) => {
    const changes = para.getTrackedChanges();
    changes.load('items/type');
    return changes;
  });
  await context.sync();
  return lists.some((changes) => changes.items.length > 0);
}

/**
 * A tracked zero-width insertion at the clause start, loaded, read, and always deleted again. Only
 * OUR insertion is read: a pending counterparty change at the clause start is listed alongside it.
 */
async function withProbe<TValue>(
  context: Word.RequestContext,
  paragraph: Word.Paragraph,
  read: (change: Word.TrackedChange | undefined) => TValue,
  load: 'items/author' | 'items/date',
): Promise<TValue> {
  let probe: Word.Range | undefined;
  try {
    context.document.changeTrackingMode = 'TrackAll';
    probe = paragraph.getRange('Start').insertText(PROBE_CHAR, 'Start');
    const changes = probe.getTrackedChanges();
    changes.load(`items/type,items/text,${load}`);
    await context.sync();
    return read(changes.items.find((change) => isProbeInsertion(change)));
  } finally {
    if (probe) await deleteProbe(context, probe);
  }
}

async function deleteProbe(context: Word.RequestContext, probe: Word.Range) {
  try {
    probe.delete();
    await context.sync();
  } catch {
    // nothing to clean
  }
}

/** STEP 7: the author name Word stamps on our redlines; the counterparty's are never touched. */
export async function probeAuthor(
  context: Word.RequestContext,
  paragraph: Word.Paragraph,
  hasPending: boolean,
  trace: Trace,
) {
  const docKey = readDocKey();
  let me: string | null = getRememberedAuthor(docKey) ?? null;
  if (!me && hasPending) {
    try {
      me = await withProbe(context, paragraph, (change) => change?.author || null, 'items/author');
      if (me) rememberAuthor(me, docKey);
    } catch {
      me = null;
    }
  }
  traceStep(trace, 'me', me || '(unknown)');
  return me;
}

/**
 * [P8] When this pane session started, on WORD's clock: nothing written before the pane opened can
 * be the apply's work. Word's revision times need not agree with the browser's, so Word is asked.
 */
export async function probeSessionStart(
  context: Word.RequestContext,
  paragraph: Word.Paragraph,
  hasPending: boolean,
  trace: Trace,
): Promise<number | null> {
  let sessionStart: number | null = null;
  try {
    const perf = typeof window === 'undefined' ? undefined : window.performance;
    const origin = perf?.timeOrigin || perf?.timing?.navigationStart;
    if (origin && hasPending) {
      const wordNow = await withProbe(
        context,
        paragraph,
        (change) => toTime(change?.date),
        'items/date',
      );
      if (!Number.isNaN(wordNow)) {
        sessionStart = sessionStartOnWordClock(origin, wordNow, Date.now());
      }
    }
  } catch (error) {
    sessionStart = null;
    debugLog('clock probe unavailable:', errorText(error));
  }
  traceStep(
    trace,
    'session',
    sessionStart === null ? 'unknown' : new Date(sessionStart).toISOString(),
  );
  return sessionStart;
}

export function toTime(date: Date | string | undefined | null): number {
  try {
    return date ? new Date(date).getTime() : NaN;
  } catch {
    return NaN;
  }
}

/** A change's date as a time; reading the property itself may throw on a build without dates. */
export function changeTime(change: { date?: Date | string | null }): number {
  try {
    return toTime(change.date);
  } catch {
    return NaN;
  }
}
