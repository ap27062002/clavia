// A date picker of our own (replacing `showPicker()`).
//
// WHY NOT THE NATIVE ONE. `<input type="date">` + `showPicker()` was two steps away from
// working here. The calendar it opens is the browser's: it takes none of Clavia's type,
// colour or spacing, it cannot show "today" the way the rest of the app marks things, and
// `showPicker()` is click-gated in some browsers, so a keyboard user pressing Enter on the
// value could get nothing at all. It also renders differently on every platform, which is
// the opposite of the point of porting a design.
//
// This one is built on `Popover`, the same anchored surface the menus use, so it closes on
// Escape and on an outside click exactly as they do and needs none of that logic again.
//
// THE MONTH GRID IS PURE AND TESTED (`monthGrid`). Calendar arithmetic is where date code
// goes wrong — a month that starts on a Sunday, a leap February, a six-row month — and all
// of that is decided without a component in the way.
import { useMemo, useState } from 'react'
import { Popover } from '@/clavia/shared/Menus'

/** Monday-first, as en-GB reads it — the locale every other date in this app is formatted in. */
export const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'] as const

export interface GridDay {
  /** the date itself, at local midnight */
  date: Date
  /** false for the leading and trailing days that belong to the neighbouring months */
  inMonth: boolean
}

/**
 * The six-week grid a month is drawn on, Monday first.
 *
 * ALWAYS 42 DAYS, never a ragged last row: a grid that changes height as you page through
 * months makes the popover jump under the cursor, and the next month's button moves out from
 * under the pointer mid-click.
 *
 * Leading and trailing days are real dates from the neighbouring months rather than blanks,
 * so clicking one picks that day instead of doing nothing — which is what a person expects
 * when they can see it.
 */
export function monthGrid(year: number, month: number): GridDay[] {
  const first = new Date(year, month, 1)
  // `getDay()` is Sunday-first (0=Sun); this app reads Monday-first, so Sunday becomes 6
  const lead = (first.getDay() + 6) % 7
  const start = new Date(year, month, 1 - lead)
  return Array.from({ length: 42 }, (_, i) => {
    const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i)
    return { date, inMonth: date.getMonth() === month }
  })
}

/** Same calendar day, ignoring the time of day — what "selected" and "today" compare on. */
export const sameDay = (a: Date | undefined, b: Date | undefined) =>
  !!a && !!b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()

const MONTH_YEAR = (d: Date) => d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })

const CHEV = (dir: 'l' | 'r') => (
  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d={dir === 'l' ? 'M10 3.5 5.5 8l4.5 4.5' : 'M6 3.5 10.5 8 6 12.5'} />
  </svg>
)

/**
 * The calendar itself.
 *
 * `onPick` is handed a Date at LOCAL MIDNIGHT. What time of day a picked date means is the
 * caller's business, not the calendar's — the request's due date lands on 17:00 because that
 * is the workspace's cutoff, which has nothing to do with choosing a square on a grid.
 */
export function DatePicker({
  anchor,
  value,
  onPick,
  onClose,
}: {
  anchor: HTMLElement
  /** the day currently chosen, if any */
  value?: Date
  onPick: (day: Date) => void
  onClose: () => void
}) {
  const today = new Date()
  // open on the chosen month, or on this one when nothing is chosen yet
  const [shown, setShown] = useState(() => new Date((value ?? today).getFullYear(), (value ?? today).getMonth(), 1))
  const days = useMemo(() => monthGrid(shown.getFullYear(), shown.getMonth()), [shown])
  const step = (by: number) => setShown((m) => new Date(m.getFullYear(), m.getMonth() + by, 1))

  const choose = (d: Date) => {
    onPick(d)
    onClose()
  }

  return (
    <Popover anchor={anchor} onClose={onClose} className="cv-cal" label="Choose a date">
      <div className="cv-cal-head">
        <button className="cv-cal-nav" type="button" aria-label="Previous month" onClick={() => step(-1)}>
          {CHEV('l')}
        </button>
        {/* aria-live so a screen reader hears the month change when the arrows are used */}
        <span className="cv-cal-m" aria-live="polite">
          {MONTH_YEAR(shown)}
        </span>
        <button className="cv-cal-nav" type="button" aria-label="Next month" onClick={() => step(1)}>
          {CHEV('r')}
        </button>
      </div>
      <div className="cv-cal-wk" aria-hidden="true">
        {WEEKDAYS.map((w) => (
          <span key={w}>{w}</span>
        ))}
      </div>
      <div className="cv-cal-grid" role="grid">
        {days.map(({ date, inMonth }) => {
          const picked = sameDay(date, value)
          return (
            <button
              key={date.toISOString()}
              className={`cv-cal-d${inMonth ? '' : ' is-out'}${picked ? ' is-on' : ''}${sameDay(date, today) ? ' is-today' : ''}`}
              type="button"
              role="gridcell"
              aria-selected={picked}
              // the full date, because "14" alone tells a screen reader nothing
              aria-label={date.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
              onClick={() => choose(date)}
            >
              {date.getDate()}
            </button>
          )
        })}
      </div>
      <div className="cv-cal-foot">
        <button className="mx-link" type="button" onClick={() => choose(new Date())}>
          Today
        </button>
      </div>
    </Popover>
  )
}
