// LB-820: a client tool (get_doc_overview, search_doc_text, read_doc_section, ...) is answered by
// word.js, in the same window, over the clientTools:* events (../../documentHost/web/clientTools.ts
// documents the protocol; word.js speaks it for Word, as does this app's own web doc bridge). A
// handler that throws inside Office.js, or simply never resolves, leaves the copilot waiting for a
// `clientTools:result` that never comes - the turn then spins for as long as the copilot's own
// poll keeps going (5+ minutes was seen on "Get doc overview" failing).
//
// This watches every invoke/result pair itself, with no dependence on word.js's own code: a call
// unanswered after RETRY_AFTER_MS is asked again once (word.js, or the web bridge, may still answer
// the second ask), and one still unanswered after TIMEOUT_MS gets a synthetic error result, so the
// copilot always has something to answer from and the turn never hangs forever.

const EVENT_INVOKE = 'clientTools:invoke'
const EVENT_RESULT = 'clientTools:result'
const SOURCE = 'unifyapps'

/** How long to wait before asking the same tool call again, once. */
export const RETRY_AFTER_MS = 20_000
/** How long a call may go unanswered before this gives up and answers it itself, as a failure. */
export const TIMEOUT_MS = 40_000

interface InvokeData {
  toolCallId?: string
  name?: string
  input?: unknown
}

interface ResultData {
  toolCallId?: string
}

interface Envelope<T> {
  source?: string
  type?: string
  copilotId?: string
  data?: T
}

interface Pending {
  copilotId: string | undefined
  name: string
  input: unknown
  retried: boolean
}

function dispatch(type: string, copilotId: string | undefined, data: unknown) {
  window.dispatchEvent(
    new CustomEvent(type, { detail: { source: SOURCE, type, ...(copilotId ? { copilotId } : {}), data } }),
  )
}

function failedResult(toolCallId: string, name: string) {
  return {
    toolCallId,
    isError: true,
    content: [
      {
        type: 'text',
        text: JSON.stringify({
          success: false,
          error: `"${name}" did not answer in time. Tell the user this tool failed and answer from whatever you already read; do not wait on it again.`,
        }),
      },
    ],
  }
}

/**
 * Starts the watchdog; returns its stop. Call it once while a copilot that speaks the clientTools
 * protocol is mounted (the Word pane, or the request document's Ask Clavia tab). Harmless when
 * every tool answers normally: it only ever acts on a call nothing has answered in time.
 */
export function startClientToolWatchdog(): () => void {
  const pending = new Map<string, Pending>()
  const retryTimers = new Map<string, number>()
  const timeoutTimers = new Map<string, number>()

  const clear = (id: string) => {
    const retry = retryTimers.get(id)
    if (retry !== undefined) window.clearTimeout(retry)
    const timeout = timeoutTimers.get(id)
    if (timeout !== undefined) window.clearTimeout(timeout)
    retryTimers.delete(id)
    timeoutTimers.delete(id)
    pending.delete(id)
  }

  const onInvoke = (event: Event) => {
    const e = (event as CustomEvent<Envelope<InvokeData>>).detail
    if (e?.source !== SOURCE) return
    const id = e.data?.toolCallId
    const name = e.data?.name
    if (!id || !name) return
    // a call already being watched: this is this watchdog's own retry dispatch landing back here,
    // or a replayed invoke for a call still in flight. Either way it is already timed.
    if (pending.has(id)) return
    pending.set(id, { copilotId: e.copilotId, name, input: e.data?.input, retried: false })
    retryTimers.set(
      id,
      window.setTimeout(() => {
        const entry = pending.get(id)
        if (!entry || entry.retried) return
        entry.retried = true
        dispatch(EVENT_INVOKE, entry.copilotId, { toolCallId: id, name: entry.name, input: entry.input })
      }, RETRY_AFTER_MS),
    )
    timeoutTimers.set(
      id,
      window.setTimeout(() => {
        const entry = pending.get(id)
        if (!entry) return
        dispatch(EVENT_RESULT, entry.copilotId, failedResult(id, entry.name))
        clear(id)
      }, TIMEOUT_MS),
    )
  }

  const onResult = (event: Event) => {
    const e = (event as CustomEvent<Envelope<ResultData>>).detail
    if (e?.source !== SOURCE) return
    const id = e.data?.toolCallId
    if (id) clear(id)
  }

  window.addEventListener(EVENT_INVOKE, onInvoke)
  window.addEventListener(EVENT_RESULT, onResult)
  return () => {
    window.removeEventListener(EVENT_INVOKE, onInvoke)
    window.removeEventListener(EVENT_RESULT, onResult)
    for (const id of Array.from(pending.keys())) clear(id)
  }
}
