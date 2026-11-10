import { describe, expect, it } from 'vitest';
import type { ReviewedClause } from '../../types';
import { filterClauses } from '../filterClauses';

const CLAUSES: ReviewedClause[] = [
  { id: '1', title: 'Termination', position: 'unacceptable' },
  { id: '2', title: 'Fees and Payment', position: 'fallback' },
  { id: '3', title: 'Service Levels', position: 'preferred' },
  { id: '4', title: 'Definitions', position: 'none' },
  { id: '5', title: 'Insurance', position: 'missing' },
];

describe('filterClauses', () => {
  it('returns the list untouched when nothing is narrowing it', () => {
    expect(filterClauses(CLAUSES, '', undefined)).toBe(CLAUSES);
  });

  it('ignores a query that is only whitespace', () => {
    expect(filterClauses(CLAUSES, '   ', undefined)).toHaveLength(5);
  });

  it('matches a title regardless of case, and on a fragment', () => {
    expect(filterClauses(CLAUSES, 'FEES', undefined).map((c) => c.id)).toEqual(['2']);
    expect(filterClauses(CLAUSES, 'ice lev', undefined).map((c) => c.id)).toEqual(['3']);
  });

  it('narrows to one position, uncovered and missing included', () => {
    expect(filterClauses(CLAUSES, '', 'fallback').map((c) => c.id)).toEqual(['2']);
    expect(filterClauses(CLAUSES, '', 'none').map((c) => c.id)).toEqual(['4']);
    // a playbook clause the document lacks, which is a different thing from one the playbook lacks
    expect(filterClauses(CLAUSES, '', 'missing').map((c) => c.id)).toEqual(['5']);
  });

  it('applies the search and the position together', () => {
    expect(filterClauses(CLAUSES, 'e', 'preferred').map((c) => c.id)).toEqual(['3']);
    expect(filterClauses(CLAUSES, 'Termination', 'preferred')).toEqual([]);
  });
});
