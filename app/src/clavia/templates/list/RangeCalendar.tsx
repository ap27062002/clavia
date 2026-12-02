// Area A — Last updated's custom range: a calendar in the menu, weeks from Monday, the start clicked first and the
// end second, its hint "Pick a start date" → "<start> – pick an end" → "<start> – <end>", with Back and Apply,
// Apply off until both ends are set; the arrow keys move between days (legal-template.r.the-custom-range-calendar,
// legal-template.r.the-keys-follow-the-intake-list; screen.templates-range-calendar).
import { useEffect, useRef, useState } from 'react'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const pad = (n: number) => String(n).padStart(2, '0')
export const ymd = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
const fromYmd = (s: string) => {
  const [y, m, d] = s.split('-').map(Number)
  return new Date(y!, m! - 1, d!)
}
const short = (s: string) => {
  const d = fromYmd(s)
  return `${d.getDate()} ${MONTHS[d.getMonth()]}`
}

/** The hint under the calendar, for the ends picked so far. */
export function rangeHint(a: string | null, b: string | null): string {
  if (!a) return 'Pick a start date'
  if (!b) return `${short(a)} – pick an end`
  const [lo, hi] = a < b ? [a, b] : [b, a]
  return `${short(lo)} – ${short(hi)}`
}

const CHEV_L = (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10 3.5 5.5 8l4.5 4.5" />
  </svg>
)
const CHEV_R = (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 3.5 10.5 8 6 12.5" />
  </svg>
)

export default function RangeCalendar({
  from,
  to,
  onBack,
  onApply,
  today = new Date(),
}: {
  from?: string
  to?: string
  onBack: () => void
  onApply: (from: string, to: string) => void
  today?: Date
}) {
  const [a, setA] = useState<string | null>(from ?? null)
  const [b, setB] = useState<string | null>(to ?? null)
  const [hover, setHover] = useState<string | null>(null)
  const start0 = a ? fromYmd(a) : today
  const [month, setMonth] = useState(() => new Date(start0.getFullYear(), start0.getMonth(), 1))
  const [focusDay, setFocusDay] = useState<string>(() => a ?? ymd(today))
  const grid = useRef<HTMLDivElement>(null)
  const moved = useRef(false)

  useEffect(() => {
    if (!moved.current) return
    grid.current?.querySelector<HTMLButtonElement>(`[data-day="${focusDay}"]`)?.focus()
  }, [focusDay, month])

  const lead = (month.getDay() + 6) % 7 // weeks from Monday
  const first = new Date(month.getFullYear(), month.getMonth(), 1 - lead)
  const days = Array.from({ length: 42 }, (_, i) => new Date(first.getFullYear(), first.getMonth(), first.getDate() + i))
  const other = b ?? hover
  const [lo, hi] = a && other ? (a < other ? [a, other] : [other, a]) : [a, null]
  const t0 = ymd(today)

  const click = (k: string) => {
    if (!a || b) {
      setA(k)
      setB(null)
    } else {
      setB(k)
    }
    setHover(null)
  }
  const keys = (e: React.KeyboardEvent, k: string) => {
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key]
    if (!step) return
    e.preventDefault()
    const d = fromYmd(k)
    const n = new Date(d.getFullYear(), d.getMonth(), d.getDate() + step)
    moved.current = true
    if (n.getMonth() !== month.getMonth() || n.getFullYear() !== month.getFullYear()) setMonth(new Date(n.getFullYear(), n.getMonth(), 1))
    setFocusDay(ymd(n))
  }
  const go = (by: number) => setMonth((m) => new Date(m.getFullYear(), m.getMonth() + by, 1))

  return (
    <div className="mx-cal" aria-label="Last updated custom range">
      <div className="mx-cal-h">
        <button className="mx-cal-nav" type="button" aria-label="Previous month" onClick={() => go(-1)}>
          {CHEV_L}
        </button>
        <span className="mx-cal-m" aria-live="polite">
          {month.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}
        </span>
        <button className="mx-cal-nav" type="button" aria-label="Next month" onClick={() => go(1)}>
          {CHEV_R}
        </button>
      </div>
      <div className="mx-cal-g" role="grid" ref={grid}>
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((x, i) => (
          <span key={i} className="mx-cal-dow" aria-hidden="true">
            {x}
          </span>
        ))}
        {days.map((d) => {
          const k = ymd(d)
          const out = d.getMonth() !== month.getMonth()
          const edge = k === lo || k === hi || (k === a && !hi)
          const mid = !!lo && !!hi && k > lo && k < hi
          const cls = [
            'mx-cal-d',
            out && 'is-out',
            edge && 'is-edge',
            mid && 'is-mid',
            hi && k === lo && lo !== hi && 'is-lo',
            hi && k === hi && lo !== hi && 'is-hi',
            k === t0 && 'is-today',
          ]
            .filter(Boolean)
            .join(' ')
          return (
            <button
              key={k}
              className={cls}
              type="button"
              data-day={k}
              tabIndex={k === focusDay ? 0 : -1}
              aria-label={d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
              aria-pressed={edge}
              onMouseEnter={() => a && !b && setHover(k)}
              onClick={() => click(k)}
              onKeyDown={(e) => keys(e, k)}
            >
              <span>{d.getDate()}</span>
            </button>
          )
        })}
      </div>
      <div className="mx-cal-f">
        <span className="mx-cal-say" aria-live="polite">
          {rangeHint(a, b)}
        </span>
        <button className="mx-fclear" type="button" onClick={onBack}>
          Back
        </button>
        <button
          className="pb-btn pb-btn--primary mx-cal-ok"
          type="button"
          disabled={!(a && b)}
          onClick={() => {
            if (!a || !b) return
            const [x, y] = a < b ? [a, b] : [b, a]
            onApply(x, y)
          }}
        >
          Apply
        </button>
      </div>
    </div>
  )
}
