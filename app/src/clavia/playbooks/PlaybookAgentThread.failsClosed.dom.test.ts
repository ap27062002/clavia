// @vitest-environment happy-dom
// LB-913 round 4, found by the coordinator's grid: using `useGiveUpAfter` on the chat body's
// `hiding` FAILED OPEN -- after the timeout it showed the conversation even if the access check
// (CaseChatHeader's own) never resolved, which would undo PR #774's protection
// (chat-thread.r.only-the-starter-may-read-it) if that check ever genuinely hung.
//
// This file reproduces exactly that: a `CaseChatHeader` mock that never calls `onHide` at all
// (the access check hangs forever) and proves the fix fails CLOSED -- the conversation and
// composer stay unrendered, an error with Retry shows instead -- then proves Retry, once the
// check actually resolves, renders the conversation.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const STORED_CHAT = 'e_stored_chat_123'
const PLAYBOOK_KEY = 'eb-mutual-nda-playbook-chargepoint'

// shared with the CaseChatHeader mock below (vi.hoisted: the mock factory is hoisted above
// these const declarations, so it cannot otherwise close over them)
const shared = vi.hoisted(() => ({ resolves: false, mounts: 0 }))

vi.mock('@unifyapps/app-builder-sdk/copilot.css', () => ({}))
vi.mock('@unifyapps/app-builder-sdk/copilot', () => ({
  CopilotProvider: ({ chatId, children }: { chatId?: string; children?: unknown }) =>
    createElement('div', { 'data-testid': 'copilot-provider', 'data-chat-id': chatId ?? '' }, children as never),
  CopilotChat: () => createElement('div', { 'data-testid': 'copilot-chat' }, 'the conversation'),
  useCopilotActions: () => ({ sendMessage: () => undefined }),
  useCopilotStatus: () => ({ chatId: STORED_CHAT, isGenerating: false }),
}))
vi.mock('@unifyapps/app-builder-sdk/hooks/copilot', () => ({
  CopilotConfigType: { AIAgent: 'AIAgent' },
  useCopilotConfig: () => ({ isLoading: false, config: undefined }),
}))
vi.mock('@/data', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data')>()
  return {
    ...actual,
    ENTITY: { ...actual.ENTITY, playbook: 'playbook' },
    isOwner: () => false,
    usePlaybook: () => ({ playbook: { playbook_key: PLAYBOOK_KEY, chat_id: STORED_CHAT, name: 'Mutual NDA' }, loading: false }),
    usePlaybookClauses: () => ({ clauses: [] }),
    usePlaybookVersions: () => ({ versions: [] }),
    useRefresh: () => () => undefined,
    useSavePlaybookChatId: () => ({ saveChatId: async () => undefined }),
    useSignedInUser: () => ({ userId: '518614', loading: false }),
  }
})
vi.mock('@/data/copilotCase', () => ({ useReadConversation: () => async () => ({ messages: [], runtimeContext: {} }) }))
vi.mock('@/data/chatCase', () => ({
  useRecentCases: () => ({ cases: [], isLoading: false, isError: false, hasMore: false }),
  useRereadCaseLists: () => () => undefined,
}))
vi.mock('@/clavia/assistant/agent', () => ({ CLAVIA_AGENT_ID: 'agent-1', CLAVIA_COPILOT: {} }))
vi.mock('@/clavia/chat/CopilotDock', () => ({
  default: ({ hidden }: { hidden?: boolean }) => (hidden ? null : createElement('div', { 'data-testid': 'composer' }, 'composer')),
}))
vi.mock('@/clavia/chat/chatStart', () => ({ CONVERSATION_PLACEHOLDER: 'Write a message…' }))
// the access check itself: calls `onHide` once, at mount, ONLY if `shared.resolves` is true at
// that moment -- so a mount while it is false never calls `onHide` at all, the access check
// that never settles. Each mount (a fresh `key`, from Retry) counts, so the test can confirm
// Retry actually remounted it rather than reusing the hung instance.
vi.mock('@/clavia/chat/CaseChatHeader', () => ({
  default: ({ onHide }: { onHide?: (hiding: boolean) => void }) => {
    shared.mounts += 1
    if (shared.resolves) onHide?.(false)
    return null
  },
}))
vi.mock('@/clavia/chat/ClaviaAvatars', () => ({ default: () => null }))
vi.mock('@/clavia/chat/SkippedAnswers', () => ({ default: () => null }))
vi.mock('@/clavia/chat/PlaybookCards', () => ({ default: () => null }))
vi.mock('@/clavia/chat/generatingChange', () => ({ useGeneratingChange: () => () => undefined }))
vi.mock('@/clavia/playbooks/ImportAgentPlaybook', () => ({ default: () => null }))
vi.mock('@/clavia/playbooks/agentPlaybook', () => ({ CURRENT_PLAYBOOK_NOTE: '', playbookForAgent: () => ({}) }))

const { default: PlaybookAgentThread } = await import('./PlaybookAgentThread')

let root: Root
let host: HTMLElement
async function renderAt(path: string) {
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
  await act(async () => {
    root.render(
      createElement(
        MemoryRouter,
        { initialEntries: [path] },
        createElement(
          Routes,
          null,
          createElement(Route, { path: '/chat/:threadId', element: createElement(PlaybookAgentThread, { playbookKey: PLAYBOOK_KEY }) }),
        ),
      ),
    )
  })
}

beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  vi.useFakeTimers()
  shared.resolves = false
  shared.mounts = 0
})
afterEach(async () => {
  vi.useRealTimers()
  await act(async () => root.unmount())
  host.remove()
  document.body.innerHTML = ''
})

describe('PlaybookAgentThread: the access-check guard fails CLOSED (LB-913 round 4)', () => {
  it('the access check never resolves: the conversation and composer never render, an error with Retry shows after the timeout', async () => {
    await renderAt(`/chat/pb-ses-${PLAYBOOK_KEY}?case=${STORED_CHAT}`)
    // still checking: neither the conversation nor the error shows yet
    expect(host.querySelector('[data-testid="copilot-chat"]')?.parentElement?.hasAttribute('hidden')).toBe(true)
    expect(host.querySelector('[data-testid="composer"]')).toBeNull()
    expect(host.textContent).not.toContain('This chat could not be checked')

    // GUARD_TIMEOUT_MS passes with the access check still unresolved
    await act(async () => {
      await vi.advanceTimersByTimeAsync(8000)
    })

    // fails CLOSED: still hidden, never shown on a guess -- this is the exact regression
    // `useGiveUpAfter` on `hiding` would have caused (it would read `false` here)
    expect(host.querySelector('[data-testid="copilot-chat"]')?.parentElement?.hasAttribute('hidden')).toBe(true)
    expect(host.querySelector('[data-testid="composer"]')).toBeNull()
    expect(host.textContent).toContain('This chat could not be checked')
    const retry = Array.from(host.querySelectorAll('button')).find((b) => b.textContent === 'Retry')
    expect(retry).toBeTruthy()
  })

  it('Retry, once the access check actually resolves, renders the conversation and the composer', async () => {
    await renderAt(`/chat/pb-ses-${PLAYBOOK_KEY}?case=${STORED_CHAT}`)
    await act(async () => {
      await vi.advanceTimersByTimeAsync(8000)
    })
    expect(host.textContent).toContain('This chat could not be checked')
    const mountsBeforeRetry = shared.mounts

    // the check will resolve on the NEXT mount (the one Retry causes)
    shared.resolves = true
    const retry = Array.from(host.querySelectorAll('button')).find((b) => b.textContent === 'Retry')!
    act(() => retry.dispatchEvent(new MouseEvent('click', { bubbles: true })))

    // a fresh CaseChatHeader mount for the retry, which resolved immediately this time
    expect(shared.mounts).toBeGreaterThan(mountsBeforeRetry)
    expect(host.textContent).not.toContain('This chat could not be checked')
    expect(host.querySelector('[data-testid="copilot-chat"]')?.parentElement?.hasAttribute('hidden')).toBe(false)
    expect(host.querySelector('[data-testid="composer"]')).not.toBeNull()
  })
})
