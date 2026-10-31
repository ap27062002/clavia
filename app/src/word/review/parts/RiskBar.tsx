import { cn } from '@/lib/utils'

import { COUNTED_POSITIONS, POSITION_LABEL } from '../labels'
import { getRiskSegments } from '../logic/positionCounts'
import type { ClausePosition, PositionCounts } from '../types'
import { POSITION_FILL } from './ClauseMark'

/**
 * How the document scored, as one bar. Each part filters the list to its position; pressing it
 * again shows all. While a run is going and nothing is scored yet, a faint empty bar holds the
 * space so nothing jumps when the first verdict lands.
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
      <div aria-hidden className="flex h-6 gap-0.5 overflow-hidden rounded-lg p-0.5 ring-1 ring-[var(--cv-line)]">
        {COUNTED_POSITIONS.map((position) => (
          <span key={position} className={cn('flex-1 animate-pulse rounded-md opacity-20', POSITION_FILL[position])} />
        ))}
      </div>
    )
  }

  return (
    <div className="flex h-6 gap-0.5 overflow-hidden rounded-lg p-0.5 ring-1 ring-[var(--cv-line)]">
      {segments.map((segment) => {
        const label = POSITION_LABEL[segment.position]
        const isActive = activePosition === segment.position
        const isDimmed = activePosition !== undefined && !isActive
        return (
          <button
            aria-label={`${label}: ${String(segment.count)}. Show only these.`}
            aria-pressed={isActive}
            key={segment.position}
            className={cn(
              'flex min-w-0 items-center justify-center rounded-md text-xs font-semibold text-white transition-[width,opacity] duration-300 ease-out hover:opacity-90',
              POSITION_FILL[segment.position],
              isDimmed && 'opacity-35',
            )}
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
