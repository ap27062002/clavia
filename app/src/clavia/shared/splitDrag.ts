// The line between a page and the pane on its right, dragged to resize the pane: the chat's
// canvas (canvas.set-width) and a request's document pane share it. The line follows the
// pointer while the drag lasts, written straight onto the element by the caller so nothing is
// rebuilt on every move; the width is kept only when the pointer is let go, worked out the same
// way as every step so the line does not jump.

/** A request's document pane is never narrower than this. (The chat's canvas was held at the same 380 until
 *  LB-2135 gave it shares instead: CANVAS_MIN, CANVAS_MAX.) */
export const PANE_MIN = 380
/** Beside a request's document pane, the page on the left always keeps at least this much of the host's width. */
export const PAGE_MIN = 360
/** The width of the chat's split line, a grid column of its own between the conversation and the canvas. */
export const SPLIT_W = 7
/** Beside a chat, the canvas never takes less than half of the room the two share: 50/50 at its narrowest
 *  (canvas.set-width.r.neither-side-may-be-squeezed-away, Atlas LB-2135). */
export const CANVAS_MIN = 0.5
/** Beside a chat, the canvas never takes more than 70% of that room, the chat keeping 30%: 30/70 at its widest. */
export const CANVAS_MAX = 0.7

/**
 * The pane's width for a pointer at `x`, held at both limits: the pane at least PANE_MIN, the
 * page left with at least PAGE_MIN of `hostWidth`. `right` is the host's right edge.
 */
export function clampPaneWidth(x: number, right: number, hostWidth: number): number {
  return Math.max(PANE_MIN, Math.min(right - x, hostWidth - PAGE_MIN))
}

/**
 * A canvas width `w` held between half and 70% of `room`, the width the conversation and the canvas share
 * (the main area beside the rail, less the split line): the chat 50% to 30%, the canvas 50% to 70%. The one
 * clamp both the drag and the keyboard use, so neither can take a side past its limit.
 */
export function holdCanvasWidth(w: number, room: number): number {
  return Math.min(room * CANVAS_MAX, Math.max(room * CANVAS_MIN, w))
}

/**
 * The chat's canvas width for a pointer at `x`, held between half and 70% of `room`, the width the conversation
 * and the canvas share (the main area beside the rail, less the split line): the chat 50% to 30%, the canvas
 * 50% to 70%, on every window wide enough to show both.
 */
export function clampCanvasWidth(x: number, right: number, room: number): number {
  return holdCanvasWidth(right - x, room)
}

/** How far one arrow press moves the chat's line. The book leaves the step size to the builder
 *  (canvas.set-width.r.the-keyboard-moves-the-line names none); this is the prototype's own 24px. */
export const KEY_STEP = 24

/**
 * The canvas width a key press takes the line to (canvas.set-width.r.the-keyboard-moves-the-line): an arrow
 * moves it one step the way it points, Home and End take it to that end's limit — Home the left end with the
 * canvas at its widest, End the right end with it at its narrowest. `w` is the canvas's width now and `room`
 * the width it shares with the conversation; every result is held by the same holdCanvasWidth a drag uses, so
 * no key takes either side past its limit. Null for a key that moves nothing.
 */
export function keyCanvasWidth(w: number, key: string, room: number): number | null {
  const step = key === 'ArrowLeft' ? KEY_STEP : key === 'ArrowRight' ? -KEY_STEP : 0
  const target = step ? w + step : key === 'Home' ? room : key === 'End' ? 0 : null
  return target === null ? null : holdCanvasWidth(target, room)
}

/**
 * The `--artifact-w` value for a canvas dragged to `w` pixels: the width held inside the CSS's own 50%-70% shares
 * (`--artifact-min`, `--artifact-max` on `.main`), so a later window resize, a rail fold or Comments opening keeps it
 * there. Both the drag (ArtifactPanel) and the kept width (Shell) write this one string, so a drag that ends on the
 * width already kept, which re-renders nothing, still leaves the shares in place (LB-2135).
 */
export function canvasWidthStyle(w: number): string {
  return `clamp(var(--artifact-min), ${w}px, var(--artifact-max))`
}

/**
 * Starts a drag of the line from its pointerdown. `host` is the element the two sides share; it
 * carries `data-dragging="true"` while the drag lasts. `move` gets each width as the pointer
 * moves, `end` the width it ended at. Letting go anywhere on the screen ends it; a drag the
 * browser cancels (a touch or pen taken over by a scroll) ends it the same way. `gutter` is the
 * width the line itself takes out of the host when it is a column of its own (the chat's canvas,
 * SPLIT_W), so the page still keeps PAGE_MIN beside it (LB-1410); a line drawn over the page's
 * edge leaves it 0. `trail` is the width of a column right of the pane (the chat's Comments): the pane is measured
 * from that column's left edge, and the column is taken out of the room too. `clamp` holds each width at the
 * limits; it defaults to clampPaneWidth's pixel floors, and the chat's canvas passes clampCanvasWidth's shares
 * instead.
 */
export function dragSplit(
  e: React.PointerEvent<HTMLElement>,
  host: HTMLElement,
  on: {
    move: (w: number) => void
    end: (w: number, hostWidth: number) => void
    gutter?: number
    trail?: number
    clamp?: (x: number, right: number, room: number) => number
  },
): void {
  if (e.button !== 0) return
  e.preventDefault()
  host.dataset.dragging = 'true'
  const trail = on.trail ?? 0
  const right = host.getBoundingClientRect().right - trail
  const room = () => host.clientWidth - (on.gutter ?? 0) - trail
  const held = on.clamp ?? clampPaneWidth
  // the width the drag is at; a cancelled drag ends on it, since a cancel's own clientX can be 0
  let last = held(e.clientX, right, room())
  const move = (ev: PointerEvent) => {
    last = held(ev.clientX, right, room())
    on.move(last)
  }
  const up = (ev: PointerEvent) => {
    delete host.dataset.dragging
    on.end(ev.type === 'pointercancel' ? last : held(ev.clientX, right, room()), host.clientWidth)
    removeEventListener('pointermove', move)
    removeEventListener('pointerup', up)
    removeEventListener('pointercancel', up)
  }
  addEventListener('pointermove', move)
  addEventListener('pointerup', up)
  addEventListener('pointercancel', up)
}
