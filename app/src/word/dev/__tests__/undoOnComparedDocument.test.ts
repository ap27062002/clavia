import { describe, expect, it } from 'vitest';

import '../../engine/accept/__tests__/helpers/fakeWindow';

import { applyClause } from '../../engine/apply/applyClause';
import type { EngineClause } from '../../engine/types';
import { undoApply } from '../../engine/undo/undoApply';
import { FakeDocument, installFakeWord } from '../fakeWord';

// LB-889: on a compared document (every difference a tracked change by the compare's author),
// Apply accepted the other side's changes its wording kept, then Undo rejected only ours. Word
// cannot take an accept back, so their marks were gone after Undo, and in Word on the web the end
// of the clause went with them. Apply now leaves the other side's changes as they are (Apoorva,
// 16 Nov, option A), and Undo puts the clause back exactly. The clause is the one in his video.

const compare = { author: 'Compare', date: new Date('2026-11-15T10:00:00Z') };
const RETURN_OF_INFORMATION = [
  { text: 'Upon request', del: compare },
  { text: 'When asked', ins: compare },
  ', each party will return or destroy the ',
  { text: "other's ", ins: compare },
  'Confidential Information',
  { text: ' it holds of the other party', del: compare },
  ', ',
  { text: 'save for', del: compare },
  { text: 'but may retain', ins: compare },
  ' one copy ',
  { text: 'where retention is', del: compare },
  { text: 'if', ins: compare },
  ' required by law.',
];
const NOW = "When asked, each party will return or destroy the other's Confidential Information, but may retain one copy if required by law.";
const STARTING_POSITION =
  'Upon written request or termination of this Agreement, each party will securely destroy or return all Confidential Information of the other party within thirty (30) days and provide written certification of such return or destruction upon request, but may retain one copy if required by law.';

function openDocument(): FakeDocument {
  const doc = new FakeDocument({
    author: 'Dev Reviewer',
    url: 'https://fake-word.local/documents/brambleworth-nda-compared.docx',
    paragraphs: [
      { style: 'Heading 1', runs: ['Term'] },
      { runs: ['This Agreement covers information disclosed in the twelve months following the Effective Date.'] },
      { style: 'Heading 1', runs: ['Return of Information'] },
      { runs: RETURN_OF_INFORMATION },
      { style: 'Heading 1', runs: ['Governing Law'] },
      { runs: ['This Agreement is governed by the laws of the State of Arizona.'] },
    ],
  });
  installFakeWord(globalThis, doc);
  return doc;
}

/** Everything a reader sees: the marked-up text, and who changed what. */
const looksOf = (doc: FakeDocument) => ({
  markup: doc.displayText(0, doc.length),
  current: doc.currentText(0, doc.length - 1),
  changes: doc.changes().map((change) => `${change.revision.author}:${change.kind}:${doc.displayText(change.start, change.end)}`),
});

const theirsOf = (doc: FakeDocument) => looksOf(doc).changes.filter((change) => change.startsWith('Compare:'));

const clause = (id: string): EngineClause => ({
  id,
  title: 'Return or Destruction of Information',
  diffHtml: '',
  clauseText: NOW,
  proposedText: STARTING_POSITION,
  recommendation: 'counter',
});

describe('Apply and Undo on a compared document (LB-889)', () => {
  it.each(['tracked', 'tracked+comment'] as const)('%s: Apply keeps every change of theirs, and Undo puts the document back exactly', async (mode) => {
    const doc = openDocument();
    const before = looksOf(doc);
    const target = clause(`return-${mode}`);

    const applied = await applyClause({ clause: target, records: {}, mode, commentText: 'Per playbook.' });
    expect(applied.code).toBe('done');
    expect(doc.currentText(0, doc.length - 1).split('\r')[3]).toBe(STARTING_POSITION);
    // none of theirs accepted: each is still marked, by its own author
    expect(theirsOf(doc).length).toBeGreaterThanOrEqual(before.changes.length - 4);
    expect(applied.records[target.id]?.diag ?? '').not.toMatch(/accepted=/);

    const undone = await undoApply({ clause: target, records: applied.records });
    expect(undone.level).toBe('success');
    expect(looksOf(doc)).toEqual(before);
  });

  it('every change of theirs the wording keeps stays marked after Apply', async () => {
    const doc = openDocument();
    await applyClause({ clause: clause('return-kept'), records: {}, mode: 'tracked' });
    const theirs = theirsOf(doc);
    // the tail the proposal keeps word for word: their struck and their inserted words both stay
    for (const kept of ['Compare:del:save for', 'Compare:ins:but may retain', 'Compare:del:where retention is', 'Compare:ins:if']) {
      expect(theirs).toContain(kept);
    }
  });
});

describe('other shapes of the other side\'s changes (LB-889)', () => {
  it('a proposal that rewrites words inside their insertion: Undo brings their insertion back whole', async () => {
    const doc = openDocument();
    const before = looksOf(doc);
    const target: EngineClause = {
      ...clause('return-inside'),
      // "When asked" is their insertion: rewritten here, then taken back by Undo
      proposedText: "When asked in writing, each party will return or destroy the other's Confidential Information, but may retain one copy if required by law.",
    };
    const applied = await applyClause({ clause: target, records: {}, mode: 'tracked' });
    expect(applied.code).toBe('done');
    expect(doc.currentText(0, doc.length - 1).split('\r')[3]).toBe(target.proposedText);
    const undone = await undoApply({ clause: target, records: applied.records });
    expect(undone.level).toBe('success');
    expect(looksOf(doc)).toEqual(before);
  });

  it('two clauses applied, one undone: the other clause and its marks stay as Apply left them', async () => {
    const doc = new FakeDocument({
      author: 'Dev Reviewer',
      url: 'https://fake-word.local/documents/two-clauses-compared.docx',
      paragraphs: [
        { style: 'Heading 1', runs: ['Return of Information'] },
        { runs: RETURN_OF_INFORMATION },
        { style: 'Heading 1', runs: ['Term'] },
        { runs: ['This Agreement lasts ', { text: 'two (2)', del: compare }, { text: 'five (5)', ins: compare }, ' years from the Effective Date.'] },
      ],
    });
    installFakeWord(globalThis, doc);
    const before = looksOf(doc);
    const term: EngineClause = {
      id: 'term',
      title: 'Term',
      diffHtml: '',
      clauseText: 'This Agreement lasts five (5) years from the Effective Date.',
      proposedText: 'This Agreement lasts three (3) years from the Effective Date.',
      recommendation: 'counter',
    };
    const returnApplied = await applyClause({ clause: clause('return-two'), records: {}, mode: 'tracked' });
    const termApplied = await applyClause({ clause: term, records: returnApplied.records, mode: 'tracked' });
    expect(termApplied.code).toBe('done');
    const bothApplied = looksOf(doc);

    const undone = await undoApply({ clause: term, records: termApplied.records });
    expect(undone.level).toBe('success');
    const after = looksOf(doc).current.split('\r');
    // Term is back as it was, marks and all; Return of Information still reads as applied
    expect(after[3]).toBe(before.current.split('\r')[3]);
    expect(after[1]).toBe(bothApplied.current.split('\r')[1]);
    expect(looksOf(doc).changes.filter((change) => change.includes('five (5)') || change.includes('two (2)'))).toEqual([
      'Compare:del:two (2)',
      'Compare:ins:five (5)',
    ]);
  });
});
