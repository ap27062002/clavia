import { describe, expect, it } from 'vitest'
import { envelopeParameters, NOTE_MAX, sendParameters, type SendForSignatureInput } from './signing'

const send = (over: Partial<SendForSignatureInput> = {}): SendForSignatureInput => ({
  requestId: 'e_r',
  provider: 'docusign',
  documents: [],
  signers: [],
  levels: [{ side: 'them', rule: 'all' }],
  order: 'parallel',
  ...over,
})

describe('the note to signers (S-41)', () => {
  it('goes trimmed, and is left out when blank', () => {
    expect(sendParameters(send({ note: '  Please sign by Friday.  ' })).note).toBe('Please sign by Friday.')
    expect(sendParameters(send({ note: '   ' }))).not.toHaveProperty('note')
    expect(sendParameters(send())).not.toHaveProperty('note')
  })
  it('is cut at what DocuSign carries', () => {
    expect(sendParameters(send({ note: 'x'.repeat(NOTE_MAX + 5) })).note).toHaveLength(NOTE_MAX)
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
