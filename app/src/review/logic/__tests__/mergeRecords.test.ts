import { describe, expect, it } from 'vitest';
import type { ClauseRecord, ClauseRecords } from '@/word/engine/types';
import { onlyThisRun } from '../mergeRecords';

const recordOf = (code: string): ClauseRecord => ({
  status: 'verified',
  level: 'success',
  code,
  reason: '',
  diag: '',
});

describe('onlyThisRun', () => {
  const applied = recordOf('done');
  const otherClause = recordOf('done-untracked');

  it('keeps an apply of another clause that landed while this undo was in Word', () => {
    const before: ClauseRecords = { c1: applied };
    const after: ClauseRecords = {}; // the undo cleared its own clause
    const live: ClauseRecords = { c1: applied, c2: otherClause };
    expect(onlyThisRun(live, before, after)).toEqual({ c2: otherClause });
  });

  it('keeps an undo of another clause that cleared while this apply was in Word', () => {
    const before: ClauseRecords = { c2: otherClause };
    const after: ClauseRecords = { c2: otherClause, c1: applied };
    const live: ClauseRecords = {}; // c2's undo already cleared it
    expect(onlyThisRun(live, before, after)).toEqual({ c1: applied });
  });

  it('writes this run’s own record over the live one', () => {
    const second = recordOf('mismatch');
    expect(onlyThisRun({ c1: applied }, { c1: applied }, { c1: second })).toEqual({ c1: second });
  });
});
