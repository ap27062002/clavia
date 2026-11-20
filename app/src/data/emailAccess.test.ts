import { describe, expect, it } from 'vitest'
import { canEmail } from '@/data/members'
import { NO_ACCESS, type LegalAccess } from '@/data/access'
import { adaptActivity, documentVersionsOf } from '@/data/intakeRecords'

// A legal admin is the Legal access side role and the Admin level role, from the settings'
// `legalAccess` (dec.2026-11-19.side-and-level-roles-given-by-six-teams). Made-up ids: the app
// holds no real role id.
const access: LegalAccess = {
  legalSideRoleIds: ['role-legal'],
  nonLegalSideRoleIds: ['role-non-legal'],
  adminRoleIds: ['role-admin'],
  seniorRoleIds: ['role-senior'],
  juniorRoleIds: ['role-junior'],
}

describe('canEmail (legal-email.create.r.who-may)', () => {
  it('lets the assignee email from the request', () => {
    expect(canEmail({ userId: '116396', roleIds: ['role-non-legal', 'role-junior'], access }, '116396')).toBe(true)
  })
  it('lets a legal admin (Legal access + Admin level) email from any request', () => {
    expect(canEmail({ userId: '51870', roleIds: ['role-legal', 'role-admin'], access }, '116396')).toBe(true)
    expect(canEmail({ userId: '51870', roleIds: ['role-legal', 'role-admin'], access }, undefined)).toBe(true)
  })
  it('refuses a Non-Legal Admin and a share Admin, who no longer pass', () => {
    expect(canEmail({ userId: '7', roleIds: ['role-non-legal', 'role-admin'], access }, '116396')).toBe(false)
    expect(canEmail({ userId: '7', roleIds: ['role-legal', 'role-share-admin'], access }, '116396')).toBe(false)
  })
  it('refuses a lawyer not assigned, everyone when the setting is empty, and anyone else', () => {
    expect(canEmail({ userId: '7', roleIds: ['role-legal', 'role-senior'], access }, '116396')).toBe(false)
    expect(canEmail({ userId: '7', roleIds: ['role-legal', 'role-admin'], access: NO_ACCESS }, '116396')).toBe(false)
    expect(canEmail({ userId: '7', roleIds: [], access }, undefined)).toBe(false)
    expect(canEmail({}, undefined)).toBe(false)
  })
})

describe('email lines on the thread', () => {
  it('carries a reply line ids, its files and the External tag', () => {
    const a = adaptActivity({
      id: 'a1',
      ev: 'email',
      via: 'outlook',
      what: 'replied: Looks fine',
      who: { name: 'Marcus Hale', email: 'm@x.com', external: true },
      ref: { emailId: 'e1', messageId: 'm1', hasAttachments: true, docIds: ['d1', 'd2'] },
    })
    expect(a.kind).toBe('email')
    expect(a.who_external).toBe(true)
    expect(a.email).toEqual({ email_id: 'e1', message_id: 'm1', has_attachments: true, doc_ids: ['d1', 'd2'] })
  })
  it('leaves a line with no email alone', () => {
    const a = adaptActivity({ id: 'a2', ev: 'note', what: 'hi' })
    expect(a.email).toBeUndefined()
    expect(a.who_external).toBeUndefined()
  })
})

describe('approved versions', () => {
  it('reads approval.state', () => {
    const vs = documentVersionsOf([
      { id: 'd1', document_key: 'd1', versions: [{ n: 1 }, { n: 2, approval: { state: 'approved' } }] },
    ])
    expect(vs.map((v) => v.approved)).toEqual([false, true])
  })
})
