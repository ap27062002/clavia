// Whether a press landed outside an open menu: not on the menu, its cascade, or the control
// that opened it (that one toggles the menu itself). PopMenu closes on such a press.

export function isOutsideMenu(target: Node | null, inside: ReadonlyArray<Node | null | undefined>): boolean {
  if (!target) return false
  return !inside.some((box) => !!box && box.contains(target))
}
