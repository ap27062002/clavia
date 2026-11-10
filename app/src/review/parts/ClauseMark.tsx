import type { ClausePosition } from '../types'

/** The down triangle, flipped for Unacceptable so the two read as mirrored. */
function Triangle({ up = false }: { up?: boolean }) {
  return (
    <svg aria-hidden className="word-rv-mark-glyph" style={up ? { transform: 'rotate(180deg)' } : undefined} viewBox="0 0 8 8">
      <path d="M0.6 1.6h6.8L4 7z" fill="currentColor" />
    </svg>
  )
}

function Glyph({ position }: { position: ClausePosition }) {
  switch (position) {
    case 'unacceptable':
      return <Triangle up />
    case 'fallback':
      return <Triangle />
    case 'preferred':
      return <span className="word-rv-mark-dot" />
    case 'missing':
      return <span className="word-rv-mark-plus" />
    case 'unscored':
      return <span className="word-rv-mark-ring" />
    case 'none':
      return <span className="word-rv-mark-small" />
  }
}

/**
 * The mark that says where a clause landed, as www's ClauseMark draws it: an 8px glyph in a
 * tinted ring — 18px in a row and the filter menu (`md`), 14px in a position menu (`sm`), 10px
 * and bare on the suggestion card's chip (`xs`). Styles in review.css, `.word-rv-mark*`.
 */
export default function ClauseMark({
  position,
  label,
  size = 'md',
  bare = false,
}: {
  position: ClausePosition
  /** Read out by screen readers; without it the mark is hidden from them. */
  label?: string
  size?: 'xs' | 'sm' | 'md'
  /** Drops the tinted ring and leaves the glyph (the chip). */
  bare?: boolean
}) {
  return (
    <span
      aria-hidden={label ? undefined : true}
      aria-label={label}
      className="word-rv-mark"
      data-bare={bare}
      data-position={position}
      data-size={size}
      role={label ? 'img' : undefined}
    >
      <Glyph position={position} />
    </span>
  )
}
