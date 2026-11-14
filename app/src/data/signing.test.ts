import { afterEach, describe, expect, it, vi } from 'vitest'
import { EnvelopeAlreadyOut, envelopeParameters, handoffParameters, openDocuSignTab, prepareUrlOf, sendFailure, sendParameters, type SendForSignatureInput } from './signing'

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

describe('openDocuSignTab (LB-620): DocuSign opens in a tab opened at the click', () => {
  afterEach(() => vi.unstubAllGlobals())
  const url = 'https://account-d.docusign.com/managed_token/v1/redeem?x=1'
  const blankTab = () => ({ opener: {} as unknown, closed: false, close: vi.fn(), location: { href: '' }, document: { title: '', body: { style: { cssText: '' }, textContent: '' } } })

  it('opens a tab at once that says DocuSign is being prepared, with no handle back', () => {
    const tab = blankTab()
    const open = vi.fn(() => tab)
    vi.stubGlobal('window', { open })
    openDocuSignTab()
    expect(open).toHaveBeenCalledWith('', '_blank')
    expect(tab.opener).toBeNull()
    expect(tab.document.body.textContent).toBe('Preparing DocuSign…')
  })

  it('points that tab at the send page once the link comes', () => {
    const tab = blankTab()
    vi.stubGlobal('window', { open: vi.fn(() => tab) })
    expect(openDocuSignTab().go(url)).toBe(true)
    expect(tab.location.href).toBe(url)
  })

  it('closes the tab when the handoff fails', () => {
    const tab = blankTab()
    vi.stubGlobal('window', { open: vi.fn(() => tab) })
    openDocuSignTab().close()
    expect(tab.close).toHaveBeenCalled()
  })

  it('answers false when the browser refused the tab or it was closed, so the link is offered instead', () => {
    vi.stubGlobal('window', { open: vi.fn(() => null) })
    expect(openDocuSignTab().go(url)).toBe(false)
    const tab = { ...blankTab(), closed: true }
    vi.stubGlobal('window', { open: vi.fn(() => tab) })
    expect(openDocuSignTab().go(url)).toBe(false)
  })
})
