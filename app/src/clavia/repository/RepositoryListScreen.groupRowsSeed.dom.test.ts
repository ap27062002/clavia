// @vitest-environment happy-dom
// LB-921: a grouped Repository list made one List call for the groups and one more call per
// group — 22 calls on QA for one page load. With a server that answers `firstGroups`/
// `groupLimit` on the page-level read, `groupRows` seeds each of the first groups' own first
// batch, so the grouped page loads in that one call; without it (an older server, or a group
// past `firstGroups`), the list still falls back to one call per group as it did before this
// ticket, bounded by FIRST_SCREEN_GROUPS.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { vi } from 'vitest'
import { TooltipProvider } from '@/components/ui/tooltip'
import type { RepositoryDeleteResult, RepositoryDownloadResult, RepositoryList, RepositoryListParams, RepositoryRead, RepositoryRow } from '@/data/repository'

const row = (id: string): RepositoryRow => ({
  id,
  name: id,
  counterparty: '',
  counterparties: [],
  type: 'other',
  typeLabel: 'Other',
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

const GROUPS = [
  { value: 'acme', name: 'Acme', count: 1 },
  { value: 'birch', name: 'Birch', count: 1 },
]

// set per test, read by the mocked hook below
let seeded = true
// which groups the page answer seeds (a group left out is one whose rows failed on the server)
let seededRowsFilter: (value: string) => boolean = () => true
// every distinct call's params, as JSON — a re-render with the SAME params is not a new call
let calls: string[] = []
// ONE stable read object per distinct params key, not a new one per call: a fresh object (and a
// fresh `refetch`) on every render re-fires ListBatch's effect every time, which sets state,
// which re-renders, which makes another fresh object — an infinite loop that never settles (as
// RepositoryListScreen.group.dom.test.ts's own READY_READ comment warns).
const reads = new Map<string, RepositoryRead<RepositoryList>>()
const refetch = () => undefined

vi.mock('@/data/repository', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data/repository')>()
  const useRepositoryList = (params: RepositoryListParams | null): RepositoryRead<RepositoryList> => {
    if (!params) return { available: true, loading: false, forbidden: false, refetch }
    const key = JSON.stringify(params)
    if (!calls.includes(key)) calls.push(key)
    const cached = reads.get(key)
    if (cached) return cached
    const answer: RepositoryList =
      params.group === undefined
        ? {
            rows: [],
            total: 2,
            all: 2,
            facets: actual.NO_FACETS,
            groups: GROUPS,
            ...(seeded ? { groupRows: GROUPS.filter((g) => seededRowsFilter(g.value)).map((g) => ({ value: g.value, rows: [row(g.value)], hasMore: false })) } : {}),
            inProcess: [],
            hasMore: false,
          }
        : { rows: [row(params.group)], total: 1, all: 2, facets: actual.NO_FACETS, groups: [], inProcess: [], hasMore: false }
    const read: RepositoryRead<RepositoryList> = { available: true, loading: false, forbidden: false, data: answer, error: undefined, updatedAt: 1, refetch }
    reads.set(key, read)
    return read
  }
  return {
    ...actual,
    useRepositoryList,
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

async function renderGroupedList() {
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
          { initialEntries: ['/repository?group=counterparty'] },
          createElement(Routes, null, createElement(Route, { path: '/repository', element: createElement(RepositoryListScreen) })),
        ),
      ),
    )
  })
}

beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  calls = []
  reads.clear()
})
afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
  document.body.innerHTML = ''
})

describe('a grouped load makes one List call when the answer seeds every group (LB-921)', () => {
  it('reads no per-group batch when groupRows seeds both groups', async () => {
    seeded = true
    await renderGroupedList()
    // one call: the page-level grouped read (groups + both groups' rows, via groupRows)
    expect(calls).toHaveLength(1)
    const params = JSON.parse(calls[0]!) as RepositoryListParams
    expect(params.group).toBeUndefined()
    expect(params.firstGroups).toBeGreaterThan(0)
    expect(params.groupLimit).toBe(25)
    // both groups' rows are on screen, read from the one answer
    expect(host.querySelectorAll('.pb-row').length).toBe(2)
  })

  it('without groupRows, falls back to one call per first-screen group — still bounded', async () => {
    seeded = false
    await renderGroupedList()
    // 1 page-level call + 1 per group (both groups are within FIRST_SCREEN_GROUPS) = 3
    expect(calls).toHaveLength(3)
    const groupCalls = calls.map((c) => JSON.parse(c) as RepositoryListParams).filter((p) => p.group !== undefined)
    expect(groupCalls.map((p) => p.group).sort()).toEqual(['acme', 'birch'])
    // neither per-group call ever asks for firstGroups/groupLimit (only the page-level read does)
    expect(groupCalls.every((p) => p.firstGroups === undefined && p.groupLimit === undefined)).toBe(true)
    expect(host.querySelectorAll('.pb-row').length).toBe(2)
  })
})

describe('the combined read, case by case (LB-921 hard parts)', () => {
  it('a group the answer leaves out (its rows could not be built) reads itself, alone', async () => {
    seeded = true
    const only = GROUPS[0]!
    seededRowsFilter = (v) => v === only.value
    await renderGroupedList()
    seededRowsFilter = () => true
    const groupCalls = calls.map((c) => JSON.parse(c) as RepositoryListParams).filter((p) => p.group !== undefined)
    expect(groupCalls.map((p) => p.group)).toEqual(['birch'])
    expect(host.querySelectorAll('.pb-row').length).toBe(2)
  })

  it('a new answer of the page read refreshes the seeded groups, never leaving older rows', async () => {
    seeded = true
    await renderGroupedList()
    expect(host.textContent).toContain('acme')
    // the page read answers again (a background re-read) with new rows for Acme
    const pageKey = calls[0]!
    const old = reads.get(pageKey)!
    const fresh: RepositoryRead<RepositoryList> = {
      ...old,
      updatedAt: 2,
      data: { ...old.data!, groupRows: [{ value: 'acme', rows: [row('acme-renamed')], hasMore: false }, { value: 'birch', rows: [row('birch')], hasMore: false }] },
    }
    reads.set(pageKey, fresh)
    await act(async () => {
      root.render(
        createElement(
          TooltipProvider,
          null,
          createElement(
            MemoryRouter,
            { initialEntries: ['/repository?group=counterparty'] },
            createElement(Routes, null, createElement(Route, { path: '/repository', element: createElement(RepositoryListScreen) })),
          ),
        ),
      )
    })
    expect(host.textContent).toContain('acme-renamed')
  })
})
