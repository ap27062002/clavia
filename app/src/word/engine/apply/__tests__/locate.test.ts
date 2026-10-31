import { describe, expect, it } from 'vitest';
import { pieceSplit } from '../locate/lineInfo';
import { prepareLines } from '../locate/lines';
import { codeFor } from '../outcome/codeFor';
import { docParagraphs, planClause } from './helpers/planClause';

describe('prepareLines', () => {
  it('drops a list marker the document paragraph does not type, from both sides', () => {
    const lines = prepareLines({
      originalText: '(a) may retain one archival copy of the information.',
      updatedText: '(a) may retain two archival copies of the information.',
      paragraphs: docParagraphs(['may retain one archival copy of the information.']),
    });
    expect(lines.origLines).toEqual(['may retain one archival copy of the information.']);
    expect(lines.updLines).toEqual(['may retain two archival copies of the information.']);
    expect(lines.droppedMarkers).toEqual(['(a)']);
  });

  it('keeps a marker the document really types', () => {
    const lines = prepareLines({
      originalText: '(a) may retain one archival copy.',
      updatedText: '(a) may retain two archival copies.',
      paragraphs: docParagraphs(['(a) may retain one archival copy.']),
    });
    expect(lines.origLines).toEqual(['(a) may retain one archival copy.']);
    expect(lines.droppedMarkers).toEqual([]);
  });

  it('never treats a bare number as a marker', () => {
    const lines = prepareLines({
      originalText: '30 days after notice.',
      updatedText: '60 days after notice.',
      paragraphs: docParagraphs(['Within the period ending 30 days after notice.']),
    });
    expect(lines.origLines).toEqual(['30 days after notice.']);
  });

  it('splits a heading glued to its body back into the two words the document has [P16]', () => {
    const lines = prepareLines({
      originalText: 'ASSIGNMENTThis Agreement may not be assigned.',
      updatedText: 'ASSIGNMENTThis Agreement may not be assigned without consent.',
      paragraphs: docParagraphs(['ASSIGNMENT', '', 'This Agreement may not be assigned.']),
    });
    expect(lines.origLines).toEqual(['ASSIGNMENT This Agreement may not be assigned.']);
    expect(lines.updLines).toEqual([
      'ASSIGNMENT This Agreement may not be assigned without consent.',
    ]);
    expect(lines.unfused).toBe(1);
  });
});

describe('pieceSplit', () => {
  it('splits a whole section sent as one line into sentences, merging pieces under six words', () => {
    const line =
      'Each Party shall keep the information strictly confidential at all times. ' +
      'The Receiving Party may disclose it to advisers who need to know it; ' +
      '(c) Short tail.';
    expect(pieceSplit(line)).toEqual([
      'Each Party shall keep the information strictly confidential at all times.',
      'The Receiving Party may disclose it to advisers who need to know it; (c) Short tail.',
    ]);
  });
});

describe('locating a clause', () => {
  const governing =
    'This Agreement shall be governed by the law of the State of Arizona, without regard to conflicts.';

  it('finds a one-sentence clause inside a longer paragraph and spans that sentence only', () => {
    const planned = planClause({
      paragraphs: [
        'Notices must be in writing.',
        `Governing Law. ${governing} Each party consents to venue.`,
      ],
      original: governing,
      updated: governing.replace('Arizona', 'Texas'),
    });
    if (planned.kind !== 'planned') throw new Error(planned.kind);
    expect(planned.span.region.map((paragraph) => paragraph.index)).toEqual([1]);
    expect(planned.span.before.slice(planned.span.spanS, planned.span.spanE)).toBe(governing);
  });

  it('refuses when the wording appears twice and nothing tells the copies apart', () => {
    const planned = planClause({
      paragraphs: [governing, 'Survival.', governing],
      original: governing,
      updated: governing.replace('Arizona', 'Texas'),
      title: 'Payment Terms',
    });
    if (planned.kind !== 'tied') throw new Error(planned.kind);
    expect(planned.tied.map((candidate) => candidate.index)).toEqual([0, 2]);
    const reason =
      'The clause text appears 2 times in the document (paragraphs 1, 3). Click inside the right one and press Apply again.';
    expect(codeFor({ status: 'preflight-failed', reason })).toBe('ambiguous');
  });

  it('breaks the tie by the nearest heading matching the clause title', () => {
    const planned = planClause({
      paragraphs: ['Governing Law', governing, 'Schedule of Payment', governing],
      original: governing,
      updated: governing.replace('Arizona', 'Texas'),
      title: 'Governing Law',
    });
    if (planned.kind !== 'planned') throw new Error(planned.kind);
    expect(planned.span.region[0].index).toBe(1);
  });

  it('places a clause the document splits over several paragraphs by a window of them [P14]', () => {
    const paragraphs = [
      'Confidentiality obligations are set out above.',
      'Within ten days of request, Recipient shall return all Confidential Information.',
      '',
      'Notwithstanding the foregoing, Recipient may retain one archival copy for legal purposes.',
      'Such copy remains subject to the terms of this Agreement.',
      'Governing law is Delaware.',
    ];
    const original = paragraphs.slice(1, 5).filter(Boolean).join(' ');
    const planned = planClause({
      paragraphs,
      original,
      updated: original.replace('ten days', 'thirty days'),
    });
    if (planned.kind !== 'planned') throw new Error(planned.kind);
    const anchor = planned.located.lineInfo[0].cands[0];
    expect(anchor.index).toBe(1);
    expect(anchor.winEnd).toBe(4);
    expect(planned.span.region.map((paragraph) => paragraph.index)).toEqual([1, 2, 3, 4]);
    expect(planned.edits.ops).toHaveLength(1);
    expect(planned.edits.ops[0].text).toBe('thirty');
  });

  it('refuses when too little of the clause aligns with the document [P17]', () => {
    const planned = planClause({
      paragraphs: [
        'Recipient shall return all Confidential Information within ten days of a written request.',
      ],
      original:
        'Recipient shall return all Confidential Information within ten days and certify destruction to Discloser.',
      updated: 'Recipient shall return all Confidential Information within thirty days.',
    });
    if (planned.kind !== 'refused') throw new Error(planned.kind);
    expect(planned.result.reason).toMatch(/^Only \d+% of the clause wording/);
    expect(codeFor(planned.result)).toBe('low-match');
  });

  it('answers not-found when no line reaches half coverage anywhere', () => {
    expect(
      planClause({
        paragraphs: ['Payment is due within thirty days of invoice.'],
        original: 'The Receiving Party shall not reverse engineer any prototype.',
        updated: 'The Receiving Party shall never reverse engineer any prototype.',
      }).kind,
    ).toBe('not-found');
  });
});
