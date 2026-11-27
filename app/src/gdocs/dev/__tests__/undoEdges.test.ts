import { describe, expect, it } from 'vitest';

import { applyClause } from '../../engine/apply';
import { undoApply } from '../../engine/undo';
import type { DocsTransport } from '../../bridge/transport';
import { DocsError } from '../../bridge/transport';
import { TERM, TERM_NEW } from '../fakeDocs';
import { open, term } from './helpers';

// Undo's edges on the fake Google Doc (LB-1077 review): part of the apply accepted, the read-back
// failing after the delete, and a comment that cannot be deleted.

describe('undo, edges', () => {
  it('when only some of the apply’s suggestions are left and the rest were accepted, answers accepted and writes nothing', async () => {
    const { doc, docs } = open();
    const applied = await applyClause({ clause: term(), records: {}, mode: 'tracked', docs });
    const ids = applied.records.term.suggestionIds as string[];
    expect(ids.length).toBeGreaterThan(1);
    await doc.transport('Raj Partner').batchUpdate([{ acceptSuggestion: { suggestionId: ids[0] } }]);
    const sentBefore = doc.sent.length;

    const undone = await undoApply({ clause: term(), records: applied.records, docs });
    expect(undone.code).toBe('accepted');
    expect(undone.code).not.toBe('reverted');
    expect(undone.records).toBe(applied.records);
    expect(doc.sent.length).toBe(sentBefore);
    expect(doc.paragraphs()).toContain(TERM_NEW);
  });

  it('when the read-back after the delete fails, answers reverted with a warning, not an error', async () => {
    const { doc, docs } = open();
    const applied = await applyClause({ clause: term(), records: {}, mode: 'tracked', docs });
    let reads = 0;
    const flaky: DocsTransport = {
      ...docs,
      get: async (options) => {
        reads += 1;
        if (reads === 2) throw new DocsError('Google Docs did not answer in time', { unanswered: true });
        return docs.get(options);
      },
    };

    const undone = await undoApply({ clause: term(), records: applied.records, docs: flaky });
    expect(undone.code).toBe('reverted');
    expect(undone.level).toBe('warning');
    expect(undone.warn).toBe('unconfirmed');
    expect(undone.records.term).toBeUndefined();
    expect(doc.paragraphs()).toContain(TERM);
  });

  it('deletes the comments in their own batch after the suggestions, so a comment that cannot be deleted does not fail the undo', async () => {
    const { doc, docs } = open();
    const applied = await applyClause({ clause: term(), records: {}, mode: 'tracked+comment', docs });
    const batches: string[][] = [];
    const refusesComments: DocsTransport = {
      ...docs,
      batchUpdate: async (requests, writeControl) => {
        batches.push(requests.map((request) => Object.keys(request)[0]));
        if (requests.some((request) => 'deleteComment' in request)) throw new DocsError('The comment was not found', { status: 404 });
        return docs.batchUpdate(requests, writeControl);
      },
    };

    const undone = await undoApply({ clause: term(), records: applied.records, docs: refusesComments });
    expect(undone.code).toBe('reverted');
    expect(undone.removed).toBe(0);
    expect(batches).toHaveLength(2);
    expect(batches[0].every((kind) => kind === 'deleteSuggestion')).toBe(true);
    expect(batches[1].every((kind) => kind === 'deleteComment')).toBe(true);
    expect(doc.paragraphs()).toContain(TERM);
  });
});
