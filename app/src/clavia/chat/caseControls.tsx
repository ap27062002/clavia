// The header of a conversation the agent answers: its menus act on the platform case behind
// it, the way the enterprise chat's do. Pin and Unpin, Rename, Archive and Delete each write
// through `@/data/chatCase`; the title and the cost are the case's own.
//
// A conversation the app answers itself (the chat store's) has no case, and keeps the
// header it has — ThreadView only takes these controls when there is a case to act on.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { toast } from 'sonner'
import ClaviaConfirm from '@/clavia/shared/ClaviaConfirm'
import { failureMessage } from '@/data'
import { CHAT_ALREADY_GONE, unmark, useChatCase, useChatCaseActions, useChatCaseGone, usePinnedCases, useRereadCaseLists } from '@/data/chatCase'
import { useOneAtATime } from '@/clavia/shared/oneAtATime'
import { useCaseAccess, type ChatCapabilities } from '@/data/chatShare'

export interface CaseControls {
  /** the platform case itself: what Share grants access to */
  caseId: string
  /** the conversation's own name, once the case has been read */
  title?: string
  /** what the conversation has cost so far, as the platform counts it */
  cost?: number
  pinned: boolean
  togglePin: () => void
  /** resolves once the name is written, or the failure has been said */
  rename: (name: string) => Promise<unknown>
  archive: () => void
  /** asks first: a deleted conversation does not come back */
  askDelete: () => void
  /** the delete question, rendered wherever the header is */
  dialog: ReactNode
  /** who started the chat */
  ownerId?: string
  /** what the person looking may do in it, from the rights the chat gives them */
  can: ChatCapabilities
  /** the platform will not show this chat to the person looking */
  denied: boolean
  /** the chat reads back as nothing: it was deleted (part of `denied`) */
  gone: boolean
  /** the chat's own record is still being read, so `gone` is not the final word yet */
  reading: boolean
  /** whether it is still being decided — the record read, or the grant lookup behind it, is
   *  still in flight, so `denied` is not the final word yet */
  loading: boolean
}

/**
 * The controls for one case, or `undefined` while there is no case yet (a new conversation
 * before its first reply). `busy` is the agent still answering: the cost and the name the
 * platform gives a new conversation are read again once it stops. `onGone` runs after the
 * conversation was archived or deleted, to take the person somewhere that still exists.
 */
export function useCaseControls(
  caseId: string | undefined,
  { busy, onGone, grant }: { busy: boolean; onGone: () => void; grant?: ChatCapabilities },
): CaseControls | undefined {
  const { record, missing, reading, refetch } = useChatCase(caseId)
  const access = useCaseAccess(caseId)
  const { cases: pinnedCases } = usePinnedCases()
  const actions = useChatCaseActions()
  const isGone = useChatCaseGone()
  const reread = useRereadCaseLists()
  const { run } = useOneAtATime()
  const [confirming, setConfirming] = useState(false)
  // the menu answers at once; the list read again afterwards settles it
  const [pinnedNow, setPinnedNow] = useState<boolean | undefined>(undefined)

  const listed = !!caseId && pinnedCases.some((c) => c.caseId === caseId)
  useEffect(() => setPinnedNow(undefined), [listed, caseId])

  const was = useRef(busy)
  useEffect(() => {
    if (was.current && !busy) void refetch()
    was.current = busy
  }, [busy, refetch])

  if (!caseId) return undefined
  const pinned = pinnedNow ?? listed

  /** `whenFailed` may replace the failure line: it answers the words to say instead, or nothing. */
  const act = (work: () => Promise<void>, done: string, failed: string, whenFailed?: () => Promise<string | undefined>) =>
    run(async () => {
      try {
        await work()
        toast(done)
      } catch (e) {
        const said = whenFailed ? await whenFailed() : undefined
        toast(said ?? failureMessage(e, failed))
        throw e
      }
    }).catch(() => {})

  return {
    caseId,
    // a chat started with files alone is named after their invisible stand-in, so it reads as
    // none, as the enterprise chat's Untitled
    title: record?.subject == null ? undefined : unmark(record.subject)?.trim() || 'Untitled',
    cost: record?.cost,
    pinned,
    togglePin: () => {
      setPinnedNow(!pinned)
      void act(
        () => (pinned ? actions.unpin(caseId) : actions.pin(caseId)),
        pinned ? 'Chat unpinned.' : 'Chat pinned.',
        pinned ? 'This chat could not be unpinned.' : 'This chat could not be pinned.',
      ).finally(() => setPinnedNow(undefined))
    },
    // read the record again once the name is written, so the header shows it at once
    rename: (name) =>
      act(() => actions.rename(caseId, name), 'Chat renamed.', 'This chat could not be renamed.').then(() => void refetch()),
    archive: () =>
      void act(
        async () => {
          await actions.archive(caseId)
          onGone()
        },
        'Chat archived.',
        'This chat could not be archived.',
      ),
    askDelete: () => setConfirming(true),
    ownerId: access.ownerId,
    // `grant`: what the app itself lets this person do here on top of the chat's own sharing — a Legal Admin
    // in a playbook's kept chat (LB-997); never less than the sharing gives
    can: grant ? widen(access, grant) : access,
    // not while the first reply runs: the case may not be written yet
    denied: (access.denied && !grant) || (missing && !busy),
    gone: missing && !busy,
    reading,
    loading: access.loading,
    dialog: (
      confirming ? (
        <ClaviaConfirm
          title="Delete Chat"
          lead={
            <>
              The conversation and every message in it are deleted for everyone it is shared with, and it cannot be put back.
              {record?.subject ? ` “${record.subject}” leaves your history.` : ''} What it built stays where it was saved.
            </>
          }
          action="Delete"
          onConfirm={() =>
            void act(
              async () => {
                await actions.remove(caseId)
                onGone()
              },
              'Chat deleted.',
              'This chat could not be deleted.',
              // already gone (another tab deleted it): say that, read the lists again and leave
              async () => {
                if (!(await isGone(caseId))) return undefined
                await reread()
                onGone()
                return CHAT_ALREADY_GONE
              },
            )
          }
          onClose={() => setConfirming(false)}
        />
      ) : null
    ),
  }
}

function widen(a: ChatCapabilities, b: ChatCapabilities): ChatCapabilities {
  return {
    canSend: a.canSend || b.canSend,
    canComment: a.canComment || b.canComment,
    canEdit: a.canEdit || b.canEdit,
    canDelete: a.canDelete || b.canDelete,
    canShare: a.canShare || b.canShare,
  }
}
