// @vitest-environment happy-dom
// Atlas LB-904: type "birch", pause, press space. About a second later the space was gone and
// the box read "birch" again, so typing on gave "birchlabs". The address keeps the search
// trimmed, and the box's "sent" copy did not, so the screen took its own search for Back or a
// link and put the address's text back in the box. The box keeps what is typed; only the text
// sent to the search (and kept in the address) is trimmed.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes, useLocation, useNavigate, type NavigateFunction } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { RepositoryDeleteResult, RepositoryDownloadResult, RepositoryList, RepositoryRead } from '@/data/repository'

// one stable object: ListBatch's effect depends on the whole read object
const LOADING_READ: RepositoryRead<RepositoryList> = {
  available: true,
  loading: true,
  forbidden: false,
  data: undefined,
  error: undefined,
  updatedAt: undefined,
  refetch: () => undefined,
}

vi.mock('@/data/repository', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data/repository')>()
  return {
    ...actual,
    useRepositoryList: () => LOADING_READ,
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
let search = ''
let navigate: NavigateFunction

function Probe() {
  search = useLocation().search
  navigate = useNavigate()
  return null
}

beforeEach(async () => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
  await act(async () => {
    root.render(
      createElement(
        MemoryRouter,
        { initialEntries: ['/repository'] },
        createElement(Probe),
        createElement(Routes, null, createElement(Route, { path: '/repository', element: createElement(RepositoryListScreen) })),
      ),
    )
  })
})
afterEach(async () => {
  await act(async () => root.unmount())
  vi.useRealTimers()
  host.remove()
  document.body.innerHTML = ''
})

const box = () => host.querySelector<HTMLInputElement>('input[aria-label="Search documents"]')!
const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!
async function type(text: string) {
  await act(async () => {
    setValue.call(box(), text)
    box().dispatchEvent(new Event('input', { bubbles: true }))
  })
}
const pause = () => act(async () => vi.advanceTimersByTime(1000))
const addressQ = () => new URLSearchParams(search).get('q')

describe('the search box keeps what is typed (LB-904)', () => {
  it('a space typed after a pause stays in the box, and the address keeps the trimmed search', async () => {
    await type('birch')
    await pause()
    expect(addressQ()).toBe('birch')
    await type('birch ')
    await pause()
    expect(box().value).toBe('birch ')
    expect(addressQ()).toBe('birch')
    await type('birch labs')
    await pause()
    expect(box().value).toBe('birch labs')
    expect(addressQ()).toBe('birch labs')
  })

  it('the box still follows the address when it moves on its own', async () => {
    await type('birch ')
    await pause()
    await act(async () => navigate('/repository?q=acme', { replace: true }))
    expect(box().value).toBe('acme')
  })

  it('Escape still empties the box and the address', async () => {
    await type('birch ')
    await pause()
    await act(async () => box().dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })))
    expect(box().value).toBe('')
    expect(addressQ()).toBeNull()
  })
})
