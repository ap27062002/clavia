// A dialog in the reference's own dress (pb-dim, pb-dlg): dims the page, closes
// on Escape or a click outside, and fades out as it goes.
import { useEffect, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

export default function ClaviaDialog({ label, className, onClose, children }: { label: string; className: string; onClose: () => void; children: (close: () => void) => ReactNode }) {
  const [closing, setClosing] = useState(false)
  const close = () => {
    setClosing(true)
    setTimeout(onClose, 150)
  }
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      // while a menu opened from the dialog is up, Escape is the menu's; the dialog waits for the next one
      if (document.querySelector('[data-own-escape]')) return
      e.stopPropagation()
      close()
    }
    addEventListener('keydown', key, true)
    return () => removeEventListener('keydown', key, true)
  })
  const host = document.querySelector('.cv-app') ?? document.body
  return createPortal(
    <div className={`pb-dim${closing ? ' is-closing' : ''}`} onClick={(e) => e.target === e.currentTarget && close()}>
      <div className={`pb-dlg ${className}`} role="dialog" aria-modal="true" aria-label={label}>
        {children(close)}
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
