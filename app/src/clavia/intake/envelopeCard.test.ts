import { describe, expect, it } from 'vitest'
import type { IntakeDocument } from '@/clavia/data/intake'
import type { LegalEnvelope } from '@/data/intakeRecords'
import { bounceLines, canChangeSigner, changeSignerBlock, docSigning, docSigningMenu, editedLine, endedLine, envelopeActions, envelopeChip, envelopeForDoc, envelopeState, envelopesACancelVoids, envelopesNewestFirst, liveEnvelopes, readyToComplete, remindableEnvelopeFor, requesterSigning, signedVersion, signerRow, voidBlock } from './envelopeCard'

const NOW = Date.UTC(2026, 10, 4, 12)
const env = (over: Partial<LegalEnvelope> = {}): LegalEnvelope => ({
  id: 'env_1',
  state: 'out',
  sent: Date.UTC(2026, 10, 2, 9),
  provider: 'docusign',
  docs: [{ documentId: 'd1', v: 2 }],
  signers: [
    { who: 'Laura Chen', email: 'laura@acme.com', side: 'them', level: 0, state: 'sent' },
    { who: 'Mei Tan', email: 'mei@us.com', side: 'us', level: 1, state: 'sent' },
  ],
  ...over,
})
const doc = (signing?: string, cmp = false): Pick<IntakeDocument, 'signing' | 'versions'> => ({
  signing,
  versions: [{ name: 'v1', by: 'Clavia', when: '', ...(cmp ? { cmp: {} } : {}) }],
})

describe('where an envelope stands (spec §10.4)', () => {
  it('out until someone signs, then partial with a count', () => {
    expect(envelopeState(env())).toBe('out')
    expect(envelopeChip(env()).label).toBe('Out for signature')
    const one = env({ signers: [{ who: 'Laura Chen', side: 'them', state: 'signed' }, { who: 'Mei Tan', side: 'us', state: 'sent' }] })
    expect(envelopeState(one)).toBe('partial')
    expect(envelopeChip(one).label).toBe('Out for signature, 1 of 2 signed')
  })
  it('signed, declined, voided and expired read as themselves', () => {
    expect(envelopeChip(env({ state: 'signed' })).label).toBe('Signed')
    expect(envelopeChip(env({ state: 'declined' })).label).toBe('Declined')
    expect(envelopeChip(env({ state: 'voided' })).label).toBe('Voided')
    expect(envelopeChip(env({ state: 'expired' })).label).toBe('Expired')
  })
})

describe('a row per signer', () => {
  it('says the side, never an order, and where they stand', () => {
    const e = env()
    expect(signerRow(e, e.signers![0], 0, 'Acme Corp', NOW)).toMatchObject({ role: 'For Acme Corp', who: 'Laura Chen', status: 'Sent 2 Nov', tone: 'wait' })
    expect(signerRow(e, e.signers![1], 1, 'Acme Corp', NOW).role).toBe('For us')
  })
  it('opened, reminded and signed come from what DocuSign and the run kept', () => {
    const e = env()
    expect(signerRow(e, { ...e.signers![0], openedAt: Date.UTC(2026, 10, 3, 8) }, 0, 'Acme', NOW).status).toBe('Opened 3 Nov')
    expect(signerRow(e, { ...e.signers![0], openedAt: 1, reminded: NOW }, 0, 'Acme', NOW).status).toBe('Reminded today')
    expect(signerRow(e, { ...e.signers![0], state: 'signed', at: Date.UTC(2026, 10, 3, 8) }, 0, 'Acme', NOW)).toMatchObject({ status: 'Signed 3 Nov', tone: 'done' })
  })
  it('a bounced email reads as bounced and gets its own line naming the address (S-41)', () => {
    const e = env({ signers: [{ who: 'Laura Chen', email: 'laura@acemcorp.com', side: 'them', state: 'sent', bounced: true }, { who: 'Mei Tan', side: 'us', state: 'sent' }] })
    expect(signerRow(e, e.signers![0], 0, 'Acme', NOW)).toMatchObject({ status: 'Email bounced', bounced: true })
    expect(bounceLines(e)).toEqual([{ i: 0, line: 'The email to laura@acemcorp.com bounced, so Laura Chen cannot sign yet.' }])
    expect(signerRow(e, e.signers![1], 1, 'Acme', NOW).bounced).toBe(false)
    expect(bounceLines(env({ ...e, state: 'voided' }))).toEqual([])
  })
})

describe('when an envelope ends', () => {
  it('a decline carries its reason and says the documents unlocked', () => {
    const e = env({ state: 'declined', reason: 'liability cap too low', signers: [{ who: 'Laura Chen', side: 'them', state: 'declined' }] })
    expect(endedLine(e)).toBe('Laura Chen declined to sign. “liability cap too low” The documents are unlocked, so a new version can be made and sent again.')
  })
  it('a void carries its reason; an expiry says send it again', () => {
    expect(endedLine(env({ state: 'voided', reason: 'Request cancelled' }))).toBe('Voided. “Request cancelled” The documents are unlocked.')
    expect(endedLine(env({ state: 'expired' }))).toMatch(/Send it again/)
    expect(endedLine(env())).toBeNull()
  })
})

describe('an envelope changed inside DocuSign (S-27)', () => {
  it('is flagged while it is out, and not once it has ended', () => {
    const docusign = { envelopeId: 'ds1', editedAt: NOW }
    expect(editedLine(env({ docusign }))).toMatch(/changed inside DocuSign/)
    expect(editedLine(env())).toBeNull()
    expect(editedLine(env({ docusign, state: 'voided' }))).toBeNull()
  })
  it('says the sync cancels it soon, or, once that void failed, asks a person to void it', () => {
    expect(editedLine(env({ docusign: { envelopeId: 'ds1', editedAt: NOW } }))).toBe(
      'This envelope was changed inside DocuSign. Clavia cancels it at its next check, within about 15 minutes. Then send it again.',
    )
    expect(editedLine(env({ docusign: { envelopeId: 'ds1', editedAt: NOW, voidTriedAt: NOW } }))).toBe(
      'This envelope was changed inside DocuSign, and Clavia could not cancel it there. Void it and send it again.',
    )
  })
})

describe('Change signer (S-21, S-26)', () => {
  it('is offered to the assignee or a legal admin, for someone still to sign on an envelope out', () => {
    const e = env()
    expect(canChangeSigner(e, e.signers![0], true)).toBe(true)
    expect(canChangeSigner(e, e.signers![0], false)).toBe(false)
    for (const state of ['signed', 'declined', 'skipped']) expect(canChangeSigner(e, { ...e.signers![0], state }, true)).toBe(false)
    for (const state of ['signed', 'voided', 'declined', 'expired']) expect(canChangeSigner(env({ state }), e.signers![0], true)).toBe(false)
  })
  it('needs a name of 100 characters at most and a good email, and someone new', () => {
    expect(changeSignerBlock({ name: '', email: 'a@b.com' })).toBe('Add a name')
    expect(changeSignerBlock({ name: 'Ann', email: 'nope' })).toBe('That email address does not look right')
    expect(changeSignerBlock({ name: 'x'.repeat(101), email: 'a@b.com' })).toBe('A name of 100 characters at most')
    expect(changeSignerBlock({ name: 'Laura Chen', email: 'LAURA@acme.com ' }, env().signers![0])).toBe('That is who signs already')
    expect(changeSignerBlock({ name: 'Laura Chen', email: 'laura.chen@acme.com' }, env().signers![0])).toBeNull()
  })
})

describe('who may do what (S-15) and what each state offers', () => {
  it('a live envelope offers Remind and Void to the assignee or a legal admin only', () => {
    expect(envelopeActions(env(), true)).toEqual({ remind: true, void: true, sendAgain: false })
    expect(envelopeActions(env(), false)).toEqual({ remind: false, void: false, sendAgain: false })
  })
  it('an expired one offers Send again, and a signed, declined or voided one nothing', () => {
    expect(envelopeActions(env({ state: 'expired' }), true)).toEqual({ remind: false, void: false, sendAgain: true })
    for (const state of ['signed', 'declined', 'voided']) expect(envelopeActions(env({ state }), true)).toEqual({ remind: false, void: false, sendAgain: false })
  })
  it('Void needs a reason (S-22)', () => {
    expect(voidBlock('  ')).toBe('Write a reason. The signers are sent it.')
    expect(voidBlock('terms changed')).toBeNull()
  })
})

describe('the request as a whole', () => {
  it('newest envelope first; only the ones out are live, which a cancel voids', () => {
    const a = env({ id: 'a', sent: 1, state: 'voided' })
    const b = env({ id: 'b', sent: 2 })
    expect(envelopesNewestFirst([a, b]).map((e) => e.id)).toEqual(['b', 'a'])
    expect(liveEnvelopes([a, b, env({ id: 'c', state: 'expired' })]).map((e) => e.id)).toEqual(['b'])
    // a cancel also voids an expired one, as Update Field does, so it asks first over it too
    expect(envelopesACancelVoids([a, b, env({ id: 'c', state: 'expired' })]).map((e) => e.id)).toEqual(['b', 'c'])
  })
  it('everything signed prompts completion; Done is never reached by itself (S-30)', () => {
    expect(readyToComplete('signature', [doc('signed'), doc('signed')])).toBe(true)
    expect(readyToComplete('signature', [doc('signed'), doc('out')])).toBe(false)
    expect(readyToComplete('signature', [doc('signed'), doc(undefined, true)])).toBe(true)
    expect(readyToComplete('signature', [])).toBe(false)
    expect(readyToComplete('done', [doc('signed')])).toBe(false)
    expect(readyToComplete('cancelled', [doc('signed')])).toBe(false)
  })
  it('a signed document opens on its newest version, the signed PDF with its certificate', () => {
    const d = { signing: 'signed', versions: [{ name: 'v1' }, { name: 'Signed in DocuSign', certificate: 'https://x/cert.pdf' }] }
    expect(signedVersion(d)?.certificate).toBe('https://x/cert.pdf')
    expect(signedVersion({ signing: 'out', versions: [{ name: 'v1' }] })).toBeNull()
  })
})

describe('the requester sees chips and a line, never the rows (S-26)', () => {
  it('out: who it waits on, signed people left out', () => {
    const e = env({ signers: [{ who: 'Laura Chen', side: 'them', state: 'signed' }, { who: 'Mei Tan', side: 'us', state: 'sent' }, { who: 'Sam Lee', side: 'us', state: 'sent' }] })
    expect(requesterSigning('signature', [e])).toEqual({ chip: 'Out for signature', line: 'Waiting on Mei Tan and Sam Lee to sign.' })
  })
  it('signed once everyone has; nothing before anything is sent, or once voided', () => {
    expect(requesterSigning('signature', [env({ state: 'signed' })])).toEqual({ chip: 'Signed', line: 'Everyone has signed.' })
    expect(requesterSigning('negotiation', [])).toBeNull()
    expect(requesterSigning('negotiation', [env({ state: 'voided' })])).toBeNull()
  })
})

describe("the document ⋯ menu's Remind signers (LB-521)", () => {
  it('offers the envelope carrying the document while it is out or part signed, to the assignee or a legal admin', () => {
    expect(remindableEnvelopeFor([env()], 'd1', true)?.id).toBe('env_1')
    const part = env({ signers: [{ who: 'Laura Chen', side: 'them', state: 'signed' }, { who: 'Mei Tan', side: 'us', state: 'sent' }] })
    expect(remindableEnvelopeFor([part], 'd1', true)?.id).toBe('env_1')
    expect(remindableEnvelopeFor([env()], 'd1', false)).toBeUndefined()
  })
  it('offers nothing for another document, an ended envelope, or none at all', () => {
    expect(remindableEnvelopeFor([env()], 'd2', true)).toBeUndefined()
    for (const state of ['signed', 'declined', 'voided', 'expired']) expect(remindableEnvelopeFor([env({ state })], 'd1', true)).toBeUndefined()
    expect(remindableEnvelopeFor(undefined, 'd1', true)).toBeUndefined()
  })
  it('takes the newest live envelope when an older one carried the same document', () => {
    const old = env({ id: 'env_0', state: 'voided', sent: Date.UTC(2026, 10, 1) })
    expect(remindableEnvelopeFor([old, env()], 'd1', true)?.id).toBe('env_1')
  })
})

describe('a document row carries its signing (LB-540)', () => {
  it('speaks for the newest envelope carrying the document, in any state', () => {
    const old = env({ id: 'env_0', sent: Date.UTC(2026, 9, 1), state: 'voided' })
    expect(envelopeForDoc([old, env()], 'd1')?.id).toBe('env_1')
    expect(envelopeForDoc([old], 'd1')?.id).toBe('env_0')
    expect(envelopeForDoc([env()], 'd2')).toBeUndefined()
    expect(envelopeForDoc(undefined, 'd1')).toBeUndefined()
  })
  it('the chip reads Out for signature, n of m signed, Signed or Expired, and lists each signer', () => {
    const one = env({ signers: [{ who: 'Laura Chen', email: 'laura@acme.com', side: 'them', state: 'signed', at: Date.UTC(2026, 10, 3, 9) }, { who: 'Mei Tan', side: 'us', state: 'sent' }] })
    const s = docSigning([one], 'd1', 'Acme Corp', true, NOW)!
    expect(s.chip).toEqual({ label: 'Out for signature, 1 of 2 signed', tone: 'wait' })
    expect(s.signers).toEqual(['Laura Chen (laura@acme.com), for Acme Corp: Signed 3 Nov', 'Mei Tan, for us: Sent 2 Nov'])
    expect(s.warnings).toEqual([])
    expect(docSigning([env()], 'd1', 'Acme Corp', true, NOW)!.chip?.label).toBe('Out for signature')
    expect(docSigning([env({ state: 'signed' })], 'd1', 'Acme Corp', true, NOW)!.chip).toEqual({ label: 'Signed', tone: 'done' })
    const expired = docSigning([env({ state: 'expired' })], 'd1', 'Acme Corp', true, NOW)!
    expect(expired.chip).toEqual({ label: 'Expired', tone: 'stop' })
    expect(expired.warnings.map((w) => w.line)).toEqual(['The signing link expired before everyone signed. Send it again to restart it.'])
  })
  it('nothing for a document no envelope carries, or whose newest envelope is voided', () => {
    expect(docSigning([env()], 'd2', 'Acme Corp', true, NOW)).toBeNull()
    expect(docSigning([env({ state: 'voided' })], 'd1', 'Acme Corp', true, NOW)).toBeNull()
  })
  it('a decline shows its line and no chip', () => {
    const s = docSigning([env({ state: 'declined', reason: 'wrong entity', signers: [{ who: 'Laura Chen', side: 'them', state: 'declined' }] })], 'd1', 'Acme Corp', true, NOW)!
    expect(s.chip).toBeNull()
    expect(s.warnings[0].line).toContain('Laura Chen declined to sign. “wrong entity”')
  })
  it('a bounce warns on the row, with Change signer only for those who may', () => {
    const bounced = env({ signers: [{ who: 'Laura Chen', email: 'laura@acme.con', side: 'them', state: 'sent', bounced: true }, { who: 'Mei Tan', side: 'us', state: 'sent' }] })
    expect(docSigning([bounced], 'd1', 'Acme Corp', true, NOW)!.warnings).toEqual([{ line: 'The email to laura@acme.con bounced, so Laura Chen cannot sign yet.', changeSigner: 0 }])
    expect(docSigning([bounced], 'd1', 'Acme Corp', false, NOW)!.warnings).toEqual([{ line: 'The email to laura@acme.con bounced, so Laura Chen cannot sign yet.' }])
  })
  it('an envelope changed inside DocuSign warns on the row', () => {
    const s = docSigning([env({ docusign: { editedAt: NOW } })], 'd1', 'Acme Corp', true, NOW)!
    expect(s.warnings.map((w) => w.line)).toEqual(['This envelope was changed inside DocuSign. Clavia cancels it at its next check, within about 15 minutes. Then send it again.'])
  })
})

describe("a document's ⋯ menu offers the rest of the Signatures tab (LB-540)", () => {
  const d = (signing?: string, certificate?: string) => ({ id: 'd1', signing, versions: [{}, { certificate }] })
  it('out: Change signer… for everyone not signed, and Void; no Send again, no certificate', () => {
    const one = env({ signers: [{ who: 'Laura Chen', side: 'them', state: 'signed' }, { who: 'Mei Tan', side: 'us', state: 'sent' }] })
    const m = docSigningMenu([one], d('out'), true)!
    expect(m.envelope.id).toBe('env_1')
    expect(m.changeSigners).toEqual([1])
    expect(m.void).toBe(true)
    expect(m.sendAgain).toBe(false)
    expect(m.certificate).toBeNull()
    expect(docSigningMenu([env()], d('out'), true)!.changeSigners).toEqual([0, 1])
  })
  it('nobody but the assignee or a legal admin changes, voids or sends again', () => {
    for (const state of ['out', 'expired']) {
      const m = docSigningMenu([env({ state })], d(state), false)!
      expect(m.changeSigners).toEqual([])
      expect(m.void).toBe(false)
      expect(m.sendAgain).toBe(false)
    }
  })
  it('expired: Send again only', () => {
    const m = docSigningMenu([env({ state: 'expired' })], d('expired'), true)!
    expect(m).toMatchObject({ changeSigners: [], void: false, sendAgain: true, certificate: null })
  })
  it('signed: Download certificate for anyone, off when none was kept', () => {
    expect(docSigningMenu([env({ state: 'signed' })], d('signed', 'https://x/cert.pdf'), false)!.certificate).toEqual({ url: 'https://x/cert.pdf' })
    expect(docSigningMenu([env({ state: 'signed' })], d('signed'), false)!.certificate).toEqual({ url: null })
    expect(docSigningMenu([env({ state: 'signed' })], d('signed'), true)).toMatchObject({ changeSigners: [], void: false, sendAgain: false })
  })
  it('declined or voided: nothing; no envelope: no menu', () => {
    for (const state of ['declined', 'voided']) expect(docSigningMenu([env({ state })], d(state), true)).toMatchObject({ changeSigners: [], void: false, sendAgain: false, certificate: null })
    expect(docSigningMenu([env()], { id: 'd2', versions: [] }, true)).toBeNull()
  })
})
