import { getRememberedAuthor, rememberAuthor } from '../../authorCache';
import { isProbeInsertion, PROBE_CHAR } from '../../probe';
import { debugLog, errorMessage } from '../trace';
import type { AcceptResult, TrackMode } from '../types';

interface ProbeArgs {
  context: Word.RequestContext;
  at: Word.Paragraph;
  docKey: string;
  userTrack: TrackMode;
}

/**
 * Who am I: the name Word stamps on this reader's changes, from a zero-width character typed with
 * Track Changes on, read back and removed. Cached per document, shared with the Apply engine.
 */
export async function whoAmI({
  context,
  at,
  docKey,
  userTrack,
}: ProbeArgs): Promise<{ me: string } | { failed: AcceptResult }> {
  const remembered = getRememberedAuthor(docKey);
  if (remembered) return { me: remembered };
  let me: string | null = null;
  let probe: Word.Range | null = null;
  try {
    context.document.changeTrackingMode = 'TrackAll';
    probe = at.getRange('Start').insertText(PROBE_CHAR, 'Start');
    const probeChanges = probe.getTrackedChanges();
    probeChanges.load('items/type,items/author,items/text');
    await context.sync();
    const mine = probeChanges.items.find((change) => isProbeInsertion(change));
    me = mine ? mine.author : null;
  } catch (error) {
    debugLog('author probe failed:', errorMessage(error));
  }
  probe = await removeProbe(context, probe);
  try {
    context.document.changeTrackingMode = userTrack;
    await context.sync();
  } catch {
    // put back by the outer handler
  }
  if (probe) {
    return {
      failed: {
        status: 'error',
        code: 'error',
        reason: 'the author probe could not be removed from the start of the clause',
      },
    };
  }
  if (!me) {
    return {
      failed: {
        status: 'preflight-failed',
        code: 'no-author',
        reason: 'could not read the current user’s author name',
      },
    };
  }
  rememberAuthor(me, docKey);
  return { me };
}

// one retry: a probe left behind would stay in the document as our own tracked insertion
async function removeProbe(
  context: Word.RequestContext,
  probe: Word.Range | null,
): Promise<Word.Range | null> {
  let left = probe;
  for (let attempt = 0; left && attempt < 2; attempt++) {
    try {
      left.delete();
      // oxlint-disable-next-line no-await-in-loop -- the retry must follow the failed delete
      await context.sync();
      left = null;
    } catch (error) {
      debugLog('author probe cleanup failed:', errorMessage(error));
    }
  }
  return left;
}
