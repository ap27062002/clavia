import { describe, expect, it } from 'vitest';

import { applyClause } from '../../engine/apply';
import { settleTheirs, undoSettle } from '../../engine/settle';
import { undoApply } from '../../engine/undo';
import type { DocsTransport } from '../../bridge/transport';
import { sampleDoc, sampleSpec, TERM, TERM_NEW } from '../fakeDocs';
import { card, looksOf, open, term } from './helpers';

// A requiredRevisionId refusal means someone edited ANYWHERE in the document between the engine's
// read and its write. Each engine reads again and writes once more; a second clash answers
// 'edited-meanwhile' (Try again), and a clause that itself moved still answers 'changed-since'.

const RUN_TEXT = sampleDoc().paragraphs().join('\n');

/** A transport where someone else writes just before each of the engine's first `times` guarded writes. */
function racedTimes(docs: DocsTransport, times: number, write: () => Promise<unknown>): DocsTransport {
  let left = times;
  return {
    ...docs,
    batchUpdate: async (requests, control) => {
      if (left > 0 && control?.requiredRevisionId) {
        left -= 1;
        await write();
      }
      return docs.batchUpdate(requests, control);
    },
  };
}

/** Raj types a word in the title, far from every clause these tests touch. */
const elsewhere = (doc: ReturnType<typeof open>['doc']) => () =>
  doc.transport('Raj Partner').batchUpdate([{ insertText: { location: { index: 2, tabId: 't.main' }, text: 'Draft ' } }]);

describe('apply, a revision clash', () => {
  it('a clash then success: reads again, writes once more, and answers done', async () => {
    const { doc, docs } = open();
    const racing = racedTimes(docs, 1, elsewhere(doc));
    const outcome = await applyClause({ clause: term({ documentAtRun: RUN_TEXT }), records: {}, mode: 'tracked', docs: racing });
    expect(outcome.code).toBe('done');
    expect(doc.pendingSuggestions().filter((suggestion) => suggestion.author === 'Ana Lawyer').length).toBeGreaterThan(0);
    expect(outcome.records.term.diag).toContain('revision');
  });

  it('two clashes: edited-meanwhile, nothing written, not changed-since', async () => {
    const { doc, docs } = open();
    const racing = racedTimes(docs, 2, elsewhere(doc));
    const outcome = await applyClause({ clause: term(), records: {}, mode: 'tracked', docs: racing });
    expect(outcome.code).toBe('edited-meanwhile');
    expect(outcome.level).toBe('error');
    expect(doc.paragraphs()).toContain(TERM);
    expect(doc.pendingSuggestions().filter((suggestion) => suggestion.author === 'Ana Lawyer')).toEqual([]);
  });

  it('a clash where the clause itself changed: the re-check still refuses changed-since', async () => {
    const { doc, docs } = open();
    const racing = racedTimes(docs, 1, () =>
      doc.transport('Raj Partner').batchUpdate([{ insertText: { location: { index: 357, tabId: 't.main' }, text: 'mutual ' } }]),
    );
    const outcome = await applyClause({ clause: term({ documentAtRun: RUN_TEXT }), records: {}, mode: 'tracked', docs: racing });
    expect(outcome.code).toBe('changed-since');
    expect(doc.pendingSuggestions().filter((suggestion) => suggestion.author === 'Ana Lawyer')).toEqual([]);
  });
});

describe('undo, a revision clash', () => {
  it('a clash then success: the suggestions go and the row clears', async () => {
    const { doc, docs } = open();
    const applied = await applyClause({ clause: term(), records: {}, mode: 'tracked', docs });
    const racing = racedTimes(docs, 1, elsewhere(doc));
    const undone = await undoApply({ clause: term(), records: applied.records, docs: racing });
    expect(undone.code).toBe('reverted');
    expect(undone.records.term).toBeUndefined();
    expect(doc.pendingSuggestions().filter((suggestion) => suggestion.author === 'Ana Lawyer')).toEqual([]);
  });

  it('two clashes: edited-meanwhile, nothing deleted, the row stays applied', async () => {
    const { doc, docs } = open();
    const applied = await applyClause({ clause: term(), records: {}, mode: 'tracked', docs });
    const racing = racedTimes(docs, 2, elsewhere(doc));
    const undone = await undoApply({ clause: term(), records: applied.records, docs: racing });
    expect(undone.code).toBe('edited-meanwhile');
    expect(undone.records.term).toBeDefined();
    expect(doc.pendingSuggestions().filter((suggestion) => suggestion.author === 'Ana Lawyer').length).toBeGreaterThan(0);
  });
});

describe('accept changes, a revision clash', () => {
  const RETURNS_NOW = 'The Receiving Party returns all copies within sixty (60) days of a written request.';
  const returns = () => card('returns', 'Return of information', RETURNS_NOW, RETURNS_NOW, { recommendation: 'accept' });

  it('a clash then success: accepted after one more read', async () => {
    const { doc, docs } = open();
    const outcome = await settleTheirs({ clause: returns(), records: {}, docs: racedTimes(docs, 1, elsewhere(doc)) });
    expect(outcome.code).toBe('done');
    expect(doc.pendingSuggestions()).toEqual([]);
  });

  it('two clashes: an error, nothing taken', async () => {
    const { doc, docs } = open();
    const outcome = await settleTheirs({ clause: returns(), records: {}, docs: racedTimes(docs, 2, elsewhere(doc)) });
    expect(outcome.code).toBe('error');
    expect(doc.pendingSuggestions().map((suggestion) => suggestion.id)).toContain('theirs.1');
  });

  it('its Undo retries a clash once and restores', async () => {
    const { doc, docs } = open();
    const accepted = await settleTheirs({ clause: returns(), records: {}, docs });
    // Undo after Accept finds the clause by its index, so the other edit lands after it: in Schedule A
    const later = () => doc.transport('Raj Partner').batchUpdate([{ insertText: { location: { index: 1, tabId: 't.scheduleA' }, text: 'Draft ' } }]);
    const undone = await undoSettle({ clause: returns(), records: accepted.records, docs: racedTimes(docs, 1, later), copy: accepted.copy });
    expect(undone.code).toBe('restored-warn');
  });
});

describe('undo of a comment-only apply', () => {
  it('the apply wrote no suggestion: Undo removes the comment, answers reverted and clears the row', async () => {
    // the document already reads as proposed: the apply adds only the comment
    const spec = sampleSpec();
    const blocks = spec.tabs[0].blocks;
    const at = blocks.findIndex((block) => typeof block === 'object' && 'runs' in block && block.runs?.some((run) => run.text === 'last'));
    blocks[at] = { text: TERM_NEW, list: { id: 'kix.sections', level: 1 } };
    const { doc, docs } = open(sampleDoc(spec));
    const before = looksOf(doc);
    const applied = await applyClause({ clause: term(), records: {}, mode: 'tracked+comment', commentText: 'Five years.', docs });
    expect(applied.code).toBe('comment-only');
    expect(applied.records.term.suggestionIds ?? []).toEqual([]);
    const undone = await undoApply({ clause: term(), records: applied.records, docs });
    expect(undone.code).toBe('reverted');
    expect(undone.removed).toBe(1);
    expect(undone.records.term).toBeUndefined();
    expect(looksOf(doc)).toEqual(before);
  });
});
