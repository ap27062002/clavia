// The chat's Share Chat writes: what `/api/governance/share` is sent for each change, worked out
// the enterprise chat's way (the surviving list against the current one).
import { describe, expect, it } from 'vitest'

import {
  CHAT_ROLES,
  DEFAULT_CHAT_ROLE,
  accessLevelOf,
  applyWrite,
  buildInvite,
  buildLevelChange,
  buildPersonRemoval,
  buildPersonRoleChange,
  caseAccessOf,
  capabilitiesOf,
  grantCapabilitiesOf,
  recordGrantsOf,
  peopleGrants,
  roleMappingRequest,
  roleMappingsOf,
  shareFaceOf,
  shareRequest,
  type RoleMapping,
} from './chatShare'

const CASE = 'e_case'
const [ADMIN, CONTRIB, COMMENT] = CHAT_ROLES.map((r) => r.id)
const hk2: RoleMapping = { principalType: 'u', principalId: '201', roleIds: [COMMENT] }
const saumya: RoleMapping = { principalType: 'u', principalId: '202', roleIds: [CONTRIB] }
const link: RoleMapping = { principalType: 'g', principalId: '', roleIds: [ADMIN] }

describe('the chat roles', () => {
  it('are the three made on orbit, Admin the default', () => {
    expect(CHAT_ROLES.map((r) => r.label)).toEqual(['Admin', 'Contributor', 'Commenter'])
    expect(DEFAULT_CHAT_ROLE).toBe('6ae5d9479bb47a32e2e92165')
  })
})

describe('reading the grants', () => {
  it('asks ROLE_MAPPING for this case', () => {
    expect(roleMappingRequest(CASE)).toEqual({
      type: 'ByQuery',
      lookupType: 'ROLE_MAPPING',
      options: { scopeType: 'service_hub_case', scopeId: CASE },
    })
  })
  it('reads the rows, and anything else as none', () => {
    expect(roleMappingsOf({ response: { objects: [hk2, null] } })).toEqual([hk2])
    expect(roleMappingsOf({})).toEqual([])
  })
  it("keeps only this chat's rows, never the app-wide mapping the lookup also returns", () => {
    const own = { principalType: 'u', principalId: '116396', roleIds: ['r'], scopeType: 'service_hub_case', scopeId: 'e_1' }
    const app = { principalType: 'ug', principalId: 'g1', roleIds: ['d'], scopeType: 'APPLICATION', scopeId: 'app-1' }
    const other = { ...own, scopeId: 'e_2' }
    expect(roleMappingsOf({ response: { objects: [own, app, other] } }, 'e_1')).toEqual([own])
  })
  it('lists people once each, in order, and not the link', () => {
    expect(peopleGrants([hk2, link, saumya, { ...hk2, roleIds: [ADMIN] }])).toEqual([
      { principalId: '201', roleId: COMMENT },
      { principalId: '202', roleId: CONTRIB },
    ])
  })
  it('reads the level and the button face', () => {
    expect(accessLevelOf([hk2])).toBe('restricted')
    expect(accessLevelOf([hk2, link])).toBe('link')
    expect(accessLevelOf([{ ...link, roleIds: [] }])).toBe('restricted')
    expect(shareFaceOf([])).toBe('me')
    expect(shareFaceOf([hk2])).toBe('people')
    expect(shareFaceOf([hk2, link])).toBe('link')
  })
  it('reads the owner and SHARE off the case', () => {
    expect(caseAccessOf({ response: { ownerUserId: 116306, currentUserPermissions: ['VIEW', 'SHARE'] } })).toMatchObject({
      ownerId: '116306',
      canShare: true,
    })
    expect(caseAccessOf({ response: { currentUserPermissions: ['VIEW', 'COMMENT'] } }).canShare).toBe(false)
    expect(caseAccessOf({ response: { currentUserPermissions: ['ALL'] } }).canShare).toBe(true)
  })
  it('gives every capability until the case is read, as the enterprise chat does', () => {
    expect(caseAccessOf(undefined)).toMatchObject({ canSend: true, canComment: true, canEdit: true, canDelete: true, canShare: true })
  })
  it('lets a Commenter read and comment, and nothing else', () => {
    expect(capabilitiesOf(['VIEW', 'COMMENT'])).toEqual({ canSend: false, canComment: true, canEdit: false, canDelete: false, canShare: false })
  })
  it('lets a Contributor send, comment and rename, but not delete or share', () => {
    expect(capabilitiesOf(['VIEW', 'CREATE', 'EDIT', 'COMMENT'])).toEqual({ canSend: true, canComment: true, canEdit: true, canDelete: false, canShare: false })
  })
  it('lets ALL do everything', () => {
    expect(capabilitiesOf(['ALL'])).toEqual({ canSend: true, canComment: true, canEdit: true, canDelete: true, canShare: true })
  })
})

describe('the writes', () => {
  it('invites people with one role, and leaves everyone else alone', () => {
    expect(shareRequest(CASE, [saumya], buildInvite([saumya], ['201', '203'], COMMENT))).toEqual({
      entityType: 'service_hub_case',
      entityId: CASE,
      add: { principals: { u: ['201', '203'] }, roleIds: [COMMENT] },
    })
  })
  it('changes one person’s role as an update', () => {
    expect(shareRequest(CASE, [hk2, saumya], buildPersonRoleChange([hk2, saumya], '201', CONTRIB))).toEqual({
      entityType: 'service_hub_case',
      entityId: CASE,
      update: [{ principals: { u: ['201'] }, roleIds: [CONTRIB] }],
    })
  })
  it('removes one person and nobody else', () => {
    expect(shareRequest(CASE, [hk2, saumya, link], buildPersonRemoval([hk2, saumya, link], '201'))).toEqual({
      entityType: 'service_hub_case',
      entityId: CASE,
      remove: { principals: { u: ['201'] } },
    })
  })
  it('opens the chat to the link as Commenter unless a role is picked, never Admin', () => {
    const write = buildLevelChange([hk2], 'link')
    expect(shareRequest(CASE, [hk2], write)).toEqual({
      entityType: 'service_hub_case',
      entityId: CASE,
      add: { principals: { g: [''] }, roleIds: [COMMENT] },
    })
  })
  it('tells a person from a team or space with the same id', () => {
    const team = { principalType: 'ug', principalId: '201', roleIds: [ADMIN] }
    expect(shareRequest(CASE, [hk2, team], buildPersonRemoval([hk2, team], '201'))).toEqual({
      entityType: 'service_hub_case',
      entityId: CASE,
      remove: { principals: { u: ['201'] } },
    })
  })
  it('changes the link’s role in place, never adding a second link grant', () => {
    expect(shareRequest(CASE, [hk2, link], buildLevelChange([hk2, link], 'link', COMMENT))).toEqual({
      entityType: 'service_hub_case',
      entityId: CASE,
      update: [{ principals: { g: [''] }, roleIds: [COMMENT] }],
    })
  })
  it('back to Restricted drops the link and keeps the people', () => {
    expect(shareRequest(CASE, [hk2, link], buildLevelChange([hk2, link], 'restricted'))).toEqual({
      entityType: 'service_hub_case',
      entityId: CASE,
      remove: { principals: { g: [''] } },
    })
  })
  it('sends nothing to change when nothing changed', () => {
    expect(shareRequest(CASE, [hk2], { roleMappings: [hk2] })).toEqual({ entityType: 'service_hub_case', entityId: CASE })
  })
  it('shows the write before the answer', () => {
    expect(applyWrite(buildLevelChange([hk2], 'link'))).toEqual([hk2, { principalId: '', principalType: 'g', roleIds: [COMMENT] }])
    expect(applyWrite(buildPersonRemoval([hk2, saumya], '201'))).toEqual([saumya])
  })
})

// LB-621: the record's merged rights add the app-wide role every user holds (CREATE and EDIT on
// chats), so a Commenter read as able to write to the assistant. Each right now also needs the
// person's own grant on the chat.
describe('what a person may do in a chat shared with them (LB-621)', () => {
  const OWNER = '116306'
  const everyone = { response: { ownerUserId: 116306, currentUserPermissions: ['VIEW', 'CREATE', 'EDIT', 'COMMENT'] } }
  const admin = { response: { ownerUserId: 116306, currentUserPermissions: ['ALL'] } }
  const read = (mappings: RoleMapping[]) => ({ mappings, loading: false, failed: false })

  it('a Commenter reads and comments, and gets no composer, Rename, Delete or Share', () => {
    expect(caseAccessOf(everyone, '201', read([hk2]))).toMatchObject({ canSend: false, canComment: true, canEdit: false, canDelete: false, canShare: false })
  })

  it('a Contributor writes to the assistant, renames and comments, but does not delete or share', () => {
    expect(caseAccessOf(everyone, '202', read([saumya]))).toMatchObject({ canSend: true, canComment: true, canEdit: true, canDelete: false, canShare: false })
  })

  it('an Admin may do everything the owner may, Share included', () => {
    const boss: RoleMapping = { principalType: 'u', principalId: '203', roleIds: [ADMIN] }
    expect(caseAccessOf(admin, '203', read([boss]))).toMatchObject({ canSend: true, canComment: true, canEdit: true, canDelete: true, canShare: true })
  })

  it('the owner keeps every right the record gives', () => {
    expect(caseAccessOf(admin, OWNER, read([]))).toMatchObject({ canSend: true, canDelete: true, canShare: true })
  })

  it('the link grant counts for someone with no row of their own; their own row wins over it', () => {
    const commenterLink: RoleMapping = { principalType: 'g', principalId: '', roleIds: [COMMENT] }
    expect(caseAccessOf(everyone, '999', read([commenterLink])).canSend).toBe(false)
    expect(caseAccessOf(everyone, '202', read([commenterLink, saumya])).canSend).toBe(true)
    expect(grantCapabilitiesOf([link], '999', OWNER).canShare).toBe(true)
  })

  it('someone with no grant on the chat may do nothing in it', () => {
    expect(grantCapabilitiesOf([hk2], '999', OWNER)).toEqual({ canSend: false, canComment: false, canEdit: false, canDelete: false, canShare: false })
  })

  it('while the grants are read, or when they cannot be, someone else may only read and comment', () => {
    expect(caseAccessOf(everyone, '202', { mappings: [], loading: true, failed: false })).toMatchObject({ canSend: false, canComment: true, canEdit: false })
    expect(caseAccessOf(everyone, '202', { mappings: [], loading: false, failed: true })).toMatchObject({ canSend: false, canComment: true, canEdit: false })
  })

  it('a role the grant gives never adds a right the record does not', () => {
    const viewOnly = { response: { ownerUserId: 116306, currentUserPermissions: ['VIEW'] } }
    expect(caseAccessOf(viewOnly, '202', read([saumya]))).toMatchObject({ canSend: false, canComment: false })
  })

  it('when the share lookup refuses, the record’s own grants decide', () => {
    const withRows = {
      response: {
        ownerUserId: 116306,
        currentUserPermissions: ['VIEW', 'CREATE', 'EDIT', 'COMMENT'],
        roleMappings: [
          { id: `u_202_service_hub_case_${CASE}`, roleIds: [CONTRIB] },
          { id: `u_201_service_hub_case_${CASE}`, roleIds: [COMMENT] },
          { id: 'ug_668c3e5876485170dc2ae99d_GLOBAL', roleIds: [ADMIN] },
        ],
      },
    }
    const refused = { mappings: [], loading: false, failed: true }
    expect(caseAccessOf(withRows, '202', refused, CASE).canSend).toBe(true)
    expect(caseAccessOf(withRows, '201', refused, CASE)).toMatchObject({ canSend: false, canComment: true })
    // a team or global row is never a person's own grant
    expect(recordGrantsOf(withRows.response.roleMappings, CASE)).toHaveLength(2)
  })
})
