// One empty state for Intake and Playbooks (LB-185), in the reference's own shape: the
// comments pane's `rqp-cp-empty` (modules-work.js) — a soft round tile with a line glyph,
// a short bold title, one sentence under it, and the action that fills the space when
// there is one. Before this every screen drew its own grey sentence in its own class,
// so a list, a tab, a dialog and the playbook sheet each said "nothing" differently, and
// some (a playbook's clause list, an index search) said nothing at all.
//
// Three sizes, by where the space is:
//   page   the body of a list or a whole sheet: no frame, centred, the most room
//   box    a section inside a page (a tab, a pane): the reference's dashed frame
//   inline a menu or a small slot: the sentence alone, no tile
//
// `tone="error"` is a read that failed, not an empty one. It keeps the same shape so the
// two sit in the same place, and says so in its title: a failure must never read as "none".
import type { ReactNode } from 'react'

const GLYPH = {
  inbox: '<path d="M4 13.5 6.2 6a1.5 1.5 0 0 1 1.4-1h8.8a1.5 1.5 0 0 1 1.4 1L20 13.5V18a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18z"/><path d="M4 13.5h4.5l1.2 2h4.6l1.2-2H20"/>',
  doc: '<path d="M14 3.5H7A1.5 1.5 0 0 0 5.5 5v14A1.5 1.5 0 0 0 7 20.5h10a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 3.5V8h4.5"/><path d="M8.5 13h7M8.5 16.5h4.5"/>',
  chat: '<path d="M6.5 4.5h11a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H11l-4.2 3.3a.5.5 0 0 1-.8-.4v-2.9h.5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z"/>',
  people: '<circle cx="9" cy="7.8" r="3.3"/><path d="M3 19.4a6 6 0 0 1 12 0"/><path d="M16 5.2a3.3 3.3 0 0 1 0 5.2"/><path d="M17.4 13.8a6 6 0 0 1 3.6 5.1"/>',
  search: '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/>',
  book: '<path d="M5 4.5h10.5A3.5 3.5 0 0 1 19 8v11.5H8.5A3.5 3.5 0 0 1 5 16z"/><path d="M5 16a3.5 3.5 0 0 1 3.5-3.5H19"/>',
  clause: '<rect x="4" y="4.5" width="16" height="15" rx="3"/><path d="M8 9.5h8M8 14h5"/>',
  history: '<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3"/><path d="M4.5 4.5v3.7h3.7"/><path d="M12 8v4.2l2.8 1.8"/>',
  check: '<circle cx="12" cy="12" r="8"/><path d="m8.5 12.3 2.4 2.4 4.6-4.9"/>',
  lock: '<rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
  alert: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4.6"/><circle cx="12" cy="15.8" r=".6" fill="currentColor"/>',
} as const
export type EmptyGlyph = keyof typeof GLYPH

export interface EmptyAction {
  label: string
  onClick: () => void
  /** The first action is the one the space is for; the rest sit beside it, quieter. */
  primary?: boolean
}

export default function EmptyState({
  title,
  line,
  icon = 'inbox',
  size = 'box',
  tone,
  actions,
  className = '',
}: {
  /** What is empty, in a few words: "No documents yet". */
  title?: ReactNode
  /** What fills it, or why it is empty — one sentence. */
  line?: ReactNode
  icon?: EmptyGlyph
  size?: 'page' | 'box' | 'inline'
  tone?: 'error'
  actions?: EmptyAction[]
  className?: string
}) {
  if (size === 'inline') {
    return (
      <p className={`cv-empty cv-empty--inline${tone ? ` is-${tone}` : ''} ${className}`} role={tone === 'error' ? 'alert' : undefined}>
        {title && <b>{title}</b>} {line}
      </p>
    )
  }
  const glyph = tone === 'error' ? 'alert' : icon
  return (
    <div className={`cv-empty cv-empty--${size}${tone ? ` is-${tone}` : ''} ${className}`} role={tone === 'error' ? 'alert' : undefined}>
      <span className="cv-empty-ic" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: GLYPH[glyph] }} />
      </span>
      {title && <b className="cv-empty-t">{title}</b>}
      {line && <p className="cv-empty-s">{line}</p>}
      {actions && actions.length > 0 && (
        <div className="cv-empty-a">
          {actions.map((a, i) => (
            <button key={a.label} className={`pb-btn${(a.primary ?? i === 0) ? ' pb-btn--primary' : ''}`} type="button" onClick={a.onClick}>
              {a.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
