import { describe, expect, it } from 'vitest'
import { looksScanned, rectsForWords, type OcrWord } from './scanOcr'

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
