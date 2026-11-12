import { describe, expect, it } from 'vitest'
import type { IntakeDocument } from '@/clavia/data/intake'
import { canSendOn, deleteBlock, headerSendOn, firstPick, isSendable, memberSigner, membersToAdd, newVersionBlock, openCommentsWarning, sendMenuBlock, pickedVersion, sendableVersion, sendableVersions, shownNumber, sentVersion, ourSigners, providerOf, sendBlock, sendLabel, sentSaid, signerProblem, theirSigners } from './sendSignature'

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
  it('starts at the latest version, a comparison included', () => {
    const d = doc('a', 3)
    d.versions[2] = { ...d.versions[2], cmp: {} }
    expect(sendableVersion(d)).toBe(3)
    expect(firstPick([d], 'a')).toEqual([{ docId: 'a', v: 3, latest: true }])
    expect(sendableVersion(doc('z', 0))).toBeNull()
  })
  it('legal-request.r.a-send-offers-every-version: every version may be picked, comparisons too, newest first', () => {
    // RQ-1056: v2 is a comparison, v3 the latest; Grace picks v1
    const d = doc('a', 3)
    d.versions[1] = { ...d.versions[1], cmp: {} }
    expect(sendableVersions(d)).toEqual([3, 2, 1])
    expect(pickedVersion(d, { v: 1 })).toBe(1)
    expect(pickedVersion(d, { v: 2 })).toBe(2)
    // a pick the document no longer has falls back to its latest
    expect(pickedVersion(d, { v: 9 })).toBe(3)
    // a document whose only version is a comparison may go too, at that version
    const c = { ...doc('b', 1), versions: [{ ...doc('b', 1).versions[0], cmp: {} }] }
    expect(isSendable(c)).toBe(true)
    expect(sendableVersion(c)).toBe(1)
    expect(sendMenuBlock(c)).toBeNull()
  })
  it('sends a version by its stored place, as Compare and Open in Word do, and shows it by its number', () => {
    // sorted by n, but stored in another order: the automations read vs[v - 1]
    const d = doc('n', 2)
    d.versions[0] = { ...d.versions[0], n: 1, position: 2 } as typeof d.versions[0]
    d.versions[1] = { ...d.versions[1], n: 2, position: 1 } as typeof d.versions[1]
    expect(sendableVersions(d)).toEqual([1, 2])
    expect(sendableVersion(d)).toBe(1)
    expect(shownNumber(d, 1)).toBe(2)
    expect(shownNumber(d, 2)).toBe(1)
    // no position: the stored number, else the place here
    const m = doc('m', 2)
    m.versions[1].n = 5
    expect(sendableVersions(m)).toEqual([5, 1])
    expect(shownNumber(m, 5)).toBe(5)
  })
  it('a version picked stays; one nobody picked, at the latest, follows a version added meanwhile', () => {
    const d = doc('a', 3)
    const grown = doc('a', 4)
    expect(pickedVersion(grown, { v: 3, latest: true })).toBe(4)
    expect(pickedVersion(grown, { v: 3 })).toBe(3)
    expect(pickedVersion(d, { v: 1 })).toBe(1)
  })
  it('opens on the document on screen at the version on screen, else the first that may go at its latest', () => {
    const docs = [doc('a', 2, 'out'), doc('b', 3), doc('c', 1)]
    expect(firstPick(docs, 'c')).toEqual([{ docId: 'c', v: 1, latest: true }])
    expect(firstPick(docs, 'b', 0)).toEqual([{ docId: 'b', v: 1, latest: false }])
    expect(firstPick(docs, 'b', 1)).toEqual([{ docId: 'b', v: 2, latest: false }])
    // on screen at its latest: follows the latest, as when nothing is on screen
    expect(firstPick(docs, 'b', 2)).toEqual([{ docId: 'b', v: 3, latest: true }])
    // a place it does not have: its latest
    expect(firstPick(docs, 'b', 7)).toEqual([{ docId: 'b', v: 3, latest: true }])
    // the document on screen may not go: the first that may, at its latest, not at the place on screen
    expect(firstPick(docs, 'a', 0)).toEqual([{ docId: 'b', v: 3, latest: true }])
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

describe('what the PM ruled on 3 Nov (LB-286)', () => {
  // legal-request.r.a-send-starts-two-places-on-any-open-request (S-14)
  it('a send starts on any open request, never on a draft, a done or a cancelled one', () => {
    for (const s of ['new', 'drafting', 'negotiation', 'waiting', 'signature']) expect(canSendOn(s)).toBe(true)
    for (const s of ['draft', 'done', 'cancelled', undefined]) expect(canSendOn(s)).toBe(false)
  })

  // legal-request.r.the-send-dialog-locks-our-side-except-for-the-assignee + S-01 (picked from members)
  it("the assignee picks our signers from members with an email, and never one already signing", () => {
    const members = [
      { id: 'u1', name: 'Grace Coleman', email: 'Grace@clavia.app' },
      { id: 'u2', name: 'No Mail' },
      { id: 'u3', name: 'Tom', email: 'tom@clavia.app' },
    ]
    const us = [memberSigner(members[0])!]
    expect(memberSigner(members[1])).toBeNull()
    expect(membersToAdd(members, us).map((m) => m.id)).toEqual(['u3'])
    expect(membersToAdd(members, [{ key: 'k', name: 'G', title: '', email: 'grace@clavia.app' }]).map((m) => m.id)).toEqual(['u3'])
  })

  // legal-request.r.open-comments-warn-and-do-not-block (S-18)
  it('open comments on the picked documents warn, and say the send can still go', () => {
    expect(openCommentsWarning([{ name: 'MSA', open: 0 }])).toBeNull()
    expect(openCommentsWarning([{ name: 'MSA', open: 1 }])).toBe('1 open comment on MSA. You can still send.')
    expect(openCommentsWarning([{ name: 'MSA', open: 2 }, { name: 'DPA', open: 1 }])).toBe('3 open comments. You can still send.')
  })

  // legal-request.r.an-envelope-out-blocks-delete-and-new-versions (S-29, S-44) and
  // legal-request.r.a-signed-document-stays-locked-for-good (S-32)
  it('a document out for signature takes no new version and no delete; a signed one takes no new version', () => {
    const envs = [
      { sent: 1, docs: [{ documentId: 'd1', v: 2 }] },
      { sent: 5, docs: [{ documentId: 'd1', v: 3 }, { documentId: 'd2', v: 1 }] },
    ]
    expect(sentVersion(envs, 'd1')).toBe(3)
    expect(sentVersion(envs, 'zz')).toBeNull()
    expect(newVersionBlock({ id: 'd1', signing: 'out' }, envs)).toBe('Signers sign exactly v3. To change it, void the signature request first.')
    expect(newVersionBlock({ id: 'd1', signing: 'signed' }, envs)).toMatch(/stays as it was signed/)
    expect(newVersionBlock({ id: 'd1', signing: undefined }, envs)).toBeNull()
    expect(deleteBlock({ signing: 'out' })).toMatch(/Void the signature request first/)
    expect(deleteBlock({ signing: 'signed' })).toBeNull()
  })

  // legal-request.r.a-send-starts-two-places-on-any-open-request (S-13): the document menu's item
  it("a document's Send for Signature says why it is off", () => {
    const v = [{ name: 'v1' }] as never
    expect(sendMenuBlock({ signing: 'out', versions: v })).toMatch(/out for signature/)
    expect(sendMenuBlock({ signing: 'signed', versions: v })).toMatch(/signed already/)
    expect(sendMenuBlock({ signing: undefined, versions: [] as never })).toMatch(/no version/)
    expect(sendMenuBlock({ signing: undefined, versions: v })).toBeNull()
  })
})

describe("the counterparty's signer is remembered per counterparty (S-05)", () => {
  const theirs = (who: string, sent: number) => ({ sent, signers: [{ who, email: `${who.toLowerCase()}@acme.com`, side: 'them' }, { who: 'Mei', email: 'mei@us.com', side: 'us' }] })
  it("a request's first send starts from the counterparty's last signer on another request", () => {
    expect(theirSigners([], { name: 'Contact' }, [theirs('Laura', 1), theirs('Sam', 2)]).map((s) => s.name)).toEqual(['Sam'])
  })
  it("this request's own last envelope wins over another request's", () => {
    expect(theirSigners([theirs('Laura', 1)], undefined, [theirs('Sam', 9)]).map((s) => s.name)).toEqual(['Laura'])
  })
  it('a counterparty nobody has signed for opens on the contact, else the empty form', () => {
    expect(theirSigners([], { name: 'Contact', email: 'c@acme.com' }, []).map((s) => s.name)).toEqual(['Contact'])
    expect(theirSigners([], undefined, []).map((s) => s.name)).toEqual([''])
  })
})

describe('an expired envelope keeps its documents locked (spec §10.4)', () => {
  it('offers no new version, no delete and no fresh send; Send again is in the document’s ⋯ menu (LB-540)', () => {
    const d = { id: 'd1', signing: 'expired', locked: true, versions: [{ name: 'v1', by: '', when: '' }] }
    expect(newVersionBlock(d, [])).toMatch(/Use Send again in the document’s ⋯ menu/)
    expect(deleteBlock(d)).toMatch(/Send again/)
    expect(sendMenuBlock(d)).toMatch(/Send again/)
  })
})

describe('the header\'s Select docs for signature (LB-487)', () => {
  it('shows only while the request is Out for signature', () => {
    expect(headerSendOn('signature')).toBe(true)
    for (const s of ['new', 'drafting', 'negotiation', 'waiting', 'draft', 'done', 'cancelled', undefined]) expect(headerSendOn(s)).toBe(false)
  })
})
