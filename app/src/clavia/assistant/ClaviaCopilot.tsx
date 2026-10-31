// The one Clavia agent, mounted as the platform's own copilot. New Chat and a playbook's
// chat render this; the agent id and shared props come from ./agent.
import { Copilot } from '@unifyapps/app-builder-sdk/copilot'
// The copilot block ships its own stylesheet. Without this import the chat mounts
// unstyled — it is a separate export, not bundled into the component.
import '@unifyapps/app-builder-sdk/copilot.css'
import { CLAVIA_AGENT_ID, CLAVIA_COPILOT } from '@/clavia/assistant/agent'
import { useRereadCaseLists } from '@/data/chatCase'

export default function ClaviaCopilot({
  chatId,
  placeholder,
  runtimeContext,
  chatSource,
}: {
  /** the conversation to resume; left out, the first message starts a new one */
  chatId?: string
  placeholder?: string
  /** what the agent should know about where it is mounted, such as the open playbook */
  runtimeContext?: Record<string, unknown>
  /** tags the conversations this mount creates, so each surface lists only its own */
  chatSource?: string
}) {
  // The copilot says when it starts and stops answering, not when it made a conversation.
  // When it stops the lists can have changed: a first message created one, and a reply moved
  // it to the top. The enterprise chat adds a new chat to its list and then reads it again.
  const reread = useRereadCaseLists()
  return (
    // The copilot fills its container, so the container is what gives it a height.
    // `min-h-0` matters inside the Shell's flex column: without it the thread cannot
    // scroll and the composer is pushed off the bottom.
    <div className="flex h-full min-h-0 flex-col">
      <Copilot
        agentId={CLAVIA_AGENT_ID}
        chatId={chatId}
        {...CLAVIA_COPILOT}
        // once per reply, when it ends: by then the conversation exists and has moved
        onGeneratingResponseChange={(generating) => !generating && void reread()}
        placeholder={placeholder}
        runtimeContext={runtimeContext}
        chatSource={chatSource}
        className="h-full min-h-0"
      />
    </div>
  )
}
