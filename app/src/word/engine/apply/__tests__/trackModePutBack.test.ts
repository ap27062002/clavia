import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { ApplyResult } from '../types';

// [LB-844] The edit landed but Word would not take the reader's Track Changes setting back, in the
// apply's batch or in the batch of its own after it. The card still says applied (the edit is in),
// and the run's trace says the setting was not put back, so it is never lost without a word.

const word = vi.hoisted(() => ({ runWordCalls: 0 }));

// Only office.runWord is mocked for real: it always throws, simulating Word never answering the
// retry batch that putTrackModeBackAfterFailure opens on its own.
vi.mock('../../office', () => ({
  isApiSupported: () => true,
  isWordTimeout: () => false,
  runWord: async (batch: (context: unknown) => Promise<unknown>) => {
    word.runWordCalls += 1;
    // call #1 is the apply's own batch (must run normally and return its body);
    // call #2+ is putTrackModeBackAfterFailure's own retry batch, which must fail every time.
    if (word.runWordCalls === 1) {
      return batch({
        document: { changeTrackingMode: 'Off', load: () => undefined },
        sync: () => Promise.resolve(),
      });
    }
    throw Object.assign(new Error('An internal error has occurred.'), { code: 'GeneralException' });
  },
}));

vi.mock('../run/runApply', () => ({
  runApply: (
    run: { state: { trackModeLeft?: boolean } },
    onTrackModeRead?: (mode: string) => void,
  ) => {
    onTrackModeRead?.('Off');
    run.state.trackModeLeft = true;
    const result: ApplyResult = {
      status: 'verified',
      afterWrite: undefined,
      paragraphIndex: 0,
      tracked: true,
    };
    return Promise.resolve(result);
  },
}));

// trackMode.ts itself is NOT mocked: we want the real putTrackModeBackAfterFailure, which is the
// thing under review.
const { applyClause } = await import('../applyClause');

const clause = {
  id: 'c1',
  title: 'Term',
  diffHtml: '',
  clauseText: 'The term is one year.',
  proposedText: 'The term is two years.',
};

describe('a Track Changes setting Word would not take back is in the trace (LB-844)', () => {
  beforeEach(() => {
    word.runWordCalls = 0;
  });

  it('keeps the applied card and records the failed put-back', async () => {
    const outcome = await applyClause({ clause, records: {}, mode: 'tracked' });
    expect(outcome.code).toBe('done');
    expect(outcome.level).toBe('success');
    expect(word.runWordCalls).toBeGreaterThanOrEqual(2);
    expect(outcome.records[clause.id]?.diag ?? '').toMatch(/restore\W+FAILED/);
  });
});
