import { describe, expect, it } from 'vitest';
import {
  clauseWords,
  findRival,
  growRegion,
  isTooWeak,
  pickTwin,
  rankCandidates,
} from '../pure/locateClause';
import { parasOf } from './helpers/fixtures';

const BODY =
  'This Agreement may not be assigned by either party without the written consent of the other.';

describe('clauseWords', () => {
  it('splits a word the analysis glued together when the document has the parts side by side', () => {
    const paras = parasOf(['ASSIGNMENT', BODY]);
    expect(clauseWords('ASSIGNMENTThis Agreement may not be assigned', paras)).toEqual([
      'assignment',
      'this',
      'agreement',
      'may',
      'not',
      'be',
      'assigned',
    ]);
  });

  it('keeps the glued word when the parts never stand next to each other', () => {
    const paras = parasOf(['This party', 'ASSIGNMENT']);
    expect(clauseWords('ASSIGNMENTThis party', paras)).toEqual(['assignmentthis', 'party']);
  });

  it('never splits a word the document already has, nor one shorter than 4 letters', () => {
    const paras = parasOf(['in to into']);
    expect(clauseWords('into', paras)).toEqual(['into']);
    expect(clauseWords('onto', parasOf(['on to']))).toEqual(['on', 'to']);
    expect(clauseWords('ont', parasOf(['on t']))).toEqual(['ont']);
  });
});

describe('locating the clause', () => {
  const paras = parasOf([
    'ASSIGNMENT',
    BODY,
    '',
    'Notices shall be sent by email to the addresses above.',
  ]);
  const clause = clauseWords(`ASSIGNMENTThis ${BODY.slice(5)}`, paras);

  it('anchors on the best paragraph and grows over the heading that continues the clause', () => {
    const candidates = rankCandidates(clause, paras);
    expect(candidates[0]).toMatchObject({ index: 1, hit: clause.length - 1 });
    expect(isTooWeak(candidates[0], clause)).toBe(false);
    const region = growRegion(paras, clause, candidates[0]);
    expect(region).toMatchObject({ first: 0, last: 1, anchor: 1, coverage: 1 });
  });

  it('does not grow over a neighbour that adds nothing to the clause', () => {
    const region = growRegion(paras, clause, rankCandidates(clause, paras)[0]);
    expect(region.last).toBe(1);
  });

  it('calls a match of fewer than 5 words (or 30% of a short clause) too weak', () => {
    expect(isTooWeak(undefined, clause)).toBe(true);
    expect(isTooWeak({ index: 0, hit: 4, fit: 1 }, clause)).toBe(true);
    expect(isTooWeak({ index: 0, hit: 2, fit: 1 }, ['a', 'b', 'c', 'd', 'e'])).toBe(false);
  });

  it('finds a second copy of the wording and settles it by the cursor, then by pending changes', () => {
    const twins = parasOf([BODY, 'Unrelated text here.', BODY]);
    const words = clauseWords(BODY, twins);
    const candidates = rankCandidates(words, twins);
    const region = growRegion(twins, words, candidates[0]);
    expect(findRival(candidates, region, candidates[0])?.index).toBe(2);
    expect(pickTwin([false, true], [true, false])).toEqual({ pick: 1, why: 'cursor' });
    expect(pickTwin([false, false], [false, true])).toEqual({ pick: 1, why: 'pending-changes' });
    expect(pickTwin([true, true], [true, true]).pick).toBe(-1);
  });
});
