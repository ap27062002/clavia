// @vitest-environment happy-dom
// LB-1359: an archived playbook takes no change, so its chat must not offer a message at all —
// the box's place says "This playbook is archived. Restore it to a draft to change it." and no
// composer is drawn (chat-thread.playbook-thread.r.an-archived-playbooks-chat-takes-no-message).
// Before the fix the composer was drawn whatever the status, so a message went out and Clavia's
// reply claimed a change the import then refused.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const STORED_CHAT = 'e_stored_chat_123'
const PLAYBOOK_KEY = 'eb-mutual-nda-playbook-chargepoint'
const ARCHIVED_CHAT = 'This playbook is archived. Restore it to a draft to change it.'
const COMMENTER_CHAT = 'You can comment on this playbook but not change it.'

// the status the mocked playbook row reads: the test flips it between renders
const shared = vi.hoisted(() => ({ status: 'draft' as string, sent: [] as string[], sentFull: [] as Record<string, unknown>[], checkResolves: true, canSend: true }))

vi.mock('@unifyapps/app-builder-sdk/copilot.css', () => ({}))
vi.mock('@unifyapps/app-builder-sdk/copilot', () => ({
  CopilotProvider: ({ chatId, children }: { chatId?: string; children?: unknown }) =>
    createElement('div', { 'data-testid': 'copilot-provider', 'data-chat-id': chatId ?? '' }, children as never),
  // the copilot's own composer, which CSS hides but the DOM keeps (`data-own-composer` rules in
  // clavia.css): that textarea is what SendOnce looks for, so the real DOM has one on an archived
  // playbook too — the test does as the page does
  CopilotChat: () => createElement('div', { 'data-testid': 'copilot-chat' }, createElement('textarea', null), 'the conversation'),
  useCopilotActions: () => ({
    sendMessage: (m: Record<string, unknown>) => {
      shared.sent.push((m?.message as string) ?? '')
      shared.sentFull.push(m)
    },
  }),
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
    isOwner: () => true,
    usePlaybook: () => ({ playbook: { playbook_key: PLAYBOOK_KEY, chat_id: STORED_CHAT, name: 'Mutual NDA', status: shared.status }, loading: false }),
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
// the chat's own access check answers "allowed" at once, as it does for the playbook's owner.
// `shared.checkResolves` false is the check still out (or failed closed): the shut line must not
// be drawn then, or it would say the chat is read to a person whose access nobody has confirmed.
// `shared.canSend` false is a Commenter: the chat is theirs to read, and its box takes nothing
// (chat-thread.playbook-thread.r.a-commenter-reads-and-cannot-send).
vi.mock('@/clavia/chat/CaseChatHeader', async () => {
  const { useEffect } = await import('react')
  function CaseChatHeader({ onHide, onCanSend }: { onHide?: (hide: boolean) => void; onCanSend?: (canSend: boolean) => void }) {
    useEffect(() => {
      onCanSend?.(shared.canSend)
      if (shared.checkResolves) onHide?.(false)
    }, [onHide, onCanSend])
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
const CHAT_PATH = { pathname: `/chat/pb-ses-${PLAYBOOK_KEY}`, search: `?case=${STORED_CHAT}` }
async function render(entry: string | { pathname: string; search?: string; state?: unknown } = `/chat/pb-ses-${PLAYBOOK_KEY}?case=${STORED_CHAT}`) {
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
  await act(async () => {
    root.render(
      createElement(
        MemoryRouter,
        { initialEntries: [entry] },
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
  shared.status = 'draft'
  shared.sent = []
  shared.sentFull = []
  shared.checkResolves = true
  shared.canSend = true
  sessionStorage.clear()
})
afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
  document.body.innerHTML = ''
})

describe('PlaybookAgentThread: an archived playbook takes no message (LB-1359)', () => {
  it('draws no composer and says the playbook is archived, and a draft keeps its composer', async () => {
    shared.status = 'archived'
    await render()
    // the conversation stays readable
    expect(host.querySelector('[data-testid="copilot-chat"]')).not.toBeNull()
    // no box to type in, and the book's words in its place
    expect(host.querySelector('[data-testid="composer"]')).toBeNull()
    const shut = host.querySelector('[role="status"].pb-shut')
    expect(shut?.textContent).toBe(ARCHIVED_CHAT)

    await act(async () => root.unmount())
    host.remove()
    document.body.innerHTML = ''

    shared.status = 'draft'
    await render()
    expect(host.querySelector('[data-testid="composer"]')).not.toBeNull()
    expect(host.querySelector('.pb-shut')).toBeNull()
  })

  it('sends no brief on an archived playbook, and sends it on a draft', async () => {
    // the copilot's own textarea is in the DOM whatever the status (CSS only hides it), so the
    // brief is what would go — Send to Clavia lands here with `state.brief` (LB-1359)
    shared.status = 'archived'
    await render({ ...CHAT_PATH, state: { brief: 'Please confirm Term' } })
    await act(async () => {
      await new Promise((r) => setTimeout(r, 100))
    })
    expect(shared.sent).toEqual([])

    await act(async () => root.unmount())
    host.remove()
    document.body.innerHTML = ''

    shared.status = 'draft'
    await render({ ...CHAT_PATH, state: { brief: 'Please confirm Term' } })
    await act(async () => {
      await new Promise((r) => setTimeout(r, 100))
    })
    expect(shared.sent).toEqual(['Please confirm Term'])
  })

  it('draws no shut line while the chat access check has not answered', async () => {
    shared.checkResolves = false
    shared.status = 'archived'
    await render()
    expect(host.querySelector('.pb-shut')).toBeNull()
  })

  it('tells a Commenter why the box is not there, and draws it nothing to send', async () => {
    // a Commenter on a playbook that is not archived: the chat is theirs to read, and the box's
    // place says so (chat-thread.playbook-thread.r.a-commenter-reads-and-cannot-send)
    shared.canSend = false
    await render()
    expect(host.querySelector('[data-testid="copilot-chat"]')).not.toBeNull()
    expect(host.querySelector('[data-testid="composer"]')).toBeNull()
    expect(host.querySelector('[role="status"].pb-shut')?.textContent).toBe(COMMENTER_CHAT)

    // and a draft the person may send in keeps its own box, with no line
    await act(async () => root.unmount())
    host.remove()
    document.body.innerHTML = ''

    shared.canSend = true
    await render()
    expect(host.querySelector('[data-testid="composer"]')).not.toBeNull()
    expect(host.querySelector('.pb-shut')).toBeNull()
  })

  it('sends no brief for a Commenter', async () => {
    shared.canSend = false
    await render({ ...CHAT_PATH, state: { brief: 'Please confirm Term' } })
    await act(async () => {
      await new Promise((r) => setTimeout(r, 100))
    })
    expect(shared.sent).toEqual([])
  })

  it('carries the ticked tools on the brief (LB-1764)', async () => {
    // Build with AI's box ticks a tool, and its brief is sent by this path, which builds its own
    // message: the tools ride as createCaseParams.defaultTools or the tick reaches nobody
    const tools = { webSearch: true, deepResearch: false, documentVision: false, enableKnowledge: false, generateImageTool: false }
    await render({ ...CHAT_PATH, state: { brief: 'a vendor NDA playbook', extra: { defaultTools: tools } } })
    await act(async () => {
      await new Promise((r) => setTimeout(r, 100))
    })
    expect(shared.sent).toEqual(['a vendor NDA playbook'])
    expect(shared.sentFull[0]!.createCaseParams).toEqual({ defaultTools: tools })
  })

  it('sends no createCaseParams on a brief with no tool ticked', async () => {
    await render({ ...CHAT_PATH, state: { brief: 'a vendor NDA playbook' } })
    await act(async () => {
      await new Promise((r) => setTimeout(r, 100))
    })
    expect(shared.sentFull[0]!.createCaseParams).toBeUndefined()
  })
})
