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

// QA, 16 Nov (Mutual NDA): "Exceptions to Confidentiality" is 1.3's list of bullets; a clause read
// from its 4th bullet looked back 3 paragraphs, all bullets, and showed no number.
describe('a clause inside a bulleted list', () => {
  const nda = [
    { text: '1. Confidential Information', list: '' },
    { text: '1.3 Confidential Information does not include information that the Receiving Party can show by written records:', list: '' },
    { text: 'is or becomes publicly available through no breach of this Agreement;', list: '•' },
    { text: 'was lawfully known to the Receiving Party before disclosure, free of any duty of confidentiality;', list: '•' },
    { text: 'is lawfully received from a third party without restriction and without breach of any duty owed;', list: '•' },
    { text: "is independently developed by the Receiving Party without use of or reference to the Disclosing Party's information; or", list: '•' },
    { text: 'is approved for release by prior written authorisation of the Disclosing Party.', list: '•' },
    { text: 'Plain words with no number above them for a while.', list: '' },
    { text: 'More plain words, still in no numbered section.', list: '' },
    { text: 'And more plain words after those.', list: '' },
    { text: 'And yet more plain words here.', list: '' },
    { text: 'A clause far from any number, past the look-back.', list: '' },
  ]

  it('takes the number above the list, however many bullets come first', () => {
    expect(sectionNumbersFor(nda, ['is approved for release by prior written authorisation', 'is independently developed by the Receiving Party'])).toEqual(['1.3', '1.3'])
  })

  it('still looks back only 3 paragraphs that are not bullets', () => {
    expect(sectionNumbersFor(nda, ['A clause far from any number, past the look-back.'])).toEqual([undefined])
  })
})
