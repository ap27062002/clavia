// The skill library's description card follows the keyboard too (LB-840).
//
// In the "/" menu the SDK opens a skill's description card (a Joy Tooltip) on mouse hover only.
// Moving through the list with ↑/↓ moves the highlight (the row's `aria-selected`) but never opened
// the card, so a person using the keyboard never saw what a skill does. Claude's own "/" menu shows
// it for the highlighted row either way.
//
// THE HOOK-IN. Each row is `div[data-skill-id][role=option]`, and its first child is the element
// the Tooltip listens on. This watches `aria-selected`; when the highlighted row changes, it sends
// that child the `mouseover` a real hover would (React's onMouseOver), and sends the row before it
// a `mouseout` to the page (React's onMouseLeave). The card is drawn by the SDK as before, in the
// place word.css gives it. Once the real mouse moves, the card it opens is the mouse's again, so
// the one opened for the keyboard is closed.

/** A row of the skill library's "/" menu. */
export const SKILL_ROW = '[data-skill-id][role="option"]'

/** The element a row's description Tooltip listens on: the row's first child. */
function anchorOf(row: Element): Element | null {
  return row.firstElementChild
}

function send(target: Element, type: 'mouseover' | 'mouseout', relatedTarget: EventTarget | null) {
  target.dispatchEvent(new MouseEvent(type, { bubbles: true, cancelable: true, relatedTarget }))
}

/** Watches `root` for the highlighted skill row and opens its card; returns the cleanup. */
export function watchSkillTooltipKeyboard(root: Node = document.body): () => void {
  let opened: Element | null = null

  const close = () => {
    if (opened?.isConnected) send(opened, 'mouseout', document.body)
    opened = null
  }

  const sync = () => {
    const row = (root as ParentNode).querySelector?.(`${SKILL_ROW}[aria-selected="true"]`)
    const anchor = row ? anchorOf(row) : null
    if (anchor === opened) return
    close()
    if (!anchor) return
    send(anchor, 'mouseover', document.body)
    opened = anchor
  }

  const observer = new MutationObserver(sync)
  observer.observe(root, { subtree: true, childList: true, attributes: true, attributeFilter: ['aria-selected'] })

  // The real mouse takes over: any move that is not on the keyboard's row closes its card.
  const onMove = (event: MouseEvent) => {
    if (opened && !(event.target instanceof Node && opened.contains(event.target))) close()
  }
  document.addEventListener('mousemove', onMove, true)

  return () => {
    observer.disconnect()
    document.removeEventListener('mousemove', onMove, true)
    close()
  }
}
