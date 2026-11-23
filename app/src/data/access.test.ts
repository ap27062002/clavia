// A person's side and level are two app roles read against the settings row's `legalAccess`
// (dec.2026-11-19.side-and-level-roles-given-by-six-teams, legal-intake-settings.f.legal-access).
// The ids below are made up: the app holds no real role id, so neither does its test.
import { readFileSync } from 'fs'
import { resolve } from 'path'
import { describe, expect, it } from 'vitest'
import {
  isAdminLevel,
  isJunior,
  isLawyer,
  isLegalAdmin,
  isLegalSide,
  isNonLegalSide,
  isSenior,
  legalAccessFromRead,
  NO_ACCESS,
  parseLegalAccess,
  roleMappingKey,
  roleMappingsOf,
  rolesOf,
  type LegalAccess,
} from '@/data/access'

const LEGAL = 'role-legal-access'
const NON_LEGAL = 'role-non-legal-access'
const ADMIN = 'role-admin-level'
const SENIOR = 'role-senior-level'
const JUNIOR = 'role-junior-level'
// a share role on one chat, playbook or document: never a side, never a level
const SHARE_ADMIN = 'role-share-admin'

const access: LegalAccess = {
  legalSideRoleIds: [LEGAL],
  nonLegalSideRoleIds: [NON_LEGAL],
  adminRoleIds: [ADMIN],
  seniorRoleIds: [SENIOR],
  juniorRoleIds: [JUNIOR],
}

describe('parseLegalAccess: strict, no fallback', () => {
  it('reads the five lists', () => {
    expect(parseLegalAccess(access)).toEqual(access)
  })
  it('reads JSON text of the same object', () => {
    expect(parseLegalAccess(JSON.stringify(access))).toEqual(access)
  })
  it('reads nothing from a missing, empty or unreadable setting', () => {
    for (const bad of [undefined, null, '', '{', 'null', 42, true, [], [LEGAL]]) {
      expect(parseLegalAccess(bad)).toEqual(NO_ACCESS)
    }
    expect(parseLegalAccess({})).toEqual(NO_ACCESS)
  })
  it('makes a key that is not a list of strings an empty list, and keeps the others', () => {
    const read = parseLegalAccess({ legalSideRoleIds: LEGAL, adminRoleIds: [ADMIN, 7], seniorRoleIds: [SENIOR, ' '] })
    expect(read.legalSideRoleIds).toEqual([])
    expect(read.adminRoleIds).toEqual([])
    expect(read.seniorRoleIds).toEqual([SENIOR])
  })
  it('ignores the old shape: no legalRoleIds, legalTeamId or teamAdminRoleId is read', () => {
    const old = parseLegalAccess({ legalRoleIds: [LEGAL], legalTeamId: 'team-legal', teamAdminRoleId: ADMIN })
    expect(isLegalSide([LEGAL], old)).toBe(false)
    expect(isLegalAdmin([LEGAL, ADMIN], old)).toBe(false)
  })
})

describe('legalAccessFromRead: the settings read as the gates take it', () => {
  it('reads the row once it is in', () => {
    expect(legalAccessFromRead({ data: [{ legalAccess: access }], loading: false, error: undefined })).toEqual({ access, loading: false, error: undefined })
  })
  it('keeps the row already read when only a refetch failed', () => {
    const read = legalAccessFromRead({ data: [{ legalAccess: access }], loading: false, error: new Error('refetch') })
    expect(read.access).toEqual(access)
    expect(read.error).toBeUndefined()
  })
  it('is an empty setting when the row holds none, or there is no row', () => {
    expect(legalAccessFromRead({ data: [{}], loading: false, error: undefined })).toEqual({ access: NO_ACCESS, loading: false, error: undefined })
    expect(legalAccessFromRead({ data: [], loading: false, error: undefined }).access).toEqual(NO_ACCESS)
  })
  it('is an error, with no ids, when the first read failed', () => {
    const failed = new Error('500')
    expect(legalAccessFromRead({ data: undefined, loading: false, error: failed })).toEqual({ access: NO_ACCESS, loading: false, error: failed })
  })
  it('still waits on a read that is loading or paused, never an empty setting', () => {
    expect(legalAccessFromRead({ data: undefined, loading: true, error: undefined }).loading).toBe(true)
    expect(legalAccessFromRead({ data: undefined, loading: false, error: undefined })).toEqual({ access: NO_ACCESS, loading: true, error: undefined })
  })
})

describe('an empty or missing setting refuses everybody', () => {
  it.each([
    ['NO_ACCESS', NO_ACCESS],
    ['undefined', undefined],
  ])('%s: nobody is on either side or at any level', (_, a) => {
    const everything = [LEGAL, NON_LEGAL, ADMIN, SENIOR, JUNIOR, SHARE_ADMIN]
    expect(isLegalSide(everything, a)).toBe(false)
    expect(isNonLegalSide(everything, a)).toBe(false)
    expect(isAdminLevel(everything, a)).toBe(false)
    expect(isLegalAdmin(everything, a)).toBe(false)
    expect(isLawyer(everything, a)).toBe(false)
  })
})

describe('the six kinds of person', () => {
  it('a Legal Admin is on the Legal side and a legal admin, not a lawyer', () => {
    expect(isLegalSide([LEGAL, ADMIN], access)).toBe(true)
    expect(isLegalAdmin([LEGAL, ADMIN], access)).toBe(true)
    expect(isLawyer([LEGAL, ADMIN], access)).toBe(false)
  })
  it('a Legal Senior and a Legal Junior are lawyers, not legal admins', () => {
    for (const level of [SENIOR, JUNIOR]) {
      expect(isLegalSide([LEGAL, level], access)).toBe(true)
      expect(isLawyer([LEGAL, level], access)).toBe(true)
      expect(isLegalAdmin([LEGAL, level], access)).toBe(false)
    }
    expect(isSenior([LEGAL, SENIOR], access)).toBe(true)
    expect(isJunior([LEGAL, JUNIOR], access)).toBe(true)
  })
  it('a Non-Legal Admin is a requester at the Admin level, never a legal admin', () => {
    expect(isNonLegalSide([NON_LEGAL, ADMIN], access)).toBe(true)
    expect(isAdminLevel([NON_LEGAL, ADMIN], access)).toBe(true)
    expect(isLegalSide([NON_LEGAL, ADMIN], access)).toBe(false)
    expect(isLegalAdmin([NON_LEGAL, ADMIN], access)).toBe(false)
  })
  it('a Non-Legal Senior or Junior is a requester, not a lawyer', () => {
    for (const level of [SENIOR, JUNIOR]) {
      expect(isNonLegalSide([NON_LEGAL, level], access)).toBe(true)
      expect(isLawyer([NON_LEGAL, level], access)).toBe(false)
    }
  })
})

describe('what never counts', () => {
  it('a share Admin role alone is not Legal and not an admin', () => {
    expect(isLegalSide([SHARE_ADMIN], access)).toBe(false)
    expect(isAdminLevel([SHARE_ADMIN], access)).toBe(false)
    expect(isLegalAdmin([SHARE_ADMIN], access)).toBe(false)
  })
  it('a lawyer holding a share Admin role is still not a legal admin', () => {
    expect(isLegalAdmin([LEGAL, SENIOR, SHARE_ADMIN], access)).toBe(false)
  })
  it('a level role alone is no side', () => {
    expect(isLegalSide([ADMIN], access)).toBe(false)
    expect(isLegalAdmin([ADMIN], access)).toBe(false)
  })
  it('no roles, or no roles read, is nothing', () => {
    expect(isLegalSide([], access)).toBe(false)
    expect(isLegalSide(undefined, access)).toBe(false)
    expect(isNonLegalSide(undefined, access)).toBe(false)
  })
})

describe('the code holds no role or team id (no fallback)', () => {
  it.each(['access.ts', 'members.ts', 'signedInUser.ts', 'playbookAccess.ts'])('%s names no platform id', (file) => {
    const code = readFileSync(resolve(__dirname, file), 'utf8')
    expect(code.match(/\b[0-9a-f]{24}\b/g) ?? []).toEqual([])
  })
})

// LB-995 (obj-lb-request.assign.r.only-the-legal-side-may-be-picked): somebody else's side, from
// the platform's ROLE_MAPPING rows: their own row plus the rows of the teams they are on.
describe('rolesOf: another person\'s roles from ROLE_MAPPING rows', () => {
  const APP = 'app-x'
  const answer = {
    response: {
      objects: {
        [roleMappingKey('ug', 'team-legal-seniors', APP)]: { id: roleMappingKey('ug', 'team-legal-seniors', APP), roleIds: [SENIOR, LEGAL] },
        [roleMappingKey('ug', 'team-requesters', APP)]: { id: roleMappingKey('ug', 'team-requesters', APP), roleIds: [JUNIOR, NON_LEGAL] },
        [roleMappingKey('ug', 'team-everyone', APP)]: { id: roleMappingKey('ug', 'team-everyone', APP), roleIds: ['role-everyone'] },
        [roleMappingKey('u', 'u-direct', APP)]: { id: roleMappingKey('u', 'u-direct', APP), roleIds: [LEGAL, ADMIN] },
        [roleMappingKey('ug', 'team-gone', APP)]: { id: roleMappingKey('ug', 'team-gone', APP), roleIds: [LEGAL], deleted: true },
      },
    },
  }
  const rows = roleMappingsOf(answer)

  it('a team member holds the roles their team gives', () => {
    expect(isLegalSide(rolesOf('u-1', ['team-legal-seniors', 'team-everyone'], rows, APP), access)).toBe(true)
  })
  it('a requester team gives no Legal side', () => {
    const roles = rolesOf('u-2', ['team-requesters', 'team-everyone'], rows, APP)
    expect(isLegalSide(roles, access)).toBe(false)
    expect(isNonLegalSide(roles, access)).toBe(true)
  })
  it('roles given to the person directly count too', () => {
    expect(isLegalAdmin(rolesOf('u-direct', ['team-everyone'], rows, APP), access)).toBe(true)
  })
  it('a deleted row, an unknown team and no rows give nothing', () => {
    expect(rolesOf('u-3', ['team-gone', 'team-unknown'], rows, APP)).toEqual([])
    expect(rolesOf('u-3', ['team-legal-seniors'], roleMappingsOf(undefined), APP)).toEqual([])
  })
  it('an empty setting puts nobody on the Legal side', () => {
    expect(isLegalSide(rolesOf('u-1', ['team-legal-seniors'], rows, APP), NO_ACCESS)).toBe(false)
  })
  it('reads a list answer as well as a keyed one', () => {
    expect(roleMappingsOf({ response: { objects: [{ id: 'k', roleIds: [LEGAL] }] } }).get('k')).toEqual([LEGAL])
  })
})

describe('parseLegalAccess applicationId', () => {
  it('keeps the app id the server reads roles under', () => {
    expect(parseLegalAccess({ applicationId: ' app-1 ' }).applicationId).toBe('app-1')
  })
  it('names no app when it is blank or not text', () => {
    expect(parseLegalAccess({ applicationId: '  ' }).applicationId).toBeUndefined()
    expect(parseLegalAccess({ applicationId: 7 }).applicationId).toBeUndefined()
  })
})
