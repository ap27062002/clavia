// Renaming a chat, the one dialog for it everywhere: the chat's own header, the rail's rows and
// the History page's rows. The enterprise chat's RenameChatModal: "Rename Chat" with an × at the
// top right, one field holding the name with the caret after it, then Cancel and Update. Update
// is off while the name is empty (its `canSave`), and Enter does what Update does. Here Update
// also waits for the save, and is off while it runs; Cancel, × and Escape save nothing.
import { useState } from 'react'
import ClaviaDialog, { CloseX } from '@/clavia/shared/ClaviaDialog'

export const RENAME_CHAT_TITLE = 'Rename Chat'

export default function RenameChatDialog({
  name,
  onSave,
  onClose,
}: {
  /** the chat's name now, which the field opens with */
  name: string
  /** writes the new name; the dialog waits for it, then closes */
  onSave: (name: string) => Promise<unknown> | void
  onClose: () => void
}) {
  const [value, setValue] = useState(name)
  const [saving, setSaving] = useState(false)
  const next = value.trim()
  const canSave = !!next && !saving

  const save = async () => {
    if (!canSave) return
    // the same name is no change: nothing is written
    if (next === name.trim()) return onClose()
    setSaving(true)
    try {
      await onSave(next)
    } finally {
      // the dialog is gone either way: a failure says so itself, in a toast
      onClose()
    }
  }

  return (
    <ClaviaDialog label={RENAME_CHAT_TITLE} className="rn-dlg" busy={saving} onClose={onClose}>
      {(close) => (
        <>
          <header className="rn-dlg-head">
            <h2 className="pb-dlg-t">{RENAME_CHAT_TITLE}</h2>
            <CloseX onClick={close} />
          </header>
          <input
            className="rn-dlg-input"
            type="text"
            aria-label="Chat name"
            value={value}
            // a dialog opened to type a name
            // eslint-disable-next-line jsx-a11y/no-autofocus
            autoFocus
            // the caret after the name, not the whole name selected
            onFocus={(e) => e.currentTarget.setSelectionRange(e.currentTarget.value.length, e.currentTarget.value.length)}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') void save()
            }}
          />
          <footer className="pb-confirm-foot">
            <button className="pb-btn" type="button" disabled={saving} onClick={close}>
              Cancel
            </button>
            <button className="pb-btn pb-btn--primary" type="button" disabled={!canSave} onClick={() => void save()}>
              Update
            </button>
          </footer>
        </>
      )}
    </ClaviaDialog>
  )
}
