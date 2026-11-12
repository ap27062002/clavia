import { afterEach, describe, expect, it, vi } from 'vitest'
import { EnvelopeAlreadyOut, envelopeParameters, handoffParameters, openDocuSign, prepareUrlOf, sendFailure, sendParameters, type SendForSignatureInput } from './signing'

const send = (over: Partial<SendForSignatureInput> = {}): SendForSignatureInput => ({
  requestId: 'e_r',
  provider: 'docusign',
  documents: [],
  signers: [],
  levels: [{ side: 'them', rule: 'all' }],
  order: 'parallel',
  ...over,
})

describe('what a send hands its automation', () => {
  it('carries no note to signers: the Send dialog has none (LB-500)', () => {
    expect(sendParameters(send())).not.toHaveProperty('note')
  })
  it('DocuSign takes no provider or order; Clavia e-sign does', () => {
    expect(sendParameters(send())).not.toHaveProperty('provider')
    expect(sendParameters(send({ provider: 'clavia' }))).toMatchObject({ provider: 'clavia', order: 'parallel' })
  })
})

describe('what an envelope action sends (S-21, S-26)', () => {
  it('Change signer names the row and the new person', () => {
    const to = { name: 'Ann Lee', email: 'ann@example.com', title: 'CFO' }
    expect(envelopeParameters({ op: 'change_signer', requestId: 'e_r', envelopeId: 'env_1', signer: 2, to })).toEqual({
      requestId: 'e_r',
      op: 'change_signer',
      envelopeId: 'env_1',
      signer: 2,
      to,
    })
  })
  it('Void carries its reason; Remind nothing more', () => {
    expect(envelopeParameters({ op: 'void', requestId: 'e_r', envelopeId: 'env_1', reason: 'terms changed' }).reason).toBe('terms changed')
    expect(envelopeParameters({ op: 'remind', requestId: 'e_r', envelopeId: 'env_1' })).toEqual({ requestId: 'e_r', op: 'remind', envelopeId: 'env_1' })
  })
})

// LB-559: DocuSign can send the envelope and Signing then refuse it. Try again would send a second.
describe('sendFailure', () => {
  it('marks a send whose envelope already went out', () => {
    const e = sendFailure({ ok: false, error: 'DocuSign sent envelope E1, but Signing refused it.', docusignEnvelopeId: 'E1' })
    expect(e).toBeInstanceOf(EnvelopeAlreadyOut)
    expect(e.message).toContain('E1')
  })
  it('leaves any other failure a plain error, with the default words when it says none', () => {
    const e = sendFailure({ ok: false })
    expect(e).not.toBeInstanceOf(EnvelopeAlreadyOut)
    expect(e.message).toBe('It could not be sent for signature.')
  })
})

describe('LB-616: the handoff to DocuSign', () => {
  it('hands over the documents alone: no signer, no level, no order', () => {
    const docs = [{ documentId: 'd1', v: 3 }]
    expect(handoffParameters({ requestId: 'e_r', documents: docs })).toEqual({ requestId: 'e_r', op: 'handoff', documents: docs })
  })
  it("opens only an https page on DocuSign's own web app", () => {
    const page = 'https://apps-d.docusign.com/send/prepare/9d19711f-56e5-8af7-8134-d140eead0efa?isNew=true'
    expect(prepareUrlOf({ ok: true, prepareUrl: ` ${page} ` })).toBe(page)
    expect(prepareUrlOf({ ok: true, prepareUrl: 'https://apps.docusign.com/send/prepare/x?isNew=true' })).toBe('https://apps.docusign.com/send/prepare/x?isNew=true')
    expect(prepareUrlOf({ ok: true })).toBeNull()
    expect(prepareUrlOf({ ok: true, prepareUrl: 'http://apps.docusign.com/send/prepare/x' })).toBeNull()
    expect(prepareUrlOf({ ok: true, prepareUrl: 'https://docusign.com.evil.example/x' })).toBeNull()
    expect(prepareUrlOf({ ok: true, prepareUrl: 'javascript:alert(1)' })).toBeNull()
  })
})

describe('openDocuSign (LB-616): DocuSign opens only once the draft exists', () => {
  afterEach(() => vi.unstubAllGlobals())
  const url = 'https://apps.docusign.com/send/prepare/abc?isNew=true'

  it('opens the draft in a new tab and gives it no handle back to the page', () => {
    const tab = { opener: {} as unknown }
    const open = vi.fn(() => tab)
    vi.stubGlobal('window', { open })
    expect(openDocuSign(url)).toBe(true)
    expect(open).toHaveBeenCalledWith(url, '_blank')
    expect(tab.opener).toBeNull()
  })

  it('answers false when the browser refuses the tab, so the toast offers the link', () => {
    vi.stubGlobal('window', { open: vi.fn(() => null) })
    expect(openDocuSign(url)).toBe(false)
  })
})
