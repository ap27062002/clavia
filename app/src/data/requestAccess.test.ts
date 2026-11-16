// Who may change a request from the screens
// (q.legal-activity-update-field-who-may-change-status-assignee-done, answered 2026-11-02):
// status, Mark as Completed and the due date are the assignee's or a legal admin's; assigning
// is a legal admin's only. A legal admin is on the Legal TEAM and holds an Admin ROLE.
import { describe, expect, it } from 'vitest'
import { canAssign, canWorkRequest, isLegalAdmin, onLegalTeam, requestView } from '@/data/members'

const LEGAL_TEAM = '6ae6e719bb03e47586493e1c'
const NON_LEGAL_TEAM = '6ae6e719bb03e47586493e1d'
const LEGAL_ROLE = '6ae6e7c2bb03e47586493e1f'
const ADMIN = '6ae6e7c19bb47a32e2e9219a' // the Teams by Roles Admin
// The app's own Admin role (Clavia Legal App, app-7d0745e1e831), the one the chat-sharing dialog
// also grants. It counts for Email with Outlook and Open in Word (ADMIN_ROLE_IDS), not here.
const APP_ADMIN = '6ae5d9479bb47a32e2e92165'

const legalAdmin = { teamIds: [LEGAL_TEAM], roleIds: [ADMIN] }

describe('isLegalAdmin: Legal team and Admin role, both', () => {
  it('is a legal admin on the Legal team with the Admin role', () => {
    expect(isLegalAdmin(legalAdmin)).toBe(true)
    expect(isLegalAdmin({ teamIds: [NON_LEGAL_TEAM, LEGAL_TEAM], roleIds: [LEGAL_ROLE, ADMIN] })).toBe(true)
  })
  it("is not with the app's Admin role (the chat-sharing Admin), even on the Legal team", () => {
    expect(isLegalAdmin({ teamIds: [LEGAL_TEAM], roleIds: [APP_ADMIN] })).toBe(false)
  })
  it('is not with only one of the two', () => {
    expect(isLegalAdmin({ teamIds: [], roleIds: [ADMIN] })).toBe(false) // Admin off the Legal team
    expect(isLegalAdmin({ teamIds: [NON_LEGAL_TEAM], roleIds: [ADMIN] })).toBe(false) // Non-Legal Admin
    expect(isLegalAdmin({ teamIds: [LEGAL_TEAM], roleIds: [LEGAL_ROLE] })).toBe(false) // Legal team, no Admin
    expect(isLegalAdmin({ teamIds: [], roleIds: [LEGAL_ROLE, ADMIN] })).toBe(false) // Legal ROLE is not the team
    expect(isLegalAdmin({})).toBe(false)
  })
})

describe('canWorkRequest: status, Mark as Completed, due date', () => {
  it('lets the assignee, whatever their team or role', () => {
    expect(canWorkRequest({ userId: '116396', roleIds: [], teamIds: [] }, '116396')).toBe(true)
  })
  it('lets a legal admin on any request, assigned or not', () => {
    expect(canWorkRequest({ userId: '1', ...legalAdmin }, '116396')).toBe(true)
    expect(canWorkRequest({ userId: '1', ...legalAdmin }, undefined)).toBe(true)
  })
  it('refuses everyone else', () => {
    expect(canWorkRequest({ userId: '7', teamIds: [], roleIds: [ADMIN] }, '116396')).toBe(false)
    expect(canWorkRequest({ userId: '7', teamIds: [LEGAL_TEAM], roleIds: [LEGAL_ROLE] }, '116396')).toBe(false)
    expect(canWorkRequest({ userId: '7', teamIds: [NON_LEGAL_TEAM], roleIds: [ADMIN] }, '116396')).toBe(false)
    expect(canWorkRequest({ userId: '7', teamIds: [], roleIds: [] }, '116396')).toBe(false)
    expect(canWorkRequest({}, undefined)).toBe(false)
  })
})

describe('canAssign: legal admin only', () => {
  it('lets a legal admin', () => {
    expect(canAssign(legalAdmin)).toBe(true)
  })
  it('refuses an Admin off the Legal team, a Legal member without Admin, and anyone else', () => {
    expect(canAssign({ teamIds: [], roleIds: [ADMIN] })).toBe(false)
    expect(canAssign({ teamIds: [LEGAL_TEAM], roleIds: [LEGAL_ROLE] })).toBe(false)
    expect(canAssign({ teamIds: [NON_LEGAL_TEAM], roleIds: [ADMIN] })).toBe(false)
    expect(canAssign({})).toBe(false)
  })
})

describe('onLegalTeam: the team picks the legal view or the requester view (LB-442)', () => {
  it('is on the Legal team whatever the role', () => {
    expect(onLegalTeam({ teamIds: [LEGAL_TEAM] })).toBe(true)
    expect(onLegalTeam({ teamIds: [NON_LEGAL_TEAM, LEGAL_TEAM] })).toBe(true)
  })
  it('is not for a Non-Legal member, a Legal role off the team, or nobody known', () => {
    expect(onLegalTeam({ teamIds: [NON_LEGAL_TEAM] })).toBe(false)
    expect(onLegalTeam({ teamIds: [] })).toBe(false)
    expect(onLegalTeam({})).toBe(false)
  })
})

describe('requestView: which view an open request draws (LB-442)', () => {
  it('waits while the session is read, whatever it holds so far', () => {
    expect(requestView({ loading: true, teamIds: [LEGAL_TEAM] })).toBe('wait')
    expect(requestView({ loading: true, teamIds: [] })).toBe('wait')
  })
  it('is the legal view for the Legal team, also on several teams', () => {
    expect(requestView({ loading: false, userId: 'u1', teamIds: [NON_LEGAL_TEAM, LEGAL_TEAM] })).toBe('legal')
  })
  it('is the requester view for anyone else: Non-Legal, no team, or an Admin role off the team', () => {
    expect(requestView({ loading: false, userId: 'u1', teamIds: [NON_LEGAL_TEAM] })).toBe('requester')
    expect(requestView({ loading: false, userId: 'u1', teamIds: [] })).toBe('requester')
    expect(requestView({ loading: false, userId: 'u1' })).toBe('requester')
  })
  it('still waits when no person was read and no error came: a paused read, not Non-Legal', () => {
    expect(requestView({ loading: false, teamIds: [] })).toBe('wait')
    expect(requestView({ loading: false })).toBe('wait')
  })
  it('is unknown, never Non-Legal, when the session read failed and nothing is known', () => {
    expect(requestView({ loading: false, error: new Error('401'), teamIds: [] })).toBe('unknown')
  })
  it('keeps the teams already read when only a refetch failed', () => {
    expect(requestView({ loading: false, error: new Error('x'), userId: 'u1', teamIds: [LEGAL_TEAM] })).toBe('legal')
    expect(requestView({ loading: false, error: new Error('x'), userId: 'u1', teamIds: [NON_LEGAL_TEAM] })).toBe('requester')
  })
})
