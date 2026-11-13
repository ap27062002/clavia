import { describe, expect, it } from 'vitest'

import { paragraphNumber, sectionNumbersFor } from '../sectionNumbers'

// LB-644, legal-document.run-playbook.r.a-clause-shows-its-section-number
const doc = [
  { text: 'Mutual Non-Disclosure Agreement', list: '' },
  { text: 'Term', list: '5.' },
  { text: 'This Agreement starts on the date above and lasts for two years unless ended earlier.', list: '' },
  { text: 'Each party shall indemnify the other against any loss arising from a breach.', list: '9.2' },
  { text: '12. Governing law. This Agreement is governed by the laws of England and Wales.', list: '' },
  { text: 'Remedies are cumulative and in addition to any other remedy at law.', list: '•' },
]

describe('paragraphNumber', () => {
  it('reads the list number Word draws, without its closing dot', () => {
    expect(paragraphNumber({ text: 'x', list: '5.' })).toBe('5')
    expect(paragraphNumber({ text: 'x', list: '(a)' })).toBe('(a)')
  })
  it('reads a number typed at the start of the words', () => {
    expect(paragraphNumber({ text: 'Section 4.1 Payment terms' })).toBe('4.1')
    expect(paragraphNumber({ text: '12. Governing law' })).toBe('12')
  })
  it('a bullet or a number inside the words is not a section number', () => {
    expect(paragraphNumber({ text: 'Fees', list: '•' })).toBeUndefined()
    expect(paragraphNumber({ text: 'Pay within 30 days' })).toBeUndefined()
  })
})

describe('sectionNumbersFor', () => {
  it('finds each clause in the document and gives the number Word shows for it', () => {
    expect(
      sectionNumbersFor(doc, [
        'Each party shall indemnify the other against any loss arising from a breach.',
        'This Agreement is governed by the laws of England and Wales.',
      ]),
    ).toEqual(['9.2', '12'])
  })

  it('an unnumbered paragraph takes the nearest number just above it', () => {
    // a clause body under its heading, and a bullet inside section 12
    expect(
      sectionNumbersFor(doc, ['This Agreement starts on the date above and lasts for two years', 'Remedies are cumulative']),
    ).toEqual(['5', '12'])
  })

  it('looks no further than 3 paragraphs up', () => {
    const far = [{ text: 'Heading', list: '1.' }, ...['a', 'b', 'c'].map((x) => ({ text: `${x} filler paragraph text` })), { text: 'The clause words are here and nowhere else.' }]
    expect(sectionNumbersFor(far, ['The clause words are here'])).toEqual([undefined])
  })

  it('matches across spacing and case, and a clause written with its own number', () => {
    expect(sectionNumbersFor(doc, ['9.2  EACH party shall   indemnify the other'])).toEqual(['9.2'])
  })

  it('still finds a clause whose paragraph keeps a tracked deletion early on', () => {
    const tracked = [{ text: 'Term', list: '5.' }, { text: 'The term of this Agreement is three (3)ten (10) years from the date above.' }]
    expect(sectionNumbersFor(tracked, ['The term of this Agreement is ten (10) years from the date above.'])).toEqual(['5'])
  })

  it('a clause written across paragraphs is found by its first one', () => {
    expect(
      sectionNumbersFor(doc, [
        'Each party shall indemnify the other against any loss arising from a breach. 12. Governing law. This Agreement',
      ]),
    ).toEqual(['9.2'])
  })

  it('gives no number to a missing clause, or one not found', () => {
    expect(sectionNumbersFor(doc, [undefined, '  ', 'Nothing like this is in the document at all'])).toEqual([
      undefined,
      undefined,
      undefined,
    ])
  })

  it('a preamble with nothing numbered above it has none', () => {
    expect(sectionNumbersFor(doc, ['Mutual Non-Disclosure Agreement'])).toEqual([undefined])
  })
})
