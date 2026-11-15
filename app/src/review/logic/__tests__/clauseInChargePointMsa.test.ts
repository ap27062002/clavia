import { describe, expect, it } from 'vitest';

import '../../../word/engine/accept/__tests__/helpers/fakeWindow';

import { WORD_ACTIONS } from '../../../word/bridge/wordActions';
import { installExecuteOfficeJs } from '../../../word/dev/__tests__/helpers';
import { FakeDocument, installFakeWord } from '../../../word/dev/fakeWord';
import { applyClause } from '../../../word/engine/apply/applyClause';
import { undoApply } from '../../../word/engine/undo/undoApply';
import { isInsertionOnly } from '../buildRedline';
import { clauseWordingFromQuotes } from '../clauseWording';
import { toEngineClause, toReviewedClause } from '../reviewClauses';
import { toReviewClauseFromRow } from '../reviewClauseRows';
import { sectionNumbersFor } from '../sectionNumbers';
import { PROPOSAL, row } from './clauseOverParagraphs.fixture';
import PARAGRAPHS from './chargePointMsa.paragraphs.json';

// LB-841 on the contract QA used ("Master Services Agreement — short form v1 vs cp-cloud-terms",
// its paragraphs as Word reads them, with no tracked deletions). 11.2 "Termination for Cause and
// Cure Period" is paragraphs 76 to 79: its typed number and opening line, point a) broken across
// two paragraphs mid-sentence ("... within thirty" / "(30) days (or within five (5) days ..."),
// and point b) with the closing words. 11.3 opens almost the same way. The analysis sent the clause
// as one insertion of the proposal, its points run together, as the QA screenshot shows it.

const paragraphs = PARAGRAPHS as string[];
const TEXT = paragraphs.join('\r');
const CLAUSE = paragraphs.slice(76, 80);
const FOUND = [CLAUSE[0]!.replace(/^11\.2 /, ''), ...CLAUSE.slice(1)].join('\n');

function openDocument(): FakeDocument {
  const doc = new FakeDocument({
    author: 'Dev Reviewer',
    url: 'https://fake-word.local/documents/chargepoint-msa.docx',
    paragraphs: paragraphs.map((text) => ({ runs: [text] })),
  });
  installFakeWord(globalThis, doc);
  return doc;
}

const textOf = (doc: FakeDocument) => doc.currentText(0, doc.length - 1).split('\r');

describe('11.2 of the ChargePoint MSA, sent as one insertion (LB-841)', () => {
  it.each([
    // in point a)'s second paragraph only
    '(30) days (or within five (5) days in the case of any payment default) of receipt of written notice thereof;',
    // in both points: no one place
    '(or within five (5) days in the case of any payment default)',
    'may be terminated by either Party as follows',
    'has not cured such breach within thirty',
    '',
  ])('finds the four paragraphs, and not 11.3, from the quote "%s"', (quote) => {
    expect(clauseWordingFromQuotes(TEXT, quote ? [quote] : [], [PROPOSAL])).toBe(FOUND);
  });

  it('the card: section 11.2, the proposal in the clause\'s own paragraphs, "with comment" offered', () => {
    const clause = toReviewClauseFromRow(row('(or within five (5) days in the case of any payment default)'), TEXT)!;
    expect(clause.clauseText).toBe(FOUND);
    expect(sectionNumbersFor(paragraphs.map((text) => ({ text })), [clause.clauseText])).toEqual(['11.2']);
    // split where the document splits it, the number left to the document
    expect(clause.options[0]!.wording.split('\n')).toEqual([
      'This Agreement or any Subscription covered by the applicable Supplemental Term(s) may be terminated by either Party as follows:',
      'a) Either Party may terminate this Agreement, including any Subscriptions hereunder, where the other Party is in material breach of its obligations under this Agreement and has not cured such breach within thirty',
      '(30) days of receipt of written notice thereof specifying the breach;',
      'b) Subscription: Either party may terminate any Subscription(s) where the other Party is in material breach of its obligations under the applicable Supplemental Terms for such Subscription(s) and has not cured such breach within thirty (30) days of receipt of written notice thereof specifying the breach, Unless otherwise provided herein, termination of any Subscription under the applicable Supplemental Terms will not, by itself, result in termination of this Agreement or any other Subscriptions.',
    ]);
    expect(isInsertionOnly(toReviewedClause(clause).detail!.suggestion!.redline)).toBe(false);
  });

  it('Go to selects 11.2 from its number to its last word, not 12.1', async () => {
    const doc = openDocument();
    installExecuteOfficeJs();
    const clause = toReviewClauseFromRow(row('may be terminated by either Party as follows'), TEXT)!;
    expect((await WORD_ACTIONS.goto(clause.clauseText!)).ok).toBe(true);
    const selected = doc.currentText(doc.selection.start, doc.selection.end);
    expect(selected.startsWith('11.2 This Agreement')).toBe(true);
    expect(selected.trimEnd().endsWith('any other Subscriptions.')).toBe(true);
    expect(selected).not.toContain('11.3');
    expect(selected).not.toContain('Confidential Information');
  });

  it('Apply with comment rewrites 11.2 alone, paragraph by paragraph, and Undo puts the contract back', async () => {
    const doc = openDocument();
    const clause = toEngineClause(toReviewClauseFromRow(row('(or within five (5) days in the case of any payment default)'), TEXT)!);
    const applied = await applyClause({ clause, records: {}, mode: 'tracked+comment', commentText: 'Per playbook: 30 days for every breach.' });
    expect(applied.code).toBe('done');
    const after = textOf(doc);
    expect(after.length).toBe(paragraphs.length);
    expect(after.slice(76, 80)).toEqual([
      '11.2 This Agreement or any Subscription covered by the applicable Supplemental Term(s) may be terminated by either Party as follows:',
      'a) Either Party may terminate this Agreement, including any Subscriptions hereunder, where the other Party is in material breach of its obligations under this Agreement and has not cured such breach within thirty',
      '(30) days of receipt of written notice thereof specifying the breach;',
      'b) Subscription: Either party may terminate any Subscription(s) where the other Party is in material breach of its obligations under the applicable Supplemental Terms for such Subscription(s) and has not cured such breach within thirty (30) days of receipt of written notice thereof specifying the breach, Unless otherwise provided herein, termination of any Subscription under the applicable Supplemental Terms will not, by itself, result in termination of this Agreement or any other Subscriptions.',
    ]);
    // nothing outside 11.2 moves
    expect(after.filter((text, at) => (at < 76 || at > 79) && text !== paragraphs[at])).toEqual([]);
    expect(doc.comments.map((comment) => comment.content)).toContain('Per playbook: 30 days for every breach.');

    const undone = await undoApply({ clause, records: applied.records });
    expect(undone.level).toBe('success');
    expect(textOf(doc)).toEqual(paragraphs);
  });
});
