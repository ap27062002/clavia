// The one Clavia agent, mounted as the platform's own copilot. New Chat and a playbook's
// chat render this; the agent id and shared props come from ./agent.
import { Copilot } from '@unifyapps/app-builder-sdk/copilot'
// The copilot block ships its own stylesheet. Without this import the chat mounts
// unstyled — it is a separate export, not bundled into the component.
import '@unifyapps/app-builder-sdk/copilot.css'
import { CLAVIA_AGENT_ID, CLAVIA_COPILOT } from '@/clavia/assistant/agent'

export default function ClaviaCopilot({
  placeholder,
  runtimeContext,
  chatSource,
}: {
  placeholder?: string
  /** what the agent should know about where it is mounted, such as the open playbook */
  runtimeContext?: Record<string, unknown>
  /** tags the conversations this mount creates, so each surface lists only its own */
  chatSource?: string
}) {
  return (
    // The copilot fills its container, so the container is what gives it a height.
    // `min-h-0` matters inside the Shell's flex column: without it the thread cannot
    // scroll and the composer is pushed off the bottom.
    <div className="flex h-full min-h-0 flex-col">
      <Copilot
        agentId={CLAVIA_AGENT_ID}
        {...CLAVIA_COPILOT}
        placeholder={placeholder}
        runtimeContext={runtimeContext}
        chatSource={chatSource}
        className="h-full min-h-0"
      />
    </div>
  )
}
