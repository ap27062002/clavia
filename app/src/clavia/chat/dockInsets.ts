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
