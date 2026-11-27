import { describe, expect, it } from 'vitest';

import { appliedWithoutTracking } from '@/review/logic/wordRecords';
import { clearsRecord, type UndoCode } from '@/word/engine/undo/messages';
import type { ApplyMode } from '@/word/engine/types';

import { applyClause } from '../../engine/apply';
import { setGdocsFlags } from '../../engine/flags';
import { undoApply } from '../../engine/undo';
import { TERM_NEW } from '../fakeDocs';
import { looksOf, open, term } from './helpers';

// The happy flow on the fake Google Doc, as word/dev/__tests__/happyFlow.test.ts runs it on the fake
// Word: every way a card writes to the document, then Undo, and the document comes back exactly.
// google-docs-add-on.apply-suggestion.r.three-ways-to-apply, google-docs-add-on.undo-suggestion.r.undo-takes-the-apply-back.

const MODES: [string, ApplyMode][] = [
  ['as a suggestion', 'tracked'],
  ['without tracking', 'untracked'],
  ['as a suggestion with a comment', 'tracked+comment'],
  ['without tracking, with a comment', 'untracked+comment'],
];

describe('apply on the fake Google Doc', () => {
  it.each(MODES)('writes the proposal %s, and the clause reads as proposed', async (_how, mode) => {
    const { doc, docs } = open();
    const outcome = await applyClause({ clause: term(), records: {}, mode, docs });
    expect(outcome.code).toBe(mode.startsWith('untracked') ? 'done-untracked' : 'done');
    expect(outcome.level).toBe('success');
    expect(doc.paragraphs()).toContain(TERM_NEW);
    const record = outcome.records.term;
    expect(record.paragraph).toBe(8);
    expect(record.tracked).toBe(!mode.startsWith('untracked'));
  });

  it('as a suggestion: the old words struck, then the new ones, under the signed-in name', async () => {
    const { doc, docs } = open();
    const outcome = await applyClause({ clause: term(), records: {}, mode: 'tracked', docs });
    expect(doc.markup()[8]).toBe('The obligations in this Agreement last for [-two (2)-][+five (5)+] years from the Effective Date.');
    expect(doc.pendingSuggestions().filter((suggestion) => suggestion.author === 'Ana Lawyer')).toHaveLength(2);
    // one SUGGEST batch, insert before strike, at the revision it read
    const write = doc.sent[0];
    expect(write.writeControl).toEqual({ writeMode: 'SUGGEST', requiredRevisionId: 'rev-1' });
    expect(write.requests.map((request) => Object.keys(request)[0])).toEqual(['insertText', 'deleteContentRange']);
    expect(outcome.records.term.suggestionIds).toEqual(['suggest.1', 'suggest.2']);
  });

  it('without tracking: a plain edit, no mark, no writeMode', async () => {
    const { doc, docs } = open();
    await applyClause({ clause: term(), records: {}, mode: 'untracked', docs });
    expect(doc.markup()[8]).toBe(TERM_NEW);
    expect(doc.sent[0].writeControl).toEqual({ requiredRevisionId: 'rev-1' });
  });

  it('with a comment: anchored to the clause, in its own batch, never a suggestion', async () => {
    const { doc, docs } = open();
    const outcome = await applyClause({ clause: term(), records: {}, mode: 'tracked+comment', commentText: 'Five years is our floor.', docs });
    expect(doc.comments()).toEqual([
      expect.objectContaining({ content: 'Five years is our floor.', on: TERM_NEW, author: 'Ana Lawyer' }),
    ]);
    expect(doc.sent[1].requests).toEqual([expect.objectContaining({ insertComment: expect.anything() })]);
    expect(doc.sent[1].writeControl?.writeMode).toBeUndefined();
    expect(outcome.records.term.commentIds).toEqual([doc.comments()[0].id]);
    expect(outcome.records.term.commentOutcome).toBe(true);
  });
});

describe('undo on the fake Google Doc', () => {
  it.each(MODES)('after an apply %s: Undo as the card offers it', async (_how, mode) => {
    const { doc, docs } = open();
    const before = looksOf(doc);
    const applied = await applyClause({ clause: term(), records: {}, mode, docs });
    // an apply without tracking offers no Undo (q.google-docs-add-on-undo-suggestion-same-as-word: as Word)
    expect(appliedWithoutTracking(applied.records, 'term')).toBe(mode.startsWith('untracked'));
    const undone = await undoApply({ clause: term(), records: applied.records, docs });
    if (mode.startsWith('untracked')) {
      expect(undone.code).toBe('untracked');
      expect(undone.records).toBe(applied.records);
      expect(doc.paragraphs()).toContain(TERM_NEW);
      return;
    }
    expect(undone.code).toBe('reverted');
    expect(clearsRecord(undone.code as UndoCode)).toBe(true);
    expect(undone.records.term).toBeUndefined();
    expect(looksOf(doc)).toEqual(before);
    // only the apply's own ids, deleted (not rejected), and the comment by its id
    const undoBatch = doc.sent[doc.sent.length - 1].requests;
    expect(undoBatch.every((request) => 'deleteSuggestion' in request || 'deleteComment' in request)).toBe(true);
  });

  it('a second Undo finds nothing and says so', async () => {
    const { docs } = open();
    const applied = await applyClause({ clause: term(), records: {}, mode: 'tracked', docs });
    const undone = await undoApply({ clause: term(), records: applied.records, docs });
    const again = await undoApply({ clause: term(), records: undone.records, docs });
    expect(again.code).toBe('nothing');
  });

  it('a press that writes nothing keeps the first apply’s ids, so Undo still finds them', async () => {
    const { doc, docs } = open();
    const before = looksOf(doc);
    const applied = await applyClause({ clause: term(), records: {}, mode: 'tracked', docs });
    const again = await applyClause({ clause: term(), records: applied.records, mode: 'tracked', docs });
    expect(again.code).toBe('no-change');
    expect(again.records.term.suggestionIds).toEqual(applied.records.term.suggestionIds);
    const undone = await undoApply({ clause: term(), records: { ...again.records, term: { ...again.records.term, level: 'success' } }, docs });
    expect(undone.code).toBe('reverted');
    expect(looksOf(doc)).toEqual(before);
  });
});

// The mechanism the PM's answers keep off (engine/flags.ts): built and proved, not offered.
describe('undo without tracking, behind its flag', () => {
  it('writes the saved words and their text style back', async () => {
    const restoreFlags = setGdocsFlags({ undoUntracked: true });
    try {
      const { doc, docs } = open();
      const before = doc.markup();
      expect(doc.styleOf('last for')).toEqual({ bold: true });
      const applied = await applyClause({ clause: term(), records: {}, mode: 'untracked+comment', docs });
      const undone = await undoApply({ clause: term(), records: applied.records, docs });
      expect(undone.code).toBe('reverted');
      expect(doc.markup()).toEqual(before);
      expect(doc.styleOf('last for')).toEqual({ bold: true });
      expect(doc.styleOf(' for two')).toEqual({});
      expect(doc.comments()).toEqual([]);
    } finally {
      restoreFlags();
    }
  });

  it('refuses once the clause reads otherwise', async () => {
    const restoreFlags = setGdocsFlags({ undoUntracked: true });
    try {
      const { doc, docs } = open();
      const applied = await applyClause({ clause: term(), records: {}, mode: 'untracked', docs });
      // someone types inside the clause (index 360 is in its paragraph) after the apply
      await doc.transport('Raj Partner').batchUpdate([{ insertText: { location: { index: 360, tabId: 't.main' }, text: 'X' } }]);
      const undone = await undoApply({ clause: term(), records: applied.records, docs });
      expect(undone.code).toBe('changed-since');
    } finally {
      restoreFlags();
    }
  });
});
