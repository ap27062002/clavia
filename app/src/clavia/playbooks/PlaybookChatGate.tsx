// A playbook's chat (/chat/pb-ses-<key>) opens for whoever may edit it (`canEdit`): its
// owner, or anyone who can open the chat behind it, as the enterprise chat's
// useCanEditArtifact has it. The chat kept on the playbook can be shared (LB-637): an Admin or
// a Contributor on it works in it like the owner; a Commenter opens it to read and comment
// (the chat's own header takes the composer away). Anyone else —
// who reached it by a link or a typed address — is told so and offered a clone, which is
// theirs to chat on: the agent never writes into a playbook its owner did not give it. Clone is
// drawn only where it can run, and never for someone without a Legal role (`mayClonePlaybook`:
// obj-lb-playbook.lb-playbook-duplicate.r.only-legal-may-copy).
//
// ONE CHAT PER PLAYBOOK (LB-913, decided by Sujal, 17 Nov): the gate checks the STORED chat
// (`row.chat_id`) first, the same chat every editor's Edit with Chat reopens. A playbook that
// already has several chats from before that decision may still be shared from one of them —
// `?case=` in the address names it — so when the stored chat does not grant this person access,
// the gate also honours their own grant on THAT case, but only once it is sure the case belongs
// to this very playbook. This is `usePlaybookChatAccess`, shared with the docked panel beside
// this very chat (`PlaybookArtifact.tsx`) so the two can never disagree — a person this gate let
// in by the fallback used to still see "you need access" on the panel beside it.
import { useEffect, type ReactNode } from 'react'

import { canEdit, canSee, isLegalAdmin, mayClonePlaybook, OWNER_ONLY_CHAT, usePlaybook, useSignedInUser } from '@/data'
import { usePlaybookChatAccess } from '@/clavia/playbooks/usePlaybookChatAccess'
import ArtifactBlocked from '@/clavia/playbooks/ArtifactBlocked'
import { useArtifactStore } from '@/clavia/artifact/artifactStore'
import { playbookDockedBeside } from '@/clavia/railStore'
import PageLoader from '@/clavia/shared/PageLoader'
import { useClonePlaybook } from '@/clavia/playbooks/useClonePlaybook'

export default function PlaybookChatGate({ playbookKey, children }: { playbookKey: string; children: ReactNode }) {
  const { playbook: row, loading } = usePlaybook(playbookKey)
  const me = useSignedInUser()
  const { clone, cloning } = useClonePlaybook()
  const chat = usePlaybookChatAccess(row, playbookKey, me.userId)
  const chatRights = chat.rights
  const ready = !loading && !me.loading && !chat.loading
  // a playbook not stored yet is one Build with AI is still making: the person making it owns it;
  // anyone the playbook's chat is shared with opens it, a Commenter to read and comment only
  const opens = !row || canEdit(row, me.userId, chatRights) || !!(chatRights && (chatRights.canSend || chatRights.canComment))
  const seen = !!row && canSee(row, { userId: me.userId, admin: isLegalAdmin(me), chat: chatRights })
  const refused = ready && !opens && !seen
  // refused here, the playbook docked beside this chat goes too: its own panel would say
  // "You need access" a second time beside this one
  useEffect(() => {
    if (!refused) return
    const store = useArtifactStore.getState()
    if (playbookDockedBeside(store.open, playbookKey)) store.close()
  }, [refused, playbookKey])
  if (!ready) return <PageLoader label="Opening this chat…" />
  if (opens) return <>{children}</>
  // an Admin on the Legal team sees the playbook, but may not open its chat unless they may
  // also edit it (obj-lb-playbook.r.an-admin-reads-drafts-too): the "owner's alone" message below
  if (refused) return <ArtifactBlocked kind="access" />
  return (
    <div className="pb-blocked" role="alert">
      <h2 className="pb-blocked-t">This chat is the owner's</h2>
      <p className="pb-blocked-p">{OWNER_ONLY_CHAT}</p>
      {mayClonePlaybook(row, me) && (
        <button
          className="btn btn--primary"
          type="button"
          disabled={cloning}
          // someone who is not the owner copies the version published, never the draft
          // (obj-lb-playbook.lb-playbook-duplicate.r.someone-else-copies-only-the-published-version)
          onClick={() => void clone({ playbookKey, name: row.name, fromVersion: row.published_version ?? undefined })}
        >
          {cloning ? 'Cloning…' : 'Clone'}
        </button>
      )}
    </div>
  )
}
