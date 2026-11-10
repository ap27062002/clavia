import { describe, expect, it } from 'vitest';
import type { ReviewedClause } from '../../types';
import { getPositionCounts, getRiskSegments } from '../positionCounts';

const clause = (id: string, position: ReviewedClause['position']): ReviewedClause => ({
  id,
  title: id,
  position,
});

describe('getPositionCounts', () => {
  it('counts each scored position and ignores the uncovered ones', () => {
    const counts = getPositionCounts([
      clause('a', 'unacceptable'),
      clause('b', 'fallback'),
      clause('c', 'fallback'),
      clause('d', 'preferred'),
      clause('e', 'none'),
      clause('f', 'none'),
    ]);

    expect(counts).toEqual({ unacceptable: 1, fallback: 2, preferred: 1 });
  });

  // neither has a score to count: one has no text to judge, the other no position to judge it by
  it('leaves missing, uncovered and unscored clauses out of the bar', () => {
    const counts = getPositionCounts([
      clause('a', 'preferred'),
      clause('b', 'missing'),
      clause('c', 'missing'),
      clause('d', 'none'),
      clause('e', 'unscored'),
    ]);

    expect(counts).toEqual({ unacceptable: 0, fallback: 0, preferred: 1 });
  });
});

describe('getRiskSegments', () => {
  it('drops a position nothing scored, so the bar never shows an empty pill', () => {
    const segments = getRiskSegments({ unacceptable: 3, fallback: 0, preferred: 1 });

    expect(segments.map((s) => s.position)).toEqual(['unacceptable', 'preferred']);
  });

  it('returns nothing at all when the review scored nothing', () => {
    expect(getRiskSegments({ unacceptable: 0, fallback: 0, preferred: 0 })).toEqual([]);
  });

  // a playbook with no review behind it: every clause unscored, so no bar, which is the honest answer
  it('shows no bar for a playbook nothing has judged', () => {
    const counts = getPositionCounts([clause('a', 'unscored'), clause('b', 'unscored')]);

    expect(getRiskSegments(counts)).toEqual([]);
  });

  it('orders segments worst first whatever the counts', () => {
    const segments = getRiskSegments({ unacceptable: 1, fallback: 1, preferred: 40 });

    expect(segments.map((s) => s.position)).toEqual(['unacceptable', 'fallback', 'preferred']);
  });

  // a single clause out of 60 is 1.6% of the track, which clips its own digit
  it('floors a sliver so its count stays readable, and bills the widest segment', () => {
    const segments = getRiskSegments({ unacceptable: 1, fallback: 0, preferred: 59 });
    const [sliver, widest] = segments;

    expect(sliver?.widthPct).toBeGreaterThanOrEqual(10.5);
    expect(widest?.widthPct).toBeLessThan(98.4);
    expect(segments.reduce((sum, s) => sum + s.widthPct, 0)).toBeCloseTo(100, 5);
  });

  it('gives a lone position the whole track', () => {
    expect(getRiskSegments({ unacceptable: 0, fallback: 0, preferred: 7 })).toEqual([
      { position: 'preferred', count: 7, widthPct: 100 },
    ]);
  });
});
