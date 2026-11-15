// LB-844, the Accept twin: once Word has settled the other side's changes, a step after it that
// Word refuses (the read-back) never shows the Accept as failed. Run on the fake Word with the
// real engine; each sync of the Accept is made to fail in turn (./failingWord.ts).
import { beforeEach, describe, expect, it } from 'vitest';
import { acceptChanges, undoAccept } from '../../engine/accept/acceptChanges';
import { acceptRecordKey, type EngineClause } from '../../engine/types';
import type { FakeDocument } from '../fakeWord';
import { COUNTERPARTY } from '../sampleContract';
import { failAtSync } from './failingWord';
import { freshDocument } from './helpers';

const TERM_NOW =
  'This Agreement starts on the date above and continues for ten (10) years. The obligations of confidentiality survive any expiry or termination of this Agreement for a further five (5) years.';
// a clause id per run: the pane keeps an Accept's saved copy in memory, per row
let runs = 0;
const term = (): EngineClause => ({ id: `clause-term-${++runs}`, title: 'Term', diffHtml: TERM_NOW, proposedText: TERM_NOW, recommendation: 'accept' });
const reasonOf = (out: { records: Record<string, { reason?: string } | undefined> }, clause: EngineClause) =>
  out.records[acceptRecordKey(clause.id)]?.reason ?? '';

let doc: FakeDocument;
beforeEach(() => {
  doc = freshDocument();
});

const theirs = () => doc.changes().filter((change) => change.revision.author === COUNTERPARTY);

describe('an Accept Word settled is never shown as failed (LB-844)', () => {
  it('whichever sync after the accept\'s own fails, the card never says error over settled changes', async () => {
    const clean = await acceptChanges({ clause: term(), records: {} });
    expect(clean.code).toBe('done');
    let settledAfter = 0;
    for (let k = 1; k <= 40; k++) {
      doc = freshDocument();
      const clause = term();
      const syncs = failAtSync(k, 'after');
      const out = await acceptChanges({ clause, records: {} });
      if (syncs() < k) break;
      // the failure came after Word took the accept and reported it (the trace's acted step):
      // every change of theirs is settled, so the card must not say the Accept failed
      const acted = /acted=\{"done":4,"of":4\}/.test(out.records[acceptRecordKey(clause.id)]?.diag ?? '');
      if (acted && theirs().length === 0) {
        settledAfter++;
        expect(out.level, `fail after sync ${k}: ${out.code}`).not.toBe('error');
      }
    }
    expect(settledAfter).toBeGreaterThan(0);
  });

  it('a count or read-back Word refuses says it could not be checked, and Undo still puts the changes back', async () => {
    const readFails: number[] = [];
    for (let k = 1; k <= 40; k++) {
      doc = freshDocument();
      const clause = term();
      const syncs = failAtSync(k, 'after');
      const out = await acceptChanges({ clause, records: {} });
      if (syncs() < k) break;
      if (/READ_FAILED/.test(out.records[acceptRecordKey(clause.id)]?.diag ?? '')) readFails.push(k);
    }
    // the count after the changes, and the read-back after that
    expect(readFails.length).toBeGreaterThanOrEqual(2);
    for (const k of readFails) {
      doc = freshDocument();
      const clause = term();
      failAtSync(k, 'after');
      const accepted = await acceptChanges({ clause, records: {} });
      expect(accepted.code, `fail after sync ${k}`).toBe('mismatch');
      expect(accepted.level).toBe('warning');
      expect(reasonOf(accepted, clause)).toMatch(/could not be read back|did not let the clause be read back/);
      expect(theirs()).toEqual([]);
      const undone = await undoAccept({ clause, records: accepted.records });
      expect(undone.level, `undo after sync ${k} failed: ${undone.code}`).not.toBe('error');
      expect(theirs().map((change) => change.kind)).toEqual(['del', 'ins', 'del', 'ins']);
    }
  });
});
