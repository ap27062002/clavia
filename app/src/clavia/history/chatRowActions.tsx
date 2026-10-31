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
import { mayDo, useChatCaseActions, type RailConversation } from '@/data/chatCase'

export const DELETE_CHAT_TITLE = 'Delete chat'
export const DELETE_CHAT_LEAD = 'This will permanently delete this chat and its messages. This can’t be undone.'

/**
 * The menu for one conversation row and the panel or question it opens. `onGone` runs after
 * a conversation is deleted, with its id, so a screen that had it open can move off it.
 */
export function useChatRowMenu({ withPin = false, onGone }: { withPin?: boolean; onGone?: (caseId: string) => void } = {}) {
  const actions = useChatCaseActions()
  const [menu, setMenu] = useState<{ row: RailConversation; anchor: HTMLElement } | null>(null)
  const [renaming, setRenaming] = useState<RailConversation | null>(null)
  const [deleting, setDeleting] = useState<RailConversation | null>(null)
  const busy = useRef(false)

  const act = async (work: () => Promise<void>, done: string, failed: string) => {
    // one change at a time; a second is said to wait, never dropped as if it had worked
    if (busy.current) return void toast('Another change to a chat is still being saved. Try again in a moment.')
    busy.current = true
    try {
      await work()
      toast(done)
    } catch (e) {
      toast(failureMessage(e, failed))
    } finally {
      busy.current = false
    }
  }

  const entries = (row: RailConversation): MenuEntry[] => [
    ...(withPin
      ? [
          row.pinned
            ? { label: 'Unpin', icon: 'pin' as const, run: () => void act(() => actions.unpin(row.caseId), 'Chat unpinned.', 'This chat could not be unpinned.') }
            : { label: 'Pin', icon: 'pin' as const, run: () => void act(() => actions.pin(row.caseId), 'Chat pinned.', 'This chat could not be pinned.') },
        ]
      : []),
    // as the enterprise chat's menu: Rename needs EDIT, Delete needs DELETE
    ...(mayDo(row, 'EDIT') ? [{ label: 'Rename', icon: 'rename' as const, run: () => setRenaming(row) }] : []),
    ...(mayDo(row, 'DELETE') ? [{ rule: true as const }, { label: 'Delete', icon: 'trash' as const, danger: true, run: () => setDeleting(row) }] : []),
  ]

  const ui: ReactNode = (
    <>
      {menu && <PopMenu anchor={menu.anchor} items={entries(menu.row)} onClose={() => setMenu(null)} />}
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
          onConfirm={() =>
            void act(
              async () => {
                await actions.remove(deleting.caseId)
                onGone?.(deleting.caseId)
              },
              'Chat deleted.',
              'This chat could not be deleted.',
            )
          }
        />
      )}
    </>
  )

  return {
    /** opens (or, from the same button, closes) the menu for this row */
    toggle: (row: RailConversation, anchor: HTMLElement) => setMenu((m) => (m?.anchor === anchor ? null : { row, anchor })),
    openFor: menu?.row.caseId,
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
