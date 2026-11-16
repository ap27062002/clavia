import { describe, expect, it } from 'vitest';

import type { ReviewClauseRow } from '@/data/contracts';

import { withAppliedPositions } from '../appliedPositions';
import { withPlaybookOptions } from '../playbookOptions';
import { addedText, addPlaceLabel, afterAddUndone, NO_WORDING_TO_ADD, toAddEngineClause, toReviewedClause } from '../reviewClauses';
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
      index: 5,
    });
  });

  it('finds the section by its title when the number is not found', () => {
    expect(addPointFor(doc, { number: '9.9', title: 'Confidentiality' })).toEqual({ after: 'Each party keeps it secret.', index: 7 });
  });

  it('goes at the end of the document with no place, or a place not found', () => {
    expect(addPointFor(doc, {})).toEqual({ after: 'Each party keeps it secret.', index: 7 });
    expect(addPointFor(doc, { number: '12', title: 'Nothing like it' })).toEqual({ after: 'Each party keeps it secret.', index: 7 });
  });

  it('takes the next number after the clause before it, inside the section, never the next section', () => {
    const nda: NumberedParagraph[] = [
      { text: '2. Obligations of the Receiving Party' },
      { text: '2.1 The Receiving Party shall:' },
      { text: 'use Confidential Information solely for the Purpose;', list: '•' },
      { text: '2.2 The Receiving Party may disclose to its Representatives.' },
      { text: '2.3 The Receiving Party shall notify the Disclosing Party promptly.' },
      { text: '3. Term and Survival' },
      { text: 'This Agreement remains in force for two years.' },
    ];
    // after 2.3 as 2.4, never "3", which would repeat "3. Term and Survival" below it
    expect(addPointFor(nda, { number: '2', title: 'Obligations of the Receiving Party' })).toEqual({
      after: '2.3 The Receiving Party shall notify the Disclosing Party promptly.',
      index: 4,
      prefix: '2.4 ',
    });
    // a section with no numbered clause of its own: the clause follows the section itself, so it is
    // the next section, with a heading (G6; the book's an-inserted-clause-takes-a-number), not "3.1"
    expect(addPointFor(nda, { number: '3', title: 'Term and Survival' })).toEqual({
      after: 'This Agreement remains in force for two years.',
      index: 6,
      prefix: '4. ',
      heading: true,
      // the new heading takes the look of "3. Term and Survival"
      headingIndex: 5,
    });
    expect(nextNumber('3.2')).toBe('3.3');
  });

  it("writes the next number in the clause-before's own style", () => {
    const sec: NumberedParagraph[] = [
      { text: 'Section 4 Fees' },
      { text: 'Section 4.1 Fees are due monthly.' },
      { text: 'Section 4.2 Late fees accrue.' },
      { text: 'Section 5 Term' },
    ];
    expect(addPointFor(sec, { number: '4', title: 'Fees' })?.prefix).toBe('Section 4.3 ');
    const dotted: NumberedParagraph[] = [{ text: '2. Obligations' }, { text: '2.1. Keep it secret.' }, { text: '2.2. Tell us of a breach.' }, { text: '3. Term' }];
    expect(addPointFor(dotted, { number: '2' })?.prefix).toBe('2.3. ');
  });

  it('continues letters and roman numerals typed by hand', () => {
    const letters: NumberedParagraph[] = [
      { text: '2. Obligations' },
      { text: '(a) use it only for the Purpose;' },
      { text: '(b) keep it secret;' },
      { text: '3. Term' },
    ];
    expect(addPointFor(letters, { number: '2' })).toEqual({ after: '(b) keep it secret;', index: 2, prefix: '(c) ' });
    const roman: NumberedParagraph[] = [
      { text: '5. Remedies' },
      { text: '(i) injunction;' },
      { text: '(ii) damages;' },
      { text: '(iii) costs;' },
      { text: '(iv) fees;' },
      { text: '6. General' },
    ];
    expect(addPointFor(roman, { number: '5' })?.prefix).toBe('(v) ');
    const upper: NumberedParagraph[] = [{ text: '7. Notices' }, { text: 'A. By hand.' }, { text: 'B. By email.' }, { text: '8. Law' }];
    expect(addPointFor(upper, { number: '7' })?.prefix).toBe('C. ');
    // a sentence that only starts like a letter is not one
    const notLettered: NumberedParagraph[] = [{ text: '9. Payment' }, { text: 'No. 5 invoices are due monthly.' }, { text: '10. Law' }];
    expect(addPointFor(notLettered, { number: '9' })).toMatchObject({ prefix: '10. ', heading: true });
  });

  it('leaves the number to Word where Word numbers the clauses', () => {
    expect(addPointFor(doc, { number: '3.2', title: 'Late Payment and Disputed Fees' })).toEqual({
      after: 'Disputes are raised in writing.',
      index: 5,
    });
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

describe('a clause added after another added clause, once that one is undone', () => {
  const record = (over: Record<string, string>) => ({ status: 'verified', level: 'success' as const, code: 'done', reason: '', diag: '', ...over });

  it('follows what the undone clause followed, so its own Undo still finds it', () => {
    const taxes = record({ addAfter: 'Each party keeps it secret.', addText: '2.4 Customer pays taxes.' });
    const audit = record({ addAfter: '2.4 Customer pays taxes.', addText: '2.5 Supplier may audit.' });
    expect(afterAddUndone({ audit }, taxes)).toEqual({ audit: { ...audit, addAfter: 'Each party keeps it secret.' } });
  });

  it("takes the undone clause's place too, when its record has one (LB-895, LB-896)", () => {
    const taxes = { ...record({ addAfter: 'Each party keeps it secret.', addText: 'Customer pays taxes.' }), addIndex: 7 };
    const audit = { ...record({ addAfter: 'Customer pays taxes.', addText: 'Supplier may audit.' }), addIndex: 8 };
    expect(afterAddUndone({ audit }, taxes).audit).toMatchObject({ addAfter: 'Each party keeps it secret.', addIndex: 7 });
  });

  it('reads the last paragraph of wording added over several', () => {
    const ip = record({ addAfter: 'Fees are due monthly.', addText: 'Intellectual Property\nNo licence is granted.' });
    const audit = record({ addAfter: 'No licence is granted.', addText: 'Supplier may audit.' });
    expect(afterAddUndone({ audit }, ip).audit?.addAfter).toBe('Fees are due monthly.');
  });

  it('leaves every other record as it was', () => {
    const taxes = record({ addAfter: 'A.', addText: 'B.' });
    const term = record({ paragraph: '3' });
    const other = record({ addAfter: 'Z.', addText: 'Y.' });
    expect(afterAddUndone({ term, other }, taxes)).toEqual({ term, other });
    expect(afterAddUndone({ term }, undefined)).toEqual({ term });
  });
});

// G6 (QA, real Word on the web, 16 Nov): "Add after 3 Compelled Disclosure" went in as "3.1 This
// Agreement…", a part of 3 with no heading; the book wants "4. Term and Survival". And "Add after
// 5 Payment Terms" went in under the heading as a second 5.1: a typed "8.1" inside section 5 was read
// as its end.
describe('the number and heading an added clause takes (G6)', () => {
  it('after a section with no numbered clauses: the next section, with its title on a line of its own', () => {
    const nda: NumberedParagraph[] = [
      { text: '3. Compelled Disclosure' },
      { text: 'The Receiving Party may disclose information a court orders it to.' },
      { text: '5. Remedies' },
    ];
    const point = addPointFor(nda, { number: '3', title: 'Compelled Disclosure' })!;
    expect(point).toEqual({ after: 'The Receiving Party may disclose information a court orders it to.', index: 1, prefix: '4. ', heading: true, headingIndex: 0 });
    expect(addedText('Term and Survival', 'This Agreement lasts two years.', point)).toBe('4. Term and Survival\nThis Agreement lasts two years.');
  });

  it('does not write the title twice when the wording opens with it', () => {
    expect(addedText('Term and Survival', 'Term and Survival\nThis Agreement lasts two years.', { prefix: '4. ', heading: true })).toBe(
      '4. Term and Survival\nThis Agreement lasts two years.',
    );
  });

  it('a clause inside a section with numbered clauses keeps their style: number and wording on one line', () => {
    expect(addedText('Taxes', 'Customer pays the taxes.', { prefix: '2.4 ' })).toBe('2.4 Customer pays the taxes.');
  });

  it("a deeper number from elsewhere inside a section is part of its text, not its end", () => {
    const msa: NumberedParagraph[] = [
      { text: '5 Payment Terms' },
      { text: '5.1 Fees are invoiced monthly.' },
      { text: '8.1 applies to any late payment.' },
      { text: '5.2 Late payments bear interest.' },
      { text: '6 Term' },
    ];
    expect(addPointFor(msa, { number: '5', title: 'Payment Terms' })).toEqual({
      after: '5.2 Late payments bear interest.',
      index: 3,
      prefix: '5.3 ',
    });
  });
});
