import { cn } from '@/lib/utils'

import type { ClausePosition } from '../types'

const RING: Record<ClausePosition, string> = {
  unacceptable: 'bg-[var(--pos-walkaway-bg,#F1E2DC)]',
  fallback: 'bg-[var(--pos-fallback-bg,#F1E9D8)]',
  preferred: 'bg-[var(--pos-preferred-bg,#E1EDE4)]',
  missing: 'bg-[var(--cv-bg-sunk)]',
  unscored: 'bg-[var(--cv-bg-sunk)]',
  none: 'bg-[var(--cv-bg-sunk)]',
}

function Glyph({ position }: { position: ClausePosition }) {
  switch (position) {
    case 'unacceptable':
      return (
        <svg aria-hidden className="size-2 text-[var(--pos-walkaway,#B4472F)]" viewBox="0 0 8 8">
          <path d="M4 1 7.5 7h-7z" fill="currentColor" />
        </svg>
      )
    case 'fallback':
      return (
        <svg aria-hidden className="size-2 text-[var(--pos-fallback,#8A6B22)]" viewBox="0 0 8 8">
          <path d="M4 7 .5 1h7z" fill="currentColor" />
        </svg>
      )
    case 'preferred':
      return <span className="size-2 rounded-full bg-[var(--pos-preferred,#2F6B45)]" />
    case 'missing':
      return (
        <svg aria-hidden className="size-2.5 text-[var(--cv-text-faint)]" viewBox="0 0 10 10">
          <path d="M5 1v8M1 5h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      )
    case 'unscored':
      return <span className="size-2 rounded-full border border-[var(--cv-text-faint)]" />
    case 'none':
      return <span className="size-1.5 rounded-full bg-[var(--cv-text-faint)]" />
  }
}

/** The small round mark that says where a clause landed. */
export default function ClauseMark({
  position,
  label,
  size = 'md',
  hideRing = false,
}: {
  position: ClausePosition
  /** Read out by screen readers; without it the mark is hidden from them. */
  label?: string
  size?: 'sm' | 'md'
  hideRing?: boolean
}) {
  return (
    <span
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? 'img' : undefined}
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full',
        size === 'md' ? 'size-[18px]' : 'size-3.5',
        !hideRing && RING[position],
      )}
    >
      <Glyph position={position} />
    </span>
  )
}

/** The solid fill each counted position uses on the risk bar and the library dots. */
// Clavia's own position colours; the fallbacks cover menus and sheets drawn outside .cv-app
export const POSITION_FILL = {
  unacceptable: 'bg-[var(--pos-walkaway,#B4472F)]',
  fallback: 'bg-[var(--pos-fallback,#8A6B22)]',
  preferred: 'bg-[var(--pos-preferred,#2F6B45)]',
} as const
