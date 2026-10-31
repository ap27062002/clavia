// A playbook's chat (/chat/pb-ses-<key>) opens for whoever may edit it (`canEdit`): its
// owner, or anyone who can open the chat behind it, as the enterprise chat's
// useCanEditArtifact has it. No chat is shared yet, so today that is the owner. Anyone else —
// who reached it by a link or a typed address — is told so and offered a clone, which is
// theirs to chat on: the agent never writes into a playbook its owner did not give it.
import type { ReactNode } from 'react'

import { canEdit, canSee, OWNER_ONLY_CHAT, usePlaybook, useSignedInUser } from '@/data'
import ArtifactBlocked from '@/clavia/playbooks/ArtifactBlocked'
import { useClonePlaybook } from '@/clavia/playbooks/useClonePlaybook'

export default function PlaybookChatGate({ playbookKey, children }: { playbookKey: string; children: ReactNode }) {
  const { playbook: row, loading } = usePlaybook(playbookKey)
  const me = useSignedInUser()
  const { clone, cloning } = useClonePlaybook()
  if (loading || me.loading) return <div className="h-full" />
  // a playbook not stored yet is one Build with AI is still making: the person making it owns it
  if (!row || canEdit(row, me.userId)) return <>{children}</>
  if (!canSee(row, me.userId)) return <ArtifactBlocked kind="access" />
  return (
    <div className="pb-blocked" role="alert">
      <h2 className="pb-blocked-t">This chat is the owner's</h2>
      <p className="pb-blocked-p">{OWNER_ONLY_CHAT}</p>
      <button
        className="btn btn--primary"
        type="button"
        disabled={cloning}
        onClick={() =>
          void clone({ playbookKey, name: row.name, fromVersion: row.status === 'live' ? (row.published_version ?? undefined) : undefined })
        }
      >
        {cloning ? 'Cloning…' : 'Clone'}
      </button>
    </div>
  )
}
