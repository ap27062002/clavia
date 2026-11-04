import { describe, expect, it } from 'vitest'
import { homeChatKey, useNewChat } from './newChat'

describe('the home chat copilot key (LB-485)', () => {
  it('keeps the mount a new chat was born in when its conversation moves to its own address', () => {
    const atHome = homeChatKey({ fresh: '0.0' })
    const born = homeChatKey({ caseId: 'e_1', born: 'e_1', fresh: '0.0' })
    expect(born).toBe(atHome)
  })

  it('gives New Chat a fresh mount after a conversation, so its first message is gone', () => {
    const born = homeChatKey({ caseId: 'e_1', born: 'e_1', fresh: '0.0' })
    // pressing New Chat moves `fresh`, and so does arriving at / from a conversation
    expect(homeChatKey({ fresh: '1.1' })).not.toBe(born)
  })

  it('gives New Chat pressed on an empty New Chat a fresh mount, so typed words are gone', () => {
    expect(homeChatKey({ fresh: '1.0' })).not.toBe(homeChatKey({ fresh: '0.0' }))
  })

  it('mounts a conversation opened from History on that conversation', () => {
    expect(homeChatKey({ caseId: 'e_2', fresh: '0.0' })).toBe('e_2')
    expect(homeChatKey({ caseId: 'e_2', born: 'e_1', fresh: '0.0' })).toBe('e_2')
  })

  it('counts every press of New Chat', () => {
    const before = useNewChat.getState().presses
    useNewChat.getState().press()
    useNewChat.getState().press()
    expect(useNewChat.getState().presses).toBe(before + 2)
  })
})
