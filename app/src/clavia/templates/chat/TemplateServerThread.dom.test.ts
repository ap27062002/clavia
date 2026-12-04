// @vitest-environment happy-dom
// LB-1556: a Templates flow's chat is Clavia's on the server. The copilot is faked: what is checked is what this
// screen owns — the runtime context naming the flow, the first message going once with its files attached, the cards
// read back from the conversation drawn with the app's own card components, Build these sent as the person's answer,
// and Apply calling Change apply-placeholders with the card's message, sending the person's answer, folding the card
// in its message and opening the Draft beside the chat.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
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
  // LB-1992: the template's Read get, as useTemplatePage answers it, and what the chat header was handed
  templateRead: { kind: 'loading' } as unknown,
  // whether the chat's own sharing lets the person in (CaseChatHeader's useCaseAccess)
  sharedOnChat: true,
  grants: [] as unknown[],
  // the empty rows the copilot leaves for messages it cannot draw (a legal_template card), by message id
  rows: [] as string[],
  // LB-1993: what the chat header was last handed: its quick link and its Outputs and files
  // LB-1993: the whole conversation the older-page reads answer from, and the `until` of each such read
  history: [] as unknown[],
  olderReads: [] as number[],
  // LB-1993: the person's Read get of each template, by key: an answer, 'refused', 'failed', or none (still loading)
  gets: {} as Record<string, unknown>,
  getKeys: [] as string[],
  header: undefined as { quickLink?: { name: string; open: () => void }; outputs?: { label: string; open: () => void }[] } | undefined,
  // the box's say over typed words, as the screen hands it to CopilotDock
  beforeSend: undefined as ((text: string) => boolean) | undefined,
}))

vi.mock('@unifyapps/app-builder-sdk/copilot.css', () => ({}))
vi.mock('@unifyapps/app-builder-sdk/copilot', () => ({
  CopilotProvider: ({ runtimeContext, children }: { runtimeContext?: unknown; children?: unknown }) => {
    shared.runtimeContext = runtimeContext
    return createElement('div', { 'data-testid': 'copilot' }, children as never)
  },
  CopilotChat: ({ onGeneratingResponseChange }: { onGeneratingResponseChange?: (on: boolean) => void }) => {
    shared.onGenerating = onGeneratingResponseChange
    return createElement(
      'div',
      null,
      ...shared.rows.map((id) => createElement('div', { key: id, 'data-message-type': 'brand' }, createElement('div', { 'data-message-id': id }))),
      createElement('textarea', null),
    )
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
const readConversation = async (_caseId: string, until?: number) => {
  // a read of an older page (LB-1993): the messages before `until`, the latest PAGE of them
  if (until !== undefined) {
    shared.olderReads.push(until)
    const before = (shared.history as { createdTime: number }[]).filter((m) => m.createdTime <= until)
    return { messages: before.slice(-50), runtimeContext: {}, generating: false }
  }
  shared.readCount++
  return { messages: shared.reads.length ? shared.reads.shift()! : shared.messages, runtimeContext: {}, generating: false }
}
vi.mock('@/data/copilotCase', () => ({ PAGE: 50, useReadConversation: () => readConversation }))
vi.mock('@/data/templateCall', () => ({
  TEMPLATE_READS: 'legal-template',
  templateRetry: () => false,
  useTemplateCalls: () => undefined,
  templateWritten: () => undefined,
  callTemplate: async (_binding: unknown, params: Record<string, unknown>) => {
    // the header's read of a template as the person (LB-1993): the template page's own Read get
    if (params.op === 'get') {
      const key = String(params.key)
      shared.getKeys.push(key)
      const got = shared.gets[key]
      if (got === 'refused') throw Object.assign(new Error('You do not have access to this template.'), { code: 'not-allowed' })
      if (got === 'failed') throw new Error('The template service did not answer.')
      if (got === undefined) return new Promise(() => undefined)
      return got
    }
    if (params.artifactId === 'doc_bad') throw new Error('These blanks were already applied.')
    shared.calls.push(params)
    return { key: 'tpl-new', name: 'Mutual NDA', version: 1 }
  },
}))
vi.mock('@/clavia/assistant/agent', () => ({ CLAVIA_AGENT_ID: 'agent-1', CLAVIA_COPILOT: {}, CLAVIA_REPLY_ACTIONS: {} }))
vi.mock('@/clavia/chat/CopilotDock', () => ({
  default: ({ beforeSend }: { beforeSend?: (text: string) => boolean }) => {
    shared.beforeSend = beforeSend
    return createElement('div', { 'data-testid': 'composer' })
  },
}))
vi.mock('@/clavia/chat/chatStart', () => ({ CONVERSATION_PLACEHOLDER: 'Write a message…' }))
vi.mock('@/clavia/chat/ClaviaAvatars', () => ({ default: () => null }))
vi.mock('@/clavia/chat/CaseChatHeader', async () => {
  const { useEffect } = await import('react')
  const { useNavigate } = await import('react-router-dom')
  // as the real header does: a chat whose sharing names the person nowhere, with no grant from the app, goes Home
  function CaseChatHeader({
    onHide,
    onCanSend,
    grant,
    quickLink,
    outputs,
  }: {
    onHide?: (hide: boolean) => void
    onCanSend?: (canSend: boolean) => void
    grant?: { canSend: boolean }
    quickLink?: { name: string; open: () => void }
    outputs?: { label: string; open: () => void }[]
  }) {
    shared.grants.push(grant)
    shared.header = { quickLink, outputs }
    const navigate = useNavigate()
    const denied = !shared.sharedOnChat && !grant
    const canSend = shared.sharedOnChat || !!grant?.canSend
    useEffect(() => {
      onCanSend?.(canSend)
      onHide?.(denied)
      if (denied) navigate('/', { replace: true })
    }, [onHide, onCanSend, canSend, denied, navigate])
    return null
  }
  return { default: CaseChatHeader }
})
vi.mock('@/clavia/templates/page/pageRead', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/clavia/templates/page/pageRead')>()),
  useTemplatePage: () => shared.templateRead,
}))

const { default: TemplateServerThread } = await import('./TemplateServerThread')
const { useArtifactStore } = await import('@/clavia/artifact/artifactStore')
const { useClaviaChange } = await import('@/clavia/templates/chat/claviaChange')

/** The person's Read get of a template, as the server answers someone who may see it. */
const seen = (key: string, name: string) => ({ template: { id: `e_${key}`, key, name, status: 'draft' }, rights: { seeDraft: true } })

/** Read get of tpl-abc as the server answers it: the chat it keeps, and the person's rights on it. */
function keptRead(chatId: string | undefined, rights: Record<string, unknown>, status = 'draft') {
  return { kind: 'ready', id: 'tpl-abc', server: true, wording: false, rights, answer: { template: { id: 'tpl-abc', key: 'tpl-abc', status, chatId }, rights } }
}
const ADMIN = { admin: true, legal: true, seeDraft: true, change: true, manage: true }
const EDITOR = { role: 'editor', legal: true, seeDraft: true, change: true }
const COMMENTER = { role: 'commenter', seeDraft: true, comment: true }
const STRANGER = { legal: true, see: true, seeDraft: false }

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
        QueryClientProvider,
        { client: new QueryClient({ defaultOptions: { queries: { retry: false } } }) },
        createElement(
          MemoryRouter,
          { initialEntries: [entry] },
          createElement(
            Routes,
            null,
            createElement(Route, { path: '/chat/:threadId', element: createElement(TemplateServerThread, { threadId }) }),
            createElement(Route, { path: '/', element: createElement('p', { 'data-testid': 'home' }, 'Home') }),
          ),
        ),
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
  shared.rows = []
  shared.runtimeContext = undefined
  shared.sharedOnChat = true
  shared.grants = []
  shared.header = undefined
  shared.gets = {}
  shared.getKeys = []
  shared.history = []
  shared.olderReads = []
  shared.beforeSend = undefined
  useClaviaChange.setState({ started: {}, ended: {}, lit: {} })
  shared.templateRead = keptRead('case-9', { owner: true, seeDraft: true, change: true })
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
    // a card applied while no answer was sent (LB-2138) has no counts to fold with: no "Applied" line
    expect(host.textContent).not.toContain('Applied')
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

  // conv.template-drafting.r.after-apply-the-card-folds: Apply names the card's message, sends the
  // person's answer once, and the card folds in its message to the Applied line, which opens the rows to read
  it('the placeholders card shows the file’s values; Apply calls Change, sends the answer, folds and opens the Draft beside', async () => {
    shared.chatId = 'case-1'
    shared.messages = [PLACEHOLDERS]
    shared.rows = ['m10']
    await render({ pathname: '/chat/tpl-ses-upload', search: '?case=case-1' }, 'tpl-ses-upload')
    // the card sits in the message that posted it
    expect(host.querySelector('[data-message-id="m10"] .tb')?.textContent).toContain('Acme Holdings Ltd')
    expect(host.textContent).not.toContain('Northwind')
    await act(async () => button('Apply 1 Placeholder')!.click())
    expect(shared.calls).toEqual([
      {
        op: 'apply-placeholders',
        artifactId: 'doc_1',
        cardMessageId: 'm10',
        rows: [ROWS[0], ROWS[1]],
        target: { mode: 'new', draftName: 'Mutual NDA' },
        caseId: 'case-1',
      },
    ])
    expect(shared.sent).toEqual([{ message: 'Placeholders: 1 applied, 1 kept as written' }])
    expect(button('Apply 1 Placeholder')).toBeUndefined()
    const fold = host.querySelector('[data-message-id="m10"] .tb.is-folded')
    expect(fold?.textContent).toBe('Applied 1 placeholder · 1 kept as written')
    const sum = fold!.querySelector('button')!
    await act(async () => sum.click())
    expect(sum.getAttribute('aria-expanded')).toBe('true')
    const rows = [...host.querySelectorAll('[data-message-id="m10"] .tb-group .tb-r')]
    expect(rows.map((r) => [r.querySelector('.tb-vt')?.textContent, r.querySelector('.tb-ph-t')?.textContent, r.classList.contains('is-off')])).toEqual([
      ['Acme Holdings Ltd', 'Counterparty', false],
      ['30 days', 'Notice period', true],
    ])
    // read only: every tick is off, no name can be typed in
    expect(rows.every((r) => (r.querySelector('.tb-cb') as HTMLButtonElement).disabled)).toBe(true)
    expect(host.querySelector('[data-message-id="m10"] [contenteditable="plaintext-only"]')).toBeNull()
    expect(useArtifactStore.getState().open?.artifact).toEqual({ type: 'Template', props: { templateId: 'tpl-new' } })
  })

  it('with every row ticked the answer and the line leave out the kept part', async () => {
    shared.chatId = 'case-2'
    shared.messages = [card(10, 'Mutual NDA', { kind: 'placeholders', artifactId: 'doc_1', rows: ROWS.map((r) => ({ ...r, on: true })), target: { mode: 'new' } })]
    await render({ pathname: '/chat/tpl-ses-upload', search: '?case=case-2' }, 'tpl-ses-upload')
    await act(async () => button('Apply 2 Placeholders')!.click())
    expect(shared.sent).toEqual([{ message: 'Placeholders: 2 applied' }])
    expect(host.querySelector('.tb.is-folded')?.textContent).toBe('Applied 2 placeholders')
  })

  it('a refused Apply sends nothing and keeps the card', async () => {
    shared.chatId = 'case-3'
    shared.messages = [card(10, 'Mutual NDA', { kind: 'placeholders', artifactId: 'doc_bad', rows: ROWS, target: { mode: 'new' } })]
    await render({ pathname: '/chat/tpl-ses-upload', search: '?case=case-3' }, 'tpl-ses-upload')
    await act(async () => button('Apply 1 Placeholder')!.click())
    expect(shared.sent).toEqual([])
    expect(button('Apply 1 Placeholder')).toBeDefined()
    expect(host.textContent).not.toContain('Applied')
  })

  it('reopened, the card folds again with the rows the server kept on it', async () => {
    shared.chatId = 'case-4'
    const applied = { on: 1, kept: 1, rows: [{ name: 'Client', value: 'Acme Holdings Ltd', on: true }, { name: 'Notice period', value: '30 days', on: false }], at: '2026-12-04T09:00:00Z' }
    shared.messages = [
      { messageId: 'p1', messageType: 'Fan', createdTime: 1, text: 'Turn this into a template.' },
      card(10, 'Mutual NDA', { kind: 'placeholders', artifactId: 'doc_1', rows: ROWS, target: { mode: 'new' }, applied }),
      { messageId: 'p2', messageType: 'Fan', createdTime: 12, text: 'Placeholders: 1 applied, 1 kept as written' },
      card(20, 'Mutual NDA Template', { kind: 'template', templateKey: 'tpl-made', artifactId: 'doc_1', version: 1 }),
    ]
    shared.rows = ['m10', 'm20']
    await render({ pathname: '/chat/tpl-ses-upload', search: '?case=case-4' }, 'tpl-ses-upload')
    expect(button('Apply 1 Placeholder')).toBeUndefined()
    const fold = host.querySelector('[data-message-id="m10"] .tb.is-folded')
    expect(fold?.textContent).toBe('Applied 1 placeholder · 1 kept as written')
    await act(async () => fold!.querySelector('button')!.click())
    // the renamed row, as the person left it
    expect([...host.querySelectorAll('[data-message-id="m10"] .tb-ph-t')].map((x) => x.textContent)).toEqual(['Client', 'Notice period'])
    expect(shared.sent).toEqual([])
  })

  it('reopened, an older card with no applied folds from the person’s answer', async () => {
    shared.chatId = 'case-6'
    shared.messages = [
      { messageId: 'p1', messageType: 'Fan', createdTime: 1, text: 'Turn this into a template.' },
      PLACEHOLDERS,
      card(11, 'Mutual NDA', { kind: 'template', templateKey: 'tpl-made', artifactId: 'doc_1', version: 1 }),
      { messageId: 'p2', messageType: 'Fan', createdTime: 12, text: 'Placeholders: 1 applied, 1 kept as written' },
    ]
    await render({ pathname: '/chat/tpl-ses-upload', search: '?case=case-6' }, 'tpl-ses-upload')
    expect(host.querySelector('.tb.is-folded')?.textContent).toBe('Applied 1 placeholder · 1 kept as written')
  })

  // conv.template-drafting.r.typed-apply-words-apply: typed apply words apply the list as it is, the words themselves
  // are the answer; other words go to Clavia
  it('typed apply words apply the card and go as the answer; other words do not apply', async () => {
    shared.chatId = 'case-7'
    shared.messages = [PLACEHOLDERS]
    await render({ pathname: '/chat/tpl-ses-upload', search: '?case=case-7' }, 'tpl-ses-upload')
    expect(shared.beforeSend?.('use Client instead')).toBe(false)
    expect(shared.calls).toEqual([])
    let took: boolean | undefined
    await act(async () => {
      took = shared.beforeSend?.('looks good')
      await new Promise((r) => setTimeout(r, 20))
    })
    expect(took).toBe(true)
    expect(shared.calls).toEqual([expect.objectContaining({ op: 'apply-placeholders', artifactId: 'doc_1', cardMessageId: 'm10' })])
    expect(shared.sent).toEqual([{ message: 'looks good' }])
    expect(host.querySelector('.tb.is-folded')?.textContent).toBe('Applied 1 placeholder · 1 kept as written')
  })

  // LB-2139 (conv.template-drafting.r.how-the-name-is-set): Apply makes the new template under its type and "Template";
  // the server adds the number a taken name gets
  it('Apply names a new template by its type and "Template", not the file', async () => {
    shared.chatId = 'case-12'
    shared.messages = [card(10, 'Acme NDA', { kind: 'placeholders', artifactId: 'doc_1', rows: ROWS, target: { mode: 'new', draftName: 'Acme NDA', type: 'mutual_nda' } })]
    await render({ pathname: '/chat/tpl-ses-upload', search: '?case=case-12' }, 'tpl-ses-upload')
    await act(async () => button('Apply 1 Placeholder')!.click())
    expect(shared.calls).toHaveLength(1)
    expect(shared.calls[0]).toMatchObject({ op: 'apply-placeholders', target: { mode: 'new', draftName: 'Mutual NDA Template', type: 'mutual_nda' } })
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

  // LB-1994: a chat that made two templates is kept by both; Edit with Chat on the first opens with the first beside
  // it, and the cards read back from its history never switch the panel to the other one
  it('Edit with Chat keeps the pressed template beside the chat while the history is read back', async () => {
    shared.chatId = 'case-ch'
    const a = card(20, 'Vendor MSA', { kind: 'template', templateKey: 'tpl-a', artifactId: 'doc_a', version: 1 })
    const b = card(21, 'Order Form', { kind: 'template', templateKey: 'tpl-b', artifactId: 'doc_b', version: 1 })
    shared.messages = [{ messageId: 'p1', messageType: 'Fan', createdTime: 1 }, PLACEHOLDERS, a, b]
    await render({ pathname: '/chat/tpl-ses-edit-tpl-a', search: '?case=case-ch' }, 'tpl-ses-edit-tpl-a')
    expect(useArtifactStore.getState().open?.artifact).toEqual({ type: 'Template', props: { templateId: 'tpl-a' } })
    // a reply that made no template ends: still the pressed one
    shared.messages = [...shared.messages, { messageId: 'p2', messageType: 'Fan', createdTime: 30 }, { messageId: 'b2', messageType: 'Bot', createdTime: 31 }]
    await act(async () => shared.onGenerating?.(true))
    await act(async () => shared.onGenerating?.(false))
    await act(async () => new Promise((r) => setTimeout(r, 50)))
    expect(useArtifactStore.getState().open?.artifact).toEqual({ type: 'Template', props: { templateId: 'tpl-a' } })
  })

  it('Edit with Chat on the second template opens the second, not the last one the chat made', async () => {
    shared.chatId = 'case-ch'
    const a = card(20, 'Vendor MSA', { kind: 'template', templateKey: 'tpl-a', artifactId: 'doc_a', version: 1 })
    const b = card(21, 'Order Form', { kind: 'template', templateKey: 'tpl-b', artifactId: 'doc_b', version: 1 })
    const c = card(22, 'DPA (EU)', { kind: 'template', templateKey: 'tpl-c', artifactId: 'doc_c', version: 1 })
    shared.messages = [a, b, c]
    await render({ pathname: '/chat/tpl-ses-edit-tpl-b', search: '?case=case-ch' }, 'tpl-ses-edit-tpl-b')
    expect(useArtifactStore.getState().open?.artifact).toEqual({ type: 'Template', props: { templateId: 'tpl-b' } })
  })

  it('in a chat opened by Edit with Chat, a template a reply of this visit makes opens beside it', async () => {
    shared.chatId = 'case-ch'
    const a = card(20, 'Vendor MSA', { kind: 'template', templateKey: 'tpl-a', artifactId: 'doc_a', version: 1 })
    const b = card(21, 'Order Form', { kind: 'template', templateKey: 'tpl-b', artifactId: 'doc_b', version: 1 })
    shared.messages = [a, b]
    await render({ pathname: '/chat/tpl-ses-edit-tpl-a', search: '?case=case-ch' }, 'tpl-ses-edit-tpl-a')
    const made = card(41, 'Order Form (UK)', { kind: 'template', templateKey: 'tpl-new', artifactId: 'doc_n', version: 1 })
    shared.messages = [a, b, { messageId: 'p2', messageType: 'Fan', createdTime: 40 }, made]
    await act(async () => shared.onGenerating?.(true))
    await act(async () => shared.onGenerating?.(false))
    await act(async () => new Promise((r) => setTimeout(r, 50)))
    expect(useArtifactStore.getState().open?.artifact).toEqual({ type: 'Template', props: { templateId: 'tpl-new' } })
  })

  it('a reopened chat whose first read answered empty treats a card a later read brings as made in this visit, not history', async () => {
    shared.chatId = 'case-empty'
    // the first read answers no message (the chat is new, or still loading)
    shared.reads = [[]]
    await render({ pathname: '/chat/tpl-ses-edit-tpl-a', search: '?case=case-empty' }, 'tpl-ses-edit-tpl-a')
    expect(useArtifactStore.getState().open?.artifact).toEqual({ type: 'Template', props: { templateId: 'tpl-a' } })
    const made = card(41, 'Order Form (UK)', { kind: 'template', templateKey: 'tpl-new', artifactId: 'doc_n', version: 1 })
    shared.messages = [{ messageId: 'p2', messageType: 'Fan', createdTime: 40 }, made]
    await act(async () => shared.onGenerating?.(true))
    await act(async () => shared.onGenerating?.(false))
    await act(async () => new Promise((r) => setTimeout(r, 50)))
    // in an Edit with Chat chat a history card never opens; a card of this visit does
    expect(useArtifactStore.getState().open?.artifact).toEqual({ type: 'Template', props: { templateId: 'tpl-new' } })
  })

  // LB-2019: the reply that made templates carries one card for each, in the thread under the reply; the first opens
  // beside the chat, the others a click away; Open brings a template back after the panel was closed
  it('a reply that made two templates carries a card for each in the thread; the first opens; Open brings one back', async () => {
    shared.chatId = 'case-up'
    const fan = { messageId: 'p1', messageType: 'Fan', createdTime: 1 }
    const a = card(20, 'Vendor MSA', { kind: 'template', templateKey: 'tpl-a', artifactId: 'doc_a', version: 1 })
    const b = card(21, 'Order Form', { kind: 'template', templateKey: 'tpl-b', artifactId: 'doc_b', version: 1 })
    shared.rows = ['m20', 'm21']
    // a new chat of this screen: the reply ends with the two cards
    shared.messages = [fan, a, b]
    await render({ pathname: '/chat/tpl-ses-upload', state: { first: { text: 'Turn these 2 documents into templates.' } } }, 'tpl-ses-upload')
    const rowCard = (id: string) => host.querySelector(`[data-message-id="${id}"] .tc-made-card`)
    expect(rowCard('m20')?.textContent).toBe('Vendor MSATemplate · DraftOpen')
    expect(rowCard('m21')?.textContent).toBe('Order FormTemplate · DraftOpen')
    expect(useArtifactStore.getState().open?.artifact).toEqual({ type: 'Template', props: { templateId: 'tpl-a' } })
    // closed with ×: the first card's Open puts it back
    await act(async () => useArtifactStore.getState().close())
    expect(useArtifactStore.getState().open).toBeFalsy()
    await act(async () => (rowCard('m20') as HTMLButtonElement).click())
    expect(useArtifactStore.getState().open?.artifact).toEqual({ type: 'Template', props: { templateId: 'tpl-a' } })
    // the other is a click away
    await act(async () => (rowCard('m21') as HTMLButtonElement).click())
    expect(useArtifactStore.getState().open?.artifact).toEqual({ type: 'Template', props: { templateId: 'tpl-b' } })
  })

  it('after a reload the Describe chat still carries its template card, and Open opens it', async () => {
    shared.chatId = 'case-ds'
    const made = card(20, 'Mutual NDA (Sri Lanka)', { kind: 'template', templateKey: 'tpl-nda', artifactId: 'doc_1', version: 1 })
    shared.rows = ['m20']
    shared.messages = [{ messageId: 'p1', messageType: 'Fan', createdTime: 1 }, made]
    await render({ pathname: '/chat/tpl-ses-describe', search: '?case=case-ds' }, 'tpl-ses-describe')
    const btn = host.querySelector<HTMLButtonElement>('[data-message-id="m20"] .tc-made-card')
    expect(btn?.textContent).toBe('Mutual NDA (Sri Lanka)Template · DraftOpen')
    await act(async () => useArtifactStore.getState().close())
    await act(async () => btn!.click())
    expect(useArtifactStore.getState().open?.artifact).toEqual({ type: 'Template', props: { templateId: 'tpl-nda' } })
  })

  it('a card whose row the copilot does not leave is listed above the box after a short wait', async () => {
    shared.chatId = 'case-ds'
    shared.messages = [card(20, 'Mutual NDA', { kind: 'template', templateKey: 'tpl-nda', artifactId: 'doc_1', version: 1 })]
    await render({ pathname: '/chat/tpl-ses-describe', search: '?case=case-ds' }, 'tpl-ses-describe')
    expect(host.querySelector('.tc-made-card')).toBeNull()
    await act(async () => new Promise((r) => setTimeout(r, 2700)))
    expect(host.querySelector('.tc-made-lost .tc-made-card')?.textContent).toBe('Mutual NDATemplate · DraftOpen')
  })

  it('Apply of two groups opens only the first template made, and reads the conversation again for the cards', async () => {
    shared.chatId = 'case-1'
    const second = card(11, 'Order Form', { kind: 'placeholders', artifactId: 'doc_2', rows: ROWS, target: { mode: 'new', draftName: 'Order Form' } })
    shared.messages = [PLACEHOLDERS, second]
    await render({ pathname: '/chat/tpl-ses-upload', search: '?case=case-1' }, 'tpl-ses-upload')
    const reads = shared.readCount
    const opens: unknown[] = []
    const stop = useArtifactStore.subscribe((st) => void opens.push(st.open?.artifact))
    await act(async () => button('Apply 2 Placeholders')!.click())
    stop()
    expect(shared.calls.map((c) => c.artifactId)).toEqual(['doc_1', 'doc_2'])
    expect(opens.filter(Boolean)).toHaveLength(1)
    expect(shared.readCount).toBeGreaterThan(reads)
  })
})

// LB-1992: Edit with Chat on a template whose kept chat another person started. The chat's own share does not name
// the person; the template's rights decide (chat-thread.r.a-templates-conversation-is-read-by-its-templates-people).
describe('the chat a template keeps opens for the template’s people (LB-1992)', () => {
  const COMMENTER_LINE = 'You can comment on this template but not change it.'
  const openKept = async () => {
    shared.chatId = 'case-9'
    shared.sharedOnChat = false
    await render({ pathname: '/chat/tpl-ses-edit-tpl-abc', search: '?case=case-9' }, 'tpl-ses-edit-tpl-abc')
  }
  const home = () => host.querySelector('[data-testid="home"]')

  it('a Legal Admin stays in the chat, with the box to send and the template beside it', async () => {
    shared.templateRead = keptRead('case-9', ADMIN)
    await openKept()
    expect(home()).toBeNull()
    expect(shared.grants.at(-1)).toEqual({ canSend: true, canComment: true, canEdit: false, canDelete: false, canShare: false })
    expect(host.querySelector('[data-testid="composer"]')).not.toBeNull()
    expect(host.textContent).not.toContain(COMMENTER_LINE)
    expect(useArtifactStore.getState().open?.artifact).toEqual({ type: 'Template', props: { templateId: 'tpl-abc' } })
  })

  it('an Editor stays in the chat and may send', async () => {
    shared.templateRead = keptRead('case-9', EDITOR)
    await openKept()
    expect(home()).toBeNull()
    expect((shared.grants.at(-1) as { canSend: boolean }).canSend).toBe(true)
    expect(host.querySelector('[data-testid="composer"]')).not.toBeNull()
  })

  it('a Commenter reads it: no box to type in, and the box says why', async () => {
    shared.templateRead = keptRead('case-9', COMMENTER)
    await openKept()
    expect(home()).toBeNull()
    expect((shared.grants.at(-1) as { canSend: boolean }).canSend).toBe(false)
    expect(host.querySelector('[data-testid="composer"]')).toBeNull()
    expect(host.querySelector('.tc-shut[role="status"]')?.textContent).toBe(COMMENTER_LINE)
    expect(host.querySelector('[data-can-send]')?.getAttribute('data-can-send')).toBe('false')
  })

  it('an archived template’s chat says so in the box, for its owner too', async () => {
    shared.templateRead = keptRead('case-9', { owner: true, seeDraft: true, change: true, readOnly: true }, 'archived')
    shared.chatId = 'case-9'
    await render({ pathname: '/chat/tpl-ses-edit-tpl-abc', search: '?case=case-9' }, 'tpl-ses-edit-tpl-abc')
    expect(host.querySelector('[data-testid="composer"]')).toBeNull()
    expect(host.querySelector('.tc-shut')?.textContent).toBe('This template is archived. Restore it to a draft to change it.')
  })

  it('someone the template is not shared with, and not a Legal Admin, gets no grant and no chat', async () => {
    shared.templateRead = keptRead('case-9', STRANGER, 'published')
    await openKept()
    expect(shared.grants.every((g) => g === undefined)).toBe(true)
    expect(home()).not.toBeNull()
    expect(host.querySelector('[data-testid="copilot"]')).toBeNull()
  })

  it('a refused template read gives no grant either', async () => {
    shared.templateRead = { kind: 'no-access' }
    await openKept()
    expect(shared.grants.every((g) => g === undefined)).toBe(true)
    expect(home()).not.toBeNull()
  })

  it('the grant is for the template’s kept chat only, never another ?case=', async () => {
    shared.templateRead = keptRead('case-other', ADMIN)
    await openKept()
    expect(shared.grants.every((g) => g === undefined)).toBe(true)
    expect(home()).not.toBeNull()
  })

  it('a read that failed (a timeout) keeps “Opening this chat…”, gives no grant, sends nobody Home, and Try again reads again', async () => {
    const retry = vi.fn()
    shared.templateRead = { kind: 'failed', retry }
    vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval'] })
    try {
      await openKept()
      expect(home()).toBeNull()
      expect(host.querySelector('[data-testid="copilot"]')).toBeNull()
      expect(shared.grants).toEqual([])
      expect(host.textContent).toContain('Opening this chat…')
      await act(async () => button('Try again')!.click())
      expect(retry).toHaveBeenCalledTimes(1)
      // and it reads again on its own while the read keeps failing
      await act(async () => void vi.advanceTimersByTime(10_000))
      expect(retry).toHaveBeenCalledTimes(3)
      expect(home()).toBeNull()
    } finally {
      vi.useRealTimers()
    }
  })

  it('while the template’s rights are read the chat is not opened, so nobody is sent Home on a guess', async () => {
    shared.templateRead = { kind: 'loading' }
    await openKept()
    expect(home()).toBeNull()
    expect(host.querySelector('[data-testid="copilot"]')).toBeNull()
    expect(host.textContent).toContain('Opening this chat…')
  })
})

// LB-1983: when a reply ends, the template beside the chat reads its wording again (claviaChange.ts); the page beside
// does the read and the light (serverWording.dom.test.ts)
describe('a reply that ends tells the template beside the chat to read again (LB-1983)', () => {
  const ended = () => useClaviaChange.getState().ended

  it('a reply that ends in an Edit with Chat chat tells its template once', async () => {
    shared.chatId = 'case-9'
    await render({ pathname: '/chat/tpl-ses-edit-tpl-abc', search: '?case=case-9' }, 'tpl-ses-edit-tpl-abc')
    // opening the chat is not a reply that ended
    expect(ended()).toEqual({})
    await act(async () => shared.onGenerating?.(true))
    expect(ended()).toEqual({})
    await act(async () => shared.onGenerating?.(false))
    expect(ended()).toEqual({ 'tpl-abc': 1 })
  })

  it('nothing is told when the template beside the chat was closed', async () => {
    shared.chatId = 'case-9'
    await render({ pathname: '/chat/tpl-ses-edit-tpl-abc', search: '?case=case-9' }, 'tpl-ses-edit-tpl-abc')
    await act(async () => useArtifactStore.getState().close())
    await act(async () => shared.onGenerating?.(true))
    await act(async () => shared.onGenerating?.(false))
    expect(ended()).toEqual({})
  })

  it('nothing is told while the reply still runs, nor in a chat with no template beside it', async () => {
    await render({ pathname: '/chat/tpl-ses-describe', state: { first: { text: 'A mutual NDA under Sri Lanka law.' } } }, 'tpl-ses-describe')
    await act(async () => shared.onGenerating?.(true))
    expect(ended()).toEqual({})
    await act(async () => shared.onGenerating?.(false))
    expect(ended()).toEqual({})
  })
})

// LB-1993 (canvas.open-template.r.the-template-chats-header-brings-it-back): the template chat's header has
// Open <the template's name> and Outputs and files, as a playbook's chat has, each opening the template beside the chat
describe('the template chat’s header brings its template back (LB-1993)', () => {
  it('an Edit with Chat chat: Open <the template’s name> and Outputs and files open it beside the chat again', async () => {
    shared.chatId = 'case-9'
    shared.gets['tpl-abc'] = seen('tpl-abc', 'Supplier NDA')
    await render({ pathname: '/chat/tpl-ses-edit-tpl-abc', search: '?case=case-9' }, 'tpl-ses-edit-tpl-abc')
    expect(shared.header?.quickLink?.name).toBe('Supplier NDA')
    expect(shared.header?.outputs?.map((o) => o.label)).toEqual(['Supplier NDA · Template'])
    await act(async () => useArtifactStore.getState().close())
    await act(async () => shared.header!.quickLink!.open())
    expect(useArtifactStore.getState().open?.artifact).toEqual({ type: 'Template', props: { templateId: 'tpl-abc' } })
    await act(async () => useArtifactStore.getState().close())
    await act(async () => shared.header!.outputs![0]!.open())
    expect(useArtifactStore.getState().open?.artifact).toEqual({ type: 'Template', props: { templateId: 'tpl-abc' } })
  })

  it('a flow chat with no template yet has neither', async () => {
    await render({ pathname: '/chat/tpl-ses-describe', state: { first: { text: 'A mutual NDA under Sri Lanka law.' } } }, 'tpl-ses-describe')
    expect(shared.header).toBeDefined()
    expect(shared.header?.quickLink).toBeUndefined()
    expect(shared.header?.outputs).toBeUndefined()
  })

  it('an Upload chat that made two: the link names the one beside the chat, and Outputs and files lists both', async () => {
    shared.chatId = 'case-up'
    const fan = { messageId: 'p1', messageType: 'Fan', createdTime: 1 }
    const a = card(20, 'Vendor MSA', { kind: 'template', templateKey: 'tpl-a', artifactId: 'doc_a', version: 1 })
    const b = card(21, 'Order Form', { kind: 'template', templateKey: 'tpl-b', artifactId: 'doc_b', version: 1 })
    shared.messages = [fan, a, b]
    // the person's own reads of both answer (the header names only those)
    shared.gets['tpl-a'] = seen('tpl-a', 'Vendor MSA')
    shared.gets['tpl-b'] = seen('tpl-b', 'Order Form')
    await render({ pathname: '/chat/tpl-ses-upload', state: { first: { text: 'Turn these 2 documents into templates.' } } }, 'tpl-ses-upload')
    expect(shared.header?.quickLink?.name).toBe('Vendor MSA')
    expect(shared.header?.outputs?.map((o) => o.label)).toEqual(['Vendor MSA · Template', 'Order Form · Template'])
    await act(async () => useArtifactStore.getState().close())
    await act(async () => shared.header!.outputs![1]!.open())
    expect(useArtifactStore.getState().open?.artifact).toEqual({ type: 'Template', props: { templateId: 'tpl-b' } })
    // the link now names the template beside the chat
    expect(shared.header?.quickLink?.name).toBe('Order Form')
  })
  it('a template the person may not see is not named in the header (q.template-chat-header-name-for-unseen-template, safe default)', async () => {
    shared.chatId = 'case-hidden'
    const fan = { messageId: 'p1', messageType: 'Fan', createdTime: 1 }
    const c = card(30, 'Secret Merger NDA', { kind: 'template', templateKey: 'tpl-hidden', artifactId: 'doc_h', version: 1 })
    shared.messages = [fan, c]
    shared.gets['tpl-hidden'] = 'refused'
    await render({ pathname: '/chat/tpl-ses-upload', state: { first: { text: 'Turn this into a template.' } } }, 'tpl-ses-upload')
    expect(shared.getKeys).toContain('tpl-hidden')
    expect(shared.header?.quickLink).toBeUndefined()
    expect(shared.header?.outputs).toBeUndefined()
    expect(JSON.stringify(shared.header)).not.toContain('Secret Merger NDA')
  })

  it('after a reload, a chat that made 3 templates lists all 3 the person may see, read as them, with nothing in the store', async () => {
    shared.chatId = 'case-three'
    const fan = { messageId: 'p1', messageType: 'Fan', createdTime: 1 }
    shared.messages = [
      fan,
      card(20, 'Vendor MSA', { kind: 'template', templateKey: 'tpl-1', artifactId: 'doc_1', version: 1 }),
      card(21, 'Order Form', { kind: 'template', templateKey: 'tpl-2', artifactId: 'doc_2', version: 1 }),
      card(22, 'Supply Terms', { kind: 'template', templateKey: 'tpl-3', artifactId: 'doc_3', version: 1 }),
    ]
    shared.gets['tpl-1'] = seen('tpl-1', 'Vendor MSA (renamed)')
    shared.gets['tpl-2'] = seen('tpl-2', 'Order Form')
    shared.gets['tpl-3'] = seen('tpl-3', 'Supply Terms')
    await render({ pathname: '/chat/tpl-ses-upload', search: '?case=case-three' }, 'tpl-ses-upload')
    expect([...new Set(shared.getKeys)].sort()).toEqual(['tpl-1', 'tpl-2', 'tpl-3'])
    // the names are the reads' (a renamed template reads by its name now), never the cards' titles
    expect(shared.header?.outputs?.map((o) => o.label)).toEqual(['Vendor MSA (renamed) · Template', 'Order Form · Template', 'Supply Terms · Template'])
  })

  it('a refused read leaves that template out, a failed one too, and one still loading is not named yet', async () => {
    shared.chatId = 'case-mixed'
    const fan = { messageId: 'p1', messageType: 'Fan', createdTime: 1 }
    shared.messages = [
      fan,
      card(20, 'Vendor MSA', { kind: 'template', templateKey: 'tpl-1', artifactId: 'doc_1', version: 1 }),
      card(21, 'Board Minutes', { kind: 'template', templateKey: 'tpl-no', artifactId: 'doc_2', version: 1 }),
      card(22, 'Order Form', { kind: 'template', templateKey: 'tpl-err', artifactId: 'doc_3', version: 1 }),
      card(23, 'Supply Terms', { kind: 'template', templateKey: 'tpl-wait', artifactId: 'doc_4', version: 1 }),
    ]
    shared.gets['tpl-1'] = seen('tpl-1', 'Vendor MSA')
    shared.gets['tpl-no'] = 'refused'
    shared.gets['tpl-err'] = 'failed'
    // tpl-wait: its read never answers in this test
    await render({ pathname: '/chat/tpl-ses-upload', search: '?case=case-mixed' }, 'tpl-ses-upload')
    expect(shared.header?.outputs?.map((o) => o.label)).toEqual(['Vendor MSA · Template'])
    expect(shared.header?.quickLink?.name).toBe('Vendor MSA')
  })

  it('a brand-new Edit with Chat chat, with no id yet, names its template once the person’s read of it answers', async () => {
    let answer: (v: unknown) => void = () => undefined
    shared.gets['tpl-abc'] = new Promise((r) => (answer = r))
    await render({ pathname: '/chat/tpl-ses-edit-tpl-abc' }, 'tpl-ses-edit-tpl-abc')
    // the read is still going: nothing is named yet
    expect(shared.getKeys).toContain('tpl-abc')
    expect(shared.header?.quickLink).toBeUndefined()
    expect(shared.header?.outputs).toBeUndefined()
    await act(async () => answer(seen('tpl-abc', 'Supplier NDA')))
    await act(async () => new Promise((r) => setTimeout(r, 0)))
    expect(shared.header?.quickLink?.name).toBe('Supplier NDA')
    expect(shared.header?.outputs?.map((o) => o.label)).toEqual(['Supplier NDA · Template'])
  })

  // canvas.open-template.k.header-reads-50-messages: the header reads the older pages, and stores nothing
  it('a flow chat whose first template card sits 60 messages back still lists it, first', async () => {
    shared.chatId = 'case-long'
    // 120 messages: the first template card is message 60 from the end, a later one is in the latest page
    const words = (t: number) => ({ messageId: `w${t}`, messageType: t % 2 ? 'Fan' : 'Bot', createdTime: t })
    const all = Array.from({ length: 120 }, (_, i) => words(i + 1)) as unknown[]
    all[60] = card(61, 'Vendor MSA', { kind: 'template', templateKey: 'tpl-old', artifactId: 'doc_o', version: 1 })
    all[110] = card(111, 'Order Form', { kind: 'template', templateKey: 'tpl-new', artifactId: 'doc_n', version: 1 })
    shared.history = all
    shared.messages = all.slice(-50)
    // the template from the older page is read as the person too
    shared.gets['tpl-old'] = seen('tpl-old', 'Vendor MSA')
    shared.gets['tpl-new'] = seen('tpl-new', 'Order Form')
    await render({ pathname: '/chat/tpl-ses-upload', search: '?case=case-long' }, 'tpl-ses-upload')
    // the page before message 71, then the one before message 21, which is not full: no more
    expect(shared.olderReads).toEqual([70, 20])
    expect(shared.getKeys).toContain('tpl-old')
    expect(shared.header?.outputs?.map((o) => o.label)).toEqual(['Vendor MSA · Template', 'Order Form · Template'])
    await act(async () => useArtifactStore.getState().close())
    await act(async () => shared.header!.outputs![0]!.open())
    expect(useArtifactStore.getState().open?.artifact).toEqual({ type: 'Template', props: { templateId: 'tpl-old' } })
  })

  it('an Edit with Chat chat reads no older page: it names only its own template', async () => {
    shared.chatId = 'case-9'
    const words = (t: number) => ({ messageId: `w${t}`, messageType: 'Bot', createdTime: t })
    shared.history = Array.from({ length: 80 }, (_, i) => words(i + 1))
    shared.messages = (shared.history as unknown[]).slice(-50)
    await render({ pathname: '/chat/tpl-ses-edit-tpl-abc', search: '?case=case-9' }, 'tpl-ses-edit-tpl-abc')
    expect(shared.olderReads).toEqual([])
  })
})
