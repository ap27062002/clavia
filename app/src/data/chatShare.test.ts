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
  chatRightsOf,
  grantCapabilitiesOf,
  hasChatGrant,
  hideConversationWhile,
  recordGrantsOf,
  peopleGrants,
  roleMappingRequest,
  roleMappingsOf,
  shareFaceOf,
  shareRequest,
  SOME_CHAT_RIGHTS,
  type RoleMapping,
} from './chatShare'
import { canSee, isOwner } from './playbookAccess'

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

  // LB-913 round 2, found on QA 17 Nov: hk removed sujal from the chat (Share > Remove access),
  // then set General access to "Shared via link" (Commenter). Removing someone leaves their `u`
  // row in place with an EMPTY roleIds (LB-912 round 2) — so the empty row kept winning over the
  // new `g` row by presence alone, and the link share was ignored: sujal read denied instead of
  // Commenter. Control (not a regression here): a chat sujal was never named on reads the link
  // grant straight away, with no row of his own to get in the way.
  describe('an empty own row falls through to the link row (LB-913 round 2)', () => {
    const removedThenLinked = [{ principalType: 'u' as const, principalId: '999', roleIds: [] }, link]
    const every = { canSend: true, canComment: true, canEdit: true, canDelete: true, canShare: true }

    it('removed, then shared by link: the link role applies, not denied', () => {
      expect(grantCapabilitiesOf(removedThenLinked, '999', OWNER)).toEqual(every)
      expect(chatRightsOf(removedThenLinked, '999', OWNER)).toEqual({ canSend: true, canComment: true })
    })

    it('never named at all: the link grant applies the same way, with no row of its own', () => {
      expect(grantCapabilitiesOf([link], '999', OWNER)).toEqual(every)
    })

    it('an own row that actually grants something still wins over the link, whichever is weaker', () => {
      const commenterOwnAdminLink = [hk2, link]
      // hk2 (id '201') is a Commenter; the link is an Admin — the own row wins because it
      // grants something at all, not because it is the stronger of the two (undecided, see above)
      expect(chatRightsOf(commenterOwnAdminLink, '201', OWNER)).toEqual({ canSend: false, canComment: true })
    })

    it('empty own row and no link row at all: denied, nothing to fall through to', () => {
      const emptyOwnNoLink = [{ principalType: 'u' as const, principalId: '999', roleIds: [] }]
      expect(grantCapabilitiesOf(emptyOwnNoLink, '999', OWNER)).toEqual({ canSend: false, canComment: false, canEdit: false, canDelete: false, canShare: false })
      expect(chatRightsOf(emptyOwnNoLink, '999', OWNER)).toEqual({ canSend: false, canComment: false })
    })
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

  // LB-912, found on QA 17 Nov: the ROLE_MAPPING lookup only lists anyone for someone who may
  // share the chat (its owner, in practice); for everyone else it answers 200 with an empty
  // list, no error — and this used to read straight as "holds no grant" (a Contributor opened
  // the chat read-only, with no composer, and did not even see its playbook on the list).
  // An empty, SUCCEEDED lookup must be treated the same as a refused one: the record decides.
  describe('an empty (but not refused) lookup is treated the same as a refused one (LB-912)', () => {
    const withRow = (roleId: string, principalId = '202') => ({
      response: {
        ownerUserId: 116306,
        currentUserPermissions: ['VIEW', 'CREATE', 'EDIT', 'COMMENT'],
        roleMappings: [{ id: `u_${principalId}_service_hub_case_${CASE}`, roleIds: [roleId] }],
      },
    })
    const emptyButOk = { mappings: [], loading: false, failed: false }

    it('a Contributor found only in the record works on it, same as a readable lookup would show', () => {
      expect(caseAccessOf(withRow(CONTRIB), '202', emptyButOk, CASE)).toMatchObject({ canSend: true, canComment: true, canEdit: true, canDelete: false, canShare: false })
    })

    it('a Commenter found only in the record still reads and comments, not nothing', () => {
      expect(caseAccessOf(withRow(COMMENT, '201'), '201', emptyButOk, CASE)).toMatchObject({ canSend: false, canComment: true, canEdit: false })
    })

    it('nobody else gets a grant from an empty lookup: no row for them in the record either is nothing', () => {
      expect(caseAccessOf(withRow(CONTRIB), '999', emptyButOk, CASE)).toMatchObject({ canSend: false, canComment: false, canEdit: false })
    })

    it("the owner is unaffected: they keep every right the record's own permissions give, lookup or no lookup", () => {
      expect(caseAccessOf(withRow(CONTRIB), '116306', emptyButOk, CASE)).toMatchObject({ canSend: true, canComment: true, canEdit: true })
    })

    it('a lookup that DOES list people (an Admin reading it) is still used directly, not the record', () => {
      // same fixture as "an Admin may do everything the owner may, Share included" above,
      // restated here to make the contrast with the empty-lookup cases explicit
      const admin = { response: { ownerUserId: 116306, currentUserPermissions: ['ALL'] } }
      const boss: RoleMapping = { principalType: 'u', principalId: '203', roleIds: [ADMIN] }
      expect(caseAccessOf(admin, '203', { mappings: [boss], loading: false, failed: false })).toMatchObject({ canSend: true, canShare: true })
    })
  })
})

// obj-lb-playbook.c.may-see, LB-637: the Playbooks list's `usePlaybooksChatAccess` asks only
// "does this chat have ANY grant for me" (`hasChatGrant`), never what that grant lets them do —
// `usePlaybookChatRights` (owner + grants) answers that, for the page and the chat itself.
describe('hasChatGrant, for the list', () => {
  it('is true for a named person, in any role, Commenter included', () => {
    expect(hasChatGrant([hk2], '201')).toBe(true)
    expect(hasChatGrant([saumya], '202')).toBe(true)
  })
  it('is true for anyone once the chat is open to the link', () => {
    expect(hasChatGrant([link], '999')).toBe(true)
  })
  it('is false for someone named nowhere in the chat’s own mappings', () => {
    expect(hasChatGrant([hk2, saumya], '999')).toBe(false)
    expect(hasChatGrant([], '201')).toBe(false)
  })
  it('is false for an unnamed person with no link grant open', () => {
    expect(hasChatGrant([hk2, saumya], undefined)).toBe(false)
  })
  // LB-912, round 2: Remove access leaves the person's row in place with an empty roleIds,
  // rather than deleting it — the row's mere presence must not read as a grant
  it('is false for a row that names the person but grants no role (access removed)', () => {
    const removed: RoleMapping = { principalType: 'u', principalId: '201', roleIds: [] }
    expect(hasChatGrant([removed], '201')).toBe(false)
  })
  it('is false for a link row with no role left on it', () => {
    const emptyLink: RoleMapping = { principalType: 'g', principalId: '', roleIds: [] }
    expect(hasChatGrant([emptyLink], '999')).toBe(false)
  })
})

describe('recordGrantsOf drops a row that grants no role (LB-912, round 2)', () => {
  it('leaves out a named row whose roleIds is empty, by id or by principalType', () => {
    const byId = [{ id: `u_518614_service_hub_case_${CASE}`, roleIds: [] }]
    expect(recordGrantsOf(byId, CASE)).toEqual([])
    const byType = [{ principalType: 'u', principalId: '518614', roleIds: [] }]
    expect(recordGrantsOf(byType, CASE)).toEqual([])
  })
  it('still keeps a row with a role, beside one with none', () => {
    const rows = [
      { id: `u_518614_service_hub_case_${CASE}`, roleIds: [] },
      { id: `u_202_service_hub_case_${CASE}`, roleIds: [CONTRIB] },
    ]
    expect(recordGrantsOf(rows, CASE)).toEqual([{ principalType: 'u', principalId: '202', roleIds: [CONTRIB] }])
  })
})

// obj-lb-playbook.r.who-may-see-a-playbook: the list shows a draft someone else owns once its
// chat is shared with the reader, the same right `canSee` already grants the page and the chat
// gate — composed here exactly as `PlaybooksListScreen` composes them (`hasChatGrant` then
// `canSee` with `SOME_CHAT_RIGHTS`), without rendering the screen itself.
describe('the list shows a chat-shared draft to the person it is shared with', () => {
  const draft = { ownerUserId: '1', status: 'draft' as const }
  it('hidden from the sharer before the chat grant is known', () => {
    expect(canSee(draft, { userId: '201', admin: false, chat: undefined })).toBe(false)
  })
  it('shown once the chat lookup says they hold a grant on it, Commenter included', () => {
    const chat = hasChatGrant([hk2], '201') ? SOME_CHAT_RIGHTS : undefined
    expect(canSee(draft, { userId: '201', admin: false, chat })).toBe(true)
  })
  it('stays hidden from someone the chat was never shared with', () => {
    const chat = hasChatGrant([hk2], '999') ? SOME_CHAT_RIGHTS : undefined
    expect(canSee(draft, { userId: '999', admin: false, chat })).toBe(false)
  })
  it('the owner needs no chat grant at all', () => {
    expect(isOwner(draft, '1')).toBe(true)
    expect(canSee(draft, { userId: '1', admin: false, chat: undefined })).toBe(true)
  })
})

// LB-912 round 3, found on QA 17 Nov by the coordinator: a chat never shared, and one whose
// share had been removed, both opened in full for a stranger — `denied` used to trust only
// whether the case record carried an owner, and the platform's app-wide role answers VIEW
// (+CREATE/EDIT/COMMENT) for every signed-in person on every service_hub_case record, shared or
// not. `canRead` is the fix: owner, or an actual grant on the chat itself, never the record's
// merged rights — chat-thread.r.only-the-starter-may-read-it.
describe('canRead: whether this person may open the chat at all (LB-912 round 3)', () => {
  const OWNER = '116306'
  // `roleMappings: []` as the record genuinely reads for a chat with no shares — never left out,
  // which is the rarer "the record carries no roleMappings at all" shape `own`'s COMMENT_ONLY
  // fallback exists for (see its own test below)
  const everyone = { response: { ownerUserId: 116306, currentUserPermissions: ['VIEW', 'CREATE', 'EDIT', 'COMMENT'], roleMappings: [] } }
  const read = (mappings: RoleMapping[]) => ({ mappings, loading: false, failed: false })

  it('the owner may always read it', () => {
    expect(caseAccessOf(everyone, OWNER, read([]))).toMatchObject({ canRead: true })
  })

  it('a named person with a real row on the chat may read it, Commenter included', () => {
    expect(caseAccessOf(everyone, '201', read([hk2]))).toMatchObject({ canRead: true })
    expect(caseAccessOf(everyone, '202', read([saumya]))).toMatchObject({ canRead: true })
  })

  it('anyone at all may read it once the link is open, Commenter included', () => {
    const commenterLink: RoleMapping = { principalType: 'g', principalId: '', roleIds: [COMMENT] }
    expect(caseAccessOf(everyone, '999', read([commenterLink]))).toMatchObject({ canRead: true })
  })

  it('a chat never shared with this person, and the platform’s app-wide VIEW notwithstanding, may not be read', () => {
    // never shared with anyone at all: this is exactly apoorva's "create playbook" chat as
    // sujal opened it on QA — a real chat, a real owner, and no row or link grant for sujal
    expect(caseAccessOf(everyone, '999', read([]))).toMatchObject({ canRead: false })
  })

  it('a removed share — a row that names the person but grants no role — may not be read either', () => {
    // hk's chat, sujal's access removed: the platform keeps the row with an empty roleIds
    // rather than deleting it (LB-912 round 2); its presence must not read as a grant
    const removed: RoleMapping = { principalType: 'u', principalId: '201', roleIds: [] }
    expect(caseAccessOf(everyone, '201', read([removed]))).toMatchObject({ canRead: false })
  })

  it('a Commenter share may read it, even though they may not send or share', () => {
    expect(caseAccessOf(everyone, '201', read([hk2]))).toMatchObject({ canRead: true, canSend: false, canShare: false })
  })

  it('while the grant lookup is still loading, or genuinely unknown, this does not read as denied', () => {
    expect(caseAccessOf(everyone, '202', { mappings: [], loading: true, failed: false })).toMatchObject({ canRead: true })
  })

  it('a record not yet read, or nobody signed in yet, does not read as denied either — denied needs a record', () => {
    expect(caseAccessOf(undefined, '202', read([]))).toMatchObject({ canRead: true })
    expect(caseAccessOf(everyone, undefined, read([]))).toMatchObject({ canRead: true })
  })

  it('when the share lookup refuses, a stranger found nowhere in the record’s own grants may not read it', () => {
    const withRows = {
      response: {
        ownerUserId: 116306,
        currentUserPermissions: ['VIEW', 'CREATE', 'EDIT', 'COMMENT'],
        roleMappings: [{ id: `u_202_service_hub_case_${CASE}`, roleIds: [CONTRIB] }],
      },
    }
    const refused = { mappings: [], loading: false, failed: true }
    expect(caseAccessOf(withRows, '999', refused, CASE)).toMatchObject({ canRead: false })
    expect(caseAccessOf(withRows, '202', refused, CASE)).toMatchObject({ canRead: true })
  })
})

describe('hideConversationWhile: keeping a chat’s turns off screen until access is known', () => {
  it('never hides a brand-new chat with no case yet', () => {
    expect(hideConversationWhile(undefined, { loading: true, denied: true })).toBe(false)
  })
  it('hides a chat to resume while its access is still loading', () => {
    expect(hideConversationWhile('e_case', { loading: true, denied: false })).toBe(true)
  })
  it('hides a chat that came back denied', () => {
    expect(hideConversationWhile('e_case', { loading: false, denied: true })).toBe(true)
  })
  it('shows a chat once it is known readable', () => {
    expect(hideConversationWhile('e_case', { loading: false, denied: false })).toBe(false)
  })
})
