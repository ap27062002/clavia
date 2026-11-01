import { describe, expect, it } from 'vitest'
import { approvedVersions, defaultTo, defaultVersion, draftBody, draftSubject, numberOf, recipientsOf, staleMentions } from './EmailWithOutlook'
import type { IntakeDocument } from '@/clavia/data/intake'
import type { RequestRow } from '@/data'

const row = (p: Partial<RequestRow>) => ({ id: 'r1', request_key: 'RQ-1', ...p }) as RequestRow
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

describe('recipientsOf', () => {
  it('lists the external contact, then the deal team, once each by address, with no submitter', () => {
    const r = row({
      contact: { name: 'Omar Haddad', role: 'GC', email: 'omar@acme.com' },
      submitter_name: 'Sara',
      submitter_email: 'sara@us.com',
      deal_team: [
        { name: 'Omar again', email: 'OMAR@acme.com' },
        { name: 'No Email', user_id: 'u9' },
        { name: 'Faisal', email: 'faisal@us.com', side: 'business', user_id: 'u2' },
      ],
    })
    expect(recipientsOf(r).map((p) => [p.name, p.kind, p.email])).toEqual([
      ['Omar Haddad', 'external', 'omar@acme.com'],
      ['No Email', 'deal-team', ''],
      ['Faisal', 'deal-team', 'faisal@us.com'],
    ])
  })

  it('takes a deal-team address from the user list when the row keeps only a user id', () => {
    const r = row({ deal_team: [{ name: 'Clavia UI Test', user_id: '116052' }] })
    expect(recipientsOf(r, (id) => (id === '116052' ? 'ui@lumen.io' : undefined)).map((p) => p.email)).toEqual(['ui@lumen.io'])
  })

  it('goes to the external contact by default, and to nobody when they have no address', () => {
    expect(defaultTo(recipientsOf(row({ contact: { email: 'o@a.com' }, deal_team: [{ email: 's@u.com' }] })))).toEqual(['o@a.com'])
    expect(defaultTo(recipientsOf(row({ contact: { name: 'Omar' }, deal_team: [{ email: 's@u.com' }] })))).toEqual([])
  })
})

describe('which version goes', () => {
  it('only an approved version can go: the one on screen if approved, else the latest approved one', () => {
    expect(approvedVersions(nda)).toEqual([1])
    expect(defaultVersion(nda, 1)).toBe(1)
    expect(defaultVersion(nda, 2)).toBe(1)
    expect(defaultVersion(none, 0)).toBeUndefined()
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
    expect(draftBody('Omar Haddad', 'Apoorva Ankit', [{ doc: nda, v: 1 }], () => ['we accept your term'])).toBe(
      'Hi Omar,\n\nPlease find attached v2 of Mutual NDA. In short:\n\n- we accept your term\n\nHappy to take any of these on a call.\n\nApoorva',
    )
  })

  it('writes several documents under "our latest versions", each with its own bullets', () => {
    const bullets = (p: { doc: IntakeDocument }) => (p.doc.id === 'd1' ? ['kept our cap'] : [])
    expect(draftBody('Omar', 'Apoorva', [{ doc: nda, v: 1 }, { doc: sched, v: 0 }], bullets)).toBe(
      'Hi Omar,\n\nPlease find attached our latest versions. In short:\n\nMutual NDA v2:\n- kept our cap\n\nHappy to take any of these on a call.\n\nApoorva',
    )
  })

  it('leaves out "In short" when there is nothing to say yet', () => {
    expect(draftBody('', 'Apoorva', [{ doc: nda, v: 1 }], () => [])).toBe(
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
