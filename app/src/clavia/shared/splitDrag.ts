// The line between a page and the pane on its right, dragged to resize the pane: the chat's
// canvas (canvas.set-width) and a request's document pane share it. The line follows the
// pointer while the drag lasts, written straight onto the element by the caller so nothing is
// rebuilt on every move; the width is kept only when the pointer is let go, worked out the same
// way as every step so the line does not jump.

/** The pane on the right is never narrower than this (canvas.set-width.r.neither-side-may-be-squeezed-away). */
export const PANE_MIN = 380
/** The page on the left always keeps at least this much of the host's width. */
export const PAGE_MIN = 360

/**
 * The pane's width for a pointer at `x`, held at both limits: the pane at least PANE_MIN, the
 * page left with at least PAGE_MIN of `hostWidth`. `right` is the host's right edge.
 */
export function clampPaneWidth(x: number, right: number, hostWidth: number): number {
  return Math.max(PANE_MIN, Math.min(right - x, hostWidth - PAGE_MIN))
}

/**
 * Starts a drag of the line from its pointerdown. `host` is the element the two sides share; it
 * carries `data-dragging="true"` while the drag lasts. `move` gets each width as the pointer
 * moves, `end` the width it ended at. Letting go anywhere on the screen ends it; a drag the
 * browser cancels (a touch or pen taken over by a scroll) ends it the same way.
 */
export function dragSplit(
  e: React.PointerEvent<HTMLElement>,
  host: HTMLElement,
  on: { move: (w: number) => void; end: (w: number, hostWidth: number) => void },
): void {
  if (e.button !== 0) return
  e.preventDefault()
  host.dataset.dragging = 'true'
  const right = host.getBoundingClientRect().right
  // the width the drag is at; a cancelled drag ends on it, since a cancel's own clientX can be 0
  let last = clampPaneWidth(e.clientX, right, host.clientWidth)
  const move = (ev: PointerEvent) => {
    last = clampPaneWidth(ev.clientX, right, host.clientWidth)
    on.move(last)
  }
  const up = (ev: PointerEvent) => {
    delete host.dataset.dragging
    on.end(ev.type === 'pointercancel' ? last : clampPaneWidth(ev.clientX, right, host.clientWidth), host.clientWidth)
    removeEventListener('pointermove', move)
    removeEventListener('pointerup', up)
    removeEventListener('pointercancel', up)
  }
  addEventListener('pointermove', move)
  addEventListener('pointerup', up)
  addEventListener('pointercancel', up)
}
