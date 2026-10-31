import { describe, expect, it } from 'vitest';
/// <reference types="office-js" />
import { readUserTrackMode, restoreUserTrackMode, type TrackTarget } from '../run/trackMode';

type TrackSetting = Word.Document['changeTrackingMode'];

function fakeRun(current: TrackSetting, userTrackMode: TrackSetting | null): TrackTarget {
  return {
    context: {
      document: { changeTrackingMode: current, load: () => undefined },
      sync: () => Promise.resolve(),
    },
    userTrackMode,
  };
}

describe('the apply engine and the reader’s Track Changes setting', () => {
  it('reads it, and answers null when Word will not say', async () => {
    const run = fakeRun('TrackMineOnly', null);
    await expect(readUserTrackMode(run)).resolves.toBe('TrackMineOnly');
    const broken: TrackTarget = {
      ...run,
      context: {
        document: run.context.document,
        sync: () => Promise.reject(new Error('GeneralException')),
      },
    };
    await expect(readUserTrackMode(broken)).resolves.toBeNull();
  });

  it('puts it back after a TRACKED apply too: the redlines stay, the setting is the reader’s', async () => {
    const run = fakeRun('TrackAll', 'Off');
    await restoreUserTrackMode(run);
    expect(run.context.document.changeTrackingMode).toBe('Off');
  });

  it('puts it back after an untracked apply', async () => {
    const run = fakeRun('Off', 'TrackAll');
    await restoreUserTrackMode(run);
    expect(run.context.document.changeTrackingMode).toBe('TrackAll');
  });

  it('leaves the document as the write left it when the setting was never read', async () => {
    const run = fakeRun('TrackAll', null);
    await restoreUserTrackMode(run);
    expect(run.context.document.changeTrackingMode).toBe('TrackAll');
  });
});
