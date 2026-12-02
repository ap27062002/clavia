import { describe, expect, it } from 'vitest';

import { addPointFor, sectionNumbersFor } from '@/review/logic/sectionNumbers';
import { toAddEngineClause } from '@/review/logic/reviewClauses';
import type { ReviewClause } from '@/review/logic/reviewClauses';

import { applyClause } from '../../engine/apply';
import { paragraphList } from '../../engine/model/docText';
import { readModel } from '../../engine/model/readModel';
import { undoApply } from '../../engine/undo';
import { FakeGoogleDoc, PURPOSE_A, QUOTED, sampleDoc, TERM, USE } from '../fakeDocs';
import { card, looksOf, open } from './helpers';

// Where a clause sits: two clauses in one paragraph, a second tab, an emoji and curly quotes (UTF-16
// indexes), a list Google numbers itself, and a missing clause added after a paragraph.

const inline = (doc: FakeGoogleDoc) => readModel(doc.get({ includeTabsContent: true, suggestionsViewMode: 'SUGGESTIONS_INLINE' }));
const RUN_TEXT = sampleDoc().paragraphs().join('\n');

describe('two applies in one paragraph', () => {
  const twoSentences = (): FakeGoogleDoc =>
    new FakeGoogleDoc({
      tabs: [{ id: 't.1', blocks: ['Notices go to the address on the first page by courier. Either party may change its address by written notice.'] }],
    });
  const first = card('notice', 'Notices', 'Notices go to the address on the first page by courier.', 'Notices go to the address on the first page by email.');
  const second = card('address', 'Change of address', 'Either party may change its address by written notice.', 'Either party may change its address by notice to the other.');

  it('both land, each with its own suggestions, and each Undo takes back only its own', async () => {
    const doc = twoSentences();
    const docs = doc.transport();
    const before = looksOf(doc);
    const runText = doc.paragraphs().join('\n');
    const one = await applyClause({ clause: { ...first, documentAtRun: runText }, records: {}, mode: 'tracked', docs });
    expect(one.code).toBe('done');
    // the run's copy still reads as the paragraph once this pane's own suggestion is left out
    const two = await applyClause({ clause: { ...second, documentAtRun: runText }, records: one.records, mode: 'tracked', docs });
    expect(two.code).toBe('done');
    expect(doc.markup()[0]).toBe(
      'Notices go to the address on the first page by [-courier-][+email+]. Either party may change its address by [-written -]notice[+ to the other+].',
    );
    const undoneFirst = await undoApply({ clause: first, records: two.records, docs });
    expect(undoneFirst.code).toBe('reverted');
    expect(doc.markup()[0]).toBe('Notices go to the address on the first page by courier. Either party may change its address by [-written -]notice[+ to the other+].');
    const undoneSecond = await undoApply({ clause: second, records: undoneFirst.records, docs });
    expect(undoneSecond.code).toBe('reverted');
    expect(looksOf(doc)).toEqual(before);
  });

  it('one clause with two changes in it: written from the end backwards, every index still right', async () => {
    const { doc, docs } = open();
    const both = card('term', 'Term', TERM, 'The duties in this Agreement last for five (5) years from the Effective Date.');
    const outcome = await applyClause({ clause: both, records: {}, mode: 'tracked', docs });
    expect(outcome.code).toBe('done');
    expect(doc.markup()[8]).toBe('The [-obligations-][+duties+] in this Agreement last for [-two (2)-][+five (5)+] years from the Effective Date.');
    const order = doc.sent[0].requests.map((request) => ('insertText' in request ? request.insertText.location.index : 'deleteContentRange' in request ? request.deleteContentRange.range.startIndex : -1));
    expect(order).toEqual([...order].sort((left, right) => right - left));
  });
});

describe('a clause in a second tab', () => {
  it('is found there, written there with its tabId, and undone there', async () => {
    const { doc, docs } = open();
    const before = looksOf(doc);
    const purpose = card('purpose', 'Purpose', PURPOSE_A, 'Supplier may use the samples for any lawful purpose.', { documentAtRun: RUN_TEXT });
    const outcome = await applyClause({ clause: purpose, records: {}, mode: 'tracked+comment', docs });
    expect(outcome.code).toBe('done');
    expect(outcome.records.purpose.tabId).toBe('t.scheduleA');
    expect(doc.sent[0].requests.every((request) => JSON.stringify(request).includes('"tabId":"t.scheduleA"'))).toBe(true);
    expect(doc.paragraphs('t.scheduleA')).toContain('Supplier may use the samples for any lawful purpose.');
    expect(doc.paragraphs('t.main')).toEqual(sampleDoc().paragraphs('t.main'));
    expect(doc.comments()[0].on).toBe('Supplier may use the samples for any lawful purpose.');
    const undone = await undoApply({ clause: purpose, records: outcome.records, docs });
    expect(undone.code).toBe('reverted');
    expect(looksOf(doc)).toEqual(before);
  });
});

describe('UTF-16 indexes: an emoji and curly quotes', () => {
  it('a change after the emoji lands on the right words', async () => {
    const { doc, docs } = open();
    const outcome = await applyClause({ clause: card('ci', 'Confidential Information', QUOTED, QUOTED.replace('every', 'each')), records: {}, mode: 'tracked', docs });
    expect(outcome.code).toBe('done');
    expect(doc.markup()[2]).toBe('The “Confidential Information” includes [-every-][+each+] 📎 attachment shared under this Agreement.');
  });

  it('a change of the emoji itself takes the whole character, never half of it', async () => {
    const { doc, docs } = open();
    const outcome = await applyClause({ clause: card('ci', 'Confidential Information', QUOTED, QUOTED.replace('📎', '📄')), records: {}, mode: 'untracked', docs });
    expect(outcome.code).toBe('done-untracked');
    expect(doc.paragraphs()[2]).toBe(QUOTED.replace('📎', '📄'));
    const insert = doc.sent[0].requests.find((request) => 'insertText' in request) as { insertText: { text: string } };
    expect(insert.insertText.text).toBe('📄');
  });

  it('new words with straight quotes follow the document’s curly ones', async () => {
    const { doc, docs } = open();
    await applyClause({ clause: card('ci', 'Confidential Information', QUOTED, QUOTED.replace('includes', 'means and includes "all"')), records: {}, mode: 'untracked', docs });
    expect(doc.paragraphs()[2]).toContain('means and includes “all”');
  });
});

describe('section numbers from list nesting', () => {
  it('counts each paragraph’s number from Google’s pattern, as Word draws them', () => {
    const listed = paragraphList(inline(sampleDoc()));
    expect(listed.map((paragraph) => paragraph.list)).toEqual(['', '1.', '1.1.', '2.', '2.1.', '2.2.', '(a)', '3.', '3.1.', '4.', '', '', '', '', '', '', '']);
  });

  it('gives each clause its number through the review’s own reader', () => {
    const listed = paragraphList(inline(sampleDoc()));
    expect(sectionNumbersFor(listed, [USE, TERM, 'nowhere in this document at all'])).toEqual(['2.1', '3.1', undefined]);
  });
});

describe('a missing clause added after a paragraph', () => {
  const review = { id: 'survival', title: 'Survival', summary: 'Our NDA template keeps confidentiality after the term.' } as ReviewClause;

  it('writes only new paragraphs after it, styled as the heading it follows, and Undo takes them away', async () => {
    const { doc, docs } = open();
    const before = looksOf(doc);
    const point = addPointFor(paragraphList(inline(doc)), { number: '3', title: 'Term' });
    expect(point?.index).toBe(8);
    const engine = toAddEngineClause(review, point!.after, '4. Survival\nSections 2 and 3 survive the end of this Agreement.', point!.index, 7);
    const outcome = await applyClause({ clause: engine, records: {}, mode: 'tracked', docs });
    expect(outcome.code).toBe('done');
    expect(doc.paragraphs().slice(8, 11)).toEqual([TERM, '4. Survival', 'Sections 2 and 3 survive the end of this Agreement.']);
    const heading = inline(doc).paragraphs[9];
    expect(heading.styleType).toBe('HEADING_1');
    const undone = await undoApply({ clause: engine, records: outcome.records, docs });
    expect(undone.code).toBe('reverted');
    expect(looksOf(doc)).toEqual(before);
  });
});

describe('a comment added to an applied clause (LB-607)', () => {
  it('finds the clause by the wording put in, adds only the comment, and Undo removes both comments', async () => {
    const { doc, docs } = open();
    const before = looksOf(doc);
    const term = card('term', 'Term', TERM, 'The obligations in this Agreement last for ten (10) years from the Effective Date.');
    const applied = await applyClause({ clause: term, records: {}, mode: 'tracked+comment', commentText: 'Longer term.', docs });
    const commented = await applyClause({ clause: term, records: applied.records, mode: 'tracked+comment', commentText: 'Also: survival.', docs });
    expect(commented.code).toBe('comment-only');
    expect(doc.comments().map((comment) => comment.content)).toEqual(['Longer term.', 'Also: survival.']);
    expect(commented.records.term.commentIds).toHaveLength(2);
    expect(commented.records.term.suggestionIds).toEqual(applied.records.term.suggestionIds);
    const undone = await undoApply({ clause: term, records: commented.records, docs });
    expect(undone.code).toBe('reverted');
    expect(looksOf(doc)).toEqual(before);
  });
});
