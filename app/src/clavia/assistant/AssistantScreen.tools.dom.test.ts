// @vitest-environment happy-dom
// Submit with AI's opening hands its ticked tools to the box that replaces it (LB-1764,
// chat-thread.ask.r.pills-are-flattened-into-the-text): a tool ticked in the opening's box rides on
// its own send AND stays on in the docked box, so the first message typed after the opening carries
// it too. The copilot is faked and every send's input read back; the composer, the + menu and the
// keepTools handoff (AssistantScreen's ref) are the real ones.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { TooltipProvider } from '@/components/ui/tooltip'

const shared = vi.hoisted(() => ({
  sent: [] as Record<string, unknown>[],
  // the copilot's status: the opening goes once a message shows (isEmpty false), as the real one does
  status: { chatId: 'new', isGenerating: false, isEmpty: true },
  // the answering agent's standard-action records: none unless a test turns tools on
  tools: undefined as Record<string, boolean> | undefined,
}))

vi.mock('@unifyapps/app-builder-sdk/copilot.css', () => ({}))
vi.mock('@unifyapps/app-builder-sdk/copilot', () => ({
  CopilotProvider: ({ children }: { children?: unknown }) => createElement('div', { 'data-testid': 'copilot-provider' }, children as never),
  // the chat's own box: the dock refuses a send without its input panel, so the mock draws one
  CopilotChat: () =>
    createElement(
      'div',
      { 'data-name': 'copilot-input-panel' },
      createElement('div', { className: 'ProseMirror' }, 'the conversation'),
    ),
  useCopilotActions: () => ({
    sendMessage: (m: Record<string, unknown>) => {
      shared.sent.push(m)
      shared.status = { chatId: 'new', isGenerating: false, isEmpty: false }
    },
    stopResponse: () => undefined,
  }),
  useCopilotStatus: () => shared.status,
}))

vi.mock('@unifyapps/app-builder-sdk/hooks/upload', () => ({
  useUppy: () => ({
    files: [],
    isUploading: false,
    isReady: true,
    error: undefined,
    addFiles: () => Promise.resolve([]),
    removeFile: () => undefined,
    clearFiles: () => undefined,
    retryFile: () => undefined,
  }),
}))

vi.mock('@/clavia/assistant/agent', () => ({ CLAVIA_AGENT_ID: 'agent-1', CLAVIA_COPILOT: {}, CLAVIA_REPLY_ACTIONS: [] }))

vi.mock('@/clavia/chat/useSharePoint', () => ({
  useSharePoint: () => ({ row: 'unavailable', baseUrl: undefined, refetchToken: async () => '', connect: () => undefined }),
}))

vi.mock('@/data/organizationConnections', () => ({
  useOrganizationConnections: () => ({ loading: false, failed: false, answer: { success: true } }),
}))
vi.mock('@/data/cloudDrives', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data/cloudDrives')>()
  return { ...actual, useCloudCopyFile: () => async () => ({}) }
})

vi.mock('@/data/composerPlatform', () => ({
  useAgentStandardTools: () => shared.tools,
  useAgentSkills: () => ({ data: undefined, isLoading: false }),
  useAgentCreateTools: () => ({ createDocxOrPdf: true, createPPTX: true, createExcel: true }),
}))

vi.mock('@/data/repositoryPicker', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data/repositoryPicker')>()
  return { ...actual, useRepositoryCopyToChat: () => async () => ({ files: [], failed: [] }) }
})

vi.mock('@/clavia/chat/tagSources', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/clavia/chat/tagSources')>()
  return { ...actual, useTagSources: () => ({ people: [], kinds: [], loading: false, problems: [] }) }
})

vi.mock('@/data/improvePrompt', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data/improvePrompt')>()
  return { ...actual, useImprovePrompt: () => async () => ({ kind: 'same' }) }
})

vi.mock('@/data/composerEvents', () => ({ useComposerEvent: () => () => undefined }))
vi.mock('@/clavia/chat/prompts/usePromptAccess', () => ({ usePromptAccess: () => ({ allowed: false, me: {} }) }))
vi.mock('@/data/prompts', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data/prompts')>()
  return { ...actual, useOfferCalls: () => ({ check: async () => false, answer: async () => ({}) }), usePromptList: () => ({ pinned: [], rest: [] }) }
})
vi.mock('@/data/signedInUser', () => ({ useSignedInUser: () => ({ loading: false, userId: 'u1' }) }))
vi.mock('@/data/chatModels', () => ({
  useChatModelPick: () => ({ models: [], loading: false, failed: false, show: false, pick: 'auto', setPick: () => undefined }),
}))

// the screen's own reads: none of them is what this test is about
vi.mock('@/clavia/assistant/RequestChatCard', () => ({ default: () => null, RequestChatBridge: () => null }))
vi.mock('@/clavia/chat/CaseChatHeader', () => ({ CaseSendWatch: () => null }))
vi.mock('@/clavia/chat/CostButton', () => ({ default: () => null }))
vi.mock('@/clavia/chat/RenameChatDialog', () => ({ default: () => null }))
vi.mock('@/clavia/chat/ShareChat', () => ({ Ic: () => null, ShareButton: () => null }))
vi.mock('@/clavia/chat/ChatComments', () => ({ ChatCommentsPanel: () => null, CommentsButton: () => null }))
vi.mock('@/clavia/chat/caseControls', () => ({ useCaseControls: () => undefined }))
vi.mock('@/data/chatShare', () => ({ hideConversationWhile: () => false }))
vi.mock('@/clavia/chat/generatingChange', () => ({ useGeneratingChange: () => () => undefined }))
vi.mock('@/clavia/playbooks/ImportAgentPlaybook', () => ({ default: () => null }))
vi.mock('@/clavia/playbooks/playbookChat', () => ({ NEW_PLAYBOOK: 'pb-mutual-nda' }))
vi.mock('@/clavia/chat/ClaviaAvatars', () => ({ default: () => null }))
vi.mock('@/clavia/chat/SkippedAnswers', () => ({ default: () => null }))
vi.mock('@/clavia/chat/PlaybookCards', () => ({ default: () => null }))
vi.mock('@/clavia/assistant/useChatDraft', () => ({ useChatDraft: () => undefined }))
vi.mock('@/clavia/artifact/viewers/ChatRequestArtifact', () => ({ CHAT_REQUEST_D: '' }))
vi.mock('@/clavia/artifact/getArtifactState', () => ({ chatRequestArtifact: () => ({ type: 'ChatRequest', props: {} }) }))
vi.mock('@/clavia/intake/requestDraft', () => ({ STARTS: ['We need an NDA with a new partner'] }))
vi.mock('@/data/chatCase', () => ({
  useRecentCases: () => ({ cases: [], isLoading: false, isError: false, hasMore: false }),
  useRereadCaseLists: () => () => undefined,
}))

const { default: AssistantScreen } = await import('./AssistantScreen')

let root: Root
let host: HTMLElement

beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  shared.sent.length = 0
  shared.status = { chatId: 'new', isGenerating: false, isEmpty: true }
  shared.tools = undefined
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
})

afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
  document.body.innerHTML = ''
})

const box = () => document.querySelector<HTMLElement>('.ri-box')!
const send = () => document.querySelector<HTMLButtonElement>('button[aria-label="Send"]')!
const plus = () => document.querySelector<HTMLButtonElement>('button[aria-label="Add files"], button[aria-label="Add"]')!
const chips = () => [...document.querySelectorAll<HTMLElement>('.ctx-chip .cn')].map((c) => c.textContent)

const typeWords = async (words: string) => {
  await act(async () => {
    box().textContent = words
    box().dispatchEvent(new InputEvent('input', { bubbles: true }))
  })
}

const tickTool = async (name: string) => {
  await act(async () => plus().click())
  const row = [...document.querySelectorAll<HTMLButtonElement>('.plusmenu button[role="menuitemcheckbox"]')].find((b) => b.textContent === name)!
  await act(async () => row.click())
}

const render = async () => {
  await act(async () => {
    root.render(
      createElement(
        TooltipProvider,
        null,
        createElement(MemoryRouter, null, createElement(AssistantScreen, null)),
      ),
    )
  })
}

describe('Submit with AI hands the opening\'s ticked tools to the docked box (LB-1764)', () => {
  it('sends the tick on the opening message, and the docked box carries it again', async () => {
    shared.tools = { webSearch: true, deepResearch: false }
    await render()
    await tickTool('Web search')
    expect(chips()).toEqual(['Web search'])
    await typeWords('we need an NDA with a new partner')
    await act(async () => send().click())
    // the opening's own send carries the tool
    expect(shared.sent).toHaveLength(1)
    expect((shared.sent[0]!.createCaseParams as { defaultTools?: Record<string, boolean> }).defaultTools?.webSearch).toBe(true)
    // the opening goes and the docked box takes the next message, with the tick still on
    await act(async () => {
      await new Promise((r) => setTimeout(r, 0))
    })
    expect(document.querySelector('.lb-copilot-dock')).not.toBeNull()
    expect(chips()).toEqual(['Web search'])
    await typeWords('and the notice period?')
    await act(async () => send().click())
    expect(shared.sent).toHaveLength(2)
    expect((shared.sent[1]!.createCaseParams as { defaultTools?: Record<string, boolean> }).defaultTools?.webSearch).toBe(true)
  })
})
