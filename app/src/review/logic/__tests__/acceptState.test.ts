import { describe, expect, it } from 'vitest';
import type { ClauseRecord, ClauseRecords } from '@/word/engine/types';
import { acceptRecordKey } from '@/word/engine/types';
import type { ReviewClause } from '../reviewClauses';
import { acceptStateOf } from '../wordRecords';

const clause = (recommendation?: string): ReviewClause => ({
  id: 'cl-1',
  title: 'Remedies',
  position: 'unacceptable',
  options: [],
  hideSuggestion: false,
  ...(recommendation ? { recommendation } : {}),
});

const withRecord = (code: string): ClauseRecords => ({
  [acceptRecordKey('cl-1')]: {
    status: 'done',
    level: 'info',
    code,
    reason: '',
    diag: '',
  } as ClauseRecord,
});

describe('which accept control a clause offers', () => {
  it('offers the accept before anything has been run', () => {
    expect(acceptStateOf(clause('accept'), {})).toBe('accept');
  });

  it('offers nothing on a clause the analysis did not mark accept', () => {
    expect(acceptStateOf(clause('counter'), {})).toBeUndefined();
    expect(acceptStateOf(clause(), {})).toBeUndefined();
  });

  // `reject` was its own label on this button and pressing it ran the same accept call, so the
  // control that was meant to refuse the other party's wording took it instead. There is no
  // reject in the engine, so the verdict now offers nothing.
  it('offers nothing on a clause the analysis wanted rejected', () => {
    expect(acceptStateOf(clause('reject'), {})).toBeUndefined();
  });

  it('offers the undo once a run has changed the clause', () => {
    expect(acceptStateOf(clause('accept'), withRecord('done'))).toBe('undo');
  });

  // `accept` is the very recommendation that scores a clause preferred, so gating on the
  // recommendation alone put this button on every green row — where pressing it could only ever
  // report that there was nothing of the other party's to take.
  it('offers nothing on a clause that already matches the playbook', () => {
    const matching: ReviewClause = { ...clause('accept'), position: 'preferred' };

    expect(acceptStateOf(matching, {})).toBeUndefined();
  });

  // The control used to be drawn DISABLED here, which reads as access taken away rather than as a
  // clause with nothing pending — and the engine has already said so in its own message.
  it('offers nothing where the engine found no changes of the other party’s', () => {
    expect(acceptStateOf(clause('accept'), withRecord('nothing'))).toBeUndefined();
  });
});
