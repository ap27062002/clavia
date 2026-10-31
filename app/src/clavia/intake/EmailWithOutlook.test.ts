import { describe, expect, it } from 'vitest'
import { changesOf, defaultTo, draftBody, draftSubject, recipientsOf } from './EmailWithOutlook'
import type { IntakeDocument } from '@/clavia/data/intake'
import type { RequestRow } from '@/data'

const row = (p: Partial<RequestRow>) => ({ id: 'r1', request_key: 'RQ-1', ...p }) as RequestRow
const doc: IntakeDocument = {
  id: 'd1',
  title: 'Acme — NDA.docx',
  versions: [
    { name: 'Their draft', by: 'Omar', when: '2026-10-01' },
    { name: 'Our markup', by: 'hk', when: '2026-10-02', note: 'We took their term, kept our cap' },
  ],
}

describe('recipientsOf', () => {
  it('lists the counterparty contact, then the submitter, then the deal team, once each by address', () => {
    const r = row({
      contact: { name: 'Omar Haddad', role: 'GC', email: 'omar@acme.com' },
      submitter_name: 'Sara',
      submitter_email: 'sara@us.com',
      deal_team: [
        { name: 'Sara again', email: 'SARA@us.com' },
        { name: 'No Email' },
        { name: 'Faisal', email: 'faisal@us.com', side: 'business' },
      ],
    })
    expect(recipientsOf(r).map((p) => [p.name, p.theirs])).toEqual([
      ['Omar Haddad', true],
      ['Sara', false],
      ['Faisal', false],
    ])
  })

  it('goes to the counterparty first, else the first person, else nobody', () => {
    expect(defaultTo(recipientsOf(row({ contact: { email: 'o@a.com' }, submitter_email: 's@u.com' })))).toEqual(['o@a.com'])
    expect(defaultTo(recipientsOf(row({ submitter_email: 's@u.com' })))).toEqual(['s@u.com'])
    expect(defaultTo(recipientsOf(row({})))).toEqual([])
  })
})

describe('the draft', () => {
  it('says what changed from the version note, else its name', () => {
    expect(changesOf(doc.versions[1], 1)).toEqual(['We took their term, kept our cap'])
    expect(changesOf(doc.versions[0], 0)).toEqual(['Their draft, v1'])
  })

  it('writes the subject from the counterparty and the picks', () => {
    expect(draftSubject('Acme Corp', [{ doc, v: 1 }], () => 'NDA')).toBe('Acme: NDA v2')
    expect(draftSubject(null, [{ doc, v: 0 }], () => 'NDA')).toBe('Them: NDA v1')
  })

  it('writes the message in the reference words', () => {
    expect(draftBody('Omar Haddad', 'Harshal Kotti', [{ doc, v: 1 }])).toBe(
      'Hi Omar,\n\nPlease find attached v2 of Acme — NDA. In short:\n\nAcme — NDA, v2:\n- We took their term, kept our cap\n\nHappy to take any of these on a call.\n\nBest,\nHarshal',
    )
  })
})
