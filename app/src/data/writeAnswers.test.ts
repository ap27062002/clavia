// LB-342: an answer from Add Note or Add Document with no status is not a success
// (rule-differs:screen.request-page.not-ok-answer).
import { describe, expect, it } from 'vitest'
import { notOk } from './intakeActions'

describe('notOk', () => {
  it('takes only ok: true as success', () => {
    expect(notOk({ ok: true })).toBe(false)
  })
  it('takes a refusal as not ok', () => {
    expect(notOk({ ok: false })).toBe(true)
  })
  it('takes an answer with no status as not ok, never as Posted', () => {
    expect(notOk({})).toBe(true)
    expect(notOk({ ok: undefined })).toBe(true)
    expect(notOk({ ok: 'true' })).toBe(true)
  })
})
