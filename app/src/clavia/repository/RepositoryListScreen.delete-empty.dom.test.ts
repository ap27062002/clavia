// @vitest-environment happy-dom
// Atlas LB-875: search or filter so a few documents show, then delete them one by one, in a
// browser that never reloads. Deleted rows are held off the list at once through `removedIds`
// (legal-repository-document.delete.r.the-row-goes-and-undo-shows), but `rows.length` and the
// "All N" chip kept reading the server's OLD answer until the next reload: the empty state only
// said "Nothing matches …" after a refresh, and "All" stayed at the old number too.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { RepositoryDeleteParams, RepositoryDeleteResult, RepositoryDownloadResult, RepositoryList, RepositoryRead, RepositoryRow } from '@/data/repository'

const row = (id: string, name: string): RepositoryRow => ({
  id,
  name,
  counterparty: 'Acme Co',
  counterparties: ['Acme Co'],
  type: 'sow',
  typeLabel: 'SoW',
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

// The server's one answer for the whole test: 3 rows match "qa-repo", and "All" (every document
// the person can see, whatever the search) is 3 too. It never changes — no refetch is mocked to
// return fewer — so a passing test proves the SCREEN itself, not a kinder server, drops the row
// count and the empty state at once.
const ROWS = [row('d1', 'qa-repo Alpha'), row('d2', 'qa-repo Beta'), row('d3', 'qa-repo Gamma')]
const ANSWER: RepositoryList = {
  rows: ROWS,
  total: 3,
  all: 3,
  facets: { counterparty: [], type: [], status: [], source: [], endDate: [] },
  groups: [],
  inProcess: [],
  hasMore: false,
}
const readOf = (data: RepositoryList): RepositoryRead<RepositoryList> => ({
  available: true,
  loading: false,
  forbidden: false,
  data,
  updatedAt: 1,
  refetch: () => undefined,
})
// one stable read object per test (a new object each render would loop the batch effect)
let listRead = readOf(ANSWER)
// whether the server takes the delete; a refused one must keep the row and the count
let deleteOk = true
let startAt = '/repository?q=qa-repo'

const toastFn = vi.fn() as unknown as { (...a: unknown[]): void; error: (...a: unknown[]) => void }
toastFn.error = vi.fn()

vi.mock('sonner', () => ({ toast: toastFn }))

vi.mock('@/data/repository', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data/repository')>()
  return {
    ...actual,
    useRepositoryList: () => listRead,
    useRepositoryDownload: () => ({
      run: async (): Promise<RepositoryDownloadResult> => ({ ok: false, forbidden: false, deleted: false, error: '' }),
      downloading: false,
    }),
    useRepositoryDelete: () => ({
      // the server holds the delete and would answer the same "ok" whether or not the row is
      // the last one — the list and the count are the screen's own job, not a re-read (LB-875)
      run: async (p: RepositoryDeleteParams): Promise<RepositoryDeleteResult> =>
        p.op === 'hold' && !deleteOk
          ? ({ ok: false, error: 'Could not delete. Try again.' } as unknown as RepositoryDeleteResult)
          : p.op === 'hold' ? { ok: true, deleted: false, holdId: `hold-${p.documentId}`, message: '' } : { ok: true, deleted: false, holdId: '', message: '' },
      deleting: false,
    }),
  }
})

// LB-731: Head now reads the person's own SharePoint connection the way the chat composer does
// (useSharePoint.ts, which calls useSignedInUser -> a live query client this narrow screen test
// has none of); not what this ticket tests, so it stands in as always hidden.
vi.mock('@/clavia/chat/useSharePoint', () => ({
  useSharePoint: () => ({ row: 'hidden' as const, baseUrl: undefined, refetchToken: async () => undefined, connect: () => undefined, own: 'none' as const, ownLoading: false }),
}))

const { default: RepositoryListScreen } = await import('./RepositoryListScreen')

let root: Root
let host: HTMLElement

async function mount() {
  await act(async () => {
    root.render(
      createElement(
        MemoryRouter,
        { initialEntries: [startAt] },
        createElement(Routes, null, createElement(Route, { path: '/repository', element: createElement(RepositoryListScreen) })),
      ),
    )
  })
}

beforeEach(async () => {
  listRead = readOf(ANSWER)
  deleteOk = true
  startAt = '/repository?q=qa-repo'
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  toastFn.mockClear()
  toastFn.error.mockClear()
  host = document.createElement('div')
  // the delete dialog (ClaviaDialog) portals into the nearest `.cv-app`, falling back to
  // `document.body` only when none exists; the real app always has one (Shell.tsx), so give the
  // test host the same class rather than relying on the fallback, which can otherwise resolve to
  // a row's own `.cv-app menu` ⋯ popover a beat before it unmounts
  host.className = 'cv-app'
  document.body.appendChild(host)
  root = createRoot(host)
})
afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
  document.body.innerHTML = ''
})

/** Opens a row's ⋯ menu and clicks its Delete item, then confirms the dialog — the one path the
 * screen itself offers, so the test exercises the same `removedIds` update the app does. */
async function deleteRow(name: string) {
  const rowEl = [...host.querySelectorAll<HTMLElement>('.rp-row, [class*="row"]')].find((el) => el.textContent?.includes(name))
  const more = (rowEl ?? host).querySelector<HTMLButtonElement>(`button[aria-label="Actions for ${name}"]`) ?? host.querySelector<HTMLButtonElement>(`button[aria-label="Actions for ${name}"]`)
  expect(more, `no ⋯ button for "${name}"`).toBeTruthy()
  await act(async () => more!.click())
  const items = [...document.querySelectorAll<HTMLButtonElement>('[role="menuitem"]')]
  const deleteItem = items.find((b) => b.textContent?.trim() === 'Delete')
  expect(deleteItem, 'no Delete menu item').toBeTruthy()
  await act(async () => deleteItem!.click())
  await act(async () => {})
  const confirmBtn = [...document.querySelectorAll<HTMLButtonElement>('.pb-btn--danger')].find((b) => b.textContent?.trim() === 'Delete')
  expect(confirmBtn, 'no confirm Delete button').toBeTruthy()
  await act(async () => confirmBtn!.click())
  // ClaviaDialog fades out over 150ms before it actually unmounts (its `close` delays `onClose`
  // that same amount) — wait it out so the dialog's own `fired` guard is a fresh one, not a
  // leftover from this delete, by the time the next row's Delete is confirmed
  await act(async () => new Promise((resolve) => setTimeout(resolve, 200)))
}

const allCount = () => host.querySelector('.rp-all .mx-dd-n')?.textContent

describe('deleting every row that matches a search, one by one, with no reload (LB-875)', () => {
  it('shows "Nothing matches…" and the reduced All count straight after the last delete', async () => {
    await mount()
    expect(allCount()).toBe('3')

    await deleteRow('qa-repo Alpha')
    await deleteRow('qa-repo Beta')
    expect(allCount()).toBe('1')
    expect(host.textContent).not.toContain('Nothing matches')

    await deleteRow('qa-repo Gamma')

    // the empty state shows AT ONCE, with no reload of the page or a new server read. The table
    // stays in the DOM (`hidden`, as every other empty state leaves it) rather than an empty
    // body under a visible header (the ticket's "only the column headers remain" bug)
    expect(host.textContent).toContain('Nothing matches')
    expect(host.querySelector('.rp-table')).toHaveProperty('hidden', true)
    // "All" dropped from 3 to 0 the same moment, not only after a reload
    expect(allCount()).toBe('0')
  })

  it('with filters on, shows "No documents match these filters" straight after the last delete', async () => {
    startAt = '/repository?status=active'
    await mount()
    for (const r of ROWS) await deleteRow(r.name)
    expect(host.textContent).toContain('No documents match these filters')
    expect(allCount()).toBe('0')
  })

  it('with no search and no filters, shows "No documents yet." straight after the last delete', async () => {
    startAt = '/repository'
    await mount()
    for (const r of ROWS) await deleteRow(r.name)
    expect(host.textContent).toContain('No documents yet.')
  })

  it('a delete the server refuses keeps the row and the count', async () => {
    deleteOk = false
    await mount()
    await deleteRow('qa-repo Alpha')
    expect(host.textContent).toContain('qa-repo Alpha')
    expect(allCount()).toBe('3')
    expect(toastFn.error).toHaveBeenCalled()
  })

  it('every row read so far deleted while the server has more: no empty message, the table stays to read on', async () => {
    listRead = readOf({ ...ANSWER, all: 30, total: 30, hasMore: true })
    await mount()
    for (const r of ROWS) await deleteRow(r.name)
    expect(host.textContent).not.toContain('Nothing matches')
    expect(host.querySelector('.rp-table')).toHaveProperty('hidden', false)
    expect(allCount()).toBe('27')
  })
})
