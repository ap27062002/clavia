import { cn } from '@/lib/utils'

import { COUNTED_POSITIONS, POSITION_LABEL } from '../labels'
import { getRiskSegments } from '../logic/positionCounts'
import type { ClausePosition, PositionCounts } from '../types'
import { POSITION_FILL } from './ClauseMark'

/**
 * How the document scored, as one bar. Each part filters the list to its position; pressing it
 * again shows all. While a run is going and nothing is scored yet, a faint bar holds the space
 * with a zero for each position at its end, as the ChargePoint add-in shows it (LB-198), so
 * nothing jumps when the first verdict lands.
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
      <div
        aria-label="No clauses scored yet"
        className="flex h-6 items-center justify-end gap-1 overflow-hidden rounded-lg bg-[var(--cv-bg-sunk)] p-0.5 ring-1 ring-[var(--cv-line)]"
      >
        {COUNTED_POSITIONS.map((position) => (
          <span
            key={position}
            className={cn('flex h-full min-w-5 items-center justify-center rounded-full px-1.5 text-xs font-semibold text-white', POSITION_FILL[position])}
          >
            0
          </span>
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
              // the count at the segment's right end, as the UnifyApps add-in has it (LB-246)
              'flex min-w-0 items-center justify-end rounded-md pe-1.5 text-xs font-semibold text-white tabular-nums transition-[width,opacity] duration-300 ease-out hover:opacity-90',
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
