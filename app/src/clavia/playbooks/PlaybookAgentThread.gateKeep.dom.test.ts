// @vitest-environment happy-dom
// Below 1000 px a page drawn in the conversation's place keeps the whole main area and the docked
// side view steps aside (LB-1418, dec.2026-11-30.the-narrow-gate-keeps-the-main-area). The page's
// half is the flag its own `useGateHoldsMainArea` sets on `.main`: this file mounts the real hook
// through PlaybookAgentThread, so the loader that says it is opening the chat and the page that
// says the chat could not be checked are proved to hold it, and the ordinary conversation to
// release it. The gate's own flag is measured in the browser; gateMainArea.test.ts holds the
// flag and the media rule.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const STORED_CHAT = 'e_stored_chat_123'
const PLAYBOOK_KEY = 'eb-mutual-nda-playbook-chargepoint'

const shared = vi.hoisted(() => ({ resolves: false }))

vi.mock('@unifyapps/app-builder-sdk/copilot.css', () => ({}))
vi.mock('@unifyapps/app-builder-sdk/copilot', () => ({
  CopilotProvider: ({ children }: { children?: unknown }) => createElement('div', { 'data-testid': 'copilot-provider' }, children as never),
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
vi.mock('@/clavia/chat/CaseChatHeader', () => ({
  default: ({ onHide }: { onHide?: (hiding: boolean) => void }) => {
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
let main: HTMLElement

async function renderAt(path: string) {
  const app = document.createElement('div')
  app.className = 'cv-app'
  main = document.createElement('div')
  main.className = 'main'
  app.appendChild(main)
  document.body.appendChild(app)
  host = main
  root = createRoot(main)
  await act(async () => {
    root.render(
      createElement(
        MemoryRouter,
        { initialEntries: [path] },
        createElement(Routes, null, createElement(Route, { path: '/chat/:threadId', element: createElement(PlaybookAgentThread, { playbookKey: PLAYBOOK_KEY }) })),
      ),
    )
  })
}

beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  vi.useFakeTimers()
  shared.resolves = false
})
afterEach(async () => {
  vi.useRealTimers()
  await act(async () => root.unmount())
  document.body.innerHTML = ''
})

describe('PlaybookAgentThread: a page in the conversation\'s place holds the main area (LB-1418)', () => {
  it('holds it while the chat is being looked up and while the chat could not be checked, and releases it on leaving', async () => {
    await renderAt(`/chat/pb-ses-${PLAYBOOK_KEY}?case=${STORED_CHAT}`)
    expect(host.textContent).toContain('Opening this chat…')
    expect(main.dataset.gate).toBe('on')

    await act(async () => {
      await vi.advanceTimersByTimeAsync(8000)
    })
    expect(host.textContent).toContain('This chat could not be checked.')
    expect(main.dataset.gate).toBe('on')

    const before = main.dataset.gate
    await act(async () => root.unmount())
    expect(before).toBe('on')
    expect(main.dataset.gate).toBeUndefined()
  })

  it('leaves the ordinary conversation alone: no flag once access is settled', async () => {
    shared.resolves = true
    await renderAt(`/chat/pb-ses-${PLAYBOOK_KEY}?case=${STORED_CHAT}`)
    expect(host.querySelector('[data-testid="copilot-chat"]')?.parentElement?.hasAttribute('hidden')).toBe(false)
    expect(main.dataset.gate).toBeUndefined()
  })
})