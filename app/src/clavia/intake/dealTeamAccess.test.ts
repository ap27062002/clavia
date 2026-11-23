import { describe, expect, it } from 'vitest'
import { dealTeamPowers } from './dealTeamAccess'

// legal-activity.legal-intake-change-deal-team.x.a-stakeholder-adds-but-may-not-remove
const rq = {
  assignee_user_id: 'priya',
  submitter_user_id: 'dan',
  submitter_email: 'dan@acme.test',
  deal_team: [{ user_id: 'raj' }, { user_id: 'meera' }],
}

describe('dealTeamPowers (LB-1021)', () => {
  it('the assignee adds and removes', () => {
    expect(dealTeamPowers({ userId: 'priya', legal: true }, rq)).toEqual({ mayAdd: true, mayRemove: true })
  })

  it('a deal-team member adds but does not remove', () => {
    expect(dealTeamPowers({ userId: 'raj', legal: false }, rq)).toEqual({ mayAdd: true, mayRemove: false })
  })

  it('a legal admin who is neither assignee nor requester does neither', () => {
    expect(dealTeamPowers({ userId: 'amit', legal: true }, rq)).toEqual({ mayAdd: false, mayRemove: false })
  })

  it('a business requester neither removes nor, off the team, adds', () => {
    expect(dealTeamPowers({ userId: 'dan', legal: false }, rq)).toEqual({ mayAdd: false, mayRemove: false })
  })

  it('a legal requester removes, matched by email when the request holds no id', () => {
    const slack = { ...rq, submitter_user_id: undefined }
    expect(dealTeamPowers({ userId: 'x1', email: 'DAN@acme.test', legal: true }, slack).mayRemove).toBe(true)
  })
})
