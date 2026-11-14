import { describe, expect, it } from 'vitest';

import type { ReviewClauseRow } from '@/data/contracts';

import { withAppliedPositions } from '../appliedPositions';
import { withPlaybookOptions } from '../playbookOptions';
import { addPlaceLabel, NO_WORDING_TO_ADD, toAddEngineClause, toReviewedClause } from '../reviewClauses';
import { toReviewClauseFromRow } from '../reviewClauseRows';
import { addPointFor, nextNumber, type NumberedParagraph } from '../sectionNumbers';
import { toPlaybookClause } from '../storedPlaybook';

// LB-632: a clause the document is missing gets a card that adds the playbook's wording where the
// run placed it (legal-document.apply-suggestion.r.where-a-missing-clause-goes), or at the end of
// the document, and none when the playbook wants the clause left out.

const missingRow = (over: Partial<ReviewClauseRow> = {}): ReviewClauseRow =>
  ({
    id: 'e_rc_9',
    clause_key: 'C-rc-9',
    contract: 'C',
    n: 9,
    heading: 'Taxes and Withholdings',
    text: '',
    status: 'missing',
    summary: 'The contract has no taxes clause.',
    playbook_clause: 'playbook-taxes',
    ...over,
  }) as ReviewClauseRow;

const taxesClause = {
  id: 'playbook-taxes',
  topic: 'Taxes and Withholdings',
  section: 'Commercial',
  covers: '',
  preferred: 'Customer pays taxes.',
  walkaway: '',
  preferred_language: 'Customer shall pay all applicable taxes.',
  walkaway_language: '',
  fallbacks: [{ text: 'Shared.', language: 'Each party bears its own taxes.' }],
};
const taxes = toPlaybookClause(taxesClause);

const doc: NumberedParagraph[] = [
  { text: '1. Definitions' },
  { text: 'Words have these meanings.' },
  { text: 'Payment', list: '3.' },
  { text: 'Late Payment and Disputed Fees', list: '3.2.' },
  { text: 'Late fees accrue at 1% a month.' },
  { text: 'Disputes are raised in writing.', list: '3.2.1.' },
  { text: 'Confidentiality', list: '4.' },
  { text: 'Each party keeps it secret.' },
  { text: '' },
];

describe('where a missing clause is added', () => {
  it('goes after the last paragraph of the section the run named, its subsections included', () => {
    expect(addPointFor(doc, { number: '3.2', title: 'Late Payment and Disputed Fees' })).toEqual({
      after: 'Disputes are raised in writing.',
    });
  });

  it('finds the section by its title when the number is not found', () => {
    expect(addPointFor(doc, { number: '9.9', title: 'Confidentiality' })).toEqual({ after: 'Each party keeps it secret.' });
  });

  it('goes at the end of the document with no place, or a place not found', () => {
    expect(addPointFor(doc, {})).toEqual({ after: 'Each party keeps it secret.' });
    expect(addPointFor(doc, { number: '12', title: 'Nothing like it' })).toEqual({ after: 'Each party keeps it secret.' });
  });

  it('leads with the next typed number when the document types its numbers', () => {
    expect(addPointFor(doc, { number: '1', title: 'Definitions' })).toEqual({ after: 'Words have these meanings.', prefix: '2 ' });
    expect(nextNumber('3.2')).toBe('3.3');
  });

  it('has nowhere to go in an empty document', () => {
    expect(addPointFor([{ text: ' ' }], {})).toBeUndefined();
  });
});

describe('a missing clause read from its review row', () => {
  it('carries the place the run named', () => {
    const clause = toReviewClauseFromRow(missingRow({ insert_after_number: '3.2', insert_after_title: 'Late Payment' }));
    expect(clause?.addAt).toEqual({ number: '3.2', title: 'Late Payment' });
  });

  it('reads a number the run wrote with its trailing mark, as the document numbers it', () => {
    const clause = toReviewClauseFromRow(missingRow({ insert_after_number: '2.', insert_after_title: 'Obligations' }));
    expect(clause?.addAt).toEqual({ number: '2', title: 'Obligations' });
    expect(addPointFor(doc, { number: '3.2.' .replace(/[.)]+$/, '') })?.after).toBe('Disputes are raised in writing.');
  });

  it('goes at the end of the document when the run named no place', () => {
    expect(toReviewClauseFromRow(missingRow())?.addAt).toEqual({});
  });

  it('is not offered when the playbook wants it left out', () => {
    expect(toReviewClauseFromRow(missingRow({ should_add: false }))?.addAt).toBeUndefined();
  });

  it("offers the playbook's wordings, Starting Position first, with Add and its place", () => {
    const clause = withPlaybookOptions(toReviewClauseFromRow(missingRow({ insert_after_number: '3.2', insert_after_title: 'Late Payment' }))!, [taxes]);
    expect(clause.options.map((option) => option.wording)).toEqual(['Customer shall pay all applicable taxes.', 'Each party bears its own taxes.']);
    const reviewed = toReviewedClause(clause);
    expect(reviewed.detail?.suggestion?.addLabel).toBe('Add after 3.2 Late Payment');
    expect(reviewed.detail?.suggestion?.redline.every((span) => span.change === 'inserted' || !span.text.trim())).toBe(true);
  });

  it('shows no card when there is no wording, and says why', () => {
    const bare = toPlaybookClause({ ...taxesClause, preferred_language: '', fallbacks: [] });
    const reviewed = toReviewedClause(withPlaybookOptions(toReviewClauseFromRow(missingRow())!, [bare]));
    expect(reviewed.detail?.suggestion).toBeUndefined();
    expect(reviewed.detail?.reasons?.map((reason) => reason.text)).toContain(NO_WORDING_TO_ADD);
  });

  it("offers the review's own wording for the missing clause, ahead of the playbook's", () => {
    const row = missingRow({ options: [{ key: 'starting', label: 'Starting position', text: 'Customer shall bear all taxes on the fees.', lands: 'Preferred' }] } as Partial<ReviewClauseRow>);
    const reviewed = toReviewedClause(withPlaybookOptions(toReviewClauseFromRow(row)!, [taxes]));
    expect(reviewed.detail?.suggestion?.addLabel).toBe('Add at the end of the document');
    expect(reviewed.detail?.suggestion?.redline.map((span) => span.text).join('')).toContain('Customer shall bear all taxes on the fees.');
  });

  it('says nothing more on a missing clause the playbook wants left out', () => {
    const reviewed = toReviewedClause(withPlaybookOptions(toReviewClauseFromRow(missingRow({ should_add: false }))!, [taxes]));
    expect(reviewed.detail?.reasons?.map((reason) => reason.text) ?? []).not.toContain(NO_WORDING_TO_ADD);
  });

  it('stays under Missing once added', () => {
    const reviewed = toReviewedClause(withPlaybookOptions(toReviewClauseFromRow(missingRow())!, [taxes]));
    expect(withAppliedPositions([reviewed], new Set([reviewed.id]))[0]!.position).toBe('missing');
  });
});

describe('the apply that adds it', () => {
  it('keeps the paragraph before as it reads and puts the wording after it as a new paragraph', () => {
    const clause = toReviewClauseFromRow(missingRow())!;
    expect(toAddEngineClause(clause, 'Each party keeps it secret.', 'Customer shall pay all applicable taxes.')).toMatchObject({
      clauseText: 'Each party keeps it secret.',
      proposedText: 'Each party keeps it secret.\nCustomer shall pay all applicable taxes.',
      diffHtml: '',
    });
  });

  it('names the place in the card', () => {
    expect(addPlaceLabel({})).toBe('Add at the end of the document');
    expect(addPlaceLabel({ number: '2', title: 'Services' })).toBe('Add after 2 Services');
  });
});
