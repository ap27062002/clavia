import { describe, expect, it } from 'vitest';

import '../../engine/accept/__tests__/helpers/fakeWindow';

import { toAddEngineClause } from '@/review/logic/reviewClauses';
import { addPointFor, type NumberedParagraph } from '@/review/logic/sectionNumbers';
import type { ReviewClause } from '@/review/types';

import { WORD_ACTIONS } from '../../bridge/wordActions';
import { applyClause } from '../../engine/apply/applyClause';
import { undoApply } from '../../engine/undo/undoApply';
import { FakeDocument, installFakeWord } from '../fakeWord';
import { installExecuteOfficeJs } from './helpers';

// B2.10b (QA, real Word on the web, 16 Nov): "Add after 8 Remedies" rewrote the paragraph it went
// after. That paragraph held the other side's tracked changes, and their DELETED words came back as
// new insertions in our name. An add only puts new paragraphs after its paragraph: it never writes
// into it.

const them = { author: 'Counterparty', date: new Date('2026-11-15T10:00:00Z') };
const REMEDIES = [
  'The Parties agree that a breach of this Agreement ',
  { text: 'causes', ins: them },
  { text: 'may cause', del: them },
  ' irreparable harm to the other party, for which damages ',
  { text: 'would not be adequate. The Disclosing Party may', del: them },
  ' are no remedy, and it may seek an injunction.',
];
const WORDING = "Each Party's liability under this Agreement is capped at the fees paid in the twelve months before the claim.";
const missing = { id: 'indemnity', title: 'Indemnification and Liability', position: 'missing', options: [] } as unknown as ReviewClause;

function open() {
  const doc = new FakeDocument({
    author: 'Dev Reviewer',
    url: 'https://fake-word.local/documents/nda-redline.docx',
    paragraphs: [
      { runs: ['8. Remedies'] },
      { runs: REMEDIES },
      { runs: ['9. General'] },
      { runs: ['This Agreement is the whole agreement.'] },
    ],
  } as never);
  installFakeWord(globalThis, doc);
  installExecuteOfficeJs();
  return doc;
}

const theirs = (doc: FakeDocument) =>
  doc.changes().filter((change) => change.revision.author === 'Counterparty').map((change) => `${change.kind}:${doc.displayText(change.start, change.end)}`);
const paragraphOf = (doc: FakeDocument, index: number) => doc.displayText(0, doc.length).split('\r')[index];

describe('an add after a paragraph with the other side’s tracked changes (B2.10b)', () => {
  it.each(['tracked', 'tracked+comment'] as const)('%s: their changes and the paragraph stay exactly as they were; Undo restores all', async (mode) => {
    const doc = open();
    const before = { markup: doc.displayText(0, doc.length), theirs: theirs(doc), all: doc.changes().length };
    const answer = await WORD_ACTIONS.paragraphs!();
    const point = addPointFor((answer.data as { paragraphs: NumberedParagraph[] }).paragraphs, { number: '8', title: 'Remedies' })!;
    expect(point.index).toBe(1);
    const text = `${point.prefix ?? ''}${WORDING}`;
    const engine = toAddEngineClause(missing, point.after, text, point.index);
    const added = await applyClause({ clause: engine, records: {}, mode, commentText: 'Per playbook.' });
    expect(added.code).toBe('done');
    // nothing written into the paragraph it follows: same marked-up words, same changes of theirs
    expect(paragraphOf(doc, 1)).toBe(before.markup.split('\r')[1]);
    expect(theirs(doc)).toEqual(before.theirs);
    // ours is only the new paragraph
    const ours = doc.changes().filter((change) => change.revision.author === 'Dev Reviewer');
    expect(ours.map((change) => doc.displayText(change.start, change.end).replace(/\r/g, '')).join('')).toBe(text);

    const records = { indemnity: { ...added.records.indemnity!, addAfter: point.after, addText: text, addIndex: point.index } };
    expect((await undoApply({ clause: engine, records })).code).toBe('reverted');
    expect(doc.displayText(0, doc.length)).toBe(before.markup);
    expect(theirs(doc)).toEqual(before.theirs);
  });

  it('an add that reads the paragraph with their deleted words is refused, and nothing is written', async () => {
    const doc = open();
    const before = doc.displayText(0, doc.length);
    // the paragraph as Word's p.text reads it, their deletions kept: what the add point read before
    const withTheirDeletions = before.split('\r')[1]!;
    const engine = toAddEngineClause(missing, withTheirDeletions, `8.1 ${WORDING}`, 1);
    const outcome = await applyClause({ clause: engine, records: {}, mode: 'tracked' });
    expect(outcome.code).not.toBe('done');
    expect(doc.displayText(0, doc.length)).toBe(before);
  });
});
