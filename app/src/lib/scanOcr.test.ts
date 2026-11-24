import { describe, expect, it } from 'vitest'
import { columnOrder, looksScanned, rectsForWords, type OcrWord } from './scanOcr'

function word(text: string, line: number, left: number, right: number, top = line * 0.1, bottom = top + 0.02): OcrWord {
  return { text, line, left, right, top, bottom }
}

describe('looksScanned', () => {
  it('takes a page with no text, or only a stamp, as a scan', () => {
    expect(looksScanned([])).toBe(true)
    expect(looksScanned(['Page 1 of 3'])).toBe(true)
  })

  it('takes a page of real text as not a scan', () => {
    expect(looksScanned(['This Agreement is made between the parties named below and sets out the terms on which services are supplied.', 'Each party keeps its own costs.'])).toBe(false)
  })
})

describe('rectsForWords', () => {
  const words = [word('Either', 0, 0.1, 0.2), word('party', 0, 0.22, 0.3), word('may', 0, 0.32, 0.4), word('terminate', 1, 0.1, 0.25), word('this', 1, 0.27, 0.33)]

  it('draws one box per line over the matched words, in reading order', () => {
    const rects = rectsForWords(words, [1, 2, 3])
    expect(rects).toHaveLength(2)
    expect(rects[0].left).toBeCloseTo(0.22)
    expect(rects[0].width).toBeCloseTo(0.18)
    expect(rects[1].left).toBeCloseTo(0.1)
    expect(rects[1].width).toBeCloseTo(0.15)
    expect(rects[1].top).toBeCloseTo(0.1)
  })

  it('draws nothing for no words', () => {
    expect(rectsForWords(words, [])).toEqual([])
  })
})

describe('columnOrder (LB-905 round 4)', () => {
  // a full-width line, then two columns whose lines sit at different heights, then a full-width line
  const w = (text: string, left: number, top: number, width = 0.08): OcrWord => ({ text, line: 0, left, top, right: left + width, bottom: top + 0.012 })
  const words: OcrWord[] = [
    w('THIS', 0.1, 0.1), w('LEASE', 0.2, 0.1), w('is', 0.3, 0.1), w('made', 0.4, 0.1), w('between', 0.5, 0.1), w('the', 0.6, 0.1), w('parties.', 0.7, 0.1),
    // the reader's order: across both columns, line by line
    w('1.2', 0.53, 0.2), w('The', 0.62, 0.2), w('Term', 0.71, 0.2), w('1.1', 0.1, 0.208), w('The', 0.19, 0.208), w('Premises', 0.28, 0.208),
    w('is', 0.53, 0.222), w('ten', 0.62, 0.222), w('years.', 0.71, 0.222), w('are', 0.1, 0.23), w('Unit', 0.19, 0.23), w('4.', 0.28, 0.23),
    w('2.', 0.1, 0.3), w('Rent', 0.2, 0.3), w('is', 0.3, 0.3), w('due', 0.4, 0.3), w('each', 0.5, 0.3), w('quarter', 0.6, 0.3), w('day.', 0.7, 0.3),
  ]
  it('reads a two-column stretch one column at a time, top to bottom, the lines above and below as they are', () => {
    const text = columnOrder(words).map((i) => words[i]!.text).join(' ')
    expect(text).toBe('THIS LEASE is made between the parties. 1.1 The Premises are Unit 4. 1.2 The Term is ten years. 2. Rent is due each quarter day.')
  })
  it('keeps the reader order on a page with no gutter', () => {
    const one = words.filter((x) => x.top === 0.1 || x.top === 0.3)
    expect(columnOrder(one)).toEqual(one.map((_, i) => i))
  })
})
