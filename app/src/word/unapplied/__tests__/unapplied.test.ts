import { describe, expect, it } from 'vitest';
import { APPLY_CODES, CODE_LEVEL } from '../../engine/apply/outcome/messages';
import type { ClauseRecord, ClauseRecords } from '../../engine/types';
import {
  APPLY_MESSAGES,
  applyCardStateFor,
  applyOutcomeMessage,
  unappliedCodesIn,
  unappliedIn,
} from '../unapplied';

function record(level: ClauseRecord['level'], code: string): ClauseRecord {
  return { status: code, level, code, reason: 'why', diag: 'STEP3 trace', paragraph: 2 };
}

/*
 * The guard the deleted snackbar builders carried: every code the apply engine can answer renders
 * real words. Nothing else notices a code added to `APPLY_CODES` with no sentence behind it — the
 * card would simply print the key at the reader.
 */
describe('every apply code has a sentence', () => {
  it.each(APPLY_CODES)('%s', (code) => {
    const message: string = APPLY_MESSAGES[code];
    expect(typeof message).toBe('string');
    expect(message).not.toContain('WordResult');
    expect(message.trim().length).toBeGreaterThan(10);
  });

  it('answers the sentence for its own code, and a general one for a code it does not know', () => {
    expect(applyOutcomeMessage('not-found')).toBe(APPLY_MESSAGES['not-found']);
    expect(applyOutcomeMessage('something-new')).toBe(APPLY_MESSAGES.error);
  });
});

/*
 * Which of the card's two states each code gets, and — the invariant that broke silently — that no
 * code the document did not take can read as a success.
 *
 * It is checked against `CODE_LEVEL` rather than against the card's own table, so it can actually
 * fail: a code added to the engine at `info` or `error` level with no card state behind it would
 * collapse to the settled "Applied" row and tell the host the write succeeded, which is exactly
 * what `no-change` did.
 */
/*
 * The two error-level codes the engine only answers AFTER a write: `writePhase` returns either when
 * a rejected call's read-back could not prove the clause is still as it was. Named here so the
 * blanket rule below stays a blanket rule — a new error code still has to be decided on, and it
 * lands on `failed` unless somebody says it reaches the document.
 */
const MAY_HAVE_WRITTEN = new Set(['partial', 'unconfirmed']);

describe('which card an apply code gets', () => {
  it.each(APPLY_CODES.filter((code) => CODE_LEVEL[code] === 'error' && !MAY_HAVE_WRITTEN.has(code)))(
    'a refused %s is the failure',
    (code) => {
      expect(applyCardStateFor(code)).toBe('failed');
    },
  );

  /* Both used to read as `failed`, whose own words are that the contract is as it was — over a
     clause some of the tracked changes had already landed in — and whose control is a one-click
     retry on top of them. */
  it.each([...MAY_HAVE_WRITTEN])('%s says the document may have changed instead', (code) => {
    expect(CODE_LEVEL[code]).toBe('error');
    expect(applyCardStateFor(code)).toBe('may-have-changed');
  });

  it.each(APPLY_CODES.filter((code) => CODE_LEVEL[code] === 'info'))(
    '%s wrote nothing, and says so without the alarm',
    (code) => {
      expect(applyCardStateFor(code)).toBe('no-change');
    },
  );

  // the four that really did change the document, and keep the applied card with its undo
  it.each(['done', 'done-untracked', 'comment-only', 'accepted-only'] as const)(
    'a %s is left to the applied card',
    (code) => {
      expect(applyCardStateFor(code)).toBeUndefined();
    },
  );

  /* `mismatch` is the one warning, and it is deliberately not here: tracked changes WERE added and
     only the result does not match, so "nothing changed" would be the lie this table exists to
     stop. It stays unreported, with the rest of `2026-10-19-no-snackbars.md`'s list. */
  it('leaves a mismatch with the applied card', () => {
    expect(applyCardStateFor('mismatch')).toBeUndefined();
  });

  it('says nothing about a code from another engine’s vocabulary', () => {
    expect(applyCardStateFor('reverted')).toBeUndefined();
    expect(applyCardStateFor('no-author')).toBeUndefined();
  });
});

/*
 * Which record means "the document is unchanged for this clause". The whole of both blocks' state
 * is read off this, so the cases that are NOT it matter as much as the ones that are.
 */
describe('reading an unapplied apply out of the records', () => {
  it('finds the clause’s own refusal', () => {
    const records: ClauseRecords = { 'cl-1': record('error', 'not-found') };
    expect(unappliedIn(records, 'cl-1')?.code).toBe('not-found');
  });

  it('finds an apply that had nothing to write', () => {
    const records: ClauseRecords = { 'cl-1': record('info', 'no-change') };
    expect(unappliedIn(records, 'cl-1')?.code).toBe('no-change');
  });

  it('is nothing for a landed apply, a mismatch, or a clause with no record', () => {
    const records: ClauseRecords = {
      'cl-1': record('success', 'done'),
      'cl-2': record('warning', 'mismatch'),
    };
    expect(unappliedIn(records, 'cl-1')).toBeUndefined();
    expect(unappliedIn(records, 'cl-2')).toBeUndefined();
    expect(unappliedIn(records, 'cl-3')).toBeUndefined();
  });

  it('keeps a half-written apply, so the card can offer its undo', () => {
    const records: ClauseRecords = { 'cl-1': record('error', 'partial') };
    expect(unappliedIn(records, 'cl-1')?.code).toBe('partial');
    expect([...unappliedCodesIn(records)]).toEqual([['cl-1', 'partial']]);
  });

  it('leaves an accept’s own entry alone across the whole playbook', () => {
    const records: ClauseRecords = {
      'cl-1': record('error', 'not-found'),
      'cl-2': record('success', 'done'),
      'cl-3': record('info', 'no-proposal'),
      'accept:cl-4': record('error', 'no-author'),
    };
    expect([...unappliedCodesIn(records)]).toEqual([
      ['cl-1', 'not-found'],
      ['cl-3', 'no-proposal'],
    ]);
  });
});

describe('the Google Docs sidebar’s own sentences', () => {
  it('ambiguous: Google has no cursor tie-break, so it never says to go to the clause and apply it there', () => {
    const google = applyOutcomeMessage('ambiguous', 'google');
    expect(google).not.toContain('Go to the clause');
    expect(google).toContain('more than once');
    expect(google).toMatch(/unique|by hand/);
  });

  it('ambiguous: Word keeps its own sentence', () => {
    expect(applyOutcomeMessage('ambiguous')).toBe(APPLY_MESSAGES.ambiguous);
    expect(applyOutcomeMessage('ambiguous', 'word')).toBe(APPLY_MESSAGES.ambiguous);
  });

  it('edited-meanwhile: a failed card that says to try again, not the changed-since sentence', () => {
    expect(applyCardStateFor('edited-meanwhile')).toBe('failed');
    const google = applyOutcomeMessage('edited-meanwhile', 'google');
    expect(google).toContain('The document was being edited at the same moment');
    expect(google).toContain('Try again.');
    expect(google).not.toBe(applyOutcomeMessage('changed-since', 'google'));
  });
});
