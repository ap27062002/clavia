import { describe, expect, it } from 'vitest';
import type { AnalysisIssue } from '@/data/wordPlaybooks';
import {
  chooseOption,
  mergeClauses,
  rewordOption,
  toEngineClause,
  toReview,
  toReviewClause,
} from '../reviewClauses';

const assignment: AnalysisIssue = {
  provision: 'Assignment',
  clauseText: 'Neither party may assign this Agreement.',
  rationale: 'Assignment is restricted more than our playbook allows.',
  recommendation: 'counter',
  classification: 'redline',
  positions: [
    { label: 'Starting Position', updatedClauseText: 'Either party may assign on notice.' },
    { label: 'Fallback 1', updatedClauseText: 'Either party may assign to an affiliate.' },
    {
      label: 'Fallback 2',
      updatedClauseText: 'Assignment needs consent, not unreasonably withheld.',
    },
  ],
};

// what the pane would draw, read through its own edge
function parse(issues: AnalysisIssue[]) {
  const clauses = issues.flatMap((issue) => toReviewClause(issue) ?? []);
  return { clauses, review: toReview('pb_1', 'NDA', clauses) };
}

describe('an analysed clause', () => {
  it('maps the analysis classification onto the pane positions', () => {
    const verdicts = ['baseline', 'fallback', 'redline', 'missing', 'something-new'].map(
      (classification) =>
        toReviewClause({ ...assignment, classification, recommendation: undefined })?.position,
    );

    expect(verdicts).toEqual(['preferred', 'fallback', 'unacceptable', 'missing', 'unscored']);
  });

  it('scores a clause by its recommendation when the analysis sends no classification', () => {
    const verdicts = ['accept', 'counter', 'reject', 'not_available', undefined].map(
      (recommendation) =>
        toReviewClause({ ...assignment, classification: undefined, recommendation })?.position,
    );

    expect(verdicts).toEqual(['preferred', 'fallback', 'unacceptable', 'missing', 'unscored']);
  });

  // Remedies: the playbook wants no such clause, so the document's lack of one meets it
  it('scores an absent clause with nothing to insert as preferred, not missing', () => {
    const absent = { provision: 'Remedies', clauseText: 'Not available', positions: [] };
    const verdicts = [
      { ...absent, recommendation: 'not_available' },
      { ...absent, classification: 'missing' },
      { ...assignment, classification: 'missing' },
    ].map((issue) => toReviewClause(issue)?.position);

    expect(verdicts).toEqual(['preferred', 'preferred', 'missing']);
  });

  it('keeps the classification over the recommendation when both arrive', () => {
    const clause = toReviewClause({
      ...assignment,
      recommendation: 'accept',
      classification: 'fallback',
    });

    expect(clause?.position).toBe('fallback');
  });

  it('offers every playbook wording, starting position first, and shows the first', () => {
    const { review } = parse([assignment]);
    const suggestion = review.clauses[0]?.detail?.suggestion;

    expect(suggestion?.positions).toEqual([
      { id: 'option-0', position: 'preferred', label: 'Starting Position' },
      { id: 'option-1', position: 'fallback', label: 'Fallback 1' },
      { id: 'option-2', position: 'fallback', label: 'Fallback 2' },
    ]);
    expect(
      suggestion?.redline
        .filter((span) => span.change !== 'deleted')
        .map((span) => span.text)
        .join(''),
    ).toBe('Either party may assign on notice.');
  });

  it('shows the second fallback once it is chosen, and keeps an assistant rewording of it', () => {
    const [clause] = parse([assignment]).clauses;
    const chosen = rewordOption(
      chooseOption(clause, 'option-2'),
      'Assignment needs written consent.',
    );
    const redrawn = toReview('pb_1', 'NDA', [chosen]).clauses[0];

    expect(redrawn?.detail?.suggestion?.optionId).toBe('option-2');
    const proposed = redrawn?.detail?.suggestion?.redline
      .filter((span) => span.change !== 'deleted')
      .map((span) => span.text)
      .join('');
    expect(proposed).toBe('Assignment needs written consent.');
    // the other wordings are untouched by the rewording
    expect(chosen.options.map((option) => option.wording)).toEqual([
      'Either party may assign on notice.',
      'Either party may assign to an affiliate.',
      'Assignment needs written consent.',
    ]);
  });

  it('ignores a choice the clause does not offer', () => {
    const [clause] = parse([assignment]).clauses;

    expect(chooseOption(clause, 'option-9').optionId).toBe('option-0');
  });

  it('proposes nothing for a clause the analysis accepted', () => {
    const { review } = parse([
      { ...assignment, recommendation: 'accept', classification: 'baseline' },
    ]);

    expect(review.clauses[0]?.position).toBe('preferred');
    expect(review.clauses[0]?.detail?.suggestion).toBeUndefined();
  });

  // An apply needs wording in the document to anchor on, and a missing clause has none, so the
  // card is dropped rather than drawn over an action that always refuses.
  it('proposes nothing for a clause the document does not have', () => {
    const { review } = parse([
      {
        ...assignment,
        classification: 'missing',
        clauseText: 'Not Available',
        positions: undefined,
        updatedClauseText: 'Either party may assign on notice.',
      },
    ]);
    const clause = review.clauses[0];

    expect(clause?.position).toBe('missing');
    expect(clause?.clauseText).toBeUndefined();
    expect(clause?.detail?.suggestion).toBeUndefined();
  });

  it('drops an issue with no provision to title it', () => {
    expect(toReviewClause({ ...assignment, provision: '  ' })).toBeUndefined();
  });
});

describe('clauses arriving over the stream and then in the answer', () => {
  it('replaces a streamed clause with the answer for the same provision, keeping order', () => {
    const [streamed] = parse([assignment]).clauses;
    const [term] = parse([{ ...assignment, provision: 'Term' }]).clauses;
    const [answered] = parse([{ ...assignment, rationale: 'Final.' }]).clauses;

    const merged = mergeClauses(mergeClauses([], [streamed, term]), [answered]);

    expect(merged.map((clause) => [clause.title, clause.rationale])).toEqual([
      ['Assignment', 'Final.'],
      ['Term', assignment.rationale],
    ]);
  });
});

/*
 * Frame 17 draws a preferred clause as a summary and nothing else: it already matches the
 * playbook, so there is nothing to propose. The bug was keying that on the model's own
 * `recommendation` alone — a clause the CLASSIFICATION scored baseline still opened a card
 * whenever the model had written "counter" beside it.
 */
describe('a clause the playbook is already happy with', () => {
  it('proposes nothing, even when the model recommends a counter', () => {
    const clause = toReviewClause({
      provision: 'Governing law',
      classification: 'baseline',
      recommendation: 'counter',
      positions: [{ label: 'Starting Position', updatedClauseText: 'Delaware.' }],
    });

    expect(clause).toMatchObject({ position: 'preferred', hideSuggestion: true });
  });

  it('still proposes one where the clause was scored against the playbook', () => {
    const clause = toReviewClause({
      provision: 'Governing law',
      classification: 'fallback',
      recommendation: 'counter',
      positions: [{ label: 'Starting Position', updatedClauseText: 'Delaware.' }],
    });

    expect(clause).toMatchObject({ position: 'fallback', hideSuggestion: false });
  });
});

describe('the clause as the pane draws it', () => {
  it('opens onto the summary and the reasons the model broke its rationale into', () => {
    const { review } = parse([
      { ...assignment, rationale: 'Too narrow.\n- Blocks a sale of the business.\n- No affiliate carve-out.' },
    ]);
    expect(review.clauses[0]?.detail).toMatchObject({
      summary: 'Too narrow.',
      reasons: [{ text: 'Blocks a sale of the business.' }, { text: 'No affiliate carve-out.' }],
    });
  });

  it('still opens a clause that has a proposal but no rationale', () => {
    const { review } = parse([{ ...assignment, rationale: undefined }]);
    expect(review.clauses[0]?.detail?.summary).toBe('');
    expect(review.clauses[0]?.detail?.suggestion).toBeDefined();
  });

  it('opens nothing for a clause with neither a rationale nor a proposal', () => {
    const { review } = parse([{ provision: 'Venue', classification: 'baseline' }]);
    expect(review.clauses[0]?.detail).toBeUndefined();
  });
});

describe('the clause as the Word engine reads it', () => {
  it('carries the shown wording and its redline, and the document text it anchors to', () => {
    const [clause] = parse([
      {
        ...assignment,
        positions: [{ label: 'Starting Position', updatedClauseText: 'Either party may assign.', diffHtml: '<del>x</del>' }],
      },
    ]).clauses;
    expect(toEngineClause(clause)).toEqual({
      id: 'clause-assignment',
      title: 'Assignment',
      diffHtml: '<del>x</del>',
      clauseText: assignment.clauseText,
      proposedText: 'Either party may assign.',
      rationale: assignment.rationale,
      recommendation: 'counter',
    });
  });
});
