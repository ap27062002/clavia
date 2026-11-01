// The empty Ask chat's welcome. Its own file so it can be rendered without the copilot.
import { ClaviaQuill } from '@/clavia/Quill'
import { WORD_ASK_TEXT } from '@/data/wordAsk'

/**
 * The empty chat's welcome, as the UnifyApps add-in shows it: the Clavia quill, "Ask Clavia" in
 * the serif, and the subtitle (LB-198, LB-235).
 *
 * IN THE COPILOT'S `agentDetails` SLOT, which replaces the SDK's empty screen and is shown only
 * while the chat is empty. It used to be a layer drawn over the copilot, stopping a guessed 88px
 * above the composer: the roomy composer is taller than that, so the layer hid its top and typed
 * text seemed to slide up under it (LB-237).
 *
 * The quill greets, then sways (LB-234). The slot mounts afresh each time the chat is empty, so
 * it greets when Ask opens and on every new chat.
 */
export function WordGreeting() {
  return (
    <div className="word-greeting" aria-live="polite">
      <ClaviaQuill tone="paper" size={56} state="greet" then="idle" className="word-greeting-icon" />
      <p className="word-greeting-title">{WORD_ASK_TEXT.title}</p>
      <p className="word-greeting-subtitle">{WORD_ASK_TEXT.subtitle}</p>
    </div>
  )
}
