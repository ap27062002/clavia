// LB-625 (chat-thread.r.history-shows-no-sample-conversations): History lists only the
// person's own conversations. The store used to start with five written sample ones from
// the prototype, which the rail listed as if somebody had held them.

import { describe, expect, it, vi } from 'vitest'

import { useChatStore } from '@/clavia/chat/chatStore'

describe('the chat store', () => {
  it('starts with no conversations, so History shows no sample ones', () => {
    expect(useChatStore.getInitialState().threads).toEqual([])
  })

  it('lists a conversation the person starts', () => {
    vi.useFakeTimers()
    const id = useChatStore.getState().start('What does our NDA say about term?')
    expect(useChatStore.getState().threads.map((t) => t.id)).toEqual([id])
    vi.clearAllTimers()
    vi.useRealTimers()
    useChatStore.setState(useChatStore.getInitialState(), true)
  })
})
