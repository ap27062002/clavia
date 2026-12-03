// LB-1992: who is let into the chat a template keeps, from the template's rights
// (chat-thread.r.a-templates-conversation-is-read-by-its-templates-people,
// legal-template.start-editing-with-chat.r.who-may-send, r.a-commenter-reads-and-cannot-send).
import { describe, expect, it } from 'vitest'
import type { PageRead, PageRights } from '@/clavia/templates/page/pageRead'
import { ARCHIVED_BOX, COMMENTER_BOX, keptChatAccessOf } from './keptChatAccess'

const read = (rights: PageRights, chatId: string | null = 'case-1', status: 'draft' | 'published' | 'archived' = 'draft'): PageRead => ({
  kind: 'ready',
  id: 't1',
  server: true,
  wording: false,
  rights,
  answer: { template: { id: 't1', key: 'tpl-1', status, chatId: chatId ?? undefined }, rights },
})
const SENDS = { canSend: true, canComment: true, canEdit: false, canDelete: false, canShare: false }
const READS = { ...SENDS, canSend: false }

describe('keptChatAccessOf', () => {
  it('waits while the template is read', () => {
    expect(keptChatAccessOf({ kind: 'loading' }, 'case-1')).toEqual({ settled: false })
  })

  it('the owner, a Legal Admin and an Editor may send in the kept chat', () => {
    for (const rights of [{ owner: true, seeDraft: true, change: true }, { admin: true, seeDraft: true, change: true }, { role: 'editor', seeDraft: true, change: true }])
      expect(keptChatAccessOf(read(rights), 'case-1')).toEqual({ settled: true, grant: SENDS, shut: undefined })
  })

  it('a Commenter reads it, with the box shut and the book’s line', () => {
    expect(keptChatAccessOf(read({ role: 'commenter', seeDraft: true, comment: true }), 'case-1')).toEqual({ settled: true, grant: READS, shut: COMMENTER_BOX })
    expect(COMMENTER_BOX).toBe('You can comment on this template but not change it.')
  })

  it('an archived template’s chat is read only, and says so', () => {
    expect(keptChatAccessOf(read({ admin: true, seeDraft: true, change: true, readOnly: true }, 'case-1', 'archived'), 'case-1')).toEqual({
      settled: true,
      grant: READS,
      shut: ARCHIVED_BOX,
    })
  })

  it('a read that failed (a timeout) is not settled: no grant, and nobody is sent Home on it', () => {
    expect(keptChatAccessOf({ kind: 'failed', retry: () => undefined }, 'case-1')).toEqual({ settled: false })
  })

  it('nobody else gets a grant: not shared and not a Legal Admin, refused, or gone', () => {
    expect(keptChatAccessOf(read({ legal: true, see: true, seeDraft: false }, 'case-1', 'published'), 'case-1')).toEqual({ settled: true })
    expect(keptChatAccessOf({ kind: 'no-access' }, 'case-1')).toEqual({ settled: true })
    expect(keptChatAccessOf({ kind: 'gone' }, 'case-1')).toEqual({ settled: true })
  })

  it('only the chat the template keeps: another chat, or a template that keeps none, gets nothing', () => {
    expect(keptChatAccessOf(read({ admin: true, seeDraft: true, change: true }, 'case-2'), 'case-1')).toEqual({ settled: true })
    expect(keptChatAccessOf(read({ admin: true, seeDraft: true, change: true }, null), 'case-1')).toEqual({ settled: true })
  })

  it('a store-only template (no server rights) gives nothing', () => {
    expect(keptChatAccessOf({ kind: 'ready', id: 't1', server: false, wording: true }, 'case-1')).toEqual({ settled: true })
  })
})
