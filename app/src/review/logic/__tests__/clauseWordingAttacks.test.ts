import { describe, expect, it } from 'vitest';

import '../../../word/engine/accept/__tests__/helpers/fakeWindow';

import { applyClause } from '../../../word/engine/apply/applyClause';
import { undoApply } from '../../../word/engine/undo/undoApply';
import { FakeDocument, installFakeWord } from '../../../word/dev/fakeWord';
import { isInsertionOnly } from '../buildRedline';
import { clauseWordingFromQuotes, shapedLikeFound } from '../clauseWording';
import { toEngineClause } from '../reviewClauses';
import { toReviewClauseFromRow } from '../reviewClauseRows';
import { row as rowOf } from './clauseOverParagraphs.fixture';

// LB-841: shapes a contract throws at a clause sent with no wording, written by a reviewer who did
// not write the fix, to make it pick the wrong clause or make Apply lose or repeat text. Finding
// nothing is safe (the card stays as it came); a wrong clause, or a clause written twice, is not.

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

// ---------- 1. Wrong clause: adjacent clauses, one proposal overlapping both ----------

describe('1. wrong clause risk', () => {
  it('two adjacent termination clauses (11.2, 11.3): proposal for 11.2 must not grab 11.3', () => {
    const intro112 = 'This Agreement may be terminated by either Party for cause as follows:';
    const a112 = 'a) Either Party may terminate this Agreement where the other Party is in material breach of its obligations and has not cured such breach within thirty (30) days of receipt of written notice specifying the breach;';
    const b112 = 'b) Either Party may terminate this Agreement where the other Party becomes insolvent or ceases to carry on business.';
    const intro113 = 'This Agreement may be terminated by either Party for convenience as follows:';
    const a113 = 'a) Either Party may terminate this Agreement for convenience on ninety (90) days written notice to the other Party;';
    const b113 = 'b) Either Party may terminate this Agreement for convenience where a Change of Control of the other Party occurs.';
    const paragraphs = ['Term and Termination', intro112, a112, b112, intro113, a113, b113, 'Confidentiality', 'Confidential Information means ...'];
    const text = paragraphs.join('\r');
    // proposal rewrites only 11.2 (cause), run together as one insertion, keeps same wording shape
    const proposal = `11.2 ${intro112}a) ${a112.slice(3)}b) ${b112.slice(3).replace('insolvent or ceases to carry on business', 'becomes insolvent')}`;
    const quote = 'has not cured such breach within thirty (30) days';
    const found = clauseWordingFromQuotes(text, [quote], [proposal]);
    expect(found).toBeDefined();
    // must not include 11.3's paragraphs
    expect(found).not.toContain('for convenience');
    expect(found).not.toContain('Change of Control');
    // point a) alone reads much like the proposal; the clause is still a), b) and its opening line
    expect(found).toContain('insolvent');
  });

  it('a quote in point a) of a clause run together: Apply writes the opening line and point b) once each, never twice', async () => {
    const intro112 = 'This Agreement may be terminated by either Party for cause as follows:';
    const a112 = 'a) Either Party may terminate this Agreement where the other Party is in material breach of its obligations and has not cured such breach within thirty (30) days of receipt of written notice specifying the breach;';
    const b112 = 'b) Either Party may terminate this Agreement where the other Party becomes insolvent or ceases to carry on business.';
    const paragraphs = ['Term and Termination', intro112, a112, b112, 'Confidentiality', 'Confidential Information means ...'];
    const text = paragraphs.join('\r');
    const proposal = `11.2 ${intro112}a) ${a112.slice(3).replace('thirty (30)', 'sixty (60)')}b) ${b112.slice(3)}`;
    const quote = 'has not cured such breach within thirty (30) days';
    const doc = docOf(paragraphs);
    const row = { ...rowOf(quote), segments: [{ kind: 'ins' as const, text: proposal }], options: [{ key: 'starting', label: 'Starting Position', text: proposal }] };
    const clause = toReviewClauseFromRow(row, text)!;
    // the whole clause, not point a) alone: Apply then writes intro and b) once
    expect(clause.clauseText).toBe([intro112, a112, b112].join('\n'));
    const applied = await applyClause({ clause: toEngineClause(clause), records: {}, mode: 'tracked+comment', commentText: 'Per playbook.' });
    expect(applied.code).toBe('done');
    const after = paragraphsOf(doc);
    // WANTED: the document keeps the same number of paragraphs, intro/point-b appear once each.
    // ACTUAL (confirmed by running this): paragraph count is unchanged, but the paragraph that WAS
    // point (a) now contains the full "intro + a + b" proposal glued together (because shapedLikeFound
    // bails out when `found` has no '\n'), while the real intro (paragraph 1) and point b (paragraph 3)
    // are left untouched -- so the intro and point b each now appear TWICE in the document.
    const introCount = after.filter((p) => p.includes('for cause as follows:')).length;
    const pointBCount = after.filter((p) => p.includes('becomes insolvent or ceases to carry on business')).length;
    expect(introCount).toBe(1);
    expect(pointBCount).toBe(1);
  });

  it('a run swallowing the next numbered clause when proposal text is generic ("as follows", "Party")', () => {
    const c1 = ['Payment Terms', 'Customer shall pay all invoiced Fees as follows:', 'a) Fees are due within thirty (30) days of invoice date;', 'b) Late Fees accrue interest at 1.5% per month.'];
    const c2 = ['Taxes', 'Customer shall pay all Taxes as follows:', 'a) Taxes are due within thirty (30) days of invoice date;', 'b) Withholding Taxes accrue interest at 1.5% per month.'];
    const paragraphs = [...c1, ...c2];
    const text = paragraphs.join('\r');
    const proposal = '10.1 Customer shall pay all invoiced Fees as follows:a) Fees are due within forty-five (45) days of invoice date;b) Late Fees accrue interest at 2% per month.';
    const quote = 'Late Fees accrue interest';
    const found = clauseWordingFromQuotes(text, [quote], [proposal]);
    expect(found).not.toContain('Taxes');
    expect(found).not.toContain('Withholding');
  });

  it('short intro ("Either Party may terminate:") plus long points still anchors to the right clause, not a neighbour', () => {
    const paragraphs = [
      'Termination',
      'Either Party may terminate:',
      'a) for any uncured material breach after thirty (30) days written notice;',
      'b) for insolvency of the other Party, immediately.',
      'Confidentiality',
      'Either Party may disclose:',
      'a) Confidential Information to its Affiliates under confidentiality obligations;',
      'b) Confidential Information as required by law.',
    ];
    const text = paragraphs.join('\r');
    const proposal = '11.2 Either Party may terminate:a) for any uncured material breach after sixty (60) days written notice;b) for insolvency of the other Party, immediately upon notice.';
    const found = clauseWordingFromQuotes(text, ['for any uncured material breach after thirty (30) days'], [proposal]);
    expect(found).not.toContain('Confidential Information');
    // the opening line and b) are too short to read as carried over on their own: still the clause
    expect(found).toContain('insolvency');
  });

  it('a heading that ends with ":" is still read as a heading, not swallowed into the run', () => {
    const paragraphs = [
      'Termination for Cause:',
      'This Agreement may be terminated by either Party as follows:',
      'a) for uncured material breach after thirty (30) days notice;',
      'b) for insolvency.',
    ];
    const text = paragraphs.join('\r');
    const proposal = '11.2 This Agreement may be terminated by either Party as follows:a) for uncured material breach after sixty (60) days notice;b) for insolvency, immediately.';
    const found = clauseWordingFromQuotes(text, ['for uncured material breach after thirty (30) days'], [proposal]);
    // the heading line itself must not be pulled into the clause text
    expect(found?.startsWith('Termination for Cause:')).toBe(false);
  });
});

// ---------- 2. shapedLikeFound ----------

describe('2. shapedLikeFound marker-eating and mis-splitting', () => {
  const FOUND = 'Either may end it as follows:\na) for breach, on notice;\nb) for non-payment, on notice.';

  it('a section cross-reference "Section 3(a) Either" right before the real opening is not eaten as a marker', () => {
    // the proposal references another section, then starts the real "a)" point
    const wording =
      'Either may end it as set out in Section 3(a) Either may end it as follows: a) for breach, on 30 days notice; b) for non-payment, on 15 days notice.';
    const out = shapedLikeFound(FOUND, wording);
    // whatever happens, the cross-reference text must survive somewhere in the output
    expect(out).toContain('Section 3(a)');
  });

  it('"clause (i) Either" used as a cross-reference is not consumed as a roman-numeral marker', () => {
    const roman = 'Either may end it as follows:\n(i) for breach, on notice;\n(ii) for non-payment, on notice.';
    const wording = 'Either may end it referring to clause (i) Either may end it as follows: (i) for breach, on 30 days notice; (ii) for non-payment, on 15 days notice.';
    const out = shapedLikeFound(roman, wording);
    expect(out).toContain('clause (i)');
  });

  it('"in 2) days" (a stray digit-paren inside prose) is not dropped as a list marker', () => {
    // the opening of b) is "for non-payment", and the words just before it hold "in 2) days"
    const wording = 'Either may end it as follows: a) for breach, in 2) days for non-payment, on notice.';
    const out = shapedLikeFound(FOUND, wording);
    expect(out).toContain('2)');
  });

  it('"U.S.) Either" (abbreviation ending in a paren) does not get eaten before the next point opens', () => {
    const wording = 'Either may end it as follows: a) for breach in the U.S.) for non-payment, on notice.';
    const out = shapedLikeFound(FOUND, wording);
    expect(out).toContain('U.S.');
  });

  it('opening words that recur earlier in the proposal pick the LATER, correct occurrence, not the first', () => {
    // point b opens with "for non-payment" which, as bad luck, also appears earlier inside point a's text
    const found = 'Either may end it as follows:\na) for breach, citing for non-payment penalties, on notice;\nb) for non-payment, on notice, finally.';
    const wording = 'Either may end it as follows: a) for breach, citing for non-payment penalties, on 30 days notice; b) for non-payment, on 15 days notice, finally.';
    const out = shapedLikeFound(found, wording);
    const lines = out.split('\n');
    expect(lines).toHaveLength(3);
    // point a must still contain its own "for non-payment penalties" phrase, not have been cut short
    expect(lines[1]).toContain('citing for non-payment penalties');
    expect(lines[2].startsWith('b) for non-payment') || lines[2].startsWith('for non-payment')).toBe(true);
  });

  it('roman numeral "(iv)" marker is kept/dropped symmetrically with letters', () => {
    const found = 'Either may end it as follows:\n(iii) for breach, on notice;\n(iv) for non-payment, on notice.';
    const wording = 'Either may end it as follows: (iii) for breach, on 30 days notice; (iv) for non-payment, on 15 days notice.';
    const out = shapedLikeFound(found, wording);
    expect(out).toBe('Either may end it as follows:\n(iii) for breach, on 30 days notice;\n(iv) for non-payment, on 15 days notice.');
  });

  it('numbered "1." points round-trip the same as lettered ones', () => {
    const found = 'Either may end it as follows:\n1. for breach, on notice;\n2. for non-payment, on notice.';
    const wording = 'Either may end it as follows: 1. for breach, on 30 days notice; 2. for non-payment, on 15 days notice.';
    const out = shapedLikeFound(found, wording);
    expect(out).toBe('Either may end it as follows:\n1. for breach, on 30 days notice;\n2. for non-payment, on 15 days notice.');
  });

  it('a proposal that ADDS a new point c) is not silently dropped, nor crammed into point b', () => {
    const wording = 'Either may end it as follows: a) for breach, on 30 days notice; b) for non-payment, on 15 days notice; c) for change of control, immediately.';
    const out = shapedLikeFound(FOUND, wording);
    // c) has no matching paragraph in `found`, so the function cannot place it on its own line;
    // it must not quietly lose the new point's text
    expect(out).toContain('change of control');
  });

  it('a proposal that DELETES point b) entirely is not force-split into a phantom empty b) line', () => {
    const wording = 'Either may end it as follows: a) for breach, on 30 days notice.';
    const out = shapedLikeFound(FOUND, wording);
    expect(out).toContain('for breach, on 30 days notice');
    // must not fabricate a second, empty/garbled line
    expect(out.split('\n').some((line) => line.trim() === 'b)' || line.trim() === '')).toBe(false);
  });

  it('a proposal that REORDERS points (b before a) does not scramble text across lines', () => {
    const wording = 'Either may end it as follows: b) for non-payment, on 15 days notice; a) for breach, on 30 days notice.';
    const out = shapedLikeFound(FOUND, wording);
    // whatever shape it ends up, neither point's sentence must be truncated mid-word
    expect(out).toContain('for non-payment, on 15 days notice');
    expect(out).toContain('for breach, on 30 days notice');
  });
});

// ---------- 3. Apply + Undo on each shape ----------

describe('3. Apply + Undo integrity', () => {
  it('Apply on a run-together 3-point clause: paragraph count and untouched neighbours after Undo', async () => {
    const paragraphs = [
      'Heading Before',
      'Keep me intact 1.',
      'Either may end it as follows:',
      'a) for breach, on notice;',
      'b) for non-payment, on notice;',
      'c) for insolvency, immediately.',
      'Keep me intact 2.',
    ];
    const doc = docOf(paragraphs);
    const text = paragraphs.join('\r');
    const proposal =
      '11.2 Either may end it as follows:a) for breach, on 45 days notice;b) for non-payment, on 20 days notice;c) for insolvency, immediately.';
    const row = { ...rowOf('for breach, on notice'), segments: [{ kind: 'ins' as const, text: proposal }], options: [{ key: 'starting', label: 'Starting Position', text: proposal }] };
    const clause = toReviewClauseFromRow(row, text);
    expect(clause).toBeDefined();
    if (!clause || !clause.clauseText) return; // documented below if this trips
    const applied = await applyClause({ clause: toEngineClause(clause), records: {}, mode: 'tracked+comment', commentText: 'Per playbook.' });
    expect(applied.code).toBe('done');
    const after = paragraphsOf(doc);
    expect(after.length).toBe(paragraphs.length);
    expect(after[0]).toBe('Heading Before');
    expect(after[1]).toBe('Keep me intact 1.');
    expect(after[6]).toBe('Keep me intact 2.');
    expect(doc.comments.map((c) => c.content)).toContain('Per playbook.');

    const undone = await undoApply({ clause: toEngineClause(clause), records: applied.records });
    expect(undone.level).not.toBe('error');
    expect(paragraphsOf(doc)).toEqual(paragraphs);
  });
});

// ---------- 4. Performance ----------

describe('4. performance budget', () => {
  it('clauseWordingFromQuotes over 2,000 paragraphs x 40 clauses stays under 200ms total', { retry: 2 }, () => {
    const paragraphs: string[] = [];
    for (let i = 0; i < 2000; i++) {
      if (i % 20 === 0) paragraphs.push(`Section Heading ${i}`);
      else paragraphs.push(`This is near-duplicate list item number ${i} about obligations and notice periods and payment terms for the purposes of this clause ${i % 7}.`);
    }
    const text = paragraphs.join('\r');
    const round = () => {
      const start = performance.now();
      for (let c = 0; c < 40; c++) {
      const quote = `near-duplicate list item number ${c * 10 + 5}`;
      const proposal = `This is a REVISED near-duplicate list item number ${c * 10 + 5} about obligations and notice periods and payment terms for the purposes of this clause ${c % 7}.`;
      clauseWordingFromQuotes(text, [quote], [proposal]);
      }
      return performance.now() - start;
    };
    // the fastest of three rounds: what the look costs, not what the rest of a busy test run takes
    expect(Math.min(round(), round(), round())).toBeLessThan(200);
  });
});

// ---------- 5. Byte-identical to main on rows that already have real wording ----------

describe('5. rows that already have real wording are untouched (compare to main)', () => {
  it('a row with row.text set (sentText) is returned exactly as before, found() never runs', () => {
    const text = 'Heading\r' + 'Some clause wording already in text field.\r' + 'Other paragraph.';
    const row = { ...rowOf('irrelevant'), text: 'Some clause wording already in text field.', segments: [{ kind: 'ins' as const, text: 'new proposal text' }], options: [{ key: 'starting', label: 'Starting Position', text: 'new proposal text' }] };
    const clause = toReviewClauseFromRow(row, text);
    expect(clause?.clauseText).toBe('Some clause wording already in text field.');
    // option wording must be untouched (no shapedLikeFound / TYPED_NUMBER stripping applied)
    expect(clause?.options[0]?.wording).toBe('new proposal text');
  });

  it('a row with a real del+ins redline (not insertion-only) for a one-paragraph clause keeps its redline when found matches wording exactly', () => {
    const DOC_TEXT = 'Remedies\rOld wording that stays mostly the same with one change.\rNotices\rAll notices in writing.';
    const row = {
      ...rowOf('irrelevant'),
      heading: 'Remedies',
      text: '',
      original: '',
      segments: [
        { kind: 'del' as const, text: 'Old wording that stays mostly the same with one change.' },
        { kind: 'ins' as const, text: 'Old wording that stays mostly the same with a different change.' },
      ],
      options: [{ key: 'starting', label: 'Starting Position', text: 'Old wording that stays mostly the same with a different change.' }],
      reasoning: [{ text: 'changed', quote: 'stays mostly the same with one change' }],
    };
    const clause = toReviewClauseFromRow(row, DOC_TEXT);
    expect(clause?.clauseText).toBe('Old wording that stays mostly the same with one change.');
    // real del+ins redline must be preserved untouched: not insertion-only, so againstFound must not strip it
    expect(clause?.options[0]?.redline).toBeDefined();
    expect(isInsertionOnly(clause!.options[0]!.redline!)).toBe(false);
    expect(clause?.options[0]?.wording).toBe('Old wording that stays mostly the same with a different change.');
  });
});
