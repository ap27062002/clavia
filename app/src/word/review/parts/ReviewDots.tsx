import { COUNTED_POSITIONS, POSITION_LABEL } from '../labels'
import type { PositionCounts } from '../types'

/** A reviewed playbook's three counts, in the risk bar's own colours (www ReviewDots). */
export default function ReviewDots({ counts }: { counts: PositionCounts }) {
  return (
    <span className="word-rv-dots">
      {COUNTED_POSITIONS.map((position) => (
        <span
          aria-label={`${String(counts[position])} ${POSITION_LABEL[position]} clause${counts[position] === 1 ? '' : 's'}`}
          key={position}
          role="img"
        >
          <span className="word-rv-dot" data-position={position} />
          {counts[position]}
        </span>
      ))}
    </span>
  )
}
