import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import '../../engine/accept/__tests__/helpers/fakeWindow';

import { afterAddUndone, toAddEngineClause } from '@/review/logic/reviewClauses';
import type { ReviewClause } from '@/review/types';

import { applyClause } from '../../engine/apply/applyClause';
import type { ClauseRecords } from '../../engine/types';
import { clearsRecord } from '../../engine/undo/messages';
import { undoApply } from '../../engine/undo/undoApply';
import { FakeDocument, installFakeWord } from '../fakeWord';

// LB-632: Nishtha found Undo did not take back a missing clause added as a tracked change. Two
// causes. On a compared document the add accepted the other side's changes in the paragraph it
// follows, and Word cannot take an accept back (LB-889, fixed by #692; checked here for the add).
// At the end of the document, where a clause the run gave no place goes, Word marks the last
// paragraph's own mark as inserted: the add read back as a mismatch, and Undo left that mark, an
// empty paragraph, behind. Undo now reads each paragraph with its mark, and takes a bare new mark
// as the apply's own when the proposal adds paragraphs.

const compare = { author: 'Compare', date: new Date('2026-11-15T10:00:00Z') };
const RETURN_RUNS = [
  { text: 'Upon request', del: compare },
  { text: 'When asked', ins: compare },
  ', each party will return or destroy the ',
  { text: "other's ", ins: compare },
  'Confidential Information',
  { text: ' it holds of the other party', del: compare },
  '.',
];
const RETURN_NOW = "When asked, each party will return or destroy the other's Confidential Information.";
const TAXES = 'Customer shall pay all applicable sales and use taxes on the fees.';
const AUDIT = 'Supplier may inspect the relevant books once in any calendar year.';

function open(paragraphs: { style?: string; runs: unknown[] }[]): FakeDocument {
  const doc = new FakeDocument({ author: 'Dev Reviewer', url: 'https://fake-word.local/documents/msa.docx', paragraphs } as never);
  installFakeWord(globalThis, doc);
  return doc;
}

const compared = (atEnd: boolean) =>
  open([
    { style: 'Heading 1', runs: ['Return of Information'] },
    { runs: RETURN_RUNS },
    ...(atEnd ? [] : [{ style: 'Heading 1', runs: ['Governing Law'] }, { runs: ['Arizona law governs.'] }]),
  ]);

const plain = () =>
  open([
    { style: 'Heading 1', runs: ['Payment'] },
    { runs: ['Fees are due monthly.'] },
    { style: 'Heading 1', runs: ['Confidentiality'] },
    { runs: ['Each party keeps it secret.'] },
  ]);

/** Everything a reader sees: the marked-up text, and who changed what. */
const looksOf = (doc: FakeDocument) => ({
  markup: doc.displayText(0, doc.length),
  changes: doc.changes().map((change) => `${change.revision.author}:${change.kind}:${doc.displayText(change.start, change.end)}`),
});

const missing = (id: string) => ({ id, title: id, position: 'missing', options: [] }) as unknown as ReviewClause;

/** Adds the clause after `after` as the pane does, keeping what was added on its record. */
async function add(records: ClauseRecords, id: string, after: string, text: string, mode: 'tracked' | 'tracked+comment' = 'tracked') {
  const outcome = await applyClause({ clause: toAddEngineClause(missing(id), after, text), records, mode, commentText: 'Per playbook.' });
  return { code: outcome.code, records: { ...outcome.records, [id]: { ...outcome.records[id], addAfter: after, addText: text } } };
}

/** Undoes the added clause as the pane does, moving a clause added after it onto its place. */
async function undo(records: ClauseRecords, id: string) {
  const { addAfter, addText } = records[id] as { addAfter: string; addText: string };
  const outcome = await undoApply({ clause: toAddEngineClause(missing(id), addAfter, addText), records });
  return clearsRecord(outcome.code) ? { ...outcome, records: afterAddUndone(outcome.records, records[id]) } : outcome;
}

// the clock starts at the real time: Undo leaves alone changes made before this pane's session, which
// starts at the real time, so a fixed date passed every test only until the clock reached it
let start = 0;
const minutesIn = (minutes: number) => new Date(start + minutes * 60_000);

beforeEach(() => {
  start = Date.now();
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(minutesIn(0));
});
afterEach(() => {
  vi.useRealTimers();
});

describe('Undo of a missing clause added after a compared paragraph', () => {
  describe.each([
    ['in the middle', false],
    ['at the end of the document', true],
  ])('%s', (_where, atEnd) => {
    it.each(['tracked', 'tracked+comment'] as const)('%s: the add keeps their changes, and Undo puts the document back exactly', async (mode) => {
      const doc = compared(atEnd);
      const before = looksOf(doc);
      const added = await add({}, 'taxes', RETURN_NOW, TAXES, mode);
      expect(added.code).toBe('done');
      // none of theirs accepted
      expect(looksOf(doc).changes.filter((change) => change.startsWith('Compare:'))).toEqual(before.changes);
      const undone = await undo(added.records, 'taxes');
      expect(undone.code).toBe('reverted');
      expect(looksOf(doc)).toEqual(before);
    });
  });
});

describe('Undo of a missing clause added at the end of the document', () => {
  it('reads back as added, and Undo leaves no empty paragraph', async () => {
    const doc = plain();
    const before = looksOf(doc);
    const added = await add({}, 'taxes', 'Each party keeps it secret.', `2.4 ${TAXES}`, 'tracked+comment');
    expect(added.code).toBe('done');
    expect((await undo(added.records, 'taxes')).code).toBe('reverted');
    expect(looksOf(doc)).toEqual(before);
  });

  it('takes back wording of several paragraphs', async () => {
    const doc = plain();
    const before = looksOf(doc);
    const text = `Intellectual Property\nAll rights in the deliverables pass to Customer on payment.\nNo licence is granted except as written here.`;
    const added = await add({}, 'ip', 'Each party keeps it secret.', text);
    expect(added.code).toBe('done');
    expect((await undo(added.records, 'ip')).code).toBe('reverted');
    expect(looksOf(doc)).toEqual(before);
  });

  it.each([
    ['the first', ['taxes', 'audit']],
    ['the last', ['audit', 'taxes']],
  ])('two added one after the other: undoing %s first takes back only its own, then the other', async (_which, order) => {
    const doc = plain();
    const before = looksOf(doc);
    let records = (await add({}, 'taxes', 'Each party keeps it secret.', TAXES)).records;
    vi.setSystemTime(minutesIn(1));
    records = (await add(records, 'audit', TAXES, AUDIT)).records;
    vi.setSystemTime(minutesIn(2));

    const first = await undo(records, order[0]);
    expect(first.code).toBe('reverted');
    const other = order[0] === 'taxes' ? AUDIT : TAXES;
    expect(doc.currentText(0, doc.length - 1)).toContain(other);
    expect(doc.currentText(0, doc.length - 1)).not.toContain(order[0] === 'taxes' ? TAXES : AUDIT);

    const second = await undo(first.records, order[1]);
    expect(second.code).toBe('reverted');
    expect(looksOf(doc)).toEqual(before);
  });
});

describe('Undo of a missing clause added in the middle of the document', () => {
  it('still takes back exactly what was added', async () => {
    const doc = plain();
    const before = looksOf(doc);
    const added = await add({}, 'taxes', 'Fees are due monthly.', TAXES);
    expect(added.code).toBe('done');
    expect((await undo(added.records, 'taxes')).code).toBe('reverted');
    expect(looksOf(doc)).toEqual(before);
  });
});
