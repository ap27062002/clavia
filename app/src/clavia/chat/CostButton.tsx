// The header's cost button: what the conversation has cost so far, with its ring. One copy for
// every chat header (a conversation, the Submit with AI request chat).
import { costBand, usd } from '@/clavia/chat/cost'

export function CostRing({ total }: { total: number }) {
  const C = 37.7 // 2πr, r = 6
  const on = Math.min(total / 5, 1) * C
  return (
    <span className="cost-ring" data-band={costBand(total)} aria-hidden="true">
      <svg viewBox="0 0 16 16">
        <circle className="cost-ring-t" cx="8" cy="8" r="6" fill="none" strokeWidth="2.5" />
        <circle
          className="cost-ring-f"
          cx="8"
          cy="8"
          r="6"
          fill="none"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={`${on.toFixed(2)} ${(C - on).toFixed(2)}`}
          transform="rotate(-90 8 8)"
        />
      </svg>
    </span>
  )
}

export default function CostButton({ total }: { total: number }) {
  return (
    <button className="xp-btn cost-btn" type="button" title={`This chat has cost ${usd(total)}`} data-band={costBand(total)}>
      <CostRing total={total} />
      <span className="cost-cur" aria-hidden="true">
        $
      </span>
      <span className="cost-btn-v">{total.toFixed(2)}</span>
    </button>
  )
}
