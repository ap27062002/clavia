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
//
// LB-913 round 5, found by Sujal on QA/local, 17 Nov: a Commenter by link saw the chat fill the
// full width with no playbook docked beside it. `ThreadScreen`'s layout effect opens the docked
// panel once, on mount; while `usePlaybookChatAccess` is still settling, `refused` can read true
// for a render or two (the stored chat not yet read, the `?case=` fallback not yet resolved) and
// the effect below closed the panel for it — correctly, so a refused person never sees it — but
// once access resolved to allowed, nothing told the panel to come back: `ThreadScreen`'s effect
// does not re-run (its deps did not change), so the chat was left full width forever.
// `nextPlaybookDockAction` is the fix, pulled out so the refused -> allowed transition is
// tested on its own: it remembers that THIS gate was the one that closed the panel, and once
// access resolves to allowed, docks it again — the same way `ThreadScreen` would have on first
// mount. A refusal that holds, or a panel the person closed themselves, is left alone.
import { useEffect, useRef, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'

import { canSee, isLegalAdmin, isOwner, mayClonePlaybook, OWNER_ONLY_CHAT, usePlaybook, useSignedInUser } from '@/data'
import { usePlaybookChatAccess } from '@/clavia/playbooks/usePlaybookChatAccess'
import ArtifactBlocked from '@/clavia/playbooks/ArtifactBlocked'
import { useArtifactStore } from '@/clavia/artifact/artifactStore'
import { playbookArtifact } from '@/clavia/artifact/getArtifactState'
import { playbookDockedBeside } from '@/clavia/railStore'
import PageLoader from '@/clavia/shared/PageLoader'
import { useClonePlaybook } from '@/clavia/playbooks/useClonePlaybook'

/**
 * What to do to the docked panel, read fresh each time `refused` (or what it would resolve to)
 * changes. `closedByGate` is this gate's own memory of having closed the panel for a refusal —
 * never set by, or cleared for, a close the person made themselves.
 *
 * - refused, and docked: close it, and remember this gate did it.
 * - not refused, but this gate is still waiting on an earlier close of its own: once `ready`
 *   settles, dock it again if the person may now open the chat and it is not already docked;
 *   either way the wait is over, so the flag always clears once `ready`.
 * - anything else (never closed it, or already resolved): no action.
 */
export function nextPlaybookDockAction(args: {
  refused: boolean
  closedByGate: boolean
  ready: boolean
  opens: boolean
  docked: boolean
}): { action: 'close' | 'open' | null; closedByGate: boolean } {
  const { refused, closedByGate, ready, opens, docked } = args
  if (refused) return docked ? { action: 'close', closedByGate: true } : { action: null, closedByGate }
  if (!closedByGate) return { action: null, closedByGate: false }
  if (!ready) return { action: null, closedByGate: true }
  return { action: opens && !docked ? 'open' : null, closedByGate: false }
}

export default function PlaybookChatGate({ playbookKey, children }: { playbookKey: string; children: ReactNode }) {
  const { playbook: row, loading } = usePlaybook(playbookKey)
  const me = useSignedInUser()
  const { clone, cloning } = useClonePlaybook()
  const chat = usePlaybookChatAccess(row, playbookKey, me.userId)
  const chatRights = chat.rights
  const ready = !loading && !me.loading && !chat.loading
  // a playbook not stored yet is one Build with AI is still making: the person making it owns it;
  // anyone the playbook's chat is shared with opens it, a Commenter to read and comment only.
  // Deliberately NOT `canEdit`: a bare Legal Admin may edit the playbook in place elsewhere, but
  // may not open someone else's chat (obj-lb-playbook.r.editors-are-the-owner-and-chat-openers,
  // chat-thread.r.only-the-starter-may-read-it) — this gate's own rules are unchanged by the
  // 17 Nov decision.
  const opens = !row || isOwner(row, me.userId) || !!(chatRights && (chatRights.canSend || chatRights.canComment))
  const seen = !!row && canSee(row, { userId: me.userId, admin: isLegalAdmin(me), chat: chatRights })
  const refused = ready && !opens && !seen
  const { pathname } = useLocation()
  const closedByGate = useRef(false)
  // refused here, the playbook docked beside this chat goes too: its own panel would say
  // "You need access" a second time beside this one — and once access resolves to allowed,
  // the panel comes back (LB-913 round 5)
  useEffect(() => {
    const store = useArtifactStore.getState()
    const docked = playbookDockedBeside(store.open, playbookKey)
    const { action, closedByGate: next } = nextPlaybookDockAction({ refused, closedByGate: closedByGate.current, ready, opens, docked })
    closedByGate.current = next
    if (action === 'close') store.close()
    else if (action === 'open') store.openArtifact(playbookArtifact(playbookKey), { route: pathname })
  }, [refused, ready, opens, playbookKey, pathname])
  if (!ready) return <PageLoader label="Opening this chat…" />
  if (opens) return <>{children}</>
  // an Admin on the Legal team sees the playbook, and may edit it in place, but may not open
  // someone else's chat unless they are also an actual chat editor
  // (obj-lb-playbook.r.editors-are-the-owner-and-chat-openers): the "owner's alone" message below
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
