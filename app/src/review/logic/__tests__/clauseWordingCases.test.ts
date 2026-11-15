import { describe, expect, it } from 'vitest';

import '../../../word/engine/accept/__tests__/helpers/fakeWindow';
import type { ReviewClauseRow } from '@/data/contracts';

import { applyClause } from '../../../word/engine/apply/applyClause';
import { FakeDocument, installFakeWord } from '../../../word/dev/fakeWord';
import { isInsertionOnly } from '../buildRedline';
import { clauseWordingFromQuotes } from '../clauseWording';
import { toEngineClause, toReviewedClause } from '../reviewClauses';
import { toReviewClauseFromRow, toReviewClausesFromRows } from '../reviewClauseRows';
import { sectionNumbersFor, type NumberedParagraph } from '../sectionNumbers';

// LB-841: the cases a lawyer's contract throws at a clause sent with no wording (quotes in another
// clause, mirrored twins, abbreviations, tables, lists, long documents), each run through the
// card and Apply on the fake Word document.

function docOf(paragraphs: string[]): FakeDocument {
  const doc = new FakeDocument({
    author: 'Dev Reviewer',
    url: 'https://fake-word.local/documents/test.docx',
    paragraphs: paragraphs.map((text) => ({ runs: [text] })),
  });
  installFakeWord(globalThis, doc);
  return doc;
}

function currentParagraphs(doc: FakeDocument): string[] {
  return doc.currentText(0, doc.length - 1).split('\r');
}

const rowFor = (overrides: Partial<ReviewClauseRow>): ReviewClauseRow => ({
  id: 'r1',
  clause_key: 'c-rc-1',
  contract: 'c',
  n: 1,
  heading: 'Clause',
  text: '',
  original: '',
  status: 'walkaway',
  summary: '',
  reasoning: [],
  segments: [],
  options: [{ key: 'suggested', label: 'Fallback', text: 'placeholder' }],
  ...overrides,
});

describe('1. QA case: curly quotes / em dash, exact substring quote', () => {
  const DOC = [
    '11. Term and Termination',
    '11.2 This Agreement or any Subscription may be terminated by either party upon thirty (30) days’ written notice — without cause.',
    '12. Governing Law',
  ].join('\r');
  const PROPOSAL = '11.2 This Agreement or any Subscription may be terminated by either party upon sixty (60) days written notice, without cause.';

  it('finds the clause, strips the number, and Apply replaces it cleanly', async () => {
    const wording = clauseWordingFromQuotes(DOC, ['may be terminated by either party'], [PROPOSAL]);
    expect(wording).toBe(
      'This Agreement or any Subscription may be terminated by either party upon thirty (30) days’ written notice — without cause.',
    );

    const doc = docOf(['11. Term and Termination', wording!, '12. Governing Law']);
    const applied = await applyClause({
      clause: { id: 'c1', title: 'Term', diffHtml: '', clauseText: wording, proposedText: withoutNumber(PROPOSAL) },
      records: {},
      mode: 'tracked',
    });
    expect(applied.code).toBe('done');
    expect(currentParagraphs(doc).some((p) => p.includes('sixty (60) days'))).toBe(true);
  });
});

function withoutNumber(text: string) {
  return text.replace(/^\s*\d+(?:\.\d+)*[.)]?\s*/, '');
}

describe('2. quote in a different clause than the one the proposal rewrites', () => {
  const DOC = [
    '4. Fees',
    'All invoices referencing clause 9 must be paid within thirty days.',
    '9. Limitation of Liability',
    'The total liability under this Agreement shall not exceed the fees paid in the prior twelve months.',
  ].join('\r');
  const PROPOSAL = 'The total liability under this Agreement shall not exceed the fees paid in the prior six months.';

  it('does not pick the Fees clause merely because a reason quotes "clause 9" inside it', () => {
    const wording = clauseWordingFromQuotes(DOC, ['must be paid within thirty days'], [PROPOSAL]);
    expect(wording).toBeUndefined();
  });

  it('picks the right clause once its own quote is given', () => {
    const wording = clauseWordingFromQuotes(DOC, ['shall not exceed the fees paid'], [PROPOSAL]);
    expect(wording).toBe('The total liability under this Agreement shall not exceed the fees paid in the prior twelve months.');
  });
});

describe('3. two near-identical mirrored indemnity clauses', () => {
  const DOC = [
    'The Customer shall indemnify the Supplier against all claims arising from the Customer’s breach of this Agreement.',
    'The Supplier shall indemnify the Customer against all claims arising from the Supplier’s breach of this Agreement.',
  ].join('\r');
  const PROPOSAL =
    'The Customer shall indemnify the Supplier against all claims, capped at the fees paid, arising from the Customer’s breach of this Agreement.';

  it('finds nothing when the quote could belong to either twin equally', () => {
    const wording = clauseWordingFromQuotes(DOC, ['arising from the'], [PROPOSAL]);
    expect(wording).toBeUndefined();
  });

  // NOTE: even a quote that substring-matches only ONE twin still comes back undefined here,
  // because the rival-similarity check (CLEAR_MARGIN) compares the WHOLE sentence's word overlap
  // against the proposal, and mirrored indemnity clauses share almost every word. This is the
  // conservative "finds nothing rather than the wrong one" behaviour working as designed, not a
  // false positive -- but it means a uniquely-quoted twin can still fail to resolve.
  it('a quote unique to one twin still fails safe, because the twins are too alike', () => {
    const wording = clauseWordingFromQuotes(DOC, ['Customer shall indemnify the Supplier'], [PROPOSAL]);
    expect(wording).toBeUndefined();
  });
});

describe('4. multi-sentence clause: whole-paragraph vs one-sentence rewrite, applied', () => {
  const PARA =
    'Confidential Information means any non-public information disclosed by either party. ' +
    'The Receiving Party shall protect it using reasonable care. ' +
    'This obligation survives termination for five years.';
  const DOC = ['1. Definitions', PARA, '2. Term'].join('\r');

  // the proposal rewrites sentences 1 and 2 and leaves out 3: the wording widens to 1 and 2 only,
  // so Apply never strikes the sentence the proposal does not carry over
  it('widens only to the sentences the proposal carries over, and Apply keeps the untouched one', async () => {
    const proposal =
      'Confidential Information means any information disclosed in writing by either party. ' +
      'The Receiving Party shall protect it using the same care it uses for its own information.';
    const wording = clauseWordingFromQuotes(DOC, ['protect it using reasonable care'], [proposal]);
    expect(wording).toBe(
      'Confidential Information means any non-public information disclosed by either party. The Receiving Party shall protect it using reasonable care.',
    );

    const doc = docOf(['1. Definitions', PARA, '2. Term']);
    const applied = await applyClause({
      clause: { id: 'c1', title: 'Confidentiality', diffHtml: '', clauseText: wording, proposedText: proposal },
      records: {},
      mode: 'tracked',
    });
    expect(applied.code).toBe('done');
    const text = currentParagraphs(doc).find((p) => p.includes('Confidential Information'))!;
    expect(text).toContain('This obligation survives termination for five years.');
    expect(text).toContain('the same care it uses for its own information');
  });

  it('stays to one sentence when the proposal only rewrites that sentence', () => {
    const proposal = 'The Receiving Party shall protect it using at least the same care it uses for its own confidential information.';
    const wording = clauseWordingFromQuotes(DOC, ['protect it using reasonable care'], [proposal]);
    expect(wording).toBe('The Receiving Party shall protect it using reasonable care.');
  });
});

describe('5. abbreviations do not cut the clause', () => {
  it('"Acme Inc.", "Sec.", "e.g.", "U.S." all stay inside one sentence', () => {
    const doc =
      'Acme Inc. shall comply with Sec. 4.2 of this Agreement, e.g. export controls under U.S. law, in all dealings. This clause survives termination.';
    const proposal = 'Acme Inc. shall comply with Sec. 4.2 of this Agreement, e.g. export controls under U.S. and EU law, in all dealings.';
    const wording = clauseWordingFromQuotes(doc, ['shall comply with Sec'], [proposal]);
    expect(wording).toBe('Acme Inc. shall comply with Sec. 4.2 of this Agreement, e.g. export controls under U.S. law, in all dealings.');
  });
});

describe('6. table cells, auto-numbered lists, lettered sub-items', () => {
  it('reads a table row as separate cells (tabs), not one blob', () => {
    const doc = 'Term\tThis Agreement lasts one year.\tLiability\tThe Supplier’s total liability is unlimited.';
    const wording = clauseWordingFromQuotes(doc, ['total liability is unlimited'], ['The total liability is capped.']);
    expect(wording).toBe('The Supplier’s total liability is unlimited.');
  });

  it('an auto-numbered paragraph (number not typed in text) is still found and its number read separately', () => {
    const paragraphs: NumberedParagraph[] = [
      { text: 'Term', list: '9' },
      { text: 'The Supplier’s total liability is unlimited.' },
    ];
    expect(sectionNumbersFor(paragraphs, ['The Supplier’s total liability is unlimited.'])).toEqual(['9']);
  });

  it('a typed section number in the text is found via TYPED_NUMBER and stripped from the wording', () => {
    const doc = '9.2 The Supplier’s total liability is unlimited.';
    const wording = clauseWordingFromQuotes(doc, ['total liability is unlimited'], ['The total liability is capped.']);
    expect(wording).toBe('The Supplier’s total liability is unlimited.');
  });

  it('a lettered sub-item "(a)" is kept as part of the sentence, not treated as a heading break', () => {
    const doc = '(a) the Supplier shall indemnify the Customer against direct losses only.';
    const wording = clauseWordingFromQuotes(doc, ['shall indemnify the Customer'], ['(a) the Supplier shall indemnify the Customer against all losses.']);
    expect(wording).toBe('(a) the Supplier shall indemnify the Customer against direct losses only.');
  });
});

describe('7. degenerate inputs and performance', () => {
  it('empty quote array, reasoning not an array, documentText undefined all yield undefined safely', () => {
    expect(clauseWordingFromQuotes('some text.', [], ['proposal'])).toBeUndefined();
    expect(clauseWordingFromQuotes(undefined, ['x'], ['proposal'])).toBeUndefined();
    const row = rowFor({ reasoning: 'not-an-array' as unknown as ReviewClauseRow['reasoning'] });
    expect(toReviewClauseFromRow(row, 'some document text.')?.clauseText).toBeUndefined();
  });

  // short numbers are not telling words (wordsOf keeps words of 3 letters or more), so clauses
  // that differ only by one find nothing rather than risk the wrong one
  it('fails safe on clauses that differ only by a one- or two-digit number (short numbers are not telling words)', () => {
    const minimal = [
      'Clause 0: the party number 0 shall perform obligation 0 without delay and in good faith.',
      'Clause 1: the party number 1 shall perform obligation 1 without delay and in good faith.',
    ].join('\r');
    const wording = clauseWordingFromQuotes(
      minimal,
      ['shall perform obligation 0 without delay'],
      ['the party number 0 shall perform obligation 0 promptly and in good faith.'],
    );
    // unsure finds nothing: the card fails safe as before, never on the wrong clause
    expect(wording).toBeUndefined();
  });

  it('2,000 paragraphs and 40 clauses with no wording are looked for inside 200ms (the document is read once)', { retry: 2 }, () => {
    const paragraphs: string[] = [];
    const targets: { quote: string; proposal: string }[] = [];
    for (let i = 0; i < 2000; i += 1) {
      if (i % 50 === 0) {
        const n = i / 50;
        const text = `Clause ${n}: the party number ${n} shall perform obligation ${n} without delay and in good faith.`;
        paragraphs.push(text);
        targets.push({
          quote: `shall perform obligation ${n} without delay`,
          proposal: `the party number ${n} shall perform obligation ${n} promptly and in good faith.`,
        });
      } else {
        paragraphs.push(`Filler paragraph number ${i} with unrelated boilerplate words about the Agreement.`);
      }
    }
    const documentText = paragraphs.join('\r');
    // the fastest of three rounds: what the look costs, not what the rest of a busy test run takes
    const rounds = [0, 1, 2].map(() => {
      const start = performance.now();
      for (const target of targets) clauseWordingFromQuotes(documentText, [target.quote], [target.proposal]);
      return performance.now() - start;
    });
    expect(Math.min(...rounds)).toBeLessThan(200);
  });
});

describe('8. rows that already have text/original/segments: unchanged output (regression)', () => {
  it('a row with `text` set ignores documentText entirely', () => {
    const row = rowFor({ text: 'The agreed wording.', reasoning: [{ text: 'x', quote: 'total liability is unlimited' }] });
    const withDoc = toReviewClauseFromRow(row, 'The Supplier’s total liability is unlimited.');
    const withoutDoc = toReviewClauseFromRow(row);
    expect(withDoc?.clauseText).toBe('The agreed wording.');
    expect(withDoc?.clauseText).toBe(withoutDoc?.clauseText);
  });

  it('a row with `original` set (no text, no segments) ignores documentText too', () => {
    const row = rowFor({ original: 'The old wording.', reasoning: [{ text: 'x', quote: 'old wording' }] });
    const withDoc = toReviewClauseFromRow(row, 'The old wording is here.');
    expect(withDoc?.clauseText).toBe('The old wording.');
  });
});

describe('9. position handling: missing stays with no wording, acceptable with no proposal finds nothing', () => {
  it('a missing-position row never gets wording from the document', () => {
    const row = rowFor({ status: 'missing', reasoning: [{ text: 'x', quote: 'total liability is unlimited' }] });
    expect(toReviewClauseFromRow(row, 'The Supplier’s total liability is unlimited.')?.clauseText).toBeUndefined();
  });

  it('a preferred row with no proposal wording (empty options) finds nothing even with a good quote', () => {
    const row = rowFor({ status: 'preferred', options: [], reasoning: [{ text: 'x', quote: 'total liability is unlimited' }] });
    expect(toReviewClauseFromRow(row, 'The Supplier’s total liability is unlimited.')?.clauseText).toBeUndefined();
  });
});

describe('10. findProgress vs findWritten: same row id, consistent wording across polls', () => {
  const DOC = ['9.2 The Supplier’s total liability is unlimited.'].join('\r');
  const row = rowFor({
    reasoning: [{ text: 'x', quote: 'total liability is unlimited' }],
    options: [{ key: 'suggested', label: 'Fallback', text: 'The Supplier’s total liability is capped at the fees paid in the prior twelve months.' }],
  });

  it('toReviewClausesFromRows gives the same clause id and wording whether called as a progress poll or the final read', () => {
    const progress = toReviewClausesFromRows([row], DOC);
    const final = toReviewClausesFromRows([row], DOC);
    expect(progress).toHaveLength(1);
    expect(progress[0]!.id).toBe(final[0]!.id);
    expect(progress[0]!.clauseText).toBe(final[0]!.clauseText);
  });

  it('a poll taken before the document was read (readText undefined) finds no wording, but a later poll with it does, without changing the clause id', () => {
    const early = toReviewClausesFromRows([row], undefined);
    const later = toReviewClausesFromRows([row], DOC);
    expect(early[0]!.id).toBe(later[0]!.id);
    expect(early[0]!.clauseText).toBeUndefined();
    expect(later[0]!.clauseText).toBe('The Supplier’s total liability is unlimited.');
  });
});

describe('card wiring: section number, isInsertionOnly, Apply with comment', () => {
  const DOC = ['9.2 The Supplier’s total liability is unlimited.'].join('\r');
  const row = rowFor({
    heading: 'Limitation of liability',
    reasoning: [{ text: 'x', quote: 'total liability is unlimited' }],
    options: [{ key: 'suggested', label: 'Fallback', text: 'The Supplier’s total liability is capped at the fees paid in the prior twelve months.' }],
  });

  it('end to end: section number found, redline not insertion-only, Apply replaces the old wording', async () => {
    const clause = toReviewClauseFromRow(row, DOC)!;
    expect(sectionNumbersFor([{ text: DOC }], [clause.clauseText])).toEqual(['9.2']);

    const reviewed = toReviewedClause(clause);
    const suggestion = reviewed.detail?.suggestion;
    expect(suggestion).toBeDefined();
    expect(isInsertionOnly(suggestion!.redline)).toBe(false);

    const engine = toEngineClause(clause);
    const doc = docOf(['9.2 The Supplier’s total liability is unlimited.']);
    const applied = await applyClause({ clause: engine, records: {}, mode: 'tracked' });
    expect(applied.code).toBe('done');
    expect(currentParagraphs(doc).some((p) => p.includes('capped at the fees paid'))).toBe(true);
  });
});
