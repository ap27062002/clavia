// Hands the request document's tools (./askTools.ts) to the copilot in the same window, through
// the SDK copilot's client-tools channel (LB-543): window CustomEvents named after their type,
// each carrying `{ source: 'unifyapps', type, copilotId, data }`.
//
//   copilot → page  clientTools:ready     a copilot booted (or answers a knock)
//   page → copilot  clientTools:register  the tool catalogue (replace semantics)
//   copilot → page  clientTools:invoke    run { toolCallId, name, input }
//   page → copilot  clientTools:result    { toolCallId, content, isError }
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
} as const

/** Which surface the copilot is answering from, as word.js names Word's. */
export const CLIENT_NAME = 'DOC'

interface Envelope {
  source?: string
  type?: string
  copilotId?: string
  data?: { toolCallId?: string; name?: string; input?: unknown }
}

const send = (type: string, copilotId: string | undefined, data: unknown) => {
  const detail = { source: SOURCE, type, ...(copilotId ? { copilotId } : {}), data }
  window.dispatchEvent(new CustomEvent(type, { detail }))
}

/**
 * Starts the bridge; returns its stop. The first copilot to say Ready after this is the one the
 * tools are registered with and answered for.
 */
export function startClientTools(doc: AskDocAccess, tools: AskTool[] = ASK_TOOLS): () => void {
  let pinned: string | undefined
  const catalogue = { tools: toolCatalogue(tools), clientName: CLIENT_NAME }
  // a call answered once is answered the same again (the copilot can replay an Invoke)
  const answered = new Map<string, Promise<unknown>>()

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
    let reply = answered.get(id)
    if (!reply) {
      reply = runAskTool(call.name, call.input, doc, tools).then((answer) => ({
        toolCallId: id,
        isError: answer.success === false,
        content: [{ type: 'text', text: JSON.stringify(answer) }],
      }))
      answered.set(id, reply)
    }
    void reply.then((result) => send(CLIENT_TOOL_EVENTS.result, pinned, result))
  }

  window.addEventListener(CLIENT_TOOL_EVENTS.ready, onReady)
  window.addEventListener(CLIENT_TOOL_EVENTS.invoke, onInvoke)
  // a knock: a copilot that booted before the bridge answers it with Ready
  send(CLIENT_TOOL_EVENTS.register, undefined, catalogue)
  return () => {
    window.removeEventListener(CLIENT_TOOL_EVENTS.ready, onReady)
    window.removeEventListener(CLIENT_TOOL_EVENTS.invoke, onInvoke)
  }
}
