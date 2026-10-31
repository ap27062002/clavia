import { describe, expect, it, vi } from 'vitest';
/// <reference types="office-js" />
import { isProbeInsertion, PROBE_CHAR } from '../../probe';
import type { ProbeContext, ProbeParagraph } from '../word/authorProbe';

type TrackSetting = Word.Document['changeTrackingMode'];

interface Change {
  type: string;
  text: string;
  author: string;
}

/** Word as the probe reads it: the changes it answers, and the setting it was left in. */
function fakeWord(changes: Change[], userTrack: TrackSetting, onInsert?: () => void) {
  const inserted: string[] = [];
  let deleted = 0;
  const context: ProbeContext = {
    document: { changeTrackingMode: userTrack },
    sync: () => Promise.resolve(),
  };
  const paragraph: ProbeParagraph = {
    getRange: () => ({
      insertText: (text: string) => {
        onInsert?.();
        inserted.push(text);
        return {
          getTrackedChanges: () => ({ load: () => undefined, items: changes }),
          delete: () => {
            deleted++;
          },
        };
      },
    }),
  };
  return { context, paragraph, inserted, deletedCount: () => deleted };
}

// the cache is module state shared with the other engines, so each case gets a fresh copy
async function loadProbe() {
  vi.resetModules();
  const probe = await import('../word/authorProbe');
  return probe.whoAmI;
}

const MINE: Change = { type: 'Added', text: PROBE_CHAR, author: 'A. Attorney' };
const THEIRS: Change = { type: 'Added', text: 'and in perpetuity', author: 'Counterparty' };

describe('isProbeInsertion', () => {
  it('is our zero-width insertion only', () => {
    expect(isProbeInsertion(MINE)).toBe(true);
    expect(isProbeInsertion(THEIRS)).toBe(false);
    expect(isProbeInsertion({ type: 'Deleted', text: PROBE_CHAR })).toBe(false);
    expect(isProbeInsertion(undefined)).toBe(false);
  });
});

describe('the apply engine author probe', () => {
  it('reads OUR insertion, not the counterparty change listed before it', async () => {
    const whoAmI = await loadProbe();
    const word = fakeWord([THEIRS, MINE], 'Off');
    await expect(whoAmI(word.context, word.paragraph, 'Off')).resolves.toBe('A. Attorney');
  });

  it('answers nothing rather than a name when our own insertion is not in the list', async () => {
    const whoAmI = await loadProbe();
    const word = fakeWord([THEIRS], 'Off');
    await expect(whoAmI(word.context, word.paragraph, 'Off')).resolves.toBeNull();
  });

  it("puts the reader's Track Changes setting back, so a later refusal cannot leave it on", async () => {
    const whoAmI = await loadProbe();
    const word = fakeWord([MINE], 'Off');
    await whoAmI(word.context, word.paragraph, 'Off');
    expect(word.inserted).toEqual([PROBE_CHAR]);
    expect(word.deletedCount()).toBe(1);
    expect(word.context.document.changeTrackingMode).toBe('Off');
  });

  it('puts it back even when Word refuses the probe insertion', async () => {
    const whoAmI = await loadProbe();
    const word = fakeWord([MINE], 'TrackMineOnly', () => {
      throw new Error('AccessDenied');
    });
    await expect(whoAmI(word.context, word.paragraph, 'TrackMineOnly')).rejects.toThrow(
      'AccessDenied',
    );
    expect(word.context.document.changeTrackingMode).toBe('TrackMineOnly');
  });

  it('leaves the setting alone when it could not be read', async () => {
    const whoAmI = await loadProbe();
    const word = fakeWord([MINE], 'Off');
    await whoAmI(word.context, word.paragraph, null);
    expect(word.context.document.changeTrackingMode).toBe('TrackAll');
  });
});
