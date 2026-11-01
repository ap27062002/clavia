import { cn } from '@/lib/utils'

import type { ClausePosition } from '../types'

// The UnifyApps add-in draws each mark bare, with no tinted circle behind it (LB-255).
function Glyph({ position }: { position: ClausePosition }) {
  switch (position) {
    case 'unacceptable':
      return (
        <svg aria-hidden className="size-2.5 text-[var(--pos-walkaway,#B4472F)]" viewBox="0 0 10 10">
          <path d="M5 1.2 9.2 8.6H.8z" fill="currentColor" />
        </svg>
      )
    case 'fallback':
      return (
        <svg aria-hidden className="size-2.5 text-[var(--pos-fallback-mark,var(--pos-fallback,#8A6B22))]" viewBox="0 0 10 10">
          <path d="M5 8.8 .8 1.4h8.4z" fill="currentColor" />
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
      return <span className="size-2 rounded-full bg-[var(--cv-text-faint)]" />
  }
}

/** The small mark that says where a clause landed. */
export default function ClauseMark({
  position,
  label,
  size = 'md',
}: {
  position: ClausePosition
  /** Read out by screen readers; without it the mark is hidden from them. */
  label?: string
  size?: 'sm' | 'md'
}) {
  return (
    <span
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? 'img' : undefined}
      className={cn('inline-flex shrink-0 items-center justify-center', size === 'md' ? 'size-[18px]' : 'size-3.5')}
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
