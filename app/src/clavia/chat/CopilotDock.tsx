// The composer under a copilot chat: ours, not the copilot's, so the chat keeps what every other
// chat's composer has — the + menu (files and tools), dictation and the model picker (LB-229,
// LB-274). It sends through the copilot, and its send button is Stop while Clavia answers. The
// copilot's own composer is hidden by `data-own-composer="true"` on the chat's box (clavia.css).
import { useCopilotActions, useCopilotStatus } from '@unifyapps/app-builder-sdk/copilot'
import { CLAVIA_AGENT_ID } from '@/clavia/assistant/agent'
import Composer from '@/clavia/chat/Composer'
import { FILES_ONLY_TEXT } from '@/data/composerAttachments'

export default function CopilotDock({ placeholder = 'Write a message…', hidden }: { placeholder?: string; hidden?: boolean }) {
  const { sendMessage, stopResponse } = useCopilotActions()
  const { isGenerating } = useCopilotStatus()
  return (
    <div className="thread-dock" hidden={hidden}>
      <Composer
        mini
        ariaLabel="Write a message"
        placeholder={placeholder}
        copilot={{ agentId: CLAVIA_AGENT_ID }}
        generating={isGenerating}
        onStop={stopResponse}
        onSend={(text, extra) => {
          if (isGenerating) return false
          const files = extra?.attachments
          sendMessage({ message: text.trim() || (files?.length ? FILES_ONLY_TEXT : text), ...(files?.length ? { attachments: files } : {}) })
        }}
      />
    </div>
  )
}
