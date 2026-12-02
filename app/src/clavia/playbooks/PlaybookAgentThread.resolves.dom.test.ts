// @vitest-environment happy-dom
// LB-913 round 3, found on QA: a Commenter by link on a playbook's chat (its own stored chat,
// not the `?case=` fallback) saw the chat area spin forever — "Opening this chat…" never
// cleared. Reproduced here as the shape most likely to hang for a non-owner: the lookup for the
// playbook's latest conversation (`useRecentCases`) never settles. The guard must still resolve,
// using the playbook's own STORED chat id, well within `LOOKUP_TIMEOUT_MS` — never a blank page
// that would go on to make a second, untracked chat (the bug the previous round fixed).
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const STORED_CHAT = 'e_stored_chat_123'
const PLAYBOOK_KEY = 'eb-mutual-nda-playbook-chargepoint'

vi.mock('@unifyapps/app-builder-sdk/copilot.css', () => ({}))
vi.mock('@unifyapps/app-builder-sdk/copilot', () => ({
  CopilotProvider: ({ chatId, children }: { chatId?: string; children?: unknown }) =>
    createElement('div', { 'data-testid': 'copilot-provider', 'data-chat-id': chatId ?? '' }, children as never),
  CopilotChat: () => null,
  useCopilotActions: () => ({ sendMessage: () => undefined }),
  useCopilotStatus: () => ({ chatId: undefined, isGenerating: false }),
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
  // the exact hang this test reproduces: a non-owner's own recent-cases read never settles
  useRecentCases: () => ({ cases: [], isLoading: true, isError: false, hasMore: false }),
  useRereadCaseLists: () => () => undefined,
}))
vi.mock('@/clavia/assistant/agent', () => ({ CLAVIA_AGENT_ID: 'agent-1', CLAVIA_COPILOT: {} }))
vi.mock('@/clavia/chat/CopilotDock', () => ({ default: () => null }))
vi.mock('@/clavia/chat/chatStart', () => ({ CONVERSATION_PLACEHOLDER: 'Write a message…' }))
// the header's access check answers "allowed" at once, as the real one does for the chat's owner
vi.mock('@/clavia/chat/CaseChatHeader', async () => {
  const { useEffect } = await import('react')
  function CaseChatHeader({ onHide }: { onHide?: (hide: boolean) => void }) {
    useEffect(() => onHide?.(false), [onHide])
    return null
  }
  return { default: CaseChatHeader }
})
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
})
afterEach(async () => {
  vi.useRealTimers()
  await act(async () => root.unmount())
  host.remove()
  document.body.innerHTML = ''
})

describe('PlaybookAgentThread: the guard resolves even when the lookup never settles (LB-913 round 3)', () => {
  it('a non-owner opening the playbook bare (no ?case=) is held on "Opening this chat…" at first, then moves on to the stored chat once the lookup gives up', async () => {
    await renderAt(`/chat/pb-ses-${PLAYBOOK_KEY}`)
    // PageLoader's `label` is its `aria-label` (a screen reader's words, no visible text)
    expect(host.querySelector('[role="status"]')?.textContent).toBe('Opening this chat…')
    expect(host.querySelector('[data-testid="copilot-provider"]')).toBeNull()

    // LOOKUP_TIMEOUT_MS (5000ms): useLatestCase gives up on the stuck lookup and trusts the
    // playbook's own stored chat id directly
    await act(async () => {
      await vi.advanceTimersByTimeAsync(5000)
    })

    expect([...host.querySelectorAll('[role="status"]')].some((e) => e.textContent === 'Opening this chat…')).toBe(false)
    const provider = host.querySelector('[data-testid="copilot-provider"]')
    expect(provider).not.toBeNull()
    expect(provider?.getAttribute('data-chat-id')).toBe(STORED_CHAT)
  })
})
