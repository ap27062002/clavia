import { describe, expect, it } from 'vitest';

import type { Clause } from '@/clavia/data/playbooks';
import type { ReviewClauseRow } from '@/data/contracts';

import { withPlaybookOptions, withPlaybookOptionsAll } from '../playbookOptions';
import { type ReviewClause, toReviewedClause } from '../reviewClauses';
import { toReviewClausesFromRows } from '../reviewClauseRows';
import { toPlaybookClause } from '../storedPlaybook';
import review from './fixtures/wordReviewClauses.json';

// LB-247: a yellow or red clause the analysis wrote no wording for proposes the playbook's own
// drafted wordings, so it still gets a suggestion card.

const rows = review.clauses as unknown as ReviewClauseRow[];
const clauses = toReviewClausesFromRows(rows);
const byTitle = (title: string) => clauses.find((clause) => clause.title === title)!;

const playbookClause = (over: Partial<Clause> = {}) =>
  toPlaybookClause({
    id: 'playbook-saas-payment',
    topic: 'Payment',
    section: 'Commercial',
    covers: '',
    preferred: '30 days.',
    walkaway: 'More than 45 days.',
    preferred_language: 'Fees are payable within thirty (30) days of the invoice date.',
    walkaway_language: '',
    fallbacks: [
      { text: '45 days.', language: 'Fees are payable within forty-five (45) days of the invoice date.' },
      { text: '40 days.', language: '' },
      { text: '60 days with interest.', language: 'Fees are payable within sixty (60) days of the invoice date.' },
    ],
    ...over,
  });

describe("a clause with no wording of its own, given the playbook's", () => {
  it('is a fallback the analysis wrote no options for, so it had no card', () => {
    expect(byTitle('Payment terms')).toMatchObject({
      position: 'fallback',
      playbookClauseKey: 'playbook-saas-payment',
      options: [],
      hideSuggestion: true,
    });
  });

  it('offers the starting position first, then each drafted fallback by its own number, leaving out the one the document already reads', () => {
    const filled = withPlaybookOptions(byTitle('Payment terms'), [playbookClause()]);
    expect(filled.hideSuggestion).toBe(false);
    expect(filled.optionId).toBe('playbook-0');
    expect(filled.options).toEqual([
      {
        id: 'playbook-0',
        position: 'preferred',
        label: 'Starting position',
        wording: 'Fees are payable within thirty (30) days of the invoice date.',
      },
      {
        id: 'playbook-1',
        position: 'fallback',
        label: 'Fallback 3',
        wording: 'Fees are payable within sixty (60) days of the invoice date.',
      },
    ]);
  });

  it('diffs the chosen wording against the clause as it reads', () => {
    const drawn = toReviewedClause(withPlaybookOptions(byTitle('Payment terms'), [playbookClause()]));
    const redline = drawn.detail?.suggestion?.redline ?? [];
    expect(redline.filter((span) => span.change === 'deleted').map((span) => span.text.trim())).toEqual([
      'forty-five (45)',
    ]);
    expect(redline.filter((span) => span.change === 'inserted').map((span) => span.text.trim())).toEqual([
      'thirty (30)',
    ]);
    expect(drawn.detail?.suggestion?.positions?.map((option) => option.label)).toEqual([
      'Starting Position',
      'Fallback 3',
    ]);
  });

  it("matches the playbook clause by the row's key, else by title", () => {
    const byKey = withPlaybookOptions(byTitle('Payment terms'), [playbookClause({ topic: 'Another name' })]);
    expect(byKey.options).toHaveLength(2);
    const { playbookClauseKey: _key, ...unkeyed } = byTitle('Payment terms');
    const byName = withPlaybookOptions(unkeyed, [playbookClause({ id: 'other', topic: ' payment TERMS ' })]);
    expect(byName.options).toHaveLength(2);
    expect(withPlaybookOptions(unkeyed, [playbookClause({ id: 'other' })]).hideSuggestion).toBe(true);
  });

  it('keeps hiding the card when the playbook drafted no wording either', () => {
    const undrafted = playbookClause({
      preferred_language: ' ',
      fallbacks: [{ text: '45 days.', language: '' }],
    });
    expect(undrafted.wordings).toBeUndefined();
    expect(withPlaybookOptions(byTitle('Payment terms'), [undrafted])).toBe(byTitle('Payment terms'));
  });

  it('leaves alone a clause that has its own options, matches, or cannot be applied', () => {
    const playbook = [playbookClause()];
    for (const clause of clauses.filter((candidate) => candidate.title !== 'Payment terms')) {
      expect(withPlaybookOptions(clause, playbook)).toBe(clause);
    }
    expect(withPlaybookOptions({ ...byTitle('Payment terms'), position: 'unscored' }, playbook).options).toEqual([]);
  });

  it('gives back the same list when there is no playbook to read', () => {
    expect(withPlaybookOptionsAll(clauses, [])).toBe(clauses);
    expect(withPlaybookOptionsAll(undefined, [playbookClause()])).toBeUndefined();
  });
});

// LB-263: the reference add-in's picker reads Starting Position, Fallback 1 … Fallback N. A
// clause the analysis gave one wording of its own (55% of the yellow and red rows on UAT, 4 Nov)
// had no picker; it now offers the playbook's places beside its own.
describe("a clause with a wording of its own, given the playbook's beside it", () => {
  const own = (over: Partial<ReviewClause> = {}): ReviewClause => ({
    id: 'rc-1',
    title: 'Payment terms',
    position: 'fallback',
    clauseText: 'Fees are payable within forty-five (45) days of the invoice date.',
    playbookClauseKey: 'playbook-saas-payment',
    options: [
      {
        id: 'suggested',
        key: 'suggested',
        position: 'preferred',
        label: 'Preferred',
        wording: 'Fees are payable within thirty (30) days of receipt of a correct invoice.',
      },
    ],
    optionId: 'suggested',
    hideSuggestion: false,
    ...over,
  });

  it("keeps the analysis's wording shown, and adds the playbook's fallbacks in the picker's order", () => {
    const filled = withPlaybookOptions(own(), [playbookClause()]);
    expect(filled.optionId).toBe('suggested');
    const labels = toReviewedClause(filled).detail?.suggestion?.positions?.map((option) => option.label);
    // its own takes the starting place; the document already reads Fallback 1; Fallback 2 has no drafting
    expect(labels).toEqual(['Starting Position', 'Fallback 3']);
  });

  it("adds the playbook's starting position when the analysis's own wording is a fallback", () => {
    const filled = withPlaybookOptions(
      own({ options: [{ id: 'f', key: 'fallback', position: 'fallback', label: 'Fallback', wording: 'Within fifty (50) days.' }], optionId: 'f' }),
      [playbookClause()],
    );
    expect(filled.optionId).toBe('f');
    expect(toReviewedClause(filled).detail?.suggestion?.positions?.map((option) => option.label)).toEqual([
      'Starting Position',
      'Fallback 1',
      'Fallback 3',
    ]);
  });

  it('never offers the same wording twice, and gives back the clause itself when it adds nothing', () => {
    const same = own({
      options: [
        { id: 's', key: 'starting', position: 'preferred', label: 'Starting position', wording: 'Fees are payable within thirty (30) days of the invoice date.' },
        { id: 'f3', key: 'fallback_3', position: 'fallback', label: 'Fallback 3', wording: 'Fees are payable within sixty (60) days of the invoice date.' },
      ],
      optionId: 's',
    });
    expect(withPlaybookOptions(same, [playbookClause()])).toBe(same);
  });

  it('leaves a green clause as it was', () => {
    const green = own({ position: 'preferred' });
    expect(withPlaybookOptions(green, [playbookClause()])).toBe(green);
  });
});
