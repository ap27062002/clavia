import { describe, expect, it } from 'vitest';

import { applyClause } from '../../engine/apply';
import { undoApply } from '../../engine/undo';
import { suggestRefusal } from '../../engine/requests/build';
import { DocsError, type DocsTransport } from '../../bridge/transport';
import { applyOutcomeMessage } from '@/word/unapplied/unapplied';

import { LAW, sampleDoc, sampleSpec, TERM, TERM_NEW } from '../fakeDocs';
import { card, looksOf, open, term } from './helpers';

// Every way an apply or an undo refuses, writing nothing: the clause changed since the run, the
// document moved between the read and the write, the clause is not there, Google takes no
// suggestion there, or Google refuses the edit. Each answers a code, never a sentence.

const RUN_TEXT = sampleDoc().paragraphs().join('\n');

/** A transport that lets someone else write between the engine's read and its write. */
function raced(docs: DocsTransport, write: () => Promise<unknown>): DocsTransport {
  let isFirst = true;
  return {
    ...docs,
    batchUpdate: async (requests, control) => {
      if (isFirst) {
        isFirst = false;
        await write();
      }
      return docs.batchUpdate(requests, control);
    },
  };
}

describe('the clause changed since the run (B1.11)', () => {
  it('refuses when someone typed in the clause after the run read it', async () => {
    const { doc, docs } = open();
    await doc.transport('Raj Partner').batchUpdate([{ insertText: { location: { index: 357, tabId: 't.main' }, text: 'mutual ' } }]);
    const before = looksOf(doc);
    const outcome = await applyClause({ clause: term({ documentAtRun: RUN_TEXT }), records: {}, mode: 'tracked', docs });
    expect(outcome.code).toBe('changed-since');
    expect(outcome.level).toBe('error');
    expect(looksOf(doc)).toEqual(before);
  });

  it('reads again and writes once more when the document moved between the read and the write (requiredRevisionId)', async () => {
    const { doc, docs } = open();
    const other = doc.transport('Raj Partner');
    const racing = raced(docs, () => other.batchUpdate([{ insertText: { location: { index: 2, tabId: 't.main' }, text: 'Draft ' } }]));
    const outcome = await applyClause({ clause: term(), records: {}, mode: 'tracked', docs: racing });
    // an edit elsewhere is not a change to this clause: see revisionClash.test.ts for the rest
    expect(outcome.code).toBe('done');
    expect(doc.paragraphs()).not.toContain(TERM);
  });

  it('refuses an undo once someone wrote inside the apply’s suggestion', async () => {
    const { doc, docs } = open();
    const applied = await applyClause({ clause: term(), records: {}, mode: 'tracked', docs });
    const inserted = doc.sent[0].requests[0] as { insertText: { location: { index: number } } };
    // a word of Ana's own suggestion taken out by Raj, as a plain edit
    const at = inserted.insertText.location.index;
    await doc.transport('Raj Partner').batchUpdate([{ deleteContentRange: { range: { startIndex: at, endIndex: at + 1, tabId: 't.main' } } }]);
    const before = looksOf(doc);
    const undone = await undoApply({ clause: term(), records: applied.records, docs });
    expect(undone.code).toBe('changed-since');
    expect(undone.records).toBe(applied.records);
    expect(looksOf(doc)).toEqual(before);
  });
});

describe('the clause is not in the document', () => {
  it('answers not-found and writes nothing', async () => {
    const { doc, docs } = open();
    const missing = card('ip', 'Intellectual Property', 'All intellectual property created stays with the party who made it.', 'Both parties own it jointly.');
    const outcome = await applyClause({ clause: missing, records: {}, mode: 'tracked', docs });
    expect(outcome.code).toBe('not-found');
    expect(doc.sent).toEqual([]);
  });

  it('answers no-row for a card with no id, before reading anything', async () => {
    const { doc, docs } = open();
    const outcome = await applyClause({ clause: term({ id: '' }), records: {}, mode: 'tracked', docs });
    expect(outcome.code).toBe('no-row');
    expect(doc.sent).toEqual([]);
  });
});

describe('where Google takes no suggestion', () => {
  const header = card('head', 'Header', 'Mutual Non-Disclosure Agreement – Confidential', 'Mutual Non-Disclosure Agreement – Strictly Confidential', { paragraphIndex: 17 });

  it('refuses a suggestion in a header with its own code, and writes no plain edit instead', async () => {
    const { doc, docs } = open();
    const outcome = await applyClause({ clause: header, records: {}, mode: 'tracked', docs });
    expect(outcome.code).toBe('suggest-not-allowed');
    expect(outcome.level).toBe('error');
    expect(doc.sent).toEqual([]);
    const withComment = await applyClause({ clause: header, records: {}, mode: 'tracked+comment', docs });
    expect(withComment.code).toBe('suggest-not-allowed');
  });

  it('still applies there without tracking (the PM: untracked stays)', async () => {
    const { doc, docs } = open();
    const outcome = await applyClause({ clause: header, records: {}, mode: 'untracked', docs });
    expect(outcome.code).toBe('done-untracked');
    expect(doc.headerParagraphs('t.main')).toEqual(['Mutual Non-Disclosure Agreement – Strictly Confidential']);
  });

  it('never sends a table-column change in suggest mode, and reads Google’s refusal of one as the same code', async () => {
    expect(suggestRefusal([{ updateTableColumnProperties: {} }], 'body')).toMatch(/updateTableColumnProperties/);
    expect(suggestRefusal([{ insertText: { location: { index: 1 }, text: 'x' } }], 'body')).toBeUndefined();
    const { doc, docs } = open();
    // a transport whose batch Google refuses for suggest mode
    const refusing: DocsTransport = {
      ...docs,
      batchUpdate: async () => {
        throw new DocsError('Invalid requests[0].insertText: this change is not supported in suggest mode.', { status: 400 });
      },
    };
    const outcome = await applyClause({ clause: term(), records: {}, mode: 'tracked', docs: refusing });
    expect(outcome.code).toBe('suggest-not-allowed');
    expect(doc.paragraphs()).toContain(TERM);
  });

  it('a clause in a table cell takes a suggestion: its words change no column', async () => {
    const { doc, docs } = open();
    const outcome = await applyClause({ clause: card('law', 'Governing law', LAW, LAW.replace('New York', 'Delaware')), records: {}, mode: 'tracked', docs });
    expect(outcome.code).toBe('done');
    expect(doc.markup()).toContain('This Agreement is governed by the laws of the State of [-New York-][+Delaware+].');
  });
});

describe('Google refuses or does not answer', () => {
  it('comment or view access only: read-only, nothing written', async () => {
    const { doc, docs } = open();
    doc.failNext = { on: 'batchUpdate', error: new DocsError('The caller does not have permission', { status: 403 }) };
    const outcome = await applyClause({ clause: term(), records: {}, mode: 'tracked', docs });
    expect(outcome.code).toBe('read-only');
    expect(doc.paragraphs()).toContain(TERM);
  });

  it('a write that never answered is never "unchanged": unconfirmed', async () => {
    const { doc, docs } = open();
    doc.failNext = { on: 'batchUpdate', error: new DocsError('timed out', { unanswered: true }) };
    const outcome = await applyClause({ clause: term(), records: {}, mode: 'tracked', docs });
    expect(outcome.code).toBe('unconfirmed');
  });

  it('a document that cannot be read: an error, nothing written', async () => {
    const { doc, docs } = open();
    doc.failNext = { on: 'get', error: new DocsError('backend error', { status: 503 }) };
    const outcome = await applyClause({ clause: term(), records: {}, mode: 'tracked', docs });
    expect(outcome.code).toBe('save-problem');
    expect(doc.sent).toEqual([]);
  });

  it('an undo of someone else’s suggestion id is refused by Google, and the row stays applied', async () => {
    const { doc, docs } = open();
    const applied = await applyClause({ clause: term(), records: {}, mode: 'tracked', docs });
    // the record claims the other side's suggestion as its own: Google lets only its author delete it
    const forged = { ...applied.records, term: { ...applied.records.term, suggestionIds: ['theirs.1'], suggestionHashes: {} } };
    const undone = await undoApply({ clause: term(), records: forged, docs });
    expect(undone.code).toBe('read-only');
    expect(undone.records).toBe(forged);
    expect(doc.paragraphs()).toContain(TERM_NEW);
  });
});

describe('a change too large for one Google Docs write', () => {
  // 101 words changed, each three words from the next: two requests apiece, just over the add-on's 200
  const words = (changed: boolean) =>
    Array.from({ length: 101 }, (_, n) => `${changed ? 'later' : 'early'}${String(n)} keeps the same`).join(' ') + '.';
  const LONG = words(false);

  it('answers too-large before sending anything, and never splits the write', async () => {
    const spec = sampleSpec();
    spec.tabs[0].blocks.push(LONG);
    const { doc, docs } = open(sampleDoc(spec));
    const before = looksOf(doc);
    const outcome = await applyClause({ clause: card('long', 'Long', LONG, words(true)), records: {}, mode: 'tracked', docs });
    expect(outcome.code).toBe('too-large');
    expect(outcome.level).toBe('error');
    expect(doc.sent).toEqual([]);
    expect(looksOf(doc)).toEqual(before);
  }, 20_000);

  it('an undo too large for one write deletes nothing, and the row stays applied', async () => {
    // 201 suggestions of Ana's own in one paragraph, all claimed by the record: one delete apiece
    const ids = Array.from({ length: 201 }, (_, n) => `ours.${String(n)}`);
    const spec = sampleSpec();
    spec.tabs[0].blocks.push({ runs: ids.map((id) => ({ text: `w${id.slice(5)} `, insertedBy: id })) });
    spec.suggestionAuthors = { ...spec.suggestionAuthors, ...Object.fromEntries(ids.map((id) => [id, 'Ana Lawyer'])) };
    const { doc, docs } = open(sampleDoc(spec));
    const applied = await applyClause({ clause: term(), records: {}, mode: 'tracked', docs });
    const claimed = { ...applied.records, term: { ...applied.records.term, suggestionIds: [...(applied.records.term as { suggestionIds: string[] }).suggestionIds, ...ids] } };
    const sent = doc.sent.length;
    const before = looksOf(doc);
    const undone = await undoApply({ clause: term(), records: claimed, docs });
    expect(undone.code).toBe('error');
    expect(undone.reason).toContain('at most 200');
    expect(undone.records).toBe(claimed);
    expect(doc.sent.length).toBe(sent);
    expect(looksOf(doc)).toEqual(before);
  }, 20_000);

  it('the sidebar words it for Google Docs', () => {
    expect(applyOutcomeMessage('too-large', 'google')).toBe(
      'This change is too large for one Google Docs edit. Shorten the wording, or apply it in parts.',
    );
  });
});
