// @vitest-environment happy-dom
// LB-874: every field save, Document Field and custom field alike, shows one message pattern —
// built on the page from the edit and the saved document, never the server's own `message`
// (which named a Document Field save differently from a custom field save, and added "by
// <name>" to some but not others) — and never with an Undo action.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { TooltipProvider } from '@/components/ui/tooltip'
import type { RepositoryDocument, RepositoryGetAnswer, RepositoryRead, RepositoryUpdateParams, RepositoryUpdateResult } from '@/data/repository'

const DOCUMENT: RepositoryDocument = {
  id: 'd1',
  name: 'Acme MSA',
  counterparty: 'Acme Co',
  counterparties: ['Acme Co'],
  type: 'sow',
  typeLabel: 'SoW',
  status: 'active',
  statusLabel: 'Active',
  terminatedOn: '',
  endDate: '',
  signedDate: '2026-01-01',
  lastUpdated: '1',
  createdOn: '2026-01-01',
  source: 'device-upload',
  sourceLabel: 'Device upload',
  fileFormat: 'pdf',
  fileUrl: '',
  requestNumber: '',
  requestExists: false,
  requestCanOpen: false,
  access: 'editor',
  canEdit: true,
  canShare: true,
}
const ANSWER: RepositoryGetAnswer = { document: DOCUMENT, fields: [], deleted: false, notFound: false, message: '' }
// a STABLE object: the switcher's read.data must keep the same reference across renders, or
// DocumentSwitcher's own `read.data !== merged` guard never settles and loops forever
const SWITCH_PAGE = { rows: [], hasMore: false }

const success = vi.fn()
const toastError = vi.fn()
// the server's own words, deliberately unlike the unified pattern — if the page ever shows this
// verbatim, the test below catches it
const SERVER_MESSAGE = 'Type set to MSA by Hitansh Chandra.'
const save = vi.fn(
  async (_p: RepositoryUpdateParams): Promise<RepositoryUpdateResult> => ({
    ok: true,
    deleted: false,
    stale: false,
    needsConfirm: false,
    warning: '',
    changed: true,
    document: { ...DOCUMENT, type: 'msa', typeLabel: 'MSA' },
    message: SERVER_MESSAGE,
  }),
)

vi.mock('@/data/repository', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data/repository')>()
  const read = <T,>(data?: T): RepositoryRead<T> => ({ available: true, loading: false, forbidden: false, data, refetch: () => undefined })
  return {
    ...actual,
    useRepositoryDocument: () => read(ANSWER),
    useRepositoryUpdate: () => ({ save, saving: false }),
    useRepositoryDownload: () => ({ run: async () => ({ ok: false as const, forbidden: false, deleted: false, error: '' }) }),
    useRepositorySwitcher: () => read(SWITCH_PAGE),
  }
})
vi.mock('@/components/FileViewer', () => ({ FileViewer: () => null }))
vi.mock('sonner', () => ({ toast: { success, error: toastError } }))

const { default: RepositoryDocumentPage } = await import('./RepositoryDocumentPage')

let root: Root
let host: HTMLElement
beforeEach(async () => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  success.mockClear()
  toastError.mockClear()
  save.mockClear()
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
  await act(async () => {
    root.render(
      createElement(
        TooltipProvider,
        null,
        createElement(
          MemoryRouter,
          { initialEntries: ['/repository/d1'] },
          createElement(Routes, null, createElement(Route, { path: '/repository/:documentId', element: createElement(RepositoryDocumentPage) })),
        ),
      ),
    )
  })
})
afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
  document.body.innerHTML = ''
})

describe('a field save shows one message pattern, never the server\'s own words, and no Undo', () => {
  it('Type: "Type set to Master Services Agreement.", not the server\'s "...by Hitansh Chandra."', async () => {
    const typeRow = [...host.querySelectorAll<HTMLElement>('.rqd-c')].find((r) => r.querySelector('.rqd-l')?.textContent === 'Type')!
    const picker = typeRow.querySelector<HTMLButtonElement>('button')!
    await act(async () => picker.click())
    const option = [...document.querySelectorAll<HTMLElement>('[role="menuitemradio"], [role="menuitem"], button')].find((b) => b.textContent === 'Master Services Agreement')
    expect(option).toBeTruthy()
    await act(async () => option!.click())
    expect(save).toHaveBeenCalled()
    expect(success).toHaveBeenCalledTimes(1)
    const [message, options] = success.mock.calls[0]!
    expect(message).toBe('Type set to Master Services Agreement.')
    expect(message).not.toBe(SERVER_MESSAGE)
    expect(message).not.toContain('by ')
    // no Undo action on a field save's toast
    expect(options?.action).toBeUndefined()
  })
})
