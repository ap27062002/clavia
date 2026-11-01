import { describe, expect, it } from 'vitest';

import record from './fixtures/contractReviewRecord.json';
import { toClauseSections } from '../clauseSections';
import { getReview } from '../reviewBag';
import { rewordOption, selectedOption, toEngineClause, toReviewedClause } from '../reviewClauses';
import { redlineSide, toReviewClause, toReviewClauses } from '../reviewRecord';

// A real `ms_addin_contract_review` row that "Playbook | Analyse document" wrote on orbit for the
// test playbook, trimmed to five of its 23 clauses: one of each position, and one the model found
// in the document that the playbook lacks (doc_1).
const clauses = toReviewClauses(record);
const byTitle = (title: string) => {
  const clause = clauses.find((candidate) => candidate.title === title);
  if (!clause) throw new Error(`no clause "${title}" in the fixture`);
  return clause;
};

describe('a review record', () => {
  it('reads every clause, in the order the record holds them, with its position', () => {
    expect(clauses.map((clause) => [clause.title, clause.position])).toEqual([
      ['Mutuality and Purpose', 'fallback'],
      ['Confidentiality Exclusions', 'unacceptable'],
      ['Permitted Use and Standard of Care', 'preferred'],
      ['Security and Incident Notice', 'missing'],
      ['Remedies — Irreparable Harm Acknowledgement', 'none'],
    ]);
  });

  it('reads a flat record (as `useData` hands it back) the same as a nested one', () => {
    const flat = { ...record.properties, id: record.id, modifiedTime: record.modifiedTime };
    expect(toReviewClauses(flat)).toEqual(clauses);
  });

  it("keeps the document's own wording, and none for a missing clause", () => {
    expect(byTitle('Mutuality and Purpose').clauseText).toBe(
      'The Parties wish to exchange information solely to evaluate a potential vendor relationship (the "Purpose").',
    );
    expect(byTitle('Security and Incident Notice').clauseText).toBeUndefined();
  });

  it('proposes the kept and inserted pieces of the suggestion, joined by one space', () => {
    const option = selectedOption(byTitle('Mutuality and Purpose'));

    expect(option).toMatchObject({
      id: 'option-0',
      position: 'preferred',
      wording:
        'The Parties wish to exchange Confidential Information solely to evaluate, negotiate, enter into, or perform ' +
        'a potential vendor relationship (the "Purpose"). The Agreement is mutual: each Party may act as a disclosing ' +
        'Party and a receiving Party, and neither Party receives broader use, disclosure, or enforcement rights ' +
        'merely because it discloses more information.',
    });
  });

  it("draws the model's own redline on the card, its spans joined by a space", () => {
    const clause = byTitle('Mutuality and Purpose');
    const suggestion = toReviewedClause(clause).detail?.suggestion;

    expect(suggestion?.redlineJoin).toBe(' ');
    expect(suggestion?.redline.slice(0, 3)).toEqual([
      { text: 'The Parties wish to exchange' },
      { text: 'information', change: 'deleted' },
      { text: 'Confidential Information', change: 'inserted' },
    ]);
  });

  it('drops that redline once Edit with AI rewords the clause, and diffs the new wording instead', () => {
    const reworded = rewordOption(byTitle('Mutuality and Purpose'), 'The Parties wish to exchange information.');
    const suggestion = toReviewedClause(reworded).detail?.suggestion;

    expect(selectedOption(reworded)?.redline).toBeUndefined();
    expect(suggestion?.redlineJoin).toBe('');
  });

  it("finds the clause by the redline's original side, which is the document's wording", () => {
    for (const stored of record.properties.pageInputs.data.clauses) {
      const redline = stored.detail.suggestion?.redline;
      if (redline) expect(redlineSide(redline, 'original')).toBe(stored.clauseText);
    }
  });

  it('offers no wording where the record suggests none', () => {
    for (const title of ['Permitted Use and Standard of Care', 'Security and Incident Notice', 'Remedies — Irreparable Harm Acknowledgement']) {
      expect(byTitle(title)).toMatchObject({ options: [], hideSuggestion: true });
      expect(byTitle(title).optionId).toBeUndefined();
    }
  });

  it('makes the summary and the reasons the explanation, citations kept', () => {
    const clause = byTitle('Confidentiality Exclusions');

    expect(clause.summary).toMatch(/^The exclusions clause omits the independent-development exclusion/);
    expect(clause.reasons?.map((reason) => reason.citation)).toEqual([1, 2, undefined]);
    expect(toReviewedClause(clause).detail).toMatchObject({
      summary: clause.summary,
      reasons: clause.reasons,
      suggestion: { position: 'preferred', redlineJoin: ' ' },
    });
  });

  it('reads the verdict the Accept button needs back from the position', () => {
    expect(clauses.map((clause) => clause.recommendation)).toEqual([
      'counter',
      'reject',
      'accept',
      'not_available',
      undefined,
    ]);
  });

  it('hands the Word engine the document wording, the proposal and the summary', () => {
    const clause = byTitle('Confidentiality Exclusions');

    expect(toEngineClause(clause)).toEqual({
      id: clause.id,
      title: 'Confidentiality Exclusions',
      diffHtml: '',
      clauseText: clause.clauseText,
      proposedText: selectedOption(clause)?.wording,
      rationale: clause.summary,
      recommendation: 'reject',
    });
  });

  it('puts the clause the playbook lacks under "Not in the playbook", and the missing one under its own heading', () => {
    const playbook = { id: 'pb', artifactId: 'art', name: 'NDA', rules: [{ id: 'cl_KBeKL', title: 'Mutuality and Purpose' }] };
    const review = getReview({ clauses, chosenRow: playbook, playbookId: 'pb' });

    const sections = toClauseSections(review?.clauses ?? []);

    expect(sections.map((section) => [section.id, section.clauses.map((clause) => clause.title)])).toEqual([
      ['scored', ['Confidentiality Exclusions', 'Mutuality and Purpose', 'Permitted Use and Standard of Care']],
      ['missing', ['Security and Incident Notice']],
      ['uncovered', ['Remedies — Irreparable Harm Acknowledgement']],
    ]);
  });

  it('skips a clause with no title, an unknown position reads as unscored, and a bad record as empty', () => {
    expect(toReviewClause({ title: '  ', position: 'fallback' })).toBeUndefined();
    expect(toReviewClause({ title: 'Term', position: 'baseline' })?.position).toBe('unscored');
    expect(toReviewClauses(null)).toEqual([]);
    expect(toReviewClauses({ properties: { pageInputs: { data: { clauses: 'none' } } } })).toEqual([]);
  });
});
