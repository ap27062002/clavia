import { describe, expect, it } from 'vitest';

import '../../../word/engine/accept/__tests__/helpers/fakeWindow';

import { applyClause } from '../../../word/engine/apply/applyClause';
import { undoApply } from '../../../word/engine/undo/undoApply';
import { FakeDocument, installFakeWord } from '../../../word/dev/fakeWord';
import { clauseWordingFromQuotes } from '../clauseWording';
import { toEngineClause } from '../reviewClauses';
import { toReviewClauseFromRow } from '../reviewClauseRows';
import { row as rowOf } from './clauseOverParagraphs.fixture';
import PARAGRAPHS from './chargePointMsa.paragraphs.json';

// LB-841: a second reviewer's attacks, each run through the card, Apply and Undo on the fake Word
// document, every paragraph checked after each. Finding nothing is safe (the card stays as it
// came); writing the wrong clause, losing text or writing it twice is not.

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

// ---------- 1. Duplication ----------

describe('1. duplication risk', () => {
  it('a quote only in the clause\'s last point: Apply must not also write the opening line a second time', async () => {
    const intro = 'Either Party may terminate this Agreement for cause as follows:';
    const a = 'a) on thirty (30) days written notice for an uncured material breach;';
    const b = 'b) immediately on written notice if the other Party becomes insolvent.';
    const paragraphs = ['Term and Termination', intro, a, b, 'Confidentiality', 'Confidential Information means ...'];
    const text = paragraphs.join('\r');
    // proposal run together, rewriting only point b) (insolvent -> files for bankruptcy)
    const proposal = `11.2 ${intro}a) ${a.slice(3)}b) ${b.slice(3).replace('becomes insolvent', 'files for bankruptcy')}`;
    const docQuote = 'becomes insolvent';
    const found = clauseWordingFromQuotes(text, [docQuote], [proposal]);
    if (found === undefined) return; // safe: nothing found
    expect(found).not.toContain('Confidential Information');
    const row = { ...rowOf(docQuote), segments: [{ kind: 'ins' as const, text: proposal }], options: [{ key: 'starting', label: 'Starting Position', text: proposal }] };
    const doc = docOf(paragraphs);
    const clause = toReviewClauseFromRow(row, text)!;
    const applied = await applyClause({ clause: toEngineClause(clause), records: {}, mode: 'tracked' });
    expect(applied.code).toBe('done');
    const after = paragraphsOf(doc);
    expect(after.length).toBe(paragraphs.length);
    // intro and point a) must appear exactly once, never twice (would mean they were written into
    // point b)'s paragraph AND left behind unchanged)
    expect(after.filter((p) => p.includes('as follows:')).length).toBe(1);
    expect(after.filter((p) => p.includes('uncured material breach')).length).toBe(1);
  });

  it('a 2-3 word closing line kept separate: Apply does not fold it into the point before it, nor leave a duplicate', async () => {
    const intro = 'The Agreement terminates on any of the following:';
    const a = 'a) expiry of the Term without renewal;';
    const b = 'b) a material breach not cured within thirty (30) days.';
    const closing = 'See Section 14.';
    const paragraphs = ['Termination', intro, a, b, closing, 'Notices', 'Notices go to the addresses above.'];
    const text = paragraphs.join('\r');
    const proposal = `${intro}a) ${a.slice(3)}b) ${b.slice(3).replace('thirty (30)', 'sixty (60)')}${closing}`;
    const quote = 'not cured within thirty (30) days';
    const doc = docOf(paragraphs);
    const row = { ...rowOf(quote), segments: [{ kind: 'ins' as const, text: proposal }], options: [{ key: 'starting', label: 'Starting Position', text: proposal }] };
    const clause = toReviewClauseFromRow(row, text)!;
    if (!clause.clauseText) return; // safe
    const applied = await applyClause({ clause: toEngineClause(clause), records: {}, mode: 'tracked' });
    expect(applied.code).toBe('done');
    const after = paragraphsOf(doc);
    expect(after.length).toBe(paragraphs.length);
    expect(after.filter((p) => p === closing || p.includes('See Section 14')).length).toBe(1);
    expect(after.filter((p) => p.includes('addresses above')).length).toBe(1);
  });

  it('a 2-3 word opening line kept separate: not swallowed into, nor duplicated with, the next point', async () => {
    const opening = 'Either Party may:'; // short opening line, under MAX_PARAGRAPHS reach
    const a = 'a) terminate for an uncured breach within thirty (30) days of notice;';
    const b = 'b) terminate for convenience on ninety (90) days notice.';
    const paragraphs = ['Termination', opening, a, b, 'Confidentiality', 'Confidential Information means ...'];
    const text = paragraphs.join('\r');
    const proposal = `${opening}a) ${a.slice(3).replace('thirty (30)', 'forty-five (45)')}b) ${b.slice(3)}`;
    const quote = 'uncured breach within thirty (30) days';
    const doc = docOf(paragraphs);
    const row = { ...rowOf(quote), segments: [{ kind: 'ins' as const, text: proposal }], options: [{ key: 'starting', label: 'Starting Position', text: proposal }] };
    const clause = toReviewClauseFromRow(row, text)!;
    if (!clause.clauseText) return; // safe
    const applied = await applyClause({ clause: toEngineClause(clause), records: {}, mode: 'tracked' });
    expect(applied.code).toBe('done');
    const after = paragraphsOf(doc);
    expect(after.length).toBe(paragraphs.length);
    expect(after.filter((p) => p === opening || p.startsWith('Either Party may')).length).toBe(1);
    expect(after.filter((p) => p.includes('ninety (90) days')).length).toBe(1);
  });

  it('a sentence find scoring near the WHOLE_FIT cutoff (~0.75-0.85) where the sentence alone is only part of the clause', async () => {
    // point a) alone shares most words with the proposal (clears REWRITES/CLEAR_MARGIN so the
    // sentence look finds it), but the proposal also carries over the short intro, so the sentence
    // look's own wording is NOT the whole clause: if the 0.8 cutoff let it through on its own,
    // Apply would duplicate the intro line.
    const intro = 'Either Party may terminate for cause as follows:';
    const a =
      'a) where the other Party is in material breach of its obligations under this Agreement and has not cured such breach within thirty (30) days of receipt of written notice specifying the breach in reasonable detail for the parties to review together.';
    const paragraphs = ['Termination', intro, a, 'Confidentiality', 'Confidential Information means ...'];
    const text = paragraphs.join('\r');
    const proposal = `11.2 ${intro}a) ${a.slice(3).replace('thirty (30)', 'sixty (60)')}`;
    const quote = 'has not cured such breach within thirty (30) days';
    const doc = docOf(paragraphs);
    const row = { ...rowOf(quote), segments: [{ kind: 'ins' as const, text: proposal }], options: [{ key: 'starting', label: 'Starting Position', text: proposal }] };
    const clause = toReviewClauseFromRow(row, text)!;
    if (!clause.clauseText) return; // safe
    const applied = await applyClause({ clause: toEngineClause(clause), records: {}, mode: 'tracked' });
    expect(applied.code).toBe('done');
    const after = paragraphsOf(doc);
    expect(after.length).toBe(paragraphs.length);
    // the intro must appear exactly once: either rewritten in place (clause spans both paragraphs)
    // or left untouched (clause was point a) alone) -- never once rewritten AND once left behind
    expect(after.filter((p) => p.includes('as follows:') || p.includes('terminate for cause')).length).toBe(1);
  });

  it('the 64-start cap: a long document of near-twin points hides the true clause\'s opening paragraph', async () => {
    // build 80 near-identical "point" paragraphs under unrelated headings, so the true clause's
    // intro/opening paragraph ranks outside the top 64 starts by word overlap with a generic proposal
    const filler: string[] = [];
    for (let i = 0; i < 40; i++) {
      filler.push(`Section ${i}`);
      filler.push(`The Supplier shall provide reasonable assistance and notice regarding Section ${i} matters as set out herein.`);
    }
    const intro = 'Termination for cause proceeds as follows:';
    const a = 'a) either party may end this agreement where a payment default continues for forty-five (45) days after written notice;';
    const b = 'b) either party may end this agreement where the other ceases business operations entirely.';
    const paragraphs = [...filler, 'Term and Termination', intro, a, b, 'Final Clause', 'Nothing else applies here.'];
    const text = paragraphs.join('\r');
    const proposal = `11.2 ${intro}a) ${a.slice(3).replace('forty-five (45)', 'sixty (60)')}b) ${b.slice(3)}`;
    const quote = 'payment default continues for forty-five (45) days';
    const doc = docOf(paragraphs);
    const row = { ...rowOf(quote), segments: [{ kind: 'ins' as const, text: proposal }], options: [{ key: 'starting', label: 'Starting Position', text: proposal }] };
    const clause = toReviewClauseFromRow(row, text)!;
    if (!clause.clauseText) return; // safe: nothing found is fine even if the cap hides it
    expect(clause.clauseText).not.toContain('Nothing else applies here');
    const applied = await applyClause({ clause: toEngineClause(clause), records: {}, mode: 'tracked' });
    expect(applied.code).toBe('done');
    const after = paragraphsOf(doc);
    expect(after.length).toBe(paragraphs.length);
    expect(after.filter((p) => p.includes('as follows:') || p === intro).length).toBe(1);
    expect(after.filter((p) => p.includes('ceases business operations entirely')).length).toBe(1);
  });
});

// ---------- 2. Mid-sentence breaks elsewhere ----------

describe('2. mid-sentence breaks elsewhere', () => {
  it('a point broken across three paragraphs (not two): Apply rewrites all three, never duplicating any', async () => {
    const intro = 'Either Party may terminate this Agreement for cause as follows:';
    const p1 = 'a) where the other Party is in material breach of its obligations and has not cured such breach within';
    const p2 = 'thirty (30) days of receipt of written notice specifying the breach, provided that where the breach is a';
    const p3 = 'failure to pay undisputed fees the cure period is instead five (5) business days from notice.';
    const paragraphs = ['Termination', intro, p1, p2, p3, 'Confidentiality', 'Confidential Information means ...'];
    const text = paragraphs.join('\r');
    const proposal = `11.2 ${intro}a) ${p1.slice(3)} ${p2} ${p3.replace('five (5) business days', 'fifteen (15) business days')}`;
    const quote = 'the cure period is instead five (5) business days';
    const doc = docOf(paragraphs);
    const row = { ...rowOf(quote), segments: [{ kind: 'ins' as const, text: proposal }], options: [{ key: 'starting', label: 'Starting Position', text: proposal }] };
    const clause = toReviewClauseFromRow(row, text)!;
    if (!clause.clauseText) return; // safe
    const applied = await applyClause({ clause: toEngineClause(clause), records: {}, mode: 'tracked' });
    expect(applied.code).toBe('done');
    const after = paragraphsOf(doc);
    expect(after.length).toBe(paragraphs.length);
    expect(after.filter((p) => p.includes('as follows:') || p.includes('terminate this Agreement for cause')).length).toBe(1);
    expect(after.filter((p) => p.includes('Confidential Information means')).length).toBe(1);
  });

  it('a break right after a list marker ("a)" alone, then the point\'s text on the next paragraph)', async () => {
    const intro = 'Either Party may terminate as follows:';
    const marker = 'a)';
    const body = 'where the other Party fails to cure a material breach within thirty (30) days of written notice.';
    const b = 'b) where the other Party becomes insolvent.';
    const paragraphs = ['Termination', intro, marker, body, b, 'Confidentiality', 'Confidential Information means ...'];
    const text = paragraphs.join('\r');
    const proposal = `11.2 ${intro}a) ${body.replace('thirty (30)', 'sixty (60)')}b) ${b.slice(3)}`;
    const quote = 'fails to cure a material breach within thirty (30) days';
    const doc = docOf(paragraphs);
    const row = { ...rowOf(quote), segments: [{ kind: 'ins' as const, text: proposal }], options: [{ key: 'starting', label: 'Starting Position', text: proposal }] };
    const clause = toReviewClauseFromRow(row, text)!;
    if (!clause.clauseText) return; // safe
    const applied = await applyClause({ clause: toEngineClause(clause), records: {}, mode: 'tracked' });
    expect(applied.code).toBe('done');
    const after = paragraphsOf(doc);
    expect(after.length).toBe(paragraphs.length);
    // KNOWN BUG (LB-841 round 2): shapedLikeFound's openingIn matches the leftmost occurrence of a
    // paragraph's first-4-words in the remaining text. When point a) and point b) share the same
    // opening words ("where the other Party ..."), the split lands on point a)'s text instead of
    // point b)'s, corrupting the write. See the report for exact strings and the smallest fix.
    expect(after.filter((p) => p.includes('as follows:')).length).toBe(1);
    expect(after.filter((p) => p.includes('becomes insolvent')).length).toBe(1);
  });

  it('a break inside a parenthesis ("(forty-five" / "(45) days)"), and a proposal rewording the broken paragraph\'s opening words', async () => {
    const intro = 'Either Party may terminate as follows:';
    const a1 = 'a) where the other Party fails to cure a material breach within forty-five';
    const a2 = '(45) days of written notice specifying the breach in reasonable detail.';
    const b = 'b) where the other Party becomes insolvent or ceases to carry on business.';
    const paragraphs = ['Termination', intro, a1, a2, b, 'Confidentiality', 'Confidential Information means ...'];
    const text = paragraphs.join('\r');
    // reword the opening words of the broken paragraph (a1): "fails to cure" -> "has not remedied"
    const reworded = a1.replace('fails to cure', 'has not remedied');
    const proposal = `11.2 ${intro}a) ${reworded.slice(3)} ${a2.replace('forty-five (45)', 'thirty (30)').replace('(45) days', '').trim()}b) ${b.slice(3)}`.replace('30)  days', '30) days');
    const quote = 'becomes insolvent or ceases to carry on business';
    const doc = docOf(paragraphs);
    const row = { ...rowOf(quote), segments: [{ kind: 'ins' as const, text: proposal }], options: [{ key: 'starting', label: 'Starting Position', text: proposal }] };
    const clause = toReviewClauseFromRow(row, text)!;
    if (!clause.clauseText) return; // safe
    const applied = await applyClause({ clause: toEngineClause(clause), records: {}, mode: 'tracked' });
    expect(applied.code).toBe('done');
    const after = paragraphsOf(doc);
    expect(after.length).toBe(paragraphs.length);
    expect(after.filter((p) => p.includes('as follows:')).length).toBe(1);
    expect(after.filter((p) => p.includes('Confidential Information means')).length).toBe(1);
  });
});

// ---------- 3. Wrong clause: the real QA contract, 11.3 / 11.4 / 12.1 / 13.6 ----------

describe('3. the ChargePoint MSA: 11.3, 11.4, 12.1 and 13.6 each find their own clause or nothing', () => {
  const paragraphs = PARAGRAPHS as string[];
  const text = paragraphs.join('\r');

  it('11.3 (paras 80-83), run together, finds only 11.3', () => {
    const clause80 = paragraphs[80]!.replace(/^11\.3 /, '');
    const clause81 = paragraphs[81]!;
    const clause82 = paragraphs[82]!;
    const clause83 = paragraphs[83]!;
    const proposal = `11.3 ${clause80}${clause81.replace('bankruptcy', 'insolvency proceedings')}${clause82}${clause83}`;
    const quote = 'petition in bankruptcy';
    const found = clauseWordingFromQuotes(text, [quote], [proposal]);
    if (found === undefined) return; // safe
    expect(found).not.toContain('11.2');
    expect(found).not.toContain('11.4');
    expect(found).not.toContain('Confidential Information');
    expect(found).toContain('petition in bankruptcy');
    expect(found).toContain('as otherwise explicitly provided');
  });

  it('11.4 (single paragraph), run as a one-line proposal, finds only 11.4 or nothing', () => {
    const clause = paragraphs[84]!.replace(/^11\.4 /, '');
    const proposal = `11.4 ${clause.replace('security or data protection risk', 'security risk')}`;
    const quote = 'security or data protection risk';
    const found = clauseWordingFromQuotes(text, [quote], [proposal]);
    if (found === undefined) return; // safe
    expect(found).not.toContain('11.3');
    expect(found).not.toContain('11.5');
    expect(found).toContain('suspend');
  });

  it('12.1 (single long paragraph), run as a proposal, finds only 12.1 or nothing', () => {
    const clause = paragraphs[87]!.replace(/^12\.1 /, '');
    const proposal = `12.1 ${clause.replace('three (3) years', 'five (5) years')}`;
    const quote = 'Confidential Information and protected under this Agreement';
    const found = clauseWordingFromQuotes(text, [quote], [proposal]);
    if (found === undefined) return; // safe
    expect(found).not.toContain('12.2');
    expect(found).not.toContain('11.5');
    expect(found).toContain('Disclosing Party');
  });

  it('13.6 (single paragraph, Assignment), run as a proposal, finds only 13.6 or nothing', () => {
    const clause = paragraphs[118]!.replace(/^13\.6 Assignment\.\s*/, '');
    const proposal = `13.6 Assignment. ${clause.replace('not to be unreasonably withheld', 'not to be withheld or delayed')}`;
    const quote = 'may not assign any of its rights or obligations hereunder';
    const found = clauseWordingFromQuotes(text, [quote], [proposal]);
    if (found === undefined) return; // safe
    expect(found).not.toContain('13.5');
    expect(found).not.toContain('13.7');
    expect(found).toContain('ChargePoint may assign its rights');
  });
});

// ---------- Undo sanity on one duplication-risk case ----------

describe('5. undo restores the document exactly, on a multi-paragraph apply', () => {
  it('undo after apply on the 64-start-cap case restores every paragraph', async () => {
    const filler: string[] = [];
    for (let i = 0; i < 40; i++) {
      filler.push(`Section ${i}`);
      filler.push(`The Supplier shall provide reasonable assistance and notice regarding Section ${i} matters as set out herein.`);
    }
    const intro = 'Termination for cause proceeds as follows:';
    const a = 'a) either party may end this agreement where a payment default continues for forty-five (45) days after written notice;';
    const b = 'b) either party may end this agreement where the other ceases business operations entirely.';
    const paragraphs = [...filler, 'Term and Termination', intro, a, b, 'Final Clause', 'Nothing else applies here.'];
    const text = paragraphs.join('\r');
    const proposal = `11.2 ${intro}a) ${a.slice(3).replace('forty-five (45)', 'sixty (60)')}b) ${b.slice(3)}`;
    const quote = 'payment default continues for forty-five (45) days';
    const doc = docOf(paragraphs);
    const row = { ...rowOf(quote), segments: [{ kind: 'ins' as const, text: proposal }], options: [{ key: 'starting', label: 'Starting Position', text: proposal }] };
    const clause = toReviewClauseFromRow(row, text)!;
    if (!clause.clauseText) return; // safe
    const engineClause = toEngineClause(clause);
    const applied = await applyClause({ clause: engineClause, records: {}, mode: 'tracked' });
    expect(applied.code).toBe('done');
    const undone = await undoApply({ clause: engineClause, records: applied.records });
    expect(undone.level).not.toBe('error');
    expect(paragraphsOf(doc)).toEqual(paragraphs);
  });
});
