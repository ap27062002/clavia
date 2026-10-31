import { describe, expect, it } from 'vitest';
import { buildFinalPlan, editsTrace, resolvePoint } from '../map/finalPlan';
import { classifyPieces, resolveNarrowing } from '../map/narrow';
import { type Piece, splitPieces, widenOverGaps } from '../map/pieces';
import { mapWords, type ParagraphLayout } from '../map/wordMap';

describe('mapWords (STEP 9)', () => {
  it("places each Word word by its clean text: 'Albertathe' -> 'the'", () => {
    const before = 'law of the State';
    const map = mapWords({
      before,
      layout: { starts: [0], lengths: [before.length] },
      words: [
        [
          { displayed: 'law' },
          { displayed: 'of' },
          { displayed: 'Albertathe', reviewed: 'the' },
          { displayed: 'State' },
        ],
      ],
    });
    expect(map.words[0]?.map((word) => [word.from, word.to, word.clean])).toEqual([
      [0, 3, true],
      [4, 6, true],
      [7, 10, false],
      [11, 16, true],
    ]);
    expect(map.gaps[0]).toEqual([]);
  });

  it('records leading text no Word word covers (an automatic label) as a phantom gap, and refuses an edit there', () => {
    const before = '8. Return all materials';
    const layout = { starts: [0], lengths: [before.length] };
    const map = mapWords({
      before,
      layout,
      words: [[{ displayed: 'Return' }, { displayed: 'all' }, { displayed: 'materials' }]],
    });
    expect(map.gaps[0]).toEqual([{ from: 0, to: 3, words: [], phantom: true }]);
    const pieces = splitPieces([{ from: 0, to: 9, text: 'Destroy' }], layout, before);
    expect(widenOverGaps(pieces, map, layout, before)).toBe(0);
  });

  it('widens an edit over words Word could not line up', () => {
    const before = 'law of New York State';
    const layout = { starts: [0], lengths: [before.length] };
    // a stacked multi-round redline Word reports as one word it cannot line up
    const words = [
      { displayed: 'law' },
      { displayed: 'of' },
      { displayed: 'NewYorkTexas' },
      { displayed: 'State' },
    ];
    const map = mapWords({ before, layout, words: [words] });
    expect(map.gaps[0]).toEqual([{ from: 6, to: 16, words: [2], phantom: false }]);
    const pieces = splitPieces([{ from: 7, to: 15, text: 'Texas' }], layout, before);
    expect(widenOverGaps(pieces, map, layout, before)).toBeUndefined();
    expect(pieces[0]).toMatchObject({ from: 6, to: 16, text: ' Texas ' });
  });
});

describe('splitPieces (STEP 10)', () => {
  it('gives a straddling op its text on the piece that replaces words', () => {
    const before = 'AGREEMENT\nThis Agreement';
    const layout = { starts: [0, 10], lengths: [9, 14] };
    const pieces = splitPieces([{ from: 9, to: 14, text: 'Recipient' }], layout, before);
    expect(pieces.map((piece) => [piece.para, piece.from, piece.to, piece.text])).toEqual([
      [1, 10, 14, 'Recipient'],
    ]);
  });

  it('turns a new line into a new paragraph carrying the rest of the old one', () => {
    const before = 'Recipient shall return all materials.';
    const pieces = splitPieces(
      [{ from: 23, to: 23, text: 'promptly\nand ' }],
      { starts: [0], lengths: [before.length] },
      before,
    );
    expect(pieces[0]).toMatchObject({
      text: 'promptly',
      to: before.length,
      newParas: ['and all materials.'],
    });
  });
});

describe('narrowing and the final plan', () => {
  const before = 'State of Arizona, without';
  const layout = { starts: [0], lengths: [before.length] };
  const map = mapWords({
    before,
    layout,
    words: [
      [
        { displayed: 'State' },
        { displayed: 'of' },
        { displayed: 'Arizona,' },
        { displayed: 'without' },
      ],
    ],
  });

  it('keeps a mid-word edge when the search hits once, and widens to the word otherwise', () => {
    const narrowed = splitPieces([{ from: 9, to: 16, text: 'Texas' }], layout, before);
    const narrowing = classifyPieces(narrowed, map, before);
    expect(narrowing.requests).toEqual([{ para: 0, wordIndex: 2, text: ',' }]);
    resolveNarrowing(narrowed, narrowing, [true], before);
    expect(narrowed[0]).toMatchObject({
      kind: 'replace',
      from: 9,
      to: 16,
      text: 'Texas',
      endRequest: 0,
    });

    const widened = splitPieces([{ from: 9, to: 16, text: 'Texas' }], layout, before);
    resolveNarrowing(widened, classifyPieces(widened, map, before), [false], before);
    expect(widened[0]).toMatchObject({ from: 9, to: 17, text: 'Texas,' });
    expect(editsTrace(buildFinalPlan(widened, layout, before))).toBe('r');
  });

  it('orders edits right to left and rewrites a paragraph no word matched as one edit', () => {
    const twoParas = 'first para\nsecond para';
    const twoLayout = { starts: [0, 11], lengths: [10, 11] };
    const pieces = splitPieces(
      [
        { from: 0, to: 5, text: 'one' },
        { from: 11, to: 17, text: 'two' },
      ],
      twoLayout,
      twoParas,
    );
    pieces[0].kind = 'rewritePara';
    pieces[1].kind = 'replace';
    const finalPlan = buildFinalPlan(pieces, twoLayout, twoParas);
    expect(finalPlan.map((piece) => [piece.para, piece.kind, piece.text])).toEqual([
      [1, 'replace', 'two'],
      [0, 'rewritePara', 'one para'],
    ]);
  });
});

describe('resolvePoint', () => {
  const words = [
    { from: 0, to: 3, wordIndex: 0, clean: true },
    { from: 4, to: 6, wordIndex: 1, clean: true },
  ];

  it('hangs a start between words on the word before, an end on the word after', () => {
    expect(resolvePoint(words, 0, 'start')).toEqual({ type: 'wordStart', wordIndex: 0 });
    expect(resolvePoint(words, 3, 'end')).toEqual({ type: 'wordEnd', wordIndex: 0 });
    expect(resolvePoint(words, 3, 'start')).toEqual({ type: 'wordEnd', wordIndex: 0 });
    expect(resolvePoint(words, 7, 'end')).toEqual({ type: 'paraEnd' });
    expect(resolvePoint([], 0, 'start')).toEqual({ type: 'paraStart' });
  });
});

describe('a proposal that splits a paragraph AND edits it later', () => {
  // the text each planned edit leaves in the document, written right to left as the engine does
  function writePlan(before: string, layout: ParagraphLayout, plan: Piece[]): string {
    const paras = layout.starts.map((start, para) =>
      before.slice(start, start + layout.lengths[para]),
    );
    const added = new Map<number, string[]>();
    for (const piece of plan) {
      const start = layout.starts[piece.para];
      const text = paras[piece.para];
      paras[piece.para] =
        text.slice(0, piece.from - start) + piece.text + text.slice(piece.to - start);
      if (piece.newParas) added.set(piece.para, piece.newParas);
    }
    return paras.flatMap((text, para) => [text, ...(added.get(para) ?? [])]).join('\n');
  }

  it('writes both: the new line, and the later wording changed in the text that moved with it', () => {
    const before =
      'Payment is due 30 days after the invoice. Late fees accrue at two percent monthly.';
    const layout = { starts: [0], lengths: [before.length] };
    const ops = [
      { from: 41, to: 41, text: '\nInterest is simple, not compounded.' },
      { from: 62, to: 65, text: 'five' },
    ];
    const plan = buildFinalPlan(splitPieces(ops, layout, before), layout, before);
    expect(writePlan(before, layout, plan)).toBe(
      'Payment is due 30 days after the invoice.\nInterest is simple, not compounded.' +
        ' Late fees accrue at five percent monthly.',
    );
  });

  it('keeps a second split in the same paragraph as its own new line', () => {
    const before = 'One. Two. Three.';
    const layout = { starts: [0], lengths: [before.length] };
    const ops = [
      { from: 4, to: 4, text: '\nTwo and a half.' },
      { from: 9, to: 9, text: '\nAlso.' },
    ];
    const plan = buildFinalPlan(splitPieces(ops, layout, before), layout, before);
    expect(writePlan(before, layout, plan)).toBe('One.\nTwo and a half. Two.\nAlso. Three.');
  });
});
