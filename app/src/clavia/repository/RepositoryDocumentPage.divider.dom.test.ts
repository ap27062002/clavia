// @vitest-environment happy-dom
// Dragging the Repository divider must never select the page's own text (LB-861). A pointerdown
// on `.rp-divider` that is left to bubble starts a native text selection in the browser, and
// nothing on the page stopped it from spreading across every field while the pointer moves
// (legal-repository-document.r.the-divider-keeps-25-to-75-percent). The fix borrows Intake's own
// way of dragging its split (`dragSplit` in `@/clavia/shared/splitDrag.ts`): `preventDefault` on
// pointerdown, and `user-select: none` on the shared host (`.rqp[data-dragging="true"]` in
// clavia.css) for as long as the drag lasts.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { TooltipProvider } from '@/components/ui/tooltip'
import type { RepositoryDocument, RepositoryGetAnswer, RepositoryRead, RepositoryUpdateParams } from '@/data/repository'

const DOC: RepositoryDocument = {
  id: 'd1',
  name: 'Alpha MSA',
  counterparty: 'Alpha Co',
  counterparties: ['Alpha Co'],
  type: 'msa',
  typeLabel: 'MSA',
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
const ANSWER: RepositoryGetAnswer = { document: DOC, fields: [], deleted: false, message: '' }
// a stable reference: DocumentSwitcher merges `read.data` into its own `rows` state once per
// distinct object, by identity, as its real data source does for the same unchanged page — a
// fresh object literal every render would merge (and re-render) forever
const SWITCH_PAGE = { rows: [], hasMore: false }
const save = vi.fn(async (_p: RepositoryUpdateParams) => ({ ok: true as const }))

vi.mock('@/data/repository', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data/repository')>()
  const read = <T>(data?: T): RepositoryRead<T> => ({ available: true, loading: false, forbidden: false, data, refetch: () => undefined })
  return {
    ...actual,
    useRepositoryDocument: () => read(ANSWER),
    useRepositoryUpdate: () => ({ save, saving: false }),
    useRepositoryDownload: () => ({ run: async () => ({ ok: false as const, forbidden: false, deleted: false, error: '' }) }),
    useRepositorySwitcher: () => read(SWITCH_PAGE),
  }
})
vi.mock('@/components/FileViewer', () => ({ FileViewer: () => null }))
vi.mock('sonner', () => ({ toast: { error: vi.fn(), success: vi.fn() } }))

const { default: RepositoryDocumentPage } = await import('./RepositoryDocumentPage')

let root: Root
let host: HTMLElement

beforeEach(async () => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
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

describe('dragging the divider selects no text (LB-861)', () => {
  it('a pointerdown on the divider prevents the default (the text selection the browser would otherwise start)', async () => {
    const divider = host.querySelector<HTMLElement>('.rp-divider')!
    const down = new PointerEvent('pointerdown', { bubbles: true, cancelable: true, clientX: 500, button: 0 })
    await act(async () => divider.dispatchEvent(down))
    expect(down.defaultPrevented).toBe(true)
  })

  it('the host the two panes share carries data-dragging while the drag lasts, so user-select: none applies to the whole page', async () => {
    const divider = host.querySelector<HTMLElement>('.rp-divider')!
    const sharedHost = host.querySelector<HTMLElement>('.rqp')!
    expect(sharedHost.getAttribute('data-dragging')).toBeNull()
    const down = new PointerEvent('pointerdown', { bubbles: true, cancelable: true, clientX: 500, button: 0 })
    await act(async () => divider.dispatchEvent(down))
    expect(sharedHost.getAttribute('data-dragging')).toBe('true')
    const up = new PointerEvent('pointerup', { bubbles: true, cancelable: true, clientX: 600, button: 0 })
    await act(async () => dispatchEvent(up))
    expect(sharedHost.getAttribute('data-dragging')).toBeNull()
  })
})
