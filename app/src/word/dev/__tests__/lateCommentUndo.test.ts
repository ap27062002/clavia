import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import '../../engine/accept/__tests__/helpers/fakeWindow';

import { afterAddUndone, toAddEngineClause } from '@/review/logic/reviewClauses';
import { keepApplyTrace } from '@/review/logic/wordRecords';
import type { ReviewClause } from '@/review/types';

import { applyClause } from '../../engine/apply/applyClause';
import type { ApplyMode, ClauseRecords, EngineClause } from '../../engine/types';
import { clearsRecord } from '../../engine/undo/messages';
import { undoApply } from '../../engine/undo/undoApply';
import { FakeDocument, installFakeWord } from '../fakeWord';

// QA, 16 Nov (v113, NDA copy C, 2.1's second bullet): Apply with comment, then "Add comment" on the
// applied card, then Undo: refused, "This clause changed in the document since it was applied".
// Word writes a control character into a paragraph's text where a comment is anchored, and the
// apply's keys of the clause (B1.11) took it as a word: the late comment's anchor read as a change.
// A comment changes no word, so the keys leave those characters out, and so does the check that
// the clause still reads as the run read it.

const CARE = 'protect it with at least the same care it uses for its own confidential information of like kind.';
const CARE_NEW = 'protect it with at least reasonable care, and no less than the care it uses for its own confidential information.';
const NOTICES = 'Notices must be in writing and delivered by hand or email.';

/** The fake, with Word's comment anchors in the text it reads, as Word writes them. */
function open(): FakeDocument {
  const doc = new FakeDocument({
    author: 'Dev Reviewer',
    url: 'https://fake-word.local/documents/nda.docx',
    paragraphs: [{ runs: ['2.1 The Receiving Party shall:'] }, { runs: [CARE] }, { runs: ['9.2 Notices'] }, { runs: [NOTICES] }],
  } as never);
  const plain = doc.currentText.bind(doc);
  doc.currentText = (start: number, end: number) => {
    const anchors = doc.comments.map((comment) => comment.span.start).filter((at) => at >= start && at < end).sort((a, b) => b - a);
    let text = plain(start, end);
    for (const at of anchors) text = `${text.slice(0, at - start)}\u0005${text.slice(at - start)}`;
    return text;
  };
  installFakeWord(globalThis, doc);
  return doc;
}

const care: EngineClause = { id: 'care', title: 'Standard of Care', diffHtml: CARE, clauseText: CARE, proposedText: CARE_NEW, recommendation: 'counter' };

const looksOf = (doc: FakeDocument) => ({
  markup: doc.displayText(0, doc.length),
  changes: doc.changes().map((change) => `${change.kind}:${doc.displayText(change.start, change.end)}`),
  comments: doc.comments.map((comment) => comment.content),
});

/** "Add comment" on the applied card, as the pane sends it. */
async function addComment(records: ClauseRecords, text: string) {
  const outcome = await applyClause({ clause: care, records, mode: 'tracked+comment', commentText: text });
  return keepApplyTrace(outcome, records, { clauseId: care.id, wasApplied: true });
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date());
});
afterEach(() => {
  vi.useRealTimers();
});

describe('a late comment never makes Undo refuse', () => {
  it.each(['tracked+comment', 'tracked'] as ApplyMode[])('%s, then Add comment, then Undo puts the document back exactly', async (mode) => {
    const doc = open();
    const before = looksOf(doc);
    const applied = await applyClause({ clause: care, records: {}, mode, ...(mode === 'tracked+comment' ? { commentText: 'ZZ apply with comment' } : {}) });
    expect(applied.level).toBe('success');
    const commented = await addComment(applied.records, 'ZZ late comment');
    expect([commented.code, commented.level]).toEqual(['comment-only', 'success']);
    expect(doc.comments.length).toBe(mode === 'tracked+comment' ? 2 : 1);

    const undone = await undoApply({ clause: care, records: commented.records });
    expect(undone.code).not.toBe('changed-since');
    expect(clearsRecord(undone.code)).toBe(true);
    expect(looksOf(doc)).toEqual(before);
  });

  it('a clause whose words did change since is still refused', async () => {
    const doc = open();
    const applied = await applyClause({ clause: care, records: {}, mode: 'tracked+comment', commentText: 'ZZ apply with comment' });
    const commented = await addComment(applied.records, 'ZZ late comment');
    const at = doc.currentText(0, doc.length).indexOf('confidential information.');
    doc.insertText(at, 'QAEDIT ');
    const undone = await undoApply({ clause: care, records: commented.records });
    expect(undone.code).toBe('changed-since');
  });

  it('an apply recorded before this fix, whose keys took comment anchors as words, is undone as before B1.11', async () => {
    const doc = open();
    const before = looksOf(doc);
    const applied = await applyClause({ clause: care, records: {}, mode: 'tracked+comment', commentText: 'ZZ apply with comment' });
    const commented = await addComment(applied.records, 'ZZ late comment');
    const { textKeys, ...rest } = commented.records.care!;
    const older = { ...commented.records, care: { ...rest, afterKeys: ['a key with an anchor in it'] } };
    expect(textKeys).toBeDefined();
    const undone = await undoApply({ clause: care, records: older });
    expect(clearsRecord(undone.code)).toBe(true);
    expect(looksOf(doc)).toEqual(before);
  });

  it('a comment added since the run does not stop an apply (changed since the run)', async () => {
    const doc = open();
    const documentAtRun = doc.currentText(0, doc.length);
    doc.addComment({ start: doc.currentText(0, doc.length).indexOf('Notices must'), end: doc.currentText(0, doc.length).indexOf('Notices must') + 7 }, 'theirs');
    const notices: EngineClause = { id: 'notices', title: 'Notices', diffHtml: NOTICES, clauseText: NOTICES, proposedText: 'Notices must be in writing and sent by email.', recommendation: 'counter', documentAtRun };
    const applied = await applyClause({ clause: notices, records: {}, mode: 'tracked' });
    expect(applied.code).toBe('done');
  });

  // the probe on copy C: Add as tracked, a late comment, then Undo was refused the same way
  it('an added clause, then Add comment, then Undo takes it all back', async () => {
    const doc = open();
    const before = looksOf(doc);
    const missing = { id: 'term', title: 'Term and Survival', position: 'missing', options: [] } as unknown as ReviewClause;
    const text = '4. Term and Survival\nThis Agreement lasts two years.';
    const engine = toAddEngineClause(missing, CARE, text, 1);
    const added = await applyClause({ clause: engine, records: {}, mode: 'tracked' });
    expect(added.code).toBe('done');
    const records = { ...added.records, term: { ...added.records.term!, addAfter: CARE, addText: text } };
    const commented = keepApplyTrace(
      await applyClause({ clause: engine, records, mode: 'tracked+comment', commentText: 'ZZ late comment' }),
      records,
      { clauseId: 'term', wasApplied: true },
    );
    expect(doc.comments.length).toBe(1);
    const undone = await undoApply({ clause: engine, records: commented.records });
    expect(undone.code).not.toBe('changed-since');
    expect(clearsRecord(undone.code)).toBe(true);
    expect(afterAddUndone(undone.records, commented.records.term)).toBeDefined();
    expect(looksOf(doc)).toEqual(before);
  });
});
