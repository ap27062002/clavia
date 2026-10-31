/// <reference types="office-js" />
import { getRememberedAuthor, rememberAuthor } from '../../authorCache';
import { readDocKey } from '../../office';
import { isProbeInsertion, PROBE_CHAR } from '../../probe';

export type TrackMode = Word.Document['changeTrackingMode'] | null;

// Only the Word members the probe touches: a real `Word.RequestContext` and `Word.Paragraph`
// satisfy these, and so can a plain object in a test.
interface ProbeChange {
  type: unknown;
  text: unknown;
  author: string;
}

interface ProbeRange {
  getTrackedChanges: () => { load: (fields: string) => void; items: ProbeChange[] };
  delete: () => void;
}

export interface ProbeContext {
  document: { changeTrackingMode: NonNullable<TrackMode> };
  sync: () => Promise<unknown>;
}

export interface ProbeParagraph {
  getRange: (location: 'Start') => { insertText: (text: string, location: 'Start') => ProbeRange };
}

/**
 * The author name Word stamps on OUR tracked changes: an invisible zero-width space inserted with
 * tracking on, its author read, then deleted (deleting your own pending insertion leaves nothing).
 * The reader's own Track Changes setting goes back on the way out: a refusal later in the apply
 * would otherwise leave the document recording every keystroke.
 */
export async function whoAmI(
  context: ProbeContext,
  first: ProbeParagraph,
  userTrackMode: TrackMode,
): Promise<string | null> {
  const docKey = readDocKey();
  const remembered = getRememberedAuthor(docKey);
  if (remembered) return remembered;
  let probe: ProbeRange | null = null;
  try {
    context.document.changeTrackingMode = 'TrackAll';
    probe = first.getRange('Start').insertText(PROBE_CHAR, 'Start');
    const changes = probe.getTrackedChanges();
    changes.load('items/type,items/text,items/author');
    await context.sync();
    // our own zero-width insertion only: a pending counterparty change here is listed alongside it
    const mine = changes.items.find((change) => isProbeInsertion(change));
    const me = mine ? mine.author : null;
    if (me) rememberAuthor(me, docKey);
    return me;
  } finally {
    if (probe) {
      probe.delete();
      await context.sync();
    }
    if (userTrackMode !== null) {
      context.document.changeTrackingMode = userTrackMode;
      await context.sync();
    }
  }
}
