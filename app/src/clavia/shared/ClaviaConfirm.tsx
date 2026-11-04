// Asking before something that cannot simply be taken back, in the reference's own dress
// (playbooks.js pbConfirm): a serif title, one sentence on what will happen, and a button that
// says exactly what it does. Cancel has the focus, so Enter is "no"; Escape or a click outside
// is "no" too.
import { useRef, type ReactNode } from 'react'

import ClaviaDialog from '@/clavia/shared/ClaviaDialog'

export default function ClaviaConfirm({
  title,
  lead,
  action,
  onConfirm,
  onClose,
  disabled = false,
  tone = 'danger',
}: {
  title: string
  lead: ReactNode
  /** the button's words, e.g. "Delete" */
  action: string
  onConfirm: () => void
  onClose: () => void
  /** the action waits, e.g. while the same delete is still being sent */
  disabled?: boolean
  /** the action's colour: red for something lost, the house primary for an add (LB-430) */
  tone?: 'danger' | 'primary'
}) {
  // the dialog fades for a moment before it goes: a second click in that moment is not a second yes
  const fired = useRef(false)
  return (
    <ClaviaDialog label={title} className="pb-confirm" role="alertdialog" onClose={onClose}>
      {(close) => (
        <>
          <h2 className="pb-dlg-t">{title}</h2>
          <p className="pb-confirm-lead">{lead}</p>
          <footer className="pb-confirm-foot">
            <button className="pb-btn" type="button" autoFocus onClick={close}>
              Cancel
            </button>
            <button
              className={`pb-btn pb-btn--${tone}`}
              type="button"
              disabled={disabled}
              onClick={() => {
                if (fired.current) return
                fired.current = true
                close()
                onConfirm()
              }}
            >
              {action}
            </button>
          </footer>
        </>
      )}
    </ClaviaDialog>
  )
}
