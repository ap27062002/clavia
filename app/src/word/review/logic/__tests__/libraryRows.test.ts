import { describe, expect, it } from 'vitest';
import { toLibraryRows, toPlaybookSummary } from '../libraryRows';
import type { ReviewClause } from '../reviewClauses';

const row = (id: string, name: string, clauseCount?: number) => ({
  id,
  name,
  ...(clauseCount !== undefined ? { clauseCount } : {}),
});

const clause = (id: string, position: ReviewClause['position']): ReviewClause => ({
  id,
  title: id,
  position,
  options: [],
  hideSuggestion: false,
});

const rows = [
  row('pb_1', 'NDA v1'),
  row('pb_2', 'MSSA', 9),
  row('pb_3', 'Mutual NDA (EB)'),
];

describe('toLibraryRows', () => {
  it('keeps the library order, and marks no playbook recommended', () => {
    const listed = toLibraryRows(rows, {});

    expect(listed.map((entry) => entry.id)).toEqual(['pb_1', 'pb_2', 'pb_3']);
    expect(listed.some((entry) => 'isRecommended' in entry)).toBe(false);
  });

  // the three dots a reviewed row prints. Positions that carry no score are left out of the
  // count, exactly as the risk bar leaves them out of the track.
  it('counts a reviewed playbook by position', () => {
    const reviews = {
      pb_1: [
        clause('a', 'unacceptable'),
        clause('b', 'unacceptable'),
        clause('c', 'fallback'),
        clause('d', 'preferred'),
        clause('e', 'none'),
        clause('f', 'missing'),
        clause('g', 'unscored'),
      ],
    };
    const [reviewed, unreviewed] = toLibraryRows(rows, reviews);

    expect(reviewed).toMatchObject({
      isReviewed: true,
      positionCounts: { unacceptable: 2, fallback: 1, preferred: 1 },
    });
    expect(unreviewed?.isReviewed).toBeUndefined();
    expect(unreviewed?.positionCounts).toBeUndefined();
  });

  it('does not treat a run that has returned nothing yet as reviewed', () => {
    const [running] = toLibraryRows(rows, { pb_1: [] });

    expect(running?.isReviewed).toBeUndefined();
    // and prints no dots either: three zeros would read as a document with nothing wrong in it
    expect(running?.positionCounts).toBeUndefined();
  });

  it('prints the name, the description and the clause count', () => {
    const [, mssa] = toLibraryRows([...rows.slice(0, 1), { ...rows[1]!, description: 'Master terms' }], {});
    expect(toPlaybookSummary(mssa!)).toEqual({ id: 'pb_2', name: 'MSSA', description: 'Master terms', clauseCount: 9 });
  });
});
