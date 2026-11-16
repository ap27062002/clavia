import { describe, expect, it } from 'vitest';
import type { ChangeInfo } from '../collect';
import { collectOurs, groupByTime, SAME_RUN_MS, sessionStartOnWordClock } from '../collect';
import type { Trace } from '../trace';
import type { UndoTexts } from '../types';
import { squashKey } from '../undoText';

const ORIGINAL = 'The Supplier shall deliver the goods within thirty days of the order.';
const PROPOSED =
  'The Supplier shall deliver the goods within fourteen days of the order, at its own cost.';
const texts: UndoTexts = {
  originalText: ORIGINAL,
  updatedText: PROPOSED,
  origSq: squashKey(ORIGINAL),
  propSq: squashKey(PROPOSED),
};

const ME = 'Attorney';
const at = (clock: string) => Date.parse(`2026-10-07T${clock}Z`);
const change = (type: string, text: string, when: number, author = ME): ChangeInfo => ({
  type,
  text,
  author,
  when,
});

// the apply writes all its edits in one batch, within ms of each other
const applyRun = [
  change('Deleted', 'thirty', at('14:20:00.010')),
  change('Added', 'fourteen', at('14:20:00.020')),
  change('Added', ', at its own cost', at('14:20:00.030')),
];

function collect(
  changes: ChangeInfo[],
  sessionStart: number | null = at('13:40:00'),
  hasDate = true,
) {
  const trace: Trace = [];
  return { ...collectOurs({ changes, texts, me: ME, sessionStart }, hasDate, trace), trace };
}

describe('collectOurs', () => {
  it("takes the newest batch and leaves the attorney's earlier comma alone", () => {
    const attorneyComma = change('Added', ',', at('14:05:00'));
    const result = collect([attorneyComma, ...applyRun]);
    expect(result.ours).toEqual([1, 2, 3]);
  });

  it("[P13] takes the batch carrying the proposal's wording, not an edit made after the apply", () => {
    const laterComma = change('Added', ',', at('14:25:00'));
    const result = collect([...applyRun, laterComma]);
    expect(result.ours).toEqual([0, 1, 2]);
  });

  it("never takes the counterparty's redlines", () => {
    const theirs = change('Added', 'fourteen', at('14:20:00.015'), 'Counterparty');
    expect(collect([theirs, ...applyRun]).ours).toEqual([1, 2, 3]);
  });

  it('[P1] a wordless change in the batch goes with it, by timestamp alone', () => {
    const fullStop = change('Deleted', '.', at('14:20:00.040'));
    expect(collect([...applyRun, fullStop]).ours).toEqual([0, 1, 2, 3]);
  });

  it('[P8][P13] never rejects a redline made before this pane session', () => {
    const result = collect(applyRun, at('15:00:00'));
    expect(result.ours).toEqual([]);
    expect(result.trace).toContain('session=stale-skipped');
  });

  it('[P15] takes my format-only changes written in the same run', () => {
    const format = change('Formatted', '', at('14:20:01'));
    const oldFormat = change('Formatted', '', at('14:00:00'));
    const result = collect([...applyRun, format, oldFormat]);
    expect(result.formatOurs).toEqual([3]);
    expect(result.runWindow).toEqual({
      t0: at('14:20:00.010') - SAME_RUN_MS,
      t1: at('14:20:00.030') + SAME_RUN_MS,
    });
  });

  it('[P16] a minute-stamped clock does not sweep in a hand edit made in the same minute', () => {
    // Word desktop stamps revisions to the minute: the apply and the hand edit share a timestamp
    const minuteRun = applyRun.map((entry) => ({ ...entry, when: at('14:20:00.000') }));
    const handEdit = change('Added', 'as the parties may agree', at('14:20:00.000'));
    const result = collect([...minuteRun, handEdit]);
    expect(result.ours).toEqual([0, 1, 2]);
    expect(result.trace).toContain('clock=minute');
  });

  it('falls back to the text test alone without dates', () => {
    const unrelated = change('Added', 'payment terms apply', NaN);
    const undated = applyRun.map((entry) => ({ ...entry, when: NaN }));
    const result = collect([...undated, unrelated], null, false);
    expect(result.ours).toEqual([0, 1, 2]);
    expect(result.runWindow).toBeNull();
    expect(result.trace).toContain('run=no-dates');
  });

  it('[P16] without dates, only the apply’s own signature is rejected', () => {
    // 'the goods' reads like both wordings, so it could be the attorney's own edit
    const eitherSide = change('Added', 'the goods', NaN);
    const undated = applyRun.map((entry) => ({ ...entry, when: NaN }));
    const result = collect([...undated, eitherSide], null, false);
    expect(result.ours).toEqual([0, 1, 2]);
    expect(result.trace).toContain('run=no-dates-strong');
  });
});

describe('groupByTime', () => {
  it('joins changes within SAME_RUN_MS of the previous one and splits beyond it', () => {
    const groups = groupByTime([
      { when: 2 * SAME_RUN_MS, strong: false },
      { when: 0, strong: false },
      { when: SAME_RUN_MS, strong: true },
      { when: 3 * SAME_RUN_MS + 1, strong: false },
    ]);
    expect(groups.map((group) => [group.t0, group.t1, group.count, group.strong])).toEqual([
      [0, 2 * SAME_RUN_MS, 3, true],
      [3 * SAME_RUN_MS + 1, 3 * SAME_RUN_MS + 1, 1, false],
    ]);
  });
});

describe('sessionStartOnWordClock', () => {
  it("moves the pane's start onto Word's clock, less 3 minutes of slack", () => {
    // pane opened 13:40 (browser); Word stamps 'now' 27 minutes ahead of the browser
    const origin = at('13:40:00');
    expect(sessionStartOnWordClock(origin, at('14:07:00'), at('13:40:00'))).toBe(at('14:04:00'));
  });
});

// LB-632: a clause added after the document's last paragraph leaves that paragraph's own mark
// inserted, a change with no words. Word desktop stamps to the minute, so only changes that read
// like the apply's own may be swept: the new mark counts only when the proposal adds paragraphs.
describe('a paragraph mark the apply added', () => {
  const AFTER = 'Each party keeps it secret.';
  const ADDED = 'Customer shall pay all applicable taxes.';
  const addTexts = (updated: string): UndoTexts => ({
    originalText: AFTER,
    updatedText: updated,
    origSq: squashKey(AFTER),
    propSq: squashKey(updated),
  });
  const minute = at('14:20:00');
  const run = [change('Added', '\r', minute), change('Added', ADDED, minute)];

  // NEW 3: rejecting a bare mark joins its paragraph to the next, so it is kept apart, for runUndo to
  // reject only where the next paragraph is left empty
  it('is the apply’s own when the proposal adds a paragraph, also on a minute clock, kept apart as a bare mark', () => {
    const trace: Trace = [];
    const collected = collectOurs({ changes: run, texts: addTexts(`${AFTER}\n${ADDED}`), me: ME, sessionStart: at('13:40:00') }, true, trace);
    expect(collected.ours).toEqual([1]);
    expect(collected.bareMarks).toEqual([0]);
  });

  it('is never swept on a minute clock when the proposal adds no paragraph', () => {
    const trace: Trace = [];
    const collected = collectOurs({ changes: run, texts: addTexts(`${AFTER} ${ADDED}`), me: ME, sessionStart: at('13:40:00') }, true, trace);
    expect(collected.ours).toEqual([1]);
    expect(collected.bareMarks).toEqual([]);
  });
});
