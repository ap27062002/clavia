// New Chat: the Clavia agent, through the platform's own copilot. The copilot draws its
// own greeting and ask box above an empty thread, so the home adds nothing around it.
import { lazy, Suspense } from 'react'

// Lazy for the same reason as /assistant: `<Copilot>` is large, and only this screen
// needs it on first load.
const ClaviaCopilot = lazy(() => import('@/clavia/assistant/ClaviaCopilot'))

export default function HomeScreen() {
  return (
    <Suspense fallback={<div className="h-full" />}>
      <ClaviaCopilot placeholder="Ask anything, or hand over a piece of work…" chatSource="new_chat" />
    </Suspense>
  )
}
