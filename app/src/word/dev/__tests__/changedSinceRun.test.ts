import { describe, expect, it } from 'vitest';

import '../../engine/accept/__tests__/helpers/fakeWindow';

import { toAddEngineClause } from '@/review/logic/reviewClauses';
import type { ReviewClause } from '@/review/types';

import { WORD_ACTIONS } from '../../bridge/wordActions';
import { applyClause } from '../../engine/apply/applyClause';
import { undoApply } from '../../engine/undo/undoApply';
import type { ClauseRecords, EngineClause } from '../../engine/types';
import { FakeDocument, installFakeWord } from '../fakeWord';
import { installExecuteOfficeJs } from './helpers';

// B1.11 (QA, real Word on the web): the Notices clause was typed in after the run, and Apply wrote
// the proposal over it anyway. legal-document.apply-suggestion.r.a-changed-clause-is-refused: a
// clause whose paragraph changed since the run (typed in, a change accepted, or applied to first)
// is refused, nothing is written, and the card says it changed since and offers Re-run.

const them = { author: 'Counterparty', date: new Date('2026-11-15T10:00:00Z') };
const NOTICES = 'Notices must be given in writing to the addresses set out above.';
const PROPOSAL = 'Notices must be given in writing, by email or courier, to the addresses set out above.';

function open(noticesRuns: unknown[] = [NOTICES]) {
  const doc = new FakeDocument({
    author: 'Dev Reviewer',
    url: 'https://fake-word.local/documents/nda.docx',
    paragraphs: [
      { runs: ['9. General'] },
      { runs: ['9.1 This Agreement is the whole agreement.'] },
      { runs: noticesRuns },
      { runs: ['10. Law'] },
      { runs: ['Arizona law governs.'] },
    ],
  } as never);
  installFakeWord(globalThis, doc);
  installExecuteOfficeJs();
  return doc;
}

/** The document as the run reads it: WORD_ACTIONS.documentText, Word's "No Markup" text. */
async function runReading(): Promise<string> {
  const answer = await WORD_ACTIONS.documentText();
  return (answer.data as { text: string }).text;
}

const notices = (documentAtRun?: string): EngineClause => ({
  id: 'notices',
  title: 'Notices',
  diffHtml: '',
  clauseText: NOTICES,
  proposedText: PROPOSAL,
  ...(documentAtRun === undefined ? {} : { documentAtRun }),
});

/** Types into the Notices paragraph as a person in Word does: tracked when Track Changes is on. */
async function type(doc: FakeDocument, words: string, tracked: boolean) {
  doc.trackingMode = tracked ? 'TrackAll' : 'Off';
  await Word.run(async (context) => {
    const paragraphs = context.document.body.paragraphs;
    paragraphs.load('items');
    await context.sync();
    paragraphs.items[2]!.getRange('Content').insertText(words, 'End');
    await context.sync();
  });
  doc.trackingMode = 'Off';
}

const textOf = (doc: FakeDocument) => doc.displayText(0, doc.length);

describe('Apply on a clause that changed since the run (B1.11)', () => {
  it.each([
    ['typed in without tracking', false],
    ['typed in with Track Changes on', true],
  ])('%s: refused as changed since, and nothing is written', async (_how, tracked) => {
    const doc = open();
    const atRun = await runReading();
    await type(doc, ' QAEDIT', tracked);
    const before = textOf(doc);
    const outcome = await applyClause({ clause: notices(atRun), records: {}, mode: 'tracked' });
    expect(outcome.code).toBe('changed-since');
    expect(textOf(doc)).toBe(before);
  });

  it('a change accepted in the clause since the run is a change too', async () => {
    const doc = open(['Notices must be given ', { text: 'promptly ', ins: them }, 'in writing to the addresses set out above.']);
    const atRun = await runReading();
    await Word.run(async (context) => {
      const changes = context.document.body.getTrackedChanges();
      changes.load('items');
      await context.sync();
      changes.items[0]!.reject();
      await context.sync();
    });
    const before = textOf(doc);
    const clause = { ...notices(atRun), clauseText: 'Notices must be given promptly in writing to the addresses set out above.' };
    expect((await applyClause({ clause, records: {}, mode: 'tracked' })).code).toBe('changed-since');
    expect(textOf(doc)).toBe(before);
  });

  it('a clause as the run read it applies as before', async () => {
    const doc = open();
    const atRun = await runReading();
    const outcome = await applyClause({ clause: notices(atRun), records: {}, mode: 'tracked' });
    expect(outcome.code).toBe('done');
    expect(doc.currentText(0, doc.length - 1)).toContain(PROPOSAL);
  });

  it("the other side's tracked changes, there when the run read it, are no change", async () => {
    const doc = open(['Notices must be given ', { text: 'promptly ', ins: them }, 'in writing to the addresses set out above.']);
    const atRun = await runReading();
    const clause = { ...notices(atRun), clauseText: 'Notices must be given promptly in writing to the addresses set out above.' };
    expect((await applyClause({ clause, records: {}, mode: 'tracked' })).code).toBe('done');
    expect(doc.currentText(0, doc.length - 1)).toContain(PROPOSAL);
  });

  it('a clause this pane applied before may be applied again (another position)', async () => {
    open();
    const atRun = await runReading();
    const first = await applyClause({ clause: notices(atRun), records: {}, mode: 'tracked' });
    expect(first.code).toBe('done');
    const again = { ...notices(atRun), proposedText: 'Notices must be given in writing, by email, to the addresses set out above.' };
    const records: ClauseRecords = first.records;
    expect((await applyClause({ clause: again, records, mode: 'tracked' })).code).not.toBe('changed-since');
  });

  it('with no reading of the run held (a review opened later), the apply goes as before', async () => {
    const doc = open();
    await type(doc, ' QAEDIT', false);
    expect((await applyClause({ clause: notices(), records: {}, mode: 'tracked' })).code).not.toBe('changed-since');
  });

  it('a change in another clause since the run does not stop this one', async () => {
    const doc = open();
    const atRun = await runReading();
    await Word.run(async (context) => {
      const paragraphs = context.document.body.paragraphs;
      paragraphs.load('items');
      await context.sync();
      paragraphs.items[4]!.getRange('Content').insertText(' QAEDIT', 'End');
      await context.sync();
    });
    expect((await applyClause({ clause: notices(atRun), records: {}, mode: 'tracked' })).code).toBe('done');
    expect(doc.currentText(0, doc.length - 1)).toContain('Arizona law governs. QAEDIT');
  });
});

// legal-document.undo-suggestion.r.a-changed-clause-is-not-undone: applied words changed after the
// apply (typed in, or the tracked change rejected by hand) are not written over by Undo.
describe('Undo on a clause changed after the apply (B1.11, H7)', () => {
  async function applied(doc: FakeDocument) {
    const atRun = await runReading();
    const outcome = await applyClause({ clause: notices(atRun), records: {}, mode: 'tracked' });
    expect(outcome.code).toBe('done');
    expect(outcome.records.notices?.afterKeys).toBeDefined();
    return { clause: notices(atRun), records: outcome.records, after: textOf(doc) };
  }

  it('the applied words typed in since: refused, and nothing is written', async () => {
    const doc = open();
    const { clause, records } = await applied(doc);
    await type(doc, ' QAEDIT', true);
    const before = textOf(doc);
    const undone = await undoApply({ clause, records });
    expect(undone.code).toBe('changed-since');
    expect(textOf(doc)).toBe(before);
    // the card stays applied
    expect(undone.records.notices).toBeDefined();
  });

  it('our tracked change rejected by hand since: refused, and nothing is written', async () => {
    const doc = open();
    const { clause, records } = await applied(doc);
    await Word.run(async (context) => {
      const changes = context.document.body.getTrackedChanges();
      changes.load('items');
      await context.sync();
      changes.items[0]!.reject();
      await context.sync();
    });
    const before = textOf(doc);
    expect((await undoApply({ clause, records })).code).toBe('changed-since');
    expect(textOf(doc)).toBe(before);
  });

  it('left as the apply left it: Undo takes it back as before', async () => {
    const doc = open();
    const original = textOf(doc);
    const { clause, records } = await applied(doc);
    expect((await undoApply({ clause, records })).code).toBe('reverted');
    expect(textOf(doc)).toBe(original);
  });

  it('a change in another paragraph since does not stop the Undo', async () => {
    const doc = open();
    const { clause, records } = await applied(doc);
    await Word.run(async (context) => {
      const paragraphs = context.document.body.paragraphs;
      paragraphs.load('items');
      await context.sync();
      paragraphs.items[4]!.getRange('Content').insertText(' QAEDIT', 'End');
      await context.sync();
    });
    expect((await undoApply({ clause, records })).code).toBe('reverted');
    expect(doc.currentText(0, doc.length - 1)).toContain(NOTICES);
  });

  it('an apply recorded before this guard (no keys) is undone as before', async () => {
    const doc = open();
    const { clause, records } = await applied(doc);
    const { afterKeys: _keys, ...older } = records.notices!;
    await type(doc, ' QAEDIT', true);
    expect((await undoApply({ clause, records: { notices: older } })).code).not.toBe('changed-since');
  });

  it('an added clause typed in since its add: Undo refused, and nothing is written', async () => {
    const doc = open();
    const after = 'Arizona law governs.';
    const text = 'Each party bears its own costs.';
    const engine = toAddEngineClause({ id: 'costs', title: 'Costs', position: 'missing', options: [] } as unknown as ReviewClause, after, text, 4);
    const added = await applyClause({ clause: engine, records: {}, mode: 'tracked' });
    expect(added.code).toBe('done');
    await Word.run(async (context) => {
      const paragraphs = context.document.body.paragraphs;
      paragraphs.load('items');
      await context.sync();
      paragraphs.items[5]!.getRange('Content').insertText(' QAEDIT', 'End');
      await context.sync();
    });
    const before = textOf(doc);
    const records = { costs: { ...added.records.costs!, addAfter: after, addText: text, addIndex: 4 } };
    expect((await undoApply({ clause: engine, records })).code).toBe('changed-since');
    expect(textOf(doc)).toBe(before);
  });
});
