// @vitest-environment happy-dom
// Area C on the server (LB-1550), drawn by the real page shell: a template the server read draws its draft's
// wording from the template's doc (template.artifactId) and types into it through Legal Template | Doc; the
// controls follow the server's rights; while the doc is read, or when it cannot be, the page says so and draws
// nothing of the stand-in. The server is faked here only (executeWorkflowNode → __fixtures__/fakeTemplateServer.ts).
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { TooltipProvider } from '@/components/ui/tooltip'
import { useTemplateStore } from '@/clavia/data/templateStore'
import { setLatency } from '@/clavia/templates/api/_shared'
import { forgetServerTemplates } from '@/clavia/templates/api/editorDoc'
import { fakeTemplateServer, type FakeServer } from '@/clavia/templates/api/__fixtures__/fakeTemplateServer'
import PageShell from '@/clavia/templates/page/PageShell'

vi.mock('sonner', () => ({
  toast: Object.assign(vi.fn(), { dismiss: vi.fn() }),
}))
vi.mock('@unifyapps/app-builder-sdk/hooks/workflow', async (real) => ({
  ...(await real<object>()),
  executeWorkflowNode: vi.fn(),
}))

const s = () => useTemplateStore.getState()
let host: HTMLDivElement
let root: Root
let server: FakeServer

const RIGHTS = {
  owner: true,
  legal: true,
  role: 'editor',
  seeDraft: true,
  change: true,
  editContent: true,
  manage: true,
  comment: true,
  readOnly: false,
  wordMode: false,
  clone: true,
}
const getAnswer = (rights: Record<string, unknown> = RIGHTS, status = 'draft') => ({
  ok: true,
  data: {
    template: {
      id: 'e_6b0c1',
      key: 'tpl-6b0c9f',
      name: 'Server NDA',
      status,
      owner: '518514',
      type: 'mutual_nda',
      language: 'English',
      jurisdiction: '',
      placeholderStyle: 'square',
      fields: [{ key: 'counterparty', name: 'Counterparty', example: '', places: 1 }],
      artifactId: 'doc1',
      lastUpdated: 1796000000000,
      createdOn: 1795000000000,
    },
    rights,
  },
})

const settle = () => act(async () => new Promise((r) => setTimeout(r, 0)))

beforeEach(async () => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  setLatency(0)
  s().reset()
  forgetServerTemplates()
  // what the in-memory stand-in holds under the same id must never be drawn
  host = document.createElement('div')
  host.className = 'cv-app'
  document.body.append(host)
  root = createRoot(host)
  server = fakeTemplateServer([
    { id: 'b1', md: '## Confidentiality', type: 'heading', level: 2 },
    { id: 'b2', md: 'This agreement is made with {{counterparty}}.' },
  ])
  server.get = getAnswer()
  const { executeWorkflowNode } = await import('@unifyapps/app-builder-sdk/hooks/workflow')
  vi.mocked(executeWorkflowNode).mockImplementation(async (request) => (await server.send(request)) as never)
})
afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
})

async function open() {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  })
  const routes = createElement(
    Routes,
    null,
    createElement(Route, {
      path: '/templates/:templateId',
      element: createElement(PageShell),
    }),
  )
  await act(async () =>
    root.render(
      createElement(
        QueryClientProvider,
        { client },
        createElement(TooltipProvider, null, createElement(MemoryRouter, { initialEntries: ['/templates/tpl-6b0c9f'] }, routes)),
      ),
    ),
  )
  // Read get lands, the page draws, the editor reads the doc
  for (let i = 0; i < 4; i++) await settle()
}

const paras = () => [...host.querySelectorAll<HTMLElement>('.mx-doc-body [data-block-id]')]
const chipText = () => host.querySelector('.mx-doc-body .mx-chip')?.textContent

describe('the template page draws its draft’s wording from the doc (LB-1550)', () => {
  it('reads the doc named by template.artifactId and draws its heading and paragraphs, placeholders in the template’s style', async () => {
    await open()
    expect(server.calls.filter((c) => c.to === 'doc').map((c) => c.p.path)).toEqual(expect.arrayContaining(['/api/doc/doc1', '/api/doc/doc1/outline']))
    expect(paras().map((p) => p.tagName)).toEqual(['H2', 'P'])
    expect(paras()[0]!.textContent).toBe('Confidentiality')
    expect(chipText()).toBe('[Counterparty]')
    expect(host.querySelector('.mx-tpl-no-wording')).toBeNull()
  })

  it('typing in a paragraph saves it into the doc as one guarded op, when the person leaves it', async () => {
    await open()
    const p = paras()[1]!
    expect(p.getAttribute('contenteditable')).toBe('plaintext-only')
    await act(async () => {
      p.append(document.createTextNode(' Signed in London.'))
      p.dispatchEvent(new Event('input', { bubbles: true }))
    })
    await act(async () => void p.dispatchEvent(new FocusEvent('focusout', { bubbles: true })))
    for (let i = 0; i < 3; i++) await settle()
    const post = server.calls.find((c) => c.to === 'doc' && c.p.method === 'POST')
    expect(post?.p.body).toMatchObject({
      ops: [
        {
          op: 'replace',
          target: { ids: ['b2'] },
          with: {
            content: 'This agreement is made with {{counterparty}}. Signed in London.',
          },
          ifRev: 40,
        },
      ],
    })
    expect(server.doc.blocks[1]!.md).toBe('This agreement is made with {{counterparty}}. Signed in London.')
  })

  it('no editContent (a Commenter): the wording is drawn, read only, with no tip and no editor toolbar', async () => {
    server.get = getAnswer({
      ...RIGHTS,
      change: false,
      editContent: false,
      manage: false,
    })
    await open()
    expect(paras()).toHaveLength(2)
    expect(paras().every((p) => p.getAttribute('contenteditable') === 'false')).toBe(true)
    expect(host.querySelector('.mx-doc-hint')).toBeNull()
    expect(host.querySelector('.mx-doc-tools')).toBeNull()
    expect((host.querySelector('textarea.mx-doc-title') as HTMLTextAreaElement).readOnly).toBe(true)
  })

  it('legal-template.r.in-word-mode-the-content-is-read-only-in-clavia: in Word mode the server’s words are shown and none can be typed; the name still can', async () => {
    server.get = getAnswer({ ...RIGHTS, wordMode: true })
    await open()
    expect(paras()[1]!.textContent).toContain('This agreement is made with')
    expect(paras().every((p) => p.getAttribute('contenteditable') === 'false')).toBe(true)
    // the title takes typing only where the wording does; Name ▾ → Rename is the way in Word mode
    expect((host.querySelector('textarea.mx-doc-title') as HTMLTextAreaElement).readOnly).toBe(true)
  })

  it('an archived template (read only): the server’s words, nothing typed', async () => {
    server.get = getAnswer({ ...RIGHTS, readOnly: true }, 'archived')
    await open()
    expect(paras()).toHaveLength(2)
    expect(paras().every((p) => p.getAttribute('contenteditable') === 'false')).toBe(true)
  })

  it('a doc that cannot be read: the page says so with Try again, and never draws an empty sheet or the stand-in’s words', async () => {
    server.docDown = true
    await open()
    expect(host.querySelector('.mx-tpl-no-wording .cv-empty-t')?.textContent).toBe("Couldn't load the wording")
    expect(paras()).toHaveLength(0)
    server.docDown = false
    const again = [...host.querySelectorAll('button')].find((b) => b.textContent === 'Try again')!
    await act(async () => again.click())
    for (let i = 0; i < 3; i++) await settle()
    expect(paras()).toHaveLength(2)
  })

  it('a list is drawn as it is, not typed into, and says to change it in Word', async () => {
    server.doc.blocks.push({ id: 'b3', md: '- one\n- two', type: 'paragraph' })
    await open()
    const list = paras()[2]!
    expect(list.getAttribute('contenteditable')).toBe('false')
    expect(list.getAttribute('title')).toContain('Change it in Word')
    expect(paras()[1]!.getAttribute('contenteditable')).toBe('plaintext-only')
  })

  it('while the wording cannot be read the name still takes typing', async () => {
    server.docDown = true
    await open()
    const title = host.querySelector('textarea.mx-doc-title') as HTMLTextAreaElement
    expect(title).toBeTruthy()
    expect(title.readOnly).toBe(false)
  })

  it('leaving the page right after typing still saves the last words (the Doc caller stays bound until they go)', async () => {
    await open()
    const p = paras()[1]!
    await act(async () => {
      p.append(document.createTextNode(' Left at once.'))
      p.dispatchEvent(new Event('input', { bubbles: true }))
    })
    await act(async () => root.unmount())
    root = createRoot(host)
    for (let i = 0; i < 5; i++) await settle()
    expect(server.doc.blocks[1]!.md).toBe('This agreement is made with {{counterparty}}. Left at once.')
  })

  it('LB-1597: a change someone else saved shows when the window gets focus again, with no reload', async () => {
    await open()
    server.someoneTypes('b2', 'This agreement is made with {{counterparty}}. Changed elsewhere.')
    await act(async () => void window.dispatchEvent(new Event('focus')))
    for (let i = 0; i < 4; i++) await settle()
    expect(paras()[1]!.textContent).toContain('Changed elsewhere.')
    expect(host.querySelector('.mx-tpl-no-wording')).toBeNull()
  })

  it('LB-1597: a read again that fails keeps the wording on show; the next one picks the change up', async () => {
    await open()
    server.docDown = true
    await act(async () => void window.dispatchEvent(new Event('focus')))
    for (let i = 0; i < 4; i++) await settle()
    expect(host.querySelector('.mx-tpl-no-wording')).toBeNull()
    expect(paras()).toHaveLength(2)
    server.docDown = false
    server.someoneTypes('b2', 'Back again.')
    // two returns within a second count as one: the next is a second later
    await new Promise((r) => setTimeout(r, 1_050))
    await act(async () => void window.dispatchEvent(new Event('focus')))
    for (let i = 0; i < 4; i++) await settle()
    expect(paras()[1]!.textContent).toBe('Back again.')
  })
})
