import { describe, expect, it } from 'vitest';

import { hasUndoableAccept } from '@/word/engine/accept/acceptChanges';
import { ACCEPT_CODES, UNDO_ACCEPT_CODES } from '@/word/engine/accept/messages';
import { acceptRecordKey } from '@/word/engine/types';

import { settleTheirs, undoSettle } from '../../engine/settle';
import { applyClause } from '../../engine/apply';
import { NORTHWIND } from '../fakeDocs';
import { card, looksOf, open, term } from './helpers';

// Accept changes on a card (google-docs-add-on.settle-their-suggestion): the other side's
// suggestion in one clause, accepted or rejected by its id, and Undo from the copy the accept made.

const RETURNS_NOW = 'The Receiving Party returns all copies within sixty (60) days of a written request.';
const RETURNS_THEN = 'The Receiving Party returns all copies within thirty (30) days of a written request.';
const returns = (recommendation: string) => card('returns', 'Return of information', RETURNS_NOW, RETURNS_NOW, { recommendation });

describe('accept or reject the other side’s suggestions in a clause', () => {
  it('accepts theirs: the clause reads with their words and no suggestion is left', async () => {
    const { doc, docs } = open();
    const outcome = await settleTheirs({ clause: returns('accept'), records: {}, docs });
    expect(outcome.code).toBe('done');
    expect(ACCEPT_CODES).toContain(outcome.code);
    expect(doc.markup()[5]).toBe(RETURNS_NOW);
    expect(doc.pendingSuggestions()).toEqual([]);
    expect(doc.sent[0].requests).toEqual([{ acceptSuggestion: { suggestionId: 'theirs.1' } }]);
    expect(hasUndoableAccept(outcome.records, 'returns')).toBe(true);
    expect(outcome.copy?.count).toBe(1);
  });

  it('rejects theirs when asked: the clause reads as before they wrote', async () => {
    const { doc, docs } = open();
    const outcome = await settleTheirs({ clause: returns('counter'), records: {}, mode: 'reject', docs });
    expect(outcome.code).toBe('done');
    expect(doc.markup()[5]).toBe(RETURNS_THEN);
  });

  it('a counter recommendation is not an accept: wrong-row, nothing changed', async () => {
    const { doc, docs } = open();
    const outcome = await settleTheirs({ clause: returns('counter'), records: {}, docs });
    expect(outcome.code).toBe('wrong-row');
    expect(doc.sent).toEqual([]);
  });

  it('a clause with none of theirs: nothing, and the record says so (no Undo)', async () => {
    const { doc, docs } = open();
    const outcome = await settleTheirs({ clause: term({ recommendation: 'accept' }), records: {}, docs });
    expect(outcome.code).toBe('nothing');
    expect(outcome.records[acceptRecordKey('term')]?.code).toBe('nothing');
    expect(hasUndoableAccept(outcome.records, 'term')).toBe(false);
    expect(doc.sent).toEqual([]);
  });

  it('their suggestion taken out a minute ago: nothing, and nothing else changes', async () => {
    const { doc, docs } = open();
    await doc.transport(NORTHWIND).batchUpdate([{ deleteSuggestion: { suggestionId: 'theirs.1' } }]);
    const before = looksOf(doc);
    const outcome = await settleTheirs({ clause: card('returns', 'Return', RETURNS_THEN, RETURNS_THEN, { recommendation: 'accept' }), records: {}, docs });
    expect(outcome.code).toBe('nothing');
    expect(looksOf(doc)).toEqual(before);
  });

  it('leaves this pane’s own suggestions alone', async () => {
    const { doc, docs } = open();
    const applied = await applyClause({ clause: term(), records: {}, mode: 'tracked', docs });
    const outcome = await settleTheirs({ clause: term({ recommendation: 'accept', diffHtml: 'The obligations in this Agreement last for five (5) years from the Effective Date.' }), records: applied.records, docs });
    expect(outcome.code).toBe('nothing');
    expect(doc.pendingSuggestions().filter((suggestion) => suggestion.author === 'Ana Lawyer')).toHaveLength(2);
  });
});

describe('Undo after Accept changes, from the copy the accept made', () => {
  it('puts their suggestion back: the clause reads as before, the change is pending again', async () => {
    const { doc, docs } = open();
    const original = doc.originalParagraphs();
    const accepted = await settleTheirs({ clause: returns('accept'), records: {}, docs });
    const undone = await undoSettle({ clause: returns('accept'), records: accepted.records, docs, copy: accepted.copy });
    expect(UNDO_ACCEPT_CODES).toContain(undone.code);
    // the suggestion is back, but under the signed-in name: Google makes no suggestion in another's
    expect(undone.code).toBe('restored-warn');
    expect(doc.markup()[5]).toBe('The Receiving Party returns all copies within [-thirty (30)-][+sixty (60)+] days of a written request.');
    expect(doc.originalParagraphs()).toEqual(original);
    expect(doc.pendingSuggestions().map((suggestion) => suggestion.author)).toEqual(['Ana Lawyer', 'Ana Lawyer']);
    expect(undone.records[acceptRecordKey('returns')]).toBeUndefined();
  });

  it('after a reject, too', async () => {
    const { doc, docs } = open();
    const rejected = await settleTheirs({ clause: returns('counter'), records: {}, mode: 'reject', docs });
    const undone = await undoSettle({ clause: returns('counter'), records: rejected.records, docs, copy: rejected.copy });
    expect(undone.code).toBe('restored-warn');
    expect(doc.markup()[5]).toBe('The Receiving Party returns all copies within [-thirty (30)-][+sixty (60)+] days of a written request.');
  });

  it('refuses once the clause changed since the accept', async () => {
    const { doc, docs } = open();
    const accepted = await settleTheirs({ clause: returns('accept'), records: {}, docs });
    await doc.transport('Raj Partner').batchUpdate([{ insertText: { location: { index: 220, tabId: 't.main' }, text: 'also ' } }]);
    const undone = await undoSettle({ clause: returns('accept'), records: accepted.records, docs, copy: accepted.copy });
    expect(undone.code).toBe('changed');
    expect(undone.records).toBe(accepted.records);
  });

  it('with no copy (the sidebar was closed): no-record, and the row lets go', async () => {
    const { docs } = open();
    const accepted = await settleTheirs({ clause: returns('accept'), records: {}, docs });
    const undone = await undoSettle({ clause: returns('accept'), records: accepted.records, docs, copy: undefined });
    expect(undone.code).toBe('no-record');
    expect(undone.records[acceptRecordKey('returns')]).toBeUndefined();
  });
});
