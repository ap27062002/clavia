// @vitest-environment happy-dom
// Atlas LB-880: open a Repository filter menu in the first second after the page opens, while
// the list's first read is still out. Three places showed a loading answer as if it were a real
// one:
//  1. Counterparty, Type, Status, Source: "Loading…" and the "Nothing matches" pseudo-element
//     (`.mx-fpop-secs:not(:has(.mx-fpop-sec))::after`) drew at once, because the loading note
//     was not wrapped in a `.mx-fpop-sec` the way every other note on this page is.
//  2. End date: its windows always drew with a real count, 0 before the answer came back.
//  3. "All": its number read 0 before any answer had ever come back, not just faint but 0.
//
// legal-repository-document.r.the-list-loads-as-the-intake-list-does ("show its loading ...
// states the way the Intake list does"): a loading state stands alone, never beside an answer
// it has not shown yet.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { RepositoryDeleteResult, RepositoryDownloadResult, RepositoryList, RepositoryRead } from '@/data/repository'

// The list's first read, still out: no answer, no error, just `loading: true` — exactly what
// every open chip sees in the first second after the page opens (the ticket's repro). ONE stable
// object, not a new one per call: `ListBatch`'s effect depends on the whole read object, so a
// fresh object (and a fresh `refetch`) on every render would re-fire that effect forever.
const LOADING_READ: RepositoryRead<RepositoryList> = {
  available: true,
  loading: true,
  forbidden: false,
  data: undefined,
  error: undefined,
  updatedAt: undefined,
  refetch: () => undefined,
}
const loadingRead = (): RepositoryRead<RepositoryList> => LOADING_READ

vi.mock('@/data/repository', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data/repository')>()
  return {
    ...actual,
    // The real hooks call a live automation binding (useExecuteWorkflowNode), which needs a
    // platform the test has none of. Only these three are called directly by the screen; every
    // pure helper (listParams, readRepositoryUrl, chipLabel, ...) stays real.
    useRepositoryList: loadingRead,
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
  useSharePoint: () => ({ row: 'loading' as const, baseUrl: undefined, refetchToken: async () => undefined, connect: () => undefined }),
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

const chipButton = (label: string) =>
  [...host.querySelectorAll<HTMLButtonElement>('.mx-dd')].find((b) => b.textContent?.trim() === label)!

describe('a value chip opened while the first read is still out (LB-880)', () => {
  it.each(['Counterparty', 'Type', 'Status', 'Source'])('%s shows only "Loading…", never "Nothing matches" at the same time', async (label) => {
    await act(async () => chipButton(label).click())
    const secs = document.querySelector('.mx-fpop-secs')!
    expect(secs).not.toBeNull()
    // the note must be wrapped in `.mx-fpop-sec` — the same wrap `.mx-fpop-secs:not(:has(.mx-fpop-sec))::after`
    // checks for — or the "Nothing matches" pseudo-content draws over the loading note (the bug).
    const sec = secs.querySelector(':scope > .mx-fpop-sec')
    expect(sec).not.toBeNull()
    // the wait is the ring with its words beside it (LB-571, PM answer 5 C), and nothing else
    expect(sec!.querySelector('.cv-ring-words[role="status"] .cv-ring')).not.toBeNull()
    expect(sec!.textContent).toBe('Loading…')
    // no option row was drawn from an answer that has not come back yet
    expect(secs.querySelectorAll('.mx-fpop-opt').length).toBe(0)
  })
})

describe('the End date menu opened while the first read is still out (LB-880)', () => {
  it('shows only "Loading…", never a window with a 0 count', async () => {
    await act(async () => chipButton('End date').click())
    const secs = document.querySelector('.rp-endpop .mx-fpop-secs')!
    expect(secs).not.toBeNull()
    expect(secs.querySelector('.cv-ring-words[role="status"] .cv-ring')).not.toBeNull()
    expect(secs.textContent).toBe('Loading…')
    // none of the End date windows (Expiring this month, ...) drew with a fake 0 count
    expect(secs.querySelectorAll('.mx-fpop-opt').length).toBe(0)
    expect(secs.querySelectorAll('.mx-fpop-n').length).toBe(0)
  })
})

describe('"All" opened while the first read has never come back (LB-880)', () => {
  it('shows no number at all, not a 0', () => {
    const n = host.querySelector('.rp-all .mx-dd-n')!
    expect(n).not.toBeNull()
    expect(n.textContent).toBe('')
    expect(n.getAttribute('aria-busy')).toBe('true')
  })
})
