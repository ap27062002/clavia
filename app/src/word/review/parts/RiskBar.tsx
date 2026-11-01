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
 *
 * Drawn as the team's Figma has it (LB-257): a 16px bar on a light grey track, each part its own
 * fully rounded pill with a small gap between parts, no outer ring, and the count white at the
 * part's right end. Parts share the width by flex-grow, so the gaps never push the bar wider.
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
        className="flex h-4 items-center justify-end gap-1 overflow-hidden rounded-full bg-[#f2f0ee]"
      >
        {COUNTED_POSITIONS.map((position) => (
          <span
            key={position}
            className={cn('flex h-full min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] leading-none font-semibold text-white', POSITION_FILL[position])}
          >
            0
          </span>
        ))}
      </div>
    )
  }

  return (
    <div className="flex h-4 gap-1 overflow-hidden rounded-full bg-[#f2f0ee]">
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
              'flex min-w-0 basis-0 items-center justify-end rounded-full pe-2 text-[11px] leading-none font-semibold text-white tabular-nums transition-[flex-grow,opacity] duration-300 ease-out hover:opacity-90',
              POSITION_FILL[segment.position],
              isDimmed && 'opacity-35',
            )}
            onClick={() => {
              onSelect(isActive ? undefined : segment.position)
            }}
            style={{ flexGrow: segment.widthPct }}
            type="button"
          >
            {segment.count}
          </button>
        )
      })}
    </div>
  )
}
