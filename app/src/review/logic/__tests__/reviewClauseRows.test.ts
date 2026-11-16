import { describe, expect, it } from 'vitest';

import type { ReviewClauseRow } from '@/data/contracts';

import { toClauseSections } from '../clauseSections';
import { getPositionCounts } from '../positionCounts';
import { toEngineClause, toReview } from '../reviewClauses';
import { positionOf, segmentSpans, spansSide, toReviewClauseFromRow, toReviewClausesFromRows } from '../reviewClauseRows';
import review from './fixtures/wordReviewClauses.json';

// One Word review as "LB | review.analyse_document" writes it: an OBJ_lb_contract and its
// OBJ_lb_contract_review_clause rows, written from the object's field list. Each row is one of
// the cases the pane draws: a red line with tracked changes and options, a fallback the scorer
// judged but nobody graded, a clause that matches, one missing, one the playbook does not cover,
// and one with no heading at all.
const rows = review.clauses as unknown as ReviewClauseRow[];
const clauses = toReviewClausesFromRows(rows);
const byTitle = (title: string) => clauses.find((clause) => clause.title === title);
const row = (n: number) => rows.find((candidate) => candidate.n === n)!;

describe('the review clause rows as the pane keeps them', () => {
  it('reads every row with a heading, in reading order, and names a heading-less one by its topic', () => {
    expect(clauses.map((clause) => clause.title)).toEqual([
      'Limitation of liability',
      'Governing law',
      'Payment terms',
      'Data protection',
      'Publicity',
    ]);
  });

  it('keeps a clause id made from its title, so a re-run lands on the same Word records', () => {
    expect(byTitle('Limitation of liability')?.id).toBe('clause-limitation-of-liability');
  });

  it("reads the grade from status, as the app's review does", () => {
    expect(clauses.map((clause) => clause.position)).toEqual(['unacceptable', 'preferred', 'fallback', 'missing', 'none']);
  });

  it("falls back to the scorer's verdict where nobody graded the clause", () => {
    expect(positionOf(row(3))).toBe('fallback');
    expect(positionOf({ status: 'unscored', position: { position: 'Unacceptable' } })).toBe('unacceptable');
    expect(positionOf({ status: 'unscored' })).toBe('unscored');
    expect(positionOf({ status: 'unscored', position: { position: 'Somewhere else' } })).toBe('unscored');
  });

  it('keeps a grade a person gave over what the scorer said', () => {
    expect(positionOf({ status: 'preferred', position: { position: 'Unacceptable' } })).toBe('preferred');
  });

  it("takes the document's wording from text, else the tracked changes' old side, else original", () => {
    expect(byTitle('Limitation of liability')?.clauseText).toBe('Liability is capped at three times the annual fees.');
    const fromSegments = toReviewClauseFromRow({ ...row(1), text: '' });
    expect(fromSegments?.clauseText).toBe('Liability is capped at three times the annual fees.');
    const fromOriginal = toReviewClauseFromRow({ ...row(1), text: '', segments: [] });
    expect(fromOriginal?.clauseText).toBe('Liability is capped at the fees paid in the prior twelve months.');
    expect(byTitle('Data protection')?.clauseText).toBeUndefined();
  });

  it('explains a clause with its summary and its reasoning, a bare quote kept and a blank line dropped', () => {
    expect(byTitle('Limitation of liability')).toMatchObject({
      summary: 'A cap of three times annual fees is past what we accept.',
      reasons: [{ text: 'The cap is set in this sentence.' }, { text: 'Our starting position: twelve months of fees.' }],
    });
    expect(toReviewClauseFromRow({ ...row(1), summary: '' })?.summary).toBe('The counterparty tripled the cap.');
  });

  it('proposes the tracked changes first, as they were drawn, then the other options', () => {
    const liability = byTitle('Limitation of liability')!;
    expect(liability.options).toEqual([
      {
        id: 'option-0',
        // the option with the same wording lends the tracked changes its label and where it lands
        position: 'preferred',
        label: 'Starting position',
        key: 'starting',
        wording: 'Liability is capped at the fees paid in the prior twelve months.',
        redline: [
          { text: 'Liability is capped at ' },
          { text: 'three times the annual fees', change: 'deleted' },
          { text: 'the fees paid in the prior twelve months', change: 'inserted' },
          { text: '.' },
        ],
        redlineJoin: '',
      },
      {
        id: 'option-1',
        position: 'fallback',
        label: 'Fallback',
        key: 'fallback',
        wording: 'Liability is capped at the fees paid in the prior twenty-four months.',
      },
    ]);
    expect(liability.optionId).toBe('option-0');
    expect(liability.hideSuggestion).toBe(false);
    expect(liability.recommendation).toBe('reject');
  });

  it('draws the redline span by span, with no space added, and hands Word the proposed wording', () => {
    const [drawn] = toReview('playbook-saas', 'SaaS', [byTitle('Limitation of liability')!]).clauses;
    expect(drawn?.detail?.suggestion).toMatchObject({ redlineJoin: '', position: 'preferred' });
    const proposed = drawn?.detail?.suggestion?.redline
      .filter((span) => span.change !== 'deleted')
      .map((span) => span.text)
      .join('');
    expect(proposed).toBe('Liability is capped at the fees paid in the prior twelve months.');
    expect(toEngineClause(byTitle('Limitation of liability')!)).toMatchObject({
      clauseText: 'Liability is capped at three times the annual fees.',
      proposedText: 'Liability is capped at the fees paid in the prior twelve months.',
      rationale: 'A cap of three times annual fees is past what we accept.',
      recommendation: 'reject',
    });
  });

  it('proposes nothing where the clause already matches, or no wording was written', () => {
    expect(byTitle('Governing law')).toMatchObject({ options: [], hideSuggestion: true, recommendation: 'accept' });
    expect(byTitle('Payment terms')).toMatchObject({ options: [], hideSuggestion: true, recommendation: 'counter' });
  });

  it('puts the missing clause and the one the playbook does not cover in their own sections', () => {
    const sections = toClauseSections(toReview('playbook-saas', 'SaaS', clauses).clauses);
    expect(sections.map((section) => [section.id, section.clauses.map((clause) => clause.title)])).toEqual([
      ['scored', ['Limitation of liability', 'Payment terms', 'Governing law']],
      ['missing', ['Data protection']],
      ['uncovered', ['Publicity']],
    ]);
    // a missing clause is added where the run placed it, or at the end (LB-632), so it proposes
    // its wording; one the playbook wants left out proposes nothing
    expect(byTitle('Data protection')).toMatchObject({ hideSuggestion: false, addAt: {} });
    expect(toReviewClauseFromRow({ ...row(4), should_add: false })?.hideSuggestion).toBe(true);
  });

  it("counts the risk bar the way the contract's review_counts does", () => {
    const { walkaway, fallback, preferred } = review.contract.review_counts;
    expect(getPositionCounts(clauses)).toEqual({ unacceptable: walkaway, fallback, preferred });
  });

  it('reads nothing from a list that is not one', () => {
    expect(toReviewClausesFromRows(undefined)).toEqual([]);
    expect(toReviewClausesFromRows([null, 'x', { n: 1 }])).toEqual([]);
  });
});

describe('the tracked changes', () => {
  it('are read as kept, removed and added spans, an empty one dropped', () => {
    expect(
      segmentSpans([
        { kind: 'text', text: 'a ' },
        { kind: 'del', text: 'b' },
        { kind: 'ins', text: 'c' },
        { kind: 'del', text: '' },
        { text: ' d' },
      ]),
    ).toEqual([{ text: 'a ' }, { text: 'b', change: 'deleted' }, { text: 'c', change: 'inserted' }, { text: ' d' }]);
    expect(segmentSpans('not a list')).toEqual([]);
  });

  it('give back either wording whole, spaces as written', () => {
    const spans = segmentSpans(row(1).segments);
    expect(spansSide(spans, 'original')).toBe('Liability is capped at three times the annual fees.');
    expect(spansSide(spans, 'proposed')).toBe('Liability is capped at the fees paid in the prior twelve months.');
  });
});

// QA, 16 Nov (Mutual NDA): "General Provisions" is 8.3 and 8.5 with 8.4 between, so the run sends no
// wording; its reasons' quotes are kept, to number it ("8.3, 8.5") and go to it
describe('a clause the run sends no wording for', () => {
  const split = {
    ...row(1),
    heading: 'General Provisions',
    position: 'preferred',
    text: '',
    original: '',
    segments: [],
    reasoning: [
      { text: 'Entire agreement is standard.', quote: 'This Agreement is the entire agreement between the parties.' },
      { text: 'Severability is present.', quote: 'If any provision is held invalid, the rest remains in effect.' },
      { text: 'A point with no quote.' },
    ],
  } as unknown as ReviewClauseRow;

  it('keeps its quotes, and they reach the list', () => {
    const clause = toReviewClauseFromRow(split)!;
    expect(clause.clauseText).toBeUndefined();
    expect(clause.quotes).toEqual([
      'This Agreement is the entire agreement between the parties.',
      'If any provision is held invalid, the rest remains in effect.',
    ]);
    expect(toReview('pb', 'Playbook', [clause]).clauses[0]?.quotes).toEqual(clause.quotes);
  });

  it('a clause with its own wording carries no quotes', () => {
    const clause = toReviewClauseFromRow(row(1))!;
    expect(clause.clauseText).toBeTruthy();
    expect(clause.quotes).toBeUndefined();
  });
});
