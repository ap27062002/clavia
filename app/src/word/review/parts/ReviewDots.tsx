import { COUNTED_POSITIONS, POSITION_LABEL } from '../labels'
import type { PositionCounts } from '../types'
import { POSITION_FILL } from './ClauseMark'

/** A reviewed playbook's three counts, with the risk bar's own colours. */
export default function ReviewDots({ counts }: { counts: PositionCounts }) {
  return (
    <span className="flex items-center gap-2.5">
      {COUNTED_POSITIONS.map((position) => (
        <span
          aria-label={`${POSITION_LABEL[position]}: ${String(counts[position])}`}
          className="flex items-center gap-1"
          key={position}
          role="img"
        >
          <span className={`size-1.5 rounded-full ${POSITION_FILL[position]}`} />
          <span className="text-xs text-[var(--cv-text-soft)] tabular-nums">{counts[position]}</span>
        </span>
      ))}
    </span>
  )
}
