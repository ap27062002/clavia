import { describe, expect, it } from 'vitest';
import { toLibraryRows } from '../libraryRows';
import type { ReviewClause } from '../reviewClauses';

const row = (id: string, name: string, playbookName?: string) => ({
  id,
  artifactId: `art_${id}`,
  name,
  ...(playbookName ? { playbookName } : {}),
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
  row('pb_2', 'MSSA', 'MSSA Terms'),
  row('pb_3', 'Mutual NDA (EB)'),
];

describe('toLibraryRows', () => {
  it('moves the recommended playbook to the top and marks only it', () => {
    const listed = toLibraryRows(rows, { recommendedName: 'Mutual NDA (EB)', reviews: {} });

    expect(listed.map((entry) => [entry.id, entry.isRecommended])).toEqual([
      ['pb_3', true],
      ['pb_1', undefined],
      ['pb_2', undefined],
    ]);
  });

  it("recognises the recommendation by the playbook's own name when the title differs", () => {
    const listed = toLibraryRows(rows, { recommendedName: 'MSSA Terms', reviews: {} });

    expect(listed[0]).toMatchObject({ id: 'pb_2', isRecommended: true });
  });

  it('keeps the order and marks nothing when the analysis picks no listed playbook', () => {
    const listed = toLibraryRows(rows, { recommendedName: 'Something else', reviews: {} });

    expect(listed.map((entry) => entry.id)).toEqual(['pb_1', 'pb_2', 'pb_3']);
    expect(listed.some((entry) => entry.isRecommended)).toBe(false);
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
    const [reviewed, unreviewed] = toLibraryRows(rows, { recommendedName: undefined, reviews });

    expect(reviewed).toMatchObject({
      isReviewed: true,
      positionCounts: { unacceptable: 2, fallback: 1, preferred: 1 },
    });
    expect(unreviewed?.isReviewed).toBeUndefined();
    expect(unreviewed?.positionCounts).toBeUndefined();
  });

  it('does not treat a run that has returned nothing yet as reviewed', () => {
    const [running] = toLibraryRows(rows, { recommendedName: undefined, reviews: { pb_1: [] } });

    expect(running?.isReviewed).toBeUndefined();
    // and prints no dots either: three zeros would read as a document with nothing wrong in it
    expect(running?.positionCounts).toBeUndefined();
  });
});
