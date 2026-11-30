// Area F — the chat beside a template and its Edit with Chat button decide from one source: the server's rights for a
// template the server read, who.ts for one only the store holds (legal-template.start-editing-with-chat.r.who-may-send).
import { afterEach, describe, expect, it } from 'vitest'
import type { Template } from '@/clavia/data/templates'
import { useTemplateStore } from '@/clavia/data/templateStore'
import { setServerMaySend, startEditingWithChat } from '@/clavia/templates/api/chat'
import { chatRightsOf } from '@/clavia/templates/chat/rights'
import { viewerNow } from '@/clavia/templates/who'

const NOBODY = { person: undefined, settings: viewerNow().settings }
const draft = (over: Partial<Template> = {}): Template => ({ ...useTemplateStore.getState().templates.find((t) => t.status === 'draft')!, ...over })

describe('chat rights (chat/rights.ts)', () => {
  afterEach(() => {
    for (const t of useTemplateStore.getState().templates) setServerMaySend(t.id, undefined)
  })

  it('an Editor shared on a server draft sees it beside the chat and may send, whatever the local viewer is', () => {
    const r = chatRightsOf(draft(), NOBODY, { rights: { change: true, editContent: true, comment: true, role: 'editor' } })
    expect(r).toEqual({ see: true, send: true, commenter: false })
  })

  it('a server Commenter sees it, may not send, and gets the shut box', () => {
    const r = chatRightsOf(draft(), NOBODY, { rights: { comment: true, role: 'commenter' } })
    expect(r).toEqual({ see: true, send: false, commenter: true })
  })

  it('a server-read archived template takes no send', () => {
    expect(chatRightsOf(draft({ status: 'archived' }), NOBODY, { rights: { change: true, role: 'editor' } }).send).toBe(false)
  })

  it('a template the server refuses is not seen', () => {
    expect(chatRightsOf(draft(), NOBODY, { refused: true })).toEqual({ see: false, send: false, commenter: false })
  })

  it('a template only the store holds keeps who.ts', () => {
    const t = draft()
    const r = chatRightsOf(t, NOBODY)
    expect(r.see).toBe(false)
    expect(r.send).toBe(false)
  })

  it('the engine refuses or takes a send as the server rights say, not the local viewer', async () => {
    const t = useTemplateStore.getState().templates.find((x) => x.status === 'draft' && !x.deleted)!
    setServerMaySend(t.id, false)
    await expect(startEditingWithChat(t.id, 'Rename it to Test NDA')).rejects.toThrow('You can comment on this template but not change it.')
  })
})
