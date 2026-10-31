import { describe, expect, it } from 'vitest';
import type { PlaybookSummary } from '../../types';
import { filterPlaybooks } from '../filterPlaybooks';

const PLAYBOOKS: PlaybookSummary[] = [
  {
    id: '1',
    name: 'SaaS subscription agreement Playbook',
    ruleCount: 12,
    isRecommended: true,
  },
  { id: '2', name: 'Mutual NDA Playbook', ruleCount: 5 },
  {
    id: '3',
    name: 'Data processing addendum Playbook',
    ruleCount: 8,
    party: 'Acme Corp.',
    description: 'A DPA, for Acme Corp.',
  },
  { id: '4', name: 'Supplier agreement Playbook', ruleCount: 0 },
];

describe('filterPlaybooks', () => {
  it('returns the list untouched when nothing is narrowing it', () => {
    expect(filterPlaybooks(PLAYBOOKS, '')).toBe(PLAYBOOKS);
  });

  it('ignores a query that is only whitespace', () => {
    expect(filterPlaybooks(PLAYBOOKS, '   ')).toBe(PLAYBOOKS);
  });

  it('matches a name regardless of case, and on a fragment', () => {
    expect(filterPlaybooks(PLAYBOOKS, 'MUTUAL').map((p) => p.id)).toEqual(['2']);
    expect(filterPlaybooks(PLAYBOOKS, 'ubscripti').map((p) => p.id)).toEqual(['1']);
  });

  // Matching is on the name and only the name: a hit on a description or a party returns a row
  // whose reason for being there is not the string the reader typed.
  it('does not match a description, nor a party', () => {
    expect(filterPlaybooks(PLAYBOOKS, 'Acme')).toEqual([]);
  });

  it('leaves a playbook with no description out of that search rather than throwing', () => {
    expect(filterPlaybooks(PLAYBOOKS, 'DPA')).toEqual([]);
  });

  it('keeps the host order of whatever survives', () => {
    expect(filterPlaybooks(PLAYBOOKS, 'agreement').map((p) => p.id)).toEqual(['1', '4']);
  });

  it('finds nothing for a word in none of the names', () => {
    expect(filterPlaybooks(PLAYBOOKS, 'zoning')).toEqual([]);
  });
});
