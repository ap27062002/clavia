// Who may change a request from the screens
// (q.legal-activity-update-field-who-may-change-status-assignee-done, answered 2026-11-02):
// status, Mark as Completed and the due date are the assignee's or a legal admin's; assigning
// is a legal admin's only. A legal admin holds the Legal access side role AND the Admin level
// role, both read from the settings' `legalAccess`
// (dec.2026-11-19.side-and-level-roles-given-by-six-teams). No team is read.
import { describe, expect, it } from 'vitest'
import { canAssign, canWorkRequest, isLegalAdmin, isLegalUser, requestView } from '@/data/members'
import { NO_ACCESS, type LegalAccess } from '@/data/access'

// made-up ids: the app holds no real role id
const LEGAL = 'role-legal-access'
const NON_LEGAL = 'role-non-legal-access'
const ADMIN = 'role-admin-level'
const SENIOR = 'role-senior-level'
const SHARE_ADMIN = 'role-share-admin' // a share role on one chat, never a level
const OLD_LEGAL_TEAM = '6ae6e719bb03e47586493e1c' // the retired Legal team: read by no gate

const access: LegalAccess = {
  legalSideRoleIds: [LEGAL],
  nonLegalSideRoleIds: [NON_LEGAL],
  adminRoleIds: [ADMIN],
  seniorRoleIds: [SENIOR],
  juniorRoleIds: [],
}

const legalAdmin = { roleIds: [LEGAL, ADMIN], access }

describe('isLegalAdmin: the Legal access side role and the Admin level role, both', () => {
  it('is a legal admin with both roles', () => {
    expect(isLegalAdmin(legalAdmin)).toBe(true)
  })
  it('is not with a share Admin role, even on the Legal side', () => {
    expect(isLegalAdmin({ roleIds: [LEGAL, SHARE_ADMIN], access })).toBe(false)
    expect(isLegalAdmin({ roleIds: [SHARE_ADMIN], access })).toBe(false)
  })
  it('is not with only one of the two', () => {
    expect(isLegalAdmin({ roleIds: [ADMIN], access })).toBe(false) // a level with no side
    expect(isLegalAdmin({ roleIds: [NON_LEGAL, ADMIN], access })).toBe(false) // Non-Legal Admin
    expect(isLegalAdmin({ roleIds: [LEGAL, SENIOR], access })).toBe(false) // a lawyer
    expect(isLegalAdmin({})).toBe(false)
  })
  it('is not when the setting is empty or was not read: nobody gets in by default', () => {
    expect(isLegalAdmin({ roleIds: [LEGAL, ADMIN], access: NO_ACCESS })).toBe(false)
    expect(isLegalAdmin({ roleIds: [LEGAL, ADMIN] })).toBe(false)
  })
  it('never reads a team: the old Legal team id is not a role', () => {
    expect(isLegalAdmin({ roleIds: [OLD_LEGAL_TEAM, ADMIN], access })).toBe(false)
  })
})

describe('canWorkRequest: status, Mark as Completed, due date', () => {
  it('lets the assignee, whatever their side or level', () => {
    expect(canWorkRequest({ userId: '116396', roleIds: [], access }, '116396')).toBe(true)
    expect(canWorkRequest({ userId: '116396', roleIds: [], access: NO_ACCESS }, '116396')).toBe(true)
  })
  it('lets a legal admin on any request, assigned or not', () => {
    expect(canWorkRequest({ userId: '1', ...legalAdmin }, '116396')).toBe(true)
    expect(canWorkRequest({ userId: '1', ...legalAdmin }, undefined)).toBe(true)
  })
  it('refuses everyone else', () => {
    expect(canWorkRequest({ userId: '7', roleIds: [ADMIN], access }, '116396')).toBe(false)
    expect(canWorkRequest({ userId: '7', roleIds: [LEGAL, SENIOR], access }, '116396')).toBe(false)
    expect(canWorkRequest({ userId: '7', roleIds: [NON_LEGAL, ADMIN], access }, '116396')).toBe(false)
    expect(canWorkRequest({ userId: '7', roleIds: [], access }, '116396')).toBe(false)
    expect(canWorkRequest({}, undefined)).toBe(false)
  })
})

describe('canAssign: legal admin only', () => {
  it('lets a legal admin', () => {
    expect(canAssign(legalAdmin)).toBe(true)
  })
  it('refuses a Non-Legal Admin, a lawyer, a share Admin, and anyone else', () => {
    expect(canAssign({ roleIds: [ADMIN], access })).toBe(false)
    expect(canAssign({ roleIds: [LEGAL, SENIOR], access })).toBe(false)
    expect(canAssign({ roleIds: [NON_LEGAL, ADMIN], access })).toBe(false)
    expect(canAssign({ roleIds: [LEGAL, SHARE_ADMIN], access })).toBe(false)
    expect(canAssign({})).toBe(false)
  })
})

describe('isLegalUser: the side picks the legal view or the requester view (LB-442)', () => {
  it('is on the Legal side at any level', () => {
    expect(isLegalUser({ roleIds: [LEGAL], access })).toBe(true)
    expect(isLegalUser({ roleIds: [LEGAL, SENIOR], access })).toBe(true)
    expect(isLegalUser({ roleIds: [LEGAL, ADMIN], access })).toBe(true)
  })
  it('is not for a Non-Legal person, a share Admin, an empty setting, or nobody known', () => {
    expect(isLegalUser({ roleIds: [NON_LEGAL, ADMIN], access })).toBe(false)
    expect(isLegalUser({ roleIds: [SHARE_ADMIN], access })).toBe(false)
    expect(isLegalUser({ roleIds: [LEGAL], access: NO_ACCESS })).toBe(false)
    expect(isLegalUser({ roleIds: [], access })).toBe(false)
    expect(isLegalUser({})).toBe(false)
  })
})

describe('requestView: which view an open request draws (LB-442)', () => {
  it('waits while the session or the settings are read, whatever they hold so far', () => {
    expect(requestView({ loading: true, roleIds: [LEGAL], access })).toBe('wait')
    expect(requestView({ loading: true, roleIds: [] })).toBe('wait')
    expect(requestView({ loading: false, accessLoading: true, userId: 'u1', roleIds: [LEGAL] })).toBe('wait')
  })
  it('is the legal view for the Legal side', () => {
    expect(requestView({ loading: false, userId: 'u1', roleIds: [LEGAL, SENIOR], access })).toBe('legal')
  })
  it('is the requester view for anyone else: Non-Legal, no role, a share Admin, or an empty setting', () => {
    expect(requestView({ loading: false, userId: 'u1', roleIds: [NON_LEGAL, ADMIN], access })).toBe('requester')
    expect(requestView({ loading: false, userId: 'u1', roleIds: [], access })).toBe('requester')
    expect(requestView({ loading: false, userId: 'u1', roleIds: [SHARE_ADMIN], access })).toBe('requester')
    expect(requestView({ loading: false, userId: 'u1', roleIds: [LEGAL], access: NO_ACCESS })).toBe('requester')
    expect(requestView({ loading: false, userId: 'u1' })).toBe('requester')
  })
  it('still waits when no person was read and no error came: a paused read, not Non-Legal', () => {
    expect(requestView({ loading: false, roleIds: [] })).toBe('wait')
    expect(requestView({ loading: false })).toBe('wait')
  })
  it('is unknown, never Non-Legal, when the session read failed and nothing is known', () => {
    expect(requestView({ loading: false, error: new Error('401'), roleIds: [] })).toBe('unknown')
  })
  it('is unknown, never Legal and never Non-Legal, when the settings read failed', () => {
    expect(requestView({ loading: false, userId: 'u1', roleIds: [LEGAL], access: NO_ACCESS, accessError: new Error('x') })).toBe('unknown')
  })
  it('keeps the roles already read when only a refetch failed', () => {
    expect(requestView({ loading: false, error: new Error('x'), userId: 'u1', roleIds: [LEGAL], access })).toBe('legal')
    expect(requestView({ loading: false, error: new Error('x'), userId: 'u1', roleIds: [NON_LEGAL], access })).toBe('requester')
  })
})
