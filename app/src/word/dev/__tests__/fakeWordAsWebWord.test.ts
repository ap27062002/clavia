import { describe, expect, it } from 'vitest';

import '../../engine/accept/__tests__/helpers/fakeWindow';

import { FakeDocument, installFakeWord } from '../fakeWord';

// What Word on the web does, read in Script Lab on a QA copy (16 Nov, LB-895). The fake Word did
// the opposite of each, so the engine's tests passed while Undo and the added clause failed in Word.

function open(atEnd: boolean) {
  const doc = new FakeDocument({
    author: 'Dev Reviewer',
    url: 'https://fake-word.local/documents/probe.docx',
    paragraphs: [{ runs: ['Sunset. Cority may sunset the product.'] }, ...(atEnd ? [] : [{ runs: ['Termination for Cause.'] }])],
  });
  installFakeWord(globalThis, doc);
  doc.trackingMode = 'TrackAll';
  return doc;
}

type Changes = { items: { type: string; text: string }[]; load: (fields: string) => void };
const listed = async (context: Word.RequestContext, read: () => Changes) => {
  const changes = read();
  changes.load('items/type,items/text');
  await context.sync();
  return changes.items.map((change) => `${change.type}:${change.text.replace(/\r/g, '¶')}`);
};

describe('the fake Word answers as Word on the web does', () => {
  it('a paragraph lists its tracked changes, its whole range lists none', async () => {
    open(false);
    await Word.run(async (context) => {
      const first = context.document.body.paragraphs.getFirst();
      first.getRange('Start').insertText('Plainly, ', 'Start');
      await context.sync();
      expect(await listed(context, () => first.getTrackedChanges() as unknown as Changes)).toEqual(['Added:Plainly, ']);
      expect(await listed(context, () => first.getRange('Whole').getTrackedChanges() as unknown as Changes)).toEqual([]);
    });
  });

  it('the words insertParagraph writes are not tracked, only its mark; insertText tracks them', async () => {
    const doc = open(false);
    await Word.run(async (context) => {
      const first = context.document.body.paragraphs.getFirst();
      first.insertParagraph('PROBE A', 'After');
      const empty = first.insertParagraph('', 'After');
      empty.insertText('PROBE B', 'Start');
      await context.sync();
    });
    const inserted = doc.changes().map((change) => doc.displayText(change.start, change.end).replace(/\r/g, '¶'));
    expect(inserted.some((text) => text.includes('PROBE A'))).toBe(false);
    expect(inserted.some((text) => text.includes('PROBE B'))).toBe(true);
  });

  it('at the end of the document, the paragraph before keeps its handle and lists the new mark as its own: Added ""', async () => {
    open(true);
    await Word.run(async (context) => {
      const last = context.document.body.paragraphs.getLast();
      const added = last.insertParagraph('', 'After');
      added.insertText('PROBE END', 'Start');
      await context.sync();
      expect(await listed(context, () => last.getTrackedChanges() as unknown as Changes)).toEqual(['Added:']);
      expect(await listed(context, () => added.getTrackedChanges() as unknown as Changes)).toContain('Added:PROBE END');
    });
  });
});
