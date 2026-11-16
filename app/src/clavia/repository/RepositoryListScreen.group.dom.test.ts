// @vitest-environment happy-dom
// Atlas LB-851 (Hitansh, 16 Nov): "Also in live app, after selecting group by option the Group
// Feature remains highlighted, it should not be. It should behave like the filter options." A
// filter chip with a value picked keeps only `is-on` once its menu closes (clavia.css's
// `.mx-dd.is-on` carries no background — the bold text alone says it is active); the Group button
// must end up in exactly that same state, not an extra class or inline style standing in for the
// sunk fill the design review sent back.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { TooltipProvider } from '@/components/ui/tooltip'
import type { RepositoryDeleteResult, RepositoryDownloadResult, RepositoryList, RepositoryRead } from '@/data/repository'

const ANSWER: RepositoryList = {
  rows: [],
  total: 1,
  all: 1,
  facets: { counterparty: [], type: [], status: [], source: [], endDate: [] },
  groups: [{ value: 'acme', name: 'Acme Inc', count: 1 }],
  inProcess: [],
  hasMore: false,
}
// ONE stable object, not a new one per call (as the loading-state test's own LOADING_READ is):
// ListBatch's effect depends on the whole read object, so a fresh object (and a fresh `refetch`)
// on every render re-fires that effect every time, which sets state, which re-renders, which
// makes another fresh object — an infinite loop that never lets the test's render settle.
const READY_READ: RepositoryRead<RepositoryList> = {
  available: true,
  loading: false,
  forbidden: false,
  data: ANSWER,
  error: undefined,
  updatedAt: 1,
  refetch: () => undefined,
}
const readyRead = (): RepositoryRead<RepositoryList> => READY_READ

vi.mock('@/data/repository', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data/repository')>()
  return {
    ...actual,
    useRepositoryList: readyRead,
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

// LB-731: Head now reads the person's own SharePoint connection the way the chat composer does
// (useSharePoint.ts, which calls useSignedInUser -> a live query client this narrow screen test
// has none of); not what this ticket tests, so it stands in as always hidden.
vi.mock('@/clavia/chat/useSharePoint', () => ({
  useSharePoint: () => ({ row: 'hidden' as const, baseUrl: undefined, refetchToken: async () => undefined, connect: () => undefined, own: 'none' as const, ownLoading: false }),
}))

const { default: RepositoryListScreen } = await import('./RepositoryListScreen')

let root: Root
let host: HTMLElement

beforeEach(async () => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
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
          { initialEntries: ['/repository'] },
          createElement(Routes, null, createElement(Route, { path: '/repository', element: createElement(RepositoryListScreen) })),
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

const groupButton = () => host.querySelector<HTMLButtonElement>('.rp-group')!

describe('the Group button after choosing a grouping (legal-repository-document.r.the-group-button-shows-it-is-on)', () => {
  it('ends up "mx-dd rp-group is-on" — the same class shape a chosen filter chip carries, nothing more', async () => {
    expect(groupButton().className).toBe('mx-dd rp-group')
    await act(async () => groupButton().click())
    // the Group menu (a Popover) renders into document.body, not under `host`
    const option = [...document.querySelectorAll<HTMLButtonElement>('.mx-fpop-opt')].find((b) => b.textContent?.includes('Counterparty'))!
    expect(option).toBeDefined()
    await act(async () => option.click())
    expect(groupButton().className).toBe('mx-dd rp-group is-on')
    // no inline style (a sunk fill applied by hand rather than the shared `.is-on` look) is left
    // on the button once its menu has closed
    expect(groupButton().getAttribute('style')).toBeNull()
    expect(groupButton().textContent).toContain('Group: Counterparty')
  })
})
