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

/** How many years one page of the year view shows. 12 so it tiles the same 3x4 grid the
 *  months do, rather than needing a second layout. */
export const YEAR_PAGE = 12

/**
 * The block of years one page of the year view shows, containing `year`.
 *
 * ALIGNED TO MULTIPLES OF 12, not centred on `year`. A centred window would mean the same
 * year sits in a different place depending on where you came from, and paging back then
 * forward would not return you to the block you started on.
 */
export function yearPage(year: number): number[] {
  const start = Math.floor(year / YEAR_PAGE) * YEAR_PAGE
  return Array.from({ length: YEAR_PAGE }, (_, i) => start + i)
}

/** Month names for the month view, short enough for a 3-wide grid. */
export const MONTHS_SHORT = Array.from({ length: 12 }, (_, m) =>
  new Date(2000, m, 1).toLocaleDateString('en-GB', { month: 'short' }),
)

/** Same calendar day, ignoring the time of day — what "selected" and "today" compare on. */
export const sameDay = (a: Date | undefined, b: Date | undefined) =>
  !!a && !!b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()

const MONTH_YEAR = (d: Date) => d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })

const CHEV = (dir: 'l' | 'r') => (
  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d={dir === 'l' ? 'M10 3.5 5.5 8l4.5 4.5' : 'M6 3.5 10.5 8 6 12.5'} />
  </svg>
)

export type CalendarView = 'day' | 'month' | 'year'

/**
 * THE THREE VIEWS, shared. Every calendar in the app (this picker, and Repository's
 * custom-range calendar, LB-886) pages and zooms the same way, so the state and the stepper
 * live here once: the header label is the way up (day → month → year), and picking in the
 * month or year view narrows back down — the behaviour every operating-system date picker
 * has trained people to expect.
 */
export function useCalendarView(open: Date) {
  const [shown, setShown] = useState(() => new Date(open.getFullYear(), open.getMonth(), 1))
  // THREE VIEWS, because paging a month at a time is not navigation. Reaching a date two
  // years out took 24 presses; the month and year views make it three.
  const [view, setView] = useState<CalendarView>('day')
  const years = useMemo(() => yearPage(shown.getFullYear()), [shown])
  // One stepper for all three views: a month, a year, or a page of years.
  const step = (by: number) =>
    setShown((m) =>
      view === 'day'
        ? new Date(m.getFullYear(), m.getMonth() + by, 1)
        : view === 'month'
          ? new Date(m.getFullYear() + by, m.getMonth(), 1)
          : new Date(m.getFullYear() + by * YEAR_PAGE, m.getMonth(), 1),
    )
  return { shown, setShown, view, setView, years, step }
}

type CalendarNav = ReturnType<typeof useCalendarView>

/** The header: previous, the zoom-out label, next. */
export function CalendarHead({ nav }: { nav: CalendarNav }) {
  const { shown, view, setView, years, step } = nav
  const heading =
    view === 'day' ? MONTH_YEAR(shown) : view === 'month' ? String(shown.getFullYear()) : `${years[0]}–${years[years.length - 1]}`
  const stepLabel = view === 'day' ? 'month' : view === 'month' ? 'year' : 'years'
  return (
    <div className="cv-cal-head">
      <button className="cv-cal-nav" type="button" aria-label={`Previous ${stepLabel}`} onClick={() => step(-1)}>
        {CHEV('l')}
      </button>
      {/* THE WAY UP. A plain label here is what forced the month-at-a-time paging; as a
          button it zooms out one level, and the year view is where a jump of years is one
          press. Disabled at the top so it is not a button that does nothing. */}
      <button
        className="cv-cal-m"
        type="button"
        disabled={view === 'year'}
        aria-label={view === 'year' ? heading : `${heading} — choose a ${view === 'day' ? 'month' : 'year'}`}
        onClick={() => setView(view === 'day' ? 'month' : 'year')}
      >
        {/* aria-live so a screen reader hears the heading change when the arrows are used */}
        <span aria-live="polite">{heading}</span>
      </button>
      <button className="cv-cal-nav" type="button" aria-label={`Next ${stepLabel}`} onClick={() => step(1)}>
        {CHEV('r')}
      </button>
    </div>
  )
}

/** The weekday row above a day grid. */
export const CalendarWeekdays = () => (
  <div className="cv-cal-wk" aria-hidden="true">
    {WEEKDAYS.map((w) => (
      <span key={w}>{w}</span>
    ))}
  </div>
)

/**
 * The month grid (in the month view) or the year grid (in the year view); nothing in the day
 * view. `marked` rings the month or year that holds the caller's chosen day.
 */
export function CalendarZoomGrid({ nav, marked }: { nav: CalendarNav; marked?: Date }) {
  const { shown, setShown, view, setView, years } = nav
  if (view === 'month')
    return (
      <div className="cv-cal-mg" role="grid">
        {MONTHS_SHORT.map((label, m) => (
          <button
            key={label}
            className={`cv-cal-d cv-cal-c${m === shown.getMonth() ? ' is-on' : ''}${marked && marked.getFullYear() === shown.getFullYear() && marked.getMonth() === m ? ' is-today' : ''}`}
            type="button"
            role="gridcell"
            aria-label={`${label} ${shown.getFullYear()}`}
            // NARROWS, never picks. Choosing a month here is still choosing a month, not a
            // date — the day grid is where a date is chosen, so this only steps back down.
            onClick={() => {
              setShown(new Date(shown.getFullYear(), m, 1))
              setView('day')
            }}
          >
            {label}
          </button>
        ))}
      </div>
    )
  if (view === 'year')
    return (
      <div className="cv-cal-mg" role="grid">
        {years.map((y) => (
          <button
            key={y}
            className={`cv-cal-d cv-cal-c${y === shown.getFullYear() ? ' is-on' : ''}${marked?.getFullYear() === y ? ' is-today' : ''}`}
            type="button"
            role="gridcell"
            aria-label={String(y)}
            onClick={() => {
              setShown(new Date(y, shown.getMonth(), 1))
              setView('month')
            }}
          >
            {y}
          </button>
        ))}
      </div>
    )
  return null
}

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
  onClear,
  validate,
}: {
  anchor: HTMLElement
  /** the day currently chosen, if any */
  value?: Date
  onPick: (day: Date) => void
  onClose: () => void
  /** when given (and a value is chosen), a "Clear" link sits beside "Today" (e.g. Repository's
   * End date: legal-repository-document.set-end-date.r.clear-empties-the-end-date) */
  onClear?: () => void
  /** OPT-IN (e.g. Repository's End date, LB-877): given the day a person just clicked (or
   * "Today"), return an error to show in place of picking it, or nothing to let the pick
   * through as before. Every other caller (Intake's `useDatePicker`) passes none, so it keeps
   * picking on the first click exactly as it always has. */
  validate?: (day: Date) => string | undefined
}) {
  const today = new Date()
  // open on the chosen month, or on this one when nothing is chosen yet
  const nav = useCalendarView(value ?? today)
  const { shown, view } = nav
  // the message from `validate`, for the day most recently clicked — cleared on a good pick,
  // and on Clear, so it never outlives the value it complained about
  const [err, setErr] = useState<string>()
  const days = useMemo(() => monthGrid(shown.getFullYear(), shown.getMonth()), [shown])

  const choose = (d: Date) => {
    const msg = validate?.(d)
    if (msg) {
      // refused in place: the calendar stays open on this day, nothing is sent
      // (legal-repository-document.set-end-date.r.refuses-a-day-before-the-signed-date)
      setErr(msg)
      return
    }
    setErr(undefined)
    onPick(d)
    onClose()
  }

  return (
    <Popover anchor={anchor} onClose={onClose} className="cv-cal" label="Choose a date">
      <CalendarHead nav={nav} />

      {view === 'day' && (
        <>
          <CalendarWeekdays />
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
        </>
      )}

      <CalendarZoomGrid nav={nav} marked={value} />

      {/* role="alert" so a screen reader announces it the moment the refused click sets it,
          with no need to move focus onto it */}
      {err && (
        <div className="cv-cal-err" role="alert">
          {err}
        </div>
      )}

      <div className="cv-cal-foot">
        <button className="mx-link" type="button" onClick={() => choose(new Date())}>
          Today
        </button>
        {onClear && value && (
          <button
            className="mx-link"
            type="button"
            onClick={() => {
              setErr(undefined)
              onClear()
              onClose()
            }}
          >
            Clear
          </button>
        )}
      </div>
    </Popover>
  )
}
