import { describe, expect, it } from 'vitest';
import type { ApplyTrace } from '../applyTrace';
import { needsPriorReview, settleUndo } from '../settle';

const traceOf = (overrides: Partial<ApplyTrace> = {}): ApplyTrace => ({
  editsWritten: 2,
  acceptedGone: 0,
  priorStatus: 'verified',
  priorUnclean: false,
  untracked: false,
  ...overrides,
});

describe('settleUndo', () => {
  it('an untracked apply has no redlines to take back, and the row keeps saying Applied', () => {
    const settled = settleUndo({
      applyTrace: traceOf({ untracked: true }),
      oursFound: 0,
      rejected: 0,
      removed: 1,
    });
    expect(settled).toMatchObject({ status: 'untracked', rejected: 0, removed: 1 });
  });

  it('removing only the comment never clears a clause whose redlines are still there', () => {
    const settled = settleUndo({
      applyTrace: traceOf(),
      oursFound: 0,
      rejected: 0,
      removed: 1,
    });
    expect(settled).toMatchObject({ status: 'comment-only', removed: 1 });
  });

  it('a comment-only apply (no edits of its own) is fully undone by removing it', () => {
    const settled = settleUndo({
      applyTrace: traceOf({ editsWritten: 0 }),
      oursFound: 0,
      rejected: 0,
      removed: 1,
    });
    expect(settled).toBeUndefined();
  });

  it('nothing found and nothing removed is "nothing", asking for a review when edits are missing', () => {
    expect(
      settleUndo({ applyTrace: traceOf(), oursFound: 0, rejected: 0, removed: 0 }),
    ).toMatchObject({ status: 'nothing', review: true });
    expect(
      settleUndo({
        applyTrace: traceOf({ editsWritten: 0 }),
        oursFound: 0,
        rejected: 0,
        removed: 0,
      }),
    ).toMatchObject({ status: 'nothing', review: false });
  });

  it('a reject that landed is left to the read-back', () => {
    expect(
      settleUndo({ applyTrace: traceOf(), oursFound: 2, rejected: 2, removed: 0 }),
    ).toBeUndefined();
  });
});

describe('needsPriorReview', () => {
  it('asks for one when fewer redlines were found than the apply wrote, or it ended unclean', () => {
    const args = { oursFound: 2, rejected: 2, removed: 0 };
    expect(needsPriorReview({ ...args, applyTrace: traceOf() })).toBe(false);
    expect(needsPriorReview({ ...args, applyTrace: traceOf({ editsWritten: 3 }) })).toBe(true);
    expect(needsPriorReview({ ...args, applyTrace: traceOf({ priorUnclean: true }) })).toBe(true);
  });
});
