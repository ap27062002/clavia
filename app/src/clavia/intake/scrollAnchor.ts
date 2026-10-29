// Keep a reader on the same row when a list they are reading grows (LB-107).
//
// "Show earlier activity" on a request asks for a bigger page of the thread. Rows can land
// above or below what the person is reading, and a row posted meanwhile can land too, so the
// change in the scroll box's height says nothing reliable about where the reader's row went.
// The anchor is the ROW instead: before the read, note the first row that is still on screen
// and how far below the top of the scroll box it sits; once the new rows are drawn, move the
// scroll box by however far that same row moved. A row that has gone (it cannot, today, but
// a list that drops rows would) leaves the scroll where it is rather than guessing.
//
// The arithmetic is kept apart from the DOM so it can be tested without a layout engine.

/** One row's place, in the same coordinates as the scroll box's top. */
export interface RowBox {
  key: string
  top: number
  bottom: number
}

/** The row the reader is on, and how far below the scroll box's top edge it sits. */
export interface ScrollAnchor {
  key: string
  offset: number
}

/**
 * The first row whose bottom is below the top edge of the view: the row the reader is on.
 * A row cut through by the top edge counts — its bottom part is what they are reading.
 * Null when no row is on screen.
 */
export function pickAnchor(rows: RowBox[], viewTop: number): ScrollAnchor | null {
  for (const r of rows) {
    if (r.bottom > viewTop) return { key: r.key, offset: r.top - viewTop }
  }
  return null
}

/**
 * Where the scroll box must sit for the anchored row to be back where it was:
 * the row moved by `offsetNow - anchor.offset`, so the scroll moves by the same amount.
 * Never negative — a scroll box cannot sit above its own top.
 */
export function anchoredScrollTop(scrollTop: number, anchor: ScrollAnchor, offsetNow: number): number {
  return Math.max(0, scrollTop + (offsetNow - anchor.offset))
}

/** The attribute each anchorable row carries, holding its row id. */
export const ANCHOR_ATTR = 'data-anchor'

const rowsIn = (box: HTMLElement) => Array.from(box.querySelectorAll<HTMLElement>(`[${ANCHOR_ATTR}]`))

/** Notes the row the reader is on inside `box`. Null when no row is on screen. */
export function captureAnchor(box: HTMLElement | null): ScrollAnchor | null {
  if (!box) return null
  const viewTop = box.getBoundingClientRect().top
  return pickAnchor(
    rowsIn(box).map((el) => {
      const r = el.getBoundingClientRect()
      return { key: el.getAttribute(ANCHOR_ATTR) ?? '', top: r.top, bottom: r.bottom }
    }),
    viewTop,
  )
}

/** Moves `box` so the anchored row sits where it did. Does nothing when that row is gone. */
export function restoreAnchor(box: HTMLElement | null, anchor: ScrollAnchor | null): void {
  if (!box || !anchor) return
  const el = rowsIn(box).find((x) => x.getAttribute(ANCHOR_ATTR) === anchor.key)
  if (!el) return
  const offsetNow = el.getBoundingClientRect().top - box.getBoundingClientRect().top
  box.scrollTop = anchoredScrollTop(box.scrollTop, anchor, offsetNow)
}
