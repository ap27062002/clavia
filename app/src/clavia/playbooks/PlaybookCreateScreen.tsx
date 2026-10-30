// Build with AI: the prototype's Create New Playbook page (playbooks.js pbCreatePage) — the
// quill, the heading and the ask box under a way back to the list.
//
// Sending does what the prototype's buildPlaybook does, with real records: it makes the
// draft playbook, named from the brief, and opens that playbook's conversation
// (/chat/pb-ses-<key>) — the chat on the left, the playbook docked on the right. The brief
// rides along in the route's state and becomes the agent's first message there.
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { failureMessage, newPlaybookKey, useCreatePlaybook, useMemberNames, type PlaybookRow } from '@/data'
import { ClaviaQuill } from '@/clavia/Quill'
import Composer from '@/clavia/chat/Composer'
import { pbThreadId } from '@/clavia/playbooks/playbookChat'

const CHEV = (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M10 3.5L5.5 8l4.5 4.5" />
  </svg>
)

/** A name from the brief: its first clause, at most six words (playbooks.js draftName). */
export function draftName(text: string) {
  const head = text.split(/\s+(?:where|in which|for when|when|that|with)\s+|[.,;:\n]/i)[0]!.trim()
  const words = head.split(/\s+/).filter(Boolean).slice(0, 6).join(' ')
  return words ? words[0]!.toUpperCase() + words.slice(1) : ''
}

export default function PlaybookCreateScreen() {
  const navigate = useNavigate()
  const createPlaybook = useCreatePlaybook()
  const { currentMember, members, loading } = useMemberNames()
  const [busy, setBusy] = useState(false)

  // the same owner rule as Build manually: a member key that came back from the member rows
  const owner = currentMember?.member_key ?? members[0]?.member_key

  const start = async (brief: string) => {
    setBusy(true)
    try {
      const key = newPlaybookKey()
      const created = await createPlaybook({
        playbook_key: key,
        name: draftName(brief) || 'Untitled playbook',
        description: brief,
        status: 'draft',
        owner,
        version: 1,
        updated_at: Date.now(),
      } satisfies Partial<PlaybookRow> as Record<string, unknown>)
      navigate(`/chat/${pbThreadId(created?.playbook_key ?? key)}`, { state: { brief } })
    } catch (failure) {
      toast(failureMessage(failure, 'This playbook could not be created.'))
      setBusy(false)
    }
  }

  return (
    <div className="home pb-create">
      <button className="pb-create-back" type="button" onClick={() => navigate('/playbooks')}>
        <span className="pb-create-back-ar">{CHEV}</span>
        Playbooks
      </button>
      <div className="home-head">
        <ClaviaQuill tone="paper" className="home-glyph" state={busy ? 'work' : 'greet'} then="idle" />
        <h1 className="display">Create New Playbook</h1>
      </div>
      <div className="askwrap">
        <Composer
          noModel
          className="pb-create-ask"
          ariaLabel="Describe the playbook"
          placeholder="Describe what the playbook should cover, or add relevant files"
          onSend={(text) => {
            // false keeps what was typed in the box
            if (busy) return false
            if (loading) {
              toast('Still loading your workspace. Try again in a moment.')
              return false
            }
            if (!owner) {
              toast('A playbook needs an owner, and no member record was found for you.')
              return false
            }
            void start(text)
          }}
        />
      </div>
    </div>
  )
}
