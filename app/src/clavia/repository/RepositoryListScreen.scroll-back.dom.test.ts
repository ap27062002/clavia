// @vitest-environment happy-dom
// Atlas LB-1432, decided by engineering: opening a document and coming back by ← Repository, × or
// Escape must give the list back where it was scrolled, with the same row on screen and the batches
// it had already read, while filters, search, grouping and sort stay as they were
// (legal-repository-document.r.the-details-page-opens-in-place).
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { TooltipProvider } from '@/components/ui/tooltip'
import type { RepositoryDeleteResult, RepositoryDownloadResult, RepositoryList, RepositoryRead, RepositoryRow } from '@/data/repository'

const row = (id: string, name: string): RepositoryRow => ({
  id,
  name,
  counterparty: 'Acme Co',
  counterparties: ['Acme Co'],
  type: 'msa',
  typeLabel: 'MSA',
  status: 'active',
  statusLabel: 'Active',
  endDate: '',
  source: 'device-upload',
  sourceLabel: 'Device upload',
  fileFormat: 'pdf',
  access: 'editor',
  canEdit: true,
  canShare: false,
})

const ROWS = [row('d1', 'Long Scan Alpha'), row('d2', 'Long Scan Beta')]
/** Grouped, the page-level read carries the groups and each first group's own rows (LB-921). */
const GROUPS: RepositoryList['groups'] = [
  { value: 'acme', name: 'Acme', count: 1 },
  { value: 'birch', name: 'Birch', count: 1 },
]
const GROUP_ROWS: RepositoryList['groupRows'] = [
  { value: 'acme', rows: [row('d1', 'Long Scan Alpha')], hasMore: false },
  { value: 'birch', rows: [row('d2', 'Long Scan Beta')], hasMore: false },
]
const ANSWER: RepositoryList = {
  rows: ROWS,
  total: 2,
  all: 2,
  facets: { counterparty: [], type: [], status: [], source: [], endDate: [] },
  groups: GROUPS,
  groupRows: GROUP_ROWS,
  inProcess: [],
  hasMore: false,
}
// The read the list is handed. `pending` is a gate the test can hold closed, so the list can be
// watched mounting on the way back BEFORE any batch answers: only the place it was left in can
// draw its rows then. ONE stable object per gate value, never a new one per render: ListBatch's
// effect depends on the whole read object, so a fresh object on every render re-fires it forever
// (the group test's own note).
const PENDING_READ: RepositoryRead<RepositoryList> = {
  available: true,
  loading: true,
  forbidden: false,
  data: undefined,
  error: undefined,
  updatedAt: 1,
  refetch: () => undefined,
}
const READY_READ: RepositoryRead<RepositoryList> = { ...PENDING_READ, loading: false, data: ANSWER }
let gate: 'pending' | 'ready' = 'ready'
let reads = 0

vi.mock('@/data/repository', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data/repository')>()
  return {
    ...actual,
    useRepositoryList: () => {
      reads += 1
      return gate === 'ready' ? READY_READ : PENDING_READ
    },
    useRepositoryDownload: () => ({
      run: async (): Promise<RepositoryDownloadResult> => ({ ok: false, forbidden: false, deleted: false, error: '' }),
      downloading: false,
    }),
    useRepositoryDelete: () => ({
      run: async (): Promise<RepositoryDeleteResult> => ({ ok: false, forbidden: false, deleted: false, error: '' }),
      deleting: false,
    }),
  }
})

vi.mock('@/clavia/chat/useSharePoint', () => ({
  useSharePoint: () => ({ row: 'loading' as const, baseUrl: undefined, refetchToken: async () => undefined, connect: () => undefined }),
}))

const { default: RepositoryListScreen } = await import('./RepositoryListScreen')

let root: Root
let host: HTMLElement

/**
 * A stand-in for the details page: the list unmounts and mounts again around it. Its way back is
 * the real page's own (the list's address from the navigation state, plus the return marker all
 * three ways back carry), so the rail beside it and the browser's own Back — which pops the
 * document entry and lands on the list entry the row was clicked from — are the only other ways
 * out of the details page.
 */
function DetailsStub() {
  const { state } = useLocation()
  const navigate = useNavigate()
  const from = (state as { from?: string } | null)?.from ?? ''
  return createElement(
    'div',
    { className: 'stub-details' },
    'Details',
    createElement(
      'button',
      { type: 'button', className: 'stub-back', onClick: () => navigate(`/repository${from}`, { state: { keepPlace: true } }) },
      'Repository',
    ),
    // the rail: leaving a document by another route is not one of its three ways back
    createElement('button', { type: 'button', className: 'stub-rail-playbooks', onClick: () => navigate('/playbooks') }, 'Playbooks'),
    // the browser's own Back
    createElement('button', { type: 'button', className: 'stub-history-back', onClick: () => navigate(-1) }, 'Back'),
  )
}

/** Another route the rail reaches, with the rail's own link back to the list. */
function RailStub() {
  const navigate = useNavigate()
  return createElement(
    'div',
    { className: 'stub-other' },
    'Playbooks',
    createElement('button', { type: 'button', className: 'stub-rail-repository', onClick: () => navigate('/repository?q=scan') }, 'Repository'),
  )
}

/** The list and the details page, inside the `.view` scroller the app's Shell draws. */
function App() {
  return createElement(
    TooltipProvider,
    null,
    createElement(
      'div',
      { className: 'view' },
      createElement(
        Routes,
        null,
        createElement(Route, { path: '/repository', element: createElement(RepositoryListScreen) }),
        createElement(Route, { path: '/repository/:documentId', element: createElement(DetailsStub) }),
        createElement(Route, { path: '/playbooks', element: createElement(RailStub) }),
      ),
    ),
  )
}

const scroller = () => host.querySelector<HTMLElement>('.view')!
const rowNames = () => [...host.querySelectorAll<HTMLElement>('.pb-row')].map((el) => el.querySelector('.pb-row-name')?.textContent)
/** Rows of the table that is actually drawn: grouped, the list keeps a hidden table too. */
const drawnRowNames = () =>
  [...host.querySelectorAll<HTMLElement>('.pb-table:not([hidden]) .pb-row')].map((el) => el.querySelector('.pb-row-name')?.textContent)
const rowNamed = (name: string) =>
  [...host.querySelectorAll<HTMLElement>('.pb-row')].find((el) => el.textContent?.includes(name))!

const mount = async (at = '/repository?q=scan') => {
  await act(async () => {
    root.render(createElement(MemoryRouter, { key: at, initialEntries: [at] }, createElement(App)))
  })
}
const goBack = async () => {
  await act(async () => host.querySelector<HTMLButtonElement>('.stub-back')!.click())
}
const scrollTo = async (top: number) => {
  await act(async () => {
    scroller().scrollTop = top
  })
}

beforeEach(() => {
  gate = 'ready'
  reads = 0
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  host = document.createElement('div')
  host.className = 'cv-app'
  document.body.appendChild(host)
  root = createRoot(host)
})
afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
  document.body.innerHTML = ''
})

describe('coming back from a document keeps the list where it was (LB-1432)', () => {
  it('draws the rows it had already read while the first batch is still out', async () => {
    await mount()
    expect(rowNames()).toEqual(['Long Scan Alpha', 'Long Scan Beta'])
    const readsShown = reads

    await act(async () => rowNamed('Long Scan Beta').click())
    expect(host.textContent).toContain('Details')
    expect(rowNames()).toEqual([])

    // the way back: the read is held closed, so only the place the list was left in can draw rows
    gate = 'pending'
    await goBack()
    expect(rowNames()).toEqual(['Long Scan Alpha', 'Long Scan Beta'])
    expect(host.textContent).not.toContain('Loading documents')
    // the batches are read again, but the rows never waited on them
    expect(reads).toBeGreaterThan(readsShown)
  })

  it('puts the scroller back at the offset the row was opened from', async () => {
    await mount()
    await scrollTo(640)
    await act(async () => rowNamed('Long Scan Alpha').click())
    // the browser opens the new page at the top
    await scrollTo(0)
    await goBack()
    expect(scroller().scrollTop).toBe(640)
  })

  it('keeps the search and sort the list had', async () => {
    await mount()
    await act(async () => rowNamed('Long Scan Alpha').click())
    await goBack()
    expect(host.querySelector<HTMLInputElement>('input[type="search"]')?.value).toBe('scan')
  })

  it('gives the place back only once: a later render does not pull the person back', async () => {
    await mount()
    await scrollTo(640)
    await act(async () => rowNamed('Long Scan Alpha').click())
    await goBack()
    expect(scroller().scrollTop).toBe(640)

    await scrollTo(120)
    await act(async () => {})
    expect(scroller().scrollTop).toBe(120)
  })

  it('grouped, draws the groups and their rows it had while their read is still out', async () => {
    // Grouped, the rows come from the groups alone, never from `useBatches`' batches, so the
    // place must carry the groups too or the grouped list draws nothing on the way back and the
    // scroller is one viewport tall (LB-1432, the grouped verify checks).
    await mount('/repository?group=counterparty')
    expect(rowNames()).toEqual(['Long Scan Alpha', 'Long Scan Beta'])
    await scrollTo(640)
    await act(async () => rowNamed('Long Scan Alpha').click())

    gate = 'pending'
    await goBack()
    expect(drawnRowNames()).toEqual(['Long Scan Alpha', 'Long Scan Beta'])
    expect(host.querySelectorAll('.pb-table:not([hidden]) .rp-grp').length).toBe(2)
    expect(scroller().scrollTop).toBe(640)
  })

  it('a list opened at another address is its own, and never seeded from the old one', async () => {
    await mount()
    await scrollTo(640)
    await act(async () => rowNamed('Long Scan Alpha').click())
    await goBack()
    expect(scroller().scrollTop).toBe(640)

    // a different view of the list, mounted fresh: its own batches, its own top
    await mount('/repository?q=other')
    expect(scroller().scrollTop).toBe(0)
  })

  it('leaving by the rail, not a details way back, drops the place: the list opens at its top', async () => {
    // The place is given back by the details page's three ways back (← Repository, ×, Escape) and
    // by nothing else: left any other way it is dropped, so a later visit to the list opens at its
    // top (dec.2026-11-29.opening-a-document-keeps-the-lists-place, "it is dropped the moment the
    // list takes it back, so a later visit to the list opens at its top as it always has";
    // prd-work/slices/slice.legal-repository-details-layout/chg.md "leaving the list any other way
    // drops the place, so a later visit opens at its top").
    await mount()
    await scrollTo(640)
    await act(async () => rowNamed('Long Scan Alpha').click())

    // the rail, from the details page: another route, with no way back to the list of its own
    await act(async () => host.querySelector<HTMLButtonElement>('.stub-rail-playbooks')!.click())
    expect(host.querySelector('.stub-other')).not.toBeNull()

    // the rail's own Repository link, to the same view of the list, with its read still out: the
    // list must open at its top and draw nothing from the old place
    // (the browser opens the other page at the top, as in "puts the scroller back" above)
    await scrollTo(0)
    gate = 'pending'
    await act(async () => host.querySelector<HTMLButtonElement>('.stub-rail-repository')!.click())
    expect(scroller().scrollTop).toBe(0)
    expect(rowNames()).toEqual([])
    expect(host.textContent).not.toContain('Long Scan Alpha')
  })

  it("the browser's own Back is not one of the details page's three ways back: it drops the place too", async () => {
    // The place comes back by ← Repository, × and Escape and by nothing else. The browser's own
    // Back pops the document's entry and lands on the list's own entry, which carries no marker,
    // so the place is dropped and the list opens at its top with its first batch read again
    // (dec.2026-11-29.opening-a-document-keeps-the-lists-place names those three ways back, and
    // prd-work/slices/slice.legal-repository-details-layout/chg.md "leaving the list any other way
    // drops the place").
    await mount()
    await scrollTo(640)
    await act(async () => rowNamed('Long Scan Alpha').click())
    expect(host.textContent).toContain('Details')

    // the browser opens the page it goes back to at its top
    await scrollTo(0)
    gate = 'pending'
    await act(async () => host.querySelector<HTMLButtonElement>('.stub-history-back')!.click())
    expect(scroller().scrollTop).toBe(0)
    expect(rowNames()).toEqual([])
    expect(host.textContent).not.toContain('Long Scan Alpha')
  })
})
