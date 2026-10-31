/// <reference types="office-js" />

type TrackSetting = Word.Document['changeTrackingMode'];

/** Only the members these two touch, so a `RunContext` fits and so does a plain object. */
export interface TrackTarget {
  context: {
    document: { changeTrackingMode: TrackSetting; load: (fields: string) => void };
    sync: () => Promise<unknown>;
  };
  userTrackMode: TrackSetting | null;
}

/** The reader's own Track Changes setting, read before anything in the run switches it. */
export async function readUserTrackMode(run: TrackTarget) {
  try {
    run.context.document.load('changeTrackingMode');
    await run.context.sync();
    return run.context.document.changeTrackingMode;
  } catch {
    return null;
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
