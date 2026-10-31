// The header of a conversation the agent answers: its menus act on the platform case behind
// it, the way the enterprise chat's do. Pin and Unpin, Rename, Archive and Delete each write
// through `@/data/chatCase`; the title and the cost are the case's own.
//
// A conversation the app answers itself (the chat store's) has no case, and keeps the
// header it has — ThreadView only takes these controls when there is a case to act on.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { toast } from 'sonner'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { failureMessage } from '@/data'
import { useChatCase, useChatCaseActions, usePinnedCases } from '@/data/chatCase'
import { useOneAtATime } from '@/clavia/shared/oneAtATime'

export interface CaseControls {
  /** the conversation's own name, once the case has been read */
  title?: string
  /** what the conversation has cost so far, as the platform counts it */
  cost?: number
  pinned: boolean
  togglePin: () => void
  rename: (name: string) => void
  archive: () => void
  /** asks first: a deleted conversation does not come back */
  askDelete: () => void
  /** the delete question, rendered wherever the header is */
  dialog: ReactNode
}

/**
 * The controls for one case, or `undefined` while there is no case yet (a new conversation
 * before its first reply). `busy` is the agent still answering: the cost and the name the
 * platform gives a new conversation are read again once it stops. `onGone` runs after the
 * conversation was archived or deleted, to take the person somewhere that still exists.
 */
export function useCaseControls(caseId: string | undefined, { busy, onGone }: { busy: boolean; onGone: () => void }): CaseControls | undefined {
  const { record, refetch } = useChatCase(caseId)
  const { cases: pinnedCases } = usePinnedCases()
  const actions = useChatCaseActions()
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

  const act = (work: () => Promise<void>, done: string, failed: string) =>
    run(async () => {
      try {
        await work()
        toast(done)
      } catch (e) {
        toast(failureMessage(e, failed))
        throw e
      }
    }).catch(() => {})

  return {
    title: record?.subject,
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
    rename: (name) => void act(() => actions.rename(caseId, name), 'Chat renamed.', 'This chat could not be renamed.'),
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
    dialog: (
      <AlertDialog open={confirming} onOpenChange={(o) => !o && setConfirming(false)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this chat?</AlertDialogTitle>
            <AlertDialogDescription>
              The conversation and every message in it are deleted for everyone it is shared with, and it cannot be put back.
              {record?.subject ? ` “${record.subject}” leaves your history.` : ''} What it built stays where it was saved.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep this chat</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                setConfirming(false)
                void act(
                  async () => {
                    await actions.remove(caseId)
                    onGone()
                  },
                  'Chat deleted.',
                  'This chat could not be deleted.',
                )
              }}
            >
              Delete it
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    ),
  }
}
