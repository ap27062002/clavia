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

describe('the draft', () => {
  it('writes the subject from the first word of the counterparty and the picks', () => {
    expect(draftSubject('Brightwell Ltd', [{ doc: nda, v: 1 }, { doc: sched, v: 0 }], short)).toBe('Brightwell: Mutual NDA v2, Schedule 1 v1')
    expect(draftSubject(null, [{ doc: nda, v: 1 }], short)).toBe('Them: Mutual NDA v2')
  })

  it('writes one document in the template, with the panel bullets', () => {
    expect(draftBody('Apoorva Ankit', [{ doc: nda, v: 1 }], () => ['we accept your term'])).toBe(
      'Hi,\n\nPlease find attached v2 of Mutual NDA. In short:\n\n- we accept your term\n\nHappy to take any of these on a call.\n\nApoorva',
    )
  })

  it('writes several documents under "our latest versions", each with its own bullets', () => {
    const bullets = (p: { doc: IntakeDocument }) => (p.doc.id === 'd1' ? ['kept our cap'] : [])
    expect(draftBody('Apoorva', [{ doc: nda, v: 1 }, { doc: sched, v: 0 }], bullets)).toBe(
      'Hi,\n\nPlease find attached our latest versions. In short:\n\nMutual NDA v2:\n- kept our cap\n\nHappy to take any of these on a call.\n\nApoorva',
    )
  })

  it('leaves out "In short" when there is nothing to say yet', () => {
    expect(draftBody('Apoorva', [{ doc: nda, v: 1 }], () => [])).toBe(
      'Hi,\n\nPlease find attached v2 of Mutual NDA.\n\nHappy to take any of these on a call.\n\nApoorva',
    )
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
