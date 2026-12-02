import { describe, expect, it } from 'vitest'
import { CANCELLED_LINE, isCancelledRequest } from './cancelledRequest'
import { adaptRequest } from '@/data/intakeRecords'

describe('isCancelledRequest — a cancelled request shows one line, not the tracker (LB-1348)', () => {
  it('reads a Cancelled request off the stored status', () => {
    expect(isCancelledRequest({ status: 'cancelled' })).toBe(true)
  })
  it('is not true of any other status, and of no request at all', () => {
    for (const status of ['new', 'drafting', 'negotiation', 'waiting', 'signature', 'done', 'draft']) {
      expect(isCancelledRequest({ status })).toBe(false)
    }
    expect(isCancelledRequest({})).toBe(false)
    expect(isCancelledRequest(undefined)).toBe(false)
    expect(isCancelledRequest(null)).toBe(false)
  })
  it('reads the status off the stored request', () => {
    const r = adaptRequest({ id: 'x', number: 'RQ-1', status: 'cancelled' } as Parameters<typeof adaptRequest>[0])
    expect(r.status).toBe('cancelled')
    expect(isCancelledRequest(r)).toBe(true)
  })
  it('says the one line', () => {
    expect(CANCELLED_LINE).toBe('This request was cancelled.')
  })
})
