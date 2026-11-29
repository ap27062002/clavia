// The working card's turning step (WorkingCard.tsx, the prototype's working-card.js), on its own:
// for a wait too small for the card, such as a busy button or an upload's thumbnail. `label` is
// what a screen reader hears; with no label the ring is decoration, for a button that already
// says what it does.
export default function Ring({ size = 'sm', label, className }: { size?: 'sm' | 'md'; label?: string; className?: string }) {
  const cls = `cv-ring cv-ring--${size}${className ? ` ${className}` : ''}`
  const a11y = label ? { role: 'status', 'aria-label': label } : { 'aria-hidden': true as const }
  return (
    <svg className={cls} viewBox="0 0 18 18" {...a11y}>
      <circle cx="9" cy="9" r="7" fill="none" stroke="var(--line, #E8E4DF)" strokeWidth="1.8" />
      <path d="M9 2a7 7 0 0 1 7 7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

/** A page, a list, a table, a menu or Settings waiting for its answer: the ring with its words beside
 *  it, on screen ("Loading the list…"; PM, LB-571 question 5, answer C). `ariaLabel` names the wait
 *  for a screen reader when the words beside the ring are not that name: a status takes its
 *  accessible name from aria-label, never from its own text. */
export function RingWords({ label, ariaLabel, size = 'sm', className }: { label: string; ariaLabel?: string; size?: 'sm' | 'md'; className?: string }) {
  return (
    <span
      className={`cv-ring-words cv-ring-words--${size}${className ? ` ${className}` : ''}`}
      role="status"
      aria-label={ariaLabel}
    >
      <Ring size={size} />
      <span>{label}</span>
    </span>
  )
}

/** The ring and its words in the middle of a menu's or a picker's list while it waits for its first answer. */
export function RingNote({ label }: { label: string }) {
  return (
    <div className="cv-ring-note">
      <RingWords label={label} />
    </div>
  )
}
