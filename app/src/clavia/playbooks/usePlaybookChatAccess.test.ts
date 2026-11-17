// `needsChatFallback`, the pure gate behind `usePlaybookChatAccess` (LB-913, shared by
// PlaybookChatGate and the docked PlaybookArtifact panel beside it, so the two never disagree).

import { describe, expect, it } from 'vitest'

import { needsChatFallback } from '@/clavia/playbooks/usePlaybookChatAccess'

const RIGHTS = { canSend: true, canComment: true }

describe('needsChatFallback (LB-913)', () => {
  it('the stored chat is still loading: never read the fallback yet', () => {
    expect(needsChatFallback({ chatLoading: true, chatRights: undefined, asked: 'e_asked', stored: 'e_stored' })).toBe(false)
  })

  it('the stored chat already grants rights: no fallback needed', () => {
    expect(needsChatFallback({ chatLoading: false, chatRights: RIGHTS, asked: 'e_asked', stored: 'e_stored' })).toBe(false)
  })

  it('nothing asked in the address (no `?case=`, e.g. the /playbooks/<key> page): no fallback', () => {
    expect(needsChatFallback({ chatLoading: false, chatRights: undefined, asked: undefined, stored: 'e_stored' })).toBe(false)
  })

  it('the address asks for the stored chat itself: nothing to fall back to, it already failed', () => {
    expect(needsChatFallback({ chatLoading: false, chatRights: undefined, asked: 'e_stored', stored: 'e_stored' })).toBe(false)
  })

  it('the stored chat failed, and the address names a different case: worth trying the fallback', () => {
    expect(needsChatFallback({ chatLoading: false, chatRights: undefined, asked: 'e_asked', stored: 'e_stored' })).toBe(true)
  })

  it('no stored chat at all, but a case is asked for: still worth trying', () => {
    expect(needsChatFallback({ chatLoading: false, chatRights: undefined, asked: 'e_asked', stored: undefined })).toBe(true)
  })
})
