// @vitest-environment happy-dom
// What New Chat's dock sends (LB-1750, chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section):
// a Create mode and a model pick ride on ONE message in ONE createCaseParams, and a message with no
// mode carries no create key. The copilot is faked and the send's own input read back; the composer,
// the + menu and the Create rows are the real ones.
//
// The trap this test exists for: modelSendParams already returns a createCaseParams object, so
// spreading it and also writing createCaseParams in one object literal would keep only the last and
// silently drop the model pick or the Create kind.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { TooltipProvider } from '@/components/ui/tooltip'

const shared = vi.hoisted(() => ({
  sent: [] as Record<string, unknown>[],
  // the answering agent's standard-action records: none unless a test turns tools on (LB-1764)
  tools: undefined as Record<string, boolean> | undefined,
}))

vi.mock('@unifyapps/app-builder-sdk/copilot.css', () => ({}))
vi.mock('@unifyapps/app-builder-sdk/copilot', () => ({
  useCopilotActions: () => ({ sendMessage: (m: Record<string, unknown>) => void shared.sent.push(m), stopResponse: () => undefined }),
  useCopilotStatus: () => ({ isGenerating: false, chatId: 'new' }),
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

vi.mock('@/clavia/assistant/agent', () => ({ CLAVIA_AGENT_ID: 'agent-1' }))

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

// the agent's own reads: the standard tools a test sets, no skills, every Create kind on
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
// the tenant's models: m1 enabled, so the picker shows and the send carries the pick
vi.mock('@/data/chatModels', () => ({
  useChatModelPick: () => ({ models: [{ id: 'm1', name: 'One' }], loading: false, failed: false, show: true, pick: 'm1', setPick: () => undefined }),
}))

const { default: CopilotDock } = await import('./CopilotDock')

let root: Root
let host: HTMLElement

beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  shared.sent.length = 0
  shared.tools = undefined
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
})

afterEach(async () => {
  await act(async () => root.unmount())
  document.body.innerHTML = ''
})

const box = () => document.querySelector<HTMLElement>('.ri-box')!
const send = () => document.querySelector<HTMLButtonElement>('button[aria-label="Send"]')!
/** the + control: Add files on the opening box, Add once the box is docked under the conversation */
const plus = () => document.querySelector<HTMLButtonElement>('button[aria-label="Add files"], button[aria-label="Add"]')!

async function openDocument() {
  await act(async () => plus().click())
  const row = [...document.querySelectorAll<HTMLButtonElement>('.plusmenu button[role="menuitem"]')].find((b) => b.textContent === 'Document')!
  await act(async () => row.click())
}

/** Tick a tool in the + menu; `shared.tools` must offer it first. */
async function tickTool(name: string) {
  await act(async () => plus().click())
  const row = [...document.querySelectorAll<HTMLButtonElement>('.plusmenu button[role="menuitemcheckbox"]')].find((b) => b.textContent === name)!
  await act(async () => row.click())
}

const typeWords = async (words: string) => {
  await act(async () => {
    box().textContent = words
    box().dispatchEvent(new InputEvent('input', { bubbles: true }))
  })
}

const chips = () => [...document.querySelectorAll<HTMLElement>('.ctx-chip .cn')].map((c) => c.textContent)

const renderDock = async () => {
  await act(async () => {
    // the chip row's tooltips need the app's provider (TruncatedText, @/components/ui/tooltip)
    root.render(createElement(TooltipProvider, null, createElement(MemoryRouter, null, createElement(CopilotDock, { home: true, fresh: true }))))
  })
  // the copilot's own input panel, a sibling of the dock inside its container: without it the dock
  // refuses every send (sendRefusal 'no-panel'), which is not what this test is about
  const chat = document.createElement('div')
  chat.setAttribute('data-own-composer', 'true')
  const panel = document.createElement('div')
  panel.setAttribute('data-name', 'copilot-input-panel')
  const editor = document.createElement('div')
  editor.className = 'ProseMirror'
  panel.appendChild(editor)
  chat.appendChild(panel)
  host.appendChild(chat)
}

describe('New Chat sends a Create mode with the model pick', () => {
  it('carries ONE createCaseParams with both the model and the Create kind', async () => {
    await renderDock()
    await openDocument()
    await act(async () => send().click())
    expect(shared.sent).toHaveLength(1)
    expect(shared.sent[0]!.createCaseParams).toEqual({
      settings: { taskExecutionModel: 'm1' },
      messageContext: { create: { type: 'DOCUMENT' } },
    })
    // the words still lead with the mode
    expect(shared.sent[0]!.message).toBe('Create document')
  })

  it('carries no create kind at all when no mode is on', async () => {
    await renderDock()
    await act(async () => {
      box().textContent = 'summarise the MSA'
      box().dispatchEvent(new InputEvent('input', { bubbles: true }))
    })
    await act(async () => send().click())
    expect(shared.sent).toHaveLength(1)
    expect(shared.sent[0]!.createCaseParams).toEqual({ settings: { taskExecutionModel: 'm1' } })
  })
})

describe('New Chat sends the ticked tools with the message (LB-1764)', () => {
  it('turns web search on for the sent request, and sends none while no tool is on', async () => {
    shared.tools = { webSearch: true, deepResearch: false }
    await renderDock()
    await typeWords('what is a vendor NDA')
    await act(async () => send().click())
    // no tool ticked: the request carries no tools at all
    expect(shared.sent).toHaveLength(1)
    expect(shared.sent[0]!.createCaseParams).toEqual({ settings: { taskExecutionModel: 'm1' } })
    // ticked: web search rides on the same one createCaseParams
    await tickTool('Web search')
    await typeWords('and the notice period?')
    await act(async () => send().click())
    expect(shared.sent).toHaveLength(2)
    expect(shared.sent[1]!.createCaseParams).toEqual({
      settings: { taskExecutionModel: 'm1' },
      defaultTools: { webSearch: true, deepResearch: false, documentVision: false, enableKnowledge: false, generateImageTool: false },
    })
  })

  it('turns deep research on for the sent request', async () => {
    shared.tools = { webSearch: false, deepResearch: true }
    await renderDock()
    await tickTool('Deep research')
    await typeWords('compare the two MSAs')
    await act(async () => send().click())
    expect(shared.sent).toHaveLength(1)
    expect(shared.sent[0]!.createCaseParams).toEqual({
      settings: { taskExecutionModel: 'm1' },
      defaultTools: { webSearch: false, deepResearch: true, documentVision: false, enableKnowledge: false, generateImageTool: false },
    })
  })

  it('keeps the tick on after a send, so the next message carries the tool again', async () => {
    shared.tools = { webSearch: true, deepResearch: false }
    await renderDock()
    await tickTool('Web search')
    expect(chips()).toEqual(['Web search'])
    await typeWords('the Kestrel cap')
    await act(async () => send().click())
    expect(shared.sent).toHaveLength(1)
    // the tick stays on after the send
    expect(chips()).toEqual(['Web search'])
    await typeWords('and the notice period?')
    await act(async () => send().click())
    expect(shared.sent).toHaveLength(2)
    expect((shared.sent[1]!.createCaseParams as { defaultTools?: Record<string, boolean> }).defaultTools?.webSearch).toBe(true)
  })
})
