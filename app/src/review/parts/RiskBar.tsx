import { COUNTED_POSITIONS, POSITION_LABEL } from '../labels'
import { getRiskSegments } from '../logic/positionCounts'
import type { ClausePosition, PositionCounts } from '../types'

/**
 * How the document scored, as one bar (www RiskBar): a 20px track in bg-tertiary with 2px of
 * padding, each part a 16px pill as wide as its share, the count white at its right end. Each
 * part filters the list to its position; pressing it again shows all. While a run is going and
 * nothing is scored yet, a zero for each position sits at the bar's end, so nothing jumps when the
 * first verdict lands. Styles in review.css, `.word-rv-risk*`.
 */
export default function RiskBar({
  counts,
  activePosition,
  isRunning = false,
  onSelect,
}: {
  counts: PositionCounts
  activePosition: ClausePosition | undefined
  isRunning?: boolean
  onSelect: (position: ClausePosition | undefined) => void
}) {
  const segments = getRiskSegments(counts)

  if (segments.length === 0) {
    if (!isRunning) return null
    return (
      <div aria-label="No clauses scored yet" className="word-rv-risk" data-pending="true" role="img">
        {COUNTED_POSITIONS.map((position) => (
          <span className="word-rv-risk-part" data-position={position} key={position}>
            0
          </span>
        ))}
      </div>
    )
  }

  return (
    <div className="word-rv-risk">
      {segments.map((segment) => {
        const label = POSITION_LABEL[segment.position]
        const isActive = activePosition === segment.position
        return (
          <button
            aria-label={`Filter by ${label}, ${String(segment.count)} clause${segment.count === 1 ? '' : 's'}`}
            aria-pressed={isActive}
            className="word-rv-risk-part"
            data-position={segment.position}
            key={segment.position}
            onClick={() => {
              onSelect(isActive ? undefined : segment.position)
            }}
            style={{ width: `${String(segment.widthPct)}%` }}
            type="button"
          >
            {segment.count}
          </button>
        )
      })}
    </div>
  )
}
