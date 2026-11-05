import { describe, expect, it } from 'vitest'
import { envelopeParameters, sendParameters, type SendForSignatureInput } from './signing'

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
