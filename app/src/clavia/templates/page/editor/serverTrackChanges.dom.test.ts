// @vitest-environment happy-dom
// Track changes on a template the server read (LB-1491, LB-1492), drawn by the real page shell: with Track changes on,
// typing, Enter and a new placeholder go into the draft's doc as the signed-in person's tracked change, through Legal
// Template | Doc with logSuggestion (and Change field-add with suggested), and every paragraph with a tracked change
// draws it as Word does. The control is offered only to who may change the draft. The server is faked here only
// (executeWorkflowNode → __fixtures__/fakeTemplateServer.ts).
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
import { useEditorUi } from '@/clavia/templates/page/editor/editorUi'
import PageShell from '@/clavia/templates/page/PageShell'

vi.mock('sonner', () => ({ toast: Object.assign(vi.fn(), { dismiss: vi.fn() }) }))
vi.mock('@unifyapps/app-builder-sdk/hooks/workflow', async (real) => ({ ...(await real<object>()), executeWorkflowNode: vi.fn() }))
const signedIn = vi.hoisted(() => ({ userId: '518514' as string | undefined, name: 'Matt Rivera', roleIds: [] as string[] }))
vi.mock('@/data/signedInUser', () => ({ useSignedInUser: () => signedIn }))

let host: HTMLDivElement
let root: Root
let server: FakeServer

const EDITOR = { seeDraft: true, change: true, editContent: true, comment: true, readOnly: false, wordMode: false, role: 'editor' }
const getAnswer = (rights: Record<string, unknown> = EDITOR, status = 'draft') => ({
  ok: true,
  data: {
    template: {
      id: 'e_6b0c1',
      key: 'tpl-6b0c9f',
      name: 'Server NDA',
      status,
      owner: '777001',
      type: 'mutual_nda',
      placeholderStyle: 'square',
      fields: [{ key: 'counterparty', name: 'Counterparty', example: '', places: 1 }],
      artifactId: 'doc1',
      lastUpdated: 1796000000000,
      createdOn: 1795000000000,
    },
    rights,
  },
})
const ROGER = 'data-by="777001" data-name="Roger Bennett" data-at="1795000000000" data-kind="person"'

const settle = () => act(async () => new Promise((r) => setTimeout(r, 0)))

beforeEach(async () => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  setLatency(0)
  useTemplateStore.getState().reset()
  useEditorUi.setState({ tracking: null })
  forgetServerTemplates()
  signedIn.userId = '518514'
  host = document.createElement('div')
  host.className = 'cv-app'
  document.body.append(host)
  root = createRoot(host)
  server = fakeTemplateServer([
    { id: 'b1', md: '## Confidentiality', type: 'heading', level: 2 },
    { id: 'b2', md: 'The term is 60 days.' },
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
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  const routes = createElement(Routes, null, createElement(Route, { path: '/templates/:templateId', element: createElement(PageShell) }))
  await act(async () =>
    root.render(createElement(QueryClientProvider, { client }, createElement(TooltipProvider, null, createElement(MemoryRouter, { initialEntries: ['/templates/tpl-6b0c9f'] }, routes)))),
  )
  for (let i = 0; i < 4; i++) await settle()
}

const paras = () => [...host.querySelectorAll<HTMLElement>('.mx-doc-body [data-block-id]')]
const trackButton = () => [...host.querySelectorAll<HTMLButtonElement>('.mx-tool')].find((b) => b.textContent?.includes('Track changes'))
const posts = () => server.calls.filter((c) => c.to === 'doc' && c.p.method === 'POST').map((c) => c.p.body as { ops: { with?: { content: string } }[]; logSuggestion?: boolean })
const caretAtEnd = (el: HTMLElement) => {
  const r = document.createRange()
  const last = el.lastChild
  if (last?.nodeType === 3) r.setStart(last, (last as Text).length)
  else {
    r.selectNodeContents(el)
    r.collapse(false)
  }
  getSelection()?.removeAllRanges()
  getSelection()?.addRange(r)
}
async function turnOn() {
  await act(async () => trackButton()!.click())
  await settle()
}
async function typeAtEnd(el: HTMLElement, words: string) {
  await act(async () => {
    el.append(document.createTextNode(words))
    caretAtEnd(el)
    el.dispatchEvent(new Event('input', { bubbles: true }))
  })
  await act(async () => void el.dispatchEvent(new FocusEvent('focusout', { bubbles: true })))
  for (let i = 0; i < 3; i++) await settle()
}

describe('Track changes on a server template (LB-1491)', () => {
  it('legal-template.update.r.tracked-changes-in-the-clavia-editor: offered to who may change the draft; typing goes into the doc as their tracked change, sent with logSuggestion', async () => {
    await open()
    expect(trackButton()).toBeTruthy()
    await turnOn()
    expect(trackButton()!.getAttribute('aria-pressed')).toBe('true')
    await typeAtEnd(paras()[1]!, ' Signed in London.')
    const body = posts()[0]!
    expect(body.logSuggestion).toBe(true)
    const md = server.doc.blocks[1]!.md
    expect(md).toMatch(/^The term is 60 days\.<ins data-by="518514" data-name="Matt Rivera" data-at="\d+" data-kind="person"> Signed in London\.<\/ins>$/)
    // drawn as Word draws it: the inserted words marked, saying who
    const ins = paras()[1]!.querySelector('ins.mx-tc-ins')
    expect(ins?.textContent).toBe(' Signed in London.')
    expect(ins?.getAttribute('title')).toContain('Inserted by Matt Rivera')
  })

  it('a word typed over is struck in place and the new one inserted; the draft words stay in the doc', async () => {
    await open()
    await turnOn()
    const p = paras()[1]!
    await act(async () => {
      p.textContent = 'The term is 30 days.'
      caretAtEnd(p)
      p.dispatchEvent(new Event('input', { bubbles: true }))
    })
    await act(async () => void p.dispatchEvent(new FocusEvent('focusout', { bubbles: true })))
    for (let i = 0; i < 3; i++) await settle()
    expect(server.doc.blocks[1]!.md).toMatch(/^The term is <del [^>]+>60<\/del><ins [^>]+>30<\/ins> days\.$/)
    expect(paras()[1]!.querySelector('del.mx-tc-del')?.textContent).toBe('60')
    expect(paras()[1]!.querySelector('del.mx-tc-del')?.getAttribute('contenteditable')).toBe('false')
    // the words the page holds are the ones shown, struck words not among them
    expect(useTemplateStore.getState().templates.find((x) => x.id === 'e_6b0c1')!.blocks[1]).toMatchObject({ p: 'The term is 30 days.' })
  })

  it('Enter at the end makes a new paragraph wholly inserted, in the same tracked write', async () => {
    await open()
    await turnOn()
    const p = paras()[1]!
    caretAtEnd(p)
    await act(async () => void p.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })))
    for (let i = 0; i < 3; i++) await settle()
    const body = posts()[0]!
    expect(body.logSuggestion).toBe(true)
    expect(body.ops[0]!.with!.content).toMatch(/^The term is 60 days\.\n\n<ins data-by="518514"[^>]*>&nbsp;<\/ins>$/)
    expect(paras()).toHaveLength(3)
  })

  it('Enter in the middle: the moved words struck in the paragraph and a new paragraph wholly inserted with them', async () => {
    await open()
    await turnOn()
    const p = paras()[1]!
    const r = document.createRange()
    r.setStart(p.firstChild!, 'The term is'.length)
    getSelection()?.removeAllRanges()
    getSelection()?.addRange(r)
    await act(async () => void p.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })))
    for (let i = 0; i < 3; i++) await settle()
    expect(posts()[0]!.ops[0]!.with!.content).toMatch(/^The term is<del data-by="518514"[^>]*> 60 days\.<\/del>\n\n<ins data-by="518514"[^>]*>60 days\.<\/ins>$/)
    expect(paras().map((x) => x.textContent)).toEqual(['Confidentiality', 'The term is 60 days.', '60 days.'])
    expect(paras()[1]!.querySelector('del.mx-tc-del')?.textContent).toBe(' 60 days.')
  })

  it('Backspace at the start of a paragraph joins it to the one above: its words inserted there, the paragraph wholly struck', async () => {
    server.doc.blocks.push({ id: 'b3', md: 'Either party may end it.', type: 'paragraph' })
    await open()
    await turnOn()
    const p = paras()[2]!
    const r = document.createRange()
    r.setStart(p.firstChild!, 0)
    getSelection()?.removeAllRanges()
    getSelection()?.addRange(r)
    await act(async () => void p.dispatchEvent(new KeyboardEvent('keydown', { key: 'Backspace', bubbles: true })))
    for (let i = 0; i < 3; i++) await settle()
    const body = posts()[0]!
    expect(body.logSuggestion).toBe(true)
    expect(server.doc.blocks[1]!.md).toMatch(/^The term is 60 days\.<ins data-by="518514"[^>]*>Either party may end it\.<\/ins>$/)
    expect(server.doc.blocks[2]!.md).toMatch(/^<del data-by="518514"[^>]*>Either party may end it\.<\/del>$/)
  })

  it('a placeholder typed with Track changes on suggests its new field (Change field-add, suggested) and is written inside the insertion', async () => {
    server.change['field-add'] = { ok: true, data: { key: 'notice_address', name: 'Notice address' } }
    await open()
    await turnOn()
    const p = paras()[1]!
    await act(async () => {
      p.append(document.createTextNode(' Notice to [Notice address]'))
      caretAtEnd(p)
      p.dispatchEvent(new Event('input', { bubbles: true }))
    })
    for (let i = 0; i < 4; i++) await settle()
    const add = server.calls.find((c) => c.to === 'change' && c.p.op === 'field-add')
    expect(add?.p).toMatchObject({ name: 'Notice address', suggested: true })
    expect(server.doc.blocks[1]!.md).toMatch(/<ins [^>]+> Notice to \{\{notice\\_address\}\}<\/ins>$/)
    // the field is not in Fields until the suggestion is accepted; the placeholder still shows its name
    expect(useTemplateStore.getState().templates.find((x) => x.id === 'e_6b0c1')!.fields.map((f) => f.key)).toEqual(['counterparty'])
    expect(paras()[1]!.querySelector('.mx-chip')?.textContent).toBe('[Notice address]')
  })

  it('with Track changes off, typing goes straight into the draft with no mark and no logSuggestion', async () => {
    await open()
    await typeAtEnd(paras()[1]!, ' Signed.')
    expect(server.doc.blocks[1]!.md).toBe('The term is 60 days. Signed.')
    expect(posts()[0]!.logSuggestion).toBeUndefined()
  })
})

describe('who is offered Track changes on a server template (LB-1492)', () => {
  it('legal-template-suggestion.create.r.only-who-may-change-makes-one: a Commenter sees no Track changes and types nothing, but sees the marks, struck words in place', async () => {
    server.doc.blocks[1]!.md = `The term is <del ${ROGER}>60</del><ins ${ROGER}>30</ins> days.`
    server.get = getAnswer({ seeDraft: true, comment: true, change: false, editContent: false, role: 'commenter' })
    await open()
    expect(trackButton()).toBeUndefined()
    const p = paras()[1]!
    expect(p.getAttribute('contenteditable')).toBe('false')
    expect(p.querySelector('del.mx-tc-del')?.textContent).toBe('60')
    expect(p.querySelector('ins.mx-tc-ins')?.textContent).toBe('30')
    expect(p.querySelector('del.mx-tc-del')?.getAttribute('title')).toContain('Deleted by Roger Bennett')
  })

  it('r.no-suggestion-while-read-only and Word mode: no Track changes on an archived template or in Word mode', async () => {
    server.get = getAnswer({ ...EDITOR, readOnly: true }, 'archived')
    await open()
    expect(trackButton()).toBeUndefined()
    await act(async () => root.unmount())
    root = createRoot(host)
    forgetServerTemplates()
    server.get = getAnswer({ ...EDITOR, wordMode: true })
    await open()
    expect(trackButton()).toBeUndefined()
  })

  it('no signed-in user id to name on the mark: no Track changes', async () => {
    signedIn.userId = undefined
    await open()
    expect(trackButton()).toBeUndefined()
  })

  it('the server refuses (a Commenter’s change, an archived template): its words are said and the doc’s words come back', async () => {
    await open()
    await turnOn()
    server.docRefusal = { ok: false, status: 403, error: 'You may not change this template.' }
    await typeAtEnd(paras()[1]!, ' Signed.')
    const { toast } = await import('sonner')
    expect(vi.mocked(toast).mock.calls.flat().join(' ')).toContain('You may not change this template.')
    expect(server.doc.blocks[1]!.md).toBe('The term is 60 days.')
    expect(paras()[1]!.textContent).toBe('The term is 60 days.')
  })
})
