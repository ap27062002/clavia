// A dialog in the reference's own dress (pb-dim, pb-dlg): dims the page, closes
// on Escape or a click outside, and fades out as it goes.
import { createContext, useEffect, useId, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

/** This dialog's id, for a menu opened from it to mark itself `data-own-escape={id}`: while
 *  that menu is up, Escape is the menu's, and only THIS dialog waits for the next one. */
export const DialogEscapeOwner = createContext<string | null>(null)

export default function ClaviaDialog({
  label,
  className,
  onClose,
  children,
  role = 'dialog',
  busy = false,
  onEscape,
  backdrop = true,
  dimClassName,
}: {
  label: string
  className: string
  onClose: () => void
  children: (close: () => void) => ReactNode
  /** `alertdialog` for a question that has to be answered before anything else */
  role?: 'dialog' | 'alertdialog'
  /** while true, Escape and a click outside do not close it (a write is running) */
  busy?: boolean
  /** what Escape does instead of closing — a panel stepping back to the one before, say */
  onEscape?: (close: () => void) => void
  /** false: a click outside does nothing, so only the dialog's own controls close it */
  backdrop?: boolean
  /** a class on the dimmed backdrop too, for the reference's `pb-dim mx-rqf-dim` (Compare centres on it) */
  dimClassName?: string
}) {
  const [closing, setClosing] = useState(false)
  const id = useId()
  const close = () => {
    if (busy) return
    setClosing(true)
    setTimeout(onClose, 150)
  }
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      // while a menu opened from the dialog is up, Escape is the menu's; the dialog waits for the next one
      if (document.querySelector(`[data-own-escape="${CSS.escape(id)}"]`)) return
      e.stopPropagation()
      if (onEscape) onEscape(close)
      else close()
    }
    addEventListener('keydown', key, true)
    return () => removeEventListener('keydown', key, true)
  })
  const host = document.querySelector('.cv-app') ?? document.body
  return createPortal(
    <div className={`pb-dim${dimClassName ? ` ${dimClassName}` : ''}${role === 'alertdialog' ? ' pb-dim--center' : ''}${closing ? ' is-closing' : ''}`} onClick={(e) => backdrop && e.target === e.currentTarget && close()}>
      <div className={`pb-dlg ${className}`} role={role} aria-modal="true" aria-label={label}>
        <DialogEscapeOwner.Provider value={id}>{children(close)}</DialogEscapeOwner.Provider>
      </div>
    </div>,
    host,
  )
}

export const CloseX = ({ onClick }: { onClick: () => void }) => (
  <button className="pb-icon-btn" type="button" aria-label="Close" title="Close" onClick={onClick}>
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M4 4l8 8M12 4l-8 8" />
    </svg>
  </button>
)
