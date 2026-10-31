import { describe, expect, it } from 'vitest';
import { checkReadBack, verdictOf } from '../pure/readBackCheck';
import { insertionAt, paraOf } from './helpers/fixtures';

describe('checkReadBack', () => {
  const clauseText = 'Pay within thirty days now';
  const before = [paraOf(0, 'Heading'), paraOf(1, clauseText), paraOf(2, 'Next clause')];
  const insertion = insertionAt(1, clauseText, ' now');
  const args = {
    before,
    region: { first: 1, last: 1, anchor: 1, hit: 5, coverage: 1 },
    delta: 0,
    affected: [1],
    changes: [insertion],
    isTarget: () => true,
    asBlock: false,
    keepSize: 0,
    lostCount: 0,
  };

  it('passes a clause that reads as expected with nothing around it changed', () => {
    const afterTexts = ['Heading', 'Pay within thirty days', 'Next clause'];
    const checked = checkReadBack({
      ...args,
      mode: 'reject',
      afterTexts,
      afterCurrent: ['Pay within thirty days'],
    });
    expect(checked).toEqual({ problems: [], checked: 1, unverifiable: 0 });
  });

  it('flags a change outside the clause, a paragraph that reads wrong, and kept changes that went', () => {
    const afterTexts = ['Heading edited', clauseText, 'Next clause'];
    const checked = checkReadBack({
      ...args,
      mode: 'reject',
      lostCount: 1,
      afterTexts,
      afterCurrent: [clauseText],
    });
    expect(checked.problems).toEqual([
      '1 change that this clause does not own stopped being pending',
      'paragraph 1 (before the clause) changed',
      'paragraph 2 does not read as expected',
    ]);
  });

  it('compares a clause whose paragraphs were merged as a whole, loosely when other changes stay', () => {
    const merged = {
      ...args,
      asBlock: true,
      afterTexts: ['Heading', 'x', 'Next clause'],
      afterCurrent: ['x'],
    };
    expect(checkReadBack({ ...merged, mode: 'accept' }).problems).toEqual([
      'the clause does not read as expected',
    ]);
    expect(checkReadBack({ ...merged, mode: 'reject', keepSize: 1 })).toEqual({
      problems: [],
      checked: 0,
      unverifiable: 1,
    });
  });
});

describe('verdictOf', () => {
  const base = { count: 2, total: 2, changed: true };
  const clean = {
    mode: 'accept' as const,
    leftCount: 0,
    problems: [],
    unverifiable: 0,
    span: [3, 4] as [number, number],
  };

  it('is done and verified when every target was acted on and read back', () => {
    expect(verdictOf(base, clean)).toMatchObject({
      code: 'done',
      status: 'verified',
      reason: 'accepted 2 change(s) in paragraphs 4-5',
    });
    expect(verdictOf(base, { ...clean, unverifiable: 1 }).status).toBe('applied');
  });

  it('ranks nothing acted, then still pending, then a read-back mismatch', () => {
    expect(
      verdictOf({ ...base, count: 0, changed: false }, { ...clean, leftCount: 2 }),
    ).toMatchObject({ code: 'error', changed: false });
    expect(verdictOf({ ...base, count: 1 }, { ...clean, leftCount: 1, problems: ['x'] }).code).toBe(
      'partial',
    );
    expect(verdictOf(base, { ...clean, problems: ['a', 'b'] })).toMatchObject({
      code: 'mismatch',
      reason: 'a; b',
    });
  });
});
