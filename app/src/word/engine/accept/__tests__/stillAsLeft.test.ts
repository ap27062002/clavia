import { describe, expect, it } from 'vitest';
import { expectedText } from '../pure/readBackCheck';
import { extraEmptyParagraphs, findShift, judgeRestored } from '../pure/stillAsLeft';
import type { SavedPara } from '../types';
import { insertionAt } from './helpers/fixtures';

const view = (display: string) => ({ display, current: display, original: display });
const after = (display: string) => ({ display, current: display, original: display, changes: [] });

describe('findShift', () => {
  const expected = [{ i: 1, after: after('Clause text as accepted.') }];

  it('finds the paragraphs where Accept left them, or where they moved with their neighbours', () => {
    const doc = ['Heading', 'Clause text as accepted.', 'Next'].map(view);
    expect(findShift({ paras: doc, expected, mode: 'accept' })).toBe(0);
    const moved = ['New first', 'Heading', 'Clause text as accepted.', 'Next'].map(view);
    const ctx = { first: 1, last: 1, before: 'Heading', after: 'Next' };
    expect(findShift({ paras: moved, expected, mode: 'accept', ctx })).toBe(1);
    expect(
      findShift({ paras: moved, expected, mode: 'accept', ctx: { ...ctx, before: 'Other' } }),
    ).toBeNull();
  });

  it('refuses when the clause was edited after Accept', () => {
    const doc = ['Heading', 'Clause text edited later.', 'Next'].map(view);
    expect(findShift({ paras: doc, expected, mode: 'accept' })).toBeNull();
  });

  it('without an after-state compares the view acting never changes', () => {
    const partWay = [{ i: 0, after: null, current: 'Now reads', original: 'Was read' }];
    const doc = [{ display: 'Was read Now reads', current: 'Now reads', original: 'Was read' }];
    expect(findShift({ paras: doc, expected: partWay, mode: 'accept' })).toBe(0);
    expect(
      findShift({ paras: doc, expected: [{ ...partWay[0], original: 'Other' }], mode: 'reject' }),
    ).toBeNull();
  });
});

describe('extraEmptyParagraphs', () => {
  it('finds exactly the surplus of empty paragraphs Word added, never the one to keep', () => {
    expect(extraEmptyParagraphs(['a', '', 'b', ''], { from: 1, to: 1 }, 1, -1)).toEqual([1]);
    expect(extraEmptyParagraphs(['a', '', 'b', ''], { from: 1, to: 1 }, 1, 1)).toBeNull();
    expect(extraEmptyParagraphs(['a', '', 'b', ''], { from: 1, to: 1 }, 2, -1)).toEqual([1, 3]);
  });
});

describe('judgeRestored', () => {
  const saved: SavedPara = {
    i: 0,
    ox: '',
    display: 'Pay within thirty days',
    current: 'Pay within thirty days',
    original: 'Pay within sixty days',
    changes: ['Added|Ann|thirty', 'Deleted|Ann|sixty'],
    comments: ['check this'],
    list: '4.1',
    after: null,
  };
  const read = {
    text: saved.display,
    current: saved.current,
    original: saved.original,
    changes: saved.changes,
    comments: ['check this'],
    listString: '4.1',
  };

  it('passes a paragraph that came back exactly', () => {
    expect(judgeRestored(read, saved)).toEqual({
      wording: true,
      author: true,
      issues: [],
      commentsChecked: true,
    });
  });

  it('tells changes put back under another name from changes Word merely regrouped', () => {
    expect(
      judgeRestored({ ...read, changes: ['Added|Me|thirty', 'Deleted|Me|sixty'] }, saved).author,
    ).toBe(false);
    expect(
      judgeRestored(
        { ...read, changes: ['Added|Ann|thirty', 'Deleted|Ann|sixty', 'Added|Ann|x'] },
        saved,
      ).issues,
    ).toEqual(['Word grouped its tracked changes differently (same wording)']);
  });

  it('reports lost comments and changed numbering as issues, wrong wording as a failure', () => {
    const judged = judgeRestored({ ...read, comments: [], listString: '4.2' }, saved);
    expect(judged.issues).toEqual([
      '1 comment could not be brought back',
      'its numbering changed ("4.1" is now "4.2")',
    ]);
    expect(judgeRestored({ ...read, original: 'Pay within ninety days' }, saved).wording).toBe(
      false,
    );
  });
});

describe('expectedText', () => {
  const display = 'Pay within sixtythirty days';
  const deletion = {
    ...insertionAt(0, display, 'sixty'),
    type: 'Deleted',
    isIns: false,
    isDel: true,
  };
  const insertion = insertionAt(0, display, 'thirty');

  it('drops an accepted deletion and keeps the insertion', () => {
    expect(expectedText(display, [insertion, deletion], () => true, 'accept')).toEqual({
      shown: 'Pay within thirty days',
      current: 'Pay within thirty days',
    });
  });

  it('brings back a rejected deletion and drops the insertion', () => {
    expect(expectedText(display, [insertion, deletion], () => true, 'reject')).toEqual({
      shown: 'Pay within sixty days',
      current: 'Pay within sixty days',
    });
  });

  it('cannot place a change whose text is not where Word said', () => {
    expect(expectedText(display, [{ ...insertion, off: 0 }], () => true, 'accept')).toBeNull();
  });
});
