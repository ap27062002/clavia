import { describe, expect, it } from 'vitest'
import { addressesOf, defaultVersion, draftBody, draftSubject, numberOf, staleMentions } from './EmailWithOutlook'
import type { IntakeDocument } from '@/clavia/data/intake'

const nda: IntakeDocument = {
  id: 'd1',
  title: 'Mutual NDA.docx',
  versions: [
    { name: 'Their draft', by: 'Omar', when: '2026-10-01', n: 1 },
    { name: 'Our markup', by: 'hk', when: '2026-10-02', n: 2, approved: true },
    { name: 'Their reply', by: 'Omar', when: '2026-10-03', n: 3 },
  ],
}
const sched: IntakeDocument = {
  id: 'd2',
  title: 'Schedule 1.docx',
  versions: [{ name: 'Ours', by: 'hk', when: '2026-10-01', n: 1, approved: true }],
}
const none: IntakeDocument = { id: 'd3', title: 'Comparison.docx', versions: [{ name: 'v2 vs v3', by: 'Clavia', when: '2026-10-04', n: 1 }] }
const short = (d: IntakeDocument) => d.title.replace(/\.docx$/, '')

describe('which version goes', () => {
  it('any version can go, approved or not: the one on screen, else the latest', () => {
    expect(defaultVersion(nda, 1)).toBe(1)
    expect(defaultVersion(nda, 2)).toBe(2)
    expect(defaultVersion(nda, 0)).toBe(0)
    expect(defaultVersion(nda)).toBe(2)
    expect(defaultVersion(nda, 7)).toBe(2)
    // an unapproved comparison ticks (legal-email.create.x.an-unapproved-comparison-is-attached)
    expect(defaultVersion(none, 0)).toBe(0)
    expect(defaultVersion(none)).toBe(0)
    expect(defaultVersion({ ...none, versions: [] })).toBeUndefined()
  })

  it('names a version by its stored number', () => {
    expect(numberOf(nda, 1)).toBe(2)
    expect(numberOf({ ...sched, versions: [{ name: 'x', by: 'y', when: '' }] }, 0)).toBe(1)
  })
})

describe('the draft (legal-email.create.r.the-draft-wording)', () => {
  it('writes the subject from the full counterparty name, the picks and the request number', () => {
    expect(draftSubject('Brightwell Ltd', [{ doc: nda, v: 1 }, { doc: sched, v: 0 }], short, 'RQ-1050')).toBe(
      'Brightwell Ltd: Mutual NDA v2, Schedule 1 v1 for review [RQ-1050]',
    )
    // the full name, not its first word ("The:")
    expect(draftSubject('The Gulf Company', [{ doc: nda, v: 2 }], short, 'RQ-1050')).toBe('The Gulf Company: Mutual NDA v3 for review [RQ-1050]')
  })

  it('leaves the name out when the request has no counterparty', () => {
    expect(draftSubject(null, [{ doc: nda, v: 1 }], short, 'RQ-1050')).toBe('Mutual NDA v2 for review [RQ-1050]')
    expect(draftSubject('  ', [{ doc: nda, v: 1 }], short, 'RQ-1050')).toBe('Mutual NDA v2 for review [RQ-1050]')
  })

  it('writes one document with our ref, what changed since the version it compares with, and Best', () => {
    const blocks = () => ({ bullets: ['we accept your change to the confidentiality period', 'we have kept our wording on governing law'], since: 2 })
    expect(draftBody('Roger Smith', [{ doc: nda, v: 2 }], blocks, 'RQ-1050')).toBe(
      'Hi,\n\nPlease find attached v3 of the Mutual NDA (our ref RQ-1050).\n\n' +
        'What changed since v2:\n- we accept your change to the confidentiality period\n- we have kept our wording on governing law\n\n' +
        'Happy to discuss any of this on a call.\n\nBest,\nRoger',
    )
  })

  it('leaves out the What changed block when there are no bullets', () => {
    expect(draftBody('Roger', [{ doc: nda, v: 2 }], () => ({ bullets: [], since: 2 }), 'RQ-1050')).toBe(
      'Hi,\n\nPlease find attached v3 of the Mutual NDA (our ref RQ-1050).\n\nHappy to discuss any of this on a call.\n\nBest,\nRoger',
    )
  })

  it('writes one What changed block per document that has bullets', () => {
    const blocks = (p: { doc: IntakeDocument }) =>
      p.doc.id === 'd1' ? { bullets: ['kept our cap'], since: 2 } : p.doc.id === 'd2' ? { bullets: ['new rates'], since: null } : { bullets: [] }
    expect(draftBody('Roger', [{ doc: nda, v: 2 }, { doc: sched, v: 0 }, { doc: none, v: 0 }], blocks, 'RQ-1050')).toBe(
      'Hi,\n\nPlease find attached our latest versions (our ref RQ-1050).\n\n' +
        'What changed in Mutual NDA v3 since v2:\n- kept our cap\n\n' +
        'What changed in Schedule 1 v1:\n- new rates\n\n' +
        'Happy to discuss any of this on a call.\n\nBest,\nRoger',
    )
  })

  it('does not double a title that already starts with "the"', () => {
    const doc: IntakeDocument = { ...sched, title: 'The Gulf Company NDA.docx' }
    expect(draftBody('Roger', [{ doc, v: 0 }], () => ({ bullets: [] }), 'RQ-1050')).toContain('v1 of The Gulf Company NDA (our ref RQ-1050).')
  })
})

describe('a typed message that names what is not attached', () => {
  const docs = [nda, sched, none]
  it('names a document that is not ticked', () => {
    expect(staleMentions('See the Mutual NDA and Schedule 1.', docs, [{ doc: nda, v: 1 }], short)).toEqual(['Schedule 1'])
  })
  it('names a ticked document at another version, in either order', () => {
    expect(staleMentions('Mutual NDA, v3 attached', docs, [{ doc: nda, v: 1 }], short)).toEqual(['Mutual NDA v3'])
    expect(staleMentions('here is v1 of the Mutual NDA', docs, [{ doc: nda, v: 1 }], short)).toEqual(['Mutual NDA v1'])
  })
  it('is clear when the message matches what goes', () => {
    expect(staleMentions('Please find attached v2 of Mutual NDA.', docs, [{ doc: nda, v: 1 }], short)).toEqual([])
  })
  it('does not read a shorter title inside a longer one', () => {
    const plain: IntakeDocument = { id: 'd4', title: 'NDA.docx', versions: [{ name: 'x', by: 'y', when: '', n: 1, approved: true }] }
    expect(staleMentions('Please find attached v2 of Mutual NDA.', [nda, plain], [{ doc: nda, v: 1 }], short)).toEqual([])
    expect(staleMentions('Mutual NDA and the NDA', [nda, plain], [{ doc: nda, v: 1 }], short)).toEqual(['NDA'])
  })
  it('finds a title that ends in punctuation', () => {
    const sow: IntakeDocument = { id: 'd5', title: 'SOW (Phase 2).docx', versions: [1, 2, 3].map((n) => ({ name: `v${n}`, by: 'y', when: '', n, approved: true })) }
    expect(staleMentions('attached SOW (Phase 2) v2', [sow], [{ doc: sow, v: 2 }], short)).toEqual(['SOW (Phase 2) v2'])
  })
})

describe('the typed To field', () => {
  it('splits on commas, semicolons and spaces, once each, and names what is not an address', () => {
    expect(addressesOf(' omar@acme.com, layla@acme.com;omar@acme.com  ')).toEqual({ to: ['omar@acme.com', 'layla@acme.com'], bad: [] })
    expect(addressesOf('omar@acme.com, Layla')).toEqual({ to: ['omar@acme.com'], bad: ['Layla'] })
    expect(addressesOf('')).toEqual({ to: [], bad: [] })
    expect(addressesOf('Omar@Acme.com, omar@acme.com')).toEqual({ to: ['omar@acme.com'], bad: [] })
    expect(addressesOf('<layla@acme.com> "x"@acme.com')).toEqual({ to: [], bad: ['<layla@acme.com>', '"x"@acme.com'] })
  })
})
