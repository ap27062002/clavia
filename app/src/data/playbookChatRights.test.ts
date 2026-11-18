import { describe, expect, it } from 'vitest'
import { canEdit, canSee } from './playbookAccess'
import { CHAT_ROLES, chatRightsOf } from './chatShare'

// LB-637: a playbook's chat can be shared. An Admin or a Contributor on the chat kept on the
// playbook edits it and works in its chat; a Commenter sees it and its chat, reads and comments.

const draft = { ownerUserId: '1', status: 'draft', audience: undefined, shared_with: [] } as Parameters<typeof canSee>[0]
const contributor = { canSend: true, canComment: true }
const commenter = { canSend: false, canComment: true }
const viewer = (userId: string, chat?: typeof contributor) => ({ userId, admin: false, chat })

describe('canEdit with the playbook chat', () => {
  it('lets the owner edit, as before', () => {
    expect(canEdit(draft, viewer('1'))).toBe(true)
  })
  it('lets an Admin or Contributor on the chat edit', () => {
    expect(canEdit(draft, viewer('2', contributor))).toBe(true)
  })
  it('keeps a Commenter, and anyone without the chat, from editing', () => {
    expect(canEdit(draft, viewer('2', commenter))).toBe(false)
    expect(canEdit(draft, viewer('2'))).toBe(false)
  })
  // obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook, decided 2026-11-17
  it('lets a Legal Admin edit it too, with no chat at all', () => {
    expect(canEdit(draft, { userId: '2', admin: true, chat: undefined })).toBe(true)
  })
})

describe('canSee with the playbook chat', () => {
  it('shows a draft to anyone the chat is shared with, Commenter included', () => {
    expect(canSee(draft, viewer('2', contributor))).toBe(true)
    expect(canSee(draft, viewer('2', commenter))).toBe(true)
  })
  it('keeps a draft from anyone else, as before', () => {
    expect(canSee(draft, viewer('2'))).toBe(false)
  })
})

describe('chatRightsOf, from the chat\'s own grants', () => {
  const [admin, contrib, comment] = CHAT_ROLES.map((r) => r.id)
  const row = (principalType: string, principalId: string, roleId: string) => ({ principalType, principalId, roleIds: [roleId], scopeType: 'service_hub_case' })
  it('lets the chat owner, an Admin and a Contributor work on the playbook', () => {
    expect(chatRightsOf([], '7', '7')).toEqual({ canSend: true, canComment: true })
    expect(chatRightsOf([row('u', '2', admin)], '2', '7').canSend).toBe(true)
    expect(chatRightsOf([row('u', '2', contrib)], '2', '7').canSend).toBe(true)
  })
  it('keeps a Commenter to reading and commenting, whatever the app-wide role adds', () => {
    const app = { principalType: 'ug', principalId: 'all', roleIds: ['app-role'], scopeType: 'APPLICATION' }
    expect(chatRightsOf([app, row('u', '2', comment)], '2', '7')).toEqual({ canSend: false, canComment: true })
  })
  it('falls back to the link grant, and to nothing for anyone not listed', () => {
    expect(chatRightsOf([row('g', '', contrib)], '2', '7').canSend).toBe(true)
    expect(chatRightsOf([row('u', '3', admin)], '2', '7')).toEqual({ canSend: false, canComment: false })
  })
})
