import { useEffect, useMemo, useRef, useState } from "react"

import { Button } from "@/components/ui/button"
import { CalendarHead, CalendarWeekdays, CalendarZoomGrid, dayCellClass, monthGrid, sameDay, useCalendarView } from "@/components/ui/calendar"
import { Popover, PopoverAnchor, PopoverContent } from "@/components/ui/popover"
import { onPressInFrame } from "@/lib/menuOutside"

type DatePickerProps = {
  /** The element the calendar opens under. The page keeps the open or closed state. */
  anchor: HTMLElement
  /** the day currently chosen, if any */
  value?: Date
  /** Gets a Date at local midnight. What time of day it means is the caller's business. */
  onPick: (day: Date) => void
  onClose: () => void
  /** When given (and a value is chosen), a "Clear" link sits beside "Today". */
  onClear?: () => void
  /**
   * Opt-in (Repository's End date, LB-877): given the day just clicked (or "Today"), return an
   * error to show in place of picking it, or nothing to let the pick through. The calendar stays
   * open on a refused day and nothing is sent.
   */
  validate?: (day: Date) => string | undefined
}

// how long to keep trying to give focus back to a button the page has turned off while it saves
const REFOCUS_TRIES = 20
const REFOCUS_EVERY_MS = 50

/**
 * Focuses `el`, or, if the page has it turned off for a moment (saving the date just picked),
 * as soon as it is back on. Stops if the person has moved focus somewhere else meanwhile (focus
 * left on this calendar, which is closing, does not count), or the element has left the page.
 */
function focusWhenReady(el: HTMLElement, calendar: HTMLElement | null, triesLeft = REFOCUS_TRIES) {
  if (!el.isConnected) return
  const now = document.activeElement
  const movedOn = now && now !== el && now !== document.body && now.isConnected && !calendar?.contains(now)
  if (movedOn) return
  el.focus()
  if (document.activeElement === el || triesLeft === 0) return
  setTimeout(() => focusWhenReady(el, calendar, triesLeft - 1), REFOCUS_EVERY_MS)
}

/** A calendar that opens under `anchor`. Day, month and year views; Tab moves between its buttons. */
export function DatePicker({ anchor, value, onPick, onClose, onClear, validate }: DatePickerProps) {
  const today = new Date()
  // open on the chosen month, or on this one when nothing is chosen yet
  const nav = useCalendarView(value ?? today)
  const { shown, view } = nav
  // the message from `validate` for the day most recently clicked; cleared on a good pick and on Clear
  const [err, setErr] = useState<string>()
  const days = useMemo(() => monthGrid(shown.getFullYear(), shown.getMonth()), [shown])

  const choose = (d: Date) => {
    const msg = validate?.(d)
    if (msg) {
      // refused in place (legal-repository-document.set-end-date.r.refuses-a-day-before-the-signed-date)
      setErr(msg)
      return
    }
    setErr(undefined)
    onPick(d)
    onClose()
  }

  const closedByOutsidePress = useRef(false)
  const content = useRef<HTMLDivElement>(null)
  const close = useRef(onClose)
  close.current = onClose

  // A press in the Word preview (an iframe) is never heard by the page, so it is read from the
  // window losing focus to the frame (LB-901), and closes the calendar like any outside press.
  useEffect(
    () =>
      onPressInFrame(
        () => {
          closedByOutsidePress.current = true
          close.current()
        },
        (frame) => content.current?.contains(frame) ?? false,
      ),
    [],
  )

  // the anchor is the page's own button: say it opened something, for as long as it is open
  useEffect(() => {
    anchor.setAttribute("aria-expanded", "true")
    return () => anchor.setAttribute("aria-expanded", "false")
  }, [anchor])

  return (
    <Popover open onOpenChange={(open) => !open && onClose()}>
      <PopoverAnchor virtualRef={{ current: anchor }} />
      <PopoverContent
        ref={content}
        align="start"
        aria-label="Choose a date"
        data-calendar=""
        className="z-[var(--cv-z-menu)] w-[268px] max-w-[calc(100vw-16px)] gap-0 rounded-xl border border-[var(--cv-line)] bg-[var(--cv-surface)] p-2.5 text-[var(--cv-text)] shadow-[var(--cv-shadow-md)] ring-0"
        // the button that opened the calendar toggles it, so a press on it must not also close it here
        onInteractOutside={(e) => {
          if (anchor.contains(e.target as Node)) e.preventDefault()
          else closedByOutsidePress.current = true
        }}
        // React sends a portal's events up to the components around the anchor. A calendar often
        // sits in a clickable row or cell, so its clicks and keys must stop here.
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.stopPropagation()}
        // After Escape or a pick, focus goes back to the button that opened it, not to the page.
        // After a press elsewhere, it stays where that press put it.
        onCloseAutoFocus={(e) => {
          e.preventDefault()
          if (!closedByOutsidePress.current) focusWhenReady(anchor, content.current)
        }}
      >
        <CalendarHead nav={nav} />

        {view === "day" && (
          <>
            <CalendarWeekdays />
            <div role="grid" className="grid grid-cols-7 gap-px">
              {days.map(({ date, inMonth }) => {
                const picked = sameDay(date, value)
                return (
                  <button
                    key={date.toISOString()}
                    type="button"
                    role="gridcell"
                    data-calendar-day=""
                    data-outside={inMonth ? undefined : ""}
                    aria-selected={picked}
                    aria-label={date.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
                    onClick={() => choose(date)}
                    className={dayCellClass({ inMonth, isToday: sameDay(date, today), isOn: picked })}
                  >
                    {date.getDate()}
                  </button>
                )
              })}
            </div>
          </>
        )}

        <CalendarZoomGrid nav={nav} marked={value} />

        {/* role="alert": a screen reader hears it the moment a refused click sets it */}
        {err && (
          <div role="alert" data-calendar-error="" className="px-1 pt-2 text-[length:var(--cv-font-size-sm)] text-[var(--cv-danger)]">
            {err}
          </div>
        )}

        <div data-calendar-foot="" className="flex justify-end gap-3.5 pt-2">
          <Button variant="link" size="xs" onClick={() => choose(new Date())}>
            Today
          </Button>
          {onClear && value && (
            <Button
              variant="link"
              size="xs"
              onClick={() => {
                setErr(undefined)
                onClear()
                onClose()
              }}
            >
              Clear
            </Button>
          )}
        </div>
      </PopoverContent>
    </Popover>
  )
}
