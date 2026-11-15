import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { ApplyResult } from '../types';

// LB-844: what Word.run does AFTER the apply's body answered must not turn a written clause into
// "Something went wrong in Word. The document is unchanged."

const word = vi.hoisted(() => ({
  /** What the apply body answers, and whether Word.run then rejects. */
  body: { status: 'verified' } as ApplyResult,
  closingFails: false,
  trackModeLeft: false,
  batches: 0,
}));

vi.mock('../../office', () => ({
  isApiSupported: () => true,
  isWordTimeout: () => false,
  runWord: async (batch: (context: unknown) => Promise<unknown>) => {
    word.batches += 1;
    const result = await batch({});
    if (word.closingFails) throw Object.assign(new Error('An internal error has occurred.'), { code: 'GeneralException' });
    return result;
  },
}));

vi.mock('../run/runApply', () => ({
  runApply: (run: { state: { trackModeLeft?: boolean } }, onTrackModeRead?: (mode: string) => void) => {
    onTrackModeRead?.('Off');
    if (word.trackModeLeft) run.state.trackModeLeft = true;
    return Promise.resolve(word.body);
  },
}));

const putBack = vi.hoisted(() => vi.fn(() => Promise.resolve()));
vi.mock('../run/trackMode', () => ({ putTrackModeBackAfterFailure: putBack }));

const { applyClause } = await import('../applyClause');

const clause = {
  id: 'c1',
  title: 'Term',
  diffHtml: '',
  clauseText: 'The term is one year.',
  proposedText: 'The term is two years.',
};

describe('LB-844: applyClause keeps what the write already did', () => {
  beforeEach(() => {
    word.closingFails = false;
    word.trackModeLeft = false;
    word.batches = 0;
    putBack.mockClear();
  });

  it('a write that may have landed is not reported as "unchanged" when Word.run fails closing', async () => {
    word.body = {
      status: 'unsafe',
      afterWrite: true,
      paragraphIndex: 0,
      reason: 'Word rejected the edit: x',
    };
    word.closingFails = true;
    const outcome = await applyClause({ clause, records: {}, mode: 'tracked' });
    expect(outcome.code).toBe('partial');
  });

  it('a genuine failure before any write still reports an error', async () => {
    word.body = { status: 'error', reason: 'Word rejected the edit and nothing was written: x' };
    word.closingFails = true;
    const outcome = await applyClause({ clause, records: {}, mode: 'tracked' });
    expect(outcome.level).toBe('error');
  });

  it('puts the reader’s Track Changes back from its own batch when the apply could not', async () => {
    word.body = { status: 'verified', afterWrite: undefined, paragraphIndex: 0, tracked: true };
    word.trackModeLeft = true;
    const outcome = await applyClause({ clause, records: {}, mode: 'tracked' });
    expect(outcome.code).toBe('done');
    expect(outcome.level).toBe('success');
    expect(putBack).toHaveBeenCalledWith('Off');
  });

  it('leaves the setting alone when the apply put it back itself', async () => {
    word.body = { status: 'verified', paragraphIndex: 0, tracked: true };
    const outcome = await applyClause({ clause, records: {}, mode: 'tracked' });
    expect(outcome.code).toBe('done');
    expect(putBack).not.toHaveBeenCalled();
  });
});
