import { describe, expect, it } from 'vitest';

import '../../engine/accept/__tests__/helpers/fakeWindow';

import { toAddEngineClause } from '@/review/logic/reviewClauses';
import { addPointFor, type AddPoint, type NumberedParagraph } from '@/review/logic/sectionNumbers';
import type { ReviewClause } from '@/review/types';

import { WORD_ACTIONS } from '../../bridge/wordActions';
import { applyClause } from '../../engine/apply/applyClause';
import { undoApply } from '../../engine/undo/undoApply';
import { wordHostFrom } from '../../useWordHost';
import { FakeDocument, installFakeWord } from '../fakeWord';
import { installExecuteOfficeJs } from './helpers';

// LB-896: a missing clause's Starting Position failed with "This wording appears in more than one
// place": the add knew its place only by the words of the paragraph before it, and those words sat
// in two places. LB-895: opening a missing clause's card marked the wrong text, because Go to looked
// for the clause's title, and the add could land where those words read like another paragraph.
// The add point now carries the paragraph's place; the apply prefers the paragraph there when it
// reads as the one named, the Undo breaks a tie by it, and Go to marks it.

const SECRET = "Each party keeps the other party's information secret.";
const DOC = [
  '1. Background',
  SECRET, // the same words, in another section (index 1)
  '2. Term',
  'This Agreement lasts two years.',
  '3. Confidentiality Obligations',
  'The Receiving Party shall protect Confidential Information with reasonable care.',
  SECRET, // the last paragraph of section 3, where the clause goes (index 6)
  '4. Governing Law',
  'This Agreement is governed by the laws of Arizona.',
];
const PLACE = { number: '3', title: 'Confidentiality Obligations' };
const WORDING = '"Confidential Information" means all non-public information one party discloses to the other.';
const missing = { id: 'definition', title: 'Definition of Confidential Information', position: 'missing', options: [] } as unknown as ReviewClause;

function open(): FakeDocument {
  const doc = new FakeDocument({
    author: 'Dev Reviewer',
    url: 'https://fake-word.local/documents/nda.docx',
    paragraphs: DOC.map((text) => ({ runs: [text] })),
  });
  installFakeWord(globalThis, doc);
  installExecuteOfficeJs();
  return doc;
}

const textOf = (doc: FakeDocument) => doc.currentText(0, doc.length - 1).split('\r');
const looksOf = (doc: FakeDocument) => ({ markup: doc.displayText(0, doc.length), changes: doc.changes().length });

async function addPoint(): Promise<AddPoint> {
  const answer = await WORD_ACTIONS.paragraphs!();
  const point = addPointFor((answer.data as { paragraphs: NumberedParagraph[] }).paragraphs, PLACE);
  if (!point) throw new Error('no add point');
  return point;
}

describe('a missing clause whose paragraph-before reads the same in two places (LB-896)', () => {
  it('the add point names the paragraph by its place, the last of section 3', async () => {
    open();
    expect(await addPoint()).toEqual({ after: SECRET, index: 6, prefix: '4. ', heading: true, headingIndex: 4 });
  });

  it('was refused as "in more than one place" when the add knew only the words', async () => {
    const doc = open();
    const before = looksOf(doc);
    const point = await addPoint();
    const outcome = await applyClause({ clause: toAddEngineClause(missing, point.after, `${point.prefix}${WORDING}`), records: {}, mode: 'tracked' });
    expect(outcome.code).not.toBe('done');
    expect(looksOf(doc)).toEqual(before);
  });

  it.each(['tracked', 'tracked+comment'] as const)('%s: goes in after the paragraph at its place, and Undo takes it back', async (mode) => {
    const doc = open();
    const before = looksOf(doc);
    const point = await addPoint();
    const text = `${point.prefix}${WORDING}`;
    const engine = toAddEngineClause(missing, point.after, text, point.index);
    const added = await applyClause({ clause: engine, records: {}, mode, commentText: 'Per playbook.' });
    expect(added.code).toBe('done');
    // after section 3's last paragraph, never after the copy in section 1
    expect(textOf(doc).slice(6, 8)).toEqual([SECRET, text]);
    expect(textOf(doc).slice(1, 3)).toEqual([SECRET, '2. Term']);

    const records = { ...added.records, definition: { ...added.records.definition!, addAfter: point.after, addText: text, addIndex: point.index } };
    const undone = await undoApply({ clause: engine, records });
    expect(undone.code).toBe('reverted');
    expect(looksOf(doc)).toEqual(before);
  });

  it('a place whose paragraph no longer reads as the one named is not forced: nothing is written', async () => {
    const doc = open();
    const before = looksOf(doc);
    const point = await addPoint();
    // a stale place, now another paragraph
    const engine = toAddEngineClause(missing, point.after, `${point.prefix}${WORDING}`, 3);
    const outcome = await applyClause({ clause: engine, records: {}, mode: 'tracked' });
    expect(outcome.code).not.toBe('done');
    expect(looksOf(doc)).toEqual(before);
  });
});

describe('opening a missing clause marks where it would be added (LB-895)', () => {
  it('Go to marks the paragraph the clause would follow, not text that names its title', async () => {
    const doc = open();
    const host = wordHostFrom({ available: true, ...WORD_ACTIONS });
    const answer = await host.gotoAddPoint!(PLACE);
    expect(answer.ok).toBe(true);
    const selected = doc.currentText(doc.selection.start, doc.selection.end).replace(/\r$/, '');
    expect(selected).toBe(SECRET);
    // and it is section 3's copy: the paragraph before it is section 3's own
    const paragraphs = textOf(doc);
    const at = doc.currentText(0, doc.selection.start).split('\r').length - 1;
    expect(at).toBe(6);
    expect(paragraphs[at - 1]).toMatch(/^The Receiving Party/);
  });

  it('looking for the title instead marks text elsewhere: why Go to no longer does', async () => {
    const doc = open();
    await WORD_ACTIONS.goto(missing.title);
    const at = doc.currentText(0, doc.selection.start).split('\r').length - 1;
    expect(at).not.toBe(6);
  });
});
