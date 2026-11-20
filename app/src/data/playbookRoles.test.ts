// Who may create a playbook and who may clone one (obj-lb-playbook.c.may-create,
// obj-lb-playbook.create.r.only-the-legal-team-creates,
// obj-lb-playbook.lb-playbook-duplicate.r.only-legal-may-copy): the Legal side at any level, the
// Legal access side role read from the settings' `legalAccess`
// (dec.2026-11-19.side-and-level-roles-given-by-six-teams). A Non-Legal Admin and a share Admin
// may not. No team is read, and the app holds no role id. Made-up ids below.
import { describe, expect, it } from 'vitest'

import { mayClonePlaybook, mayCreatePlaybook } from './playbookAccess'
import { NO_ACCESS, type LegalAccess } from './access'

const ME = '116306'
const OTHER = '116363'
const access: LegalAccess = {
  legalSideRoleIds: ['role-legal'],
  nonLegalSideRoleIds: ['role-non-legal'],
  adminRoleIds: ['role-admin'],
  seniorRoleIds: ['role-senior'],
  juniorRoleIds: ['role-junior'],
}

const LEGAL_JUNIOR = { userId: ME, roleIds: ['role-legal', 'role-junior'], access }
const LEGAL_ADMIN = { userId: ME, roleIds: ['role-legal', 'role-admin'], access }
const NON_LEGAL_ADMIN = { userId: ME, roleIds: ['role-non-legal', 'role-admin'], access }
const SHARE_ADMIN = { userId: ME, roleIds: ['role-share-admin'], access }
const EMPTY_SETTING = { userId: ME, roleIds: ['role-legal', 'role-admin'], access: NO_ACCESS }

describe('who may create a playbook', () => {
  it('someone on the Legal side, at any level', () => {
    expect(mayCreatePlaybook(LEGAL_JUNIOR)).toBe(true)
    expect(mayCreatePlaybook(LEGAL_ADMIN)).toBe(true)
  })
  it('not a Non-Legal Admin, nor someone holding only a share Admin role', () => {
    expect(mayCreatePlaybook(NON_LEGAL_ADMIN)).toBe(false)
    expect(mayCreatePlaybook(SHARE_ADMIN)).toBe(false)
  })
  it('nobody when the setting is empty, nor someone whose roles are not read yet', () => {
    expect(mayCreatePlaybook(EMPTY_SETTING)).toBe(false)
    expect(mayCreatePlaybook({ userId: ME })).toBe(false)
  })
})

describe('Clone is offered only to someone who may create, and only where it can run', () => {
  const published = { ownerUserId: OTHER, published_version: 2 }
  const neverPublished = { ownerUserId: OTHER, published_version: undefined }
  it('to the Legal side on a playbook with a published version', () => {
    expect(mayClonePlaybook(published, LEGAL_JUNIOR)).toBe(true)
    expect(mayClonePlaybook(published, LEGAL_ADMIN)).toBe(true)
  })
  it('never to a Non-Legal Admin, a share Admin, or anyone under an empty setting', () => {
    expect(mayClonePlaybook(published, NON_LEGAL_ADMIN)).toBe(false)
    expect(mayClonePlaybook(published, SHARE_ADMIN)).toBe(false)
    expect(mayClonePlaybook(published, EMPTY_SETTING)).toBe(false)
  })
  it("not on someone else's playbook never published, whose copy would be refused", () => {
    expect(mayClonePlaybook(neverPublished, LEGAL_JUNIOR)).toBe(false)
    expect(mayClonePlaybook(neverPublished, LEGAL_ADMIN)).toBe(false)
  })
  it('the owner who may create, published or not', () => {
    expect(mayClonePlaybook({ ownerUserId: ME, published_version: undefined }, LEGAL_JUNIOR)).toBe(true)
  })
})
