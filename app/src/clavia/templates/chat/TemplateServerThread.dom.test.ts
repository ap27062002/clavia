// @vitest-environment happy-dom
// LB-1556: a Templates flow's chat is Clavia's on the server. The copilot is faked: what is checked is what this
// screen owns — the runtime context naming the flow, the first message going once with its files attached, the cards
// read back from the conversation drawn with the app's own card components, Build these sent as the person's answer,
// and Apply calling Change apply-placeholders, folding the card and opening the Draft beside the chat.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const shared = vi.hoisted(() => ({
  sent: [] as { message?: string; attachments?: { name: string }[] }[],
  runtimeContext: undefined as unknown,
  chatId: 'new' as string,
  messages: [] as unknown[],
  calls: [] as Record<string, unknown>[],
  uploaded: [] as string[],
  // reads answered in turn, before `messages` (each read takes the next one)
  reads: [] as unknown[][],
  readCount: 0,
  onGenerating: undefined as ((on: boolean) => void) | undefined,
}))

vi.mock('@unifyapps/app-builder-sdk/copilot.css', () => ({}))
vi.mock('@unifyapps/app-builder-sdk/copilot', () => ({
  CopilotProvider: ({ runtimeContext, children }: { runtimeContext?: unknown; children?: unknown }) => {
    shared.runtimeContext = runtimeContext
    return createElement('div', { 'data-testid': 'copilot' }, children as never)
  },
  CopilotChat: ({ onGeneratingResponseChange }: { onGeneratingResponseChange?: (on: boolean) => void }) => {
    shared.onGenerating = onGeneratingResponseChange
    return createElement('div', null, createElement('textarea', null))
  },
  useCopilotActions: () => ({ sendMessage: (m: { message?: string }) => void shared.sent.push(m) }),
  useCopilotStatus: () => ({ chatId: shared.chatId, isGenerating: false }),
}))
vi.mock('@unifyapps/app-builder-sdk/hooks/upload', () => ({
  useUppy: () => ({
    isReady: true,
    files: [],
    addFiles: async (files: File[]) => {
      shared.uploaded.push(...files.map((f) => f.name))
      return files.map((f, i) => ({ id: `u${i}`, name: f.name, size: f.size, type: f.type, status: 'success', progress: 100, url: `/api/file/${f.name}`, key: `k/${f.name}` }))
    },
  }),
}))
const readConversation = async () => {
  shared.readCount++
  return { messages: shared.reads.length ? shared.reads.shift()! : shared.messages, runtimeContext: {}, generating: false }
}
vi.mock('@/data/copilotCase', () => ({ useReadConversation: () => readConversation }))
vi.mock('@/data/templateCall', () => ({
  useTemplateCalls: () => undefined,
  templateWritten: () => undefined,
  callTemplate: async (_binding: unknown, params: Record<string, unknown>) => {
    shared.calls.push(params)
    return { key: 'tpl-new', name: 'Mutual NDA', version: 1 }
  },
}))
vi.mock('@/clavia/assistant/agent', () => ({ CLAVIA_AGENT_ID: 'agent-1', CLAVIA_COPILOT: {}, CLAVIA_REPLY_ACTIONS: {} }))
vi.mock('@/clavia/chat/CopilotDock', () => ({ default: () => createElement('div', { 'data-testid': 'composer' }) }))
vi.mock('@/clavia/chat/chatStart', () => ({ CONVERSATION_PLACEHOLDER: 'Write a message…' }))
vi.mock('@/clavia/chat/ClaviaAvatars', () => ({ default: () => null }))
vi.mock('@/clavia/chat/CaseChatHeader', async () => {
  const { useEffect } = await import('react')
  function CaseChatHeader({ onHide, onCanSend }: { onHide?: (hide: boolean) => void; onCanSend?: (canSend: boolean) => void }) {
    useEffect(() => {
      onCanSend?.(true)
      onHide?.(false)
    }, [onHide, onCanSend])
    return null
  }
  return { default: CaseChatHeader }
})

const { default: TemplateServerThread } = await import('./TemplateServerThread')
const { useArtifactStore } = await import('@/clavia/artifact/artifactStore')

const card = (at: number, fileName: string, pageInputs: Record<string, unknown>) => ({
  messageId: `m${at}`,
  messageType: 'Bot',
  createdTime: at,
  previewDetails: { canvas: { type: 'legal_template', props: { fileName, pageInputs } } },
})
const ROWS = [
  { name: 'Counterparty', example: 'e.g. Northwind Ltd', find: ['Acme Holdings Ltd'], on: true, count: 2 },
  { name: 'Notice period', example: 'e.g. 30 days', find: ['30 days'], on: false },
]
const PLACEHOLDERS = card(10, 'Mutual NDA', { kind: 'placeholders', artifactId: 'doc_1', rows: ROWS, target: { mode: 'new', draftName: 'Mutual NDA' } })

let root: Root
let host: HTMLElement
async function render(entry: { pathname: string; search?: string; state?: unknown }, threadId: string) {
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
  await act(async () => {
    root.render(
      createElement(
        MemoryRouter,
        { initialEntries: [entry] },
        createElement(Routes, null, createElement(Route, { path: '/chat/:threadId', element: createElement(TemplateServerThread, { threadId }) })),
      ),
    )
  })
  // the read after mount, the upload and the send's poll
  await act(async () => new Promise((r) => setTimeout(r, 120)))
}
const button = (words: string) => [...host.querySelectorAll('button')].find((b) => b.textContent?.trim() === words)

beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  shared.sent = []
  shared.calls = []
  shared.uploaded = []
  shared.messages = []
  shared.reads = []
  shared.readCount = 0
  shared.chatId = 'new'
  shared.runtimeContext = undefined
  sessionStorage.clear()
  useArtifactStore.getState().close()
})
afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
  document.body.innerHTML = ''
})

describe('TemplateServerThread (LB-1556)', () => {
  it('an Upload chat names its flow, sends the first message once with the files attached', async () => {
    const file = new File(['x'], 'Mutual_NDA.docx', { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' })
    await render({ pathname: '/chat/tpl-ses-upload', state: { first: { text: 'Turn this into a template.', files: [file] } } }, 'tpl-ses-upload')
    expect(shared.runtimeContext).toEqual({ templateChat: 'upload' })
    expect(shared.uploaded).toEqual(['Mutual_NDA.docx'])
    expect(shared.sent).toHaveLength(1)
    expect(shared.sent[0]).toMatchObject({ message: 'Turn this into a template.', attachments: [{ name: 'Mutual_NDA.docx', source: 'k/Mutual_NDA.docx', sourceType: 'CLOUD_STORAGE', fileType: 'docx' }] })
  })

  // LB-1678: a contract picked from the Repository is already up (Copy To Chat): it goes with the computer's files as
  // an attachment, and the runtime context names it by its Repository id, for Clavia's {file, repositoryId}
  it('an Extract chat sends a Repository contract as an attachment and names it by its Repository id', async () => {
    const file = new File(['x'], 'Acme_NDA.pdf', { type: 'application/pdf' })
    const repo = { id: 'e_copy', name: 'Northwind_MSA.pdf', url: '/api/file/e_copy', source: '/api/file/e_copy', sourceType: 'URL', fileType: 'pdf', size: 9, type: 'FILE', mimeType: 'application/pdf' }
    const first = { text: 'Build templates from these 2 signed contracts.', files: [file], attachments: [repo], repository: [{ name: 'Northwind_MSA.pdf', repositoryId: 'e_doc1' }] }
    await render({ pathname: '/chat/tpl-ses-extract', state: { first } }, 'tpl-ses-extract')
    expect(shared.runtimeContext).toEqual({ templateChat: 'extract', repositoryFiles: [{ name: 'Northwind_MSA.pdf', repositoryId: 'e_doc1' }] })
    expect(shared.uploaded).toEqual(['Acme_NDA.pdf'])
    expect(shared.sent).toHaveLength(1)
    expect(shared.sent[0]!.attachments!.map((a) => a.name)).toEqual(['Northwind_MSA.pdf', 'Acme_NDA.pdf'])
  })

  it('a first message of Repository contracts alone goes with no upload', async () => {
    const repo = { id: 'e_copy', name: 'Northwind_MSA.pdf', url: '/api/file/e_copy', source: '/api/file/e_copy', sourceType: 'URL', fileType: 'pdf', size: 9, type: 'FILE', mimeType: 'application/pdf' }
    const first = { text: 'Build a template from this signed contract.', attachments: [repo], repository: [{ name: 'Northwind_MSA.pdf', repositoryId: 'e_doc1' }] }
    await render({ pathname: '/chat/tpl-ses-extract', state: { first } }, 'tpl-ses-extract')
    expect(shared.uploaded).toEqual([])
    expect(shared.sent).toEqual([{ message: 'Build a template from this signed contract.', attachments: [repo] }])
  })

  // LB-1679: a History row of a template flow's chat opens here, on that conversation (/chat/tpl-ses-<flow>?case=…):
  // nothing is sent again, and the template the chat made opens beside it, its applied card not drawn again
  it('a flow chat reopened from History sends nothing, and opens the template it made beside it', async () => {
    shared.chatId = 'case-7'
    const made = card(20, 'Mutual NDA', { kind: 'template', templateKey: 'tpl-made', artifactId: 'doc_1', version: 1 })
    shared.messages = [PLACEHOLDERS, made]
    await render({ pathname: '/chat/tpl-ses-upload', search: '?case=case-7' }, 'tpl-ses-upload')
    expect(shared.runtimeContext).toEqual({ templateChat: 'upload' })
    expect(shared.sent).toEqual([])
    expect(useArtifactStore.getState().open?.artifact).toEqual({ type: 'Template', props: { templateId: 'tpl-made' } })
    expect(host.querySelector('.tb')).toBeNull()
  })

  it('a flow chat reopened from History draws the card that still waits', async () => {
    shared.chatId = 'case-8'
    shared.messages = [PLACEHOLDERS]
    await render({ pathname: '/chat/tpl-ses-upload', search: '?case=case-8' }, 'tpl-ses-upload')
    expect(shared.sent).toEqual([])
    expect(button('Apply 1 Placeholder')).toBeDefined()
  })

  it('an Edit with Chat chat names its template and opens it beside the chat', async () => {
    shared.chatId = 'case-9'
    await render({ pathname: '/chat/tpl-ses-edit-tpl-abc', search: '?case=case-9' }, 'tpl-ses-edit-tpl-abc')
    expect(shared.runtimeContext).toEqual({ templateKey: 'tpl-abc' })
    expect(useArtifactStore.getState().open?.artifact).toEqual({ type: 'Template', props: { templateId: 'tpl-abc' } })
    expect(shared.sent).toEqual([])
  })

  it('the placeholders card shows the file’s values; Apply calls Change, folds the card and opens the Draft beside', async () => {
    shared.chatId = 'case-1'
    shared.messages = [PLACEHOLDERS]
    await render({ pathname: '/chat/tpl-ses-upload', search: '?case=case-1' }, 'tpl-ses-upload')
    expect(host.querySelector('.tb')?.textContent).toContain('Acme Holdings Ltd')
    expect(host.textContent).not.toContain('Northwind')
    await act(async () => button('Apply 1 Placeholder')!.click())
    expect(shared.calls).toEqual([
      {
        op: 'apply-placeholders',
        artifactId: 'doc_1',
        rows: [ROWS[0], ROWS[1]],
        target: { mode: 'new', draftName: 'Mutual NDA' },
        caseId: 'case-1',
      },
    ])
    expect(host.querySelector('.tb-fold-t')?.textContent).toBe('Applied 1 placeholder · 1 kept as written')
    expect(button('Apply 1 Placeholder')).toBeUndefined()
    expect(useArtifactStore.getState().open?.artifact).toEqual({ type: 'Template', props: { templateId: 'tpl-new' } })
  })

  // QA, 1 Dec: the chat is known from the start, the first read lands before the card is posted (it answered no
  // messages), and the read when the reply ends finds the reply's words but not yet the card. Before the fix nothing
  // read again, so the card showed only after leaving the chat and coming back.
  it('the card posted after the reply’s words still shows, with no remount and nothing sent again', async () => {
    shared.chatId = 'case-5'
    const fan = { messageId: 'p1', messageType: 'Fan', createdTime: 1 }
    const words = { messageId: 'b1', messageType: 'Bot', createdTime: 5 }
    // mount: an empty read; reply ends: the words only; then the card (the settle read)
    shared.reads = [[], [fan, words]]
    shared.messages = [fan, words, { ...PLACEHOLDERS, createdTime: 6 }]
    await render({ pathname: '/chat/tpl-ses-upload', search: '?case=case-5' }, 'tpl-ses-upload')
    expect(host.querySelector('.tb')).toBeNull()
    await act(async () => shared.onGenerating?.(true))
    await act(async () => shared.onGenerating?.(false))
    await act(async () => new Promise((r) => setTimeout(r, 50)))
    expect(host.querySelector('.tb')).toBeNull()
    // the read a moment later finds it
    await act(async () => new Promise((r) => setTimeout(r, 1700)))
    expect(host.querySelector('.tb')?.textContent).toContain('Acme Holdings Ltd')
    expect(shared.sent).toEqual([])
    // and stops reading once it has
    const reads = shared.readCount
    await act(async () => new Promise((r) => setTimeout(r, 300)))
    expect(shared.readCount).toBe(reads)
  })

  it('a placeholders card a template card already used waits no more, and that template opens beside', async () => {
    shared.chatId = 'case-1'
    shared.messages = [PLACEHOLDERS, card(20, 'Mutual NDA', { kind: 'template', templateKey: 'tpl-made', artifactId: 'doc_1', version: 1 })]
    await render({ pathname: '/chat/tpl-ses-upload', search: '?case=case-1' }, 'tpl-ses-upload')
    expect(host.querySelector('.tb')).toBeNull()
    expect(useArtifactStore.getState().open?.artifact).toEqual({ type: 'Template', props: { templateId: 'tpl-made' } })
  })

  it('the grouping card: Build these and Use it anyway are the person’s answers', async () => {
    shared.chatId = 'case-2'
    shared.messages = [
      card(10, 'Build these', {
        kind: 'grouping',
        mode: 'extract',
        message: "I'd make 1 template from these 2 files:",
        groups: [{ name: 'Mutual NDA', files: ['a.pdf'] }],
        leftOut: [{ file: 'b.pdf', reason: 'it is not signed by every party', bringBack: 'use-it-anyway' }],
      }),
    ]
    await render({ pathname: '/chat/tpl-ses-extract', search: '?case=case-2' }, 'tpl-ses-extract')
    expect(host.textContent).toContain("I'd make 1 template from these 2 files:")
    await act(async () => button('Use it anyway')!.click())
    expect(shared.sent.map((m) => m.message)).toEqual(['Use it anyway: b.pdf'])
    // answered: no second press while the answer goes
    expect(button('Build these')!.disabled).toBe(true)
    expect(shared.calls).toEqual([])
  })

  it('Build these is the person’s answer', async () => {
    shared.chatId = 'case-3'
    shared.messages = [card(10, 'Build these', { kind: 'grouping', mode: 'upload', message: "I'd make 2 templates from these 2 files:", groups: [{ name: 'A', files: ['a.docx'] }, { name: 'B', files: ['b.docx'] }], leftOut: [] })]
    await render({ pathname: '/chat/tpl-ses-upload', search: '?case=case-3' }, 'tpl-ses-upload')
    await act(async () => button('Build these')!.click())
    expect(shared.sent.map((m) => m.message)).toEqual(['Build these'])
  })
})
