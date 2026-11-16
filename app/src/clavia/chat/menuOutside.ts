// Whether a press landed outside an open menu: not on the menu, its cascade, or the control
// that opened it (that one toggles the menu itself). PopMenu closes on such a press.

export function isOutsideMenu(target: Node | null, inside: ReadonlyArray<Node | null | undefined>): boolean {
  if (!target) return false
  return !inside.some((box) => !!box && box.contains(target))
}

/**
 * A press inside an iframe — the request page's Word preview (DocxView) — is never heard by the
 * page: the frame is its own document, and a scriptless sandboxed one cannot tell us either. What
 * the page does see is its window losing focus to the frame, so that is read as the outside press
 * (LB-901). Leaving the tab also blurs the window, but then the focus is not on a frame, and the
 * menu stays. A frame that still holds the focus as the menu opens (Safari's buttons take none on
 * a click) is let go of first, or a press back in it would blur nothing. A frame inside the menu
 * itself (`inside`) is not outside. Returns the unsubscribe.
 */
export function onPressInFrame(close: () => void, inside: (n: Element) => boolean = () => false, win: Window = window): () => void {
  const held = win.document.activeElement
  if (held?.tagName === 'IFRAME' && !inside(held)) (held as HTMLElement).blur()
  let t: ReturnType<typeof setTimeout> | undefined
  const blur = () => {
    // read on the next tick: the frame is not always the active element yet while `blur` runs
    clearTimeout(t)
    t = setTimeout(() => {
      const a = win.document.activeElement
      if (a?.tagName === 'IFRAME' && !inside(a)) close()
    })
  }
  win.addEventListener('blur', blur)
  return () => {
    clearTimeout(t)
    win.removeEventListener('blur', blur)
  }
}
