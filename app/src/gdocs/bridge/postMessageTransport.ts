// The real DocsTransport (LB-1077): the app's page is an iframe inside the add-on's sidebar page
// (gdocs-addon/Sidebar.html), and every call goes up to it by postMessage. The sidebar page relays
// it to Code.gs through google.script.run, which calls the Docs API as the signed-in Google user,
// and posts the answer back. Every call carries an id; one that is not answered in time throws
// DocsError `unanswered`, so the engine treats a write as "may or may not have landed".
//
// Pinned both ways: only the window that framed this page (window.parent), from Google's sidebar
// origin, listed exactly in config.ts, is heard, and every call is posted to the one origin the hello came from.
// The sidebar pins this app's origin and its own iframe in the same way.

import { DocsError, type DocsTransport } from './transport'
import { sidebarOrigins } from '../config'
import { CHANNEL, type CallMessage, type HelloMessage, isOurs, isSidebarOrigin, type Op, type ReplyMessage } from './protocol'

/** How long each kind of call may take before it counts as unanswered, in ms. */
export interface Timeouts {
  hello: number
  read: number
  write: number
}

/**
 * A Docs API read of a long contract through Apps Script is a few seconds; a write is one
 * batchUpdate plus Google's own save. The limits leave room for a slow Google without leaving a
 * card spinning for good.
 */
export const DEFAULT_TIMEOUTS: Timeouts = { hello: 10_000, read: 30_000, write: 60_000 }

const WRITES: ReadonlySet<Op> = new Set<Op>(['batchUpdate', 'saveToken', 'clearToken'])

/** The few parts of `window` the transport uses, so a test can give it a fake parent. */
export interface FrameWindow {
  parent: { postMessage: (message: unknown, targetOrigin: string) => void }
  addEventListener: (type: 'message', listener: (event: MessageEvent) => void) => void
  removeEventListener: (type: 'message', listener: (event: MessageEvent) => void) => void
}

export interface SidebarConnection {
  transport: DocsTransport
  /** The sidebar's hello, or null when none came in time (the page is not in the add-on's sidebar). */
  hello: Promise<HelloMessage | null>
  /** Asks the add-on to keep this Clavia token for the Google user (sign-in). */
  saveToken: (token: string) => Promise<void>
  /** Asks the add-on to forget the token (signed out, or the server refused it). */
  clearToken: () => Promise<void>
  close: () => void
}

interface Waiting {
  resolve: (data: unknown) => void
  reject: (error: Error) => void
  timer: ReturnType<typeof setTimeout>
}

/** True when this page is framed by another page: the only place the sidebar can be. */
export function isFramed(win: Window = window): boolean {
  try {
    return win.parent !== win
  } catch {
    return true
  }
}

/** The transport over postMessage to the sidebar page that framed this one. */
export function connectToSidebar(
  win: FrameWindow = window,
  timeouts: Partial<Timeouts> = {},
  /** The exact sidebar origins allowed (config.ts). Empty: every hello is refused at once. */
  origins: readonly string[] = sidebarOrigins(),
): SidebarConnection {
  const limits = { ...DEFAULT_TIMEOUTS, ...timeouts }
  const waiting = new Map<number, Waiting>()
  let next = 1
  let sidebarOrigin: string | null = null
  let closed = false

  let settleHello: (hello: HelloMessage | null) => void = () => undefined
  const hello = new Promise<HelloMessage | null>((resolve) => {
    settleHello = resolve
  })
  const helloTimer = setTimeout(() => settleHello(null), limits.hello)
  // no origin listed for this deployment: nobody may drive the document, so do not wait for a hello
  if (origins.length === 0) settleHello(null)

  const onMessage = (event: MessageEvent) => {
    // only the window that framed us, from one of our listed sidebar origins, and once known only that origin
    if (event.source !== (win.parent as unknown) || !isSidebarOrigin(event.origin, origins)) return
    if (sidebarOrigin && event.origin !== sidebarOrigin) return
    const data: unknown = event.data
    if (!isOurs(data)) return
    if (data.kind === 'hello') {
      sidebarOrigin = event.origin
      clearTimeout(helloTimer)
      const token = (data as Partial<HelloMessage>).token
      settleHello({ channel: CHANNEL, kind: 'hello', token: typeof token === 'string' && token ? token : null })
      return
    }
    if (data.kind !== 'reply') return
    const reply = data as ReplyMessage
    const call = waiting.get(reply.id)
    if (!call) return
    waiting.delete(reply.id)
    clearTimeout(call.timer)
    if (reply.ok) call.resolve(reply.data)
    else call.reject(new DocsError(reply.error || 'Google Docs refused the call', reply.status === undefined ? {} : { status: reply.status }))
  }
  win.addEventListener('message', onMessage)

  // a sidebar already loaded before this page listened sends its hello again when asked; '*' is
  // safe here: the ask carries nothing, and the answer is checked as every message is
  try {
    win.parent.postMessage({ channel: CHANNEL, kind: 'hello?' }, '*')
  } catch {
    // no parent to ask: the hello times out
  }

  async function call(op: Op, args: unknown[]): Promise<unknown> {
    if (closed) throw new DocsError('The Google Docs sidebar is closed', { unanswered: true })
    const said = await hello
    if (!said || !sidebarOrigin) throw new DocsError('The Google Docs sidebar did not answer', { unanswered: true })
    const id = next++
    const message: CallMessage = { channel: CHANNEL, kind: 'call', id, op, args }
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        waiting.delete(id)
        reject(new DocsError('Google Docs did not answer in time', { unanswered: true }))
      }, WRITES.has(op) ? limits.write : limits.read)
      waiting.set(id, { resolve, reject, timer })
      win.parent.postMessage(message, sidebarOrigin as string)
    })
  }

  const transport: DocsTransport = {
    get: async (options) => (await call('get', [options])) as Awaited<ReturnType<DocsTransport['get']>>,
    batchUpdate: async (requests, writeControl) =>
      (await call('batchUpdate', [requests, writeControl ?? null])) as Awaited<ReturnType<DocsTransport['batchUpdate']>>,
    select: async (range) => {
      await call('select', [range])
    },
    selectionText: async () => {
      const text = await call('selectionText', [])
      return typeof text === 'string' ? text : ''
    },
  }

  return {
    transport,
    hello,
    saveToken: async (token) => {
      await call('saveToken', [token])
    },
    clearToken: async () => {
      await call('clearToken', [])
    },
    close: () => {
      closed = true
      clearTimeout(helloTimer)
      win.removeEventListener('message', onMessage)
      for (const [id, pending] of waiting) {
        clearTimeout(pending.timer)
        pending.reject(new DocsError('The Google Docs sidebar is closed', { unanswered: true }))
        waiting.delete(id)
      }
      settleHello(null)
    },
  }
}
