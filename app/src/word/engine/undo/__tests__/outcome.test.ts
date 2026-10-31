import { describe, expect, it } from 'vitest';
import type { ClauseRecord, ClauseRecords, EngineClause } from '../../types';
import { readApplyTrace } from '../applyTrace';
import { isOurComment } from '../comments';
import { commentKeys, resolveUndoTexts } from '../inputs';
import { toOutcome } from '../messages';
import { assessReadBack } from '../readBack';
import { lcsLenCapped } from '../undoText';

const NBSP = String.fromCharCode(0xa0);
const ORIGINAL = 'The Supplier shall deliver the goods promptly, at no cost.';
const PROPOSED = 'The Supplier shall deliver the goods within fourteen days.';

function clauseOf(overrides: Partial<EngineClause> = {}): EngineClause {
  return {
    id: 'c1',
    title: 'Delivery',
    diffHtml: `<p>The Supplier shall deliver the goods <del>promptly, at no cost.</del><ins>within fourteen days.</ins></p>`,
    ...overrides,
  };
}

const applied: ClauseRecord = {
  status: 'applied',
  level: 'success',
  code: 'applied',
  reason: '',
  diag: '',
};

describe('assessReadBack', () => {
  const texts = resolveUndoTexts(clauseOf());

  it('is clean when the clause reads like ORIGINAL again', () => {
    expect(assessReadBack(texts, [ORIGINAL], [ORIGINAL]).review).toBe(false);
  });

  it('[P9] asks for a review when a word of ORIGINAL is gone from the clause', () => {
    const result = assessReadBack(
      texts,
      ['The Supplier shall deliver the goods, at no cost.'],
      [ORIGINAL],
    );
    expect(result.goneFromCurrent).toBe(1);
    expect(result.review).toBe(true);
  });

  it('asks for a review when a punctuation mark is gone from the display text', () => {
    const result = assessReadBack(
      texts,
      [ORIGINAL],
      ['The Supplier shall deliver the goods promptly at no cost.'],
    );
    expect(result.missingWords).toBe(1);
    expect(result.review).toBe(true);
  });

  it('asks for a review when the clause still reads like PROPOSED', () => {
    expect(assessReadBack(texts, [PROPOSED], [`${ORIGINAL} ${PROPOSED}`]).review).toBe(true);
  });
});

describe('resolveUndoTexts', () => {
  it('reads ORIGINAL and PROPOSED from the two sides of the redline', () => {
    const texts = resolveUndoTexts(clauseOf());
    expect([texts.originalText, texts.updatedText]).toEqual([ORIGINAL, PROPOSED]);
  });

  it("prefers the reader's edit, and the proposal when the redline changes nothing", () => {
    expect(resolveUndoTexts(clauseOf({ editedText: `Edited${NBSP} wording.` })).updatedText).toBe(
      'Edited wording.',
    );
    const plain = clauseOf({ diffHtml: `<p>${ORIGINAL}</p>`, proposedText: PROPOSED });
    expect(resolveUndoTexts(plain).updatedText).toBe(PROPOSED);
  });

  it('falls back to clauseText when there is no redline', () => {
    expect(resolveUndoTexts(clauseOf({ diffHtml: '', clauseText: ORIGINAL })).originalText).toBe(
      ORIGINAL,
    );
  });
});

describe('our comment', () => {
  const keys = commentKeys(clauseOf({ rationale: 'Per playbook.' }), {
    ...applied,
    commentText: 'Two years per playbook.',
  });

  it('[P5] matches the recorded typed text and the built text, written by me', () => {
    expect(keys).toEqual(['Per playbook.', 'Two years per playbook.']);
    expect(
      isOurComment({ content: 'Two years  per playbook.', authorName: 'Me' }, keys, 'Me'),
    ).toBe(true);
    expect(
      isOurComment({ content: 'Two years per playbook.', authorName: 'Counterparty' }, keys, 'Me'),
    ).toBe(false);
    expect(isOurComment({ content: 'Another note.', authorName: 'Me' }, keys, 'Me')).toBe(false);
  });

  it('builds the default comment when there is no rationale', () => {
    expect(commentKeys(clauseOf(), undefined)).toEqual([
      'Revised to reflect our position on this clause.',
    ]);
  });
});

describe('readApplyTrace', () => {
  it('counts the edits written and the counterparty changes accepted', () => {
    expect(readApplyTrace({ ...applied, edits: 'rri', accepted: 2 })).toMatchObject({
      editsWritten: 3,
      acceptedGone: 2,
    });
    expect(readApplyTrace({ ...applied, status: 'verification-failed' }).priorUnclean).toBe(true);
    expect(readApplyTrace(undefined)).toEqual({
      editsWritten: 0,
      acceptedGone: 0,
      priorStatus: '',
      priorUnclean: false,
      untracked: false,
    });
  });
});

describe('toOutcome', () => {
  const records: ClauseRecords = { c1: applied, c2: applied };

  it('[P2] a real undo clears the row and reports what it did', () => {
    const outcome = toOutcome(
      { status: 'reverted', rejected: 3, removed: 1, acceptedGone: 1 },
      records,
      'c1',
      'trace',
    );
    expect(Object.keys(outcome.records)).toEqual(['c2']);
    expect(outcome.level).toBe('success');
    expect(outcome).toMatchObject({ rejected: 3, removed: 1, acceptedGone: 1 });
  });

  it('asks for a review after a revert whose read-back is not clean', () => {
    const outcome = toOutcome(
      { status: 'reverted', rejected: 1, removed: 0, review: true },
      records,
      'c1',
      '',
    );
    expect(outcome.code).toBe('reverted-review');
    expect(outcome.rejected).toBe(1);
  });

  it('[P12] keeps the row when the apply wrote edits the undo could not find', () => {
    const outcome = toOutcome({ status: 'nothing', review: true }, records, 'c1', '');
    expect([outcome.code, outcome.level, outcome.records]).toEqual([
      'nothing-untraced',
      'warning',
      records,
    ]);
  });

  /*
   * None of our redlines are in the clause and the apply's own trace agrees — the attorney
   * rejected them in Word's Review pane, say. There is nothing left to undo, so the row goes:
   * keeping it leaves the card reading "Applied" with Apply hidden behind a dead Undo until the
   * playbook is run again.
   */
  it('clears the row when the undo found nothing of ours left to take back', () => {
    const outcome = toOutcome({ status: 'nothing' }, records, 'c1', '');
    expect([outcome.code, outcome.level]).toEqual(['nothing', 'info']);
    expect(Object.keys(outcome.records)).toEqual(['c2']);
  });

  it('[P2] keeps the row after not-found, unsafe and error', () => {
    for (const status of ['not-found', 'unsafe', 'error'] as const) {
      expect(toOutcome({ status }, records, 'c1', '').records).toBe(records);
    }
  });
});

describe('lcsLenCapped', () => {
  it('measures the longest common subsequence', () => {
    expect(lcsLenCapped(['a', 'b', 'c', 'd'], ['a', 'c', 'x', 'd'])).toBe(3);
  });
});
