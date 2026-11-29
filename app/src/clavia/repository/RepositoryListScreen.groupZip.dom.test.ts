// @vitest-environment happy-dom
// Download ZIP on a grouped row (legal-repository-document.download-group,
// screen.repository-list.group-download-zip): the .zip is built on the server and can take real
// time, so the person must see feedback while it is prepared — the same way a single document's
// Download shows "Downloading <file>" (legal-repository-document.download). Before the fix
// (LB-883), the group's toast only fired after the server answered, so nothing showed while the
// .zip was being built.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { TooltipProvider } from '@/components/ui/tooltip'
import type { RepositoryDownloadResult, RepositoryFacets, RepositoryList, RepositoryListParams } from '@/data/repository'

const FACETS: RepositoryFacets = { counterparty: [], type: [], status: [], source: [], endDate: [] }
const GROUP = { value: 'acme', name: 'Acme Corp', count: 2 }
// a second group, so "the list stays usable" can be told apart from the same-group guard (LB-1396)
const GROUP2 = { value: 'birch', name: 'Birch Labs', count: 1 }

// The grouped headers' own read (offset 0, no `group` on the params) answers with the groups;
// each group's own rows (params.group set) answer empty, so the group is "ready" at once and the
// page never shows its own loading state in place of the group header (firstScreenReady).
// Memoized by key, so the same logical request keeps ONE object identity across re-renders —
// `ListBatch`'s effect depends on the whole read object, and a fresh object every render would
// loop forever (`onRead` -> `setStore` -> re-render -> a new object -> `onRead` again).
const readCache = new Map<string, { available: true; loading: false; forbidden: false; data: RepositoryList; refetch: () => undefined }>()
const readFor = (params: RepositoryListParams) => {
  const key = JSON.stringify(params)
  let read = readCache.get(key)
  if (!read) {
    const data: RepositoryList =
      params.group === undefined
        ? { rows: [], total: 3, all: 3, facets: FACETS, groups: [GROUP, GROUP2], inProcess: [], hasMore: false }
        : { rows: [], total: 0, all: 2, facets: FACETS, groups: [], inProcess: [], hasMore: false }
    read = { available: true, loading: false, forbidden: false, data, refetch: () => undefined }
    readCache.set(key, read)
  }
  return read
}
const NO_PARAMS_READ = { available: true, loading: false, forbidden: false, refetch: () => undefined }

// The server's answer to Download ZIP is held back until the test lets it go, so the toast shown
// the moment the .zip is "being prepared" can be told apart from one shown only once it is ready.
let resolveDownload: ((r: RepositoryDownloadResult) => void) | null = null
const runDownload = vi.fn(
  () =>
    new Promise<RepositoryDownloadResult>((resolve) => {
      resolveDownload = resolve
    }),
)

vi.mock('@/data/repository', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data/repository')>()
  return {
    ...actual,
    useRepositoryList: (params: RepositoryListParams | null) => (params ? readFor(params) : NO_PARAMS_READ),
    useRepositoryDownload: () => ({ run: runDownload, downloading: false }),
    useRepositoryDelete: () => ({ run: async () => ({ ok: false as const, forbidden: false, deleted: false, error: '' }), deleting: false }),
  }
})
vi.mock('@/lib/saveFile', () => ({ saveFromUrl: vi.fn(async () => 'saved') }))
const toastFn = vi.fn((..._args: unknown[]) => 'zip-toast')
const toastDismiss = vi.fn()
const toastError = vi.fn()
vi.mock('sonner', () => ({ toast: Object.assign(toastFn, { error: toastError, success: vi.fn(), info: vi.fn(), dismiss: toastDismiss }) }))

// LB-731: Head now reads the person's own SharePoint connection the way the chat composer does
// (useSharePoint.ts, which calls useSignedInUser -> a live query client this narrow screen test
// has none of); not what this ticket tests, so it stands in as always hidden.
vi.mock('@/clavia/chat/useSharePoint', () => ({
  useSharePoint: () => ({ row: 'loading' as const, baseUrl: undefined, refetchToken: async () => undefined, connect: () => undefined }),
}))

const { default: RepositoryListScreen } = await import('./RepositoryListScreen')

let root: Root
let host: HTMLElement

beforeEach(async () => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  runDownload.mockClear()
  toastFn.mockClear()
  toastDismiss.mockClear()
  toastError.mockClear()
  resolveDownload = null
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
  await act(async () => {
    root.render(
      createElement(
        TooltipProvider,
        null,
        createElement(MemoryRouter, { initialEntries: ['/repository?group=counterparty'] }, createElement(RepositoryListScreen)),
      ),
    )
  })
})
afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
  document.body.innerHTML = ''
})

const clickDownloadZip = async (groupName = 'Acme Corp') => {
  const groupHeader = [...host.querySelectorAll<HTMLElement>('.rp-grp')].find((h) => h.textContent?.includes(groupName))!
  const more = groupHeader.querySelector<HTMLButtonElement>('.pb-row-more')!
  await act(async () => more.click())
  const item = [...document.querySelectorAll<HTMLButtonElement>('[role="menuitem"]')].find((b) => b.textContent?.includes('Download ZIP'))!
  await act(async () => item.click())
}

describe('Download ZIP on a group shows feedback while the .zip is prepared (LB-883)', () => {
  it('shows "Downloading <group>.zip" as soon as it is picked, before the server answers', async () => {
    await clickDownloadZip()
    // the message is on screen while runDownload's promise is still unresolved — "while prepared"
    expect(resolveDownload).not.toBeNull()
    expect(toastFn).toHaveBeenCalledWith('Downloading Acme Corp.zip')
    expect(toastError).not.toHaveBeenCalled()
  })

  it('saves the file once the server answers, with no error toast', async () => {
    await clickDownloadZip()
    await act(async () => resolveDownload!({ ok: true, url: 'https://example/x.zip', fileName: 'Acme Corp.zip', count: 2, message: 'Downloading 2 documents from Acme Corp as one .zip file' }))
    expect(toastError).not.toHaveBeenCalled()
  })

  it('says how many documents the .zip holds once the server answers, in the same message (LB-1398)', async () => {
    await clickDownloadZip()
    await act(async () => resolveDownload!({ ok: true, url: 'https://example/x.zip', fileName: 'Acme Corp.zip', count: 2, message: 'Downloading 2 documents from Acme Corp as one .zip file' }))
    expect(toastFn).toHaveBeenLastCalledWith('Downloading 2 documents from Acme Corp as one .zip file', { id: 'zip-toast' })
  })

  it('counts the documents itself when the answer carries no message', async () => {
    await clickDownloadZip()
    await act(async () => resolveDownload!({ ok: true, url: 'https://example/x.zip', fileName: 'Acme Corp.zip', count: 1, message: '' }))
    expect(toastFn).toHaveBeenLastCalledWith('Downloading 1 document from Acme Corp as one .zip file', { id: 'zip-toast' })
  })

  it('a refusal shows its own error, not the preparing message twice', async () => {
    await clickDownloadZip()
    await act(async () => resolveDownload!({ ok: false, forbidden: false, deleted: false, error: 'Nothing to download yet.' }))
    expect(toastError).toHaveBeenCalledWith('Nothing to download yet.')
    expect(toastFn).toHaveBeenCalledTimes(1)
    expect(toastDismiss).toHaveBeenCalledWith('zip-toast')
  })
})

describe('A second Download ZIP on a group whose .zip is still being built starts nothing (LB-1396)', () => {
  it('sends one call and says the preparing message once when the same group is picked twice', async () => {
    await clickDownloadZip()
    await clickDownloadZip()
    expect(runDownload).toHaveBeenCalledTimes(1)
    expect(toastFn).toHaveBeenCalledTimes(1)
    expect(toastFn).toHaveBeenCalledWith('Downloading Acme Corp.zip')
  })

  it('lets another group through while the first group is still being built, so the list stays usable', async () => {
    await clickDownloadZip()
    await clickDownloadZip('Birch Labs')
    expect(runDownload).toHaveBeenCalledTimes(2)
    expect(runDownload).toHaveBeenLastCalledWith(expect.objectContaining({ op: 'group', group: 'birch' }))
    expect(toastFn).toHaveBeenCalledWith('Downloading Birch Labs.zip')
  })

  it('lets the next pick through once the first call has ended', async () => {
    await clickDownloadZip()
    await act(async () => resolveDownload!({ ok: true, url: 'https://example/x.zip', fileName: 'Acme Corp.zip', count: 2, message: '' }))
    await clickDownloadZip()
    expect(runDownload).toHaveBeenCalledTimes(2)
  })

  it('lets the next pick through after a refused call too', async () => {
    await clickDownloadZip()
    await act(async () => resolveDownload!({ ok: false, forbidden: false, deleted: false, error: 'Nothing to download yet.' }))
    await clickDownloadZip()
    expect(runDownload).toHaveBeenCalledTimes(2)
  })
})
