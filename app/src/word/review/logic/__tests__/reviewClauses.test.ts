import { describe, expect, it } from 'vitest';
import type { ReviewClause } from '../reviewClauses';
import { chooseOption, rewordOption, toEngineClause, toReview } from '../reviewClauses';

// The session's clauses as the pane draws them and the Word engine reads them. How a review record
// becomes these clauses is in reviewClauseRows.test.ts.
const assignment: ReviewClause = {
  id: 'clause-assignment',
  title: 'Assignment',
  position: 'unacceptable',
  clauseText: 'Neither party may assign this Agreement.',
  summary: 'Assignment is restricted more than our playbook allows.',
  reasons: [{ text: 'Blocks a sale of the business.', citation: 1 }, { text: 'No affiliate carve-out.' }],
  recommendation: 'reject',
  options: [
    { id: 'option-0', position: 'preferred', wording: 'Either party may assign on notice.' },
    { id: 'option-1', position: 'fallback', label: 'Fallback 1', wording: 'Either party may assign to an affiliate.' },
  ],
  optionId: 'option-0',
  hideSuggestion: false,
};

const proposedOf = (clause: ReviewClause) =>
  toReview('pb_1', 'NDA', [clause])
    .clauses[0]?.detail?.suggestion?.redline.filter((span) => span.change !== 'deleted')
    .map((span) => span.text)
    .join('');

describe('the clause as the pane draws it', () => {
  it('opens onto the summary and the reasons, and the shown wording as a redline of the document', () => {
    const detail = toReview('pb_1', 'NDA', [assignment]).clauses[0]?.detail;

    expect(detail).toMatchObject({
      summary: assignment.summary,
      reasons: assignment.reasons,
      suggestion: {
        position: 'preferred',
        optionId: 'option-0',
        positions: [
          { id: 'option-0', position: 'preferred', label: 'Starting Position' },
          { id: 'option-1', position: 'fallback', label: 'Fallback 1' },
        ],
      },
    });
    expect(proposedOf(assignment)).toBe('Either party may assign on notice.');
  });

  it('still opens a clause that has a proposal but no explanation', () => {
    const detail = toReview('pb_1', 'NDA', [{ ...assignment, summary: undefined, reasons: undefined }]).clauses[0]?.detail;

    expect(detail?.summary).toBe('');
    expect(detail?.suggestion).toBeDefined();
  });

  it('opens nothing for a clause with neither an explanation nor a proposal', () => {
    const bare: ReviewClause = { id: 'v', title: 'Venue', position: 'preferred', options: [], hideSuggestion: true };

    expect(toReview('pb_1', 'NDA', [bare]).clauses[0]?.detail).toBeUndefined();
  });

  // An apply needs wording in the document to anchor on, and a missing clause has none, so the
  // card is dropped rather than drawn over an action that always refuses.
  it('proposes nothing where the suggestion is hidden, or the clause is missing', () => {
    expect(toReview('pb_1', 'NDA', [{ ...assignment, hideSuggestion: true }]).clauses[0]?.detail?.suggestion).toBeUndefined();
    expect(toReview('pb_1', 'NDA', [{ ...assignment, position: 'missing' }]).clauses[0]?.detail?.suggestion).toBeUndefined();
  });
});

describe('choosing and rewording a wording', () => {
  it('shows the fallback once it is chosen, and keeps an assistant rewording of it', () => {
    const chosen = rewordOption(chooseOption(assignment, 'option-1'), 'Assignment needs written consent.');

    expect(proposedOf(chosen)).toBe('Assignment needs written consent.');
    // the other wording is untouched by the rewording
    expect(chosen.options.map((option) => option.wording)).toEqual([
      'Either party may assign on notice.',
      'Assignment needs written consent.',
    ]);
  });

  it('ignores a choice the clause does not offer', () => {
    expect(chooseOption(assignment, 'option-9').optionId).toBe('option-0');
  });
});

describe('the clause as the Word engine reads it', () => {
  it('carries the shown wording, the document text it anchors to, and the summary as the comment', () => {
    expect(toEngineClause(assignment)).toEqual({
      id: 'clause-assignment',
      title: 'Assignment',
      diffHtml: '',
      clauseText: assignment.clauseText,
      proposedText: 'Either party may assign on notice.',
      rationale: assignment.summary,
      recommendation: 'reject',
    });
  });

  it('carries the redline Edit with AI sent back with its wording', () => {
    const reworded = rewordOption(assignment, 'Either party may assign.', '<del>x</del>');

    expect(toEngineClause(reworded)).toMatchObject({ proposedText: 'Either party may assign.', diffHtml: '<del>x</del>' });
  });
});
