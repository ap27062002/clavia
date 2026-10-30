// Build with AI: a new conversation with the Clavia agent, there to write a playbook.
// The list's New Playbook menu opens it at /playbooks/new, the way the enterprise chat's
// New Playbook opens a fresh chat headed "Create a new Playbook".
//
// The page is the heading and the copilot, nothing else. What the agent builds, and where
// it saves it, is the agent's: `runtimeContext.intent` tells it why this chat was opened.
import { lazy, Suspense } from 'react'
import { Link } from 'react-router-dom'

// Lazy for the same reason as /assistant: `<Copilot>` is large.
const ClaviaCopilot = lazy(() => import('@/clavia/assistant/ClaviaCopilot'))

export default function PlaybookCreateScreen() {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="px-6 pt-5">
        <Link className="mx-link" to="/playbooks">
          ← Playbooks
        </Link>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="display">Create a new Playbook</h1>
          <p className="muted">Define playbooks with baselines, fallbacks, and negotiation guidelines for contract reviews.</p>
        </div>
      </div>
      <div className="min-h-0 flex-1">
        <Suspense fallback={<div className="h-full" />}>
          <ClaviaCopilot
            placeholder="Define what kind of playbook you want…"
            runtimeContext={{ intent: 'create_playbook' }}
            chatSource="playbook_new"
          />
        </Suspense>
      </div>
    </div>
  )
}
