import { describe, expect, it } from 'vitest';
import { TYPICAL_RUN_MS, estimateDone } from '../estimateProgress';

// The progress line's "N of total" is an estimate from the clock: the analysis reports nothing
// until it is done.
describe('estimateDone', () => {
  it('counts up evenly over a typical run', () => {
    expect(estimateDone(0, 20)).toBe(0);
    expect(estimateDone(TYPICAL_RUN_MS / 4, 20)).toBe(5);
    expect(estimateDone(TYPICAL_RUN_MS / 2, 20)).toBe(10);
  });

  it('stops one short of the total until the real answer arrives', () => {
    expect(estimateDone(TYPICAL_RUN_MS, 20)).toBe(19);
    expect(estimateDone(TYPICAL_RUN_MS * 3, 20)).toBe(19);
  });

  it('shows nothing done for an empty or one-clause playbook, or a clock that went back', () => {
    expect(estimateDone(TYPICAL_RUN_MS, 0)).toBe(0);
    expect(estimateDone(TYPICAL_RUN_MS, 1)).toBe(0);
    expect(estimateDone(-5000, 20)).toBe(0);
  });
});
