import { describe, expect, it } from 'vitest';

import '../../../word/engine/accept/__tests__/helpers/fakeWindow';

import { WORD_ACTIONS } from '../../../word/bridge/wordActions';
import { installExecuteOfficeJs } from '../../../word/dev/__tests__/helpers';
import { FakeDocument, installFakeWord } from '../../../word/dev/fakeWord';
import { applyClause } from '../../../word/engine/apply/applyClause';
import { undoApply } from '../../../word/engine/undo/undoApply';
import { isInsertionOnly } from '../buildRedline';
import { clauseWordingFromQuotes, shapedLikeFound } from '../clauseWording';
import { toEngineClause, toReviewedClause } from '../reviewClauses';
import { toReviewClauseFromRow } from '../reviewClauseRows';
import { sectionNumbersFor } from '../sectionNumbers';
import { CLOSING, INTRO, LISTS, PARAGRAPHS, POINT_A, POINT_B, PROPOSAL, row } from './clauseOverParagraphs.fixture';

// LB-841, as QA met it after #650: "Termination for Cause and Cure Period" is 11.2, written over
// four paragraphs (the opening line, a), b) and a closing line), and the analysis sent it as one
// insertion of the whole proposal, with none of the document's words and the points run together.
// No one paragraph reads as the proposal, so the sentence look found nothing: no section number,
// Go to landed on 12.1, the card was all green with no "with comment". Each case runs on both list
// styles: letters typed into the text, and letters Word draws itself (as headings numbers do).

const unlettered = (text: string) => text.replace(/^[ab]\) /, '');
const STYLES = [
  { name: 'typed letters', paragraphs: PARAGRAPHS },
  { name: 'letters Word draws', paragraphs: PARAGRAPHS.map(unlettered) },
];
const QUOTE = 'the cure period is five (5) days';

function docOf(paragraphs: string[]): FakeDocument {
  const doc = new FakeDocument({
    author: 'Dev Reviewer',
    url: 'https://fake-word.local/documents/msa.docx',
    paragraphs: paragraphs.map((text) => ({ runs: [text] })),
  });
  installFakeWord(globalThis, doc);
  return doc;
}

const paragraphsOf = (doc: FakeDocument) => doc.currentText(0, doc.length - 1).split('\r');

describe.each(STYLES)('a clause over several paragraphs, sent as one insertion, with $name (LB-841)', ({ paragraphs }) => {
  const text = paragraphs.join('\r');
  const whole = paragraphs.slice(2, 6).join('\n');

  it.each([
    QUOTE,
    'may be terminated by either Party as follows',
    // in both points: no one place, so the proposal alone finds it
    'has not cured such breach within thirty (30) days',
  ])('finds all four paragraphs from the quote "%s"', (quote) => {
    expect(clauseWordingFromQuotes(text, [quote], [PROPOSAL])).toBe(whole);
  });

  it('finds them with no quote at all', () => {
    expect(clauseWordingFromQuotes(text, [], [PROPOSAL])).toBe(whole);
  });

  it('the card numbers it 11.2, offers "with comment", and lays the proposal out in its paragraphs', () => {
    const clause = toReviewClauseFromRow(row(QUOTE), text)!;
    expect(clause.clauseText).toBe(whole);
    const wording = clause.options[0]!.wording;
    // no "11.2" for Apply to write a second time; letters only where the document types them
    expect(wording.startsWith('11.2')).toBe(false);
    expect(wording.split('\n').map((line) => line.slice(0, 20))).toEqual(paragraphs.slice(2, 6).map((line) => line.slice(0, 20)));
    expect(clause.options[0]!.redline).toBeUndefined();
    const suggestion = toReviewedClause(clause).detail?.suggestion;
    expect(suggestion).toBeDefined();
    expect(isInsertionOnly(suggestion!.redline)).toBe(false);
    const numbered = paragraphs.map((line, at) => ({ text: line, list: LISTS[at] }));
    expect(sectionNumbersFor(numbered, [clause.clauseText])).toEqual(['11.2']);
  });

  it('Go to selects the clause, not 12.1', async () => {
    const doc = docOf(paragraphs);
    installExecuteOfficeJs();
    const clause = toReviewClauseFromRow(row(QUOTE), text)!;
    const went = await WORD_ACTIONS.goto(clause.clauseText!);
    expect(went.ok).toBe(true);
    const selected = doc.currentText(doc.selection.start, doc.selection.end);
    expect(selected).toContain('may be terminated by either Party as follows');
    expect(selected).toContain('Unless otherwise provided herein');
    expect(selected).not.toContain('Confidential Information');
  });

  it('Apply with comment rewrites the clause in its own paragraphs, and Undo puts it back', async () => {
    const doc = docOf(paragraphs);
    const clause = toEngineClause(toReviewClauseFromRow(row(QUOTE), text)!);
    const applied = await applyClause({ clause, records: {}, mode: 'tracked+comment', commentText: 'Per playbook: 30 days for every breach.' });
    expect(applied.code).toBe('done');
    const after = paragraphsOf(doc);
    // the same paragraphs, the five days gone, no number or letter written into the text
    expect(after.length).toBe(paragraphs.length);
    expect(after.join('\r')).not.toContain('five (5) days');
    expect(after.join('\r')).not.toMatch(/11\.2|follows:a\)|breach;b\)|\ba\) a\)|\bb\) b\)/);
    expect(after[2]).toBe(paragraphs[2]);
    expect(after[3]).toBe(paragraphs[3]);
    expect(after[5]).toBe(paragraphs[5]);
    expect(after[7]).toBe(paragraphs[7]);
    expect(doc.comments.map((comment) => comment.content)).toContain('Per playbook: 30 days for every breach.');

    const undone = await undoApply({ clause, records: applied.records });
    expect(undone.level).not.toBe('error');
    expect(paragraphsOf(doc)).toEqual(paragraphs);
  });

  it('a near twin elsewhere leaves it unfound, rather than the wrong clause', () => {
    const twin = [...paragraphs, 'Reseller Terms', ...paragraphs.slice(2, 6)].join('\r');
    expect(clauseWordingFromQuotes(twin, ['has not cured such breach within thirty (30) days'], [PROPOSAL])).toBeUndefined();
  });
});

describe('the number Word draws, or the one the text types', () => {
  it('with the number typed into the text, Apply keeps it once', async () => {
    const typed = PARAGRAPHS.map((line) => (line === INTRO ? `11.2 ${INTRO}` : line));
    const doc = docOf(typed);
    const clause = toReviewClauseFromRow(row(QUOTE), typed.join('\r'))!;
    // the number is left out of the found wording, so Apply never strikes it
    expect(clause.clauseText).toBe([INTRO, POINT_A, POINT_B, CLOSING].join('\n'));
    const applied = await applyClause({ clause: toEngineClause(clause), records: {}, mode: 'tracked' });
    expect(applied.code).toBe('done');
    expect(doc.currentText(0, doc.length - 1).match(/11\.2/g)).toEqual(['11.2']);
  });
});

describe('the proposal laid out as the found clause', () => {
  const FOUND = 'Either may end it as follows:\na) for breach, on notice;\nb) for non-payment, on notice.';

  it('splits a run-together proposal at each paragraph, keeping a letter the document types', () => {
    expect(shapedLikeFound(FOUND, 'Either may end it as follows:a) for breach, on 30 days notice;b) for non-payment, on 15 days notice.')).toBe(
      'Either may end it as follows:\na) for breach, on 30 days notice;\nb) for non-payment, on 15 days notice.',
    );
  });

  it('drops a letter Word draws, spaced or glued', () => {
    const drawn = 'Either may end it as follows:\nfor breach, on notice;\nfor non-payment, on notice.';
    expect(shapedLikeFound(drawn, 'Either may end it as follows: a) for breach, on 30 days notice; b) for non-payment, on 15 days notice.')).toBe(
      'Either may end it as follows:\nfor breach, on 30 days notice;\nfor non-payment, on 15 days notice.',
    );
  });

  it('leaves the proposal as it came when a paragraph opening is not in it, or it has its own lines', () => {
    const rewritten = 'Either may end it on 30 days notice for any breach, including non-payment.';
    expect(shapedLikeFound(FOUND, rewritten)).toBe(rewritten);
    const lined = 'Either may end it as follows:\na) x y z;\nb) p q r.';
    expect(shapedLikeFound(FOUND, lined)).toBe(lined);
    expect(shapedLikeFound('One paragraph only.', 'One paragraph, changed.')).toBe('One paragraph, changed.');
  });
});

describe('the other shapes an insertion-only row comes in', () => {
  const REMEDIES =
    'Quillmere agrees that any breach of this Agreement will cause irreparable harm to Tallow Creek, and that Tallow Creek is entitled to injunctive relief without posting a bond, in addition to all other remedies, including its legal fees.';
  const REMEDIES_NEW =
    '7.1 Quillmere agrees that any breach of this Agreement may cause irreparable harm to Tallow Creek, and that Tallow Creek may seek injunctive relief, in addition to all other remedies.';
  const DOC = ['Remedies', REMEDIES, 'Notices', 'All notices must be in writing and sent to the addresses set out above.'];
  const remediesRow = (over: Partial<ReturnType<typeof row>> = {}) => ({
    ...row('irreparable harm to Tallow Creek'),
    heading: 'Remedies',
    segments: [{ kind: 'ins' as const, text: REMEDIES_NEW }],
    options: [{ key: 'starting', label: 'Starting Position', text: REMEDIES_NEW }],
    ...over,
  });

  it('one paragraph: found, diffed against the document, and Apply with comment rewrites it', async () => {
    const doc = docOf(DOC);
    const clause = toReviewClauseFromRow(remediesRow(), DOC.join('\r'))!;
    expect(clause.clauseText).toBe(REMEDIES);
    expect(clause.options[0]!.redline).toBeUndefined();
    expect(clause.options[0]!.wording.startsWith('7.1')).toBe(false);
    expect(isInsertionOnly(toReviewedClause(clause).detail!.suggestion!.redline)).toBe(false);
    const applied = await applyClause({ clause: toEngineClause(clause), records: {}, mode: 'tracked+comment', commentText: 'Per playbook.' });
    expect(applied.code).toBe('done');
    expect(paragraphsOf(doc)[1]).toBe(REMEDIES_NEW.replace(/^7\.1 /, ''));
    expect(doc.comments.map((comment) => comment.content)).toContain('Per playbook.');
  });

  it('a missing clause keeps its insertion: it has no place in the document by design', () => {
    const clause = toReviewClauseFromRow(remediesRow({ status: 'missing' }), DOC.join('\r'))!;
    expect(clause.clauseText).toBeUndefined();
    expect(clause.options[0]!.redline).toBeDefined();
  });

  it('a proposal nothing in the document reads as stays as it came', () => {
    const elsewhere = ['Notices', 'All notices must be in writing and sent to the addresses set out above.'];
    const clause = toReviewClauseFromRow(remediesRow(), elsewhere.join('\r'))!;
    expect(clause.clauseText).toBeUndefined();
    expect(clause.options[0]!.redline).toBeDefined();
    expect(clause.options[0]!.wording).toBe(REMEDIES_NEW);
  });
});
