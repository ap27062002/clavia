import { describe, expect, it, vi } from 'vitest';
import type { ClauseRecords, EngineClause } from '../../types';
import { acceptRecordKey } from '../../types';
import { acceptChanges, hasUndoableAccept, resolveActMode, undoAccept } from '../acceptChanges';
import { acceptExit, undoExit } from '../outcome';

const clause: EngineClause = {
  id: 'c1',
  title: 'Assignment',
  diffHtml:
    '<p>Neither party may assign this Agreement <span style="color:#2563eb">without consent</span>.</p>',
  recommendation: 'counter',
};

describe('auto mode', () => {
  it('follows the recommendation and refuses a counter row', () => {
    expect(resolveActMode('auto', ' Accept ')).toBe('accept');
    expect(resolveActMode('auto', 'reject')).toBe('reject');
    expect(resolveActMode('auto', 'counter')).toBe('');
    expect(resolveActMode('reject', 'accept')).toBe('reject');
  });

  it('answers a counter row without touching Word or the records', async () => {
    const records: ClauseRecords = {};
    const outcome = await acceptChanges({ clause, records });
    expect(outcome).toMatchObject({ code: 'wrong-row', level: 'info', records });
  });

  it('never throws: a forced mode with no Word in the window answers the generic error', async () => {
    const outcome = await acceptChanges({ clause, records: {}, mode: 'accept' });
    expect(outcome.code).toBe('error');
    expect(outcome.records).toEqual({});
  });
});

const record = (code: string) => ({
  status: 's',
  level: 'info' as const,
  code,
  reason: '',
  diag: '',
});

describe('the one button', () => {
  it('undoes only a row whose accept record changed the document', () => {
    expect(hasUndoableAccept({ [acceptRecordKey('c1')]: record('done') }, 'c1')).toBe(true);
    expect(hasUndoableAccept({ [acceptRecordKey('c1')]: record('nothing') }, 'c1')).toBe(false);
    expect(hasUndoableAccept({ c1: record('done') }, 'c1')).toBe(false);
  });

  it('says a row without a saved copy cannot be undone here, and clears it', async () => {
    const records = { [acceptRecordKey('c1')]: record('done') };
    const outcome = await undoAccept({ clause, records });
    expect(outcome).toMatchObject({ code: 'no-record', level: 'warning', records: {} });
  });
});

describe('records written on exit', () => {
  const exitArgs = { rowId: 'c1', title: 'Assignment', records: {}, trace: ['row=c1'] };

  it('writes the accept record only when the document changed or there was nothing to do', () => {
    const changed = acceptExit(
      { status: 'verified', count: 2, changed: true, authors: ['Ann'] },
      'accept',
      exitArgs,
    );
    expect(changed.code).toBe('done');
    expect(changed.records[acceptRecordKey('c1')]).toMatchObject({
      code: 'done',
      count: 2,
      level: 'success',
      diag: 'row=c1',
    });
    expect(changed.details).toMatchObject({ mode: 'accept', count: 2, authors: ['Ann'] });

    const nothing = acceptExit({ status: 'skipped', code: 'nothing' }, 'accept', exitArgs);
    expect(nothing.records[acceptRecordKey('c1')]).toMatchObject({
      code: 'nothing',
      noChange: true,
      count: 0,
    });

    const refused = acceptExit(
      { status: 'preflight-failed', code: 'ambiguous' },
      'accept',
      exitArgs,
    );
    expect(refused.records).toBe(exitArgs.records);
  });

  it('clears the row and forgets the copy only after a real undo', () => {
    const records = { [acceptRecordKey('c1')]: record('done'), other: record('applied') };
    const forget = vi.fn();
    const restored = undoExit(
      { status: 'restored', code: 'restored', reason: '' },
      { rowId: 'c1', records, trace: [] },
      forget,
    );
    expect(restored.records).toEqual({ other: records.other });
    expect(forget).toHaveBeenCalledTimes(1);

    const blocked = undoExit(
      { status: 'preflight-failed', code: 'changed', reason: '' },
      { rowId: 'c1', records, trace: [] },
      forget,
    );
    expect(blocked.records).toBe(records);
    expect(forget).toHaveBeenCalledTimes(1);
  });
});
