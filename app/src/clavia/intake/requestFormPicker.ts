// Where the template picker on the request form opens (LB-566). It is fixed to the window, so
// nothing can scroll to a part of it that falls off the bottom.

const GAP = 6
/** The room kept under the picker for it to count as fitting below. */
const ROOM = 16
const EDGE = 12

/**
 * Under its control when it fits, above when it does not, and never past the top of the window.
 * The picker's own max-height (70vh at most) keeps it on screen once it is at the top edge.
 */
export function pickerTop(anchor: { top: number; bottom: number }, height: number, viewport: number): number {
  if (viewport - anchor.bottom > height + ROOM) return anchor.bottom + GAP
  return Math.max(EDGE, anchor.top - height - GAP)
}
