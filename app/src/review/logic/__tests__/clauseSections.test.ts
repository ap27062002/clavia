import { describe, expect, it } from 'vitest';
import type { ReviewedClause } from '../../types';
import { MISSING_SECTION_LABEL } from '../../labels';
import { toClauseSections } from '../clauseSections';

const clause = (id: string, position: ReviewedClause['position']): ReviewedClause => ({
  id,
  title: id,
  position,
});

/*
 * The list is three statements about the document, not one list with two tails: what scored, what
 * the playbook expected and the document does not contain, and what the document contains and the
 * playbook says nothing about.
 */
describe('toClauseSections', () => {
  it('orders the scored clauses worst first', () => {
    const sections = toClauseSections([
      clause('green', 'preferred'),
      clause('red', 'unacceptable'),
      clause('amber', 'fallback'),
    ]);

    expect(sections[0]?.clauses.map((entry) => entry.id)).toEqual(['red', 'amber', 'green']);
  });

  // a clause nothing has judged has no claim on the top of a list sorted by risk
  it('leaves the unjudged clauses at the end of the scored group', () => {
    const sections = toClauseSections([clause('new', 'unscored'), clause('green', 'preferred')]);

    expect(sections[0]?.clauses.map((entry) => entry.id)).toEqual(['green', 'new']);
  });

  it('keeps clauses at the same position in the order the document put them', () => {
    const sections = toClauseSections([
      clause('first', 'unacceptable'),
      clause('second', 'unacceptable'),
      clause('third', 'unacceptable'),
    ]);

    expect(sections[0]?.clauses.map((entry) => entry.id)).toEqual(['first', 'second', 'third']);
  });

  it('gathers the missing and the uncovered into their own headed groups, in that order', () => {
    const sections = toClauseSections([
      clause('nothing-said', 'none'),
      clause('absent', 'missing'),
      clause('red', 'unacceptable'),
    ]);

    expect(sections.map((section) => [section.id, section.clauses.length])).toEqual([
      ['scored', 1],
      ['missing', 1],
      ['uncovered', 1],
    ]);
    expect(sections[0]?.label).toBeUndefined();
    expect(sections[1]?.label).toBe(MISSING_SECTION_LABEL);
  });

  // a heading over nothing is a group a reader looks for and cannot find
  it('drops a group with no clauses in it', () => {
    const sections = toClauseSections([clause('red', 'unacceptable')]);

    expect(sections.map((section) => section.id)).toEqual(['scored']);
  });

  it('leaves the array it was given alone', () => {
    const clauses = [clause('green', 'preferred'), clause('red', 'unacceptable')];

    toClauseSections(clauses);

    expect(clauses.map((entry) => entry.id)).toEqual(['green', 'red']);
  });
});
