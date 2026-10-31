// The two pages a playbook link can end on instead of the playbook, in the enterprise chat's
// words: one the signed-in person may not see, and one that is not there at all.
import { useNavigate } from 'react-router-dom'

const COPY = {
  access: {
    title: 'You need access to this artifact',
    line: 'Sorry, you can’t access this artifact. You might not have the right permissions, or it hasn’t been shared with you.',
  },
  broken: {
    title: 'This artifact link is broken',
    line: 'The artifact may have been deleted, or the link is invalid.',
  },
} as const

export type BlockedKind = keyof typeof COPY

export default function ArtifactBlocked({ kind, onBack }: { kind: BlockedKind; onBack?: () => void }) {
  const navigate = useNavigate()
  const { title, line } = COPY[kind]
  return (
    <div className="pb-blocked" role="alert" data-kind={kind}>
      <span className="pb-blocked-ic" aria-hidden="true">
        {kind === 'access' ? (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 10V7a4 4 0 0 0-8 0v3" />
            <rect x="5" y="10" width="14" height="10" rx="2.4" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10 13.5a4 4 0 0 0 5.7 0l2.8-2.8a4 4 0 0 0-5.7-5.7L11.4 6.4" />
            <path d="M14 10.5a4 4 0 0 0-5.7 0l-2.8 2.8a4 4 0 0 0 5.7 5.7l1.4-1.4" />
            <path d="M3 3l18 18" />
          </svg>
        )}
      </span>
      <h2 className="pb-blocked-t">{title}</h2>
      <p className="pb-blocked-p">{line}</p>
      {/* the enterprise chat's words; its button goes to its Artifacts page, and this app's
          nearest is the Playbooks list */}
      <button className="btn btn--primary" type="button" onClick={onBack ?? (() => navigate('/playbooks'))}>
        Back to artifacts
      </button>
    </div>
  )
}
