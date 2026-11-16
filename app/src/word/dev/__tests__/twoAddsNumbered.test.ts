import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import '../../engine/accept/__tests__/helpers/fakeWindow';

import { addedText, afterAddUndone, toAddEngineClause } from '@/review/logic/reviewClauses';
import { addPointFor, afterEarlierAdds } from '@/review/logic/sectionNumbers';
import type { ReviewClause } from '@/review/types';

import { applyClause } from '../../engine/apply/applyClause';
import type { ApplyMode, ClauseRecords } from '../../engine/types';
import { clearsRecord } from '../../engine/undo/messages';
import { undoApply } from '../../engine/undo/undoApply';
import { FakeDocument, installFakeWord } from '../fakeWord';

// QA, 16 Nov (NDA copy C): "Term and Survival" was added after section 3 as "4.", then "Termination",
// which the run also placed after section 3, went in BEFORE it and also took "4.". Sujal chose: a
// later add at the same place goes after the clauses already added there, with the next number.

const ANCHOR = 'The Receiving Party may disclose only the portion legally required.';

function open(withNext: boolean) {
  const doc = new FakeDocument({
    author: 'Dev Reviewer',
    url: 'https://fake-word.local/documents/nda.docx',
    paragraphs: [
      { runs: ['3. Compelled Disclosure'] },
      { runs: [ANCHOR] },
      ...(withNext ? [{ runs: ['4. Return or Destruction'] }, { runs: ['Each party returns the information.'] }] : []),
    ],
  } as never);
  installFakeWord(globalThis, doc);
  return doc;
}

const lines = (doc: FakeDocument) => doc.currentText(0, doc.length - 1).split('\r');
const looksOf = (doc: FakeDocument) => ({ markup: doc.displayText(0, doc.length), changes: doc.changes().length, comments: doc.comments.length });
const missing = (id: string, title: string) => ({ id, title, position: 'missing', options: [] }) as unknown as ReviewClause;
const TERM = missing('term', 'Term and Survival');
const TERMINATION = missing('termination', 'Termination');

/** The add as the pane does it: the place from the document, after any clause added there already. */
async function add(doc: FakeDocument, records: ClauseRecords, clause: ReviewClause, wording: string, mode: ApplyMode) {
  const found = addPointFor(lines(doc).map((text) => ({ text })), { number: '3', title: 'Compelled Disclosure' })!;
  const point = afterEarlierAdds(found, records, clause.id);
  const text = addedText(clause.title, wording, point);
  const engine = toAddEngineClause(clause, point.after, text, point.index, point.headingIndex);
  const outcome = await applyClause({ clause: engine, records, mode });
  expect(outcome.level).toBe('success');
  return { ...outcome.records, [clause.id]: { ...outcome.records[clause.id]!, addAfter: point.after, addText: text, addIndex: point.index } };
}

async function undo(records: ClauseRecords, id: string) {
  const record = records[id] as { addAfter: string; addText: string; addIndex: number };
  const clause = id === 'term' ? TERM : TERMINATION;
  const outcome = await undoApply({ clause: toAddEngineClause(clause, record.addAfter, record.addText, record.addIndex), records });
  expect(clearsRecord(outcome.code)).toBe(true);
  return afterAddUndone(outcome.records, records[id]);
}

let start = 0;
beforeEach(() => {
  start = Date.now();
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date(start));
});
afterEach(() => {
  vi.useRealTimers();
});

describe('a second clause added at the same place', () => {
  it('goes after the first, with the next number', () => {
    const point = addPointFor([{ text: '3. Compelled Disclosure' }, { text: ANCHOR }].map((p) => p), { number: '3' })!;
    const records = { term: { addAfter: ANCHOR, addText: '4. Term and Survival\nThis Agreement lasts two years.' } };
    expect(afterEarlierAdds(point, records, 'termination')).toMatchObject({ after: 'This Agreement lasts two years.', index: 3, prefix: '5. ', heading: true });
    // its own earlier record is not "another" add, and none at another place moves it
    expect(afterEarlierAdds(point, records, 'term')).toEqual(point);
    expect(afterEarlierAdds(point, { other: { addAfter: 'Somewhere else.', addText: '9. X' } }, 'termination')).toEqual(point);
  });

  it('a third goes after the second ("2.4", "2.5", "2.6" inside a section)', () => {
    const point = { after: '2.3 Notices are in writing.', index: 4, prefix: '2.4 ' };
    const records = {
      a: { addAfter: '2.3 Notices are in writing.', addText: '2.4 Each party pays its taxes.' },
      b: { addAfter: '2.4 Each party pays its taxes.', addText: '2.5 Each party may audit.' },
    };
    expect(afterEarlierAdds(point, records, 'c')).toEqual({ after: '2.5 Each party may audit.', index: 6, prefix: '2.6 ' });
  });

  describe.each([
    ['in the middle of the document', true],
    ['at the end of the document', false],
  ])('%s', (_where, withNext) => {
    it.each(['tracked', 'untracked'] as ApplyMode[])('%s: "4." then "5." in that order', async (mode) => {
      const doc = open(withNext);
      let records = await add(doc, {}, TERM, 'This Agreement lasts two years.', mode);
      vi.setSystemTime(new Date(start + 60_000));
      records = await add(doc, records, TERMINATION, 'Either party may end it on notice.', mode);
      const now = lines(doc);
      const at = now.indexOf(ANCHOR);
      expect(now.slice(at + 1, at + 5)).toEqual([
        '4. Term and Survival',
        'This Agreement lasts two years.',
        '5. Termination',
        'Either party may end it on notice.',
      ]);
    });

    it.each([
      ['the first', ['term', 'termination']],
      ['the second', ['termination', 'term']],
    ])('tracked: undoing %s first, then the other, puts the document back exactly', async (_which, order) => {
      const doc = open(withNext);
      const before = looksOf(doc);
      let records = await add(doc, {}, TERM, 'This Agreement lasts two years.', 'tracked');
      vi.setSystemTime(new Date(start + 60_000));
      records = await add(doc, records, TERMINATION, 'Either party may end it on notice.', 'tracked');
      vi.setSystemTime(new Date(start + 120_000));
      records = await undo(records, order[0]!);
      const left = order[0] === 'term' ? ['5. Termination', 'Either party may end it on notice.'] : ['4. Term and Survival', 'This Agreement lasts two years.'];
      const now = lines(doc);
      expect(now.slice(now.indexOf(ANCHOR) + 1, now.indexOf(ANCHOR) + 3)).toEqual(left);
      records = await undo(records, order[1]!);
      expect(looksOf(doc)).toEqual(before);
    });
  });
});
