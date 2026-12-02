// Signing in to Clavia inside the Google Docs sidebar (LB-1077, google-docs-add-on.sign-in,
// dec.2026-11-26.the-google-docs-sidebar-signs-in-by-pop-up-and-token).
//
// The sidebar is a frame inside Google's page, so the app's session cookie is a third-party cookie
// there: a browser that blocks those never sends it, and an identity provider refuses to load in a
// frame. So, as the Word pane does with Office's dialog (word/office.ts signInWithDialog), the
// sign-in runs in a pop-up, a top-level window where the login page and the cookie work as on the
// web. The pop-up lands on /gdocs/signed-in, which asks the server for a token and posts it back to
// the sidebar's page; the add-on keeps the token for the Google user (Code.gs, user properties) and
// hands it to the page on every open; the page sends it on its calls to the platform.
//
// The token is the session's own access token, sent as the `x-ua-at` header, which the platform
// already accepts in place of the `_at` cookie (checked on QA, 2026-11-27: `Authorization: Bearer`
// is refused). The pop-up reads the token from the platform's own session endpoint,
// SIDEBAR_TOKEN_PATH, which answers the caller's session token (checked on QA, 2026-11-27: the
// same value as the `_at` cookie, and accepted as `x-ua-at`), so no platform change is needed.
//
// The page keeps the token in its own storage too, which a browser partitions by the site that
// frames it. That partition is Google Docs', shared by every add-on's frame, so it proves nothing
// about who framed us: the token, the add-on's or the page's copy, goes on a call only after a
// hello from a LISTED sidebar origin (config.ts). Until that hello settles (or times out) the
// page's platform calls wait, so after the sign-in reloads the page the app's first "who is
// signed in" call still carries the token; framed by anyone else, or not framed, none is sent.

import { appBase } from '@/lib/appBase'

import { connectToSidebar, isFramed, type SidebarConnection } from '../bridge/postMessageTransport'

export const SIGN_IN_CHANNEL = 'clavia-gdocs-signin'

/** What /gdocs/signed-in posts to the page that opened the pop-up. */
export interface SignedInMessage {
  channel: typeof SIGN_IN_CHANNEL
  kind: 'signed-in'
  /** The sidebar's token, or null when the platform gave none. */
  token: string | null
}

/**
 * The platform's session endpoint on the app's own origin (uacode api SessionRestAPI
 * `GET /api/session/get-session-token` → `{ sessionToken }`), answered only to a caller that holds
 * the session, as the sign-in pop-up does.
 */
export const SIDEBAR_TOKEN_PATH = '/api/session/get-session-token'

/** The header the platform reads the access token from, in place of the `_at` cookie. */
export const TOKEN_HEADER = 'x-ua-at'

/** Where the sidebar's page keeps the token in its own (partitioned) storage. */
export const TOKEN_STORE_KEY = 'clavia-gdocs-at'

type TokenStore = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>

const frameStore = (): TokenStore | null => {
  try {
    return typeof window === 'undefined' ? null : window.localStorage
  } catch {
    return null // storage blocked: the add-on's copy still comes with its hello
  }
}

/** Keeps (or, with null, forgets) the token in the page's own storage; best effort. */
export function keepTokenInFrame(token: string | null, store: TokenStore | null = frameStore()): void {
  try {
    if (token) store?.setItem(TOKEN_STORE_KEY, token)
    else store?.removeItem(TOKEN_STORE_KEY)
  } catch {
    // storage full or blocked: the add-on's copy is the one that lasts
  }
}

export function tokenInFrame(store: TokenStore | null = frameStore()): string | null {
  try {
    return store?.getItem(TOKEN_STORE_KEY) || null
  } catch {
    return null
  }
}

/** What a pop-up sign-in answered. */
export interface PopupSignIn {
  signedIn: boolean
  token: string | null
}

/** The login page in the pop-up, sent back to /gdocs/signed-in; with an SSO provider, started at once. */
export function popupSignInUrl(origin: string, base: string, identityProviderId?: string): string {
  const prefix = appBase(base)
  const params = new URLSearchParams({ returnTo: `${prefix}/gdocs/signed-in` })
  // the login page starts this provider by itself (routes/Login.tsx, as the Word dialog does)
  if (identityProviderId) params.set('idp', identityProviderId)
  return `${origin}${prefix}/login?${params}`
}

/** Said when the browser kept the pop-up from opening. */
export const POPUP_BLOCKED = 'The sign-in window was blocked. Allow pop-ups for Google Docs, then press Sign in again.'

interface PopupWindow {
  open: (url: string, target: string, features: string) => { closed: boolean; close?: () => void } | null
  location: { origin: string }
  addEventListener: (type: 'message', listener: (event: MessageEvent) => void) => void
  removeEventListener: (type: 'message', listener: (event: MessageEvent) => void) => void
}

export function isSignedInMessage(data: unknown): data is SignedInMessage {
  const message = data as Partial<SignedInMessage> | null
  return typeof message === 'object' && message !== null && message.channel === SIGN_IN_CHANNEL && message.kind === 'signed-in'
}

/**
 * Said when the pop-up closed without telling the sidebar it signed in, and the session does not
 * work in the frame either. An identity provider's Cross-Origin-Opener-Policy can cut the pop-up's
 * link back to this page (window.opener), so a finished sign-in never reaches it. The server-side
 * fallback (a one-time code) is listed in README.md as needed later.
 */
export const SIGN_IN_DID_NOT_REACH =
  'Sign-in finished in the other window but did not reach the sidebar. Your browser may have cut the link between the two windows. Press Try again.'

/** A pop-up sign-in, settled: with the reason to show when it did not reach the sidebar. */
export interface SettledSignIn extends PopupSignIn {
  reason?: string
}

/**
 * Once the pop-up is done: a signed-in message is the answer. With none (closed, or its message
 * cut off), the app's own session check decides: if the cookie works in the frame, the person is
 * signed in; if not, the plain reason, for a Try again.
 */
export async function settlePopupSignIn(answer: PopupSignIn, sessionWorks: () => Promise<boolean>): Promise<SettledSignIn> {
  if (answer.signedIn) return answer
  const works = await sessionWorks().catch(() => false)
  return works ? { signedIn: true, token: null } : { signedIn: false, token: null, reason: SIGN_IN_DID_NOT_REACH }
}

/** The pop-up sign-in under way, so a second press joins it. */
let open: Promise<PopupSignIn> | null = null

/**
 * Opens the sign-in pop-up and waits for it. Resolves signed in with the token once the pop-up's
 * /gdocs/signed-in page reports back, or not signed in once the person closes it. Only the
 * pop-up this call opened, on this app's own origin, is heard. Rejects when the browser blocks it.
 * A second call while one is open goes to the same pop-up (two presses, one sign-in).
 */
export function signInWithPopup(url: string, win: PopupWindow = window, everyMs = 500): Promise<PopupSignIn> {
  if (open) return open
  const popup = win.open(url, 'clavia-gdocs-signin', 'popup,width=480,height=680')
  if (!popup) return Promise.reject(new Error(POPUP_BLOCKED))
  open = new Promise<PopupSignIn>((resolve) => {
    const finish = (answer: PopupSignIn) => {
      clearInterval(timer)
      win.removeEventListener('message', onMessage)
      open = null
      resolve(answer)
    }
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== win.location.origin || event.source !== (popup as unknown) || !isSignedInMessage(event.data)) return
      const token = typeof event.data.token === 'string' && event.data.token ? event.data.token : null
      finish({ signedIn: true, token })
    }
    win.addEventListener('message', onMessage)
    const timer = setInterval(() => {
      if (popup.closed) finish({ signedIn: false, token: null })
    }, everyMs)
  })
  return open
}

/**
 * Run in the pop-up, a top-level window where the session cookie is sent: asks the platform for
 * the session's token, which the sidebar then sends as `x-ua-at` instead of the cookie. Null on
 * any refusal, and the sidebar falls back to the cookie where the browser still sends it.
 */
export async function mintSidebarToken(fetcher: typeof fetch = fetch, base: string = import.meta.env.BASE_URL): Promise<string | null> {
  try {
    const response = await fetcher(`${appBase(base)}${SIDEBAR_TOKEN_PATH}`, {
      method: 'GET',
      credentials: 'include',
      cache: 'no-store',
      headers: { Accept: 'application/json' },
    })
    if (!response.ok) return null
    const body = (await response.json()) as { sessionToken?: unknown }
    return typeof body.sessionToken === 'string' && body.sessionToken ? body.sessionToken : null
  } catch {
    return null
  }
}

/** Run on /gdocs/signed-in: tells the sidebar's page the sign-in finished. False with no opener. */
export async function reportSignedIn(
  win: { opener: { postMessage: (message: unknown, origin: string) => void } | null; location: { origin: string } } = window,
  mint: () => Promise<string | null> = () => mintSidebarToken(),
): Promise<boolean> {
  if (!win.opener) return false
  const token = await mint()
  const message: SignedInMessage = { channel: SIGN_IN_CHANNEL, kind: 'signed-in', token }
  // the sidebar's page is this app, so only this origin may read it
  win.opener.postMessage(message, win.location.origin)
  return true
}

// ---------- the link to the sidebar ----------

let shared: SidebarConnection | null | undefined

/** This page's one link to the sidebar that framed it, or null when the page is not framed. */
export function sidebarConnection(): SidebarConnection | null {
  if (shared === undefined) shared = typeof window !== 'undefined' && isFramed(window) ? connectToSidebar(window) : null
  return shared
}

// ---------- sending the token ----------

let current: string | null = null
let wrapped = false
/** Called once when the platform answers 401 to a call that carried the token. */
let whenRefused: (() => void) | null = null
/** While set, platform calls wait for it: the sidebar's hello, which decides the token (resumeKeptToken). */
let holding: Promise<void> | null = null

type FetchWindow = { fetch: typeof fetch; location: { origin: string } }

/** Whether a url is a call to the platform on this origin: /api or /auth, under the app's base or not. */
export function isPlatformCall(url: string, origin: string): boolean {
  try {
    const parsed = new URL(url, origin)
    return parsed.origin === origin && /(^|\/)(api|auth)\//.test(parsed.pathname)
  } catch {
    return false
  }
}

/** Wraps the page's fetch once: a platform call waits for the hello, then carries the token if one is set. */
function wrapFetch(win: FetchWindow, store: TokenStore | null): void {
  if (wrapped) return
  wrapped = true
  const original = win.fetch.bind(win)
  win.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url
    if (!isPlatformCall(url, win.location.origin)) return original(input, init)
    if (holding) await holding
    const sent = current
    if (!sent) return original(input, init)
    const headers = new Headers(init?.headers ?? (typeof input === 'object' && 'headers' in input ? input.headers : undefined))
    if (headers.has(TOKEN_HEADER)) return original(input, init)
    headers.set(TOKEN_HEADER, sent)
    const response = await original(input, { ...init, headers })
    // the platform refused this token (expired, revoked): stop sending it, and say so once
    if (response.status === 401 && current === sent) {
      const refused = whenRefused
      current = null
      whenRefused = null
      keepTokenInFrame(null, store)
      refused?.()
    }
    return response
  }
}

/**
 * From now on every fetch to the platform on this origin carries `x-ua-at: <token>` (null stops
 * it), and the page keeps the token in its own storage. Called only once a listed sidebar said
 * hello (useSidebar.ts, GoogleDocsSignIn.tsx, resumeKeptToken). Calls the SDK makes another way
 * (XMLHttpRequest, for an upload) do not carry it. When the platform answers 401 to a call that
 * carried the token, the token stops being sent and is forgotten, and `onRefused` is called, once
 * (useSidebar.ts asks the add-on to forget it).
 */
export function sendTokenOnPlatformCalls(
  token: string | null,
  win: FetchWindow = window,
  onRefused?: () => void,
  store: TokenStore | null = frameStore(),
): void {
  current = token
  whenRefused = token ? (onRefused ?? null) : null
  keepTokenInFrame(token, store)
  if (token) wrapFetch(win, store)
}

/** The part of the sidebar link that forgets the token. */
interface ForgetsToken {
  clearToken: () => Promise<void>
}

/**
 * The token is no good (the platform answered 401, or the login page opened in the sidebar):
 * stop sending it, and ask the add-on to forget it for this Google user, best effort.
 */
export async function forgetSidebarToken(connection: ForgetsToken | null | undefined): Promise<void> {
  // as sendTokenOnPlatformCalls(null), with no window needed
  current = null
  whenRefused = null
  keepTokenInFrame(null)
  await connection?.clearToken().catch(() => undefined)
}

/**
 * On the sidebar's pages inside a frame: every platform call waits for the sidebar's hello (or
 * its timeout). A hello from a listed origin brings the add-on's token, or lets the page's own
 * copy be used, and that token goes on the waiting calls and every one after, so the SDK's first
 * "who is signed in" call carries it after a sign-in reload. No hello (an unlisted parent, or no
 * sidebar): no token is sent. Run when this module loads, before the app renders (App → Login →
 * GoogleDocsSignIn imports it). Not framed (the sign-in pop-up, a plain tab): does nothing.
 */
export function resumeKeptToken(
  win: (FetchWindow & { parent?: unknown; __gdocsLoaderRan?: boolean }) | undefined = typeof window === 'undefined' ? undefined : (window as never),
  store: TokenStore | null = frameStore(),
  connect: () => Pick<SidebarConnection, 'hello' | 'clearToken'> | null = sidebarConnection,
): boolean {
  if (!win?.__gdocsLoaderRan || !isFramed(win as unknown as Window)) return false
  const connection = connect()
  if (!connection) return false
  holding = connection.hello
    .then((hello) => {
      if (!hello) return
      const kept = hello.token ?? tokenInFrame(store)
      if (kept) sendTokenOnPlatformCalls(kept, win, () => void forgetSidebarToken(connection), store)
    })
    .catch(() => undefined)
    .finally(() => {
      holding = null
    })
  wrapFetch(win, store)
  return true
}

resumeKeptToken()
