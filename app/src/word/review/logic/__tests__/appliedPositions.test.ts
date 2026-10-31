import { describe, expect, it } from 'vitest';
import type { CountedPosition } from '../../types';
import type { ReviewedClause } from '../../types';
import { withAppliedPositions } from '../appliedPositions';

const clause = (
  id: string,
  position: ReviewedClause['position'],
  suggestionPosition?: CountedPosition,
): ReviewedClause => ({
  id,
  title: id,
  position,
  ...(suggestionPosition
    ? {
        detail: {
          summary: 'why',
          suggestion: {
            position: suggestionPosition,
            redline: [{ text: 'the wording' }],
            redlineJoin: '' as const,
          },
        },
      }
    : {}),
});

describe('where an applied clause stands', () => {
  it('reads at the position of the wording that was written', () => {
    const clauses = [clause('cl-1', 'unacceptable', 'preferred')];

    const [moved] = withAppliedPositions(clauses, new Set(['cl-1']));

    expect(moved?.position).toBe('preferred');
  });

  // The document now says what the FALLBACK says, which is not the same as matching the playbook's
  // starting position — so a fallback apply goes amber, not green.
  it('goes to the fallback where the fallback wording was the one applied', () => {
    const clauses = [clause('cl-1', 'unacceptable', 'fallback')];

    const [moved] = withAppliedPositions(clauses, new Set(['cl-1']));

    expect(moved?.position).toBe('fallback');
  });

  // a clause the playbook expected and the document lacked is no longer missing once the wording
  // has been inserted
  it('takes a missing clause out of missing once its wording is inserted', () => {
    const clauses = [clause('cl-1', 'missing', 'preferred')];

    const [moved] = withAppliedPositions(clauses, new Set(['cl-1']));

    expect(moved?.position).toBe('preferred');
  });

  it('leaves every clause nobody applied exactly as the analysis scored it', () => {
    const clauses = [clause('cl-1', 'unacceptable', 'preferred'), clause('cl-2', 'fallback')];

    const listed = withAppliedPositions(clauses, new Set(['cl-1']));

    expect(listed[1]).toBe(clauses[1]);
  });

  // `initiallyApplied` carries ids and nothing else, so a clause can be in the ledger with no
  // wording behind it — there is nothing to move it to.
  it('leaves an applied clause with no suggestion where it is', () => {
    const clauses = [clause('cl-1', 'unacceptable')];

    const [kept] = withAppliedPositions(clauses, new Set(['cl-1']));

    expect(kept?.position).toBe('unacceptable');
  });

  // the memos downstream key on this array; rebuilding it when nothing moved re-runs all of them
  it('hands back the same array when nothing moved', () => {
    const clauses = [clause('cl-1', 'preferred', 'preferred'), clause('cl-2', 'fallback')];

    expect(withAppliedPositions(clauses, new Set(['cl-1']))).toBe(clauses);
    expect(withAppliedPositions(clauses, new Set())).toBe(clauses);
  });
});
