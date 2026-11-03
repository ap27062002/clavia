import { describe, expect, it } from 'vitest'
import { documentsState, sentAnswer } from './requesterAnswers'

// rule-differs:screen.requester-portal.not-ok-answer (LB-344)
describe('the Documents section of the requester view', () => {
  it('says the read failed when it was refused or failed, never "No documents yet"', () => {
    expect(documentsState({ data: undefined, error: new Error('Refused: not yours') })).toBe('failed')
    expect(documentsState({ data: [], error: new Error('network') })).toBe('failed')
  })
  it('lists the documents a read brought back', () => {
    expect(documentsState({ data: [{ id: 'd1' }], error: undefined })).toBe('list')
  })
  it('is empty only when the read answered with no documents', () => {
    expect(documentsState({ data: [], error: undefined })).toBe('empty')
  })
  it('is loading, not empty, while the read has not answered', () => {
    expect(documentsState({ data: undefined, error: undefined })).toBe('loading')
  })
})

describe('Send Answer', () => {
  it('is a success only when Add Note says ok: true', () => {
    const ok = { ok: true }
    expect(sentAnswer(ok)).toBe(ok)
  })
  it('is not a success when the answer has no status', () => {
    expect(() => sentAnswer({})).toThrow('Your answer could not be sent.')
    expect(() => sentAnswer(undefined)).toThrow('Your answer could not be sent.')
  })
  it('carries the refusal reason of ok: false', () => {
    expect(() => sentAnswer({ ok: false, error: 'This request is closed' })).toThrow('This request is closed')
  })
})
