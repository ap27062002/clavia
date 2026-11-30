// A rename moves only the case's last change, so a renamed chat must read Just now on the History
// page while it keeps its place under a newer chat (chat-thread.r.a-chats-age-is-said-short,
// chat-thread.r.newest-first). The age comes from caseMovedAt (the later of the two times); the
// order still comes from caseAt (the last message's time).
import { describe, expect, it } from 'vitest'
import { chatAge } from '@/clavia/history/chatAge'
import { HISTORY_ORDER, caseMovedAt, railRowsOf, type ChatCase } from '@/data/chatCase'

const NOW = new Date('2026-11-29T01:00:00Z').getTime()
const MINUTE = 60 * 1000

describe('a chat renamed after its last message', () => {
  const k1: ChatCase = { caseId: 'e_k1', summary: 'Chat renamed', lastFanMessageTime: NOW - 30 * MINUTE, modifiedTime: NOW }
  const k2: ChatCase = { caseId: 'e_k2', summary: 'Newer chat', lastFanMessageTime: NOW - MINUTE, modifiedTime: NOW - MINUTE }

  it('reads Just now on the History page', () => {
    const row = railRowsOf([k1], {}, false)[0]!
    expect(chatAge(row.at, NOW)).toBe('Just now')
  })

  it('keeps its place under the newer chat', () => {
    expect([k1, k2].sort(HISTORY_ORDER.recent).map((c) => c.caseId)).toEqual(['e_k2', 'e_k1'])
  })

  it('takes the later of the last message and the case change', () => {
    expect(caseMovedAt(k1)).toBe(NOW)
    expect(caseMovedAt({ caseId: 'e_3', lastFanMessageTime: NOW - MINUTE, modifiedTime: NOW - 30 * MINUTE })).toBe(NOW - MINUTE)
  })

  it('leaves a chat nobody renamed at its last message', () => {
    const row = railRowsOf([{ caseId: 'e_4', lastFanMessageTime: NOW - 30 * MINUTE }], {}, false)[0]!
    expect(chatAge(row.at, NOW)).toBe('30m ago')
  })

  it('says nothing for a chat with no time at all', () => {
    const row = railRowsOf([{ caseId: 'e_none' }], {}, false)[0]!
    expect(chatAge(row.at, NOW)).toBe('')
  })
})
