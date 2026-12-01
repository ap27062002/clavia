// Where the composer goes under a copilot chat: the dock's padding that puts its content box
// exactly over the copilot's message column (CopilotDock).

type Box = Pick<DOMRect, 'left' | 'right' | 'width'>

/**
 * The dock's left and right padding, and the composer's width, that line it up with `column`.
 * Unrounded, so a column at a half pixel keeps its width. Null when there is nothing to line up
 * with: a column not laid out (a hidden chat) or one that does not sit inside the dock's width.
 */
export function dockInsets(dock: Box, column: Box): { l: number; r: number; w: number } | null {
  if (dock.width <= 0 || column.width <= 0) return null
  const l = column.left - dock.left
  const r = dock.right - column.right
  if (l < 0 || r < 0) return null
  return { l, r, w: column.width }
}

/**
 * How far sideways a computed `transform` moves a box: the x of a plain move (`matrix(1, 0, 0,
 * 1, x, y)` or its 3d form), 0 for none or for a transform that also scales, skews or turns.
 */
export function translateX(transform: string): number {
  const m = /^matrix(3d)?\(([^)]*)\)$/.exec(transform.trim())
  if (!m) return 0
  const v = m[2].split(',').map(Number)
  const [a, b, c, d] = m[1] ? [v[0], v[1], v[4], v[5]] : v
  if (a !== 1 || b !== 0 || c !== 0 || d !== 1) return 0
  const x = m[1] ? v[12] : v[4]
  return Number.isFinite(x) ? x : 0
}

/**
 * The column's box where its layout puts it, without the moves its own and its parents'
 * transforms add below `within` (the element that holds both it and the dock). The copilot slides
 * a sent message into place with a transform (its row's `layout="position"`): measured mid-slide,
 * the column read up to the slide's offset to the right, and the docked box stayed that far off
 * the column after the slide ended (LB-1562).
 */
export function layoutBox(column: Element, within: Element): Box {
  const r = column.getBoundingClientRect()
  let dx = 0
  for (let a: Element | null = column; a && a !== within && !a.contains(within); a = a.parentElement) {
    dx += translateX(getComputedStyle(a).transform)
  }
  return { left: r.left - dx, right: r.right - dx, width: r.width }
}
