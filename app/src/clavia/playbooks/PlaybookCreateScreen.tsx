// Build with AI: the prototype's Create New Playbook page (playbooks.js pbCreatePage) — the
// quill, the heading and the ask box under a way back to the list. Sending the brief hands
// it to the Clavia agent and the page becomes that conversation, as New Playbook does in
// the enterprise chat.
import { lazy, Suspense, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ClaviaQuill } from '@/clavia/Quill'
import Composer from '@/clavia/chat/Composer'

// Lazy: `<Copilot>` is large, and nothing needs it until a brief is sent.
const PlaybookCreateChat = lazy(() => import('@/clavia/playbooks/PlaybookCreateChat'))

const CHEV = (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M10 3.5L5.5 8l4.5 4.5" />
  </svg>
)

export default function PlaybookCreateScreen() {
  const navigate = useNavigate()
  const [brief, setBrief] = useState<string | null>(null)

  if (brief)
    return (
      <Suspense fallback={<div className="h-full" />}>
        <PlaybookCreateChat brief={brief} />
      </Suspense>
    )

  return (
    <div className="home pb-create">
      <button className="pb-create-back" type="button" onClick={() => navigate('/playbooks')}>
        <span className="pb-create-back-ar">{CHEV}</span>
        Playbooks
      </button>
      <div className="home-head">
        <ClaviaQuill tone="paper" className="home-glyph" state="greet" then="idle" />
        <h1 className="display">Create New Playbook</h1>
      </div>
      <div className="askwrap">
        <Composer
          noModel
          className="pb-create-ask"
          ariaLabel="Describe the playbook"
          placeholder="Describe what the playbook should cover, or add relevant files"
          onSend={(text) => setBrief(text)}
        />
      </div>
    </div>
  )
}
