// New Chat: the Clavia agent, through the platform's own copilot. The copilot draws its
// own greeting and ask box above an empty thread, so the home adds nothing around it.
// At /chat/c/<caseId> it is the same chat resumed on that conversation, which is where
// History opens a conversation that is about no playbook.
//
// A Submit with AI conversation reopened from History is a request chat, not a plain one:
// it opens as Submit with AI does, with the request beside it, the button that brings the
// request back, the cost and "Write a message…" (LB-345, LB-350). It is known by the draft
// it built, which carries its id.
import { lazy, Suspense } from 'react'
import { useParams } from 'react-router-dom'
import { NEW_CHAT_SOURCE } from '@/clavia/assistant/agent'
import { useDraftForChat } from '@/data'

// Lazy for the same reason as /assistant: `<Copilot>` is large, and only this screen
// needs it on first load.
const ClaviaCopilot = lazy(() => import('@/clavia/assistant/ClaviaCopilot'))
const AssistantScreen = lazy(() => import('@/clavia/assistant/AssistantScreen'))

export default function HomeScreen() {
  const { caseId } = useParams()
  const { data: drafts, loading } = useDraftForChat(caseId)
  // nothing until the draft read answers: drawing the plain chat first would flash the
  // wrong header and placeholder, then remount the copilot
  if (caseId && loading) return <div className="h-full" />
  if (caseId && drafts?.length) {
    return (
      <Suspense fallback={<div className="h-full" />}>
        <AssistantScreen key={caseId} chatId={caseId} />
      </Suspense>
    )
  }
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
