import { describe, expect, it } from 'vitest'
import { joinedLabel, LIFT_OUT_FAILED, liftOutOutcome } from './joinedAsk'

describe('joinedLabel (LB-944)', () => {
  it('names the channel the second ask came on', () => {
    expect(joinedLabel('Slack')).toBe('Joined from another Slack thread')
    expect(joinedLabel('Outlook')).toBe('Joined from another Outlook thread')
  })
  it('names none it does not know', () => {
    expect(joinedLabel(undefined)).toBe('Joined from another thread')
    expect(joinedLabel(null)).toBe('Joined from another thread')
  })
})

describe('liftOutOutcome (LB-945)', () => {
  it('a lift that worked names the new request', () => {
    expect(liftOutOutcome({ ok: true, status: 'lifted', number: 'RQ-1781' })).toEqual({ done: true, text: 'Lifted out as RQ-1781' })
  })
  it('a line lifted out before says where it went, and is no failure', () => {
    expect(liftOutOutcome({ ok: false, status: 'lifted', number: 'RQ-1781', error: 'This ask was lifted out already as RQ-1781.' })).toEqual({
      done: true,
      text: 'Already lifted out as RQ-1781',
    })
  })
  it('a refusal gives the automation\'s own reason', () => {
    const error = 'Only the lawyer this request is assigned to, or a legal admin, can lift an ask out.'
    expect(liftOutOutcome({ ok: false, status: '', error })).toEqual({ done: false, text: error })
    expect(liftOutOutcome({ ok: false, status: 'lifting', error: 'This ask is being lifted out already.' }).done).toBe(false)
  })
  it('an answer that cannot be read is a failure', () => {
    expect(liftOutOutcome(undefined)).toEqual({ done: false, text: LIFT_OUT_FAILED })
    expect(liftOutOutcome({})).toEqual({ done: false, text: LIFT_OUT_FAILED })
  })
})
