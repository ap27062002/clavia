import { describe, expect, it } from 'vitest';
import type { ClauseDetail, ClauseSuggestion } from '../../types';
import { playbookLinkPlace } from '../rowPlaybookLink';

const summaryOnly = { summary: 'Matches the starting position.' } as ClauseDetail;
const withCard = {
  summary: 'Narrow the scope.',
  suggestion: { position: 'fallback', redline: [] } as unknown as ClauseSuggestion,
} as ClauseDetail;

// LB-248: ChargePoint draws "View playbook clause" on the clause's heading line, never under the
// summary, and once only.
describe('playbookLinkPlace', () => {
  it('puts it in the heading row of an open clause with no suggestion card', () => {
    expect(playbookLinkPlace({ detail: summaryOnly }, true)).toBe('row');
  });

  it('hides it while that clause is closed', () => {
    expect(playbookLinkPlace({ detail: summaryOnly }, false)).toBe('none');
  });

  it('leaves it to the card head when there is a card, open or closed', () => {
    expect(playbookLinkPlace({ detail: withCard }, true)).toBe('card');
    expect(playbookLinkPlace({ detail: withCard }, false)).toBe('card');
  });

  it('keeps it in the row of a clause with nothing to open', () => {
    expect(playbookLinkPlace({}, false)).toBe('row');
  });
});
