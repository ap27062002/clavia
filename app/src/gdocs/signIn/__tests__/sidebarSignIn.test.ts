// The sidebar's token (LB-1077 review): dropped and forgotten when the platform refuses it, and
// a pop-up sign-in whose message never reached the sidebar settled by the app's session check.
import { beforeEach, describe, expect, it, vi } from 'vitest'

const ORIGIN = 'https://app.example'

type SignIn = typeof import('../sidebarSignIn')
type Sidebar = typeof import('../../useSidebar')

let signIn: SignIn
let sidebar: Sidebar

beforeEach(async () => {
  // the token and the fetch wrapper are per page: a fresh module per test
  vi.resetModules()
  signIn = await import('../sidebarSignIn')
  sidebar = await import('../../useSidebar')
})

/** A window whose fetch answers each call with the next status, and keeps the headers it was sent. */
function fakeWin(statuses: number[]) {
  const seen: (string | null)[] = []
  const win = {
    location: { origin: ORIGIN },
    fetch: (async (_input: RequestInfo | URL, init?: RequestInit) => {
      seen.push(new Headers(init?.headers).get('x-ua-at'))
      return new Response(null, { status: statuses.shift() ?? 200 })
    }) as typeof fetch,
  }
  return { win, seen }
}

describe('the sidebar token', () => {
  it('when the platform answers 401, stops sending the token and says so once', async () => {
    const { win, seen } = fakeWin([200, 401, 200])
    const refused = vi.fn()
    signIn.sendTokenOnPlatformCalls('tok-1', win, refused)
    await win.fetch(`${ORIGIN}/api/a`)
    await win.fetch(`${ORIGIN}/api/b`)
    await win.fetch(`${ORIGIN}/api/c`)
    expect(seen).toEqual(['tok-1', 'tok-1', null])
    expect(refused).toHaveBeenCalledTimes(1)
  })

  it('a 401 to a call that did not carry the token forgets nothing', async () => {
    const { win } = fakeWin([401])
    const refused = vi.fn()
    signIn.sendTokenOnPlatformCalls('tok-1', win, refused)
    await win.fetch('https://elsewhere.example/api/a')
    expect(refused).not.toHaveBeenCalled()
  })

  it('useSidebar installs the token so a 401 asks the add-on to clear it', async () => {
    const { win, seen } = fakeWin([401, 200])
    const clearToken = vi.fn(async () => undefined)
    sidebar.installSidebarToken({ clearToken }, 'tok-2', win)
    await win.fetch(`${ORIGIN}/auth/x`)
    await win.fetch(`${ORIGIN}/auth/y`)
    expect(clearToken).toHaveBeenCalledTimes(1)
    expect(seen).toEqual(['tok-2', null])
  })

  it('forgetSidebarToken (the login page opened in the sidebar) stops sending it and clears it, best effort', async () => {
    const { win, seen } = fakeWin([])
    signIn.sendTokenOnPlatformCalls('tok-3', win)
    const clearToken = vi.fn(async () => {
      throw new Error('the sidebar did not answer')
    })
    await expect(signIn.forgetSidebarToken({ clearToken })).resolves.toBeUndefined()
    await win.fetch(`${ORIGIN}/api/a`)
    expect(clearToken).toHaveBeenCalledTimes(1)
    expect(seen).toEqual([null])
  })
})

describe('a pop-up sign-in with no message back (window.opener cut)', () => {
  it('a signed-in message is the answer, with no session check', async () => {
    const check = vi.fn(async () => false)
    expect(await signIn.settlePopupSignIn({ signedIn: true, token: 't' }, check)).toEqual({ signedIn: true, token: 't' })
    expect(check).not.toHaveBeenCalled()
  })

  it('closed with no message, but the session works in the frame: signed in', async () => {
    expect(await signIn.settlePopupSignIn({ signedIn: false, token: null }, async () => true)).toEqual({ signedIn: true, token: null })
  })

  it('closed with no message and no session: the plain reason, for Try again', async () => {
    const settled = await signIn.settlePopupSignIn({ signedIn: false, token: null }, async () => {
      throw new Error('401')
    })
    expect(settled.signedIn).toBe(false)
    expect(settled.reason).toBe(signIn.SIGN_IN_DID_NOT_REACH)
    expect(settled.reason).toMatch(/^Sign-in finished in the other window but did not reach the sidebar/)
  })
})

/** An in-memory stand-in for the frame's own storage. */
function memoryStore() {
  const map = new Map<string, string>()
  return {
    map,
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, v: string) => void map.set(k, v),
    removeItem: (k: string) => void map.delete(k),
  }
}

describe('the token the sidebar page keeps (the browser never sends the cookie in Google\'s frame)', () => {
  it('sends the session as x-ua-at, the header the platform reads in place of the cookie', async () => {
    const { win, seen } = fakeWin([200])
    signIn.sendTokenOnPlatformCalls('tok-3', win, undefined, memoryStore())
    await win.fetch(`${ORIGIN}/auth/interface/deployed`)
    expect(seen).toEqual(['tok-3'])
  })

  it('keeps the token in the page\'s own storage, and forgets it when the platform refuses it', async () => {
    const store = memoryStore()
    const { win } = fakeWin([401])
    signIn.sendTokenOnPlatformCalls('tok-4', win, undefined, store)
    expect(store.map.get(signIn.TOKEN_STORE_KEY)).toBe('tok-4')
    await win.fetch(`${ORIGIN}/api/user-context`)
    expect(store.map.has(signIn.TOKEN_STORE_KEY)).toBe(false)
  })

  it('resumes nothing outside the sidebar pages', () => {
    const store = memoryStore()
    store.setItem(signIn.TOKEN_STORE_KEY, 'tok-6')
    const connect = vi.fn(() => sidebarSaying(null).connection)
    expect(signIn.resumeKeptToken({ ...fakeWin([]).win }, store, connect)).toBe(false)
    expect(connect).not.toHaveBeenCalled()
  })
})

/** A sidebar link whose hello comes when `say` is called: a listed sidebar's hello, or null (none, or unlisted). */
function sidebarSaying(hello: { token: string | null } | null) {
  let say: () => void = () => undefined
  const said = new Promise<{ channel: 'clavia-gdocs'; kind: 'hello'; token: string | null } | null>((resolve) => {
    say = () => resolve(hello ? { channel: 'clavia-gdocs', kind: 'hello', token: hello.token } : null)
  })
  const clearToken = vi.fn(async () => undefined)
  return { connection: { hello: said, clearToken } as never, say, clearToken }
}

/** The sidebar's page inside a frame: index.html's flag set, and a parent that is not itself. */
const framedPage = (win: ReturnType<typeof fakeWin>['win']) => ({ ...win, parent: {}, __gdocsLoaderRan: true })

describe('the token waits for a hello from a listed sidebar (no other page may frame a signed-in Clavia)', () => {
  it('after the sign-in reload, the first call waits for the hello and carries the page\'s kept token', async () => {
    const store = memoryStore()
    store.setItem(signIn.TOKEN_STORE_KEY, 'tok-5')
    const { win, seen } = fakeWin([200])
    const page = framedPage(win)
    const sidebarLink = sidebarSaying({ token: null })
    expect(signIn.resumeKeptToken(page, store, () => sidebarLink.connection)).toBe(true)
    // the SDK's first "who is signed in" call starts before the hello
    const first = page.fetch(`${ORIGIN}/api/user-context`)
    await Promise.resolve()
    expect(seen).toEqual([])
    sidebarLink.say()
    await first
    expect(seen).toEqual(['tok-5'])
  })

  it('a listed parent\'s hello brings the add-on\'s token, which goes on every call after', async () => {
    const { win, seen } = fakeWin([200, 200])
    const page = framedPage(win)
    const sidebarLink = sidebarSaying({ token: 'tok-addon' })
    signIn.resumeKeptToken(page, memoryStore(), () => sidebarLink.connection)
    sidebarLink.say()
    await page.fetch(`${ORIGIN}/auth/interface/deployed`)
    await page.fetch(`${ORIGIN}/api/user-context`)
    expect(seen).toEqual(['tok-addon', 'tok-addon'])
  })

  it('an unlisted parent (no hello) gets no token, even with one kept in the frame', async () => {
    const store = memoryStore()
    store.setItem(signIn.TOKEN_STORE_KEY, 'tok-kept')
    const { win, seen } = fakeWin([401])
    const page = framedPage(win)
    const sidebarLink = sidebarSaying(null)
    signIn.resumeKeptToken(page, store, () => sidebarLink.connection)
    const call = page.fetch(`${ORIGIN}/api/user-context`)
    sidebarLink.say()
    await call
    expect(seen).toEqual([null])
    // nor is the kept copy wiped: it is the listed sidebar's, for when that one opens
    expect(store.map.get(signIn.TOKEN_STORE_KEY)).toBe('tok-kept')
    expect(sidebarLink.clearToken).not.toHaveBeenCalled()
  })

  it('a page that is not framed (the sign-in pop-up, a plain tab) sends no token and waits for nothing', async () => {
    const store = memoryStore()
    store.setItem(signIn.TOKEN_STORE_KEY, 'tok-kept')
    const { win, seen } = fakeWin([200])
    const page = { ...win, __gdocsLoaderRan: true } as ReturnType<typeof framedPage>
    page.parent = page
    const connect = vi.fn(() => sidebarSaying({ token: 'tok-addon' }).connection)
    expect(signIn.resumeKeptToken(page, store, connect)).toBe(false)
    expect(connect).not.toHaveBeenCalled()
    await page.fetch(`${ORIGIN}/api/user-context`)
    expect(seen).toEqual([null])
  })

  it('a call off the platform never waits for the hello', async () => {
    const { win, seen } = fakeWin([200])
    const page = framedPage(win)
    signIn.resumeKeptToken(page, memoryStore(), () => sidebarSaying({ token: 'tok-addon' }).connection)
    await page.fetch('https://fonts.example/inter.css')
    expect(seen).toEqual([null])
  })
})

describe('the token from the platform\'s session endpoint', () => {
  it('reads sessionToken from GET /api/session/get-session-token, with the cookie and no cache', async () => {
    const calls: { url: string; init?: RequestInit }[] = []
    const fetcher = (async (url: RequestInfo | URL, init?: RequestInit) => {
      calls.push({ url: String(url), init })
      return new Response(JSON.stringify({ sessionToken: 'tok-7' }), { status: 200 })
    }) as typeof fetch
    expect(await signIn.mintSidebarToken(fetcher, '/')).toBe('tok-7')
    expect(calls[0].url).toBe('/api/session/get-session-token')
    expect(calls[0].init).toMatchObject({ method: 'GET', credentials: 'include', cache: 'no-store' })
  })

  it('answers null when the platform refuses or sends no token', async () => {
    const refused = (async () => new Response(null, { status: 401 })) as typeof fetch
    const empty = (async () => new Response(JSON.stringify({}), { status: 200 })) as typeof fetch
    expect(await signIn.mintSidebarToken(refused, '/')).toBeNull()
    expect(await signIn.mintSidebarToken(empty, '/')).toBeNull()
  })
})
