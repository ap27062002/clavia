// A fake sidebar page for the transport tests: the window that frames the app, from Google's
// sidebar origin, relaying each call to a DocsTransport (the in-memory fake Google Doc) as
// gdocs-addon/Sidebar.html relays to Code.gs. Not a copy of Google: only what the app sees.

import type { DocsTransport } from '../transport'
import { DocsError } from '../transport'
import type { FrameWindow } from '../postMessageTransport'
import { CHANNEL, type CallMessage } from '../protocol'

export const SIDEBAR = 'https://n-abc123def-0lu-script.googleusercontent.com'

type Listener = (event: MessageEvent) => void

export interface FakeFrame {
  win: FrameWindow
  /** Everything the app posted up, with the origin it was posted to. */
  posted: { message: unknown; targetOrigin: string }[]
  /** The sidebar says hello, as Sidebar.html does on load. */
  hello: (token?: string | null, from?: string) => void
  /** A message from any window and origin, for the pinning tests. */
  deliver: (data: unknown, origin: string, source: unknown) => void
  /** When false, the sidebar takes calls and never answers them. */
  answers: boolean
  /** The tokens the add-on was asked to keep. */
  saved: (string | null)[]
}

export function fakeFrame(docs?: DocsTransport): FakeFrame {
  const listeners = new Set<Listener>()
  const posted: FakeFrame['posted'] = []
  const saved: (string | null)[] = []
  const deliver = (data: unknown, origin: string, source: unknown) => {
    for (const listener of [...listeners]) listener({ data, origin, source } as MessageEvent)
  }
  const frame: FakeFrame = {
    posted,
    saved,
    answers: true,
    deliver,
    hello: (token = null, from = SIDEBAR) => deliver({ channel: CHANNEL, kind: 'hello', token }, from, parent),
    win: {
      parent: { postMessage: (message, targetOrigin) => onPost(message, targetOrigin) },
      addEventListener: (_type, listener) => listeners.add(listener),
      removeEventListener: (_type, listener) => listeners.delete(listener),
    },
  }
  const parent = frame.win.parent

  async function run(op: CallMessage['op'], args: unknown[]): Promise<unknown> {
    if (op === 'saveToken') return void saved.push(String(args[0]))
    if (op === 'clearToken') return void saved.push(null)
    if (!docs) throw new DocsError('no document')
    if (op === 'get') return docs.get(args[0] as never)
    if (op === 'batchUpdate') return docs.batchUpdate(args[0] as never, (args[1] ?? undefined) as never)
    if (op === 'select') return docs.select(args[0] as never)
    return docs.selectionText()
  }

  function onPost(message: unknown, targetOrigin: string) {
    posted.push({ message, targetOrigin })
    const call = message as CallMessage
    if (call?.channel !== CHANNEL || call.kind !== 'call' || !frame.answers) return
    // google.script.run answers later, never in the same turn
    void Promise.resolve()
      .then(() => run(call.op, call.args))
      .then(
        (data) => deliver(JSON.parse(JSON.stringify({ channel: CHANNEL, kind: 'reply', id: call.id, ok: true, data: data ?? null })), SIDEBAR, parent),
        (error: unknown) =>
          deliver(
            {
              channel: CHANNEL,
              kind: 'reply',
              id: call.id,
              ok: false,
              error: error instanceof Error ? error.message : String(error),
              ...(error instanceof DocsError && error.status !== undefined ? { status: error.status } : {}),
            },
            SIDEBAR,
            parent,
          ),
      )
  }

  return frame
}
