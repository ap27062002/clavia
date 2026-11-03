import { describe, expect, it } from 'vitest'
import type { IntakeDocument } from '@/clavia/data/intake'
import { firstPick, isSendable, sendableVersion, ourRule, ourSigners, providerOf, sendBlock, sendLabel, sentSaid, signerProblem, theirSigners } from './sendSignature'

const doc = (id: string, versions: number, signing?: string): IntakeDocument => ({
  id,
  title: `${id}.docx`,
  signing,
  versions: Array.from({ length: versions }, (_, i) => ({ name: `v${i + 1}`, by: 'Clavia', when: '2026-11-01T00:00:00Z', blocks: [] })),
})

describe('which documents may go', () => {
  it('a document out for signature or signed is not offered; declined and voided go again', () => {
    expect(isSendable(doc('a', 1, 'out'))).toBe(false)
    expect(isSendable(doc('a', 1, 'signed'))).toBe(false)
    expect(isSendable(doc('a', 1, 'declined'))).toBe(true)
    expect(isSendable(doc('a', 1, 'voided'))).toBe(true)
    expect(isSendable(doc('a', 0))).toBe(false)
    expect(isSendable({ ...doc('a', 1), locked: true })).toBe(false)
  })
  it('only the latest version that is not a comparison goes, by its stored number', () => {
    const d = doc('a', 3)
    d.versions[0].n = 1
    d.versions[1].n = 4
    d.versions[2] = { ...d.versions[2], n: 5, cmp: {} }
    expect(sendableVersion(d)).toBe(4)
    expect(firstPick([d], 'a')).toEqual([{ docId: 'a', v: 4 }])
    expect(isSendable({ ...doc('b', 1), versions: [{ ...doc('b', 1).versions[0], cmp: {} }] })).toBe(false)
  })
  it('opens on the document on screen at its latest version, else the first that may go', () => {
    const docs = [doc('a', 2, 'out'), doc('b', 3), doc('c', 1)]
    expect(firstPick(docs, 'c')).toEqual([{ docId: 'c', v: 1 }])
    expect(firstPick(docs, 'a')).toEqual([{ docId: 'b', v: 3 }])
    expect(firstPick([doc('a', 1, 'signed')], 'a')).toEqual([])
  })
})

describe('who signs', () => {
  it('their side starts from the last envelope, then the contact, then one blank row', () => {
    const envs = [
      { sent: 1, signers: [{ who: 'Old Person', email: 'old@x.com', side: 'them' }] },
      { sent: 2, signers: [{ who: 'Rui Santos', email: 'rui@k.com', side: 'them' }, { who: 'Grace', email: 'g@us.com', side: 'us' }] },
    ]
    expect(theirSigners(envs).map((s) => s.name)).toEqual(['Rui Santos'])
    expect(theirSigners([], { name: 'Dana', email: 'dana@n.com', role: 'GC' })[0]).toMatchObject({ name: 'Dana', email: 'dana@n.com', title: 'GC' })
    expect(theirSigners(undefined)[0]).toMatchObject({ name: '', email: '' })
  })
  it('our side is whoever Settings names on its us level; nobody when it names nobody', () => {
    const st = { levels: [{ side: 'them', who: ['@contact'] }, { side: 'us', rule: 'any', who: [{ name: 'Grace Coleman', title: 'Senior Counsel', email: 'grace@clavia.app' }, 'tom@clavia.app', 'not a person'] }] }
    expect(ourSigners(st).map((s) => s.email)).toEqual(['grace@clavia.app', 'tom@clavia.app'])
    expect(ourRule(st)).toBe('any')
    expect(ourSigners({ levels: [{ side: 'us', who: [] }] })).toEqual([])
  })
  it('a signer needs a name and an email, in the spec words', () => {
    expect(signerProblem({ name: '', email: 'a@b.co' })).toBe('Add a name')
    expect(signerProblem({ name: 'A', email: '' })).toBe('Add an email address')
    expect(signerProblem({ name: 'A', email: 'nope' })).toMatch(/does not look right/)
    expect(signerProblem({ name: 'A', email: 'a@b.co' })).toBeNull()
  })
})

describe('the service and the Send button', () => {
  it('DocuSign when Settings names none', () => {
    expect(providerOf(undefined)).toBe('docusign')
    expect(providerOf({ provider: 'clavia' })).toBe('clavia')
  })
  it('says why Send is disabled, in the order a person fixes things', () => {
    const ok = { name: 'Rui', title: '', email: 'rui@k.com', key: 'x' }
    const base = { docs: [{ docId: 'a', v: 1 }], them: [ok], us: [ok], editing: false, company: 'Lumen Analytics Ltd', connected: true }
    expect(sendBlock(base)).toBeNull()
    expect(sendBlock({ ...base, docs: [] })).toBe('Add a document to send')
    expect(sendBlock({ ...base, editing: true })).toBe('Finish editing the signer first')
    expect(sendBlock({ ...base, them: [{ ...ok, email: '' }] })).toBe('Add an email address')
    expect(sendBlock({ ...base, us: [] })).toBe('Nobody is set to sign for Lumen Analytics Ltd. Set a signer in Settings › Signing.')
    expect(sendBlock({ ...base, connected: false })).toBe('Sending for signature is not connected in this app yet.')
  })
  it('counts the documents on the button and in the toast', () => {
    expect(sendLabel(1)).toBe('Send for signature')
    expect(sendLabel(2)).toBe('Send 2 for signature')
    expect(sentSaid(2)).toBe('2 documents sent for signature')
    expect(sentSaid(1)).toBe('Sent for signature')
  })
})
