// @vitest-environment happy-dom
// Atlas LB-904: in Intake, type "hitansh", pause, press space. The space was taken out of the
// box a moment later. The address keeps the search trimmed, and the box's "sent" copy did not,
// so the screen took its own search for Back or a link and put the address's text back in the
// box. The box keeps what is typed; only the text sent to the search is trimmed.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes, useLocation, useNavigate, type NavigateFunction } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

// one stable read object each, so no effect that depends on it fires on every render
const PAGE = { data: [], loading: true, error: undefined, hasMore: false, total: undefined, refetch: () => undefined }
const ME = { id: 'u1', name: 'Test', email: 'test@example.com', roles: [], teams: [] }
const PEOPLE = { me: ME, users: [], byId: new Map(), loading: false, error: undefined }
const DELETE = { deleteRequest: async () => undefined, isPending: false }
const refresh = () => undefined

vi.mock('@/data', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data')>()
  return {
    ...actual,
    // the real hooks read live automations through a platform this test has none of
    useRequestsPage: () => PAGE,
    useRequestCount: () => undefined,
    usePeople: () => PEOPLE,
    useSignedInUser: () => ME,
    useDeleteRequest: () => DELETE,
    useRefresh: () => refresh,
  }
})

const { default: IntakeListScreen } = await import('./IntakeListScreen')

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
        { initialEntries: ['/intake'] },
        createElement(Probe),
        createElement(Routes, null, createElement(Route, { path: '/intake', element: createElement(IntakeListScreen) })),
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

const box = () => host.querySelector<HTMLInputElement>('input[aria-label="Search intake"]')!
const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!
async function type(text: string) {
  await act(async () => {
    setValue.call(box(), text)
    box().dispatchEvent(new Event('input', { bubbles: true }))
  })
}
const pause = () => act(async () => vi.advanceTimersByTime(1000))
const addressQ = () => new URLSearchParams(search).get('q')

describe('the Intake search box keeps what is typed (LB-904)', () => {
  it('a space typed after a pause stays in the box, and the address keeps the trimmed search', async () => {
    await type('hitansh')
    await pause()
    expect(addressQ()).toBe('hitansh')
    await type('hitansh ')
    await pause()
    expect(box().value).toBe('hitansh ')
    expect(addressQ()).toBe('hitansh')
    await type('hitansh k')
    await pause()
    expect(box().value).toBe('hitansh k')
    expect(addressQ()).toBe('hitansh k')
  })

  it('the box still follows the address when it moves on its own', async () => {
    await type('hitansh ')
    await pause()
    await act(async () => navigate('/intake?q=acme', { replace: true }))
    expect(box().value).toBe('acme')
  })
})
