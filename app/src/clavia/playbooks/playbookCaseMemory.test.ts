// LB-1171 (obj-lb-playbook.save-chat-id.r.a-deleted-chat-clears-the-id): a deleted chat is no
// playbook's remembered chat any more, so the next Edit with chat never opens it.
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { forgetChatEverywhere } from './playbookCaseMemory'

// as PlaybookAgentThread keeps it
const key = (memory: string) => `lb.playbookCase.${memory}`
const rememberCase = (memory: string, id: string) => localStorage.setItem(key(memory), id)
const knownCase = (memory: string) => localStorage.getItem(key(memory)) ?? undefined

function fakeStorage() {
  const m = new Map<string, string>()
  return {
    get length() {
      return m.size
    },
    key: (i: number) => [...m.keys()][i] ?? null,
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => void m.set(k, v),
    removeItem: (k: string) => void m.delete(k),
    clear: () => m.clear(),
  }
}

beforeEach(() => {
  vi.stubGlobal('localStorage', fakeStorage())
})

describe('the chat a playbook remembers', () => {
  it('is forgotten for every playbook and person that kept a deleted chat, and only for those', () => {
    rememberCase('pb-1.u1', 'c-gone')
    rememberCase('pb-2.u2', 'c-gone')
    rememberCase('pb-3.u1', 'c-live')
    localStorage.setItem('other.key', 'c-gone')
    forgetChatEverywhere('c-gone')
    expect(knownCase('pb-1.u1')).toBeUndefined()
    expect(knownCase('pb-2.u2')).toBeUndefined()
    expect(knownCase('pb-3.u1')).toBe('c-live')
    expect(localStorage.getItem('other.key')).toBe('c-gone')
  })
  it('does not throw when storage is blocked', () => {
    vi.stubGlobal('localStorage', {
      get length(): number {
        throw new Error('blocked')
      },
    })
    expect(() => forgetChatEverywhere('c-1')).not.toThrow()
  })
})
