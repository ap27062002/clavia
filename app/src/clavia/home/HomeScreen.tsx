// New Chat: the Clavia agent, through the platform's own copilot. The copilot draws its
// own greeting and ask box above an empty thread, so the home adds nothing around it.
// At /chat/c/<caseId> it is the same chat resumed on that conversation, which is where
// History opens a conversation that is about no playbook.
import { lazy, Suspense } from 'react'
import { useParams } from 'react-router-dom'
import { NEW_CHAT_SOURCE } from '@/clavia/assistant/agent'

// Lazy for the same reason as /assistant: `<Copilot>` is large, and only this screen
// needs it on first load.
const ClaviaCopilot = lazy(() => import('@/clavia/assistant/ClaviaCopilot'))

export default function HomeScreen() {
  const { caseId } = useParams()
  return (
    <Suspense fallback={<div className="h-full" />}>
      {/* keyed by the conversation: the copilot reads `chatId` when it mounts, so another
          conversation, or New Chat after one, is a fresh mount */}
      <ClaviaCopilot
        key={caseId ?? 'new'}
        chatId={caseId}
        placeholder="Ask anything, or hand over a piece of work…"
        chatSource={NEW_CHAT_SOURCE}
        header
      />
    </Suspense>
  )
}
