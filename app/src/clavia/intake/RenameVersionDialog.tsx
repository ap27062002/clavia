// Renaming the version on show (LB-348): the document ⋯ menu's one Rename. The prototype's
// renameVersion dialog: "Rename v<n>" with an × at the top right, a Version name field holding
// the name, then Cancel and Rename. Rename is off while the name is empty and while the save
// runs, and Enter does what Rename does; Cancel, × and Escape save nothing.
import { useState } from 'react'
import ClaviaDialog, { CloseX } from '@/clavia/shared/ClaviaDialog'

export default function RenameVersionDialog({
  n,
  name,
  busy = false,
  onSave,
  onClose,
}: {
  /** the version's number, 1-based */
  n: number
  /** the version's name now, which the field opens with */
  name: string
  /** another write on the document is running: Rename waits, so the name is not dropped */
  busy?: boolean
  /** writes the new name; the dialog waits for it, then closes */
  onSave: (name: string) => Promise<unknown> | void
  onClose: () => void
}) {
  const [value, setValue] = useState(name)
  const [saving, setSaving] = useState(false)
  const next = value.trim()
  const canSave = !!next && !saving && !busy
  const title = `Rename v${n}`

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
    <ClaviaDialog label={title} className="rn-dlg" busy={saving} onClose={onClose}>
      {(close) => (
        <>
          <header className="rn-dlg-head">
            <h2 className="pb-dlg-t">{title}</h2>
            <CloseX onClick={close} />
          </header>
          <label className="rn-dlg-f">
            <span className="rn-dlg-l">Version name</span>
            <input
              className="rn-dlg-input"
              type="text"
              value={value}
              placeholder="e.g. After the call with Acme"
              // a dialog opened to type a name
              // eslint-disable-next-line jsx-a11y/no-autofocus
              autoFocus
              onFocus={(e) => e.currentTarget.select()}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') void save()
              }}
            />
          </label>
          <footer className="pb-confirm-foot">
            <button className="pb-btn" type="button" disabled={saving} onClick={close}>
              Cancel
            </button>
            <button className="pb-btn pb-btn--primary" type="button" disabled={!canSave} onClick={() => void save()}>
              Rename
            </button>
          </footer>
        </>
      )}
    </ClaviaDialog>
  )
}
