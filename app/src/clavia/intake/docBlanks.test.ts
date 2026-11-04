import { describe, expect, it } from 'vitest'
import { blankSpans } from './docBlanks'

const words = (t: string) => blankSpans(t).map(([s, e]) => t.slice(s, e))

describe("a template's unfilled blanks (LB-464)", () => {
  it('finds each label in square brackets', () => {
    expect(
      words('This Mutual Non-Disclosure Agreement is made on [Effective date] between us and Northwind Traders, of [Counterparty address] (each a “party”).'),
    ).toEqual(['[Effective date]', '[Counterparty address]'])
  })
  it('leaves citations, footnote marks and empty brackets alone', () => {
    expect(words('As held in [1] and [a], see [ ] and [12].')).toEqual([])
  })
  it('does not reach across lines or nested brackets', () => {
    expect(words('[Open\nlabel] and [outer [Purpose] end]')).toEqual(['[Purpose]'])
  })
  it('finds nothing in text with no blanks', () => {
    expect(words('Signed for us by Roger Bennett, General Counsel.')).toEqual([])
  })
})
