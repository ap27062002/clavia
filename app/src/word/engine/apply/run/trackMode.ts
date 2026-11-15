/// <reference types="office-js" />
import { runWord } from '../../office';

type TrackSetting = Word.Document['changeTrackingMode'];

/** Only the members these two touch, so a `RunContext` fits and so does a plain object. */
export interface TrackTarget {
  context: {
    document: { changeTrackingMode: TrackSetting; load: (fields: string) => void };
    sync: () => Promise<unknown>;
  };
  userTrackMode: TrackSetting | null;
}

/**
 * The reader's own Track Changes setting, read before anything in the run switches it. A read
 * that fails is tried once more (LB-618): without the setting, the run cannot put it back.
 */
export async function readUserTrackMode(run: TrackTarget) {
  for (let tries = 0; tries < 2; tries++) {
    try {
      run.context.document.load('changeTrackingMode');
      await run.context.sync();
      return run.context.document.changeTrackingMode;
    } catch {
      // try again
    }
  }
  return null;
}

/**
 * [LB-618] After a batch that failed or never answered: puts the reader's setting back from a
 * batch of its own, if it was read and the document no longer has it. Never throws: false when
 * Word would not take it back (LB-844), so the run's trace says so.
 */
export async function putTrackModeBackAfterFailure(userTrackMode: TrackSetting | null): Promise<boolean> {
  if (userTrackMode === null) return true;
  try {
    await runWord(async (context) => {
      context.document.load('changeTrackingMode');
      await context.sync();
      if (context.document.changeTrackingMode === userTrackMode) return;
      context.document.changeTrackingMode = userTrackMode;
      await context.sync();
    });
    return true;
  } catch {
    // best effort: Word is not answering
    return false;
  }
}

/**
 * Puts the reader's Track Changes setting back, whichever mode the apply wrote in: the engine's
 * job is to leave redlines in the document, not to leave the document recording every later
 * keystroke. Does nothing when the setting could not be read.
 */
export async function restoreUserTrackMode(run: TrackTarget) {
  if (run.userTrackMode === null) return;
  run.context.document.changeTrackingMode = run.userTrackMode;
  await run.context.sync();
}
