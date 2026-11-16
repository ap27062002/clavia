// @vitest-environment happy-dom
// Atlas LB-882: Repository → when the list fails to load. The title said "The Repository could
// not be loaded" and the line under it said "The Repository could not be read." — the second
// line is just `parseListAnswer`'s own generic refusal fallback (data/repository.ts), not a real
// reason from the server, so it read as an unhelpful, technical restatement of the title.
//
// Expected (Hitansh Chandra, the ticket's own words): title "Couldn't load the Repository", line
// "Check your connection and try again. If it keeps happening, contact your admin.", with Retry
// as today. No book row pins exact wording for this screen's error state (proofs.md's
// proof.repository-a-failed-read-and-a-re-sort only requires "an error line saying the documents
// could not be loaded, not an empty-list message" — any wording that is an error, not an empty
// list, still satisfies it), so the ticket's own words are the decided copy.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { RepositoryDeleteResult, RepositoryDownloadResult, RepositoryList, RepositoryRead } from '@/data/repository'

const refetch = vi.fn()
// The server's own generic refusal text (data/repository.ts's parseListAnswer fallback), exactly
// what `first?.reason` held before this fix — proving the line no longer just echoes it. Retry
// (`list.retry`, mergeBatches.ts) calls `refetch()` on every failed batch read, so that is what
// this mock's Retry proves is still wired.
const failedRead: RepositoryRead<RepositoryList> = {
  available: true,
  loading: false,
  forbidden: false,
  data: undefined,
  error: 'The Repository could not be read.',
  updatedAt: undefined,
  refetch,
}

vi.mock('@/data/repository', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data/repository')>()
  return {
    ...actual,
    useRepositoryList: () => failedRead,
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
  refetch.mockClear()
  host = document.createElement('div')
  host.className = 'cv-app'
  document.body.appendChild(host)
  root = createRoot(host)
  await act(async () => {
    root.render(
      createElement(
        MemoryRouter,
        { initialEntries: ['/repository'] },
        createElement(Routes, null, createElement(Route, { path: '/repository', element: createElement(RepositoryListScreen) })),
      ),
    )
  })
})
afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
  document.body.innerHTML = ''
})

describe('the Repository list\'s error state says what to do, not the server\'s own refusal text (LB-882)', () => {
  it('shows the new title and line, with Retry', () => {
    expect(host.textContent).toContain("Couldn't load the Repository")
    expect(host.textContent).toContain('Check your connection and try again. If it keeps happening, contact your admin.')
    // the old, unhelpful wording is gone entirely
    expect(host.textContent).not.toContain('The Repository could not be loaded')
    expect(host.textContent).not.toContain('The Repository could not be read.')
    const retryBtn = [...host.querySelectorAll<HTMLButtonElement>('button')].find((b) => b.textContent?.trim() === 'Retry')
    expect(retryBtn, 'no Retry button').toBeTruthy()
  })

  it('Retry still refetches the failed read', async () => {
    const retryBtn = [...host.querySelectorAll<HTMLButtonElement>('button')].find((b) => b.textContent?.trim() === 'Retry')!
    await act(async () => retryBtn.click())
    expect(refetch).toHaveBeenCalled()
  })
})
