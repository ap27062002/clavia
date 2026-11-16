import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import '../../engine/accept/__tests__/helpers/fakeWindow';

import { addedText, toAddEngineClause } from '@/review/logic/reviewClauses';
import { addPointFor } from '@/review/logic/sectionNumbers';
import type { ReviewClause } from '@/review/types';

import { applyClause } from '../../engine/apply/applyClause';
import type { ApplyMode } from '../../engine/types';
import { clearsRecord } from '../../engine/undo/messages';
import { undoApply } from '../../engine/undo/undoApply';
import { FakeDocument, installFakeWord } from '../fakeWord';

// QA, 16 Nov (Mutual NDA): the clause added after "7. Remedies" went in as "8. Indemnification and
// Liability" in body style, like the wording it followed, not like the section headings around it.
// An added section's heading takes the look of the heading it is the next of; its wording keeps
// the body's; Undo still puts the document back exactly.

const REMEDIES = 'The Parties agree that a breach may cause irreparable harm.';

function open(): FakeDocument {
  const doc = new FakeDocument({
    author: 'Dev Reviewer',
    url: 'https://fake-word.local/documents/nda.docx',
    paragraphs: [
      { style: 'Heading 2', runs: ['6. No Warranty'] },
      { runs: ['Confidential Information is provided as is.'] },
      { style: 'Heading 2', runs: ['7. Remedies'] },
      { runs: [REMEDIES] },
    ],
  } as never);
  installFakeWord(globalThis, doc);
  return doc;
}

const looksOf = (doc: FakeDocument) => ({
  markup: doc.displayText(0, doc.length),
  changes: doc.changes().map((change) => `${change.kind}:${doc.displayText(change.start, change.end)}`),
  styles: doc.currentText(0, doc.length - 1).split('\r').map((_text, index) => styleAt(doc, index)),
});
const lines = (doc: FakeDocument) => doc.currentText(0, doc.length - 1).split('\r');
function styleAt(doc: FakeDocument, index: number) {
  let seen = -1;
  for (let at = 0; at < doc.length; at += 1) {
    const char = doc.markAt(at) as { ch: string; style?: string };
    if (doc.currentText(at, at + 1) === '\r') {
      seen += 1;
      if (seen === index) return char.style ?? 'Normal';
    }
  }
  return 'Normal';
}

const missing = { id: 'indemnity', title: 'Indemnification and Liability', position: 'missing', options: [] } as unknown as ReviewClause;

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date());
});
afterEach(() => {
  vi.useRealTimers();
});

describe('an added section heading looks like the heading it follows', () => {
  it.each(['tracked', 'untracked', 'tracked+comment'] as ApplyMode[])('%s', async (mode) => {
    const doc = open();
    const before = looksOf(doc);
    const point = addPointFor(lines(doc).map((text) => ({ text })), { number: '7', title: 'Remedies' })!;
    expect(point).toMatchObject({ heading: true, headingIndex: 2, prefix: '8. ' });
    const text = addedText(missing.title, "Each Party's liability is limited to direct damages.", point);
    const engine = toAddEngineClause(missing, point.after, text, point.index, point.headingIndex);
    const added = await applyClause({ clause: engine, records: {}, mode, ...(mode.endsWith('comment') ? { commentText: 'Per playbook.' } : {}) });
    expect(added.level).toBe('success');

    const now = lines(doc);
    const at = now.indexOf('8. Indemnification and Liability');
    expect(at).toBe(4);
    expect(styleAt(doc, at)).toBe('Heading 2');
    // the wording below it keeps the body's look, and the paragraph it follows is untouched
    expect(styleAt(doc, at + 1)).toBe('Normal');
    expect(styleAt(doc, 3)).toBe('Normal');
    expect(now[3]).toBe(REMEDIES);
    // no formatting change is tracked: that would stop Word on the web rejecting the insertion
    expect(doc.changes().every((change) => change.kind !== 'format')).toBe(true);

    if (mode === 'untracked') return;
    const undone = await undoApply({ clause: engine, records: added.records });
    expect(clearsRecord(undone.code)).toBe(true);
    expect(looksOf(doc)).toEqual(before);
  });

  it('a clause added inside a section ("2.4") is not a heading and keeps the body look', () => {
    const point = addPointFor(
      ['2. Obligations', '2.3 The Receiving Party notifies the Disclosing Party.', '3. Term'].map((text) => ({ text })),
      { number: '2' },
    )!;
    expect(point.heading).toBeUndefined();
    expect(point.headingIndex).toBeUndefined();
  });
});
