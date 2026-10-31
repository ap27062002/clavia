import { describe, expect, it } from 'vitest';
import { wordsOf } from '../pure/acceptText';
import {
  clauseWindowOf,
  keptCounts,
  pendingDiff,
  selectTargets,
  uniqueChanges,
} from '../pure/clauseWindow';
import { insertionAt, paraOf } from './helpers/fixtures';

const CLAUSE = wordsOf('The Supplier shall deliver the goods within thirty days.');
const SHARED =
  'The Supplier shall deliver the goods within thirty days. Payment is due on receipt of the invoice issued by the Buyer to the Supplier at month end.';

describe('clauseWindowOf', () => {
  it('counts a paragraph that is mostly clause wording as a whole', () => {
    const para = paraOf(0, 'The Supplier shall deliver the goods within thirty days, always.');
    expect(clauseWindowOf(para, CLAUSE, [])).toEqual({
      start: 0,
      end: para.display.length,
      whole: true,
    });
  });

  it('keeps only the clause sentence of a paragraph shared with another clause', () => {
    const para = paraOf(0, SHARED);
    expect(clauseWindowOf(para, CLAUSE, [])).toEqual({
      start: 0,
      end: SHARED.indexOf('.'),
      whole: false,
    });
  });

  it('stretches to the paragraph edge over 2 stray words, not over 3', () => {
    const twoStray = `Section 4. ${SHARED}`;
    expect(clauseWindowOf(paraOf(0, twoStray), CLAUSE, []).start).toBe(0);
    const threeStray = `Under Section 4. ${SHARED}`;
    expect(clauseWindowOf(paraOf(0, threeStray), CLAUSE, []).start).toBe(threeStray.indexOf('The'));
  });
});

describe('selectTargets', () => {
  const para = paraOf(0, SHARED);
  const windows = { 0: clauseWindowOf(para, CLAUSE, []) };
  const displays = { 0: SHARED };

  it('leaves a change on the far side of a full stop to the next sentence', () => {
    const inside = insertionAt(0, SHARED, 'thirty');
    const nextSentence = insertionAt(0, SHARED, 'Payment');
    const targets = selectTargets({
      unique: [inside, nextSentence],
      windows,
      displays,
      includeOwn: false,
    });
    expect([...targets]).toEqual([inside]);
  });

  it('takes a change that touches the window with only spaces between, and one chained to it', () => {
    const display =
      'The Supplier shall deliver the goods within thirty days promptly now. Payment is due on receipt of the invoice issued by the Buyer to the Supplier.';
    const touching = insertionAt(0, display, 'promptly');
    const chained = insertionAt(0, display, 'now');
    const bounds = clauseWindowOf(paraOf(0, display), CLAUSE, [
      [touching.off, touching.off + touching.len],
      [chained.off, chained.off + chained.len],
    ]);
    const targets = selectTargets({
      unique: [chained, touching],
      windows: { 0: bounds },
      displays: { 0: display },
      includeOwn: false,
    });
    expect(targets.has(touching)).toBe(true);
    expect(targets.has(chained)).toBe(true);
  });

  it('never targets my own change unless asked, and needs the change inside the clause span', () => {
    const mine = { ...insertionAt(0, SHARED, 'goods'), author: 'Me', mine: true };
    const outsideSpan = { ...insertionAt(0, SHARED, 'deliver'), inSpan: false };
    expect(
      selectTargets({ unique: [mine, outsideSpan], windows, displays, includeOwn: false }).size,
    ).toBe(0);
    expect(selectTargets({ unique: [mine], windows, displays, includeOwn: true }).has(mine)).toBe(
      true,
    );
  });
});

describe('which changes must stay pending', () => {
  it('lists a change once per paragraph spot, once overall when it crosses a paragraph mark, never a probe', () => {
    const base = insertionAt(0, SHARED, 'goods');
    const crossA = { ...base, para: 0, cross: true };
    const crossB = { ...base, para: 1, cross: true, off: 3 };
    const probe = { ...insertionAt(0, SHARED, 'days'), probe: true };
    expect(uniqueChanges([base, { ...base }, crossA, crossB, probe])).toEqual([base, crossA]);
  });

  it('counts kept changes per key and reports targets left and kept changes lost', () => {
    const target = insertionAt(0, SHARED, 'goods');
    const kept = insertionAt(0, SHARED, 'Payment');
    const keep = keptCounts([target, kept, { ...kept }], (change) => change === target);
    expect(keep).toEqual(new Map([[kept.key, 2]]));
    const { left, lost } = pendingDiff(
      new Map([
        [target.key, 1],
        [kept.key, 1],
      ]),
      keep,
    );
    expect(left).toEqual(new Map([[target.key, 1]]));
    expect(lost).toEqual([kept.key]);
  });
});
