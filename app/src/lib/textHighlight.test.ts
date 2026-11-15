import { describe, expect, it } from 'vitest'
import { findSentenceAcrossSpans, type MatchRange } from './textHighlight'

/** The exact original (un-normalised) text each range actually covers, joined with a single
 * space between spans — lets a test assert WHAT was matched without hard-coding brittle
 * character offsets by hand. */
function matchedText(spans: string[], ranges: MatchRange[] | null): string | null {
  if (!ranges) return null
  return ranges.map((r) => spans[r.index].slice(r.start, r.end)).join(' ')
}

// legal-repository-field.r.a-click-highlights-the-source-passage: the server's sourceSentence
// must be found inside the rendered file's text fragments even when a PDF/DOCX render splits
// one sentence across several spans or lines, and even when its whitespace, case or hyphen
// glyphs differ slightly from the stored sentence.
describe('findSentenceAcrossSpans', () => {
  it('matches a sentence held whole in one span, covering exactly that span', () => {
    const spans = ['Some lead-in. ', 'The notice period is 30 days from invoice.', ' Trailing text.']
    const ranges = findSentenceAcrossSpans(spans, 'The notice period is 30 days from invoice.')
    expect(ranges?.map((r) => r.index)).toEqual([1])
    expect(matchedText(spans, ranges)).toBe('The notice period is 30 days from invoice.')
  })

  it('matches a sentence split across several spans and lines, one range per span touched, in order', () => {
    const spans = ['The notice ', 'period is 30 ', 'days from\n', 'invoice.', ' Something else.']
    const ranges = findSentenceAcrossSpans(spans, 'The notice period is 30 days from invoice.')
    expect(ranges).not.toBeNull()
    expect(ranges!.map((r) => r.index)).toEqual([0, 1, 2, 3])
    expect(matchedText(spans, ranges)).toBe('The notice  period is 30  days from\n invoice.')
  })

  it('treats a line break with no whitespace at all as a word break, so two spans never glue together (item 7)', () => {
    // pdf.js often gives exactly this: two text-content items split mid-sentence at a line
    // break, with no space character on either side of the split
    const spans = ['This Agreement applies to information disclosed during the', 'twelve months after the Effective date.']
    const ranges = findSentenceAcrossSpans(spans, 'the twelve months after the Effective date.')
    expect(ranges).not.toBeNull()
    expect(ranges!.map((r) => r.index)).toEqual([0, 1])
  })

  it('tolerates extra/irregular whitespace in the rendered file', () => {
    const spans = ['Clause 9.1:   Payment   terms are  \n  net 30  days.']
    const ranges = findSentenceAcrossSpans(spans, 'Payment terms are net 30 days.')
    expect(ranges).not.toBeNull()
    expect(ranges!.map((r) => r.index)).toEqual([0])
    // the matched run, once its own internal whitespace is collapsed, reads as the sentence
    expect((matchedText(spans, ranges) ?? '').replace(/\s+/g, ' ')).toBe('Payment terms are net 30 days.')
  })

  it('is case-insensitive in both directions', () => {
    const spans = ['GOVERNING LAW: Laws of England and Wales.']
    const ranges = findSentenceAcrossSpans(spans, 'laws of england and wales.')
    expect(matchedText(spans, ranges)).toBe('Laws of England and Wales.')
  })

  it('folds unicode dash glyphs to a plain hyphen on both sides', () => {
    const spans = ['A thirty–day notice period applies.']
    const ranges = findSentenceAcrossSpans(spans, 'A thirty-day notice period applies.')
    expect(matchedText(spans, ranges)).toBe('A thirty–day notice period applies.')
  })

  it('returns null when the sentence is not found anywhere', () => {
    const spans = ['This document says nothing about notice periods.']
    expect(findSentenceAcrossSpans(spans, 'The notice period is 30 days from invoice.')).toBeNull()
  })

  it('returns null for an empty needle, and for no spans', () => {
    expect(findSentenceAcrossSpans(['Some text.'], '')).toBeNull()
    expect(findSentenceAcrossSpans([], 'Anything')).toBeNull()
  })
})
