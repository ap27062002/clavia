import { describe, expect, it } from 'vitest';

import { invisible, oneLine } from '@/word/engine/text/normalize';

import { FakeGoogleDoc, NORTHWIND, sampleDoc } from '../../dev/fakeDocs';
import { documentText, trackedChanges } from '../model/docText';
import { readModel } from '../model/readModel';
import { fillPattern, glyph, sectionNumbers } from '../model/sections';
import { showCurrent, type Unit, viewText } from '../model/views';
import { wholeCharacters } from '../requests/mapOps';

const units = (text: string, from = 10): Unit[] => text.split('').map((ch, at) => ({ at: from + at, ch, ins: [], del: [] }));

describe('a paragraph’s text, cleaned as Word cleans it, with each character’s index', () => {
  it('reads as invisible(oneLine(raw)) and maps every character back', () => {
    const raw = '  Each party ­keeps\t\tit   secret.​ ';
    const view = viewText(units(raw), showCurrent);
    expect(view.text).toBe(invisible(oneLine(raw)));
    expect(view.exact).toBe(true);
    expect(view.spans).toHaveLength(view.text.length);
    // a run of spaces is one space standing for the whole run
    const tabs = view.text.indexOf('keeps') + 'keeps'.length;
    expect(view.spans[tabs]).toEqual([10 + raw.indexOf('\t'), 10 + raw.indexOf('\t') + 2]);
  });

  it('leaves out the words a pending suggestion strikes', () => {
    const list = units('two three');
    list.slice(0, 4).forEach((unit) => unit.del.push('s.1'));
    expect(viewText(list, showCurrent).text).toBe('three');
    expect(viewText(list, showCurrent).spans[0]).toEqual([14, 15]);
  });
});

describe('the document as the analysis reads it', () => {
  it('Google’s own "suggestions accepted" preview reads as the inline read computed', () => {
    const doc = sampleDoc();
    const accepted = documentText(readModel(doc.get({ includeTabsContent: true, suggestionsViewMode: 'PREVIEW_SUGGESTIONS_ACCEPTED' })));
    const inline = documentText(readModel(doc.get({ includeTabsContent: true, suggestionsViewMode: 'SUGGESTIONS_INLINE' })));
    expect(accepted).toBe(inline);
    expect(accepted).toContain('sixty (60) days');
    expect(accepted).not.toContain('thirty (30)');
    // every tab's body, the header left out as Word's body.text leaves it
    expect(accepted).toContain('Supplier may use the samples');
    expect(accepted).not.toContain('Confidential\n');
  });

  it('lists the other side’s pending change in the Word bridge’s shape, with who made it', () => {
    const changes = trackedChanges(readModel(sampleDoc().get({ includeTabsContent: true, suggestionsViewMode: 'SUGGESTIONS_INLINE' })));
    expect(changes).toEqual([
      { kind: 'Deleted', author: NORTHWIND, date: '2026-11-20T10:00:00Z', text: 'thirty (30)', id: 'theirs.1', tabId: 't.main' },
      { kind: 'Added', author: NORTHWIND, date: '2026-11-20T10:00:00Z', text: 'sixty (60)', id: 'theirs.1', tabId: 't.main' },
    ]);
  });

  it('a paragraph with an image keeps the image’s index out of its words', () => {
    const doc = new FakeGoogleDoc({ tabs: [{ id: 't', blocks: [{ text: 'Logo here please', imageAt: 5 }] }] });
    const [paragraph] = readModel(doc.get({ includeTabsContent: true, suggestionsViewMode: 'SUGGESTIONS_INLINE' })).paragraphs;
    expect(paragraph.current.text).toBe('Logo here please');
    expect(paragraph.current.spans[5]).toEqual([7, 8]);
  });
});

describe('section numbers', () => {
  it('writes each glyph type', () => {
    expect([glyph(4, 'DECIMAL'), glyph(4, 'ZERO_DECIMAL'), glyph(4, 'ALPHA'), glyph(28, 'UPPER_ALPHA'), glyph(14, 'ROMAN'), glyph(1999, 'UPPER_ROMAN'), glyph(3, 'NONE')]).toEqual(['4', '04', 'd', 'BB', 'xiv', 'MCMXCIX', '']);
  });

  it('fills a pattern with every level’s counter; a bullet is its symbol', () => {
    const levels = [{ glyphType: 'DECIMAL', glyphFormat: '%0.' }, { glyphType: 'UPPER_ROMAN', glyphFormat: '%0.%1' }, { glyphSymbol: '●' }];
    expect(fillPattern(levels, [3, 2], 1)).toBe('3.II');
    expect(fillPattern(levels, [3, 2, 1], 2)).toBe('●');
  });

  it('counts on across other paragraphs, restarts a deeper level under each new item, and keeps start numbers', () => {
    const lists = new Map([['t', { L: { listProperties: { nestingLevels: [{ glyphType: 'DECIMAL', glyphFormat: '%0.', startNumber: 5 }, { glyphType: 'ALPHA', glyphFormat: '%0.%1)' }] } } }]]);
    const at = (level: number | undefined) => ({ tabId: 't', ...(level === undefined ? {} : { bullet: { listId: 'L', nestingLevel: level } }) });
    expect(sectionNumbers([at(0), at(1), at(1), at(undefined), at(0), at(1)], lists)).toEqual(['5.', '5.a)', '5.b)', '', '6.', '6.a)']);
  });

  it('counts each tab’s lists apart', () => {
    const levels = { listProperties: { nestingLevels: [{ glyphType: 'DECIMAL', glyphFormat: '%0.' }] } };
    const lists = new Map([['a', { L: levels }], ['b', { L: levels }]]);
    expect(sectionNumbers([{ tabId: 'a', bullet: { listId: 'L' } }, { tabId: 'b', bullet: { listId: 'L' } }, { tabId: 'a', bullet: { listId: 'L' } }], lists)).toEqual(['1.', '1.', '2.']);
  });
});

describe('an edit never splits a surrogate pair', () => {
  const before = 'a 📎 b';
  it('takes in the whole emoji on either side', () => {
    // the diff replaced only the low half: '\udcce' -> '\udcc4'
    expect(wholeCharacters({ from: 3, to: 4, text: '\udcc4' }, before)).toEqual({ from: 2, to: 4, text: '📄' });
    // an insert between the halves becomes a replace of the whole character
    expect(wholeCharacters({ from: 3, to: 3, text: '\udcc4\ud83d' }, before)).toEqual({ from: 2, to: 4, text: '📄📎' });
    expect(wholeCharacters({ from: 0, to: 1, text: 'A' }, before)).toEqual({ from: 0, to: 1, text: 'A' });
  });
});
