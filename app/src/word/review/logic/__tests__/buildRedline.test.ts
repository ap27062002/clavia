import { describe, expect, it } from 'vitest';
import { buildRedline, isInsertionOnly, redlineForDisplay, redlineSides } from '../buildRedline';

/** The rebuilt original and the rebuilt replacement, which together are the whole correctness claim. */
const sides = (spans: ReturnType<typeof buildRedline>) => ({
  original: spans
    .filter((span) => span.change !== 'inserted')
    .map((span) => span.text)
    .join(''),
  updated: spans
    .filter((span) => span.change !== 'deleted')
    .map((span) => span.text)
    .join(''),
});

describe('buildRedline', () => {
  it('marks only what changed, and leaves the rest unmarked', () => {
    const spans = buildRedline(
      'Payment due within Net 30 days from invoice date.',
      'Payment due within Net 45 days from invoice date.',
    );

    expect(spans.filter((span) => span.change === 'deleted')).toEqual([
      { text: '30', change: 'deleted' },
    ]);
    expect(spans.filter((span) => span.change === 'inserted')).toEqual([
      { text: '45', change: 'inserted' },
    ]);
  });

  // The property that matters more than any single expectation: dropping the insertions must give
  // back the original exactly, and dropping the deletions the replacement exactly — character for
  // character, whitespace included. A redline that cannot reproduce both sides is lying about one.
  it.each([
    ['Payment due within Net 30 days.', 'Payment due within Net 45 days.'],
    ['Governed by the laws of the State of California.', 'Governed by the laws of Delaware.'],
    ['', 'A wholly new clause.'],
    ['A clause being removed entirely.', ''],
    ['Identical wording.', 'Identical wording.'],
    ['  leading and trailing  ', '  leading and  trailing  '],
    ['Clause 1.\n\nClause 2.', 'Clause 1.\n\nClause 2 revised.'],
  ])('rebuilds both sides exactly: %j → %j', (original, updated) => {
    const spans = buildRedline(original, updated);

    expect(sides(spans)).toEqual({ original, updated });
  });

  it('keeps punctuation separate, so one comma does not redline the whole word', () => {
    const spans = buildRedline('the Agreement, and', 'the Agreement; and');

    expect(spans.filter((span) => span.change === 'deleted')).toEqual([
      { text: ',', change: 'deleted' },
    ]);
    expect(spans.filter((span) => span.change === 'inserted')).toEqual([
      { text: ';', change: 'inserted' },
    ]);
  });

  it('merges a changed phrase into one span rather than one per token', () => {
    const spans = buildRedline('The fee is $100.', 'The fee is free.');

    // '$' and '100' are two adjacent tokens with no whitespace between them, so merge() has real
    // work to do: without it they strike through as two separate spans.
    expect(spans.filter((span) => span.change === 'deleted')).toEqual([
      { text: '$100', change: 'deleted' },
    ]);
  });

  it('marks identical text as entirely unchanged', () => {
    const spans = buildRedline('No change at all.', 'No change at all.');

    expect(spans.every((span) => span.change === undefined)).toBe(true);
  });

  it('is empty for two empty clauses, rather than a pair of empty spans', () => {
    expect(buildRedline('', '')).toEqual([]);
  });

  it('puts the deletion first on a straight replacement, as the reference does', () => {
    const spans = buildRedline('California', 'Delaware');

    expect(spans).toEqual([
      { text: 'California', change: 'deleted' },
      { text: 'Delaware', change: 'inserted' },
    ]);
  });

  it('falls back to one replacement when the clauses are too large to diff exactly', () => {
    // over the 4M-cell cap: ~2100 tokens each side, and entirely different so nothing aligns
    const original = Array.from({ length: 2100 }, (_, i) => `alpha${i}`).join(' ');
    const updated = Array.from({ length: 2100 }, (_, i) => `beta${i}`).join(' ');

    const spans = buildRedline(original, updated);

    expect(spans).toEqual([
      { text: original, change: 'deleted' },
      { text: updated, change: 'inserted' },
    ]);
    // the fallback still reproduces both sides, which is the one guarantee it must keep
    expect(sides(spans)).toEqual({ original, updated });
  });
});

/*
 * `isInsertionOnly` — the one thing the card reads off a redline besides its words.
 *
 * Frame `15244:296874` is why it exists: a clause the playbook expects and the document does not
 * contain produces a proposal with nothing struck through and nothing left standing, and the card
 * draws differently for it — the chip says "Insert preferred wording" and no comment composer is
 * offered, because none of the other side's wording is being changed.
 */
describe('isInsertionOnly', () => {
  it('is true for a proposal that only adds text', () => {
    expect(isInsertionOnly([{ text: 'Customer is the controller.', change: 'inserted' }])).toBe(
      true,
    );
  });

  // what `buildRedline` returns for a clause the document does not contain at all
  it('is true for the redline a missing clause produces', () => {
    expect(isInsertionOnly(buildRedline('', 'Customer is the controller.'))).toBe(true);
  });

  it('is false where anything is struck through', () => {
    expect(
      isInsertionOnly([
        { text: 'Thirty (30) days', change: 'inserted' },
        { text: 'at any time', change: 'deleted' },
      ]),
    ).toBe(false);
  });

  // unchanged text means there IS wording in the document to redline against
  it('is false where any text is left standing', () => {
    expect(
      isInsertionOnly([
        { text: 'Either party may terminate' },
        { text: ' on notice', change: 'inserted' },
      ]),
    ).toBe(false);
  });

  // an empty proposal is not an insertion: there is nothing there at all
  it('is false for an empty redline', () => {
    expect(isInsertionOnly([])).toBe(false);
  });
});

/**
 * The exact spans the analysis automation wrote for clause `cl_6p8pt`, copied off the stored review.
 *
 * It is the whole reason `redlineSides` exists: this producer drops the spaces BETWEEN its runs, so
 * plain concatenation searches Word for `'The Recipient shall notassignits rights…'`, finds nothing,
 * and the apply silently does not happen.
 */
const SPACELESS = [
  { text: 'The Recipient shall not', change: 'deleted' as const },
  { text: 'Neither party may', change: 'inserted' as const },
  { text: 'assign' },
  {
    text: 'its rights, or delegate any performance, under this Agreement',
    change: 'deleted' as const,
  },
  { text: 'without' },
  { text: 'the', change: 'deleted' as const },
  { text: 'prior written' },
  { text: 'consent, except that', change: 'inserted' as const },
  { text: 'consent' },
  { text: 'is not required for assignment/transfer', change: 'inserted' as const },
  { text: 'of' },
  { text: 'majority stock or substantially all assets related to', change: 'inserted' as const },
  { text: 'the' },
  { text: 'Discloser.', change: 'deleted' as const },
  { text: 'Purpose in a merger, acquisition, or asset sale.', change: 'inserted' as const },
];

/** The same clause's `clauseText` on that record — what the document actually says. */
const DOCUMENT_WORDING =
  'The Recipient shall not assign its rights, or delegate any performance, under this Agreement without the prior written consent of the Discloser.';

describe('redlineSides', () => {
  it('rebuilds the document wording exactly from spaceless spans', () => {
    expect(redlineSides(SPACELESS, ' ')?.current).toBe(DOCUMENT_WORDING);
  });

  it('rebuilds the proposal from spaceless spans without running words together', () => {
    expect(redlineSides(SPACELESS, ' ')?.proposed).toBe(
      'Neither party may assign without prior written consent, except that consent is not required for assignment/transfer of majority stock or substantially all assets related to the Purpose in a merger, acquisition, or asset sale.',
    );
  });

  it('adds no separator to spans that carry their own whitespace', () => {
    const spans = buildRedline(
      'Payment due within Net 30 days.',
      'Payment due within Net 45 days.',
    );

    expect(redlineSides(spans, '')).toEqual({
      current: 'Payment due within Net 30 days.',
      proposed: 'Payment due within Net 45 days.',
    });
  });

  it('answers nothing where there is nothing to anchor to', () => {
    expect(redlineSides([], '')).toBeUndefined();
    expect(redlineSides([{ text: 'unchanged throughout' }], '')).toBeUndefined();
  });
});

describe('redlineForDisplay', () => {
  it('separates spaceless runs so the drawn redline does not run words together', () => {
    expect(
      redlineForDisplay(SPACELESS, ' ')
        .map((span) => span.text)
        .join(''),
    ).toBe(
      'The Recipient shall not Neither party may assign its rights, or delegate any performance, under this Agreement without the prior written consent, except that consent is not required for assignment/transfer of majority stock or substantially all assets related to the Discloser. Purpose in a merger, acquisition, or asset sale.',
    );
  });

  it('never marks a separator it added, so nothing is struck through that was not edited', () => {
    const added = redlineForDisplay(SPACELESS, ' ').filter((span) => span.text === ' ');

    expect(added.length).toBeGreaterThan(0);
    expect(added.every((span) => span.change === undefined)).toBe(true);
  });

  it('leaves whitespace-carrying spans exactly as they are', () => {
    const spans = buildRedline('for a period of three years', 'for a period of five years');

    expect(redlineForDisplay(spans, '')).toBe(spans);
  });
});

/**
 * The production path, composed exactly as the viewer composes it.
 *
 * The round-trip assertions above use a test-local `sides()` that joins differently, so they do
 * not protect the path that actually writes to the document. These do: `buildRedline` emits spans
 * that carry their own whitespace, the read edge records that as `''`, and `redlineSides` must
 * hand Word back the two wordings character for character.
 */
describe('redlineSides over buildRedline, the way the viewer composes them', () => {
  it.each([
    ['The fee is $100.', 'The fee is $200.'],
    [
      'Payment due within Net 30 days from invoice date.',
      'Payment due within Net 45 days from invoice date.',
    ],
    ['Governed by the laws of the State of California.', 'Governed by the laws of Delaware.'],
    ['Notice: thirty (30) days.', 'Notice: sixty (60) days.'],
    ['Clause 1.\n\nClause 2.', 'Clause 1.\n\nClause 2 revised.'],
    ['  leading and trailing  ', '  leading and  trailing  '],
  ])('rebuilds both wordings exactly: %j → %j', (original, updated) => {
    expect(redlineSides(buildRedline(original, updated), '')).toEqual({
      current: original,
      proposed: updated,
    });
  });

  // the one that caught the heuristic: no span in this redline carries any whitespace at all, so
  // every guess re-joined it with spaces and sent Word `The fee is $ 200 .`
  it('does not insert spaces around punctuation', () => {
    const sides = redlineSides(buildRedline('The fee is $100.', 'The fee is $200.'), '');

    expect(sides?.proposed).toBe('The fee is $200.');
    expect(sides?.proposed).not.toContain('$ 200');
    expect(sides?.proposed).not.toContain(' .');
  });
});
