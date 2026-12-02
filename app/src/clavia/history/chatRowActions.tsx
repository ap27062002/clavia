// What a person can do to one conversation from a list of them: the rail's History and Pinned
// rows and the History page's rows. The enterprise chat's chat menu (getChatMenuItemIds), as
// far as this app's case actions go: Pin or Unpin (the rail only), Rename, and Delete below a
// rule. Mark read / unread and the project items have nothing behind them here yet.
//
// Rename opens the one Rename Chat dialog (chat/RenameChatDialog). Delete asks first.
import { useRef, useState, type ReactNode } from 'react'
import { toast } from 'sonner'
import PopMenu, { type MenuEntry } from '@/clavia/chat/PopMenu'
import RenameChatDialog from '@/clavia/chat/RenameChatDialog'
import ClaviaConfirm from '@/clavia/shared/ClaviaConfirm'
import { failureMessage } from '@/data'
import { CHAT_ALREADY_GONE, mayDo, useChatCaseActions, useChatCaseGone, useRereadCaseLists, type RailConversation } from '@/data/chatCase'
import { useCaseAccess, type ChatCapabilities } from '@/data/chatShare'

export const DELETE_CHAT_TITLE = 'Delete chat'
export const DELETE_CHAT_LEAD = 'This will permanently delete this chat and its messages. This can’t be undone.'

/** Whether a row's Rename or Delete is drawn, and whether it can be picked yet. */
export type RowRight = 'yes' | 'wait' | 'no'

/**
 * May the reader Rename (EDIT) or Delete (DELETE) this conversation from a list row? The list's
 * own rights are not enough alone: they add the app-wide role every user holds (EDIT on every
 * chat), so a Commenter on a shared chat was offered Rename from the rail (LB-1260). The chat's
 * own grant decides, read the way the chat's header reads it (`useCaseAccess`), so a Commenter
 * reads and comments and does nothing else (chat-thread.r.only-the-starter-may-read-it). While
 * that grant is read, the item is drawn but cannot be picked.
 */
export function rowRight(
  row: Pick<RailConversation, 'permissions'>,
  right: 'EDIT' | 'DELETE',
  access: Pick<ChatCapabilities, 'canEdit' | 'canDelete'> & { loading: boolean },
): RowRight {
  if (!mayDo(row, right)) return 'no'
  if (access.loading) return 'wait'
  return (right === 'EDIT' ? access.canEdit : access.canDelete) ? 'yes' : 'no'
}

/** The items of a right still being read are drawn but cannot be picked. */
const held = (right: RowRight, items: Extract<MenuEntry, { label: string }>[]): MenuEntry[] =>
  right === 'wait' ? items.map((item) => ({ ...item, disabled: true })) : items

/**
 * The menu for one conversation row and the panel or question it opens. `onGone` runs after
 * a conversation is deleted, with its id, so a screen that had it open can move off it.
 */
export function useChatRowMenu({ withPin = false, onGone }: { withPin?: boolean; onGone?: (caseId: string) => void } = {}) {
  const actions = useChatCaseActions()
  const isGone = useChatCaseGone()
  const reread = useRereadCaseLists()
  const [menu, setMenu] = useState<{ row: RailConversation; anchor: HTMLElement } | null>(null)
  const [renaming, setRenaming] = useState<RailConversation | null>(null)
  const [deleting, setDeleting] = useState<RailConversation | null>(null)
  const busy = useRef(false)
  // the open row's own grant on its chat: what its Rename and Delete follow
  const access = useCaseAccess(menu?.row.caseId)

  /** `whenFailed` may replace the failure line: it answers the words to say instead, or nothing. */
  const act = async (work: () => Promise<void>, done: string, failed: string, whenFailed?: () => Promise<string | undefined>) => {
    // one change at a time; a second is said to wait, never dropped as if it had worked
    if (busy.current) return void toast('Another change to a chat is still being saved. Try again in a moment.')
    busy.current = true
    try {
      await work()
      toast(done)
    } catch (e) {
      const said = whenFailed ? await whenFailed() : undefined
      toast(said ?? failureMessage(e, failed))
    } finally {
      busy.current = false
    }
  }

  /**
   * A delete that came back with a failure: when a second read of that id lands and finds no case,
   * the chat was already gone (another tab deleted it), so the failure line is replaced by that, the
   * lists are read again and `onGone` takes the screen off the chat. A read that finds the case, or
   * one that fails, keeps the platform's own sentence (LB-1189).
   */
  const whenDeleteFailed = (caseId: string) => async () => {
    if (!(await isGone(caseId))) return undefined
    await reread()
    onGone?.(caseId)
    return CHAT_ALREADY_GONE
  }

  const entries = (row: RailConversation): MenuEntry[] => {
    const rename = rowRight(row, 'EDIT', access)
    const remove = rowRight(row, 'DELETE', access)
    return [
      ...(withPin
        ? [
            row.pinned
              ? { label: 'Unpin', icon: 'pin' as const, run: () => void act(() => actions.unpin(row.caseId), 'Chat unpinned.', 'This chat could not be unpinned.') }
              : { label: 'Pin', icon: 'pin' as const, run: () => void act(() => actions.pin(row.caseId), 'Chat pinned.', 'This chat could not be pinned.') },
          ]
        : []),
      // as the enterprise chat's menu: Rename needs EDIT, Delete needs DELETE, on the chat's own grant
      ...(rename === 'no' ? [] : held(rename, [{ label: 'Rename', icon: 'rename' as const, run: () => setRenaming(row) }])),
      ...(remove === 'no' ? [] : [{ rule: true as const }, ...held(remove, [{ label: 'Delete', icon: 'trash' as const, danger: true, run: () => setDeleting(row) }])]),
    ]
  }

  // a row that offers nothing (a Commenter's, on the History page) opens no empty box
  const items = menu ? entries(menu.row) : []
  const shown = items.length ? menu : null

  const ui: ReactNode = (
    <>
      {shown && <PopMenu anchor={shown.anchor} items={items} onClose={() => setMenu(null)} />}
      {renaming && (
        <RenameChatDialog
          name={renaming.title}
          onClose={() => setRenaming(null)}
          onSave={(name) => act(() => actions.rename(renaming.caseId, name), 'Chat renamed.', 'This chat could not be renamed.')}
        />
      )}
      {deleting && (
        <ClaviaConfirm
          title={DELETE_CHAT_TITLE}
          lead={DELETE_CHAT_LEAD}
          action="Delete"
          onClose={() => setDeleting(null)}
          onConfirm={() => {
            // the id is captured here: the question closes itself as the delete starts
            const caseId = deleting.caseId
            void act(
              async () => {
                await actions.remove(caseId)
                onGone?.(caseId)
              },
              'Chat deleted.',
              'This chat could not be deleted.',
              whenDeleteFailed(caseId),
            )
          }}
        />
      )}
    </>
  )

  return {
    /** opens (or, from the same button, closes) the menu for this row */
    toggle: (row: RailConversation, anchor: HTMLElement) => setMenu((m) => (m?.anchor === anchor ? null : { row, anchor })),
    openFor: shown?.row.caseId,
    ui,
  }
}

/** The ⋮ that opens a row's menu. */
export const KebabGlyph = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
    <circle cx="12" cy="5.5" r="1.4" fill="currentColor" />
    <circle cx="12" cy="12" r="1.4" fill="currentColor" />
    <circle cx="12" cy="18.5" r="1.4" fill="currentColor" />
  </svg>
)
