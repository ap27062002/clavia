import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import '../../engine/accept/__tests__/helpers/fakeWindow';

import { afterAddUndone, toAddEngineClause } from '@/review/logic/reviewClauses';
import type { ReviewClause } from '@/review/types';

import { applyClause } from '../../engine/apply/applyClause';
import type { ClauseRecords } from '../../engine/types';
import { clearsRecord } from '../../engine/undo/messages';
import { undoApply } from '../../engine/undo/undoApply';
import { FakeDocument, installFakeWord } from '../fakeWord';

// NEW 3 and NEW 4 (QA, real Word on the web, 16 Nov): two missing clauses added at the same place
// ("Add after 3"), 3.1 then 3.2. Undoing 3.1 alone glued 3.2 onto section 3's last paragraph; undoing
// 3.2 alone left an empty paragraph. The fake Word now places paragraph marks as Word on the web
// does (Script Lab, 16 Nov): an added paragraph marks the paragraph BEFORE it as inserted.

const ANCHOR = 'The Receiving Party may disclose only the portion legally required.';
const ONE = '3.1 This Agreement remains in force for two years.';
const TWO = '3.2 Either Party may terminate this Agreement on thirty days notice.';
const missing = (id: string) => ({ id, title: id, position: 'missing', options: [] }) as unknown as ReviewClause;

function open(atEnd: boolean) {
  const doc = new FakeDocument({
    author: 'Dev Reviewer',
    url: 'https://fake-word.local/documents/nda.docx',
    paragraphs: [
      { runs: ['3. Compelled Disclosure'] },
      { runs: [ANCHOR] },
      ...(atEnd ? [] : [{ runs: ['4. Remedies'] }, { runs: ['Damages are not enough.'] }]),
    ],
  });
  installFakeWord(globalThis, doc);
  return doc;
}

const paragraphsOf = (doc: FakeDocument) => doc.currentText(0, doc.length - 1).split('\r');
const looks = (doc: FakeDocument) => ({ markup: doc.displayText(0, doc.length), changes: doc.changes().length });

async function add(records: ClauseRecords, id: string, after: string, text: string, index: number) {
  const outcome = await applyClause({ clause: toAddEngineClause(missing(id), after, text, index), records, mode: 'tracked' });
  expect(outcome.code).toBe('done');
  return { ...outcome.records, [id]: { ...outcome.records[id]!, addAfter: after, addText: text, addIndex: index } };
}

async function undo(records: ClauseRecords, id: string) {
  const { addAfter, addText, addIndex } = records[id] as { addAfter: string; addText: string; addIndex: number };
  const outcome = await undoApply({ clause: toAddEngineClause(missing(id), addAfter, addText, addIndex), records });
  expect(outcome.code).toMatch(/^reverted/);
  return clearsRecord(outcome.code) ? afterAddUndone(outcome.records, records[id]) : outcome.records;
}

let start = 0;
beforeEach(() => {
  start = Date.now();
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(start);
});
afterEach(() => {
  vi.useRealTimers();
});

describe.each([
  ['in the middle', false],
  ['at the end of the document', true],
])('two clauses added at one place, %s (NEW 3, NEW 4)', (_where, atEnd) => {
  async function both() {
    const doc = open(atEnd);
    const before = looks(doc);
    let records = await add({}, 'one', ANCHOR, ONE, 1);
    vi.setSystemTime(start + 60_000);
    records = await add(records, 'two', ONE, TWO, 2);
    vi.setSystemTime(start + 120_000);
    expect(paragraphsOf(doc).slice(1, 4)).toEqual([ANCHOR, ONE, TWO]);
    return { doc, before, records };
  }

  it('undo the first: the second stays a paragraph of its own, and the anchor is unchanged (NEW 3)', async () => {
    const { doc, before, records } = await both();
    const left = await undo(records, 'one');
    expect(paragraphsOf(doc).slice(1, 3)).toEqual([ANCHOR, TWO]);
    await undo(left, 'two');
    expect(looks(doc)).toEqual(before);
  });

  it('undo the second: no empty paragraph is left after the first (NEW 4)', async () => {
    const { doc, before, records } = await both();
    const left = await undo(records, 'two');
    expect(paragraphsOf(doc).slice(1, 3)).toEqual([ANCHOR, ONE]);
    expect(paragraphsOf(doc).filter((paragraph) => paragraph === '')).toHaveLength(0);
    await undo(left, 'one');
    expect(looks(doc)).toEqual(before);
  });
});
