import { describe, expect, it } from 'vitest';

import type { ReviewClauseRow } from '@/data/contracts';

import { isInsertionOnly } from '../buildRedline';
import { clauseWordingFromQuotes } from '../clauseWording';
import { toEngineClause, toReviewedClause } from '../reviewClauses';
import { toReviewClauseFromRow } from '../reviewClauseRows';
import { sectionNumbersFor } from '../sectionNumbers';

// LB-841: the run drops a clause's wording when the model's copy of it is not word for word in
// the document, and still sends a fallback or not-acceptable clause its proposed wording (LB-247).
// The reasons' quotes it kept are in the document, so the clause is found by them.

const DOCUMENT = [
  'Mutual Non-Disclosure Agreement',
  '1. Definitions',
  'Confidential Information means any information disclosed by either party.',
  '9. Limitation of Liability',
  '9.2 Neither party shall be liable for indirect damages. The Supplier’s total liability is unlimited. This clause survives termination.',
  '10. Term',
  'This Agreement lasts two years and the Supplier may terminate it on notice.',
].join('\r');

// as "LB | review.analyse_document" writes a not-acceptable clause whose clauseText it dropped
const unquotedRow: ReviewClauseRow = {
  id: 'r1',
  clause_key: 'c-rc-1',
  contract: 'c',
  n: 1,
  heading: 'Limitation of liability',
  text: '',
  original: '',
  status: 'walkaway',
  summary: 'Unlimited liability is not acceptable.',
  reasoning: [
    { text: 'The playbook caps liability.' },
    { text: 'The contract leaves it unlimited.', quote: 'total liability is unlimited' },
  ],
  segments: [],
  options: [{ key: 'suggested', label: 'Fallback', text: "The Supplier's total liability is capped at the fees paid in the prior twelve months." }],
};

describe('a clause the run sent no wording for, found by its quotes (LB-841)', () => {
  it('takes the sentence that holds the quote', () => {
    expect(clauseWordingFromQuotes(DOCUMENT, ['total liability is unlimited'], ['The total liability is capped.'])).toBe(
      'The Supplier’s total liability is unlimited.',
    );
  });

  it('widens to a neighbouring sentence the proposal carries over, and stops at one it leaves out', () => {
    const proposal = 'Neither party shall be liable for indirect damages. Total liability is capped at the fees.';
    // the typed section number stays in the document: Apply must not strike it; nor the last
    // sentence, which the proposal does not carry over
    expect(clauseWordingFromQuotes(DOCUMENT, ['total liability is unlimited'], [proposal])).toBe(
      'Neither party shall be liable for indirect damages. The Supplier’s total liability is unlimited.',
    );
  });

  it('skips a quote found in more than one paragraph, and one not found, and reads the next', () => {
    const proposal = 'This Agreement lasts three years and either party may terminate it on notice.';
    expect(clauseWordingFromQuotes(DOCUMENT, ['Supplier', 'not in it', 'lasts two years'], [proposal])).toBe(
      'This Agreement lasts two years and the Supplier may terminate it on notice.',
    );
  });

  it('finds nothing with no quote, no document or no proposal to compare with', () => {
    expect(clauseWordingFromQuotes(DOCUMENT, [], ['The total liability is capped.'])).toBeUndefined();
    expect(clauseWordingFromQuotes(undefined, ['total liability is unlimited'], ['The total liability is capped.'])).toBeUndefined();
    expect(clauseWordingFromQuotes(DOCUMENT, ['total liability is unlimited'], [])).toBeUndefined();
    expect(clauseWordingFromQuotes(DOCUMENT, ['total liability is unlimited'], ['  '])).toBeUndefined();
  });

  // review findings on the first cut (LB-841): a guess is worse than the old safe failure
  const FEES_AND_LIABILITY = [
    '4. Fees',
    'The Customer shall pay all fees within 30 days of the invoice date.',
    '9. Limitation of Liability',
    'The Supplier\u2019s total liability is capped at the fees paid in the prior month.',
  ].join('\r');
  const LIABILITY_PROPOSAL = "The Supplier's total liability is capped at the fees paid in the prior twelve months.";

  it("never takes a quote from another clause: the liability card's Fees quote is passed over", () => {
    expect(
      clauseWordingFromQuotes(FEES_AND_LIABILITY, ['pay all fees within 30 days', 'capped at the fees'], [LIABILITY_PROPOSAL]),
    ).toBe('The Supplier\u2019s total liability is capped at the fees paid in the prior month.');
  });

  it('finds nothing when the only quote sits in a clause the proposal does not rewrite', () => {
    expect(clauseWordingFromQuotes(FEES_AND_LIABILITY, ['pay all fees within 30 days'], [LIABILITY_PROPOSAL])).toBeUndefined();
  });

  it('never takes a heading as the wording', () => {
    expect(clauseWordingFromQuotes(FEES_AND_LIABILITY, ['Limitation of Liability'], [LIABILITY_PROPOSAL])).toBeUndefined();
    expect(clauseWordingFromQuotes(DOCUMENT, ['Limitation of Liability'], ['Limitation of Liability. The total liability is capped.'])).toBeUndefined();
  });

  it('passes over a quote from a clause that shares only boilerplate with the proposal', () => {
    const doc = [
      'The Supplier shall provide the Services with reasonable skill and care.',
      'The Supplier shall provide the Services in accordance with the Service Levels.',
    ].join('\n');
    const proposal = 'The Supplier shall provide the Services in accordance with the Service Levels and pay service credits.';
    expect(clauseWordingFromQuotes(doc, ['provide the Services with reasonable skill'], [proposal])).toBeUndefined();
  });

  it("passes over a quote from a near twin of the clause the proposal rewrites", () => {
    const doc = [
      'Each Party (Party A) shall indemnify the other against all third party claims arising from its breach.',
      'Each Party (Party B) shall indemnify the other against all third party claims arising from its negligence.',
    ].join('\n');
    const proposal =
      'Each Party (Party A) shall indemnify the other against all third party claims arising from its gross breach, capped at fees paid.';
    expect(clauseWordingFromQuotes(doc, ['arising from its negligence'], [proposal])).toBeUndefined();
    // the twin the proposal does rewrite is found
    expect(clauseWordingFromQuotes(doc, ['arising from its breach'], [proposal])).toBe(
      'Each Party (Party A) shall indemnify the other against all third party claims arising from its breach.',
    );
  });

  it('finds nothing when another clause matches the proposal about as well', () => {
    const doc = [
      'Customer shall pay all invoices within thirty days of receipt.',
      'Customer shall pay all invoices within thirty days of receipt, without set-off.',
    ].join('\n');
    expect(
      clauseWordingFromQuotes(doc, ['Customer shall pay all invoices within thirty days of receipt.'], ['Customer shall pay all invoices within sixty days of receipt.']),
    ).toBeUndefined();
  });

  it('does not end a sentence at an abbreviation, so never half a sentence is replaced', () => {
    const doc = 'Acme Inc. shall indemnify the Customer under Sec. 4 against No. 12 claims. This survives termination.';
    expect(
      clauseWordingFromQuotes(doc, ['indemnify the Customer'], ['Acme Inc. shall indemnify the Customer under Sec. 4 against direct claims only.']),
    ).toBe('Acme Inc. shall indemnify the Customer under Sec. 4 against No. 12 claims.');
  });

  it('strips a typed section number from the start of the wording', () => {
    const doc = '9.2 The Supplier\u2019s total liability is unlimited.';
    expect(clauseWordingFromQuotes(doc, ['total liability is unlimited'], [LIABILITY_PROPOSAL])).toBe(
      'The Supplier\u2019s total liability is unlimited.',
    );
  });

  it("reads a table's cells one by one, never the row joined by tabs", () => {
    const doc = 'Fees\tThe Customer shall pay all fees monthly.\tLiability\tThe Supplier\u2019s total liability is unlimited.';
    expect(clauseWordingFromQuotes(doc, ['total liability is unlimited'], [LIABILITY_PROPOSAL])).toBe(
      'The Supplier\u2019s total liability is unlimited.',
    );
  });

  it('gives the row its wording, so the card strikes the old words and offers Apply with comment', () => {
    const clause = toReviewClauseFromRow(unquotedRow, DOCUMENT)!;
    expect(clause.clauseText).toBe('The Supplier’s total liability is unlimited.');
    const suggestion = toReviewedClause(clause).detail?.suggestion;
    expect(suggestion).toBeDefined();
    // not insertion-only: the card's Apply menu keeps Apply with comment (SuggestionCard canComment)
    expect(isInsertionOnly(suggestion!.redline)).toBe(false);
    expect(suggestion!.redline.some((span) => span.change === 'deleted')).toBe(true);
  });

  it('hands Apply the wording to replace, so it does not answer no-original', () => {
    const engine = toEngineClause(toReviewClauseFromRow(unquotedRow, DOCUMENT)!);
    expect(engine.clauseText).toBe('The Supplier’s total liability is unlimited.');
  });

  it('lets the list find its section number', () => {
    const clause = toReviewClauseFromRow(unquotedRow, DOCUMENT)!;
    const paragraphs = DOCUMENT.split('\r').map((text) => ({ text }));
    expect(sectionNumbersFor(paragraphs, [clause.clauseText])).toEqual(['9.2']);
  });

  it('without the document, the row stays as before: no wording', () => {
    expect(toReviewClauseFromRow(unquotedRow)?.clauseText).toBeUndefined();
  });

  it('never gives a missing clause a wording', () => {
    expect(toReviewClauseFromRow({ ...unquotedRow, status: 'missing' }, DOCUMENT)?.clauseText).toBeUndefined();
  });

  it("keeps the run's own wording when it sent one", () => {
    const sent = toReviewClauseFromRow({ ...unquotedRow, text: 'Liability is unlimited.' }, DOCUMENT);
    expect(sent?.clauseText).toBe('Liability is unlimited.');
  });
});
