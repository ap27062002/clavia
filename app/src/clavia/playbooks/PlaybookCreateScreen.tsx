// Build with AI: the prototype's Create New Playbook page (playbooks.js pbCreatePage) — the
// quill, the heading and the ask box under a way back to the list. The heading and the line
// under it read as the enterprise chat's Create a new Playbook page (asked 2026-10-31).
//
// Sending does what the enterprise chat's New Playbook does: no playbook is made. It opens
// the agent's chat (/chat/pb-ses-new) with the brief as its first message, and nothing sits
// beside it until the agent has built the playbook (request-2026-10-31-playbook-create-
// chargepoint-flow; the prototype's buildPlaybook made an empty draft first).
import { useNavigate } from 'react-router-dom'
import { FILES_ONLY_TEXT, type ComposerExtra } from '@/data/composerAttachments'
import { CLAVIA_AGENT_ID } from '@/clavia/assistant/agent'
import { ClaviaQuill } from '@/clavia/Quill'
import Composer from '@/clavia/chat/Composer'
import { NEW_PLAYBOOK, pbThreadId } from '@/clavia/playbooks/playbookChat'
import '@/clavia/playbooks/playbook-create.css'

const CHEV = (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M10 3.5L5.5 8l4.5 4.5" />
  </svg>
)

export default function PlaybookCreateScreen() {
  const navigate = useNavigate()
  // files sent alone still start the chat: they go with the invisible stand-in as the brief
  const start = (brief: string, extra?: ComposerExtra) =>
    navigate(`/chat/${pbThreadId(NEW_PLAYBOOK)}`, { state: { brief: brief.trim() || (extra?.attachments?.length ? FILES_ONLY_TEXT : brief), extra } })

  return (
    <div className="home pb-create">
      <button className="pb-create-back" type="button" onClick={() => navigate('/playbooks')}>
        <span className="pb-create-back-ar">{CHEV}</span>
        Playbooks
      </button>
      <div className="home-head">
        <ClaviaQuill tone="paper" className="home-glyph" state="greet" then="idle" />
        <h1 className="display">
          Create a new <em>Playbook</em>
        </h1>
        <p className="pb-create-sub">Define playbooks with baselines, fallbacks, and negotiation guidelines for contract reviews</p>
      </div>
      <div className="askwrap">
        <Composer
          noModel
          className="pb-create-ask"
          // the new playbook's box keeps its own two-line start (screen.composer.box: "or at the height
          // its host gives it"); only New Chat's greeting box went to one line (LB-1642)
          rows={2}
          surface="build_with_ai"
          ariaLabel="Describe the playbook"
          placeholder="Upload sample contracts and define what kind of playbook you want"
          copilot={{ agentId: CLAVIA_AGENT_ID }}
          onSend={(text, extra) => start(text, extra)}
        />
      </div>
    </div>
  )
}
