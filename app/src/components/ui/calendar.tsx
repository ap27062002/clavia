import { useMemo, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

/** Monday-first, as en-GB reads it. */
export const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"] as const

export interface GridDay {
  /** the date itself, at local midnight */
  date: Date
  /** false for the leading and trailing days that belong to the neighbouring months */
  inMonth: boolean
}

/**
 * The six-week grid a month is drawn on, Monday first.
 *
 * Always 42 days, so the popover keeps its height as you page through months. Leading and
 * trailing days are real dates from the neighbouring months, so clicking one picks that day.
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

/** How many years one page of the year view shows. 12 tiles the same 3x4 grid the months use. */
export const YEAR_PAGE = 12

/** The block of years one page shows, aligned to multiples of 12 so paging back and forth returns to the same block. */
export function yearPage(year: number): number[] {
  const start = Math.floor(year / YEAR_PAGE) * YEAR_PAGE
  return Array.from({ length: YEAR_PAGE }, (_, i) => start + i)
}

export const MONTHS_SHORT = Array.from({ length: 12 }, (_, m) =>
  new Date(2000, m, 1).toLocaleDateString("en-GB", { month: "short" }),
)

/** Same calendar day, ignoring the time of day. */
export const sameDay = (a: Date | undefined, b: Date | undefined) =>
  !!a && !!b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()

const MONTH_YEAR = (d: Date) => d.toLocaleDateString("en-GB", { month: "long", year: "numeric" })

/** One cell of a calendar grid: a day, a month or a year. */
const cell =
  "grid place-items-center rounded-lg border-0 bg-transparent font-[inherit] text-[length:var(--cv-font-size-sm)] text-[var(--cv-text)] cursor-pointer transition-colors hover:bg-[var(--cv-hover)] focus-visible:bg-[var(--cv-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cv-focus-ring)]"
const cellOn =
  "bg-[var(--cv-text)] text-[var(--cv-surface)] font-semibold hover:bg-[var(--cv-text)] focus-visible:bg-[var(--cv-text)]"
const cellNow = "shadow-[inset_0_0_0_1px_var(--cv-line-strong)]"

/** The look of a day in a day grid. Every calendar uses it, so their days look the same. */
export function dayCellClass({ inMonth, isToday, isOn }: { inMonth: boolean; isToday: boolean; isOn: boolean }) {
  return cn(cell, "h-8", !inMonth && "text-[var(--cv-text-soft)]", isToday && cellNow, isOn && cellOn)
}

export type CalendarView = "day" | "month" | "year"

/**
 * The three views, shared by every calendar in the app (the date picker, and Repository's
 * custom-range calendar, LB-886): the heading is the way up (day, month, year), and picking in
 * the month or year view narrows back down.
 */
export function useCalendarView(open: Date) {
  const [shown, setShown] = useState(() => new Date(open.getFullYear(), open.getMonth(), 1))
  const [view, setView] = useState<CalendarView>("day")
  const years = useMemo(() => yearPage(shown.getFullYear()), [shown])
  // one stepper for all three views: a month, a year, or a page of years
  const step = (by: number) =>
    setShown((m) =>
      view === "day"
        ? new Date(m.getFullYear(), m.getMonth() + by, 1)
        : view === "month"
          ? new Date(m.getFullYear() + by, m.getMonth(), 1)
          : new Date(m.getFullYear() + by * YEAR_PAGE, m.getMonth(), 1),
    )
  return { shown, setShown, view, setView, years, step }
}

type CalendarNav = ReturnType<typeof useCalendarView>

/** The header: previous, the zoom-out heading, next. */
export function CalendarHead({ nav }: { nav: CalendarNav }) {
  const { shown, view, setView, years, step } = nav
  const heading =
    view === "day" ? MONTH_YEAR(shown) : view === "month" ? String(shown.getFullYear()) : `${years[0]}–${years[years.length - 1]}`
  const stepLabel = view === "day" ? "month" : view === "month" ? "year" : "years"
  return (
    <div data-calendar-head="" className="flex items-center gap-1 px-0.5 pb-2 pt-0.5">
      <Button variant="ghost" size="icon-sm" aria-label={`Previous ${stepLabel}`} onClick={() => step(-1)}>
        <ChevronLeft />
      </Button>
      <button
        type="button"
        data-calendar-heading=""
        disabled={view === "year"}
        aria-label={view === "year" ? heading : `${heading} — choose a ${view === "day" ? "month" : "year"}`}
        onClick={() => setView(view === "day" ? "month" : "year")}
        className="flex-1 cursor-pointer rounded-lg border-0 bg-transparent px-2 py-[3px] text-center font-[inherit] text-[length:var(--cv-font-size-md)] font-semibold text-[var(--cv-text)] transition-colors hover:enabled:bg-[var(--cv-hover)] focus-visible:bg-[var(--cv-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cv-focus-ring)] disabled:cursor-default"
      >
        <span aria-live="polite">{heading}</span>
      </button>
      <Button variant="ghost" size="icon-sm" aria-label={`Next ${stepLabel}`} onClick={() => step(1)}>
        <ChevronRight />
      </Button>
    </div>
  )
}

/** The weekday row above a day grid. */
export const CalendarWeekdays = () => (
  <div aria-hidden data-calendar-weekdays="" className="grid grid-cols-7 pb-1">
    {WEEKDAYS.map((w) => (
      <span key={w} className="text-center text-[length:var(--cv-font-size-xs)] tracking-wide text-[var(--cv-text-soft)]">
        {w}
      </span>
    ))}
  </div>
)

/**
 * The month grid (in the month view) or the year grid (in the year view); nothing in the day
 * view. `marked` rings the month or year that holds the caller's chosen day. Picking here only
 * narrows the view; a date is chosen in the day grid.
 */
export function CalendarZoomGrid({ nav, marked }: { nav: CalendarNav; marked?: Date }) {
  const { shown, setShown, view, setView, years } = nav
  if (view === "month")
    return (
      <div role="grid" data-calendar-zoom="" className="grid grid-cols-3 gap-px">
        {MONTHS_SHORT.map((label, m) => (
          <button
            key={label}
            type="button"
            role="gridcell"
            aria-label={`${label} ${shown.getFullYear()}`}
            onClick={() => {
              setShown(new Date(shown.getFullYear(), m, 1))
              setView("day")
            }}
            className={cn(
              cell,
              "h-11",
              marked && marked.getFullYear() === shown.getFullYear() && marked.getMonth() === m && cellNow,
              m === shown.getMonth() && cellOn,
            )}
          >
            {label}
          </button>
        ))}
      </div>
    )
  if (view === "year")
    return (
      <div role="grid" data-calendar-zoom="" className="grid grid-cols-3 gap-px">
        {years.map((y) => (
          <button
            key={y}
            type="button"
            role="gridcell"
            aria-label={String(y)}
            onClick={() => {
              setShown(new Date(y, shown.getMonth(), 1))
              setView("month")
            }}
            className={cn(cell, "h-11", marked?.getFullYear() === y && cellNow, y === shown.getFullYear() && cellOn)}
          >
            {y}
          </button>
        ))}
      </div>
    )
  return null
}
