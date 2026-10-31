import { COUNTED_POSITIONS, MIN_SEGMENT_WIDTH_PCT } from '../labels'
import type { ClausePosition, CountedPosition, PositionCounts } from '../types'

/** How many clauses sit at each of the three counted positions. */
export function getPositionCounts(clauses: { position: ClausePosition }[]): PositionCounts {
  const counts: PositionCounts = { unacceptable: 0, fallback: 0, preferred: 0 }
  for (const clause of clauses) {
    if (clause.position === 'missing' || clause.position === 'none') continue
    if (clause.position === 'unscored') continue
    counts[clause.position] += 1
  }
  return counts
}

export interface RiskSegment {
  position: CountedPosition
  count: number
  /** Percent of the bar, already raised so a small count stays readable. */
  widthPct: number
}

/**
 * The risk bar's parts, worst first, with empty ones left out. A part too thin to show its number
 * is raised to the minimum, and the widest part gives up the difference.
 */
export function getRiskSegments(counts: PositionCounts): RiskSegment[] {
  const present = COUNTED_POSITIONS.filter((position) => counts[position] > 0)
  const total = present.reduce((sum, position) => sum + counts[position], 0)
  if (total === 0) return []

  const segments = present.map((position) => ({
    position,
    count: counts[position],
    widthPct: (counts[position] / total) * 100,
  }))

  const floor = Math.min(MIN_SEGMENT_WIDTH_PCT, 100 / segments.length)
  let owed = 0
  for (const segment of segments) {
    if (segment.widthPct < floor) {
      owed += floor - segment.widthPct
      segment.widthPct = floor
    }
  }
  if (owed > 0) {
    const widest = segments.reduce((widestSoFar, segment) =>
      segment.widthPct > widestSoFar.widthPct ? segment : widestSoFar,
    )
    widest.widthPct = Math.max(floor, widest.widthPct - owed)
  }
  return segments
}
