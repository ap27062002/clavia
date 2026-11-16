import { describe, expect, it } from 'vitest'
import type { IntakeDocument } from '@/clavia/data/intake'
import { canSendOn, deleteBlock, draftBlock, draftLabel, headerSendOn, firstPick, isSendable, newVersionBlock, openCommentsWarning, sendMenuBlock, pickedVersion, sendableVersion, sendableVersions, shownNumber, sentVersion, providerOf, signerProblem, docusignReturn, readAgainDelay } from './sendSignature'

const doc = (id: string, versions: number, signing?: string): IntakeDocument => ({
  id,
  title: `${id}.docx`,
  signing,
  versions: Array.from({ length: versions }, (_, i) => ({ name: `v${i + 1}`, by: 'Clavia', when: '2026-11-01T00:00:00Z', blocks: [] })),
})

describe('only the version sent is locked, so the others may still go (PM ruling 5)', () => {
  const sentV3 = (): IntakeDocument => {
    const d = doc('a', 3, 'out')
    d.locked = true
    d.versions = d.versions.map((v, i) => ({ ...v, locked: i === 2 }))
    return d
  }
  it('offers every version but the one out, newest first', () => {
    const d = sentV3()
    expect(sendableVersions(d)).toEqual([2, 1])
    expect(isSendable(d)).toBe(true)
    expect(sendMenuBlock(d)).toBeNull()
  })
  it('starts at the version on screen when it is free, else the latest free one', () => {
    const d = sentV3()
    expect(firstPick([d], 'a', 0)).toEqual([{ docId: 'a', v: 1, latest: false }])
    // the version on screen is the one out: the latest free one, following the latest
    expect(firstPick([d], 'a', 2)).toEqual([{ docId: 'a', v: 2, latest: true }])
    // a pick of the version now out falls back to the latest free one
    expect(pickedVersion(d, { v: 3 })).toBe(2)
  })
  it('offers nothing once every version is locked, and says why', () => {
    const d = sentV3()
    d.versions = d.versions.map((v) => ({ ...v, locked: true }))
    expect(isSendable(d)).toBe(false)
    expect(sendMenuBlock(d)).toBe('It is out for signature already.')
  })
  it('falls back to every version locked under a document lock with no per-version reading', () => {
    const d = { ...doc('a', 2), locked: true }
    expect(sendableVersions(d)).toEqual([])
    expect(isSendable(d)).toBe(false)
  })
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
  it('starts at the latest version, a comparison included, by its stored number', () => {
    const d = doc('a', 3)
    d.versions[0].n = 1
    d.versions[1].n = 4
    d.versions[2] = { ...d.versions[2], n: 5, cmp: {} }
    expect(sendableVersion(d)).toBe(5)
    expect(firstPick([d], 'a')).toEqual([{ docId: 'a', v: 5, latest: true }])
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
    // stored numbers, not places, are what is offered and sent
    const n = doc('n', 2)
    n.versions[0].n = 2
    n.versions[1].n = 5
    expect(sendableVersions(n)).toEqual([5, 2])
    expect(pickedVersion(n, { v: 2 })).toBe(2)
    expect(pickedVersion(n, { v: 1 })).toBe(5)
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

describe('a signer, as Change signer takes one', () => {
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
})

describe('what the PM ruled on 3 Nov (LB-286)', () => {
  // legal-request.r.a-send-starts-two-places-on-any-open-request (S-14)
  it('a send starts on any open request, never on a draft, a done or a cancelled one', () => {
    for (const s of ['new', 'drafting', 'negotiation', 'waiting', 'signature']) expect(canSendOn(s)).toBe(true)
    for (const s of ['draft', 'done', 'cancelled', undefined]) expect(canSendOn(s)).toBe(false)
  })

  // legal-request.r.the-send-dialog-locks-our-side-except-for-the-assignee + S-01 (picked from members)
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

describe('LB-616: the dialog picks the documents and opens a DocuSign draft', () => {
  it('needs a document and a way to send, and nothing about signers', () => {
    expect(draftBlock({ docs: [{ docId: 'a', v: 1 }], connected: true })).toBeNull()
    expect(draftBlock({ docs: [], connected: true })).toBe('Add a document to send')
    expect(draftBlock({ docs: [{ docId: 'a', v: 1 }], connected: false })).toBe('Sending for signature is not connected in this app yet.')
  })
  it('counts the documents on the button', () => {
    expect(draftLabel(1)).toBe('Open in DocuSign')
    expect(draftLabel(3)).toBe('Open 3 in DocuSign')
  })
})

describe("DocuSign's send page returning to the request (LB-620)", () => {
  it('reads DocuSign for a send only, whatever the case DocuSign writes it in', () => {
    expect(docusignReturn('Send')).toMatchObject({ read: true, reopen: false })
    expect(docusignReturn('send')?.read).toBe(true)
  })

  it('reads nothing for a save, a cancel, a closed session or an error, and offers to open it again', () => {
    for (const e of ['Save', 'Cancel', 'SessionEnd', 'Error', 'TTL']) expect(docusignReturn(e)).toMatchObject({ read: false, reopen: true })
    expect(docusignReturn('Save')?.said).toBe('Saved in DocuSign as a draft. Send it there, or open it again.')
  })

  it('does nothing when the address carries no event', () => {
    expect(docusignReturn('')).toBeNull()
    expect(docusignReturn('  ')).toBeNull()
  })
})

describe('readAgainDelay (LB-839): when a DocuSign change message makes the page read', () => {
  it('waits 1.5 seconds of quiet, so two changes a second apart make one read', () => {
    expect(readAgainDelay(0, 0)).toBe(1500)
    expect(readAgainDelay(0, 1000)).toBe(1500)
  })

  it('never reads later than 3 seconds after the first message, however many follow', () => {
    expect(readAgainDelay(0, 2000)).toBe(1000)
    expect(readAgainDelay(0, 2900)).toBe(100)
    expect(readAgainDelay(0, 3500)).toBe(0)
  })
})
