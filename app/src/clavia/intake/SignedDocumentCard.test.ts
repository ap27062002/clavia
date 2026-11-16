import { describe, expect, it } from 'vitest'
import type { LegalEnvelope } from '@/data/intakeRecords'
import type { Filing } from '@/data/repositoryFiling'
import { filedSentence, filingSteps, signedCardState, signedDraftLine, signedSentence, signingServiceName } from './SignedDocumentCard'

// LB-862 (legal-document.r.a-signed-document-shows-a-card-not-a-preview): the card's sentence —
// who, through what, when. Where the final copy now lives is the filed card's (signedCardState, below).
describe('signingServiceName', () => {
  it('names the three services the design gives', () => {
    expect(signingServiceName('docusign')).toBe('DocuSign')
    expect(signingServiceName('clavia')).toBe('Clavia e-sign')
    expect(signingServiceName('adobe')).toBe('Adobe Acrobat Sign')
  })
  it('falls back for a provider the design does not name, or none', () => {
    expect(signingServiceName('other')).toBe('the signing service')
    expect(signingServiceName(undefined)).toBe('the signing service')
  })
})

describe('signedSentence', () => {
  it('says who signed it, through what, and when it ended', () => {
    const e: LegalEnvelope = { provider: 'docusign', ended: new Date('2026-11-15T14:12:00+05:30').getTime() }
    expect(signedSentence(e)).toBe('Signed by everyone through DocuSign on 15 Nov.')
  })
  it('falls back to the latest signer’s own time with no envelope-level `ended`', () => {
    const e: LegalEnvelope = { provider: 'docusign', signers: [{ state: 'signed', at: new Date('2026-11-15T13:48:00+05:30').getTime() }, { state: 'signed', at: new Date('2026-11-15T14:12:00+05:30').getTime() }] }
    expect(signedSentence(e)).toBe('Signed by everyone through DocuSign on 15 Nov.')
  })
  it('says the service alone with no date to read anywhere', () => {
    expect(signedSentence({ provider: 'docusign' })).toBe('Signed by everyone through DocuSign.')
    expect(signedSentence(undefined)).toBe('Signed by everyone through the signing service.')
  })
})

// LB-862, the filed / filing / not filed half ("should open that in repository", Apoorva Ankit):
// the card's state is this document's own filing, from Legal Repository | Filing.
describe('signedCardState', () => {
  const f = (over: Partial<Filing>): Filing => ({ requestDocumentId: 'd1', state: 'added', step: '', reason: '', repositoryDocumentId: '', documentName: '', ...over })
  const read = (...filings: Filing[]) => ({ data: { filings }, forbidden: false })

  it('added, with its record: filed, naming where and opening it', () => {
    expect(signedCardState(read(f({ repositoryDocumentId: 'e_r1', documentName: 'Mutual NDA' })), 'd1')).toEqual({ k: 'filed', repositoryDocumentId: 'e_r1', documentName: 'Mutual NDA' })
  })
  it('added with no record to open: the plain card', () => {
    expect(signedCardState(read(f({})), 'd1')).toEqual({ k: 'plain' })
  })
  it('in process: filing, on its step', () => {
    expect(signedCardState(read(f({ state: 'in-process', step: 'checking-duplicates' })), 'd1')).toEqual({ k: 'filing', at: 2 })
  })
  it('not added or gone: not filed, with the reason in plain words', () => {
    expect(signedCardState(read(f({ state: 'not-added', reason: 'not-signed' })), 'd1')).toEqual({ k: 'not-filed', reason: 'Not signed by all parties' })
    expect(signedCardState(read(f({ state: 'gone' })), 'd1')).toEqual({ k: 'not-filed', reason: 'It is no longer in the Repository' })
  })
  it('no filing, another document’s filing only, a refusal, a failed read or nothing read: the plain card', () => {
    expect(signedCardState(read(), 'd1')).toEqual({ k: 'plain' })
    expect(signedCardState(read(f({ requestDocumentId: 'd2', repositoryDocumentId: 'e_r2' })), 'd1')).toEqual({ k: 'plain' })
    expect(signedCardState({ forbidden: true, error: 'Only the legal team can use the Repository.' }, 'd1')).toEqual({ k: 'plain' })
    expect(signedCardState({ forbidden: false, error: 'Could not be read.' }, 'd1')).toEqual({ k: 'plain' })
    expect(signedCardState(undefined, 'd1')).toEqual({ k: 'plain' })
  })
  it('picks this document’s filing among the envelope’s', () => {
    const r = read(f({ requestDocumentId: 'd2', state: 'not-added', reason: 'unreadable' }), f({ repositoryDocumentId: 'e_r1', documentName: 'NDA' }))
    expect(signedCardState(r, 'd1').k).toBe('filed')
    expect(signedCardState(r, 'd2')).toEqual({ k: 'not-filed', reason: 'Could not be read' })
  })
})

// LB-862 review: the PM keeps the design's own words (SignedDocumentState.html).
describe('the design’s words', () => {
  const e: LegalEnvelope = { id: 'env_1', state: 'signed', provider: 'docusign', ended: new Date('2026-11-15T14:12:00+05:30').getTime(), signers: [] }
  it('filed: the final copy is in the Repository, filed under the request’s counterparty; with none, the sentence ends there', () => {
    expect(filedSentence(e, 'Northwind Ltd')).toBe('Signed by everyone through DocuSign on 15 Nov. The final copy is in the Repository, filed under Northwind Ltd.')
    expect(filedSentence(e, null)).toBe('Signed by everyone through DocuSign on 15 Nov. The final copy is in the Repository.')
    expect(filedSentence(e, '  ')).toBe('Signed by everyone through DocuSign on 15 Nov. The final copy is in the Repository.')
  })
  it('filing: the design’s four steps, the signatures counted and the request named', () => {
    expect(filingSteps(2, 'RQ-1644')).toEqual([
      { label: 'Received the signed copy', meta: '2 signatures' },
      { label: 'Checking every signature' },
      { label: 'Filing it in the Repository' },
      { label: 'Linking it to RQ-1644' },
    ])
    expect(filingSteps(1)[0].meta).toBe('1 signature')
    expect(filingSteps(0)[0].meta).toBeUndefined()
    expect(filingSteps(0)[3].label).toBe('Linking it to the request')
  })
  it('a draft: not the signed version, and where the signed copy is once it is filed', () => {
    expect(signedDraftLine(1, false)).toBe('This is draft v1, not the signed version.')
    expect(signedDraftLine(2, true)).toBe('This is draft v2, not the signed version. The signed copy is in the Repository.')
  })
})
