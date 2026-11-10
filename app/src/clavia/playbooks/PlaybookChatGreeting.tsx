// Edit with chat's empty screen (LB-576): the quill greets over "Ask Clavia", in the copilot's
// `agentDetails` slot, as the Word pane's Ask chat does. Its own file so it renders without the copilot.
import { createContext, useContext } from 'react'
import { ClaviaQuill } from '@/clavia/Quill'

/** Whether the empty chat greets yet. A context, as the slot must stay one object (below). */
export const GreetsContext = createContext(false)

/**
 * Nothing until the look for an earlier chat ends: a playbook that has one would flash the
 * greeting first. The quill mounts when it shows, so it greets then.
 */
export function PlaybookChatGreeting() {
  if (!useContext(GreetsContext)) return null
  return (
    <div className="pb-chat-greeting">
      <ClaviaQuill tone="paper" size={44} state="greet" then="idle" className="pb-chat-greeting-quill" />
      <h2 className="pb-chat-greeting-title">Ask Clavia</h2>
    </div>
  )
}

/** Built once: the copilot rebuilds its page whenever `slots` is a new object. */
export const GREETING_SLOTS = { agentDetails: <PlaybookChatGreeting /> }
