// @vitest-environment happy-dom
// The sidebar's sign-in screen offers a sign-in, and tries a kept token, only once a LISTED
// sidebar said hello (LB-1077 review): framed by anyone else it shows the not-connected state.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

let hello: { token: string | null } | null = null
const sendToken = vi.fn()
const userContext = vi.fn(async () => ({ user: { id: 'u-1' } }))

const navigated = vi.hoisted(() => [] as string[])
// the pane opens inside the page (no page load: the deployed server would send it to /login)
vi.mock('react-router-dom', async (importOriginal) => ({
  ...(await importOriginal<typeof import('react-router-dom')>()),
  useNavigate: () => (to: string) => void navigated.push(to),
}))
vi.mock('@/word/WordSignIn', () => ({ default: () => createElement('button', { 'data-sign-in': '' }, 'Sign in') }))
vi.mock('@unifyapps/app-builder-sdk/hooks/user', () => ({ getApiUserContext: () => userContext() }))
vi.mock('../../GoogleDocsPane', () => ({ SidebarNotConnected: () => createElement('p', { 'data-gdocs-state': 'not-connected' }, 'not connected') }))
vi.mock('../sidebarSignIn', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../sidebarSignIn')>()),
  sidebarConnection: () => ({
    hello: Promise.resolve(hello ? { channel: 'clavia-gdocs', kind: 'hello', token: hello.token } : null),
    saveToken: async () => undefined,
    clearToken: async () => undefined,
  }),
  sendTokenOnPlatformCalls: (token: string | null) => sendToken(token),
}))

const { default: GoogleDocsSignIn } = await import('../GoogleDocsSignIn')

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

let root: Root
let container: HTMLElement
const replaced = navigated

async function show() {
  await act(async () => {
    root.render(createElement(GoogleDocsSignIn, { ssoProviders: [] }))
  })
  for (let i = 0; i < 5; i++) await act(async () => new Promise((resolve) => setTimeout(resolve, 0)))
}

beforeEach(() => {
  sendToken.mockClear()
  replaced.length = 0
  container = document.createElement('div')
  document.body.appendChild(container)
  root = createRoot(container)
})

afterEach(() => {
  act(() => root.unmount())
  container.remove()
  vi.restoreAllMocks()
})

describe('the Google Docs sign-in screen', () => {
  it('an unlisted parent (no hello): no sign-in, no token, the not-connected state', async () => {
    hello = null
    window.localStorage.setItem('clavia-gdocs-at', 'tok-kept')
    await show()
    expect(container.querySelector('[data-gdocs-state="not-connected"]')).not.toBeNull()
    expect(container.querySelector('[data-sign-in]')).toBeNull()
    expect(sendToken).not.toHaveBeenCalled()
    expect(replaced).toEqual([])
  })

  it('a listed parent with a kept token: the token is sent, and the pane opens signed in', async () => {
    hello = { token: 'tok-addon' }
    await show()
    expect(sendToken).toHaveBeenCalledWith('tok-addon')
    expect(replaced).toHaveLength(1)
    expect(replaced[0]).toMatch(/\/gdocs$/)
  })

  it('a listed parent with no token: the sign-in is offered', async () => {
    hello = { token: null }
    window.localStorage.removeItem('clavia-gdocs-at')
    await show()
    expect(container.querySelector('[data-sign-in]')).not.toBeNull()
    expect(sendToken).not.toHaveBeenCalled()
  })
})
