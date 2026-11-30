import { afterEach, describe, expect, it, vi } from 'vitest';

import { inHost } from '@/review/logic/hostWords';
import { acceptedInDocument, appliedIn, appliedWithoutTracking } from '@/review/logic/wordRecords';
import { goToClauseIn } from '@/review/session/goToClause';
import { readDocumentText } from '@/review/session/useReviewSession';
import { ACCEPT_CODES, UNDO_ACCEPT_CODES } from '@/word/engine/accept/messages';
import { APPLY_CODES } from '@/word/engine/apply/outcome/messages';
import { clearsRecord, UNDO_CODES, type UndoCode } from '@/word/engine/undo/messages';
import { applyCardStateFor, applyOutcomeMessage } from '@/word/unapplied/unapplied';

import { card, term } from '../dev/__tests__/helpers';
import { FakeGoogleDoc, NORTHWIND, sampleDoc, TERM, TERM_NEW, USE } from '../dev/fakeDocs';
import { googleDocsHostFrom } from '../googleDocsHost';

// The Google host holds the contract PlaybookReviewScreen reads every document through
// (documentHost/types.ts), as word/__tests__/wordHost.test.ts and documentHost/web/webHost.test.ts
// prove it for Word and the web: the same calls, answering the Word host's codes and shapes.

const RETURNS_NOW = 'The Receiving Party returns all copies within sixty (60) days of a written request.';
const hostOn = (doc: FakeGoogleDoc = sampleDoc()) => ({ doc, host: googleDocsHostFrom(doc.transport()) });
const WORD_APPLY = new Set<string>([...APPLY_CODES, 'suggest-not-allowed']);

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('the Google Docs document host', () => {
  it('is the google kind, with every call the review screen makes', () => {
    const { host } = hostOn();
    expect(host.kind).toBe('google');
    expect(host.available).toBe(true);
    expect(host.writeBlocked).toBeUndefined();
    for (const call of ['readText', 'trackedChanges', 'goto', 'onSelection', 'apply', 'undo', 'accept', 'undoAccept', 'hasUndoableAccept', 'sectionNumbers', 'addPoint', 'gotoAddPoint'] as const) {
      expect(typeof host[call]).toBe('function');
    }
  });

  it('without a transport: not available, and every write answers an error that writes nothing', async () => {
    const host = googleDocsHostFrom(undefined);
    expect(host.available).toBe(false);
    expect((await host.readText()).ok).toBe(false);
    expect((await host.apply({ clause: term(), records: {}, mode: 'tracked' })).level).toBe('error');
    await expect(readDocumentText(host)).rejects.toThrow('Could not read the document from Google Docs.');
  });

  it('reads the document as the run needs it: `{ text }`, and the pending changes as `{ changes }`', async () => {
    const { host } = hostOn();
    const text = await readDocumentText(host);
    expect(text).toContain(USE);
    const changes = await host.trackedChanges();
    expect((changes.data as { changes: { author: string }[] }).changes.map((change) => change.author)).toEqual([NORTHWIND, NORTHWIND]);
    // the file's name and address, from the read
    expect(host.source()).toEqual({ title: 'Northwind NDA', url: 'https://docs.google.com/document/d/doc-1/edit' });
  });

  it('goes to a clause: Google Docs’ selection lands on its paragraph', async () => {
    const { doc, host } = hostOn();
    const went = await goToClauseIn(host, undefined, 'The Receiving Party uses the information only to evaluate the Purpose.');
    expect(went.ok).toBe(true);
    expect(doc.selection).toEqual({ startIndex: 146, endIndex: 216, tabId: 't.main' });
    const gone = await host.goto('Nothing like this sits anywhere in that contract today.', { strict: true });
    expect(gone.ok).toBe(false);
  });

  it('refuses Go to on a clause in a header, and never selects the body words at the header’s indexes', async () => {
    const { doc, host } = hostOn();
    const before = doc.selection;
    const went = await host.goto('Mutual Non-Disclosure Agreement – Confidential');
    expect(went.ok).toBe(false);
    expect(went.data).toEqual({ status: 'not-in-body' });
    expect(went.error).toContain('header');
    expect(doc.selection).toEqual(before);
    // the body's own title is still gone to
    expect((await host.goto('Mutual Non-Disclosure Agreement')).ok).toBe(true);
    expect(doc.selection).toEqual(expect.objectContaining({ tabId: 't.main' }));
    expect(doc.selection).not.toHaveProperty('segmentId');
  });

  it('numbers each clause from Google’s lists, and finds and marks where a missing clause goes', async () => {
    const { doc, host } = hostOn();
    expect(await host.sectionNumbers?.([USE, TERM])).toEqual(['2.1', '3.1']);
    const point = await host.addPoint?.({ number: '3', title: 'Term' });
    expect(point).toEqual(expect.objectContaining({ index: 8, after: TERM }));
    const went = await goToClauseIn(host, { position: 'missing', addAt: { number: '3', title: 'Term' } }, '');
    expect(went.ok).toBe(true);
    expect(doc.selection).toEqual({ startIndex: 348, endIndex: 429, tabId: 't.main' });
  });
});

describe('the selection, asked for while the sidebar is shown (Google sends no event)', () => {
  it('tells each new selection once, and stops asking while the page is hidden', async () => {
    vi.useFakeTimers();
    const listeners: (() => void)[] = [];
    const page = { visibilityState: 'visible', addEventListener: (_type: string, listener: () => void) => listeners.push(listener), removeEventListener: vi.fn() };
    vi.stubGlobal('document', page);
    const doc = sampleDoc();
    const docs = doc.transport();
    const asked = vi.spyOn(docs, 'selectionText');
    const host = googleDocsHostFrom(docs, { selectionEveryMs: 1000 });
    const seen: string[] = [];
    const stop = host.onSelection((text) => seen.push(text));
    doc.selectWords('two (2) years');
    await vi.advanceTimersByTimeAsync(1000);
    await vi.advanceTimersByTimeAsync(1000);
    expect(seen).toEqual(['two (2) years']);
    page.visibilityState = 'hidden';
    listeners.forEach((listener) => listener());
    const calls = asked.mock.calls.length;
    await vi.advanceTimersByTimeAsync(5000);
    expect(asked.mock.calls.length).toBe(calls);
    page.visibilityState = 'visible';
    listeners.forEach((listener) => listener());
    doc.selectWords('sixty (60)');
    await vi.advanceTimersByTimeAsync(1000);
    expect(seen).toEqual(['two (2) years', 'sixty (60)']);
    stop();
    await vi.advanceTimersByTimeAsync(5000);
    expect(seen).toHaveLength(2);
  });

  it('one poll for every listener (the Ask tab’s chip and its tools): a late one is told what was seen, the poll stops with the last', async () => {
    vi.useFakeTimers();
    const doc = sampleDoc();
    const docs = doc.transport();
    const asked = vi.spyOn(docs, 'selectionText');
    const host = googleDocsHostFrom(docs, { selectionEveryMs: 1000 });
    const first: string[] = [];
    const second: string[] = [];
    const stopFirst = host.onSelection((text) => first.push(text));
    doc.selectWords('two (2) years');
    await vi.advanceTimersByTimeAsync(1000);
    const stopSecond = host.onSelection((text) => second.push(text));
    expect(second).toEqual(['two (2) years']);
    const before = asked.mock.calls.length;
    await vi.advanceTimersByTimeAsync(3000);
    expect(asked.mock.calls.length - before).toBe(3);
    stopFirst();
    stopSecond();
    const after = asked.mock.calls.length;
    await vi.advanceTimersByTimeAsync(3000);
    expect(asked.mock.calls.length).toBe(after);
  });
});

describe('its outcomes are the Word host’s', () => {
  it('apply and undo answer Word’s codes, and the review reads them as it reads Word’s', async () => {
    const { host } = hostOn();
    const applied = await host.apply({ clause: term(), records: {}, mode: 'tracked' });
    expect(WORD_APPLY.has(applied.code)).toBe(true);
    expect(appliedIn(applied.records).has('term')).toBe(true);
    const undone = await host.undo({ clause: term(), records: applied.records });
    expect(UNDO_CODES).toContain(undone.code);
    expect(undone).toEqual(expect.objectContaining({ rejected: 2, removed: 0, acceptedGone: 0 }));
    expect(clearsRecord(undone.code)).toBe(true);
  });

  it('once someone accepted the apply’s suggestion, Undo is hidden (the PM’s answer)', async () => {
    const { doc, host } = hostOn();
    const applied = await host.apply({ clause: term(), records: {}, mode: 'tracked' });
    for (const id of applied.records.term.suggestionIds as string[]) {
      await doc.transport('Raj Partner').batchUpdate([{ acceptSuggestion: { suggestionId: id } }]);
    }
    const undone = await host.undo({ clause: term(), records: applied.records });
    expect(undone.code).toBe<UndoCode>('untracked');
    expect(clearsRecord(undone.code)).toBe(false);
    // the card reads the record as one with no Undo, still applied, by its own flag: the apply
    // stays a tracked one, so nothing that keys off `tracked` reads it as untracked
    expect(acceptedInDocument(undone.records, 'term')).toBe(true);
    expect(undone.records.term.tracked).not.toBe(false);
    expect(appliedWithoutTracking(undone.records, 'term')).toBe(false);
    expect(appliedIn(undone.records).has('term')).toBe(true);
    expect(doc.paragraphs()).toContain(TERM_NEW);
  });

  it('Accept changes and its Undo: Word’s accept codes, the copy kept in this host’s memory only', async () => {
    const { doc, host } = hostOn();
    const clause = card('returns', 'Return of information', RETURNS_NOW, RETURNS_NOW, { recommendation: 'accept' });
    const accepted = await host.accept({ clause, records: {} });
    expect(ACCEPT_CODES).toContain(accepted.code);
    expect(accepted).not.toHaveProperty('copy');
    expect(host.hasUndoableAccept(accepted.records, 'returns')).toBe(true);
    // the sidebar closed and opened again: a new host, no copy
    const reopened = googleDocsHostFrom(doc.transport());
    expect((await reopened.undoAccept({ clause, records: accepted.records })).code).toBe('no-record');
    const undone = await host.undoAccept({ clause, records: accepted.records });
    expect(UNDO_ACCEPT_CODES).toContain(undone.code);
    expect(undone.code).toBe('restored-warn');
    expect(doc.originalParagraphs()[5]).toContain('thirty (30)');
  });

  it('a clause where Google takes no suggestion: a refusal the card shows, with Apply without tracking left', async () => {
    const { host } = hostOn();
    const header = card('head', 'Header', 'Mutual Non-Disclosure Agreement – Confidential', 'Mutual Non-Disclosure Agreement – Strictly Confidential', { paragraphIndex: 17 });
    const refused = await host.apply({ clause: header, records: {}, mode: 'tracked' });
    expect(refused.code).toBe('suggest-not-allowed');
    expect(applyCardStateFor(refused.code)).toBe('failed');
    expect(applyOutcomeMessage(refused.code, 'google')).toBe('Google Docs takes no suggestion here, so nothing was changed. Apply it without tracking instead.');
    expect(appliedIn(refused.records).has('head')).toBe(false);
    expect((await host.apply({ clause: header, records: refused.records, mode: 'untracked' })).code).toBe('done-untracked');
  });
});

describe('the words that name the host', () => {
  it('name Google Docs in the sidebar, and leave Word’s and the web’s as they were', () => {
    expect(applyOutcomeMessage('not-found', 'google')).toBe('Google Docs could not find this clause in the document. The document is unchanged.');
    expect(applyOutcomeMessage('done', 'google')).toBe('The wording was added to the document as a suggestion.');
    expect(applyOutcomeMessage('not-found', 'word')).toBe('Word could not find this clause in the document. The document is unchanged.');
    expect(applyOutcomeMessage('not-found')).toBe(applyOutcomeMessage('not-found', 'web'));
    expect(inHost('Check it in Word.', 'google')).toBe('Check it in Google Docs.');
    expect(inHost('Check it in Word.', 'web')).toBe('Check it in Word.');
  });
});

describe('a refused read says why', () => {
  it('names Google\'s own reason after the plain sentence, so the person knows what to fix', async () => {
    const { readDocumentText } = await import('@/review/session/useReviewSession')
    const host = { kind: 'google' as const, readText: async () => ({ ok: false, error: 'Requested entity was not found.', data: null }) }
    await expect(readDocumentText(host)).rejects.toThrow('Could not read the document from Google Docs. Make sure a document is open and try again. Google Docs said: Requested entity was not found.')
  })
})
