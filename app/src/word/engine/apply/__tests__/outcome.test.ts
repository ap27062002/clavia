import { describe, expect, it } from 'vitest';
import { codeFor } from '../outcome/codeFor';
import { APPLY_CODES, CODE_LEVEL } from '../outcome/messages';
import { buildOutcome } from '../outcome/record';
import { ApplyTrace, textHash } from '../outcome/trace';
import { movedSinceLastApply } from '../run/runContext';

// the add-in's original int32 hash, so records written by the page script still compare equal
function pageScriptHash(text: string): string {
  let hash = 0;
  // eslint-disable-next-line no-bitwise -- the reference implementation being matched
  for (let index = 0; index < text.length; index++) hash = (hash * 31 + text.charCodeAt(index)) | 0;
  // eslint-disable-next-line no-bitwise -- the reference implementation being matched
  return `${String(text.length)}:${(hash >>> 0).toString(36)}`;
}

describe('codeFor', () => {
  it.each([
    [{ status: 'verified' as const }, 'done'],
    [{ status: 'verified' as const, tracked: false }, 'done-untracked'],
    [
      {
        status: 'verified' as const,
        reason: 'accepted 2 counterparty change(s); wording already matched',
      },
      'accepted-only',
    ],
    [{ status: 'verified' as const, code: 'comment-only' as const }, 'comment-only'],
    [
      { status: 'skipped' as const, reason: 'no clause row -- the button did not receive a row' },
      'no-row',
    ],
    [{ status: 'skipped' as const, reason: 'no updated clause text' }, 'no-proposal'],
    [
      {
        status: 'preflight-failed' as const,
        reason: 'already applied to paragraph 3; this time the wording matched paragraph 9',
      },
      'already-elsewhere',
    ],
    [
      {
        status: 'preflight-failed' as const,
        reason: 'Clause wording is scattered across the document; refusing to guess.',
      },
      'low-match',
    ],
    [
      {
        status: 'unsafe' as const,
        afterWrite: true,
        reason: 'Word rejected the edit and we could not confirm what was written: x',
      },
      'unconfirmed',
    ],
    [{ status: 'error' as const, reason: 'Access denied (AccessDenied)' }, 'read-only'],
    [
      {
        status: 'applied' as const,
        afterWrite: true,
        reason: 'Could not re-read the clause: AccessDenied',
      },
      'done',
    ],
    [{ status: 'error' as const, reason: 'GeneralException' }, 'save-problem'],
  ])('%j -> %s', (result, code) => {
    expect(codeFor(result)).toBe(code);
  });

  it('has a level for every code', () => {
    for (const code of APPLY_CODES) {
      expect(CODE_LEVEL[code]).toEqual(expect.any(String));
    }
  });
});

describe('textHash', () => {
  it('matches the page script hash, including past 32-bit overflow', () => {
    const long = 'Recipient shall not be required to purge its archives. '.repeat(20);
    for (const text of ['', 'law of Arizona.', long]) {
      expect(textHash(text)).toBe(pageScriptHash(text));
    }
  });
});

describe('buildOutcome', () => {
  it('writes the clause record undo reads, keeping every other record', () => {
    const trace = new ApplyTrace();
    trace.add('ops', 2);
    const outcome = buildOutcome({
      clause: { id: 'gov', title: 'Governing Law', diffHtml: '' },
      records: {
        other: { status: 'verified', level: 'success', code: 'done', reason: '', diag: '' },
      },
      result: { status: 'verified', paragraphIndex: 4, srcHash: '3:abc', tracked: true },
      state: {
        trace,
        accepted: 1,
        edits: 'rri',
        comment: true,
        commentText: 'Texas law per playbook',
      },
    });
    expect(outcome).toMatchObject({ code: 'done', level: 'success' });
    expect(outcome.records.other.status).toBe('verified');
    expect(outcome.records.gov).toMatchObject({
      status: 'verified',
      paragraph: 4,
      titleAtApply: 'Governing Law',
      srcHash: '3:abc',
      edits: 'rri',
      accepted: 1,
      commentText: 'Texas law per playbook',
      diag: 'ops=2',
    });
  });
});

describe('movedSinceLastApply [C-07]', () => {
  const originalText = 'law of Arizona.';
  const previous = {
    status: 'verified',
    level: 'success' as const,
    code: 'done',
    reason: '',
    diag: '',
    paragraph: 3,
    titleAtApply: 'Governing Law',
    srcHash: textHash(originalText),
  };

  it('refuses the same stale suggestion landing on another paragraph', () => {
    expect(
      movedSinceLastApply(previous, { landedOn: 9, title: 'Governing Law', originalText }),
    ).toBe(3);
  });

  it('allows a fresh suggestion, the same paragraph, or a record that never wrote', () => {
    expect(
      movedSinceLastApply(previous, {
        landedOn: 9,
        title: 'Governing Law',
        originalText: 'law of Texas.',
      }),
    ).toBeUndefined();
    expect(
      movedSinceLastApply(previous, { landedOn: 3, title: 'Governing Law', originalText }),
    ).toBeUndefined();
    expect(
      movedSinceLastApply(
        { ...previous, status: 'skipped' },
        { landedOn: 9, title: 'Governing Law', originalText },
      ),
    ).toBeUndefined();
  });
});
