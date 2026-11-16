import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import '../../engine/accept/__tests__/helpers/fakeWindow';

import { addedText, afterAddUndone, toAddEngineClause } from '@/review/logic/reviewClauses';
import { addPointFor } from '@/review/logic/sectionNumbers';
import { appliedWithoutTracking, keepApplyTrace } from '@/review/logic/wordRecords';
import type { ReviewClause } from '@/review/types';

import { applyClause } from '../../engine/apply/applyClause';
import type { ApplyMode, ClauseRecords, EngineClause } from '../../engine/types';
import { clearsRecord } from '../../engine/undo/messages';
import { undoApply } from '../../engine/undo/undoApply';
import { FakeDocument, installFakeWord } from '../fakeWord';

// The happy flow, end to end on the fake Word (16 Nov, Sujal: the happy flow first, edge cases later).
// Every way a card writes to the document, then Undo: the document comes back exactly, its words,
// its tracked changes and its comments. A missing clause takes the book's number at its place
// (legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number) and any comment sits on
// the new words (legal-document.apply-suggestion.r.the-comment-is-a-thread). An apply without
// tracking offers no Undo, also after a comment is added to it
// (legal-document.undo-suggestion.r.an-apply-without-tracking-offers-no-undo, the PM's answer).

const REMEDIES = 'Damages are not an adequate remedy for a breach of this Agreement.';
const REMEDIES_NEW = 'Each party may seek equitable relief for a breach of this Agreement.';
const LAST_OF_2 = '2.3 The Receiving Party may disclose information when a court orders it.';

function open(withLaw: boolean): FakeDocument {
  const doc = new FakeDocument({
    author: 'Dev Reviewer',
    url: 'https://fake-word.local/documents/nda.docx',
    paragraphs: [
      { runs: ['1. Definitions'] },
      { runs: ['1.1 Confidential Information means all information shared under this Agreement.'] },
      { runs: ['2. Obligations'] },
      { runs: ['2.1 The Receiving Party keeps the information secret.'] },
      { runs: ['2.2 The Receiving Party uses it only for the Purpose.'] },
      { runs: [LAST_OF_2] },
      { runs: ['8. Remedies'] },
      { runs: [REMEDIES] },
      ...(withLaw ? [{ runs: ['9. Governing Law'] }, { runs: ['Arizona law governs.'] }] : []),
    ],
  } as never);
  installFakeWord(globalThis, doc);
  return doc;
}

/** Everything a reader sees: the marked-up text, who changed what, and each comment on what. */
const looksOf = (doc: FakeDocument) => ({
  markup: doc.displayText(0, doc.length),
  changes: doc.changes().map((change) => `${change.revision.author}:${change.kind}:${doc.displayText(change.start, change.end)}`),
  comments: doc.comments.map((comment) => `${comment.content}@${doc.currentText(comment.span.start, comment.span.end)}`),
});
const lines = (doc: FakeDocument) => doc.currentText(0, doc.length - 1).split('\r');
const commentedOn = (doc: FakeDocument) => doc.comments.map((comment) => doc.currentText(comment.span.start, comment.span.end));

const remedies: EngineClause = {
  id: 'remedies',
  title: 'Remedies',
  diffHtml: REMEDIES,
  clauseText: REMEDIES,
  proposedText: REMEDIES_NEW,
  recommendation: 'counter',
};

const MODES: [string, ApplyMode][] = [
  ['as a tracked change', 'tracked'],
  ['without tracking', 'untracked'],
  ['with a comment', 'tracked+comment'],
];
const withComment = (mode: ApplyMode) => mode.endsWith('+comment');
const LATE_COMMENT = MODES.filter(([, mode]) => !withComment(mode));

/** Undo as the card offers it: never after an apply without tracking; else it puts the document back exactly. */
async function undoesExactly(doc: FakeDocument, before: ReturnType<typeof looksOf>, mode: ApplyMode, records: ClauseRecords, id: string, undo: () => Promise<{ code: string }>) {
  expect(appliedWithoutTracking(records, id)).toBe(mode === 'untracked');
  if (mode === 'untracked') return;
  const undone = await undo();
  expect(clearsRecord(undone.code as never)).toBe(true);
  expect(looksOf(doc)).toEqual(before);
}

/** A late "Add comment" on an applied or added card, as the pane sends it. */
async function addComment(clause: EngineClause, records: ClauseRecords, text: string) {
  const outcome = await applyClause({ clause, records, mode: 'tracked+comment', commentText: text });
  return keepApplyTrace(outcome, records, { clauseId: clause.id, wasApplied: true });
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

describe('an existing clause: apply, then Undo', () => {
  it.each(MODES)('%s: the clause reads as the suggestion; Undo, where offered, puts the document back exactly', async (_how, mode) => {
    const doc = open(true);
    const before = looksOf(doc);
    const applied = await applyClause({ clause: remedies, records: {}, mode, ...(withComment(mode) ? { commentText: 'Per playbook.' } : {}) });
    expect(applied.level).toBe('success');
    expect(lines(doc)).toContain(REMEDIES_NEW);
    expect(doc.changes().some((change) => change.revision.author === 'Dev Reviewer')).toBe(mode !== 'untracked');
    if (withComment(mode)) expect(commentedOn(doc)).toEqual([REMEDIES_NEW]);
    await undoesExactly(doc, before, mode, applied.records, remedies.id, () => undoApply({ clause: remedies, records: applied.records }));
  });

  it.each(LATE_COMMENT)('%s, then Add comment: the comment sits on the clause; Undo, where offered, takes both back', async (_how, mode) => {
    const doc = open(true);
    const before = looksOf(doc);
    const applied = await applyClause({ clause: remedies, records: {}, mode });
    const commented = await addComment(remedies, applied.records, 'Added later.');
    expect(commented.code).toBe('comment-only');
    expect(commentedOn(doc)).toEqual([REMEDIES_NEW]);
    expect(lines(doc)).toContain(REMEDIES_NEW);
    await undoesExactly(doc, before, mode, commented.records, remedies.id, () => undoApply({ clause: remedies, records: commented.records }));
  });
});

const missing = (id: string, title: string) => ({ id, title, position: 'missing', options: [] }) as unknown as ReviewClause;

/** The add as the pane does it: the place and number from the document, then the apply. */
async function addMissing(doc: FakeDocument, clause: ReviewClause, place: { number: string; title: string }, wording: string, mode: ApplyMode) {
  const point = addPointFor(lines(doc).map((text) => ({ text })), place)!;
  const text = addedText(clause.title, wording, point);
  const engine = toAddEngineClause(clause, point.after, text, point.index);
  const outcome = await applyClause({ clause: engine, records: {}, mode, ...(withComment(mode) ? { commentText: 'Per playbook.' } : {}) });
  const records = { ...outcome.records, [clause.id]: { ...outcome.records[clause.id], addAfter: point.after, addText: text } };
  return { outcome, engine, text, records };
}

async function undoAdd(engine: EngineClause, records: ClauseRecords, id: string) {
  const outcome = await undoApply({ clause: engine, records });
  return clearsRecord(outcome.code) ? { ...outcome, records: afterAddUndone(outcome.records, records[id]) } : outcome;
}

const CASES = [
  {
    name: 'inside a section with numbered clauses, in the middle: "2.4" after 2.3',
    withLaw: true,
    clause: missing('taxes', 'Taxes'),
    place: { number: '2', title: 'Obligations' },
    wording: 'Each party pays its own taxes.',
    expected: ['2.4 Each party pays its own taxes.'],
    follows: LAST_OF_2,
  },
  {
    name: 'at the end of section 1: "1.2" after 1.1',
    withLaw: false,
    clause: missing('use', 'Use'),
    place: { number: '1', title: 'Definitions' },
    wording: 'Information includes copies.',
    expected: ['1.2 Information includes copies.'],
    follows: '1.1 Confidential Information means all information shared under this Agreement.',
  },
  {
    name: 'after a section with no numbered clause, at the end: "9. Term" after "8. Remedies"',
    withLaw: false,
    clause: missing('term', 'Term'),
    place: { number: '8', title: 'Remedies' },
    wording: 'This Agreement lasts two years.',
    expected: ['9. Term', 'This Agreement lasts two years.'],
    follows: REMEDIES,
  },
];

describe('a missing clause: add, then Undo', () => {
  describe.each(CASES)('$name', ({ withLaw, clause, place, wording, expected, follows }) => {
    it.each(MODES)('%s: added with its number after its place; Undo, where offered, puts the document back exactly', async (_how, mode) => {
      const doc = open(withLaw);
      const before = looksOf(doc);
      const added = await addMissing(doc, clause, place, wording, mode);
      expect(added.outcome.level).toBe('success');
      const now = lines(doc);
      expect(now.slice(now.indexOf(follows) + 1, now.indexOf(follows) + 1 + expected.length)).toEqual(expected);
      // the paragraph it follows is untouched
      expect(now).toContain(follows);
      expect(doc.changes().some((change) => change.revision.author === 'Dev Reviewer')).toBe(mode !== 'untracked');
      if (withComment(mode)) {
        expect(commentedOn(doc)).toHaveLength(1);
        expect(commentedOn(doc)[0]).toContain(expected.at(-1));
        expect(commentedOn(doc)[0]).not.toContain(follows);
      }
      await undoesExactly(doc, before, mode, added.records, clause.id, () => undoAdd(added.engine, added.records, clause.id));
    });

    it.each(LATE_COMMENT)('%s, then Add comment: the comment sits on the new words; Undo, where offered, takes both back', async (_how, mode) => {
      const doc = open(withLaw);
      const before = looksOf(doc);
      const added = await addMissing(doc, clause, place, wording, mode);
      const commented = await addComment(added.engine, added.records, 'Added later.');
      expect(commented.level).toBe('success');
      expect(commentedOn(doc)).toHaveLength(1);
      expect(commentedOn(doc)[0]).toContain(expected.at(-1));
      expect(commentedOn(doc)[0]).not.toContain(follows);
      await undoesExactly(doc, before, mode, commented.records, clause.id, () => undoAdd(added.engine, commented.records, clause.id));
    });
  });
});
