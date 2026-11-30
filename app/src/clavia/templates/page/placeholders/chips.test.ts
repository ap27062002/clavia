// Area C — the pure rules of placeholders the editor and the Fields tab share (chips.ts).
import { describe, expect, it } from 'vitest'
import { closedBracket, openBracket, pastedParts } from '@/clavia/templates/page/placeholders/chips'

const fields = [
  { key: 'counterparty', name: 'Counterparty', example: '' },
  { key: 'effective_date', name: 'Effective date', example: '' },
]

describe('pastedParts', () => {
  it('places a bracketed name a field has, in any of the five styles, compared without case or end spaces', () => {
    expect(pastedParts('a [counterparty] b {{ Effective date }} c «Counterparty»', fields)).toEqual([
      'a ',
      { key: 'counterparty' },
      ' b ',
      { key: 'effective_date' },
      ' c ',
      { key: 'counterparty' },
    ])
  })
  it('keeps a name no field has, and empty brackets, as words', () => {
    expect(pastedParts('see [Annex A] and [ ] (the “Parties”)', fields)).toEqual(['see [Annex A] and [ ] (the “Parties”)'])
  })
  it('reads a line break as a space', () => {
    expect(pastedParts('one\r\n  two\nthree', [])).toEqual(['one two three'])
  })
})

describe('brackets typed', () => {
  it('legal-template-field.add.r.empty-brackets-and-two-at-once: empty brackets make nothing', () => {
    expect(closedBracket('on [  ]')).toBeNull()
    expect(closedBracket('on [Date]')).toEqual({ start: 3, name: 'Date' })
  })
  it('legal-template-field.add.r.the-field-list-opens-on-a-bracket: [, {, {{ and « open the list', () => {
    for (const o of ['[', '{', '{{', '«']) expect(openBracket(`made on ${o}Eff`)?.query).toBe('Eff')
    expect(openBracket('made on (Eff')).toBeNull()
  })
})
