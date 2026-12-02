// Hands the request document's tools (./askTools.ts) to the copilot in the same window, through
// the SDK copilot's client-tools channel (LB-543): window CustomEvents named after their type,
// each carrying `{ source: 'unifyapps', type, copilotId, data }`.
//
//   copilot → page  clientTools:ready     a copilot booted (or answers a knock)
//   page → copilot  clientTools:register  the tool catalogue (replace semantics)
//   copilot → page  clientTools:invoke    run { toolCallId, name, input }
//   page → copilot  clientTools:result    { toolCallId, content, isError }
//   copilot → page  clientTools:context        the blocks for a turn { requestId, userText }
//   page → copilot  clientTools:contextResult  { requestId, isError, blocks }
//
// The context pair is word.js's channel for the private blocks each turn carries (<doc_state>,
// <user_selection>, <user_changes>, <user_reviewed_edits>). A host offers it only when it is given
// a `context` builder (the Google Docs sidebar, LB-1077); the register then says `context: true`,
// as word.js's does, and a copilot that never asks for context sees no difference.
//
// word.js speaks the same protocol for Word. Like it, this bridge adopts the first copilot that
// says Ready after it starts (the Ask tab starts it together with its own copilot), registers the
// tools with that one, and leaves every other copilot's Invokes alone.

import { runAskTool, toolCatalogue, type AskDocAccess, type AskTool, ASK_TOOLS } from './askTools'

const SOURCE = 'unifyapps'
export const CLIENT_TOOL_EVENTS = {
  ready: 'clientTools:ready',
  register: 'clientTools:register',
  invoke: 'clientTools:invoke',
  result: 'clientTools:result',
  context: 'clientTools:context',
  contextResult: 'clientTools:contextResult',
} as const

/** Builds one turn's blocks, as word.js's `WordContext.buildTurn`: each context block, then the person's words. */
export type TurnContextBuilder = (userText: string) => Promise<string[]>

/** How many times one call is run at most: its ask, and one more while that one hangs. */
const MAX_ASKS = 2

/** Which surface the copilot is answering from, as word.js names Word's. */
export const CLIENT_NAME = 'DOC'

interface Envelope {
  source?: string
  type?: string
  copilotId?: string
  data?: { toolCallId?: string; name?: string; input?: unknown; requestId?: string; userText?: string }
}

const send = (type: string, copilotId: string | undefined, data: unknown) => {
  const detail = { source: SOURCE, type, ...(copilotId ? { copilotId } : {}), data }
  window.dispatchEvent(new CustomEvent(type, { detail }))
}

/**
 * Starts the bridge; returns its stop. The first copilot to say Ready after this is the one the
 * tools are registered with and answered for.
 */
export function startClientTools(
  doc: AskDocAccess,
  tools: AskTool[] = ASK_TOOLS,
  options: { context?: TurnContextBuilder } = {},
): () => void {
  let pinned: string | undefined
  const catalogue = { tools: toolCatalogue(tools), clientName: CLIENT_NAME, ...(options.context ? { context: true } : {}) }
  // a context request answered once is answered the same again: the builder remembers what it
  // told (the last turn's paragraphs, which cards it reported), so running it twice for one turn
  // would answer the retry without them, as word.js says of its own
  const contexts = new Map<string, Promise<{ requestId: string; isError: boolean; blocks: { type: 'text'; text: string }[] }>>()
  // a call answered once is answered the same again (the copilot can replay an Invoke). A call
  // asked again while its first ask is still running (the watchdog's one retry, LB-820) is run once
  // more and answered by whichever ask settles first: a read the host never answered gets its second
  // chance (google-docs-add-on.ask-clavia.r.a-document-tool-that-fails-or-stalls). The tools only
  // read, so running one twice changes nothing.
  const answered = new Map<string, { reply: Promise<unknown>; asks: number; settled: boolean }>()

  const onReady = (event: Event) => {
    const e = (event as CustomEvent<Envelope>).detail
    if (e?.source !== SOURCE || !e.copilotId) return
    pinned ??= e.copilotId
    if (e.copilotId !== pinned) return
    send(CLIENT_TOOL_EVENTS.register, pinned, catalogue)
  }

  const onInvoke = (event: Event) => {
    const e = (event as CustomEvent<Envelope>).detail
    if (e?.source !== SOURCE || !pinned || e.copilotId !== pinned) return
    const call = e.data
    if (!call?.toolCallId || !call.name) return
    if (!tools.some((t) => t.name === call.name)) return
    const id = call.toolCallId
    const name = call.name
    const ask = () =>
      // the call's id goes with it, so a tool that keeps what it answered (the Google sidebar's
      // proposal cards, LB-1077) keys it by the call, and a second ask of the same call is the same
      runAskTool(name, call.input, doc, tools, { toolCallId: id }).then((answer) => ({
        toolCallId: id,
        isError: answer.success === false,
        content: [{ type: 'text', text: JSON.stringify(answer) }],
      }))
    let entry = answered.get(id)
    if (!entry) {
      entry = { reply: ask(), asks: 1, settled: false }
      answered.set(id, entry)
    } else if (!entry.settled && entry.asks < MAX_ASKS) {
      entry.asks += 1
      entry.reply = Promise.race([entry.reply, ask()])
    }
    const current = entry
    void current.reply.then((result) => {
      current.settled = true
      send(CLIENT_TOOL_EVENTS.result, pinned, result)
    })
  }

  const onContext = (event: Event) => {
    const build = options.context
    const e = (event as CustomEvent<Envelope>).detail
    if (!build || e?.source !== SOURCE || !pinned || e.copilotId !== pinned) return
    const requestId = e.data?.requestId
    // an answer with no id cannot be matched to its turn
    if (!requestId) return
    let reply = contexts.get(requestId)
    if (!reply) {
      const userText = e.data?.userText ?? ''
      reply = build(userText).then(
        (texts) => ({ requestId, isError: false, blocks: texts.map((text) => ({ type: 'text' as const, text })) }),
        // a turn with no context says so, rather than reaching the model as if nothing were open
        (error: unknown) => ({ requestId, isError: true, blocks: [{ type: 'text' as const, text: String(error instanceof Error ? error.message : error) }] }),
      )
      contexts.set(requestId, reply)
    }
    void reply.then((result) => {
      send(CLIENT_TOOL_EVENTS.contextResult, pinned, result)
    })
  }

  window.addEventListener(CLIENT_TOOL_EVENTS.ready, onReady)
  window.addEventListener(CLIENT_TOOL_EVENTS.invoke, onInvoke)
  window.addEventListener(CLIENT_TOOL_EVENTS.context, onContext)
  // a knock: a copilot that booted before the bridge answers it with Ready
  send(CLIENT_TOOL_EVENTS.register, undefined, catalogue)
  return () => {
    window.removeEventListener(CLIENT_TOOL_EVENTS.ready, onReady)
    window.removeEventListener(CLIENT_TOOL_EVENTS.invoke, onInvoke)
    window.removeEventListener(CLIENT_TOOL_EVENTS.context, onContext)
  }
}
